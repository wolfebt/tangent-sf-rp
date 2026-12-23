import React from 'react';
import { useItemInteractions } from '../../../utils/interactionUtils';
import { resolveSpeciesLineageName } from '../../../data/speciesData';
import { OmnicortexTooltip, SpeciesBuildCostTooltipCard } from '../../Codex/SpeciesStudioTooltips';
import {
  resolveBodyLocationDisplayName,
  resolveDamageTypeDisplayName,
  resolveAugmentationTypeDisplayName,
  resolveAreaPatternDisplayName,
  resolveRangeDisplayName,
  resolveDisciplineDisplayName
} from '../../../utils/omnicortexDisplayResolvers';

export const CATEGORY_TO_CODEX_MATRIX = {
  weaponry: 'weaponry',
  weapons: 'weaponry',
  weapon: 'weaponry',
  armoring: 'armor',
  armor: 'armor',
  architecture: 'architecture',
  augmentations: 'augmentations',
  augmentation: 'augmentations',
  gear: 'equipment',
  equipment: 'equipment',
  personal_property: 'equipment',
  other: 'other',
  other_property: 'other',
  mecha: 'mecha',
  vehicles: 'mecha',
  starships: 'mecha',
  invocations: 'invocation',
  invocation: 'invocation',
  special_abilities: 'invocation',
  disciplines: 'invocation',
  species: 'species',
  species_lineage: 'species_lineage',
  species_type: 'species_type',
  species_size: 'species_size',
  species_movement: 'species_movement',
  trait: 'trait',
  traits: 'traits',
  disadvantages: 'disadvantages',
  archetypes: 'archetypes',
  origins: 'origins',
  occupations: 'occupations',
  skills: 'skills',
  features: 'features',
  factions: 'factions',
  modular_characters: 'modular-characters',
  bestiary: 'modular-characters',
  planets: 'planetary-design',
  world_design: 'planetary-design',
  planetary_design: 'planetary-design'
};

const renderBuildCostCell = (buildCheck) => {
  if (!buildCheck) return <span className="text-slate-600">-</span>;
  const hasUnaccounted = Boolean(buildCheck.hasUnaccountedItems || (buildCheck.unaccountedItems && buildCheck.unaccountedItems.length > 0));
  const isValid = (buildCheck.status === 'valid' || buildCheck.status === 'info') && !hasUnaccounted;
  const badgeText = buildCheck.primaryCostLabel || buildCheck.primaryValue || buildCheck.statusLabel || buildCheck.summary || '-';

  return (
    <OmnicortexTooltip
      delay={180}
      color={isValid ? '#10b981' : '#f59e0b'}
      content={<SpeciesBuildCostTooltipCard buildCheck={buildCheck} />}
    >
      <span
        title=""
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold border cursor-help ${
          isValid
            ? 'bg-emerald-950/70 text-emerald-300 border-emerald-500/40'
            : 'bg-amber-950/80 text-amber-300 border-amber-500/50'
        }`}
      >
        <span>{isValid ? '✓' : '⚠'}</span>
        <span className="truncate max-w-[140px]">{badgeText}</span>
        {hasUnaccounted && (
          <span className="px-1 py-0 rounded bg-amber-500/25 text-amber-200 border border-amber-400/50 text-[8.5px]">
            {buildCheck.unaccountedItems.length}
          </span>
        )}
      </span>
    </OmnicortexTooltip>
  );
};

/**
 * Clean up relational IDs and snake_cased strings to human-readable names
 */
const formatRelationalString = (str) => {
  if (typeof str !== 'string') return String(str);
  if (str.startsWith('species_lineage-')) {
    return str.replace('species_lineage-', '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }
  if (str.startsWith('species_type-')) {
    return str.replace('species_type-', '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }
  if (str.startsWith('species_size-')) {
    return str.replace('species_size-', '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }
  if (str.startsWith('species_movement-')) {
    return str.replace('species_movement-', '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }
  if (str.startsWith('trait-species-')) {
    return str.replace('trait-species-', '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }
  if (str.startsWith('trait-sig-')) {
    return str.replace('trait-sig-', '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }
  if (str.startsWith('trait-')) {
    return str.replace('trait-', '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }
  if (str.startsWith('loc-')) return resolveBodyLocationDisplayName(str);
  if (str.startsWith('damage-')) return resolveDamageTypeDisplayName(str);
  if (str.startsWith('aug_type-')) return resolveAugmentationTypeDisplayName(str);
  if (str.startsWith('area-')) return resolveAreaPatternDisplayName(str);
  if (str.startsWith('range-')) return resolveRangeDisplayName(str);
  if (str.startsWith('metafocus-')) return resolveDisciplineDisplayName(str);
  if (str.includes('_') && !str.includes(' ')) {
    return str.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }
  return str;
};

/**
 * Format any field value for display in table rows
 */
const formatCellValue = (val) => {
  if (val === undefined || val === null || val === '') return '-';
  if (typeof val === 'boolean') {
    return val ? (
      <span className="text-emerald-400 font-bold">✓</span>
    ) : (
      <span className="text-slate-600 font-bold">✕</span>
    );
  }
  if (Array.isArray(val)) {
    if (val.length === 0) return '-';
    return val.map(item => {
      if (typeof item === 'object' && item !== null) {
        // Universal Modifiers
        if (item.target && item.value !== undefined) {
          const sign = item.value >= 0 ? '+' : '';
          return `${item.target} ${sign}${item.value}`;
        }
        if (item.attribute && item.bonus !== undefined) {
          return `${item.attribute} ${item.bonus >= 0 ? '+' : ''}${item.bonus}`;
        }
        if (item.skill && item.bonus !== undefined) {
          return `${item.skill} ${item.bonus >= 0 ? '+' : ''}${item.bonus}`;
        }
        // Modifications
        if (item.name) {
          return item.dcMod ? `${item.name} (${item.dcMod >= 0 ? '+' : ''}${item.dcMod} DC)` : item.name;
        }
        return item.name || item.skill || item.attribute || item.title || item.id || JSON.stringify(item);
      }
      return formatRelationalString(item);
    }).join(', ');
  }
  if (typeof val === 'object') {
    // Costs Map
    if (val.bp !== undefined || val.cp !== undefined || val.credits !== undefined || val.nodes !== undefined) {
      const parts = [];
      const cpVal = val.cp ?? val.bp;
      if (cpVal !== undefined && cpVal !== 0) parts.push(`${cpVal} CP`);
      if (val.credits !== undefined && val.credits !== 0) parts.push(`${Number(val.credits).toLocaleString()} Cr`);
      if (val.nodes !== undefined && val.nodes !== 0) parts.push(`${val.nodes} Nodes`);
      if (val.strain !== undefined && val.strain !== 0) parts.push(`${val.strain} Strain`);
      if (val.focus !== undefined && val.focus !== 0) parts.push(`${val.focus} Focus`);
      return parts.length > 0 ? parts.join(' • ') : '0 Cr';
    }
    // Sockets Group
    if (val.max !== undefined || val.used !== undefined) {
      return `${val.used || 0}/${val.max || 0} Sockets${val.tier ? ` (${val.tier})` : ''}`;
    }
    // Critical Details
    if (val.score !== undefined) {
      return `Crit: ${val.score}${val.effect ? ` (${Array.isArray(val.effect) ? val.effect.join(', ') : val.effect})` : ''}`;
    }
    return val.name || val.title || val.id || JSON.stringify(val);
  }
  return formatRelationalString(val);
};

const NUMERIC_OR_COMPACT_COLS = new Set([
  'cp', 'bp', 'tech_level', 'meta_level', 'tl', 'ml', 'speed', 'scaling',
  'strength_mod', 'combat_mod', 'stealth_mod', 'skill_points', 'cpCost',
  'order', 'injectionPriority', 'vttInteractionDC', 'alwaysActive', 'isPurchasable'
]);

const WIDE_TEXT_COLS = new Set([
  'description', 'mechanic', 'body', 'full_text', 'note', 'inherent_traits',
  'subspecies', 'inherent_attribute_modifiers', 'specific_skill_bonuses',
  'modifiers', 'recommended_factions', 'recommended_origins',
  'recommended_occupations', 'recommended_skills', 'recommended_features',
  'recommended_species', 'society_skills', 'professional_skills', 'skill_package',
  'loreSnippet', 'functionPurpose', 'mechanismPowerSource', 'originHistory',
  'aestheticForm', 'narrativeSignificance', 'limitationsCosts', 'societalImpact'
]);

const getCatalogColumnMinWidth = (colKey, fieldDef) => {
  if (colKey === 'name') return 300;
  if (colKey === 'build_cost') return 170;
  const label = fieldDef?.label || colKey.replace(/_/g, ' ');
  const labelNeed = Math.min(240, Math.ceil(label.length * 7.6) + 34);
  if (NUMERIC_OR_COMPACT_COLS.has(colKey) || fieldDef?.type === 'number' || fieldDef?.type === 'boolean') {
    return Math.max(130, Math.min(185, labelNeed));
  }
  if (WIDE_TEXT_COLS.has(colKey) || fieldDef?.type === 'textarea' || fieldDef?.type === 'multiselect' || fieldDef?.type === 'modifiers_list') {
    return Math.max(210, labelNeed);
  }
  return Math.max(165, labelNeed);
};

const CatalogVirtualRow = ({
  item,
  visibleColumns,
  gridTemplateColumns,
  totalMinWidth,
  isHorizontallyScrolled,
  handleOpenItem,
  isAdmin,
  handleDuplicateEntry,
  handleDeleteEntry,
  buildCheck,
  speciesLineages
}) => {
  const interactions = useItemInteractions({
    onSelect: () => handleOpenItem(item, isAdmin),
    onOpenEdit: () => isAdmin && handleOpenItem(item, true),
    delay: 1500
  });

  const creatorTag = Array.isArray(item.tags)
    ? item.tags.find(t => typeof t === 'string' && t.startsWith('@'))
    : (typeof item.tags === 'string' && item.tags.split(',').map(t => t.trim()).find(t => t.startsWith('@')));

  const otherCols = visibleColumns.filter(col => col !== 'name');
  const hasBuildCol = visibleColumns.includes('build_cost');

  return (
    <div
      key={item.id || item.name}
      data-context-entity-id={item.id || item.name}
      data-context-entity-type="cortex-entry"
      {...interactions}
      style={{
        display: 'grid',
        gridTemplateColumns,
        minWidth: `${totalMinWidth}px`
      }}
      className="hover:bg-slate-800/60 cursor-pointer transition-colors border-b border-slate-800/60 items-center text-xs text-slate-300 min-h-[44px] box-border select-none group"
      title={isAdmin ? "Click to open in Rules Codex Studio (Dev Mode)" : "Click to inspect entry"}
    >
      <div
        className={`self-stretch py-2.5 px-3 font-bold text-white flex flex-col justify-center sticky left-0 z-10 bg-slate-950 group-hover:bg-slate-800 transition-colors ${
          isHorizontallyScrolled ? 'border-r border-cyan-500/30 shadow-[4px_0_12px_rgba(0,0,0,0.65)]' : ''
        }`}
      >
        <span className="whitespace-normal break-words leading-snug">{item.name || 'Unnamed'}</span>
        {(creatorTag || (!hasBuildCol && buildCheck)) && (
          <div className="flex flex-wrap items-center gap-1.5 mt-1">
            {creatorTag && (
              <span className="px-1.5 py-0.5 bg-cyan-950/90 text-cyan-300 border border-cyan-500/40 rounded text-[9px] font-mono shrink-0">
                {creatorTag}
              </span>
            )}
            {!hasBuildCol && buildCheck && (
              <span className="shrink-0">{renderBuildCostCell(buildCheck)}</span>
            )}
          </div>
        )}
      </div>
      {otherCols.map(col => {
        if (col === 'build_cost') {
          return (
            <div key={col} className="p-3 self-stretch truncate text-xs flex items-center">
              {renderBuildCostCell(buildCheck)}
            </div>
          );
        }
        const cellVal = (col === 'parent_species' || col === 'lineage')
          ? (resolveSpeciesLineageName(item, speciesLineages) || item[col])
          : (item[col] ?? (col === 'type' ? (item.species_type || item.trait_type) : (col === 'cp' ? (item.cp ?? item.bp ?? item.costs?.cp ?? item.costs?.bp) : undefined)));
        return (
          <div
            key={col}
            className="p-3 self-stretch text-slate-400 truncate text-xs flex items-center"
            title={typeof cellVal === 'string' ? cellVal : undefined}
          >
            <span className="truncate">{formatCellValue(cellVal)}</span>
          </div>
        );
      })}
    </div>
  );
};

const CatalogTableRow = ({
  item,
  visibleColumns,
  isHorizontallyScrolled,
  handleOpenItem,
  isAdmin,
  handleDuplicateEntry,
  handleDeleteEntry,
  buildCheck,
  speciesLineages
}) => {
  const interactions = useItemInteractions({
    onSelect: () => handleOpenItem(item, isAdmin),
    onOpenEdit: () => isAdmin && handleOpenItem(item, true),
    delay: 1500
  });

  const creatorTag = Array.isArray(item.tags)
    ? item.tags.find(t => typeof t === 'string' && t.startsWith('@'))
    : (typeof item.tags === 'string' && item.tags.split(',').map(t => t.trim()).find(t => t.startsWith('@')));

  const otherCols = visibleColumns.filter(col => col !== 'name');
  const hasBuildCol = visibleColumns.includes('build_cost');

  return (
    <tr
      key={item.id || item.name}
      data-context-entity-id={item.id || item.name}
      data-context-entity-type="cortex-entry"
      {...interactions}
      className="hover:bg-slate-800/60 cursor-pointer transition-colors min-h-[44px] select-none group"
      title={isAdmin ? "Click to open in Rules Codex Studio (Dev Mode)" : "Click to inspect entry"}
    >
      <td
        className={`py-2.5 px-3 font-bold text-white align-middle border-b border-slate-800/60 sticky left-0 z-10 bg-slate-950 group-hover:bg-slate-800 transition-colors ${
          isHorizontallyScrolled ? 'border-r border-cyan-500/30 shadow-[4px_0_12px_rgba(0,0,0,0.65)]' : ''
        }`}
      >
        <div className="flex flex-col justify-center">
          <span className="whitespace-normal break-words leading-snug">{item.name || 'Unnamed'}</span>
          {(creatorTag || (!hasBuildCol && buildCheck)) && (
            <div className="flex flex-wrap items-center gap-1.5 mt-1">
              {creatorTag && (
                <span className="px-1.5 py-0.5 bg-cyan-950/90 text-cyan-300 border border-cyan-500/40 rounded text-[9px] font-mono shrink-0">
                  {creatorTag}
                </span>
              )}
              {!hasBuildCol && buildCheck && (
                <span className="shrink-0">{renderBuildCostCell(buildCheck)}</span>
              )}
            </div>
          )}
        </div>
      </td>
      {otherCols.map(col => {
        if (col === 'build_cost') {
          return (
            <td key={col} className="p-3 truncate border-b border-slate-800/60">
              {renderBuildCostCell(buildCheck)}
            </td>
          );
        }
        const cellVal = (col === 'parent_species' || col === 'lineage')
          ? (resolveSpeciesLineageName(item, speciesLineages) || item[col])
          : (item[col] ?? (col === 'type' ? (item.species_type || item.trait_type) : (col === 'cp' ? (item.cp ?? item.bp ?? item.costs?.cp ?? item.costs?.bp) : undefined)));
        return (
          <td
            key={col}
            className="p-3 text-slate-400 truncate border-b border-slate-800/60"
            title={typeof cellVal === 'string' ? cellVal : undefined}
          >
            {formatCellValue(cellVal)}
          </td>
        );
      })}
    </tr>
  );
};

export {
  renderBuildCostCell,
  formatRelationalString,
  formatCellValue,
  NUMERIC_OR_COMPACT_COLS,
  WIDE_TEXT_COLS,
  getCatalogColumnMinWidth,
  CatalogVirtualRow,
  CatalogTableRow
};
