import React from 'react';
import { ShieldAlert, Cpu } from 'lucide-react';
import { CortexSmartPicker } from '../../../components/Codex/GuidedStudio/CortexSmartPicker';

const FLAW_SCOPES = [
  { label: 'Personal Hindrance (Counts toward +10 CP Max Creation Rebate)', type: 'Personal Hindrance', capExempt: false },
  { label: 'Choice-Bank Hindrance (LAW-34 TL/ML Downgrade — Exempt from +10 CP Cap)', type: 'Choice-Bank Hindrance (Cap-Exempt)', capExempt: true },
  { label: 'Innate Species Disadvantage (Exempt from +10 CP Cap)', type: 'Species Disadvantage', capExempt: true },
  { label: 'Social / Jurisdictional Stigma (Exempt from +10 CP Cap)', type: 'Species Disadvantage', capExempt: true }
];

const HINDRANCE_DOMAINS = [
  'Physical',
  'Mental & Psychological',
  'Social & Background',
  'Species Trait'
];

const SAVE_TYPES = [
  'Willpower Save (CR 15 Baseline)',
  'Fortitude Save (CR 15 Baseline)',
  'Reflex Save (CR 15 Baseline)',
  'Always Active (No Save)',
  'Custom CR Check'
];

/**
 * DisadvantageConfigurator
 * Specialized configurator for Hindrances, Flaws & Species Disadvantages (Operator Guide 1.09).
 */
export const DisadvantageConfigurator = ({
  formData = {},
  onChange,
  isEditMode = true,
  onOpenPicker = null,
  dbData = {},
  stepSection = 'all'
}) => {
  const showClassification = stepSection === 'all' || stepSection === 'classification';
  const showMechanics = stepSection === 'all' || stepSection === 'mechanics';

  const activeScope =
    formData.flaw_scope ||
    (formData.cap_exempt
      ? (/species/i.test(formData.disadvantage_type || '') ? FLAW_SCOPES[2].label : FLAW_SCOPES[1].label)
      : FLAW_SCOPES[0].label);

  const activeDomain = formData.domain || formData.classification || HINDRANCE_DOMAINS[0];
  const domainOptions = HINDRANCE_DOMAINS.includes(activeDomain)
    ? HINDRANCE_DOMAINS
    : [activeDomain, ...HINDRANCE_DOMAINS];

  const activeRebate =
    Math.abs(Number(formData.cp_refund ?? formData.refundCP ?? formData.cp_rebate ?? formData.cp ?? formData.costs?.cp ?? 2)) || 2;

  const tiersList = Array.isArray(formData.severity_tiers) ? formData.severity_tiers : [];

  return (
    <div className="space-y-4 font-mono">
      {showClassification && (
        <div className="p-4 bg-slate-950/80 border border-rose-500/35 rounded-2xl space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-rose-300 uppercase tracking-wider">
              <ShieldAlert size={14} />
              <span>Hindrance Scope, Domain & Character Point Rebate</span>
            </div>
            <span className="px-2 py-0.5 rounded bg-rose-950/80 border border-rose-500/40 text-[10px] text-rose-200">
              {formData.cap_exempt ? 'LAW-26 / LAW-34 Cap-Exempt' : 'Max +10 CP Personal Rebate Cap'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-2 space-y-1">
              <label className="text-[10.5px] font-bold text-slate-300 uppercase">Rebate Scope</label>
              <select
                disabled={!isEditMode}
                value={activeScope}
                onChange={(e) => {
                  const chosen = FLAW_SCOPES.find((s) => s.label === e.target.value) || FLAW_SCOPES[0];
                  onChange('flaw_scope', chosen.label);
                  onChange('disadvantage_type', chosen.type);
                  onChange('cap_exempt', chosen.capExempt);
                }}
                className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-200"
              >
                {FLAW_SCOPES.map((sc) => (
                  <option key={sc.label} value={sc.label}>
                    {sc.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10.5px] font-bold text-slate-300 uppercase">Domain</label>
              <select
                disabled={!isEditMode}
                value={activeDomain}
                onChange={(e) => {
                  onChange('domain', e.target.value);
                  onChange('classification', e.target.value);
                  onChange('type', e.target.value);
                }}
                className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-200"
              >
                {domainOptions.map((dom) => (
                  <option key={dom} value={dom}>
                    {dom}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10.5px] font-bold text-rose-300 uppercase">Base CP Rebate (1–30 CP)</label>
              <input
                type="number"
                min={1}
                max={30}
                disabled={!isEditMode}
                value={activeRebate}
                onChange={(e) => {
                  const rebate = Math.max(1, Math.min(30, parseInt(e.target.value, 10) || 2));
                  onChange('cp_rebate', rebate);
                  onChange('cp_refund', rebate);
                  onChange('refundCP', rebate);
                  onChange('cp_granted', rebate);
                  onChange('cp', -rebate);
                  onChange('bp', -rebate);
                  onChange('costs', { ...(formData.costs || {}), cp: -rebate, bp: -rebate });
                }}
                className="w-full p-2.5 bg-slate-900 border border-rose-500/40 rounded-xl text-xs text-rose-200"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10.5px] font-bold text-slate-300 uppercase">Severity / Tier Span</label>
              <input
                type="text"
                disabled={!isEditMode}
                value={formData.severity || formData.cp_label || ''}
                onChange={(e) => onChange('severity', e.target.value)}
                placeholder="e.g. Multi-Tier (3 / 6 / 9 CP)"
                className="w-full p-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-200"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10.5px] font-bold text-slate-300 uppercase">Canonical CP Value Label</label>
              <input
                type="text"
                disabled={!isEditMode}
                value={formData.cp_label || formData.cp_granted_label || ''}
                onChange={(e) => {
                  onChange('cp_label', e.target.value);
                  onChange('cp_granted_label', e.target.value);
                }}
                placeholder="e.g. 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)"
                className="w-full p-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-200"
              />
            </div>
          </div>

          {tiersList.length > 0 && (
            <div className="p-3 bg-slate-900/70 border border-rose-500/20 rounded-xl space-y-1.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-rose-300">
                Canonical Severity Tiers ({tiersList.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {tiersList.map((tier, idx) => (
                  <div key={`${tier.label}-${idx}`} className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[11px] text-slate-300">
                    <div className="font-bold text-rose-200">{tier.label}</div>
                    {tier.text && <div className="text-slate-400 line-clamp-2 mt-0.5">{tier.text}</div>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {showMechanics && (
        <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10.5px] font-bold text-slate-300 uppercase">Resistance / Save Check</label>
              <select
                disabled={!isEditMode}
                value={formData.save_type || SAVE_TYPES[0]}
                onChange={(e) => onChange('save_type', e.target.value)}
                className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-amber-200"
              >
                {SAVE_TYPES.map((sv) => (
                  <option key={sv} value={sv}>
                    {sv}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10.5px] font-bold text-slate-300 uppercase">Save Target CR</label>
              <input
                type="number"
                min={5}
                max={35}
                disabled={!isEditMode}
                value={formData.save_cr ?? 15}
                onChange={(e) => onChange('save_cr', parseInt(e.target.value, 10) || 15)}
                className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-cyan-200"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CortexSmartPicker
              label="Inflicted Status Conditions"
              sourceCollection="conditions"
              value={formData.inflicted_conditions}
              valueFormat="array"
              onChange={(val) => onChange('inflicted_conditions', val)}
              formData={formData}
              dbData={dbData}
              isEditMode={isEditMode}
              onOpenPicker={onOpenPicker}
              accentColor="#f43f5e"
              placeholder="Search Cortex conditions (e.g., Disoriented, Blind)..."
            />

            <CortexSmartPicker
              label="Prosthetic / Augmentation Counterplay"
              sourceCollection="augmentations"
              value={formData.mitigation_augmentations}
              valueFormat="array"
              onChange={(val) => onChange('mitigation_augmentations', val)}
              formData={formData}
              dbData={dbData}
              isEditMode={isEditMode}
              onOpenPicker={onOpenPicker}
              accentColor="#ec4899"
              placeholder="Implants or gear that suppress this flaw..."
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10.5px] font-bold text-slate-300 uppercase flex items-center gap-1.5">
              <Cpu size={12} className="text-rose-400" />
              <span>Trigger Stimulus, Severity Tiers & Penalty Mechanics</span>
            </label>
            <textarea
              rows={4}
              disabled={!isEditMode}
              value={formData.mechanic || formData.mechanics || ''}
              onChange={(e) => {
                onChange('mechanic', e.target.value);
                onChange('mechanics', e.target.value);
              }}
              placeholder="Specify exact trigger frequency, severity tiers, and mechanical penalties..."
              className="w-full p-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-slate-200"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10.5px] font-bold text-slate-300 uppercase">
              Field Mitigation & LAW-24 AP Buy-Off Rules
            </label>
            <textarea
              rows={3}
              disabled={!isEditMode}
              value={formData.rules || formData.special_rules || formData.buyoff_rule || ''}
              onChange={(e) => {
                onChange('rules', e.target.value);
                onChange('special_rules', e.target.value);
              }}
              placeholder="Document field countermeasures and permanent AP/Credit buy-off rules..."
              className="w-full p-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-slate-200"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(DisadvantageConfigurator);
