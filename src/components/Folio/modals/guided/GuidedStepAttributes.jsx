import React from 'react';
import { Bot, Zap } from 'lucide-react';
import { getSpeciesAttrModifier } from './guidedCreatorUtils';

export const GuidedStepAttributes = ({ draft, handleApplyArchetypeAttributeSplit, handleApplyBalancedAttributeSplit, selectedSpeciesObj, updateDraft }) => (
    <div className="space-y-6 w-full">
      <div>
        <h3 className="text-xl font-bold text-cyan-400">Core Stats (Attributes)</h3>
        <p className="text-sm text-slate-400">Allocate your base attributes. Maximum +4 before species modifiers. Each +1 point costs <strong className="text-amber-400">5 CP</strong>.</p>
        
        {/* BASTION Co-Pilot Quick Stats Allocation */}
        <div className="mt-3 p-3 bg-slate-900/80 border border-cyan-500/30 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-2">
            <Bot size={16} className="text-cyan-400 shrink-0" />
            <div>
              <span className="text-xs font-bold text-cyan-300 uppercase tracking-wide block">
                BASTION Co-Pilot • Quick Stats Allocation
              </span>
              <span className="text-[10px] text-slate-400">
                Canonical baseline allocation: max +4 raw before species modifiers (5 CP / pt).
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleApplyArchetypeAttributeSplit}
              className="px-2.5 py-1.5 bg-cyan-600/30 hover:bg-cyan-600/50 border border-cyan-500/50 text-cyan-200 rounded text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition-all"
              title="Allocates Primary +3, Secondary +2, Stamina +1 (30 CP)"
            >
              <Zap size={12} />
              <span>Archetype Split (+3 / +2 / +1)</span>
            </button>
            <button
              type="button"
              onClick={handleApplyBalancedAttributeSplit}
              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-300 rounded text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition-all"
              title="Allocates +1 across all 6 core attributes (30 CP)"
            >
              <span>Balanced (+1 All)</span>
            </button>
          </div>
        </div>

        {selectedSpeciesObj && (
          <div className="mt-3 p-3 bg-cyan-950/30 border border-cyan-800 rounded-lg text-xs">
            <span className="font-bold text-cyan-300 block mb-1">Species Modifiers ({selectedSpeciesObj.name || selectedSpeciesObj.title || 'Selected Species'}):</span>
            <div className="flex flex-wrap gap-4">
              {['strength', 'agility', 'stamina', 'intellect', 'wisdom', 'charisma'].map(attr => {
                const mod = getSpeciesAttrModifier(selectedSpeciesObj, attr);
                if (mod === 0) return null;
                return <span key={attr} className="text-slate-300 capitalize">{attr}: <span className={mod > 0 ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>{mod > 0 ? `+${mod}` : mod}</span></span>;
              })}
            </div>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {['strength', 'agility', 'stamina', 'intellect', 'wisdom', 'charisma'].map(attr => {
          const val = draft[attr];
          return (
            <div key={attr} className="flex items-center justify-between bg-slate-900 p-4 rounded-xl border border-slate-800 shadow-inner">
              <span className="capitalize font-bold text-slate-200 tracking-wide">{attr}</span>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => updateDraft(attr, Math.max(0, val - 1))} 
                  className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center font-black text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  -
                </button>
                <div className="w-8 text-center text-xl font-black text-cyan-300">{val}</div>
                <button 
                  onClick={() => updateDraft(attr, Math.min(4, val + 1))} 
                  className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center font-black text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

export default GuidedStepAttributes;
