import React, { useState } from 'react';
import { Plus, X, ChevronRight, Compass } from 'lucide-react';
import { categoryConfig } from '../../DBM/categoryConfig';
import { SPECIES_LINEAGES } from '../../../data/speciesData';
import { getSizeTierIndex } from '../../../engines/tangentConstants';
import {
  SPECIES_SUBSCHEMA_KEYS,
  WORLD_ELEMENT_KEYS,
  SOCIETY_SPHERE_KEYS,
  RULES_DOCUMENT_KEYS,
  DEV_PARAMETER_KEYS
} from '../GuidedStudio/studioPlaybooks';

const SECTION_AWARE_CONFIGURATORS = new Set([
  'FactionConfigurator',
  'SpeciesSubcomponentConfigurator',
  'SkillConfigurator',
  'FeatureConfigurator',
  'TraitConfigurator',
  'DisadvantageConfigurator',
  'DisciplineConfigurator',
  'OtherPropertyConfigurator',
  'WorldElementConfigurator',
  'SocietySphereConfigurator',
  'RuleAndConditionConfigurator',
  'DevParameterConfigurator',
  'OriginConfigurator',
  'OccupationConfigurator',
  'ArchetypeConfigurator',
  'InvocationParameterConfigurator',
  'CompanionPackageSelector',
  'ModularStatBlockConfigurator',
  'PlanetaryDesignConfigurator'
]);

const resolveCustomConfiguratorName = (domainKey, matrix, customComponents = {}) => {
  if (matrix?.customComponent && customComponents[matrix.customComponent]) {
    if (domainKey !== 'species' && matrix.customComponent === 'SpeciesTraitSelector') {
      // Sub-schemas under species use SpeciesSubcomponentConfigurator
      if (SPECIES_SUBSCHEMA_KEYS.has(domainKey)) return 'SpeciesSubcomponentConfigurator';
    }
    return matrix.customComponent;
  }
  if (domainKey === 'factions') return 'FactionConfigurator';
  if (SPECIES_SUBSCHEMA_KEYS.has(domainKey)) return 'SpeciesSubcomponentConfigurator';
  if (domainKey === 'skills') return 'SkillConfigurator';
  if (domainKey === 'features') return 'FeatureConfigurator';
  if (domainKey === 'traits') return 'TraitConfigurator';
  if (domainKey === 'disadvantages') return 'DisadvantageConfigurator';
  if (domainKey === 'disciplines') return 'DisciplineConfigurator';
  if (domainKey === 'other') return 'OtherPropertyConfigurator';
  if (WORLD_ELEMENT_KEYS.has(domainKey)) return 'WorldElementConfigurator';
  if (SOCIETY_SPHERE_KEYS.has(domainKey)) return 'SocietySphereConfigurator';
  if (RULES_DOCUMENT_KEYS.has(domainKey)) return 'RuleAndConditionConfigurator';
  if (DEV_PARAMETER_KEYS.has(domainKey)) return 'DevParameterConfigurator';
  return null;
};

const getDedicatedHandledFieldsForDomain = (domainKey, matrixId) => {
  if (domainKey === 'factions' || matrixId === 'factions') {
    return new Set([
      'skill_points', 'skill_package', 'recommended_skills', 'recommended_features', 'bonus_features', 'typical_archetypes',
      'mechanic', 'military_doctrine', 'key_units', 'naval_assets', 'unique_tech_materials',
      'economic_model', 'primary_exports', 'wealth_modifier', 'law_level', 'lawLevel', 'law_order',
      'ideological_profile', 'ideology_economic', 'ideology_authority', 'ideology_technocratic',
      'ideology_metaphysical', 'ideology_diplomatic', 'traits'
    ]);
  }
  if (domainKey === 'origins' || matrixId === 'origins') {
    return new Set(['skill_points', 'society_skills', 'recommended_skills', 'recommended_features', 'archetypes', 'traits', 'ws_modifier']);
  }
  if (domainKey === 'occupations' || matrixId === 'occupations') {
    return new Set(['skill_points', 'professional_skills', 'recommended_skills', 'recommended_features', 'archetypes', 'traits', 'base_ws']);
  }
  if (domainKey === 'archetypes' || matrixId === 'archetypes') {
    return new Set(['essential_skills', 'supporting_skills', 'signature_traits', 'signature_features', 'traits', 'mbti_alignment']);
  }
  if (domainKey === 'skills' || matrixId === 'skills') {
    return new Set(['attribute', 'linked_attribute', 'skill_group', 'group', 'specializations', 'dc_benchmarks', 'synergies', 'untrained_allowed', 'armor_check_penalty', 'action_type']);
  }
  if (domainKey === 'features' || matrixId === 'features') {
    return new Set(['cp_cost', 'cost_cp', 'tier', 'prerequisites', 'prerequisite', 'action_type', 'activation', 'scaling_notes', 'synergy_skills', 'synergy_archetypes']);
  }
  if (domainKey === 'traits' || matrixId === 'traits') {
    return new Set(['cp_cost', 'cost_cp', 'trait_category', 'polarity', 'requires_choice', 'choice_prompt', 'choice_options', 'incompatible_traits']);
  }
  if (domainKey === 'disadvantages' || matrixId === 'disadvantages') {
    return new Set(['cp_refund', 'cp_value', 'cost_cp', 'severity', 'trigger_condition', 'save_dc', 'mitigation', 'incompatible_features']);
  }
  if (domainKey === 'disciplines' || matrixId === 'disciplines') {
    return new Set(['tradition', 'governing_attribute', 'resonance_sphere', 'core_invocations', 'granted_skills', 'tier_progression', 'tenets']);
  }
  if (domainKey === 'other' || matrixId === 'other') {
    return new Set(['property_subtype', 'trade_code', 'cr', 'craft_dc', 'base_dc', 'containment_class', 'legality', 'cargo_units', 'shelf_life']);
  }
  if (SPECIES_SUBSCHEMA_KEYS.has(domainKey)) {
    return new Set(['cp_cost', 'cost_cp', 'size_index', 'reach', 'space', 'stealth_mod', 'vitality_pool', 'health_pool', 'structural_points', 'healing_model', 'speed_meters', 'speed_squares', 'maneuverability', 'homeworld_gravity', 'compatible_types', 'grants_traits']);
  }
  if (WORLD_ELEMENT_KEYS.has(domainKey)) {
    return new Set(['era', 'cosmology_laws', 'active_pillars', 'sector_coordinates', 'dominant_factions', 'threat_rating', 'core_tenets', 'virtues', 'anathemas', 'practicing_factions', 'scene_type', 'lighting_condition', 'gravity_zone', 'atmosphere_hazard', 'recommended_threats', 'loot_tier']);
  }
  if (SOCIETY_SPHERE_KEYS.has(domainKey)) {
    return new Set(['sphere', 'index_rating', 'uwp_code', 'enforcement_agency', 'citizen_rights', 'restricted_tech', 'restricted_invocations', 'ws_impact', 'associated_factions', 'cultural_taboos']);
  }
  if (RULES_DOCUMENT_KEYS.has(domainKey)) {
    return new Set(['section_code', 'chapter', 'rule_scope', 'severity_stage', 'duration_unit', 'cure_condition', 'penetration_interaction', 'armor_channel', 'crit_effect', 'ap_cost', 'action_economy', 'trigger', 'opposed_check', 'catalyst_tier', 'material_yield', 'formula_expression']);
  }
  if (DEV_PARAMETER_KEYS.has(domainKey)) {
    return new Set(['param_key', 'code', 'sort_order', 'numeric_modifier', 'multiplier', 'dice_step', 'parent_group', 'applies_to_collections', 'engine_constant_ref', 'validation_rule']);
  }
  return new Set();
};

const SPECS_FIELD_NAMES = new Set([
  'name',
  'title',
  'designation',
  'category',
  'type',
  'species_type',
  'parent_species',
  'faction_type',
  'archetype',
  'prominent_species',
  'capital_world',
  'homeworld',
  'habitat',
  'field',
  'sphere',
  'core_concept',
  'quote',
  'primary_attribute',
  'secondary_attribute',
  'bp_chassis',
  'style',
  'faction_skin',
  'frame_type',
  'footprint',
  'height_class',
  'size',
  'sizeCategory',
  'bossType',
  'competencyRole',
  'tl',
  'ml',
  'tech_level',
  'meta_level',
  'rarity',
  'availability',
  'security_level',
  'power_grid',
  'primary_purpose',
  'government_type',
  'leadership',
  'succession',
  'starClass',
  'orbitalZone',
  'planet_type',
  'origin',
  'creator',
  'classification',
  'quality'
]);

export const GENERAL_SPECS_FIELDS = Array.from(SPECS_FIELD_NAMES);
export { SPECS_FIELD_NAMES };

const NARRATIVE_FIELD_NAMES = new Set([
  'description',
  'overview',
  'body',
  'lore',
  'history',
  'full_text',
  'note',
  'mechanic',
  'core_beliefs',
  'social_structure',
  'relationship_to_others',
  'motto',
  'colloquialisms',
  'scene_vignettes',
  'expansion_modules',
  'quirks',
  'adventureHooks',
  'image_prompt',
  'context_palette',
  'lighting_mood',
  'setting_style',
  'recommended_species',
  'recommended_factions',
  'recommended_origins',
  'recommended_occupations',
  'recommended_skills',
  'recommended_features',
  'keywords',
  'negative_keywords'
]);

const WIDGET_FIELD_NAMES = new Set([
  'sockets',
  'critical_details',
  'modifications',
  'modifiers',
  'costs'
]);

const NON_PROPERTY_EXCLUDED_FIELDS = new Set([
  'cost',
  'credits',
  'cost_credits',
  'price',
  'craft_dc',
  'craftDc',
  'design_dc',
  'designDc',
  'craftingDc',
  'dc',
  'tier_dc',
  'material_cost',
  'crafting_cost',
  'maintenance_cost',
  'upkeep',
  'fabrication_time',
  'materials',
  'complexity_tier',
  'crafting_days',
  'tsc_market_value',
  'market_value',
  'fence_rate',
  'resale_value',
  'scrap_value',
  'liquidity_gap',
  'auto_buy_threshold',
  'wealth_score',
  'stipend',
  'component_slots',
  'components',
  'total_sockets',
  'sockets_used',
  'socket_tier',
  'udu_tier',
  'udu',
  'power_consumption',
  'hardpoints',
  'hull_type',
  'weight',
  'load'
]);

const SPECIES_EXCLUDED_FIELDS = new Set([
  'prerequisite',
  'prerequisites',
  'type',
  'budget_level',
  ...NON_PROPERTY_EXCLUDED_FIELDS
]);

const HARDWARE_ONLY_FIELDS = NON_PROPERTY_EXCLUDED_FIELDS;

const formatFieldValue = (item) => {
  if (item === null || item === undefined) return '';
  if (Array.isArray(item)) return item.map(formatFieldValue).filter(Boolean).join(', ');
  if (typeof item !== 'object') return String(item);
  if (item.name) return item.name;
  if (item.title) return item.title;
  if (item.label) return item.label;
  if (item.skill) return `${item.skill} ${Number(item.bonus ?? item.value ?? 0) >= 0 ? '+' : ''}${item.bonus ?? item.value ?? 0}`;
  if (item.attribute) return `${item.attribute} ${Number(item.bonus ?? item.value ?? 0) >= 0 ? '+' : ''}${item.bonus ?? item.value ?? 0}`;
  if (item.id) return item.id;
  try {
    return Object.entries(item)
      .filter(([, v]) => v !== null && v !== undefined && v !== '')
      .map(([k, v]) => `${k}: ${formatFieldValue(v)}`)
      .join(', ');
  } catch {
    return String(item);
  }
};

const toScalarSelectValue = (value) => {
  if (value === null || value === undefined) return '';
  if (Array.isArray(value)) return value.length > 0 ? toScalarSelectValue(value[0]) : '';
  if (typeof value === 'object') return '';
  return String(value);
};

const toScalarNumberValue = (value) => {
  if (value === null || value === undefined || value === '') return '';
  if (typeof value === 'number') return Number.isNaN(value) ? '' : value;
  const str = String(value).trim();
  const match = str.match(/-?\d+(?:\.\d+)?/);
  if (match) {
    const num = parseFloat(match[0]);
    return Number.isNaN(num) ? '' : num;
  }
  return '';
};

export const omnicortexMarkdownComponents = {
  h1: ({ node, children, ...props }) => (
    <h1 className="text-lg sm:text-xl font-bold font-mono text-cyan-300 border-b border-cyan-500/40 pb-2 mb-3 mt-5 first:mt-0 tracking-wide flex items-center gap-2" {...props}>
      <span className="text-cyan-500 text-sm font-normal">#</span>
      <span>{children}</span>
    </h1>
  ),
  h2: ({ node, children, ...props }) => (
    <h2 className="text-base sm:text-lg font-bold font-mono text-amber-300 border-b border-slate-800/80 pb-1.5 mb-2.5 mt-4 first:mt-0 tracking-wide flex items-center gap-2" {...props}>
      <span className="text-amber-500 text-xs font-normal">##</span>
      <span>{children}</span>
    </h2>
  ),
  h3: ({ node, children, ...props }) => (
    <h3 className="text-sm sm:text-base font-bold font-mono text-sky-200 mb-2 mt-3.5 first:mt-0 flex items-center gap-1.5" {...props}>
      <span className="text-sky-400 text-xs font-normal">###</span>
      <span>{children}</span>
    </h3>
  ),
  h4: ({ node, children, ...props }) => (
    <h4 className="text-xs sm:text-sm font-bold font-mono text-slate-300 uppercase tracking-wider mb-1.5 mt-3 first:mt-0" {...props}>
      {children}
    </h4>
  ),
  p: ({ node, children, ...props }) => (
    <p className="text-xs text-slate-300 leading-relaxed font-sans mb-2.5 last:mb-0" {...props}>
      {children}
    </p>
  ),
  strong: ({ node, children, ...props }) => (
    <strong className="font-bold text-amber-200" {...props}>
      {children}
    </strong>
  ),
  em: ({ node, children, ...props }) => (
    <em className="italic text-slate-200" {...props}>
      {children}
    </em>
  ),
  ul: ({ node, children, ...props }) => (
    <ul className="list-disc list-inside space-y-1 my-2 text-xs text-slate-300 font-sans pl-1" {...props}>
      {children}
    </ul>
  ),
  ol: ({ node, children, ...props }) => (
    <ol className="list-decimal list-inside space-y-1 my-2 text-xs text-slate-300 font-sans pl-1" {...props}>
      {children}
    </ol>
  ),
  li: ({ node, children, ...props }) => (
    <li className="text-xs text-slate-300 leading-relaxed" {...props}>
      {children}
    </li>
  ),
  blockquote: ({ node, children, ...props }) => (
    <blockquote className="border-l-2 border-cyan-500/70 bg-cyan-950/20 px-3 py-1.5 my-2.5 text-cyan-200/90 italic text-xs rounded-r-lg" {...props}>
      {children}
    </blockquote>
  ),
  table: ({ node, children, ...props }) => (
    <div className="overflow-x-auto my-3 border border-slate-800 rounded-xl">
      <table className="w-full text-xs font-mono border-collapse" {...props}>
        {children}
      </table>
    </div>
  ),
  thead: ({ node, children, ...props }) => (
    <thead className="bg-slate-900 border-b border-slate-800 text-cyan-300" {...props}>
      {children}
    </thead>
  ),
  th: ({ node, children, ...props }) => (
    <th className="px-3 py-1.5 text-left font-bold border-r border-slate-800 last:border-r-0 uppercase tracking-wider text-[11px]" {...props}>
      {children}
    </th>
  ),
  td: ({ node, children, ...props }) => (
    <td className="px-3 py-1.5 border-b border-slate-800/60 border-r border-slate-800/40 last:border-r-0 text-slate-300" {...props}>
      {children}
    </td>
  ),
  pre: ({ node, children, ...props }) => (
    <pre className="bg-slate-950 p-4 rounded-lg border border-cyan-900/50 overflow-x-auto text-xs my-4 font-mono text-amber-200 leading-relaxed shadow-inner" {...props}>
      {React.isValidElement(children) ? React.cloneElement(children, { 'data-block-code': 'true' }) : children}
    </pre>
  ),
  code: ({ node, inline, className, children, 'data-block-code': dataBlockCode, ...restProps }) => {
    const textContent = Array.isArray(children) ? children.join('') : (typeof children === 'string' ? children : '');
    const isBlock = dataBlockCode === 'true' || inline === false || Boolean(className) || textContent.includes('\n');
    if (isBlock) {
      return (
        <code className={className || 'font-mono text-xs text-amber-200'} {...restProps}>
          {children}
        </code>
      );
    }
    return (
      <code className="inline-block px-2 py-0.5 mx-0.5 rounded-full bg-slate-900 border border-slate-800 text-emerald-300 text-[11px] font-mono font-semibold shadow-sm align-baseline" {...restProps}>
        {children}
      </code>
    );
  },
  hr: ({ node, ...props }) => (
    <hr className="border-slate-800/80 my-3.5" {...props} />
  )
};

const resolveCategoryConfigEntry = (colKey) => {
  if (!colKey) return null;
  if (categoryConfig[colKey]) return categoryConfig[colKey];
  for (const parentKey of Object.keys(categoryConfig)) {
    const sub = categoryConfig[parentKey]?.subcategories?.[colKey];
    if (sub) return sub;
  }
  return null;
};

const CORE_PILLAR_KEYS = new Set([
  'species', 'species_lineage', 'species_type', 'species_size', 'species_movement',
  'trait', 'traits', 'factions', 'origins', 'occupations', 'archetypes', 'skills', 'features', 'disadvantages'
]);
const PROPERTY_COLLECTION_KEYS = new Set([
  'gear', 'weaponry', 'armoring', 'augmentations', 'mecha', 'architecture', 'other'
]);
const METAPHYSICS_COLLECTION_KEYS = new Set(['invocations', 'special_abilities', 'disciplines']);
const WORLDBUILDING_COLLECTION_KEYS = new Set([
  'modular_characters', 'companions', 'planetary_design', 'technology', 'economatrix',
  'universe', 'world', 'setting', 'philosophy', 'scene', 'societies'
]);
const COMPENDIUM_RULES_KEYS = new Set(['compendium', 'rules', 'conditions', 'damage_types', 'maneuvers', 'synthesis']);

const getEditableCollectionsGrouped = () => {
  const groups = [
    { label: 'Core Character Pillars', items: [] },
    { label: 'Personal Property & Hardware', items: [] },
    { label: 'Metaphysics & Invocations', items: [] },
    { label: 'Worldbuilding & Entities', items: [] },
    { label: 'Compendium & Rules', items: [] },
    { label: 'Supporting & Dev Reference Fields', items: [] }
  ];
  const seen = new Set();

  const pushEntry = (key, cfg) => {
    if (!key || !cfg || cfg.isParent || cfg.viewType === 'guide' || seen.has(key)) return;
    seen.add(key);
    const entry = { key, label: cfg.label || key.toUpperCase() };
    if (CORE_PILLAR_KEYS.has(key)) groups[0].items.push(entry);
    else if (PROPERTY_COLLECTION_KEYS.has(key)) groups[1].items.push(entry);
    else if (METAPHYSICS_COLLECTION_KEYS.has(key)) groups[2].items.push(entry);
    else if (WORLDBUILDING_COLLECTION_KEYS.has(key)) groups[3].items.push(entry);
    else if (COMPENDIUM_RULES_KEYS.has(key)) groups[4].items.push(entry);
    else groups[5].items.push(entry);
  };

  Object.entries(categoryConfig).forEach(([key, cfg]) => {
    pushEntry(key, cfg);
    if (cfg?.subcategories) {
      Object.entries(cfg.subcategories).forEach(([subKey, subCfg]) => pushEntry(subKey, subCfg));
    }
  });

  return groups.filter(g => g.items.length > 0);
};

const resolveSelectOptionsForField = (field, currentVal, dbData) => {
  const list = [];
  const seen = new Set();
  const addOpt = (raw) => {
    const str = raw !== undefined && raw !== null ? String(raw).trim() : '';
    if (!str) return;
    const lower = str.toLowerCase();
    if (seen.has(lower)) return;
    seen.add(lower);
    list.push(str);
  };

  if (Array.isArray(field.options)) {
    field.options.forEach(addOpt);
  }
  if (field.source) {
    const sourceItems = field.source === 'species_lineage'
      ? (Array.isArray(dbData?.species_lineage) && dbData.species_lineage.length > 0 ? dbData.species_lineage : SPECIES_LINEAGES)
      : (Array.isArray(dbData?.[field.source]) ? dbData[field.source] : []);
    sourceItems.forEach(item => {
      if (item && typeof item === 'object') {
        addOpt(item.name || item.title || item.id);
      } else {
        addOpt(item);
      }
    });
  }
  if (currentVal !== undefined && currentVal !== null && String(currentVal).trim() !== '') {
    addOpt(currentVal);
  }
  if (field.name === 'size' || field.name === 'sizeCategory' || field.source === 'species_size') {
    list.sort((a, b) => getSizeTierIndex(a) - getSizeTierIndex(b));
  }
  return list;
};

const InlineArrayFieldControl = ({
  field,
  values,
  inputBg,
  onChange,
  onOpenPicker,
  formatValue
}) => {
  const [draft, setDraft] = useState('');
  const normalizedList = Array.isArray(values)
    ? values.map(v => (typeof v === 'object' && v !== null ? (v.name || v.title || v.id || formatValue(v)) : String(v))).map(s => s.trim()).filter(Boolean)
    : [];

  const handleAdd = () => {
    const parts = draft.split(',').map(s => s.trim()).filter(Boolean);
    if (parts.length === 0) return;
    const next = [...normalizedList];
    for (const part of parts) {
      if (!next.some(existing => existing.toLowerCase() === part.toLowerCase())) {
        next.push(part);
      }
    }
    onChange(next);
    setDraft('');
  };

  const handleRemove = (idxToRemove) => {
    onChange(normalizedList.filter((_, idx) => idx !== idxToRemove));
  };

  return (
    <div className={`p-2 ${inputBg} border border-slate-700/80 rounded-xl space-y-2`}>
      <div className="flex flex-wrap gap-1.5 min-h-[22px]">
        {normalizedList.length === 0 ? (
          <span className="text-[11px] text-slate-500 italic font-mono px-1">None specified</span>
        ) : (
          normalizedList.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="px-2 py-0.5 rounded-lg bg-slate-800 border border-slate-700 text-cyan-200 text-[10px] font-mono flex items-center gap-1"
            >
              <span>{item}</span>
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="text-slate-400 hover:text-red-400 transition-colors cursor-pointer"
                title={`Remove ${item}`}
              >
                <X size={10} />
              </button>
            </span>
          ))
        )}
      </div>
      <div className="flex items-center gap-1.5 pt-1 border-t border-slate-800/70">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAdd();
            }
          }}
          placeholder={field.placeholder || `Add ${field.label.toLowerCase()}...`}
          className="flex-1 px-2 py-1 bg-slate-900/90 border border-slate-700/80 rounded-lg text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-400"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="p-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 rounded-lg transition-colors cursor-pointer"
          title={`Add ${field.label}`}
        >
          <Plus size={12} />
        </button>
        {field.source && onOpenPicker && (
          <button
            type="button"
            onClick={() => onOpenPicker({ source: field.source, target: field.name, label: field.label })}
            className="px-2 py-1 bg-cyan-950/70 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 rounded-lg text-[10px] font-mono font-bold uppercase flex items-center gap-1 cursor-pointer shrink-0"
            title={`Browse ${field.source}`}
          >
            <Compass size={11} />
            <span>Browse</span>
          </button>
        )}
      </div>
    </div>
  );
};

export {
  SECTION_AWARE_CONFIGURATORS,
  resolveCustomConfiguratorName,
  getDedicatedHandledFieldsForDomain,
  NARRATIVE_FIELD_NAMES,
  WIDGET_FIELD_NAMES,
  NON_PROPERTY_EXCLUDED_FIELDS,
  SPECIES_EXCLUDED_FIELDS,
  HARDWARE_ONLY_FIELDS,
  formatFieldValue,
  toScalarSelectValue,
  toScalarNumberValue,
  resolveCategoryConfigEntry,
  CORE_PILLAR_KEYS,
  PROPERTY_COLLECTION_KEYS,
  METAPHYSICS_COLLECTION_KEYS,
  WORLDBUILDING_COLLECTION_KEYS,
  COMPENDIUM_RULES_KEYS,
  getEditableCollectionsGrouped,
  resolveSelectOptionsForField,
  InlineArrayFieldControl
};
