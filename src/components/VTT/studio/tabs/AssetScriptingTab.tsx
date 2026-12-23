import React from 'react';
import { Zap, Code2, Play, Terminal, AlertTriangle } from 'lucide-react';
import type {
  AssetUnit,
  TriggerType,
  SaveType,
  TriggerCondition,
  ScriptHook
} from '../../../../schemas/assetUnitSchema';
import { SAVE_TYPES, TRIGGER_CONDITIONS } from '../../../../schemas/assetUnitSchema';

export interface AssetScriptingTabProps {
  activeTab: string;
  form: AssetUnit;
  setForm: React.Dispatch<React.SetStateAction<AssetUnit>>;
  sandboxOutput: {
    result?: any;
    actions?: any[];
    error?: string;
    timeMs?: number;
    flags?: any;
  } | null;
  isRunningScript: boolean;
  handleTestScript: () => Promise<void>;
}

export const AssetScriptingTab: React.FC<AssetScriptingTabProps> = ({
  activeTab,
  form,
  setForm,
  sandboxOutput,
  isRunningScript,
  handleTestScript
}) => (
  <>
          {activeTab === 'triggers' && (
            <div className="space-y-4 max-w-2xl">
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <div>
                      <h3 className="text-slate-100 font-bold uppercase text-xs">Reactive Trigger System</h3>
                      <p className="text-[11px] text-slate-400">Configure spatial detection, saving throws, and automatic damage payloads.</p>
                    </div>
                  </div>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.vtt_properties.trigger?.enabled ?? false}
                      onChange={(e) => setForm({
                        ...form,
                        vtt_properties: {
                          ...form.vtt_properties,
                          trigger: {
                            enabled: e.target.checked,
                            triggerType: form.vtt_properties.trigger?.triggerType || 'step_on',
                            triggerRadiusFt: form.vtt_properties.trigger?.triggerRadiusFt || 5,
                            saveType: form.vtt_properties.trigger?.saveType || 'Reflex (AGI)',
                            saveDc: form.vtt_properties.trigger?.saveDc || 14,
                            damageFormula: form.vtt_properties.trigger?.damageFormula || '2d10 plasma',
                            damageType: form.vtt_properties.trigger?.damageType || 'plasma',
                            appliedCondition: form.vtt_properties.trigger?.appliedCondition || 'none',
                            disarmDc: form.vtt_properties.trigger?.disarmDc || 13,
                            detectionDc: form.vtt_properties.trigger?.detectionDc || 14,
                            sfx: form.vtt_properties.trigger?.sfx || 'proximity_plasma_mine',
                            gmSecretNotes: form.vtt_properties.trigger?.gmSecretNotes || '',
                            oneShot: form.vtt_properties.trigger?.oneShot ?? true
                          }
                        }
                      })}
                      className="rounded border-slate-700 bg-slate-900 text-amber-500 focus:ring-amber-400"
                    />
                    <span className="text-xs font-bold text-amber-400">Trigger Active</span>
                  </label>
                </div>

                {form.vtt_properties.trigger?.enabled ? (
                  <div className="space-y-4 pt-1">
                    {/* Trigger Event & Radius */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Trigger Event</label>
                        <select
                          value={form.vtt_properties.trigger.triggerType}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              trigger: { ...form.vtt_properties.trigger!, triggerType: e.target.value as TriggerType }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200 capitalize"
                        >
                          <option value="step_on">Step-On / Pressure Plate (Grid Entry)</option>
                          <option value="proximity">Proximity Radius (Motion Sensor)</option>
                          <option value="interact">Tactical Interaction (Manual Click)</option>
                          <option value="turn_start">Turn Start (Continuous Round Hazard)</option>
                          <option value="manual">Manual Trigger Only (Architect Action)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">
                          Trigger Radius: {form.vtt_properties.trigger.triggerRadiusFt || 5} ft ({Math.round((form.vtt_properties.trigger.triggerRadiusFt || 5) / 5)} cells)
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="40"
                          step="5"
                          value={form.vtt_properties.trigger.triggerRadiusFt || 5}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              trigger: { ...form.vtt_properties.trigger!, triggerRadiusFt: parseInt(e.target.value, 10) }
                            }
                          })}
                          className="w-full accent-amber-400"
                        />
                      </div>
                    </div>

                    {/* Saving Throw Check & DC */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Saving Throw Type</label>
                        <select
                          value={form.vtt_properties.trigger.saveType}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              trigger: { ...form.vtt_properties.trigger!, saveType: e.target.value as SaveType }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200"
                        >
                          {SAVE_TYPES.map(st => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Save DC / Target Check</label>
                        <input
                          type="number"
                          min="5"
                          max="30"
                          value={form.vtt_properties.trigger.saveDc}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              trigger: { ...form.vtt_properties.trigger!, saveDc: parseInt(e.target.value, 10) || 10 }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200"
                        />
                      </div>
                    </div>

                    {/* Damage Formula, Type, and Condition */}
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Damage Formula</label>
                        <input
                          type="text"
                          value={form.vtt_properties.trigger.damageFormula || ''}
                          placeholder="e.g. 2d10+4"
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              trigger: { ...form.vtt_properties.trigger!, damageFormula: e.target.value }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Damage Type</label>
                        <select
                          value={form.vtt_properties.trigger.damageType || 'plasma'}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              trigger: { ...form.vtt_properties.trigger!, damageType: e.target.value as any }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200 capitalize"
                        >
                          {['plasma', 'energy', 'kinetic', 'chemical', 'thermal', 'emp', 'lethal'].map(dt => (
                            <option key={dt} value={dt}>{dt}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Applied Condition</label>
                        <select
                          value={form.vtt_properties.trigger.appliedCondition || 'none'}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              trigger: { ...form.vtt_properties.trigger!, appliedCondition: e.target.value as TriggerCondition }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200"
                        >
                          {TRIGGER_CONDITIONS.map(tc => (
                            <option key={tc} value={tc}>{tc}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Disarm & Detection DC */}
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Detection DC (Perception)</label>
                        <input
                          type="number"
                          value={form.vtt_properties.trigger.detectionDc ?? 14}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              trigger: { ...form.vtt_properties.trigger!, detectionDc: parseInt(e.target.value, 10) }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Disarm DC (Tech/Infiltration)</label>
                        <input
                          type="number"
                          value={form.vtt_properties.trigger.disarmDc ?? 13}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              trigger: { ...form.vtt_properties.trigger!, disarmDc: parseInt(e.target.value, 10) }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200"
                        />
                      </div>

                      <div className="flex flex-col justify-end">
                        <label className="flex items-center space-x-2 cursor-pointer pb-2">
                          <input
                            type="checkbox"
                            checked={form.vtt_properties.trigger.oneShot ?? true}
                            onChange={(e) => setForm({
                              ...form,
                              vtt_properties: {
                                ...form.vtt_properties,
                                trigger: { ...form.vtt_properties.trigger!, oneShot: e.target.checked }
                              }
                            })}
                            className="rounded border-slate-700 bg-slate-900 text-amber-500"
                          />
                          <span className="text-[11px] text-slate-300">One-Shot (Single Detonation)</span>
                        </label>
                      </div>
                    </div>

                    {/* Architect Secret Notes */}
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Architect Secret & Investigation Notes</label>
                      <textarea
                        rows={2}
                        value={form.vtt_properties.trigger.gmSecretNotes || ''}
                        placeholder="Secret details revealed upon successful Detection or Tech check..."
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            trigger: { ...form.vtt_properties.trigger!, gmSecretNotes: e.target.value }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200"
                      />
                    </div>
                  </div>
                ) : (
                  <p className="text-slate-500 text-xs italic">
                    Trigger mechanics are disabled for this asset. Enable the checkbox above to arm spatial traps, terminals, or proximity mines.
                  </p>
                )}
              </div>
            </div>
          )}
          {activeTab === 'script' && (
            <div className="space-y-4 max-w-3xl">
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center space-x-2">
                    <Code2 className="w-4 h-4 text-cyan-400" />
                    <div>
                      <h3 className="text-slate-100 font-bold uppercase text-xs">QuickJS Script & Macro Automation</h3>
                      <p className="text-[11px] text-slate-400">Sandboxed game macros with direct access to Dice, Trauma, StoryFlags, and MathOps.</p>
                    </div>
                  </div>

                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.vtt_properties.script?.enabled ?? false}
                      onChange={(e) => setForm({
                        ...form,
                        vtt_properties: {
                          ...form.vtt_properties,
                          script: {
                            enabled: e.target.checked,
                            autorun: form.vtt_properties.script?.autorun ?? false,
                            executionHook: form.vtt_properties.script?.executionHook || 'on_interact',
                            sourceCode: form.vtt_properties.script?.sourceCode || '// QuickJS Macro Script\nconst check = Dice.check2d10(2, 14);\nif (check.success) {\n  StoryFlags.set("station_power", true);\n}\nreturn check;',
                            timeoutMs: form.vtt_properties.script?.timeoutMs || 500
                          }
                        }
                      })}
                      className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-400"
                    />
                    <span className="text-xs font-bold text-cyan-400">Script Enabled</span>
                  </label>
                </div>

                {form.vtt_properties.script?.enabled ? (
                  <div className="space-y-4 pt-1">
                    {/* Hook & Template Bar */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Execution Hook</label>
                        <select
                          value={form.vtt_properties.script.executionHook}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              script: { ...form.vtt_properties.script!, executionHook: e.target.value as ScriptHook }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200"
                        >
                          <option value="on_interact">on_interact (Operator clicks/interacts with asset)</option>
                          <option value="on_trigger">on_trigger (When spatial trigger/trap fires)</option>
                          <option value="on_turn_start">on_turn_start (At start of each combat round)</option>
                          <option value="on_destruct">on_destruct (When structure HP reaches 0)</option>
                          <option value="manual">manual (Architect explicit execution)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Insert Script Template</label>
                        <select
                          defaultValue=""
                          onChange={(e) => {
                            const val = e.target.value;
                            if (!val) return;
                            let newCode = '';
                            if (val === 'terminal') {
                              newCode = `// Terminal Data Hack (2d10 Tech Check + StoryFlags)\nconst roll = Dice.check2d10(3, 15);\nif (roll.success) {\n  StoryFlags.set("mainframe_access", true);\n  StoryFlags.set("security_status", "BYPASS");\n} else {\n  StoryFlags.set("security_status", "LOCKDOWN");\n}\nreturn roll;`;
                            } else if (val === 'door') {
                              newCode = `// Bulkhead Door Cycle & Audio\nconst isSealed = StoryFlags.get("door_sealed", false);\nStoryFlags.set("door_sealed", !isSealed);\nreturn { doorOpen: isSealed, message: isSealed ? "Bulkhead unsealed" : "Bulkhead locked" };`;
                            } else if (val === 'trauma') {
                              newCode = `// Explosive Detonation with Called Shot Trauma\nconst trauma = Trauma.evaluateCalledShot("torso", 24, 4);\nStoryFlags.set("detonation_occurred", true);\nreturn trauma;`;
                            } else if (val === 'med') {
                              newCode = `// Nano-Med Station (2d6 Healing)\nconst healRoll = Dice.roll(2, 6);\nconst totalHeal = healRoll.reduce((a, b) => a + b, 0);\nStoryFlags.set("med_charges_left", Math.max(0, StoryFlags.get("med_charges_left", 3) - 1));\nreturn { healApplied: totalHeal, dice: healRoll };`;
                            }
                            if (newCode) {
                              setForm({
                                ...form,
                                vtt_properties: {
                                  ...form.vtt_properties,
                                  script: { ...form.vtt_properties.script!, sourceCode: newCode }
                                }
                              });
                            }
                            e.target.value = '';
                          }}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200"
                        >
                          <option value="">-- Choose Template to Inject --</option>
                          <option value="terminal">Security Terminal Hack (2d10 + Flags)</option>
                          <option value="door">Bulkhead Door Toggle & Status</option>
                          <option value="trauma">Explosion & Trauma Evaluation</option>
                          <option value="med">Nano-Med Dispenser (2d6 Healing)</option>
                        </select>
                      </div>
                    </div>

                    {/* Autorun Option */}
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.vtt_properties.script.autorun ?? false}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            script: { ...form.vtt_properties.script!, autorun: e.target.checked }
                          }
                        })}
                        className="rounded border-slate-700 bg-slate-900 text-cyan-500"
                      />
                      <span className="text-[11px] text-slate-300">Autorun instantly on proximity without prompting confirmation</span>
                    </label>

                    {/* Script Code Area */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-slate-400">Macro JavaScript Source (Isolated QuickJS Sandbox)</span>
                        <span className="text-[10px] text-slate-500 font-mono">Globals: Dice, MathOps, Trauma, StoryFlags</span>
                      </div>
                      <textarea
                        rows={9}
                        value={form.vtt_properties.script.sourceCode}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            script: { ...form.vtt_properties.script!, sourceCode: e.target.value }
                          }
                        })}
                        className="w-full bg-slate-950 font-mono text-xs border border-slate-700 rounded-lg p-3 text-cyan-300 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                        spellCheck={false}
                      />
                    </div>

                    {/* Test Execution Bar */}
                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={handleTestScript}
                        disabled={isRunningScript}
                        className="flex items-center space-x-2 px-3 py-1.5 rounded bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 text-white font-mono text-xs font-semibold shadow transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{isRunningScript ? 'Executing...' : 'Run Test in QuickJS Sandbox'}</span>
                      </button>

                      <span className="text-[11px] text-slate-500">
                        Watchdog Timeout: {form.vtt_properties.script.timeoutMs}ms
                      </span>
                    </div>

                    {/* Live Sandbox Execution Output Console */}
                    {sandboxOutput && (
                      <div className="mt-3 p-3 bg-black/80 rounded border border-slate-800 font-mono text-xs space-y-2 animate-in fade-in duration-150">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                          <div className="flex items-center space-x-1.5">
                            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                            <span className="text-slate-300 font-bold">Sandbox Execution Result</span>
                          </div>
                          {sandboxOutput.timeMs !== undefined && (
                            <span className="text-[10px] text-slate-400">{sandboxOutput.timeMs} ms</span>
                          )}
                        </div>

                        {sandboxOutput.error ? (
                          <div className="text-red-400 flex items-start space-x-1.5">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                            <span>{sandboxOutput.error}</span>
                          </div>
                        ) : (
                          <div className="space-y-1.5">
                            <div>
                              <span className="text-slate-500 text-[10px]">Return Value:</span>
                              <pre className="text-emerald-400 bg-slate-950 p-2 rounded overflow-x-auto text-[11px] mt-1 border border-slate-900">
                                {typeof sandboxOutput.result === 'object' 
                                  ? JSON.stringify(sandboxOutput.result, null, 2) 
                                  : String(sandboxOutput.result)}
                              </pre>
                            </div>

                            {sandboxOutput.flags && Object.keys(sandboxOutput.flags).length > 0 && (
                              <div>
                                <span className="text-slate-500 text-[10px]">Mutated StoryFlags:</span>
                                <pre className="text-cyan-300 bg-slate-950 p-2 rounded overflow-x-auto text-[11px] mt-1 border border-slate-900">
                                  {JSON.stringify(sandboxOutput.flags, null, 2)}
                                </pre>
                              </div>
                            )}

                            {Array.isArray(sandboxOutput.actions) && sandboxOutput.actions.length > 0 && (
                              <div>
                                <span className="text-slate-500 text-[10px]">
                                  Queued StageAPI Actions ({sandboxOutput.actions.length}):
                                </span>
                                <pre className="text-purple-300 bg-slate-950 p-2 rounded overflow-x-auto text-[11px] mt-1 border border-slate-900">
                                  {JSON.stringify(sandboxOutput.actions, null, 2)}
                                </pre>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-slate-500 text-xs italic">
                    Script execution is disabled for this asset. Enable the checkbox above to attach programmable macros and game event listeners.
                  </p>
                )}
              </div>
            </div>
          )}
  </>
);
