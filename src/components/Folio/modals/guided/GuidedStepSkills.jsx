import React from 'react';
import { Shield, Target, BookOpen, Layers, Dna, Bot, Zap, Briefcase } from 'lucide-react';
import { SkillPoolRankPulldown } from '../../shared/IdentityPoolPulldown';
import { extractNameList } from './guidedCreatorUtils';

export const GuidedStepSkills = ({ bpRemaining, dbData, draft, handleAutoDistributeFoundation, selectedFactionObj, selectedOccupationObj, selectedOriginObj, selectedSecondaryOriginObj, selectedSpeciesObj, updatePoolSkillRank }) => {
    const primaryOrigSkills = selectedOriginObj ? extractNameList(selectedOriginObj.society_skills) : [];
    const secondaryOrigSkills = selectedSecondaryOriginObj ? extractNameList(selectedSecondaryOriginObj.society_skills) : [];
    const origSkills = Array.from(new Set([...primaryOrigSkills, ...secondaryOrigSkills]));
    const origSP = parseInt(selectedOriginObj?.skill_points ?? (origSkills.length > 0 ? 20 : 0), 10);

    const facSkills = selectedFactionObj ? extractNameList(selectedFactionObj.skill_package || selectedFactionObj.skills) : [];
    const facSP = parseInt(selectedFactionObj?.skill_points || (facSkills.length > 0 ? 20 : 0), 10);

    const occSkills = selectedOccupationObj ? extractNameList(selectedOccupationObj.professional_skills || selectedOccupationObj.skills) : [];
    const occuSP = parseInt(selectedOccupationObj?.skill_points ?? (occSkills.length > 0 ? 20 : 0), 10);

    const specSkills = selectedSpeciesObj ? extractNameList(selectedSpeciesObj.bonus_skill_choices) : [];
    const specSP = parseInt(selectedSpeciesObj?.bonus_skills || selectedSpeciesObj?.bonus_skill_points || 0, 10);

    // Track SP spent in each pool
    const origSpent = Object.values(draft.originAllocations?.skills || {}).reduce((acc, v) => acc + (parseInt(v, 10) || 0), 0);
    const facSpent = Object.values(draft.factionAllocations?.skills || {}).reduce((acc, v) => acc + (parseInt(v, 10) || 0), 0);
    const occSpent = Object.values(draft.occuAllocations?.skills || {}).reduce((acc, v) => acc + (parseInt(v, 10) || 0), 0);
    const generalSkillRanks = Object.values(draft.generalAllocations?.skills || {}).reduce((acc, v) => acc + (parseInt(v, 10) || 0), 0);
    const foundationSpent = origSpent + facSpent + occSpent;

    return (
      <div className="space-y-6 max-w-4xl mx-auto h-full flex flex-col">
        <div>
          <div className="flex flex-wrap justify-between items-center gap-2">
            <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
              <Target size={22} className="text-cyan-400" />
              <span>Step 8: Skill Proficiencies &amp; Foundation Packages</span>
            </h3>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                Foundation SP: <strong className={foundationSpent >= 60 ? 'text-emerald-400' : 'text-amber-400'}>{foundationSpent} / 60 SP</strong>
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                CP Budget: <strong className={bpRemaining >= 0 ? 'text-emerald-400' : 'text-red-400'}>{bpRemaining} CP</strong>
              </span>
            </div>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Allocate your canonical 60 SP foundation across society, faction, and professional packages. Maximum rank at creation is Rank 11 (Rank 6 recommended for starting balance). Additional ranks beyond background pools cost <strong className="text-cyan-300">1 CP per rank</strong>.
          </p>
        </div>

        <div className="flex-1 space-y-4">
          {/* BASTION Foundation Co-Pilot Banner */}
          <div className="p-3.5 bg-gradient-to-r from-cyan-950/60 via-slate-900 to-sky-950/60 border border-cyan-500/40 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-2.5">
              <Bot size={20} className="text-cyan-400 shrink-0" />
              <div>
                <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider block">
                  BASTION Foundation Co-Pilot (60 SP Foundation)
                </span>
                <span className="text-[10px] text-slate-400">
                  Auto-distribute canonical 20 Origin SP, 20 Faction SP, and 20 Occupation SP across your primary packages.
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleAutoDistributeFoundation}
              className="px-3 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg text-xs flex items-center gap-2 transition-all shadow-md cursor-pointer shrink-0"
            >
              <Zap size={14} />
              <span>Auto-Distribute Foundation (60 SP)</span>
            </button>
          </div>

          {/* Foundation Progress Meter Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-2.5 rounded-lg bg-slate-900/80 border border-emerald-500/30">
              <div className="text-[10px] uppercase font-bold text-emerald-400">Origin Society SP</div>
              <div className="text-sm font-black font-mono text-white mt-0.5">{origSpent} / {origSP || 20} SP</div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full transition-all" style={{ width: `${Math.min(100, (origSpent / (origSP || 20)) * 100)}%` }} />
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900/80 border border-purple-500/30">
              <div className="text-[10px] uppercase font-bold text-purple-400">Faction Package SP</div>
              <div className="text-sm font-black font-mono text-white mt-0.5">{facSpent} / {facSP || 20} SP</div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                <div className="bg-purple-500 h-full rounded-full transition-all" style={{ width: `${Math.min(100, (facSpent / (facSP || 20)) * 100)}%` }} />
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900/80 border border-sky-500/30">
              <div className="text-[10px] uppercase font-bold text-sky-400">Professional SP</div>
              <div className="text-sm font-black font-mono text-white mt-0.5">{occSpent} / {occuSP || 20} SP</div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                <div className="bg-sky-500 h-full rounded-full transition-all" style={{ width: `${Math.min(100, (occSpent / (occuSP || 20)) * 100)}%` }} />
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900/80 border border-cyan-500/30">
              <div className="text-[10px] uppercase font-bold text-cyan-400">Total Foundation SP</div>
              <div className="text-sm font-black font-mono text-white mt-0.5">{foundationSpent} / 60 SP</div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                <div className="bg-cyan-500 h-full rounded-full transition-all" style={{ width: `${Math.min(100, (foundationSpent / 60) * 100)}%` }} />
              </div>
            </div>
          </div>

          {/* Species Skill Pool if present */}
          {specSP > 0 && (
            <div className="p-4 rounded-xl border border-cyan-500/40 bg-slate-900/60 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-900/40 pb-2">
                <div className="flex items-center gap-2">
                  <Dna size={18} className="text-cyan-400" />
                  <h4 className="font-bold text-sm uppercase tracking-wider text-cyan-300">
                    Species Skill Pool: {draft['char-species'] || 'Selected Species'} ({specSP} SP)
                  </h4>
                </div>
                {selectedSpeciesObj?.species_skills_raw && (
                  <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                    {selectedSpeciesObj.species_skills_raw}
                  </span>
                )}
              </div>
              <SkillPoolRankPulldown
                title="Species Skill Pool"
                categoryLabel="Species Skill"
                maxSP={specSP}
                allocatedSkills={draft.speciesAllocations?.skills || {}}
                recommendedSkills={specSkills}
                allSkills={dbData.skills}
                onUpdateRank={(sName, newRank, delta) => updatePoolSkillRank('speciesAllocations', sName, newRank, delta, specSP)}
                onRemoveSkill={(sName) => updatePoolSkillRank('speciesAllocations', sName, 0, 0, specSP)}
                colorTheme="cyan"
                presentation="modal"
              />
            </div>
          )}

          {/* Origin Society Skills */}
          <div className="p-4 rounded-xl border border-emerald-500/40 bg-slate-900/60 space-y-3">
            <div className="flex items-center gap-2 border-b border-emerald-900/40 pb-2">
              <BookOpen size={18} className="text-emerald-400" />
              <h4 className="font-bold text-sm uppercase tracking-wider text-emerald-300">
                Origin Homeworld Skills: {draft['char-origin'] || 'General Origin'} (20 SP)
              </h4>
            </div>
            <SkillPoolRankPulldown
              title="Society Skill Point Pool"
              categoryLabel="Society Skill"
              maxSP={origSP || 20}
              allocatedSkills={draft.originAllocations?.skills || {}}
              recommendedSkills={origSkills}
              allSkills={dbData.skills}
              onUpdateRank={(sName, newRank, delta) => updatePoolSkillRank('originAllocations', sName, newRank, delta, origSP || 20)}
              onRemoveSkill={(sName) => updatePoolSkillRank('originAllocations', sName, 0, 0, origSP || 20)}
              colorTheme="emerald"
              presentation="modal"
            />
          </div>

          {/* Faction Skill Package */}
          <div className="p-4 rounded-xl border border-purple-500/40 bg-slate-900/60 space-y-3">
            <div className="flex items-center gap-2 border-b border-purple-900/40 pb-2">
              <Shield size={18} className="text-purple-400" />
              <h4 className="font-bold text-sm uppercase tracking-wider text-purple-300">
                Faction Allegiance Skills: {draft['char-faction'] || 'General Faction'} (20 SP)
              </h4>
            </div>
            <SkillPoolRankPulldown
              title="Faction Skill Package Pool"
              categoryLabel="Faction Skill"
              maxSP={facSP || 20}
              allocatedSkills={draft.factionAllocations?.skills || {}}
              recommendedSkills={facSkills}
              allSkills={dbData.skills}
              onUpdateRank={(sName, newRank, delta) => updatePoolSkillRank('factionAllocations', sName, newRank, delta, facSP || 20)}
              onRemoveSkill={(sName) => updatePoolSkillRank('factionAllocations', sName, 0, 0, facSP || 20)}
              colorTheme="purple"
              presentation="modal"
            />
          </div>

          {/* Occupation Professional Skills */}
          <div className="p-4 rounded-xl border border-sky-500/40 bg-slate-900/60 space-y-3">
            <div className="flex items-center gap-2 border-b border-sky-900/40 pb-2">
              <Briefcase size={18} className="text-sky-400" />
              <h4 className="font-bold text-sm uppercase tracking-wider text-sky-300">
                Occupation Career Skills: {draft['char-occu'] || 'General Occupation'} (20 SP)
              </h4>
            </div>
            <SkillPoolRankPulldown
              title="Professional Skill Package Pool"
              subtitle="Max Rank 11 • Recommended: Rank 6"
              categoryLabel="Professional Skill"
              maxSP={occuSP || 20}
              allocatedSkills={draft.occuAllocations?.skills || {}}
              recommendedSkills={occSkills}
              allSkills={dbData.skills}
              onUpdateRank={(sName, newRank, delta) => updatePoolSkillRank('occuAllocations', sName, newRank, delta, occuSP || 20)}
              onRemoveSkill={(sName) => updatePoolSkillRank('occuAllocations', sName, 0, 0, occuSP || 20)}
              colorTheme="sky"
              presentation="modal"
            />
          </div>

          {/* General Point Buy Skills */}
          <div className="p-4 rounded-xl border border-cyan-500/40 bg-slate-900/60 space-y-3">
            <div className="flex justify-between items-center border-b border-cyan-900/40 pb-2">
              <div className="flex items-center gap-2">
                <Layers size={18} className="text-cyan-400" />
                <h4 className="font-bold text-sm uppercase tracking-wider text-cyan-300">
                  Additional Skill Ranks (Point Buy: 1 CP / Rank)
                </h4>
              </div>
              <span className="text-xs font-mono font-bold text-cyan-400">
                {bpRemaining} CP Remaining • {generalSkillRanks} Ranks Purchased
              </span>
            </div>
            <SkillPoolRankPulldown
              title="Additional Skill Ranks (1 CP / Rank)"
              categoryLabel="General Skill"
              maxSP={Math.max(0, bpRemaining + generalSkillRanks)}
              allocatedSkills={draft.generalAllocations?.skills || {}}
              recommendedSkills={[]}
              allSkills={dbData.skills}
              onUpdateRank={(sName, newRank, delta) => updatePoolSkillRank('generalAllocations', sName, newRank, delta, 999, true)}
              onRemoveSkill={(sName) => updatePoolSkillRank('generalAllocations', sName, 0, 0, 999, true)}
              colorTheme="cyan"
              presentation="modal"
            />
          </div>
        </div>
      </div>
    );
  };

export default GuidedStepSkills;
