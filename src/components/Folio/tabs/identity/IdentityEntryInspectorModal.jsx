import React from 'react';
import { X } from 'lucide-react';
import FolioTooltip from '../../shared/FolioTooltip';
import SkillChoiceSelector from '../../shared/SkillChoiceSelector';
import { SPECIES_LINEAGES, resolveSpeciesLineageName } from '../../../../data/speciesData';
import { formatSpeciesTrait } from '../../../../utils/speciesDisplayUtils';
import {
  extractNameList,
  getSkillTrainingStatus,
  getFeatureAcquiredStatus
} from '../../utils/identityStatusHelpers';

export const IdentityEntryInspectorModal = ({
  inspectItem,
  onClose,
  onOpenAssetModal,
  characterData,
  dbData
}) => {
  if (!inspectItem) return null;

  const { item, categoryKey, title } = inspectItem;

  return (
    <div
      className="fixed inset-0 z-[250] flex items-start justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 pt-10 sm:pt-14 md:pt-16 pb-12 overflow-y-auto select-none font-sans"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 border border-cyan-500/60 rounded-xl max-w-3xl w-full p-4 sm:p-6 shadow-2xl flex flex-col max-h-[85vh] sm:max-h-[88vh] text-slate-100 animate-in fade-in zoom-in-95 duration-150"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-start border-b border-slate-800 pb-3 mb-4 shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-950 text-cyan-400 border border-cyan-500/40">
                {categoryKey}
              </span>
              {item.id && (
                <span className="text-[10px] font-mono text-slate-500">
                  #{item.id}
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold text-slate-100 mt-1 flex items-center gap-2">
              <span>{item.name || item.title || title}</span>
            </h2>
            {item.parent_species && (
              <p className="text-xs text-cyan-400/90 font-mono">
                Lineage: {resolveSpeciesLineageName(item, dbData?.species_lineage || SPECIES_LINEAGES) || item.parent_species}
              </p>
            )}
            {item.sphere && (
              <p className="text-xs text-amber-400/90 font-mono">
                Sphere: {item.sphere}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            {onOpenAssetModal && !categoryKey?.toLowerCase().includes('archetype') && !title?.toLowerCase().includes('archetype') && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAssetModal(categoryKey, title, 'edit', null, item);
                }}
                className="px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider bg-slate-800 hover:bg-slate-700 border border-amber-500/60 text-amber-300 hover:text-amber-100 transition-all flex items-center gap-1 cursor-pointer"
                title="Edit database record"
              >
                <span>✏️</span>
                <span className="hidden sm:inline">Edit in Database</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer text-xl leading-none"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-4 text-xs text-slate-300">
          {/* Quote / Mandate */}
          {(item.quote || item.driving_mandate || item.mandate) && (
            <div className="bg-slate-950/80 p-3 rounded-lg border border-cyan-500/30 text-cyan-200 italic font-serif text-sm">
              &quot;{item.quote || item.driving_mandate || item.mandate}&quot;
            </div>
          )}

          {/* Specification Chips */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-950/50 p-2.5 rounded-lg border border-slate-800">
            {item.tech_level !== undefined && (
              <div>
                <span className="text-[10px] text-slate-500 block uppercase">Tech Level</span>
                <strong className="text-slate-200 font-mono">TL {item.tech_level}</strong>
              </div>
            )}
            {item.meta_level !== undefined && (
              <div>
                <span className="text-[10px] text-slate-500 block uppercase">Meta Level</span>
                <strong className="text-slate-200 font-mono">ML {item.meta_level}</strong>
              </div>
            )}
            {item.skill_points !== undefined && (
              <div>
                <span className="text-[10px] text-slate-500 block uppercase">Skill Points</span>
                <strong className="text-cyan-300 font-mono">{item.skill_points} SP</strong>
              </div>
            )}
            {item.capital_world && (
              <div>
                <span className="text-[10px] text-slate-500 block uppercase">Capital World</span>
                <strong className="text-slate-200">{item.capital_world}</strong>
              </div>
            )}
            {item.archetype && (
              <div className="col-span-2">
                <span className="text-[10px] text-slate-500 block uppercase">Archetype / Focus</span>
                <strong className="text-amber-300">{item.archetype}</strong>
              </div>
            )}
          </div>

          {/* Lore / Description */}
          {(item.description || item.body || item.summary) && (
            <div className="space-y-1.5">
              <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] text-cyan-400">
                Comprehensive Folio &amp; Lore
              </h4>
              <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 leading-relaxed whitespace-pre-line text-slate-300">
                {item.description || item.body || item.summary}
              </div>
            </div>
          )}

          {/* Skills Section */}
          {(() => {
            const allSkills = extractNameList(
              item.professional_skills ||
              item.society_skills ||
              item.skill_package ||
              item.essential_skills ||
              item.bonus_skill_choices ||
              item.skills
            );
            if (allSkills.length === 0) return null;

            return (
              <div className="space-y-1.5">
                <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] text-emerald-400">
                  Associated Skills ({allSkills.length})
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {allSkills.map(sk => {
                    const status = getSkillTrainingStatus(sk, characterData);
                    return (
                      <span
                        key={sk}
                        className={`px-2.5 py-1 rounded text-xs font-mono border ${
                          status.isTrained
                            ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold'
                            : 'bg-slate-950 border-slate-800 text-slate-400'
                        }`}
                      >
                        {sk} {status.isTrained ? `[Trained Rank ${status.rank}] ✓` : ''}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* Traits & Features Section */}
          {(() => {
            const allTraits = extractNameList(
              item.inherent_features ||
              item.signature_traits ||
              item.signature_features ||
              item.bonus_feature_choices ||
              item.traits ||
              item.trait ||
              item.bonus_features ||
              item.features
            );
            if (allTraits.length === 0) return null;

            return (
              <div className="space-y-1.5">
                <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] text-amber-400">
                  Features, Traits &amp; Bonuses ({allTraits.length})
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {allTraits.map(t => {
                    const acquired = getFeatureAcquiredStatus(t, characterData);
                    const info = formatSpeciesTrait(t, item);
                    return (
                      <FolioTooltip
                        key={info.label}
                        title={info.tooltip.title}
                        badge={info.tooltip.badge}
                        badgeColor={info.category === 'Humanoid Special Ability' ? 'purple' : info.category === 'Special Ability' ? 'amber' : 'cyan'}
                        description={info.tooltip.description}
                        formula={info.tooltip.formula}
                        rules={info.tooltip.rules}
                        cost={info.tooltip.cost}
                      >
                        <div
                          className={`p-2.5 rounded-lg text-xs border cursor-help transition-colors flex flex-col gap-0.5 ${
                            acquired
                              ? 'bg-amber-950/60 border-amber-500 text-amber-100'
                              : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 font-mono font-bold">
                            <span className={acquired ? 'text-amber-200' : 'text-slate-200'}>
                              {info.label}
                            </span>
                            {acquired && <span className="text-amber-400">✓</span>}
                          </div>
                          {info.description && (
                            <p className="text-[11px] text-slate-300 font-sans leading-snug">
                              {info.description}
                            </p>
                          )}
                          {info.mechanic && (
                            <p className="text-[10px] font-mono text-amber-300/90 leading-snug">
                              [{info.mechanic}]
                            </p>
                          )}
                          {acquired && (
                            <SkillChoiceSelector
                              item={info.canonical || { name: info.name || info.label, mechanic: info.mechanic }}
                              itemType="trait"
                              compact
                            />
                          )}
                        </div>
                      </FolioTooltip>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* Faction Sociological Profile */}
          {categoryKey === 'factions' && (
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] text-purple-400">
                Sociological &amp; Strategic Profile
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                {item.core_beliefs && (
                  <div className="bg-slate-950/60 p-2 rounded border border-slate-800">
                    <span className="text-purple-400 font-bold block mb-0.5">Core Beliefs:</span>
                    <p className="text-slate-300">{item.core_beliefs}</p>
                  </div>
                )}
                {item.social_structure && (
                  <div className="bg-slate-950/60 p-2 rounded border border-slate-800">
                    <span className="text-purple-400 font-bold block mb-0.5">Social Structure:</span>
                    <p className="text-slate-300">{item.social_structure}</p>
                  </div>
                )}
                {item.social_strengths && (
                  <div className="bg-slate-950/60 p-2 rounded border border-slate-800">
                    <span className="text-emerald-400 font-bold block mb-0.5">Social Strengths:</span>
                    <p className="text-slate-300">{item.social_strengths}</p>
                  </div>
                )}
                {item.social_weaknesses && (
                  <div className="bg-slate-950/60 p-2 rounded border border-slate-800">
                    <span className="text-rose-400 font-bold block mb-0.5">Social Weaknesses:</span>
                    <p className="text-slate-300">{item.social_weaknesses}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mechanics & Rules Notes */}
          {(item.mechanic || item.note) && (
            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] text-cyan-400">
                Mechanics &amp; System Rules
              </h4>
              <p className="bg-slate-950/60 p-2.5 rounded border border-slate-800 text-slate-300 leading-relaxed font-mono text-[11px]">
                {item.mechanic || item.note}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 mt-3 border-t border-slate-800 flex justify-between items-center text-xs text-slate-500 shrink-0">
          <span className="font-mono text-[10px]">
            {item.id ? `Record ID: ${item.id}` : 'Canonical Record'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold uppercase tracking-wider text-xs transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default IdentityEntryInspectorModal;
