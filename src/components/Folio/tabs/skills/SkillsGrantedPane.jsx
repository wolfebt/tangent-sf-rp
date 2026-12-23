import React from 'react';
import { Dices } from 'lucide-react';

export const SkillsGrantedPane = ({ allAvailableSkills, characterData, computedModifiers, getSkillTotal, identityPoolsBreakdown, openDiceRoller }) => {
    const pillars = [
      {
        id: 'archetype',
        label: 'Archetype Essential Skills',
        icon: '⚡',
        name: identityPoolsBreakdown.archetype.name,
        allocated: identityPoolsBreakdown.archetype.allocated,
        skills: identityPoolsBreakdown.archetype.skills,
        color: 'text-amber-400',
        border: 'border-amber-500/40',
        bg: 'bg-amber-950/20',
        badgeBg: 'bg-amber-950 text-amber-300 border-amber-500/50'
      },
      {
        id: 'species',
        label: 'Species Lineage Skills',
        icon: '🧬',
        name: identityPoolsBreakdown.species.name,
        allocated: identityPoolsBreakdown.species.allocated,
        skills: identityPoolsBreakdown.species.skills,
        color: 'text-cyan-400',
        border: 'border-cyan-500/40',
        bg: 'bg-cyan-950/20',
        badgeBg: 'bg-cyan-950 text-cyan-300 border-cyan-500/50'
      },
      {
        id: 'occupation',
        label: 'Career & Professional Skills',
        icon: '💼',
        name: identityPoolsBreakdown.occupation.name,
        allocated: identityPoolsBreakdown.occupation.allocated,
        skills: identityPoolsBreakdown.occupation.skills,
        color: 'text-sky-400',
        border: 'border-sky-500/40',
        bg: 'bg-sky-950/20',
        badgeBg: 'bg-sky-950 text-sky-300 border-sky-500/50'
      },
      {
        id: 'origin',
        label: 'Homeworld & Society Skills',
        icon: '🌍',
        name: identityPoolsBreakdown.origin.name,
        allocated: identityPoolsBreakdown.origin.allocated,
        skills: identityPoolsBreakdown.origin.skills,
        color: 'text-emerald-400',
        border: 'border-emerald-500/40',
        bg: 'bg-emerald-950/20',
        badgeBg: 'bg-emerald-950 text-emerald-300 border-emerald-500/50'
      },
      {
        id: 'faction',
        label: 'Faction Allegiance Skills',
        icon: '🏛️',
        name: identityPoolsBreakdown.faction.name,
        allocated: identityPoolsBreakdown.faction.allocated,
        skills: identityPoolsBreakdown.faction.skills,
        color: 'text-purple-400',
        border: 'border-purple-500/40',
        bg: 'bg-purple-950/20',
        badgeBg: 'bg-purple-950 text-purple-300 border-purple-500/50'
      }
    ];

    const featureModifiers = computedModifiers?.activeSkillModifiers || [];

    return (
      <div className="space-y-4">
        {/* Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pillars.map(p => {
            const skillEntries = Object.entries(p.skills || {});
            return (
              <div key={p.id} className={`rounded-xl border ${p.border} ${p.bg} p-3.5 space-y-3 shadow-md backdrop-blur-sm`}>
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{p.icon}</span>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block">{p.label}</span>
                      <h4 className={`text-xs font-bold uppercase tracking-wide ${p.color}`}>
                        {p.name || 'None Selected'}
                      </h4>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${p.badgeBg}`}>
                    {p.allocated} SP Allocated
                  </span>
                </div>

                {skillEntries.length > 0 ? (
                  <div className="space-y-1.5">
                    {skillEntries.map(([sName, sVal]) => {
                      const rank = typeof sVal === 'object' ? (sVal.rank || sVal.value || 1) : parseInt(sVal, 10) || 1;
                      const cleanName = sName.toLowerCase().replace(/[^a-z0-9]/g, '');
                      const matchingSkill = allAvailableSkills.find(s => {
                        const sn = s.name.toLowerCase().replace(/[^a-z0-9]/g, '');
                        const sid = s.id.replace(/^[a-z]+-/, '').toLowerCase().replace(/[^a-z0-9]/g, '');
                        return sn === cleanName || sid === cleanName;
                      });
                      const totalScore = matchingSkill ? getSkillTotal(matchingSkill) : getSkillTotal(sName);
                      return (
                        <div key={sName} className="flex items-center justify-between bg-slate-900/80 border border-slate-800 px-2.5 py-1.5 rounded-lg text-xs font-mono">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-slate-200 font-semibold truncate">{sName}</span>
                            <span className="text-[10px] text-cyan-400 font-bold">+{rank} Rank</span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-700 text-slate-300 font-bold text-[11px]">
                              Score: {totalScore}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => openDiceRoller({
                                label: `${sName} ${totalScore >= 0 ? `+${totalScore}` : totalScore}`,
                                baseModifier: totalScore,
                                expression: `2d10${totalScore !== 0 ? (totalScore > 0 ? `+${totalScore}` : `${totalScore}`) : ''}`,
                                rollMode: 'normal',
                                characterName: characterData['char-name'] || 'Persona',
                                personaId: characterData['character-doc-id'] || characterData.id,
                                autoRoll: e?.shiftKey || false
                              })}
                              className="px-2 py-0.5 rounded bg-rose-950 hover:bg-rose-900 border border-rose-500/50 text-rose-300 font-bold text-[10px] flex items-center gap-1 cursor-pointer transition-colors"
                              title={`Check ${sName} (2d10 + ${totalScore}). Shift-click to quick-roll.`}
                            >
                              <Dices size={10} /> Check
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-[11px] font-mono text-slate-500 italic py-2 text-center">
                    No skills currently allocated in this package.
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Feature & Trait Active Modifiers Section */}
        {featureModifiers.length > 0 && (
          <div className="rounded-xl border border-purple-500/40 bg-purple-950/20 p-3.5 space-y-3 shadow-md backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-400 block">Features, Traits & Cybernetics</span>
                <h4 className="text-xs font-bold uppercase tracking-wide text-purple-300">
                  Active Skill Adjustments ({featureModifiers.length})
                </h4>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {featureModifiers.map((mod, idx) => (
                <div key={idx} className="bg-slate-900/80 border border-purple-900/50 px-2.5 py-1.5 rounded-lg text-xs font-mono space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200 truncate">{mod.target}</span>
                    <span className={`font-bold ${mod.value >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {mod.value >= 0 ? `+${mod.value}` : mod.value}
                    </span>
                  </div>
                  <div className="text-[10px] text-purple-400/90 truncate">
                    Source: {mod.source} {mod.sourceType ? `(${mod.sourceType})` : ''}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

export default React.memo(SkillsGrantedPane);
