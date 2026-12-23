import React from 'react';
import { Dices, Zap, Lock, Sparkles, Edit3 } from 'lucide-react';
import { ATTRIBUTE_OPTIONS } from './skillsTabConfig';
import { CATEGORY_CONFIG_MAP } from './skillsTabConfig';
import { getEnrichedSkillData } from '../../../../data/skillsData';
import { getEnrichedInvocationData } from '../../../../data/invocationsData';
import { resolveMetaSkillForInvocation, isSpecialAbility } from '../../../../utils/metaphysicsUtils';
import { META_KEY_ABILITY_OPTIONS, resolveAttuneKeyAttribute } from '../../../../utils/metaKeyAbility';
import FolioTooltip from '../../shared/FolioTooltip';
import { checkPrerequisite } from '../../../../utils/prerequisiteEvaluator';
import { confirmTypedDeletion } from '../../../../utils/confirmationUtils';

export const SkillRowCard = ({ skill, archetypeEssentialSkills, attuneKeyInfo, characterData, defaultSkillIds, editingSkillAttrId, getAttrTotal, getDisciplineForSkill, getPillarRecommendations, getSkillBreakdown, getSkillMod, getSkillRank, getSkillTotal, handleDeleteSkill, handleDeleteSpecOrInv, handleOpenInvocationDataset, handleOpenSkillDataset, handleUpdateSpecOrInv, hasAnyAwakened, isAdmin, isSheetLocked, isStatsLocked, onOpenSelectorModal, openDiceRoller, setEditingSkillAttrId, specializationsByBaseSkill, unlockedDisciplines, updateField }) => {
    const isCustom = !defaultSkillIds.has(skill.id);
    const isAttune = skill.id === 'meta-attune';
    const discKey = getDisciplineForSkill(skill);
    const isDisciplineSkill = (skill.group === 'meta' || skill.id.startsWith('meta-')) && !isAttune && Boolean(discKey);
    const cleanId = skill.id.replace(/^[a-z]+-/, '');

    const cleanName = (skill.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const isArchetypeEssential = archetypeEssentialSkills.has(cleanName) || archetypeEssentialSkills.has(cleanId.toLowerCase().replace(/[^a-z0-9]/g, ''));

    // Locking rules:
    // 1. Attune is locked unless character has ANY awakened feature
    // 2. Discipline skills are locked unless character has THAT specific awakened discipline
    let isDisciplineLocked = false;
    let lockMessage = '';

    if (isAttune) {
      if (!hasAnyAwakened) {
        isDisciplineLocked = true;
        lockMessage = "Attune requires purchasing or possessing any Awakened feature in the Features tab";
      }
    } else if (isDisciplineSkill) {
      if (!unlockedDisciplines.has(discKey)) {
        isDisciplineLocked = true;
        lockMessage = `Requires possessing the Awakened: ${discKey.charAt(0).toUpperCase() + discKey.slice(1)} feature`;
      }
    }

    const breakdown = getSkillBreakdown ? getSkillBreakdown(skill) : null;
    const enrichedSkill = getEnrichedSkillData(skill);
    const rank = breakdown?.rank ?? getSkillRank(skill);
    const mod = breakdown?.totalModifier ?? getSkillMod(skill);
    const isMetaKeySkill = isAttune || isDisciplineSkill;
    const baseAttr = characterData?.[`skill-${skill.id}-base`]
      || characterData?.[`skill-${cleanId}-base`]
      || (isMetaKeySkill ? attuneKeyInfo.attrKey : '')
      || skill.baseAttr
      || '';
    const baseAttrLabel = breakdown?.baseAttrLabel || ATTRIBUTE_OPTIONS.find((opt) => opt.value === baseAttr)?.label || '--';
    const attrOptionsForRow = isMetaKeySkill
      ? META_KEY_ABILITY_OPTIONS.map((opt) => ({
          value: opt.value,
          label: `${opt.short}${attuneKeyInfo?.recommended?.attrKey === opt.value ? ' ★' : ''}`,
          title: `${opt.label} — ${opt.tradition}`,
        }))
      : ATTRIBUTE_OPTIONS;
    const handleBaseAttrChange = (nextAttr) => {
      if (isDisciplineLocked || isStatsLocked) return;
      updateField(`skill-${skill.id}-base`, nextAttr);
      if (isAttune) updateField('meta_key_ability', nextAttr);
    };
    const baseSkillTotal = breakdown?.score ?? getSkillTotal(skill);
    const linkedSpecs = specializationsByBaseSkill[skill.id] || specializationsByBaseSkill[cleanId] || [];
    const pillarRecs = getPillarRecommendations(skill);

    const groupName = skill.group ? skill.group.charAt(0).toUpperCase() + skill.group.slice(1) : 'General';
    const badgeColor = isDisciplineSkill ? 'purple' : (CATEGORY_CONFIG_MAP[skill.group]?.key === 'physical' ? 'emerald' : CATEGORY_CONFIG_MAP[skill.group]?.key === 'mental' ? 'blue' : CATEGORY_CONFIG_MAP[skill.group]?.key === 'social' ? 'cyan' : CATEGORY_CONFIG_MAP[skill.group]?.key === 'combat' ? 'amber' : 'purple');
    const skillDesc = characterData?.[`skill-${skill.id}-description`] || characterData?.[`skill-${skill.id}-desc`] || skill.description || 'Core persona skill.';
    const sourceEntry = characterData?.skillSources?.[skill.id] || characterData?.skillSources?.[cleanId] || null;
    const sourceLabels = sourceEntry
      ? [
          ['archetype', 'Archetype'],
          ['species', 'Species'],
          ['origin', 'Origin'],
          ['faction', 'Faction'],
          ['occupation', 'Occupation'],
          ['general', 'General'],
          ['manual', 'Manual']
        ]
          .map(([slot, label]) => {
            const val = parseInt(sourceEntry[slot], 10) || 0;
            return val !== 0 ? `${label} ${val > 0 ? `+${val}` : val}` : null;
          })
          .filter(Boolean)
      : [];
    const sourceSummary = sourceLabels.length > 0 ? `Sources: ${sourceLabels.join(', ')}` : null;

    return (
      <div key={skill.id} className="space-y-1.5">
        {/* Desktop / Tablet Grid View (>= 640px) */}
        <div
          className={`folio-skill-row-desktop group/skill grid-cols-12 items-center gap-2 py-1 px-2 rounded transition-colors text-xs border ${
            isDisciplineLocked
              ? 'bg-slate-950/40 opacity-60 border-slate-800/60'
              : 'bg-slate-900/50 hover:bg-slate-800/60 border-slate-800/40'
          }`}
          data-context-zone="folio"
          data-context-category="skills"
          data-context-subcategory={skill.group || 'general'}
          data-context-entity-id={skill.id}
          data-context-entity-type="skill"
          data-context-entity-title={skill.name}
          data-context-entity-data={JSON.stringify(enrichedSkill)}
          title={isDisciplineLocked ? lockMessage : undefined}
        >
          <div className="col-span-4 flex items-center justify-between pr-1 overflow-hidden">
            <div className="flex items-center gap-1.5 truncate">
              <FolioTooltip
                title={skill.name}
                badge={`${groupName} Skill`}
                badgeColor={badgeColor}
                description={isDisciplineLocked ? `${lockMessage}. ${skillDesc}` : skillDesc}
                formula={breakdown?.formula || `Total (${baseSkillTotal}) = Rank (${rank}) + Base ${baseAttrLabel} + Mod (${mod})`}
                skillBreakdown={breakdown}
                associatedEquipment={breakdown?.equipment}
                tags={['Max Rank: 20', `Base: ${baseAttrLabel}`, groupName.toUpperCase(), ...(sourceSummary ? [sourceSummary] : []), ...pillarRecs.map(p => `${p.name}: ${p.detail}`)]}
                adminAction={isAdmin ? { label: 'View / Edit Dataset', onClick: () => handleOpenSkillDataset(skill) } : null}
                showInfoIcon={true}
              >
                <span className={`font-medium ${isDisciplineLocked ? 'text-slate-500' : 'text-slate-200 hover:text-cyan-300'} truncate transition-colors`}>
                  {skill.name}
                </span>
              </FolioTooltip>
              {pillarRecs.length > 0 && (
                <div className="flex items-center gap-1 shrink-0 ml-0.5" title={pillarRecs.map(p => p.tooltip).join(' • ')}>
                  {pillarRecs.map((pillar) => (
                    <span
                      key={pillar.id}
                      className={`w-2 h-2 rounded-full shrink-0 ${pillar.dotClass}`}
                      title={pillar.tooltip}
                    />
                  ))}
                </div>
              )}
              {isDisciplineLocked && (
                <span
                  className="text-[9px] font-mono font-bold text-amber-400/90 bg-amber-950/70 border border-amber-900/60 px-1.5 py-0.2 rounded shrink-0"
                  title={lockMessage}
                >
                  🔒 Locked
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {isAdmin && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenSkillDataset(skill);
                  }}
                  className="opacity-0 group-hover/skill:opacity-100 transition-opacity p-1 rounded hover:bg-cyan-950/80 border border-transparent hover:border-cyan-500/50 text-slate-400 hover:text-cyan-300 cursor-pointer"
                  title={`View / Edit ${skill.name} Dataset (Matrix Studio)`}
                >
                  <Edit3 size={11} />
                </button>
              )}
              {(skill.group === 'meta' || skill.id.startsWith('meta-')) && !isDisciplineLocked && !isSheetLocked && onOpenSelectorModal && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenSelectorModal('invocations', `${skill.name} Invocations (Omnicortex)`, 'invocations', skill.discipline || skill.name);
                  }}
                  className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-purple-950/90 hover:bg-purple-900 border border-purple-800 hover:border-purple-500 text-purple-300 hover:text-purple-100 transition-colors flex items-center gap-0.5 cursor-pointer shadow-sm"
                  title={`Browse Omnicortex Invocations for ${skill.name}`}
                >
                  <Zap size={9} className="text-purple-400" />
                  <span>+ Inv</span>
                </button>
              )}
              {isCustom && !isDisciplineLocked && !isSheetLocked && (
                <button
                  type="button"
                  onClick={async () => {
                    if (await confirmTypedDeletion(skill.name, 'custom skill')) {
                      handleDeleteSkill(skill.id);
                    }
                  }}
                  className="text-red-400/60 hover:text-red-400 font-bold px-1 text-xs shrink-0 cursor-pointer"
                  title="Delete Custom Skill"
                >
                  &times;
                </button>
              )}
            </div>
          </div>

          {/* Rank Input (Max Level 20) */}
          {isSheetLocked ? (
            <span className="col-span-2 text-center font-mono font-bold text-xs text-slate-200">
              {rank}
            </span>
          ) : (
            <input
              type="number"
              min="0"
              max="20"
              disabled={isDisciplineLocked || isStatsLocked}
              value={rank}
              onChange={(e) => {
                if (isDisciplineLocked || isStatsLocked) return;
                const val = Math.min(20, Math.max(0, parseInt(e.target.value, 10) || 0));
                updateField(`skill-${skill.id}-rank`, val);
              }}
              title={isStatsLocked ? 'Skill rank locked during active game session. Request Architect AP update.' : isDisciplineLocked ? lockMessage : (sourceSummary || undefined)}
              className={`col-span-2 text-center bg-slate-950 border ${
                isDisciplineLocked || isStatsLocked 
                  ? 'border-slate-800 text-slate-600 cursor-not-allowed opacity-75' 
                  : 'border-slate-700 focus:border-cyan-400 text-slate-100'
              } rounded py-0.5 outline-none text-xs font-mono`}
            />
          )}

          {/* Base Attr Compact Badge (Opens Select on Click) */}
          {isSheetLocked || (editingSkillAttrId !== skill.id) ? (
            <div className="col-span-3 flex justify-center">
              <button
                type="button"
                disabled={isSheetLocked || isDisciplineLocked || isStatsLocked}
                onClick={() => {
                  if (!isSheetLocked && !isDisciplineLocked && !isStatsLocked) {
                    setEditingSkillAttrId(skill.id);
                  }
                }}
                title={
                  isSheetLocked || isDisciplineLocked || isStatsLocked
                    ? baseAttrLabel
                    : isMetaKeySkill
                      ? `Key Ability: ${baseAttrLabel || 'WIS'} (Default: WIS; INT / CHA selectable — ${attuneKeyInfo.recommended.reason}) — Click to change`
                      : `Governing Attribute: ${baseAttrLabel || 'None'} — Click to change`
                }
                className={`px-2 py-0.5 rounded text-[10.5px] font-mono font-bold border transition-colors ${
                  isDisciplineLocked || isStatsLocked
                    ? 'bg-slate-950/60 border-slate-800/80 text-slate-600 cursor-not-allowed'
                    : baseAttr
                    ? 'bg-slate-900 hover:bg-cyan-950/60 border-slate-700/80 hover:border-cyan-500/50 text-cyan-300 cursor-pointer'
                    : 'bg-slate-950 hover:bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300 cursor-pointer'
                }`}
              >
                {baseAttr ? baseAttrLabel.replace(/\s*\([^)]*\)/, '').slice(0, 3).toUpperCase() : '--'}
              </button>
            </div>
          ) : (
            <select
              autoFocus
              value={baseAttr}
              disabled={isDisciplineLocked || isStatsLocked}
              onBlur={() => setEditingSkillAttrId(null)}
              onChange={(e) => {
                handleBaseAttrChange(e.target.value);
                setEditingSkillAttrId(null);
              }}
              className="col-span-3 bg-slate-950 border border-cyan-400 text-slate-200 rounded py-0.5 text-center outline-none text-xs"
            >
              <option value="">--</option>
              {attrOptionsForRow.map((opt) => (
                <option key={opt.value} value={opt.value} title={opt.title}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}

          {/* Mod */}
          <span className={`col-span-1 text-center font-mono ${isDisciplineLocked ? 'text-slate-600' : 'text-slate-400'}`}>
            {mod}
          </span>

          {/* Total Base Skill Score & Roll Trigger */}
          <div className="col-span-2 flex items-center justify-center gap-1.5">
            <span className={`font-mono font-bold ${isDisciplineLocked ? 'text-slate-600' : 'text-cyan-300'}`}>
              {baseSkillTotal}
            </span>
            <button
              type="button"
              disabled={isDisciplineLocked}
              onClick={(e) => {
                if (isDisciplineLocked) return;
                openDiceRoller({
                  label: `${skill.name} ${baseSkillTotal >= 0 ? `+${baseSkillTotal}` : baseSkillTotal}`,
                  baseModifier: baseSkillTotal,
                  expression: `2d10${baseSkillTotal !== 0 ? (baseSkillTotal > 0 ? `+${baseSkillTotal}` : `${baseSkillTotal}`) : ''}`,
                  rollMode: 'normal',
                  characterName: characterData['char-name'] || 'Persona',
                  personaId: characterData['character-doc-id'] || characterData.id,
                  autoRoll: e?.shiftKey || false
                });
              }}
              className={`p-1 rounded transition-all flex items-center justify-center cursor-pointer ${
                isDisciplineLocked
                  ? 'opacity-40 cursor-not-allowed text-slate-600'
                  : 'bg-rose-950/80 hover:bg-rose-900 border border-rose-500/50 hover:border-rose-400 text-rose-300 hover:text-white shadow-sm'
              }`}
              title={isDisciplineLocked ? lockMessage : `Check ${skill.name} (2d10 + ${baseSkillTotal}). Shift-click to quick-roll.`}
            >
              <Dices size={11} />
            </button>
          </div>
        </div>

        {/* Mobile View (< 640px) */}
        <div
          className={`folio-skill-row-mobile group/skill flex-col gap-1.5 p-2 rounded transition-colors text-xs border ${
            isDisciplineLocked
              ? 'bg-slate-950/40 opacity-60 border-slate-800/60'
              : 'bg-slate-900/60 hover:bg-slate-800/60 border-slate-800/60'
          }`}
          data-context-zone="folio"
          data-context-category="skills"
          data-context-subcategory={skill.group || 'general'}
          data-context-entity-id={skill.id}
          data-context-entity-type="skill"
          data-context-entity-title={skill.name}
          data-context-entity-data={JSON.stringify(enrichedSkill)}
          title={isDisciplineLocked ? lockMessage : undefined}
        >
          {/* Top Line: Name + Status + Delete + Total Badge */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <FolioTooltip
                title={skill.name}
                badge={`${groupName} Skill`}
                badgeColor={badgeColor}
                description={isDisciplineLocked ? `${lockMessage}. ${skillDesc}` : skillDesc}
                formula={breakdown?.formula || `Total (${baseSkillTotal}) = Rank (${rank}) + Base ${baseAttrLabel} + Mod (${mod})`}
                skillBreakdown={breakdown}
                associatedEquipment={breakdown?.equipment}
                tags={['Max Rank: 20', `Base: ${baseAttrLabel}`, groupName.toUpperCase(), ...(sourceSummary ? [sourceSummary] : []), ...pillarRecs.map(p => `${p.name}: ${p.detail}`)]}
                adminAction={isAdmin ? { label: 'View / Edit Dataset', onClick: () => handleOpenSkillDataset(skill) } : null}
                showInfoIcon={true}
              >
                <span className={`font-semibold ${isDisciplineLocked ? 'text-slate-500' : 'text-slate-100 hover:text-cyan-300'} truncate transition-colors`}>
                  {skill.name}
                </span>
              </FolioTooltip>
              {pillarRecs.length > 0 && (
                <div className="flex items-center gap-1 shrink-0 ml-0.5" title={pillarRecs.map(p => p.tooltip).join(' • ')}>
                  {pillarRecs.map((pillar) => (
                    <span
                      key={pillar.id}
                      className={`w-2 h-2 rounded-full shrink-0 ${pillar.dotClass}`}
                      title={pillar.tooltip}
                    />
                  ))}
                </div>
              )}
              {isDisciplineLocked && (
                <span
                  className="text-[9px] font-mono font-bold text-amber-400/90 bg-amber-950/70 border border-amber-900/60 px-1.5 py-0.2 rounded shrink-0"
                  title={lockMessage}
                >
                  🔒 Locked
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className={`px-2 py-0.5 rounded font-mono font-bold text-xs ${
                isDisciplineLocked ? 'bg-slate-800 text-slate-500' : 'bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 shadow-sm'
              }`}>
                Score: {baseSkillTotal}
              </span>
              <button
                type="button"
                disabled={isDisciplineLocked}
                onClick={(e) => {
                  if (isDisciplineLocked) return;
                  openDiceRoller({
                    label: `${skill.name} ${baseSkillTotal >= 0 ? `+${baseSkillTotal}` : baseSkillTotal}`,
                    baseModifier: baseSkillTotal,
                    expression: `2d10${baseSkillTotal !== 0 ? (baseSkillTotal > 0 ? `+${baseSkillTotal}` : `${baseSkillTotal}`) : ''}`,
                    rollMode: 'normal',
                    characterName: characterData['char-name'] || 'Persona',
                    personaId: characterData['character-doc-id'] || characterData.id,
                    autoRoll: e?.shiftKey || false
                  });
                }}
                className={`px-1.5 py-0.5 rounded text-[11px] font-mono font-bold flex items-center gap-0.5 cursor-pointer ${
                  isDisciplineLocked
                    ? 'opacity-40 cursor-not-allowed bg-slate-900 border border-slate-800 text-slate-600'
                    : 'bg-rose-950/80 hover:bg-rose-900 border border-rose-500/50 text-rose-300'
                }`}
                title={isDisciplineLocked ? lockMessage : `Check ${skill.name} (2d10 + ${baseSkillTotal}). Shift-click to quick-roll.`}
              >
                <Dices size={11} />
                <span>Check</span>
              </button>
              {isAdmin && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenSkillDataset(skill);
                  }}
                  className="p-1 rounded bg-slate-950/60 hover:bg-cyan-950 border border-slate-800 hover:border-cyan-500/50 text-slate-400 hover:text-cyan-300 cursor-pointer"
                  title={`View / Edit ${skill.name} Dataset`}
                >
                  <Edit3 size={11} />
                </button>
              )}
              {isCustom && !isDisciplineLocked && !isSheetLocked && (
                <button
                  type="button"
                  onClick={async () => {
                    if (await confirmTypedDeletion(skill.name, 'custom skill')) {
                      handleDeleteSkill(skill.id);
                    }
                  }}
                  className="text-red-400/70 hover:text-red-400 font-bold p-1 text-sm shrink-0"
                  title="Delete Custom Skill"
                >
                  &times;
                </button>
              )}
            </div>
          </div>

          {/* Bottom Line: Rank Input + Base Attr Select + Mod */}
          <div className="flex items-center gap-2 text-[11px] font-mono pt-1 border-t border-slate-800/60">
            <div className="flex items-center gap-1">
              <span className="text-slate-400 text-[10px]">Rank:</span>
              {isSheetLocked ? (
                <span className="font-mono font-bold text-slate-200 px-1">
                  {rank}
                </span>
              ) : (
                <input
                  type="number"
                  min="0"
                  max="20"
                  disabled={isDisciplineLocked || isStatsLocked}
                  value={rank}
                  onChange={(e) => {
                    if (isDisciplineLocked || isStatsLocked) return;
                    const val = Math.min(20, Math.max(0, parseInt(e.target.value, 10) || 0));
                    updateField(`skill-${skill.id}-rank`, val);
                  }}
                  className={`w-12 text-center bg-slate-950 border ${
                    isDisciplineLocked || isStatsLocked 
                      ? 'border-slate-800 text-slate-600 cursor-not-allowed opacity-75' 
                      : 'border-slate-700 focus:border-cyan-400 text-slate-100'
                  } rounded py-0.5 outline-none font-bold`}
                />
              )}
            </div>

            <div className="flex items-center gap-1 flex-1">
              <span className="text-slate-400 text-[10px]">Attr:</span>
              {isSheetLocked ? (
                <span className="font-mono text-slate-300 font-semibold px-1">
                  {baseAttrLabel}
                </span>
              ) : (
                <select
                  value={baseAttr}
                  disabled={isDisciplineLocked || isStatsLocked}
                  onChange={(e) => handleBaseAttrChange(e.target.value)}
                  className={`flex-1 bg-slate-950 border ${
                    isDisciplineLocked || isStatsLocked 
                      ? 'border-slate-800 text-slate-600 cursor-not-allowed opacity-75' 
                      : 'border-slate-700 focus:border-cyan-400 text-slate-300'
                  } rounded py-0.5 text-center outline-none`}
                >
                  <option value="">--</option>
                  {attrOptionsForRow.map((opt) => (
                    <option key={opt.value} value={opt.value} title={opt.title}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {mod !== 0 && (
              <span className="text-amber-400 text-[10px] shrink-0">
                Mod: {mod > 0 ? `+${mod}` : mod}
              </span>
            )}
          </div>
        </div>

        {/* Linked Specializations & Invocations List */}
        {linkedSpecs.map((spec) => {
          const specRank = Math.min(10, Math.max(0, parseInt(spec.rank || 0, 10)));
          const specMod = parseInt(spec.mod || 0, 10);
          const isMetaSkill = skill.group === 'meta' || skill.id.startsWith('meta-');
          const isInvocation = spec.isInvocation || (isMetaSkill && spec.category === 'invocations');
          const isSpecAbility = spec.isSpecialAbility || isSpecialAbility(spec.sourceInvocation || spec);
          const specAttrKey = spec.foundationAttribute || spec.sourceInvocation?.foundationAttribute || 'attr-intellect';
          const specAttrTotal = getAttrTotal ? getAttrTotal(specAttrKey) : (parseInt(characterData?.[specAttrKey] || 0, 10));
          const specTotal = isSpecAbility ? (specAttrTotal + specRank + specMod) : (baseSkillTotal + specRank + specMod);
          const isSpecLocked = isSpecAbility ? false : isDisciplineLocked;

          const prereqResult = checkPrerequisite(
            { ...spec, isSpecialAbility: isSpecAbility, skillId: skill.id, skillName: skill.name, baseSkillRank: rank },
            characterData,
            isInvocation ? 'invocations' : 'specializations'
          );
          const isPrereqUnmet = prereqResult.hasPrerequisite && !prereqResult.isPossessed;

          return (
            <React.Fragment key={spec.id}>
              {/* Desktop / Tablet View (>= 640px) */}
              <div
                className={`folio-skill-row-desktop ml-6 pl-2.5 border-l-2 ${
                  isPrereqUnmet
                    ? 'border-rose-900/60 bg-slate-950/80 border-dashed border-rose-900/50 opacity-60 grayscale-[70%] hover:opacity-100 hover:grayscale-0'
                    : isSpecAbility
                    ? 'border-cyan-500/80 bg-cyan-950/30 hover:bg-cyan-900/40 border-cyan-900/40'
                    : isInvocation
                    ? 'border-purple-500/80 bg-purple-950/30 hover:bg-purple-900/40 border-purple-900/40'
                    : isMetaSkill
                    ? 'border-purple-500/60 bg-purple-950/20 hover:bg-purple-900/30 border-purple-900/30'
                    : 'border-amber-500/60 bg-amber-950/20 hover:bg-amber-900/30 border-amber-900/30'
                } grid-cols-12 items-center gap-2 py-1 px-2 rounded transition-colors text-xs border`}
                data-context-zone="folio"
                data-context-category="skills"
                data-context-subcategory={isInvocation ? 'invocations' : 'specializations'}
                data-context-entity-id={spec.id}
                data-context-entity-type={isInvocation ? 'invocation' : 'specialization'}
                data-context-entity-title={spec.name}
                data-context-entity-data={JSON.stringify(isInvocation ? getEnrichedInvocationData(spec) : spec)}
              >
                {/* Specialization / Invocation Name & Base Skill Ref */}
                <div className="col-span-4 flex flex-col justify-center overflow-hidden">
                  <div className="flex items-center gap-1 truncate">
                    <span className={`text-[9px] font-bold uppercase tracking-wider ${
                      isSpecAbility
                        ? 'text-cyan-300 font-mono flex items-center gap-0.5'
                        : isInvocation
                        ? 'text-purple-300 font-mono flex items-center gap-0.5'
                        : isMetaSkill
                        ? 'text-purple-400 font-mono'
                        : 'text-amber-400/90'
                    } shrink-0`}>
                      {isSpecAbility ? <><Sparkles size={9} className="text-cyan-400" />SPECIAL ABILITY:</> : isInvocation ? <><Zap size={9} className="text-purple-400" />INVOCATION:</> : isMetaSkill ? 'EVOCATION:' : 'SPEC:'}
                    </span>
                    <FolioTooltip
                      title={spec.name}
                      badge={isSpecAbility ? 'Stand-Alone Special Ability' : isInvocation ? 'Metaphysical Invocation (1 CP)' : isMetaSkill ? 'Metaphysical Evocation' : 'Skill Specialization'}
                      badgeColor={isPrereqUnmet ? 'rose' : isSpecAbility ? 'cyan' : 'purple'}
                      description={isSpecAbility
                        ? (spec.description || `Stand-alone special ability trait governed by ${specAttrKey.replace('attr-', '').toUpperCase()}. Adds +${specRank} bonus directly to the attribute foundation.`)
                        : isInvocation
                        ? (spec.description || `Specialized invocation formula for ${skill.name}. Adds +${specRank} bonus directly to the base discipline score.`)
                        : isMetaSkill
                        ? `Specialized evocation technique for ${skill.name}. Adds +${specRank} bonus directly to the base discipline score.`
                        : `Focused specialized niche of ${skill.name}. Adds +${specRank} bonus directly to the base skill roll.`
                      }
                      formula={isSpecAbility
                        ? `Special Ability Total (${specTotal}) = Attribute Foundation (${specAttrTotal}) + Rank (${specRank}) + Mod (${specMod}) vs CR ${spec.baseDC || 15}`
                        : isInvocation
                        ? `Invocation Total (${specTotal}) = Base Skill (${baseSkillTotal}) + Rank (${specRank}) + Mod (${specMod}) vs CR ${spec.baseDC || 15}`
                        : `Spec Total (${specTotal}) = Base Skill (${baseSkillTotal}) + Rank (${specRank}) + Mod (${specMod})`
                      }
                      prerequisites={prereqResult.prerequisiteText || (isSpecAbility ? 'Stand-Alone Trait (No Awakened Discipline Required)' : isInvocation ? `Awakened (${spec.discipline || skill.name})` : `Trained ${skill.name} (Rank >= 1)`)}
                      prerequisiteMet={!isPrereqUnmet}
                      prerequisiteUnmetReasons={prereqResult.unmetReasons}
                      tags={isSpecAbility ? ['Special Ability', `Foundation: ${specAttrKey.replace('attr-', '').toUpperCase()}`, `DC: ${spec.baseDC || 15}`] : isInvocation ? ['1 CP', 'Invocation', `Base: ${skill.name}`, `DC: ${spec.baseDC || 15}`] : ['Max Rank: 10', `Base: ${skill.name}`]}
                      showInfoIcon={true}
                      adminAction={isAdmin ? {
                        label: isInvocation ? 'View / Edit Invocation Dataset' : 'View / Edit Skill Dataset',
                        onClick: () => {
                          if (isInvocation) {
                            handleOpenInvocationDataset(spec);
                          } else {
                            handleOpenSkillDataset(skill);
                          }
                        }
                      } : null}
                    >
                      <span className={`font-semibold ${isPrereqUnmet ? 'text-slate-400 hover:text-rose-300' : isSpecAbility ? 'text-cyan-200 hover:text-cyan-100' : isMetaSkill || isInvocation ? 'text-purple-200 hover:text-purple-100' : 'text-amber-200 hover:text-amber-100'} truncate transition-colors flex items-center gap-1`}>
                        <span>{spec.name}</span>
                        {isPrereqUnmet && (
                          <span className="inline-flex items-center gap-0.5 px-1 py-0.2 rounded text-[8.5px] font-mono uppercase bg-rose-950/90 border border-rose-800 text-rose-300">
                            <Lock className="w-2.5 h-2.5" />
                            <span>Missing Prereq</span>
                          </span>
                        )}
                      </span>
                    </FolioTooltip>
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono truncate">
                    {isSpecAbility ? 'Foundational Attribute: ' : isInvocation ? 'Discipline Skill: ' : isMetaSkill ? 'Discipline: ' : 'Base: '}<span className="text-slate-300">{isSpecAbility ? specAttrKey.replace('attr-', '').toUpperCase() : skill.name}</span> ({isSpecAbility ? specAttrTotal : baseSkillTotal})
                  </span>
                </div>

                {/* Specialization Level / Rank Input (Max Level 10) */}
                <div className="col-span-2 flex items-center justify-center">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleUpdateSpecOrInv(spec, 'rank', specRank - 1)}
                      className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center font-bold text-xs cursor-pointer select-none"
                    >
                      -
                    </button>
                    <span className="w-6 text-center font-mono font-bold text-amber-300">
                      {specRank}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleUpdateSpecOrInv(spec, 'rank', specRank + 1)}
                      className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center font-bold text-xs cursor-pointer select-none"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Mod Display */}
                <div className="col-span-2 flex items-center justify-center">
                  <span className="font-mono text-xs text-slate-400">
                    {specMod !== 0 ? (specMod > 0 ? `+${specMod}` : specMod) : '—'}
                  </span>
                </div>

                {/* Total & Roll Action */}
                <div className="col-span-4 flex items-center justify-end gap-1.5">
                  <div className="flex items-center gap-1">
                    <span className={`px-2 py-0.5 rounded font-mono font-bold text-xs ${
                      isSpecLocked ? 'bg-slate-800 text-slate-500' : isSpecAbility ? 'bg-cyan-950 border border-cyan-500/50 text-cyan-200' : (isMetaSkill || isInvocation ? 'bg-purple-950 border border-purple-500/50 text-purple-200' : 'bg-amber-950 border border-amber-500/50 text-amber-200')
                    }`}>
                      {isSpecLocked ? 0 : specTotal}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        if (isSpecLocked) return;
                        const specLabel = isSpecAbility
                          ? `${spec.name} ${specTotal >= 0 ? `+${specTotal}` : specTotal}`
                          : `${skill.name} (${spec.name}) ${specTotal >= 0 ? `+${specTotal}` : specTotal}`;
                        openDiceRoller({
                          label: specLabel,
                          baseModifier: specTotal,
                          expression: `2d10${specTotal !== 0 ? (specTotal > 0 ? `+${specTotal}` : `${specTotal}`) : ''}`,
                          rollMode: 'normal',
                          characterName: characterData['char-name'] || 'Persona',
                          personaId: characterData['character-doc-id'] || characterData.id,
                          autoRoll: e?.shiftKey || false
                        });
                      }}
                      disabled={isSpecLocked}
                      className={`p-1 rounded cursor-pointer transition-colors ${
                        isSpecLocked
                          ? 'bg-slate-800 text-slate-600 border border-slate-700 cursor-not-allowed'
                          : isSpecAbility
                          ? 'bg-rose-950/80 hover:bg-rose-900 border border-rose-500/50 hover:border-rose-400 text-rose-300 hover:text-white shadow-sm'
                          : isInvocation
                          ? 'bg-purple-950/80 hover:bg-purple-900 border border-purple-500/50 hover:border-purple-400 text-purple-300 hover:text-white shadow-sm'
                          : 'bg-rose-950/80 hover:bg-rose-900 border border-rose-500/50 hover:border-rose-400 text-rose-300 hover:text-white shadow-sm'
                      }`}
                      title={isSpecLocked ? lockMessage : `Check ${spec.name} (2d10 + ${specTotal}). Shift-click to quick-roll.`}
                    >
                      <Dices size={11} />
                    </button>
                    {isAdmin && isInvocation && (
                      <button
                        type="button"
                        onClick={() => handleOpenInvocationDataset(spec)}
                        className="p-1 rounded cursor-pointer transition-colors text-slate-400 hover:text-purple-300 bg-slate-900/80 hover:bg-purple-950 border border-slate-700 hover:border-purple-500/50"
                        title="View / Edit Invocation Dataset"
                      >
                        <Edit3 size={11} />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDeleteSpecOrInv(spec)}
                      className="text-red-400/60 hover:text-red-400 font-bold px-1 text-xs shrink-0 cursor-pointer"
                      title={isSpecAbility ? "Delete Special Ability" : isInvocation ? "Delete Invocation" : isMetaSkill ? "Delete Evocation" : "Delete Specialization"}
                    >
                      &times;
                    </button>
                  </div>
                </div>
              </div>

              {/* Mobile Spec View (< 640px) */}
              <div
                className={`folio-skill-row-mobile ml-3 pl-2.5 border-l-2 ${
                  isPrereqUnmet
                    ? 'border-rose-900/60 bg-slate-950/80 border-dashed border-rose-900/50 opacity-60 grayscale-[70%] hover:opacity-100 hover:grayscale-0'
                    : isSpecAbility
                    ? 'border-cyan-500/80 bg-cyan-950/30 border-cyan-900/40'
                    : isInvocation
                    ? 'border-purple-500/80 bg-purple-950/30 border-purple-900/40'
                    : isMetaSkill
                    ? 'border-purple-500/60 bg-purple-950/20 border-purple-900/30'
                    : 'border-amber-500/60 bg-amber-950/20 border-amber-900/30'
                } p-2 rounded transition-colors text-xs border flex-col gap-1.5`}
                data-context-zone="folio"
                data-context-category="skills"
                data-context-subcategory={isInvocation ? 'invocations' : 'specializations'}
                data-context-entity-id={spec.id}
                data-context-entity-type={isInvocation ? 'invocation' : 'specialization'}
                data-context-entity-title={spec.name}
                data-context-entity-data={JSON.stringify(isInvocation ? getEnrichedInvocationData(spec) : spec)}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1 min-w-0">
                    <span className={`text-[9px] font-bold uppercase tracking-wider ${
                      isSpecAbility
                        ? 'text-cyan-300 font-mono flex items-center gap-0.5'
                        : isInvocation
                        ? 'text-purple-300 font-mono flex items-center gap-0.5'
                        : isMetaSkill
                        ? 'text-purple-400 font-mono'
                        : 'text-amber-400/90'
                    } shrink-0`}>
                      {isSpecAbility ? <><Sparkles size={9} className="text-cyan-400" />SPEC ABIL:</> : isInvocation ? <><Zap size={9} className="text-purple-400" />INVOC:</> : isMetaSkill ? 'EVOC:' : 'SPEC:'}
                    </span>
                    <FolioTooltip
                      title={spec.name}
                      badge={isSpecAbility ? 'Stand-Alone Special Ability' : isInvocation ? 'Metaphysical Invocation (1 CP)' : isMetaSkill ? 'Metaphysical Evocation' : 'Skill Specialization'}
                      badgeColor={isPrereqUnmet ? 'rose' : isSpecAbility ? 'cyan' : 'purple'}
                      description={isSpecAbility
                        ? (spec.description || `Stand-alone special ability trait governed by ${specAttrKey.replace('attr-', '').toUpperCase()}. Adds +${specRank} bonus directly to the attribute foundation.`)
                        : isInvocation
                        ? (spec.description || `Specialized invocation formula for ${skill.name}. Adds +${specRank} bonus directly to the base discipline score.`)
                        : isMetaSkill
                        ? `Specialized evocation technique for ${skill.name}. Adds +${specRank} bonus directly to the base discipline score.`
                        : `Focused specialized niche of ${skill.name}. Adds +${specRank} bonus directly to the base skill roll.`
                      }
                      formula={isSpecAbility
                        ? `Special Ability Total (${specTotal}) = Attribute Foundation (${specAttrTotal}) + Rank (${specRank}) + Mod (${specMod}) vs CR ${spec.baseDC || 15}`
                        : isInvocation
                        ? `Invocation Total (${specTotal}) = Base Skill (${baseSkillTotal}) + Rank (${specRank}) + Mod (${specMod}) vs CR ${spec.baseDC || 15}`
                        : `Spec Total (${specTotal}) = Base Skill (${baseSkillTotal}) + Rank (${specRank}) + Mod (${specMod})`
                      }
                      prerequisites={prereqResult.prerequisiteText || (isSpecAbility ? 'Stand-Alone Trait (No Awakened Discipline Required)' : isInvocation ? `Awakened (${spec.discipline || skill.name})` : `Trained ${skill.name} (Rank >= 1)`)}
                      prerequisiteMet={!isPrereqUnmet}
                      prerequisiteUnmetReasons={prereqResult.unmetReasons}
                      tags={isSpecAbility ? ['Special Ability', `Foundation: ${specAttrKey.replace('attr-', '').toUpperCase()}`, `CR: ${spec.baseDC || 15}`] : isInvocation ? ['1 CP', 'Invocation', `Base: ${skill.name}`] : ['Max Rank: 10', `Base: ${skill.name}`]}
                      showInfoIcon={true}
                      adminAction={isAdmin ? {
                        label: isInvocation ? 'View / Edit Invocation Dataset' : 'View / Edit Skill Dataset',
                        onClick: () => {
                          if (isInvocation) {
                            handleOpenInvocationDataset(spec);
                          } else {
                            handleOpenSkillDataset(skill);
                          }
                        }
                      } : null}
                    >
                      <span className={`font-semibold ${isPrereqUnmet ? 'text-slate-400 hover:text-rose-300' : isSpecAbility ? 'text-cyan-200 hover:text-cyan-100' : isMetaSkill || isInvocation ? 'text-purple-200 hover:text-purple-100' : 'text-amber-200 hover:text-amber-100'} truncate transition-colors flex items-center gap-1`}>
                        <span>{spec.name}</span>
                        {isPrereqUnmet && (
                          <span className="inline-flex items-center gap-0.5 px-1 py-0.2 rounded text-[8.5px] font-mono uppercase bg-rose-950/90 border border-rose-800 text-rose-300">
                            <Lock className="w-2.5 h-2.5" />
                            <span>Missing</span>
                          </span>
                        )}
                      </span>
                    </FolioTooltip>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className={`px-2 py-0.5 rounded font-mono font-bold text-xs ${
                      isSpecLocked ? 'bg-slate-800 text-slate-500' : isSpecAbility ? 'bg-cyan-950 border border-cyan-500/50 text-cyan-200' : (isMetaSkill || isInvocation ? 'bg-purple-950 border border-purple-500/50 text-purple-200' : 'bg-amber-950 border border-amber-500/50 text-amber-200')
                    }`}>
                      {isSpecLocked ? 0 : specTotal}
                    </span>
                    <button
                      type="button"
                      disabled={isSpecLocked}
                      onClick={(e) => {
                        if (isSpecLocked) return;
                        const specLabel = isSpecAbility
                          ? `${spec.name} ${specTotal >= 0 ? `+${specTotal}` : specTotal}`
                          : `${skill.name} (${spec.name}) ${specTotal >= 0 ? `+${specTotal}` : specTotal}`;
                        openDiceRoller({
                          label: specLabel,
                          baseModifier: specTotal,
                          expression: `2d10${specTotal !== 0 ? (specTotal > 0 ? `+${specTotal}` : `${specTotal}`) : ''}`,
                          rollMode: 'normal',
                          characterName: characterData['char-name'] || 'Persona',
                          personaId: characterData['character-doc-id'] || characterData.id,
                          autoRoll: e?.shiftKey || false
                        });
                      }}
                      className={`px-1.5 py-0.5 rounded text-[11px] font-mono font-bold flex items-center gap-0.5 cursor-pointer ${
                        isSpecLocked
                          ? 'opacity-40 cursor-not-allowed bg-slate-900 border border-slate-800 text-slate-600'
                          : isSpecAbility
                          ? 'bg-rose-950/80 hover:bg-rose-900 border border-rose-500/50 text-rose-300'
                          : isMetaSkill || isInvocation
                          ? 'bg-purple-950/80 hover:bg-purple-900 border border-purple-500/50 text-purple-300'
                          : 'bg-rose-950/80 hover:bg-rose-900 border border-rose-500/50 text-rose-300'
                      }`}
                      title={isSpecLocked ? lockMessage : `Check ${spec.name} (2d10 + ${specTotal}). Shift-click to quick-roll.`}
                    >
                      <Dices size={11} />
                      <span>Check</span>
                    </button>
                    {isAdmin && isInvocation && (
                      <button
                        type="button"
                        onClick={() => handleOpenInvocationDataset(spec)}
                        className="p-1 rounded cursor-pointer transition-colors text-slate-400 hover:text-purple-300 bg-slate-900/80 hover:bg-purple-950 border border-slate-700 hover:border-purple-500/50"
                        title="View / Edit Invocation Dataset"
                      >
                        <Edit3 size={11} />
                      </button>
                    )}
                    {!isSheetLocked && (
                      <button
                        type="button"
                        onClick={() => handleDeleteSpecOrInv(spec)}
                        className="text-red-400/60 hover:text-red-400 font-bold p-1 text-sm shrink-0 cursor-pointer"
                        title={isSpecAbility ? "Delete Special Ability" : isInvocation ? "Delete Invocation" : isMetaSkill ? "Delete Evocation" : "Delete Specialization"}
                      >
                        &times;
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[10.5px] font-mono pt-1 border-t border-slate-800/40">
                  <span className="text-slate-400 text-[10px]">Rank:</span>
                  {isSheetLocked ? (
                    <span className="font-mono font-bold text-slate-200 px-1">
                      {specRank}
                    </span>
                  ) : (
                    <input
                      type="number"
                      min="1"
                      max="10"
                      disabled={isDisciplineLocked}
                      value={specRank}
                      onChange={(e) => !isDisciplineLocked && handleUpdateSpecOrInv(spec, 'rank', e.target.value)}
                      className={`w-12 text-center bg-slate-950 border ${
                        isDisciplineLocked ? 'border-slate-800 text-slate-600 cursor-not-allowed' : (isMetaSkill || isInvocation ? 'border-purple-800/60 text-purple-200' : 'border-amber-800/60 text-amber-200')
                      } rounded py-0.5 outline-none font-bold`}
                    />
                  )}
                  <span className={`text-[10px] ${isMetaSkill || isInvocation ? 'text-purple-400/80' : 'text-amber-400/80'}`}>
                    +{specRank} to Base
                  </span>
                  {specMod !== 0 && (
                    <span className="text-slate-400 text-[10px] ml-auto">
                      Mod: {specMod}
                    </span>
                  )}
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    );
  };

export default React.memo(SkillRowCard);
