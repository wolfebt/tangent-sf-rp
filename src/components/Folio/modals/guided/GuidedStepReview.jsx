import React from 'react';
import {
  Shield,
  Sparkles,
  Package,
  Sword,
  Bot,
  Building2,
  Boxes,
  Sliders,
  Tag,
  AlertTriangle,
  CheckCircle2,
  Cloud,
  CloudOff
} from 'lucide-react';
import { getEffectiveUserHandle } from '../../../../utils/personaValidationUtils';
import {
  normalizeChipList,
  getResonantKeywords,
  getRailguardConflicts
} from './guidedCreatorUtils';

export const GuidedStepReview = ({
  draft,
  currentUser,
  userHandle,
  loginWithGoogle,
  bpRemaining,
  pillarSettingLevels,
  selectedArchetypeObj,
  selectedSpeciesObj,
  selectedFactionObj,
  selectedOriginObj,
  selectedOccupationObj
}) => {
  // Combine all skills for summary display
  const summarySkills = {};
  const skillSources = {};
  const countSkills = (pool, sourceLabel) => {
    Object.entries(pool?.skills || {}).forEach(([n, r]) => {
      const val = parseInt(r, 10) || 0;
      if (val > 0) {
        summarySkills[n] = (summarySkills[n] || 0) + val;
        if (!skillSources[n]) skillSources[n] = [];
        if (sourceLabel && !skillSources[n].includes(sourceLabel)) {
          skillSources[n].push(sourceLabel);
        }
      }
    });
  };
  countSkills(draft.speciesAllocations, 'Species');
  countSkills(draft.originAllocations, 'Origin');
  countSkills(draft.factionAllocations, 'Faction');
  countSkills(draft.occuAllocations, 'Occupation');
  countSkills(draft.generalAllocations, 'Point Buy');

  const allTrainedSkillsList = Object.entries(summarySkills)
    .filter(([, rank]) => rank > 0)
    .map(([name, rank], idx) => ({
      id: `summary_skill_${idx}_${name}`,
      name,
      rank,
      source: (skillSources[name] || []).join(', ')
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  // Combine all traits
  const summaryTraits = new Set();
  draft.speciesAllocations?.traits?.forEach(t => summaryTraits.add(t));
  draft.originAllocations?.traits?.forEach(t => summaryTraits.add(t));
  draft.factionAllocations?.traits?.forEach(t => summaryTraits.add(t));
  draft.occuAllocations?.traits?.forEach(t => summaryTraits.add(t));
  draft.generalAllocations?.traits?.forEach(t => summaryTraits.add(t));

  // Combine all features
  const summaryFeatures = new Set();
  draft.speciesAllocations?.features?.forEach(f => summaryFeatures.add(f));
  draft.originAllocations?.features?.forEach(f => summaryFeatures.add(f));
  draft.factionAllocations?.features?.forEach(f => summaryFeatures.add(f));
  draft.occuAllocations?.features?.forEach(f => summaryFeatures.add(f));
  draft.generalAllocations?.features?.forEach(f => summaryFeatures.add(f));

  const totalAssets =
    (draft.weapons?.length || 0) +
    (draft.armor?.length || 0) +
    (draft.gear?.length || 0) +
    (draft.mecha?.length || 0) +
    (draft.architecture?.length || 0) +
    (draft.other?.length || 0);

  return (
    <div className="space-y-6 max-w-3xl mx-auto h-full flex flex-col">
      <div className="text-center">
        <h3 className="text-2xl font-black text-emerald-400 uppercase tracking-widest">Initialization Matrix Complete</h3>
        <p className="text-slate-400 mt-1 text-sm">Review your persona parameters before deploying to the Persona Folio.</p>
      </div>

      {/* Cloud Persistence Readiness Status */}
      {currentUser?.uid ? (
        <div className="flex items-center justify-between p-3.5 rounded-xl border border-emerald-500/40 bg-gradient-to-r from-emerald-950/60 via-slate-900 to-emerald-950/40 text-emerald-200 text-xs font-mono shadow-md">
          <div className="flex items-center gap-2.5">
            <Cloud size={18} className="text-emerald-400 shrink-0" />
            <div>
              <span className="font-bold text-white block">Terran Net Cloud Vault Ready</span>
              <span className="text-slate-300 text-[11px]">
                Authenticated as <span className="text-emerald-300 font-bold">@{userHandle || getEffectiveUserHandle(currentUser)}</span>. Finalizing will persist this operator directly to Cloud Storage and your local Roster.
              </span>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded bg-emerald-900/80 border border-emerald-500/50 text-[10px] uppercase font-bold text-emerald-300 shrink-0 shadow-xs flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Cloud Sync Active
          </span>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-amber-500/40 bg-gradient-to-r from-amber-950/60 via-slate-900 to-amber-950/40 text-amber-200 text-xs font-mono shadow-md">
          <div className="flex items-center gap-2.5">
            <CloudOff size={18} className="text-amber-400 shrink-0" />
            <div>
              <span className="font-bold text-white block">Local Storage Mode</span>
              <span className="text-slate-300 text-[11px]">
                Sign in with Google to enable cross-device cloud persistence and save directly to Terran Net Cloud Storage.
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={loginWithGoogle}
            className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg uppercase text-[11px] shrink-0 transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
          >
            <span>Sign In with Google</span>
          </button>
        </div>
      )}

      <div className="bg-slate-900/80 border border-slate-700 p-6 rounded-xl space-y-5 shadow-xl flex-1">
        <div className="grid grid-cols-2 gap-4 border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-bold text-slate-500 block uppercase">Persona Name</span>
            <span className="text-lg font-bold text-white">{draft['char-name'] || 'Unnamed Persona'}</span>
          </div>
          <div>
            <span className="text-xs font-bold text-slate-500 block uppercase">Concept</span>
            <span className="text-sm text-slate-300">{draft['char-concept'] || '—'}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-bold text-slate-500 block uppercase">Archetype</span>
            <span className="font-bold text-emerald-400">{draft['char-archetype'] || 'Custom'}</span>
          </div>
          <div>
            <span className="text-xs font-bold text-slate-500 block uppercase">Species</span>
            <span className="font-bold text-cyan-300">{draft['char-species'] || 'None'}</span>
          </div>
          <div>
            <span className="text-xs font-bold text-slate-500 block uppercase">Origin</span>
            <span className="font-bold text-amber-300 block">{draft['char-origin'] || 'None'}</span>
            {draft['char-secondary-origin'] && (
              <span className="text-[10px] text-amber-400 font-mono block">
                + {draft['char-secondary-origin']}
              </span>
            )}
          </div>
          <div>
            <span className="text-xs font-bold text-slate-500 block uppercase">Occupation</span>
            <span className="font-bold text-purple-400 block">{draft['char-occu'] || 'None'}</span>
            {draft['char-secondary-occu'] && (
              <span className="text-[10px] text-purple-300 font-mono block">
                + {draft['char-secondary-occu']}
              </span>
            )}
          </div>
          <div>
            <span className="text-xs font-bold text-slate-500 block uppercase">Faction</span>
            <span className="font-bold text-blue-300 block">{draft['char-faction'] || 'Independent'}</span>
          </div>
        </div>

        {/* Setting Tiers (Tech Level & Meta Level) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-slate-800 pb-4 bg-slate-950/40 p-3 rounded-lg border border-slate-800/80">
          <div>
            <span className="text-xs font-bold text-slate-500 block uppercase">Tech Level (TL)</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="font-mono font-bold text-cyan-400 text-base">TL{draft.technologyLevel ?? 3}</span>
              <span className="text-[11px] text-slate-400 font-mono">
                (Par {draft.baseTechLevel ?? pillarSettingLevels.baseTechLevel ?? 3}
                {(draft.technologyLevel ?? 3) > (draft.baseTechLevel ?? pillarSettingLevels.baseTechLevel ?? 3)
                  ? ` +${(draft.technologyLevel ?? 3) - (draft.baseTechLevel ?? pillarSettingLevels.baseTechLevel ?? 3)} Upgraded`
                  : (draft.technologyLevel ?? 3) === 3 && (draft.baseTechLevel ?? pillarSettingLevels.baseTechLevel ?? 3) > 3
                    ? ' · Downgraded to Baseline'
                    : ''})
              </span>
            </div>
          </div>
          <div>
            <span className="text-xs font-bold text-slate-500 block uppercase">Meta Level (ML)</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="font-mono font-bold text-purple-400 text-base">ML{draft.metaLevel ?? 3}</span>
              <span className="text-[11px] text-slate-400 font-mono">
                (Par {draft.baseMetaLevel ?? pillarSettingLevels.baseMetaLevel ?? 3}
                {(draft.metaLevel ?? 3) > (draft.baseMetaLevel ?? pillarSettingLevels.baseMetaLevel ?? 3)
                  ? ` +${(draft.metaLevel ?? 3) - (draft.baseMetaLevel ?? pillarSettingLevels.baseMetaLevel ?? 3)} Upgraded`
                  : (draft.metaLevel ?? 3) === 3 && (draft.baseMetaLevel ?? pillarSettingLevels.baseMetaLevel ?? 3) > 3
                    ? ' · Downgraded to Baseline'
                    : ''})
              </span>
            </div>
          </div>
          <div>
            <span className="text-xs font-bold text-slate-500 block uppercase">Tier CP Impact</span>
            <div className="font-mono font-bold text-xs mt-1">
              {(() => {
                const tlCost = ((draft.technologyLevel ?? 3) - 3) * 10;
                const mlCost = ((draft.metaLevel ?? 3) - 3) * 10;
                const total = tlCost + mlCost;
                if (total === 0) return <span className="text-slate-400">0 CP (Standard Baseline)</span>;
                if (total < 0) return <span className="text-emerald-400">+{Math.abs(total)} CP Awarded</span>;
                return <span className="text-amber-400">{total} CP Cost</span>;
              })()}
            </div>
          </div>
        </div>

        {/* Core Stats */}
        <div className="border-b border-slate-800 pb-4">
          <span className="text-xs font-bold text-slate-500 block uppercase mb-2">Allocated Core Stats</span>
          <div className="grid grid-cols-6 gap-2 text-center">
            {['Strength', 'Agility', 'Stamina', 'Intellect', 'Wisdom', 'Charisma'].map(stat => (
              <div key={stat} className="bg-slate-950 p-2 rounded border border-slate-800">
                <span className="text-[10px] text-slate-400 block uppercase">{stat.slice(0, 3)}</span>
                <span className="font-bold font-mono text-cyan-400">
                  +{draft[stat.toLowerCase()] || 0}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* All Trained Skills Tag Cloud */}
        <div className="border-b border-slate-800 pb-4 space-y-2">
          <span className="text-xs font-bold text-slate-500 block uppercase">All Trained Skills</span>
          <div className="flex flex-wrap gap-1.5">
            {allTrainedSkillsList.length === 0 ? (
              <span className="text-xs text-slate-500 italic">No skills trained.</span>
            ) : (
              allTrainedSkillsList.map(s => (
                <span key={s.id || s.name} className="text-xs bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-slate-300 flex items-center gap-1">
                  <span>{s.name}</span>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-950/60 px-1 rounded">R{s.rank}</span>
                  {s.source && <span className="text-[9px] text-slate-500 uppercase">({s.source})</span>}
                </span>
              ))
            )}
          </div>
        </div>

        {/* All Acquired Traits & Features Tag Cloud */}
        <div className="border-b border-slate-800 pb-4 space-y-2">
          <span className="text-xs font-bold text-slate-500 block uppercase">Acquired Traits &amp; Features</span>
          <div className="flex flex-wrap gap-1.5">
            {summaryTraits.size === 0 && summaryFeatures.size === 0 ? (
              <span className="text-xs text-slate-500 italic">None selected.</span>
            ) : (
              <>
                {Array.from(summaryTraits).map(tName => (
                  <span key={tName} className="text-xs bg-slate-950 border border-amber-500/40 px-2 py-0.5 rounded text-amber-200 flex items-center gap-1">
                    <Sparkles size={10} className="text-amber-400" /> {tName}
                  </span>
                ))}
                {Array.from(summaryFeatures).map(fName => (
                  <span key={fName} className="text-xs bg-slate-950 border border-purple-500/40 px-2 py-0.5 rounded text-purple-200 flex items-center gap-1">
                    <Sparkles size={10} className="text-purple-400" /> {fName}
                  </span>
                ))}
              </>
            )}
          </div>
        </div>

        {/* Selected Chassis Features */}
        <div className="border-b border-slate-800 pb-4 space-y-2">
          <span className="text-xs font-bold text-slate-500 block uppercase">Selected Chassis Features</span>
          <div className="flex flex-wrap gap-1.5">
            {summaryFeatures.size === 0 ? (
              <span className="text-xs text-slate-500 italic">No features selected.</span>
            ) : (
              Array.from(summaryFeatures).map(fName => (
                <span key={fName} className="text-xs bg-slate-900 border border-purple-500/40 px-2.5 py-1 rounded text-purple-200 flex items-center gap-1">
                  <Sparkles size={11} className="text-purple-400" /> {fName}
                </span>
              ))
            )}
          </div>
        </div>

        {/* Property & Equipment Summary Card */}
        <div className="border-b border-slate-800 pb-4 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
              <Package size={14} className="text-amber-400" />
              <span>Property &amp; Equipment Manifest</span>
            </span>
            <span className="text-xs font-mono text-cyan-400">
              {totalAssets} Assets Equipped
            </span>
          </div>

          {totalAssets === 0 ? (
            <span className="text-xs text-slate-500 italic block">No equipment or property items in manifest.</span>
          ) : (
            <div className="space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {(draft.weapons || []).map((w, idx) => (
                  <span key={w.id || idx} className="text-xs bg-slate-950 border border-amber-500/40 px-2 py-0.5 rounded text-amber-200 flex items-center gap-1">
                    <Sword size={10} className="text-amber-400" />
                    <span>{typeof w === 'object' ? (w.name || w.id) : w}</span>
                    {w.qty > 1 && <span className="text-[10px] text-slate-400 font-mono">x{w.qty}</span>}
                  </span>
                ))}
                {(draft.armor || []).map((a, idx) => (
                  <span key={a.id || idx} className="text-xs bg-slate-950 border border-emerald-500/40 px-2 py-0.5 rounded text-emerald-200 flex items-center gap-1">
                    <Shield size={10} className="text-emerald-400" />
                    <span>{typeof a === 'object' ? (a.name || a.id) : a}</span>
                    {a.qty > 1 && <span className="text-[10px] text-slate-400 font-mono">x{a.qty}</span>}
                  </span>
                ))}
                {(draft.gear || []).map((g, idx) => (
                  <span key={g.id || idx} className="text-xs bg-slate-950 border border-cyan-500/40 px-2 py-0.5 rounded text-cyan-200 flex items-center gap-1">
                    <Package size={10} className="text-cyan-400" />
                    <span>{typeof g === 'object' ? (g.name || g.id) : g}</span>
                    {g.qty > 1 && <span className="text-[10px] text-slate-400 font-mono">x{g.qty}</span>}
                  </span>
                ))}
                {(draft.mecha || []).map((m, idx) => (
                  <span key={m.id || idx} className="text-xs bg-slate-950 border border-purple-500/40 px-2 py-0.5 rounded text-purple-200 flex items-center gap-1">
                    <Bot size={10} className="text-purple-400" />
                    <span>{typeof m === 'object' ? (m.name || m.id) : m}</span>
                    {m.qty > 1 && <span className="text-[10px] text-slate-400 font-mono">x{m.qty}</span>}
                  </span>
                ))}
                {(draft.architecture || []).map((arc, idx) => (
                  <span key={arc.id || idx} className="text-xs bg-slate-950 border border-blue-500/40 px-2 py-0.5 rounded text-blue-200 flex items-center gap-1">
                    <Building2 size={10} className="text-blue-400" />
                    <span>{typeof arc === 'object' ? (arc.name || arc.id) : arc}</span>
                    {arc.qty > 1 && <span className="text-[10px] text-slate-400 font-mono">x{arc.qty}</span>}
                  </span>
                ))}
                {(draft.other || []).map((o, idx) => (
                  <span key={o.id || idx} className="text-xs bg-slate-950 border border-slate-700 px-2 py-0.5 rounded text-slate-300 flex items-center gap-1">
                    <Boxes size={10} className="text-slate-400" />
                    <span>{typeof o === 'object' ? (o.name || o.id) : o}</span>
                    {o.qty > 1 && <span className="text-[10px] text-slate-400 font-mono">x{o.qty}</span>}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* BASTION Tactical Assessment & Rules Ledger Panel */}
        {(() => {
          const pillarsList = [
            { label: '1. Archetype', value: draft['char-archetype'], color: 'text-emerald-400', isSet: Boolean(draft['char-archetype'] && draft['char-archetype'] !== 'Custom') },
            { label: '2. Species', value: draft['char-species'], color: 'text-cyan-400', isSet: Boolean(draft['char-species'] && draft['char-species'] !== 'None') },
            { label: '3. Faction', value: draft['char-faction'], color: 'text-blue-400', isSet: Boolean(draft['char-faction'] && draft['char-faction'] !== 'Independent') },
            { label: '4. Origin', value: draft['char-origin'], color: 'text-amber-400', isSet: Boolean(draft['char-origin'] && draft['char-origin'] !== 'None') },
            { label: '5. Occupation', value: draft['char-occu'], color: 'text-purple-400', isSet: Boolean(draft['char-occu'] && draft['char-occu'] !== 'None') }
          ];
          const completedPillars = pillarsList.filter(p => p.isSet).length;

          const allEquippedItems = [
            ...(draft.weapons || []).map(w => ({ ...w, cat: 'Weapons' })),
            ...(draft.armor || []).map(a => ({ ...a, cat: 'Armor' })),
            ...(draft.gear || []).map(g => ({ ...g, cat: 'Gear' })),
            ...(draft.mecha || []).map(m => ({ ...m, cat: 'Mecha' })),
            ...(draft.architecture || []).map(arc => ({ ...arc, cat: 'Architecture' })),
            ...(draft.other || []).map(o => ({ ...o, cat: 'Other' }))
          ];

          const charTL = draft.technologyLevel ?? 3;
          const charML = draft.metaLevel ?? 3;

          const outOfTierItems = allEquippedItems.filter(item => {
            const itemTL = parseInt(item.tl || item.tech_level || 0, 10);
            const itemML = parseInt(item.ml || item.meta_level || 0, 10);
            return itemTL > charTL || itemML > charML;
          });

          const allPositiveKeywords = new Set();
          const allNegativeKeywords = new Set();
          const harvest = (kws, negKws) => {
            normalizeChipList(kws).forEach(k => allPositiveKeywords.add(k));
            normalizeChipList(negKws).forEach(nk => allNegativeKeywords.add(nk));
          };

          if (selectedArchetypeObj) harvest(selectedArchetypeObj.keywords, selectedArchetypeObj.negative_keywords);
          if (selectedSpeciesObj) harvest(selectedSpeciesObj.keywords, selectedSpeciesObj.negative_keywords);
          if (selectedFactionObj) harvest(selectedFactionObj.keywords, selectedFactionObj.negative_keywords);
          if (selectedOriginObj) harvest(selectedOriginObj.keywords, selectedOriginObj.negative_keywords);
          if (selectedOccupationObj) harvest(selectedOccupationObj.keywords, selectedOccupationObj.negative_keywords);

          allEquippedItems.forEach(item => harvest(item.keywords, item.negative_keywords));

          const posKeywordsList = Array.from(allPositiveKeywords);
          const negKeywordsList = Array.from(allNegativeKeywords);

          const resonantKeywords = getResonantKeywords(posKeywordsList, draft);
          const railguardClashes = getRailguardConflicts(negKeywordsList, draft);

          return (
            <div className="p-4 rounded-xl border border-cyan-500/40 bg-gradient-to-b from-cyan-950/30 via-slate-900/60 to-slate-950/80 space-y-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-800/50 pb-2.5">
                <div className="flex items-center gap-2">
                  <Bot size={18} className="text-cyan-400" />
                  <h4 className="font-black text-sm uppercase tracking-wider text-cyan-300">
                    BASTION Tactical Assessment &amp; Rules Ledger
                  </h4>
                </div>
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className={`px-2 py-0.5 rounded border font-bold ${
                    completedPillars === 5
                      ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                      : 'bg-amber-950/80 border-amber-500 text-amber-300'
                  }`}>
                    {completedPillars === 5 ? '✅ 5/5 Pillars Synthesized' : `⚡ ${completedPillars}/5 Pillars Established`}
                  </span>
                  <span className={`px-2 py-0.5 rounded border font-bold ${
                    railguardClashes.length === 0
                      ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                      : 'bg-red-950/80 border-red-500 text-red-300 animate-pulse'
                  }`}>
                    {railguardClashes.length === 0 ? '🛡️ Railguards Clear' : `⚠️ ${railguardClashes.length} Railguard Clash`}
                  </span>
                </div>
              </div>

              {/* 5 Canonical Pillars Status */}
              <div className="space-y-1.5">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                  Canonical 5-Pillar Architecture
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                  {pillarsList.map((p, idx) => (
                    <div key={idx} className="p-2 rounded bg-slate-950 border border-slate-800 space-y-0.5">
                      <span className="text-[9px] text-slate-500 uppercase font-bold block">{p.label}</span>
                      <span className={`font-bold block truncate ${p.color}`}>
                        {p.value || 'Not Configured'}
                      </span>
                      <span className="text-[9px] font-mono text-slate-500 block">
                        {p.isSet ? '✅ Grounded' : '⚠️ Pending'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Setting Envelope & Hardware Alignment */}
              <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300 font-bold uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                    <Sliders size={12} className="text-cyan-400" /> Setting Envelope Check (TL{charTL} / ML{charML})
                  </span>
                  <span className={`font-mono text-[10px] font-bold ${outOfTierItems.length === 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {outOfTierItems.length === 0 ? '✅ 100% Operational Compliance' : `⚠️ ${outOfTierItems.length} Assets Exceed Tiers`}
                  </span>
                </div>
                {outOfTierItems.length > 0 ? (
                  <div className="p-2 rounded bg-amber-950/40 border border-amber-600/40 text-[11px] text-amber-200">
                    <span>The following assets exceed your persona's setting baseline: </span>
                    <strong>{outOfTierItems.map(i => `${i.name || i.id} (TL${i.tl || 3}/ML${i.ml || 0})`).join(', ')}</strong>.
                    <span className="block text-[10px] text-amber-400/80 mt-0.5">Consider upgrading your Tech/Meta Level or swapping equipment to prevent Architect deployment warnings.</span>
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-400">
                    All equipped weapons, armor, field gear, mecha, architecture, and other assets are fully certified within your operational envelope.
                  </p>
                )}
              </div>

              {/* Keyword Directives & Positive Resonance (+Weight) */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider flex items-center gap-1">
                    <Tag size={11} className="text-emerald-400" /> Directives &amp; Keywords (+Weight Resonance)
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">
                    {resonantKeywords.length} Resonances / {posKeywordsList.length} Total
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {posKeywordsList.length === 0 ? (
                    <span className="text-[11px] text-slate-500 italic">No keywords registered on current chassis.</span>
                  ) : (
                    posKeywordsList.map((kw, idx) => {
                      const isResonant = resonantKeywords.some(r => r.toLowerCase() === kw.toLowerCase());
                      return (
                        <span
                          key={idx}
                          className={`px-2 py-0.5 rounded text-[10px] font-mono flex items-center gap-1 ${
                            isResonant
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold shadow-sm'
                              : 'bg-slate-950 text-slate-400 border border-slate-800'
                          }`}
                        >
                          <Tag size={9} className={isResonant ? 'text-emerald-400' : 'text-slate-500'} />
                          <span>{kw}</span>
                          {isResonant && <span className="text-[8px] text-emerald-400 font-bold">(+Resonance)</span>}
                        </span>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Railguards & Negative Keywords (Contraindications) */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider flex items-center gap-1">
                    <AlertTriangle size={11} className="text-red-400" /> Railguards &amp; Contraindications
                  </span>
                  <span className={`text-[10px] font-mono font-bold ${railguardClashes.length === 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {railguardClashes.length === 0 ? '✅ 0 Conflicts' : `⚠️ ${railguardClashes.length} Active Conflicts`}
                  </span>
                </div>
                {railguardClashes.length > 0 ? (
                  <div className="p-2.5 rounded bg-red-950/40 border border-red-500/60 text-[11px] text-red-200 space-y-1">
                    <div className="font-bold flex items-center gap-1.5">
                      <AlertTriangle size={13} className="text-red-400" />
                      <span>Railguard Conflicts Detected:</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {railguardClashes.map((c, cIdx) => (
                        <span key={cIdx} className="px-1.5 py-0.5 rounded bg-red-900/80 border border-red-500 text-white font-mono text-[9px]">
                          {c}
                        </span>
                      ))}
                    </div>
                    <p className="text-[10px] text-red-300/80">
                      These negative keywords conflict with your current persona concept, archetype, or traits. Review allocations to ensure lore consistency.
                    </p>
                  </div>
                ) : (
                  <div className="p-2 bg-slate-950/60 rounded border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                    <span>Zero railguard conflicts detected. Persona allocations respect all canonical boundaries and exclusions.</span>
                  </div>
                )}
              </div>

              {/* Dual 2d10 Resolution Combat Summary */}
              <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 text-[11px] space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-cyan-300 font-bold uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                    🎲 Dual 2d10 Resolution Engine Ledger
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">Critical Rating: <strong>CR 15</strong></span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px] font-mono text-slate-300 pt-1">
                  <div className="p-1.5 rounded bg-slate-900 border border-slate-800">
                    <span className="text-slate-500 block text-[9px] uppercase">Core Roll</span>
                    <span className="font-bold text-cyan-300">2d10 + Stat + Skill Rank</span>
                  </div>
                  <div className="p-1.5 rounded bg-slate-900 border border-slate-800">
                    <span className="text-slate-500 block text-[9px] uppercase">Contested Tiebreaker</span>
                    <span className="font-bold text-amber-300">Defender Wins Ties</span>
                  </div>
                  <div className="p-1.5 rounded bg-slate-900 border border-slate-800">
                    <span className="text-slate-500 block text-[9px] uppercase">Action Economy</span>
                    <span className="font-bold text-emerald-300">2 Actions + 1 Reaction / Rnd</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Budget Display */}
        <div className="bg-slate-950 p-4 rounded-lg flex justify-between items-center border border-slate-800">
          <div>
            <span className="font-bold text-slate-400 uppercase tracking-widest text-xs block">Remaining Creation Points</span>
            <span className="text-[11px] text-slate-500">Starting Budget: 150 CP</span>
          </div>
          <span className={`text-2xl font-black font-mono ${bpRemaining < 0 ? 'text-red-400' : 'text-emerald-400'}`}>
            {bpRemaining} CP
          </span>
        </div>

        {bpRemaining < 0 && (
          <div className="p-3 bg-red-950/30 border border-red-900 rounded text-red-400 text-xs font-bold text-center">
            ⚠️ Warning: Your build exceeds the 150 CP starting pool by {Math.abs(bpRemaining)} CP. You can still finalize and balance it manually in the Persona Folio.
          </div>
        )}
      </div>
    </div>
  );
};

export default GuidedStepReview;
