import React from 'react';
import SituationalModifiersPanel from '../SituationalModifiersPanel';

export const SkillsModifiersPane = ({ characterData, computedModifiers, updateField }) => {
    return (
      <div className="space-y-4">
        {/* Situational & Conditional Skill Check Modifiers Panel */}
        <SituationalModifiersPanel
          characterData={characterData}
          updateField={updateField}
        />

        {/* Possessed Equipment & Active Modifiers Details */}
        {(computedModifiers?.activeEquipmentModifiers?.length > 0 || computedModifiers?.activeSkillModifiers?.length > 0) && (
          <div className="bg-slate-900/80 border border-amber-900/50 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 font-mono flex items-center gap-1.5">
                <span>🎒</span> Possessed Gear &amp; Equipment Skill Adjustments
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              {computedModifiers?.activeEquipmentModifiers?.map((eq, i) => (
                <div key={i} className="bg-slate-950/70 border border-slate-800 p-2 rounded flex items-center justify-between">
                  <div>
                    <span className="text-slate-200 font-bold block">{eq.target}</span>
                    <span className="text-[10px] text-amber-400/90">{eq.source || 'Equipped Item'}</span>
                  </div>
                  <span className="text-emerald-300 font-bold">+{eq.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

export default React.memo(SkillsModifiersPane);
