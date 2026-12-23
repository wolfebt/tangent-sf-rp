import React from 'react';
import { Sparkles, Zap, Wand2, Compass } from 'lucide-react';
import { METAPHYSICAL_DISCIPLINES } from '../../../../data/skillsData';
import { SPECIAL_ABILITY_FOUNDATION_ATTRIBUTES } from '../../../../engines/tangentConstants';

export const MetaphysicsBuildPowerModal = ({ buildModalMode, customForm, handleSaveCustomForm, isBuildModalOpen, setCustomForm, setIsBuildModalOpen }) => (
  <>
        {isBuildModalOpen && (
          <div className="fixed inset-0 z-[250] flex items-start justify-center bg-black/85 backdrop-blur-md p-3 pt-10 sm:pt-14 pb-12 overflow-y-auto select-none font-sans">
            <form onSubmit={handleSaveCustomForm} className="bg-[#0e1524] border border-purple-500/50 rounded-xl max-w-lg w-full p-5 space-y-3.5 shadow-2xl text-xs">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <h3 className="font-bold text-sm text-purple-300 uppercase tracking-wider flex items-center gap-1.5">
                  {buildModalMode.includes('invocation') ? <Wand2 size={16} /> : <Zap size={16} />}
                  <span>
                    {buildModalMode === 'edit_invocation' ? 'Edit Invocation' :
                     buildModalMode === 'edit_special_ability' ? 'Edit Special Ability' :
                     buildModalMode === 'create_invocation' ? '+ Build Custom Invocation' :
                     '+ Build Inherent Special Ability'}
                  </span>
                </h3>
                <button 
                  type="button" 
                  onClick={() => setIsBuildModalOpen(false)} 
                  className="text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {/* Trait Classification Toggle */}
                <div className="col-span-2 p-2.5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1.5">
                  <label className="block text-[10px] uppercase font-bold text-slate-300">
                    ⚙️ Trait Classification &amp; Foundation Mode
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setCustomForm({ ...customForm, isSpecialAbility: false, isInherent: false })}
                      className={`p-2 rounded-lg text-left border cursor-pointer transition-all ${
                        !customForm.isSpecialAbility
                          ? 'bg-purple-950/80 border-purple-400 text-purple-200 shadow-sm'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="font-bold text-[11px] flex items-center gap-1">
                        <Sparkles size={12} className={!customForm.isSpecialAbility ? 'text-purple-400' : 'text-slate-500'} />
                        <span>Discipline Invocation</span>
                      </div>
                      <div className="text-[9px] text-slate-400 mt-0.5">Specialization to Meta-Focus skill</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCustomForm({ 
                        ...customForm, 
                        isSpecialAbility: true, 
                        isInherent: true,
                        foundationAttribute: customForm.foundationAttribute || 'attr-intellect' 
                      })}
                      className={`p-2 rounded-lg text-left border cursor-pointer transition-all ${
                        customForm.isSpecialAbility
                          ? 'bg-cyan-950/80 border-cyan-400 text-cyan-200 shadow-sm'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="font-bold text-[11px] flex items-center gap-1">
                        <Zap size={12} className={customForm.isSpecialAbility ? 'text-cyan-400' : 'text-slate-500'} />
                        <span>⚡ Stand-Alone Special Ability</span>
                      </div>
                      <div className="text-[9px] text-slate-400 mt-0.5">Attribute foundation (No Awakened discipline)</div>
                    </button>
                  </div>
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Power Name</label>
                  <input
                    type="text"
                    required
                    value={customForm.name}
                    onChange={(e) => setCustomForm({ ...customForm, name: e.target.value })}
                    placeholder="e.g., Quantum Warp Tunnel"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-100 outline-none"
                  />
                </div>

                {/* If Special Ability: Show Foundational Attribute */}
                {customForm.isSpecialAbility ? (
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-cyan-300 mb-1">
                      Foundational Attribute
                    </label>
                    <select
                      value={customForm.foundationAttribute || 'attr-intellect'}
                      onChange={(e) => setCustomForm({ ...customForm, foundationAttribute: e.target.value })}
                      className="w-full bg-slate-900 border border-cyan-500/50 rounded px-2.5 py-1.5 text-cyan-200 outline-none"
                    >
                      {SPECIAL_ABILITY_FOUNDATION_ATTRIBUTES.map(a => (
                        <option key={a.id} value={a.id}>
                          {a.name} ({a.code}) — {a.check} Check
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Discipline</label>
                    <select
                      value={customForm.discipline}
                      onChange={(e) => setCustomForm({ ...customForm, discipline: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-100 outline-none"
                    >
                      {METAPHYSICAL_DISCIPLINES.map(d => (
                        <option key={d.id} value={d.name}>{d.name}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">
                    {customForm.isSpecialAbility ? 'Discipline / Thematic Source' : 'Sub-Skill / Focus'}
                  </label>
                  <input
                    type="text"
                    value={customForm.isSpecialAbility ? customForm.discipline : customForm.subSkill}
                    onChange={(e) => {
                      if (customForm.isSpecialAbility) {
                        setCustomForm({ ...customForm, discipline: e.target.value });
                      } else {
                        setCustomForm({ ...customForm, subSkill: e.target.value });
                      }
                    }}
                    placeholder={customForm.isSpecialAbility ? 'e.g., Elemental or Cybernetic' : 'e.g., Teleport or Force'}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-100 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Base CR Difficulty</label>
                  <input
                    type="number"
                    value={customForm.baseDC}
                    onChange={(e) => setCustomForm({ ...customForm, baseDC: parseInt(e.target.value, 10) || 15 })}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-slate-100 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Casting / Action Time</label>
                  <input
                    type="text"
                    value={customForm.time}
                    onChange={(e) => setCustomForm({ ...customForm, time: e.target.value })}
                    placeholder="1 Action / Bonus"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-slate-100 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Range</label>
                  <input
                    type="text"
                    value={customForm.range}
                    onChange={(e) => setCustomForm({ ...customForm, range: e.target.value })}
                    placeholder="Touch / 60 ft"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-slate-100 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Area / Target</label>
                  <input
                    type="text"
                    value={customForm.area}
                    onChange={(e) => setCustomForm({ ...customForm, area: e.target.value })}
                    placeholder="Single Target / 20 ft Cube"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-slate-100 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Duration</label>
                  <input
                    type="text"
                    value={customForm.duration}
                    onChange={(e) => setCustomForm({ ...customForm, duration: e.target.value })}
                    placeholder="Instantaneous / 10 Min"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-slate-100 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Save / Resistance</label>
                  <input
                    type="text"
                    value={customForm.resistance}
                    onChange={(e) => setCustomForm({ ...customForm, resistance: e.target.value })}
                    placeholder="Reflex (Half) / None"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-slate-100 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Damage / Effect Formula</label>
                  <input
                    type="text"
                    value={customForm.damage}
                    onChange={(e) => setCustomForm({ ...customForm, damage: e.target.value })}
                    placeholder="e.g., 3d6 Plasma"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-slate-100 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">CP Cost</label>
                  <input
                    type="number"
                    value={customForm.cp}
                    onChange={(e) => setCustomForm({ ...customForm, cp: parseInt(e.target.value, 10) || 1 })}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-slate-100 outline-none"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Effect Description</label>
                  <textarea
                    rows={2}
                    value={customForm.description}
                    onChange={(e) => setCustomForm({ ...customForm, description: e.target.value })}
                    placeholder="Describe reality manipulation mechanics..."
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-100 outline-none resize-none"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Scaling Rules</label>
                  <input
                    type="text"
                    value={customForm.scaling}
                    onChange={(e) => setCustomForm({ ...customForm, scaling: e.target.value })}
                    placeholder="+1d6 damage per rank..."
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-100 outline-none"
                  />
                </div>

                {/* Cultural Pathways & AI Directives */}
                <div className="col-span-2 p-3 bg-slate-950/80 border border-purple-900/50 rounded-xl space-y-2.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-purple-300">
                    <Compass size={13} />
                    <span>Cultural Pathways &amp; AI Directives</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div>
                      <label className="block uppercase font-bold text-slate-400 mb-1">Recommended Species</label>
                      <input
                        type="text"
                        value={Array.isArray(customForm.recommended_species) ? customForm.recommended_species.join(', ') : (customForm.recommended_species || '')}
                        onChange={(e) => setCustomForm({
                          ...customForm,
                          recommended_species: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                        })}
                        placeholder="e.g. Aethelgard, Human"
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-slate-200 outline-none focus:border-purple-500/50"
                      />
                    </div>
                    <div>
                      <label className="block uppercase font-bold text-slate-400 mb-1">Recommended Factions</label>
                      <input
                        type="text"
                        value={Array.isArray(customForm.recommended_factions) ? customForm.recommended_factions.join(', ') : (customForm.recommended_factions || '')}
                        onChange={(e) => setCustomForm({
                          ...customForm,
                          recommended_factions: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                        })}
                        placeholder="e.g. Astratech Syndicate, The Accord"
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-slate-200 outline-none focus:border-purple-500/50"
                      />
                    </div>
                    <div>
                      <label className="block uppercase font-bold text-slate-400 mb-1">Recommended Origins</label>
                      <input
                        type="text"
                        value={Array.isArray(customForm.recommended_origins) ? customForm.recommended_origins.join(', ') : (customForm.recommended_origins || '')}
                        onChange={(e) => setCustomForm({
                          ...customForm,
                          recommended_origins: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                        })}
                        placeholder="e.g. Deep Void Station, Sanctuary World"
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-slate-200 outline-none focus:border-purple-500/50"
                      />
                    </div>
                    <div>
                      <label className="block uppercase font-bold text-slate-400 mb-1">Recommended Occupations</label>
                      <input
                        type="text"
                        value={Array.isArray(customForm.recommended_occupations) ? customForm.recommended_occupations.join(', ') : (customForm.recommended_occupations || '')}
                        onChange={(e) => setCustomForm({
                          ...customForm,
                          recommended_occupations: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                        })}
                        placeholder="e.g. Psionicist, Occult Scholar"
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-slate-200 outline-none focus:border-purple-500/50"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block uppercase font-bold text-emerald-400 mb-1">Positive Thematic Keywords (Prompt Cues)</label>
                      <input
                        type="text"
                        value={customForm.keywords || ''}
                        onChange={(e) => setCustomForm({ ...customForm, keywords: e.target.value })}
                        placeholder="e.g. psionic warp, void barrier, cognitive disruption"
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-slate-200 outline-none focus:border-emerald-500/50"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block uppercase font-bold text-rose-400 mb-1">Negative Railguards (Anti-Synergies)</label>
                      <input
                        type="text"
                        value={customForm.negative_keywords || ''}
                        onChange={(e) => setCustomForm({ ...customForm, negative_keywords: e.target.value })}
                        placeholder="e.g. mundane tech, physical firearm, mechanical armor"
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-slate-200 outline-none focus:border-rose-500/50"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsBuildModalOpen(false)}
                  className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded font-bold cursor-pointer hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded font-bold cursor-pointer shadow-md"
                >
                  Save Power
                </button>
              </div>
            </form>
          </div>
        )}
  </>
);

export default MetaphysicsBuildPowerModal;
