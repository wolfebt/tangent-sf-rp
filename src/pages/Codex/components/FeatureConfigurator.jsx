import React from 'react';
import { Award, ShieldAlert, Zap } from 'lucide-react';
import { CortexSmartPicker } from '../../../components/Codex/GuidedStudio/CortexSmartPicker';

const CANONICAL_FEATURE_CATEGORIES = [
  'Ability',
  'Combat',
  'Discipline',
  'General',
  'Karma',
  'Skill',
  'Special'
];

const ACQUISITION_MODES = [
  { value: 'Basic', label: 'Basic (Single Acquisition)' },
  { value: 'Multiple', label: 'Multiple (Distinct Domains / Weapons)' },
  { value: 'Staged', label: 'Staged / Ranked (Stacks by Rank)' },
  { value: 'Multi/Staged', label: 'Multi/Staged (Multiple & Ranked)' }
];

const ACTION_TRIGGERS = [
  'Passive / Always Active',
  'Single-Action',
  'Full-Round Commitment',
  'Reactive Strike / Interrupt',
  'Free Action (1/Turn)',
  'Full Round Action'
];

/**
 * FeatureConfigurator
 * Specialized configurator for Operator Features & Feats (Operator Guide 1.08 — 3 CP Canonical Base).
 */
export const FeatureConfigurator = ({
  formData = {},
  onChange,
  isEditMode = true,
  onOpenPicker = null,
  dbData = {},
  stepSection = 'all'
}) => {
  const showClassification = stepSection === 'all' || stepSection === 'classification';
  const showMechanics = stepSection === 'all' || stepSection === 'mechanics';

  const activeCategory = formData.category || formData.feature_category || 'General';
  const categoryOptions = CANONICAL_FEATURE_CATEGORIES.includes(activeCategory)
    ? CANONICAL_FEATURE_CATEGORIES
    : [activeCategory, ...CANONICAL_FEATURE_CATEGORIES];

  const isRanked = Boolean(formData.is_ranked || formData.staged);
  const isMultiple = Boolean(formData.is_multiple || formData.multi);
  const activeAcqMode = formData.acquisition_type || formData.feature_mode || (
    isMultiple && isRanked ? 'Multi/Staged'
      : isRanked ? 'Staged'
        : isMultiple ? 'Multiple'
          : (formData.repeatable ? 'Staged' : 'Basic')
  );

  const handleAcquisitionChange = (mode) => {
    const nextRanked = mode === 'Staged' || mode === 'Multi/Staged';
    const nextMultiple = mode === 'Multiple' || mode === 'Multi/Staged';
    onChange('acquisition_type', mode);
    onChange('feature_mode', mode);
    onChange('is_ranked', nextRanked);
    onChange('staged', nextRanked);
    onChange('is_multiple', nextMultiple);
    onChange('multi', nextMultiple);
    onChange('repeatable', nextRanked || nextMultiple);
  };

  return (
    <div className="space-y-4 font-mono">
      {showClassification && (
        <div className="p-4 bg-slate-950/80 border border-purple-500/35 rounded-2xl space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-purple-300 uppercase tracking-wider">
              <Award size={14} />
              <span>Feature Taxonomy, CP Cost & Repeatability</span>
            </div>
            <span className="px-2 py-0.5 rounded bg-purple-950/80 border border-purple-500/40 text-[10px] text-purple-200">
              Canonical Feat = 3 CP (2 CP Recommended)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-[10.5px] font-bold text-slate-300 uppercase">Feature Category</label>
              <select
                disabled={!isEditMode}
                value={activeCategory}
                onChange={(e) => {
                  const cat = e.target.value;
                  onChange('category', cat);
                  onChange('type', cat.toLowerCase());
                }}
                className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-200"
              >
                {categoryOptions.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10.5px] font-bold text-slate-300 uppercase">Character Point (CP) Cost</label>
              <input
                type="number"
                min={1}
                max={15}
                disabled={!isEditMode}
                value={formData.cp ?? formData.costs?.cp ?? 3}
                onChange={(e) => {
                  const cp = Math.max(1, parseInt(e.target.value, 10) || 3);
                  onChange('cp', cp);
                  onChange('bp', cp);
                  onChange('costs', { ...(formData.costs || {}), cp, bp: cp });
                }}
                className="w-full p-2.5 bg-slate-900 border border-purple-500/40 rounded-xl text-xs text-purple-200"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10.5px] font-bold text-slate-300 uppercase">Acquisition Progression</label>
              <select
                disabled={!isEditMode}
                value={activeAcqMode}
                onChange={(e) => handleAcquisitionChange(e.target.value)}
                className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-slate-200"
              >
                {ACQUISITION_MODES.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {showMechanics && (
        <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wider">
            <ShieldAlert size={14} />
            <span>Structured Prerequisites & Action Trigger</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CortexSmartPicker
              label="Prerequisite Skills / Prior Features"
              sourceCollection="skills"
              value={formData.prerequisites ?? formData.prerequisite ?? formData.prerequisite_text ?? ''}
              valueFormat="array"
              onChange={(val) => {
                onChange('prerequisites', val);
                onChange('prerequisite', val);
              }}
              formData={formData}
              dbData={dbData}
              isEditMode={isEditMode}
              onOpenPicker={onOpenPicker}
              accentColor="#f59e0b"
              helperText="Type requirements (e.g., 'Agility 2+', 'Combat Skill 6+') or select Cortex skills."
              placeholder="Add prerequisite (e.g., Combat Skill 6+, Agility 2+)..."
            />

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10.5px] font-bold text-slate-300 uppercase flex items-center gap-1.5">
                  <Zap size={12} className="text-cyan-400" />
                  <span>Action Economy Trigger</span>
                </label>
                <select
                  disabled={!isEditMode}
                  value={formData.action_type || ACTION_TRIGGERS[0]}
                  onChange={(e) => onChange('action_type', e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-cyan-200"
                >
                  {ACTION_TRIGGERS.map((trig) => (
                    <option key={trig} value={trig}>
                      {trig}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10.5px] font-bold text-slate-300 uppercase">
              Canonical Tactical Benefit & Mechanical Rule
            </label>
            <textarea
              rows={4}
              disabled={!isEditMode}
              value={formData.mechanic || formData.mechanics || formData.benefit || formData.effect || ''}
              onChange={(e) => {
                onChange('mechanic', e.target.value);
                onChange('mechanics', e.target.value);
                onChange('benefit', e.target.value);
              }}
              placeholder="Specify exact check bonuses, stance enhancements, reaction triggers, or DR/damage adjustments..."
              className="w-full p-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-slate-200"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10.5px] font-bold text-slate-300 uppercase">
              Special Rules, Stacking & Purpose Notes
            </label>
            <textarea
              rows={3}
              disabled={!isEditMode}
              value={formData.rules || formData.special_rules || formData.special || ''}
              onChange={(e) => {
                onChange('rules', e.target.value);
                onChange('special_rules', e.target.value);
              }}
              placeholder="Document LAW references, ranking limits, or special edge cases..."
              className="w-full p-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-slate-200"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(FeatureConfigurator);
