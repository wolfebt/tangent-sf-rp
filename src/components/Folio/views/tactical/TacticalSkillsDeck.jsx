import React from 'react';
import { Crosshair } from 'lucide-react';
import FolioTooltip from '../../shared/FolioTooltip';
import { getEnrichedSkillData } from '../../../../data/skillsData';

export const TacticalSkillsDeck = ({
  trainedSkillsByGroup,
  isAdmin,
  handleOpenSkillDataset,
  handleRollCheck
}) => (
  <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3 sm:p-4 space-y-3 backdrop-blur-sm shadow-lg">
    <h3 className="text-xs font-mono font-bold uppercase text-slate-300 tracking-wider flex items-center justify-between border-b border-slate-800 pb-2">
      <span className="flex items-center gap-1.5">
        <Crosshair size={14} className="text-emerald-400" />
        Trained Persona Skills
      </span>
      <span className="text-[10px] text-slate-500 font-normal">Rank &gt; 0 Only</span>
    </h3>

    {trainedSkillsByGroup.length === 0 ? (
      <div className="p-4 text-center text-xs font-mono text-slate-500 bg-slate-950/40 rounded-lg border border-slate-800/50">
        No trained skill ranks allocated on this persona folio.
      </div>
    ) : (
      <div className="space-y-3">
        {trainedSkillsByGroup.map(group => (
          <div key={group.key} className="space-y-1.5">
            <div className="text-[10.5px] font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1 border-b border-slate-800/60 pb-1">
              <span>{group.label}</span>
              <span className="text-[9px] text-slate-500 font-normal">({group.skills.length})</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {group.skills.map(skill => {
                const enrichedSkill = getEnrichedSkillData(skill);
                return (
                  <FolioTooltip
                    key={skill.id}
                    title={skill.name}
                    badge={`Rank ${skill.rank} • +${skill.total}`}
                    badgeColor="rose"
                    description={enrichedSkill.description || skill.description || 'No description recorded.'}
                    formula={`2d10 + ${skill.attrKey} (${skill.attrScore}) + Rank ${skill.rank}`}
                    adminAction={isAdmin ? {
                      label: 'View / Edit Skill Dataset',
                      onClick: (e) => {
                        e?.stopPropagation?.();
                        handleOpenSkillDataset(skill);
                      }
                    } : null}
                  >
                    <button
                      type="button"
                      onClick={() => handleRollCheck(`${skill.name} Check`, skill.total)}
                      data-context-zone="folio"
                      data-context-category="skills"
                      data-context-subcategory={skill.group || group.key || 'combat'}
                      data-context-entity-id={skill.id}
                      data-context-entity-type="skill"
                      data-context-entity-title={skill.name}
                      data-context-entity-data={JSON.stringify(enrichedSkill)}
                      className="w-full p-2 rounded-lg bg-slate-950/80 hover:bg-rose-950/50 border border-slate-800/80 hover:border-rose-500/60 transition-all flex items-center justify-between cursor-pointer group shadow-sm text-left"
                    >
                      <div className="truncate pr-1">
                        <span className="text-xs font-mono font-semibold text-slate-200 group-hover:text-rose-300 block truncate">
                          {skill.name}
                        </span>
                        <span className="text-[9px] font-mono text-slate-500">
                          Rank {skill.rank} • {skill.attrKey} {skill.attrScore >= 0 ? `+${skill.attrScore}` : skill.attrScore}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-rose-950/90 border border-rose-800 text-rose-300 font-mono font-bold text-xs shrink-0">
                        +{skill.total}
                      </span>
                    </button>
                  </FolioTooltip>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default TacticalSkillsDeck;
