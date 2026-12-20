import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { db } from '../../firebase';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';
import { build3dForgeBrief, download3dForgeBrief } from '../../services/forge3dBriefService';
import { isVisualizableCategory } from '../../services/assetVisualsSchema';
import UniversalVisualsPanel from '../Visuals/UniversalVisualsPanel';
import { 
  Save, 
  X, 
  RotateCcw, 
  CheckCircle, 
  AlertTriangle, 
  Cpu, 
  Bot, 
  Trash2, 
  Calculator, 
  HelpCircle,
  Wrench,
  BookOpen,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Sliders,
  Layers,
  Activity,
  Coins,
  Shield,
  Zap,
  Code,
  Copy,
  ExternalLink,
  Plus,
  Compass,
  Award,
  FileText,
  Crosshair,
  Dna,
  Flag,
  Flame,
  Globe,
  Briefcase,
  Eye,
  Edit3,
  Maximize2,
  Package,
  Building2,
  Wand2,
  Users,
  ShieldAlert
} from 'lucide-react';

// Specialized DBM Sub-Widgets
import { CostEconomyWidget } from '../DBM/widgets/CostEconomyWidget';
import { UniversalModifiersWidget } from '../DBM/widgets/UniversalModifiersWidget';
import { ModificationsWidget } from '../DBM/widgets/ModificationsWidget';
import { CriticalDetailsWidget } from '../DBM/widgets/CriticalDetailsWidget';
import { SocketsAllocationWidget } from '../DBM/widgets/SocketsAllocationWidget';
import { UnifiedRelationalSelectorModal } from '../DBM/UnifiedRelationalSelectorModal';
import {
  AttributeModifiersSelector,
  SkillBonusesSelector,
  FeaturesSelector,
  SpeciesTraitsChips,
  MovementModeSelector,
  SocialStigmaSelector
} from '../DBM/widgets/OmnicortexFieldSelector';
import { categoryConfig, isDevelopmentField } from '../DBM/categoryConfig';
import { SPECIES_LINEAGES, resolveSpeciesLineageName } from '../../data/speciesData';
import { OmnicortexTooltip, SpeciesBuildCostTooltipCard } from './SpeciesStudioTooltips';
import { SpeciesArchitectGuidance } from './SpeciesArchitectGuidance';
import { FactionArchitectGuidance } from './FactionArchitectGuidance';
import { OriginArchitectGuidance } from './OriginArchitectGuidance';
import { OccupationArchitectGuidance } from './OccupationArchitectGuidance';
import { SkillArchitectGuidance } from './SkillArchitectGuidance';
import { FeatureArchitectGuidance } from './FeatureArchitectGuidance';
import { GearArchitectGuidance } from './GearArchitectGuidance';
import { WeaponArchitectGuidance } from './WeaponArchitectGuidance';
import { ArmorArchitectGuidance } from './ArmorArchitectGuidance';
import { AugmentationArchitectGuidance } from './AugmentationArchitectGuidance';
import { MechaArchitectGuidance } from './MechaArchitectGuidance';
import { ArchitectureArchitectGuidance } from './ArchitectureArchitectGuidance';
import { OtherArchitectGuidance } from './OtherArchitectGuidance';
import { InvocationArchitectGuidance } from './InvocationArchitectGuidance';
import { ArchetypeArchitectGuidance } from './ArchetypeArchitectGuidance';
import { DisadvantageArchitectGuidance } from './DisadvantageArchitectGuidance';
import { ThreatArchitectGuidance } from './ThreatArchitectGuidance';
import { PlanetaryArchitectGuidance } from './PlanetaryArchitectGuidance';
import { WorldElementArchitectGuidance } from './WorldElementArchitectGuidance';

// Contexts & Services
import { useDBM } from '../../context/DBMContext';
import { useAuth } from '../../context/AuthContext';
import { useFolio } from '../../context/FolioContext';
import { useStory } from '../../context/CampaignContext';
import { useConfirm } from '../../context/ConfirmContext';
import { AudioService } from '../../services/audioService';
import { showToast } from '../../context/ToastContext';
import { confirmTypedDeletion } from '../../utils/confirmationUtils';
import { sanitizeFirestoreData } from '../../utils/firestoreUtils';
import { validateDbmEntry } from '../../utils/dbmValidators';

// Engines & Codex Core
import { useComputedState } from '../../pages/Codex/hooks/useComputedState';
import {
  ComputedOutputPanel,
  UDUCapacityMeter,
  EquipmentCategoryConfigurator,
  WeaponModStacker,
  ArmorCoverageSelector,
  AugmentationNodeConfigurator,
  MechaChassisConfigurator,
  ArchitectureBlueprintConfigurator,
  SpeciesTraitSelector,
  GeneticsNavRail,
  GENETICS_NAV_ITEMS,
  calculateSpeciesState,
  ModularStatBlockConfigurator,
  CompanionPackageSelector,
  InvocationParameterConfigurator,
  MetaTechImbuementConfigurator,
  PlanetaryDesignConfigurator,
  OriginConfigurator,
  OccupationConfigurator,
  ArchetypeConfigurator,
  FactionConfigurator,
  SpeciesSubcomponentConfigurator,
  SkillConfigurator,
  FeatureConfigurator,
  TraitConfigurator,
  DisadvantageConfigurator,
  DisciplineConfigurator,
  OtherPropertyConfigurator,
  WorldElementConfigurator,
  SocietySphereConfigurator,
  RuleAndConditionConfigurator,
  DevParameterConfigurator,
  EconomatrixStudioWorkflow,
  TechnologyStudioWorkflow,
  ScalingStudioWorkflow,
  PlanetaryCivilizationWorkflow
} from '../../pages/Codex/components';

import {
  resolveStudioPlaybook,
  normalizeStudioDomainKey,
  SOCIETY_SPHERE_KEYS,
  DEV_PARAMETER_KEYS,
  SPECIES_SUBSCHEMA_KEYS,
  WORLD_ELEMENT_KEYS,
  RULES_DOCUMENT_KEYS
} from './GuidedStudio/studioPlaybooks';
import { GuidedStepRail } from './GuidedStudio/GuidedStepRail';
import { StepFooterBar } from './GuidedStudio/StepFooterBar';
import { GuidedStageRenderer } from './GuidedStudio/GuidedStageRenderer';

import * as econEngine from '../../engines/tangentEconEngine';
import * as techEngine from '../../engines/tangentTechEngine';
import * as uduEngine from '../../engines/tangentUDUEngine';
import * as itemEngines from '../../engines/tangentItemEngines';
import * as complexEngines from '../../engines/tangentComplexEngines';
import * as entityEngines from '../../engines/tangentEntityEngines';
import * as planetaryEngine from '../../engines/tangentPlanetaryEngine';
import { getSizeTierIndex } from '../../engines/tangentConstants';

import { CodexTooltip } from '../UI/CodexTooltip';
import { CODEX_DATASET_GUIDANCE, getGuidanceForDataset } from '../../pages/Codex/codexDatasetGuidance';
import { evaluateAssetBuildCost } from '../../pages/Codex/codexBuildCostValidator';
import { 
  getMatrixIdForAssetKey, 
  adaptItemToCodexFormData, 
  adaptCodexToOmnicortexItem 
} from '../../pages/Codex/codexAssetBridge';
import { 
  getMatrixById,
  isPropertyMatrix,
  hasSocketsAndUDU,
  hasDamageOrEffect,
  hasModifications
} from '../../pages/Codex/codexConfig';
import { CodexAiSynthesizerModal } from '../../pages/Codex/CodexAiSynthesizerModal';
import { CodexIngestionModal } from '../../pages/Codex/CodexIngestionModal';
import { CodexMechanicsModal } from './CodexMechanicsModal';
import {
  normalizeOmnicortexItem,
  exportOmnicortexItem,
  isPropertyCategory,
  getItemCosts,
  getItemModifiers,
  getItemModifications,
  getItemCriticalDetails,
  getItemSockets
} from '../../utils/tangentSchemaAdapters';

const CUSTOM_COMPONENTS = {
  EquipmentCategoryConfigurator,
  WeaponModStacker,
  ArmorCoverageSelector,
  AugmentationNodeConfigurator,
  MechaChassisConfigurator,
  ArchitectureBlueprintConfigurator,
  SpeciesTraitSelector,
  ModularStatBlockConfigurator,
  CompanionPackageSelector,
  InvocationParameterConfigurator,
  MetaTechImbuementConfigurator,
  PlanetaryDesignConfigurator,
  OriginConfigurator,
  OccupationConfigurator,
  ArchetypeConfigurator,
  FactionConfigurator,
  SpeciesSubcomponentConfigurator,
  SkillConfigurator,
  FeatureConfigurator,
  TraitConfigurator,
  DisadvantageConfigurator,
  DisciplineConfigurator,
  OtherPropertyConfigurator,
  WorldElementConfigurator,
  SocietySphereConfigurator,
  RuleAndConditionConfigurator,
  DevParameterConfigurator
};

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

const resolveCustomConfiguratorName = (domainKey, matrix) => {
  if (matrix?.customComponent && CUSTOM_COMPONENTS[matrix.customComponent]) {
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

/**
 * DBM Transfer Bar component embedded directly inside Asset Studio.
 */
export const StudioTransferBar = ({ item, categoryKey }) => {
  const folio = useFolio() || {};
  const { activeCharacter, activeHeroName, addItemToInventory, addAbility } = folio;
  const story = useStory() || {};
  const { universeState, updateScenario, activeScenarioId } = story;

  const [transferStatus, setTransferStatus] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  if (!item || !item.name) return null;
  const heroName = activeHeroName || activeCharacter?.name || 'Active Hero';

  const handleEquipToHero = () => {
    if (!activeCharacter && !addItemToInventory) {
      showToast({
        type: 'warn',
        title: 'No Active Hero',
        text: 'No active character loaded in Persona Folio. Please open Folio to create or select a character.'
      });
      return;
    }

    const cat = (categoryKey || item.category || '').toLowerCase();
    const isPowerOrAbility = ['psionics', 'psionic', 'cybernetics', 'augmentations', 'invocations', 'special_abilities', 'features', 'awakened'].includes(cat);

    if (isPowerOrAbility && addAbility) {
      addAbility({
        id: `power_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        name: item.name,
        type: cat,
        metaLevel: item.metaLevel || item.level || item.ml || 1,
        apCost: item.apCost || item.ap || 2,
        damage: item.damage || '',
        description: item.description || '',
        cpCost: parseInt(item.cpCost || item.cp || item.cost_cp || item.costs?.cp || item.costs?.bp || 5, 10),
        ...item
      });
      setStatusMessage(`Equipped to ${heroName}!`);
    } else if (addItemToInventory) {
      addItemToInventory({
        id: `item_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        name: item.name,
        category: cat || 'gear',
        damage: item.damage || '',
        score: item.score || item.attack || '',
        armor: item.armor || item.resistance || 0,
        resistance: item.resistance || item.armor || '',
        weight: item.weight || item.wt || 1,
        techLevel: item.techLevel || item.tl || 1,
        cpCost: parseInt(item.cpCost || item.cp || item.cost_cp || item.costs?.cp || item.costs?.bp || 0, 10),
        notes: item.description || item.notes || '',
        ...item
      });
      setStatusMessage(`Equipped to ${heroName}!`);
    }

    AudioService.playTerminalBeep(1200, 0.05);
    setTransferStatus('hero_success');
    setTimeout(() => {
      setTransferStatus(null);
      setStatusMessage('');
    }, 3000);
  };

  const handleAddToScenarioLoot = () => {
    const scenarios = universeState?.scenarios || [];
    const targetScenario = (activeScenarioId && scenarios.find(s => s.id === activeScenarioId)) || scenarios[0];

    if (!targetScenario) {
      showToast({
        type: 'warn',
        title: 'No Active Scenario',
        text: 'No active story scenario found in ADE Studio. Please create or open a story scenario first.'
      });
      return;
    }

    const cat = categoryKey || item.category || 'Gear';
    const existingContent = targetScenario.content || '';
    const itemCost = item.costs?.credits || item.cost || item.cp || '';
    const itemEntry = `<li><strong>${item.name}</strong> (${cat}${item.damage ? ` • Damage: ${item.damage}` : ''}${item.armor ? ` • Armor: ${item.armor}` : ''}${itemCost ? ` • Cost: ${itemCost}` : ''})</li>`;
    
    let updatedContent = existingContent;
    if (existingContent.includes('<h3>Rewards</h3>') || existingContent.includes('<h3>Scenario Rewards</h3>')) {
      updatedContent = existingContent.replace(/(<h3>(?:Scenario )?Rewards<\/h3>\s*<ul>?)/i, `$1\n${itemEntry}`);
    } else {
      updatedContent = `${existingContent}\n<h3>Scenario Rewards & Loot Cache</h3>\n<ul>\n${itemEntry}\n</ul>`;
    }

    if (updateScenario && targetScenario.id) {
      updateScenario(targetScenario.id, {
        content: updatedContent,
        updatedAt: new Date().toISOString()
      });
      AudioService.playTerminalBeep(1300, 0.05);
      setTransferStatus('scenario_success');
      setStatusMessage(`Added to ${targetScenario.title || 'Scenario'} Loot!`);
      setTimeout(() => {
        setTransferStatus(null);
        setStatusMessage('');
      }, 3000);
    }
  };

  const handleExport3dBrief = () => {
    const brief = build3dForgeBrief({
      sourceSystem: 'OmniCortex',
      categoryKey: categoryKey || item.category || 'props',
      record: item
    });
    const res = download3dForgeBrief(brief);
    if (res.ok) {
      AudioService.playTerminalBeep(1380, 0.05);
      setTransferStatus('forge3d_success');
      setStatusMessage(`Exported ${res.filename}`);
      showToast?.({
        type: 'success',
        title: '3D Forge Brief Exported',
        text: `Saved ${res.filename}. Drop into C:\\3D_Unity_Inbox\\Briefs\\ for Blender 5.3 / Unity.`
      });
      setTimeout(() => {
        setTransferStatus(null);
        setStatusMessage('');
      }, 3000);
    }
  };

  return (
    <div className="flex items-center gap-1.5 bg-slate-900/90 border border-slate-800 rounded-xl px-2 py-1">
      <button
        type="button"
        onClick={handleEquipToHero}
        className="px-2.5 py-1 bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 rounded text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer"
        title={`Equip directly to ${heroName} in Persona Folio`}
      >
        <Sparkles size={11} className="text-cyan-400" />
        <span>Equip to {heroName}</span>
      </button>

      <button
        type="button"
        onClick={handleAddToScenarioLoot}
        className="px-2.5 py-1 bg-amber-950/80 hover:bg-amber-900 border border-amber-500/40 text-amber-300 rounded text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer"
        title="Add to active ADE Story Foundry scenario loot cache"
      >
        <Coins size={11} className="text-amber-400" />
        <span className="hidden sm:inline">Scenario Loot</span>
      </button>

      <button
        type="button"
        onClick={handleExport3dBrief}
        className="px-2.5 py-1 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 rounded text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer"
        title="Download tangent-3d-bridge-v1 brief (.3d-brief.json) for Blender 5.3 / FreeCAD / Unity"
      >
        <Wrench size={11} className="text-emerald-400" />
        <span className="hidden sm:inline">3D Forge</span>
      </button>

      {statusMessage && (
        <span className="text-[10px] font-mono text-emerald-400 font-bold ml-1 animate-fade-in">
          ✓ {statusMessage}
        </span>
      )}
    </div>
  );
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

/**
 * AssetStudio
 * The singular, authoritative, unified Studio consolidating all manage modals,
 * sub-configurators, interactive widgets, relational selectors, and live rulebook guidance.
 */
export const AssetStudio = ({
  isOpen = true,
  onClose = null,
  isModal = false,
  matrix: propMatrix = null,
  initialData = null,
  selectedItem = null,
  currentKey = null,
  currentConfig = null,
  isEditMode: propIsEditMode = true,
  setIsEditMode = null,
  onSaveComplete = null,
  onSave = null,
  onDelete = null,
  onDuplicate = null,
  devMode = true,
  isAdmin: propIsAdmin,
  saveEntry: directSaveEntry = null,
  moveEntry: directMoveEntry = null,
  onCategoryMoved = null,
  deleteEntry: directDeleteEntry = null,
  dbData: propDbData = null
}) => {
  const {
    dbData: contextDbData,
    saveEntry: contextSaveEntry,
    moveEntry: contextMoveEntry,
    deleteEntry: contextDeleteEntry
  } = useDBM() || {};
  const { currentUser, isAdmin: authIsAdmin, isGM: authIsGM, userRole } = useAuth() || {};
  const confirm = useConfirm();
  const isAuthorizedRole = Boolean(
    propIsAdmin !== undefined
      ? propIsAdmin
      : (authIsAdmin || authIsGM || ['architect', 'admin', 'gm'].includes(String(userRole || '').toLowerCase()))
  );
  const isAdmin = isAuthorizedRole;
  const dbData = propDbData || contextDbData || {};
  const saveEntry = directSaveEntry || contextSaveEntry;
  const moveEntry = directMoveEntry || contextMoveEntry;
  const deleteEntry = directDeleteEntry || contextDeleteEntry;

  // Resolve target item and authoritative Omnicortex / Codex domain key
  const activeItem = useMemo(() => initialData || selectedItem || {}, [initialData, selectedItem]);
  const initialCollection = useMemo(() => {
    if (currentKey) return currentKey;
    if (propMatrix?.targetCollection || propMatrix?.id) {
      return propMatrix.targetCollection || propMatrix.id;
    }
    if (activeItem.collection && (resolveCategoryConfigEntry(activeItem.collection) || getMatrixIdForAssetKey(activeItem.collection))) {
      return activeItem.collection;
    }
    if (activeItem.category && (resolveCategoryConfigEntry(activeItem.category) || getMatrixById(activeItem.category))) {
      return activeItem.category;
    }
    return 'species';
  }, [currentKey, propMatrix, activeItem.collection, activeItem.category]);

  const baseMatrix = useMemo(() => {
    const mId = getMatrixIdForAssetKey(initialCollection);
    if (propMatrix) {
      if (currentKey && mId && propMatrix.id !== mId && propMatrix.targetCollection !== currentKey) {
        return getMatrixById(mId) || propMatrix;
      }
      if (!isPropertyCategory(initialCollection) && propMatrix.isProperty && mId) {
        return getMatrixById(mId) || getMatrixById('features');
      }
      return propMatrix;
    }
    if (mId) return getMatrixById(mId);
    return isPropertyCategory(initialCollection) ? getMatrixById('equipment') : getMatrixById('features');
  }, [propMatrix, initialCollection, currentKey]);

  const [selectedCollection, setSelectedCollection] = useState(initialCollection);
  useEffect(() => {
    setSelectedCollection(initialCollection);
  }, [initialCollection, activeItem?.id]);

  const resolvedKey = selectedCollection || initialCollection;

  // Resolve canonical matrix (reflecting any user-chosen collection reassignment)
  const resolvedMatrix = useMemo(() => {
    const mId = getMatrixIdForAssetKey(resolvedKey);
    if (resolvedKey !== initialCollection) {
      if (mId) return getMatrixById(mId);
      return isPropertyCategory(resolvedKey) ? getMatrixById('equipment') : getMatrixById('features');
    }
    return baseMatrix;
  }, [resolvedKey, initialCollection, baseMatrix]);

  const matrix = resolvedMatrix || (isPropertyCategory(resolvedKey) ? getMatrixById('equipment') : getMatrixById('features'));

  // Normalize Guided Studio domain key & resolve Playbook across all 84 categoryConfig keys & Codex matrices
  const normalizedDomainKey = useMemo(
    () => normalizeStudioDomainKey(resolvedKey, matrix),
    [resolvedKey, matrix]
  );
  const playbook = useMemo(
    () => resolveStudioPlaybook(resolvedKey, matrix),
    [resolvedKey, matrix]
  );

  // Full 20-CP Species Genetics Studio applies strictly to playable species ('species'), not atomic sub-schemas
  const isSpeciesStudio = Boolean(
    normalizedDomainKey === 'species' &&
    !SPECIES_SUBSCHEMA_KEYS.has(String(resolvedKey || '').toLowerCase())
  );

  // Determine whether opening an existing saved record ('workbench') vs creating a new entry ('guided')
  const isExistingRecord = useMemo(() => {
    if (selectedItem && typeof selectedItem === 'object') {
      if (
        selectedItem.id ||
        (typeof selectedItem.name === 'string' && selectedItem.name.trim()) ||
        (typeof selectedItem.title === 'string' && selectedItem.title.trim())
      ) {
        return true;
      }
    }
    if (!initialData || typeof initialData !== 'object') return false;
    if (
      (typeof initialData.name === 'string' && initialData.name.trim()) ||
      (typeof initialData.title === 'string' && initialData.title.trim())
    ) {
      return true;
    }
    if (initialData.id && !/^codex_[a-z0-9_-]+_\d{10,}$/i.test(String(initialData.id))) {
      return true;
    }
    return false;
  }, [selectedItem, initialData]);
  const isProperty = !isSpeciesStudio && Boolean(
    isPropertyCategory(resolvedKey) && (matrix?.isProperty || isPropertyMatrix(matrix?.id) || isPropertyCategory(matrix?.id))
  );
  const guidance = useMemo(
    () => getGuidanceForDataset(resolvedKey) || getGuidanceForDataset(matrix.id) || CODEX_DATASET_GUIDANCE[matrix.id] || null,
    [resolvedKey, matrix.id]
  );

  const activeCategoryConfig = useMemo(() => {
    if (resolvedKey && resolvedKey !== initialCollection) {
      return resolveCategoryConfigEntry(resolvedKey) || resolveCategoryConfigEntry(matrix.targetCollection) || null;
    }
    return currentConfig || resolveCategoryConfigEntry(resolvedKey) || resolveCategoryConfigEntry(matrix.targetCollection) || null;
  }, [currentConfig, resolvedKey, initialCollection, matrix.targetCollection]);

  const editableCollectionGroups = useMemo(() => getEditableCollectionsGrouped(), []);

  // Extract all specs/identity fields relative to current dataset
  const specsFields = useMemo(() => {
    const fieldsMap = new Map();
    const isSpecies = isSpeciesStudio;
    const shouldExclude = (fName) => {
      if (isSpecies && SPECIES_EXCLUDED_FIELDS.has(fName)) return true;
      if (!isProperty && NON_PROPERTY_EXCLUDED_FIELDS.has(fName)) return true;
      return false;
    };

    const hasFieldOrAlias = (fName) => {
      if (fieldsMap.has(fName)) return true;
      if ((fName === 'tl' || fName === 'tech_level') && (fieldsMap.has('tl') || fieldsMap.has('tech_level'))) return true;
      if ((fName === 'ml' || fName === 'meta_level') && (fieldsMap.has('ml') || fieldsMap.has('meta_level'))) return true;
      return false;
    };

    if (matrix?.fields) {
      matrix.fields.forEach(f => {
        if (SPECS_FIELD_NAMES.has(f.name) && !shouldExclude(f.name) && !hasFieldOrAlias(f.name)) {
          fieldsMap.set(f.name, { ...f });
        }
      });
    }
    if (activeCategoryConfig?.fields) {
      const activeLineages = Array.isArray(dbData?.species_lineage) && dbData.species_lineage.length > 0
        ? dbData.species_lineage
        : SPECIES_LINEAGES;
      Object.entries(activeCategoryConfig.fields).forEach(([fName, fDef]) => {
        if (SPECS_FIELD_NAMES.has(fName) && !shouldExclude(fName)) {
          const resolvedOptions = (fName === 'parent_species' || fDef.source === 'species_lineage')
            ? activeLineages.map(l => l.name).filter(Boolean)
            : fDef.options;
          if (hasFieldOrAlias(fName)) {
            const existing = fieldsMap.get(fName);
            if (existing) {
              if (!existing.source && fDef.source) existing.source = fDef.source;
              if (!existing.options && resolvedOptions) existing.options = resolvedOptions;
            }
            return;
          }
          fieldsMap.set(fName, {
            name: fName,
            label: fDef.label || fName.replace(/_/g, ' ').toUpperCase(),
            type: fDef.type || 'text',
            source: fDef.source,
            options: resolvedOptions,
            min: fDef.min,
            max: fDef.max,
            placeholder: fDef.placeholder || `Enter ${fName.replace(/_/g, ' ')}...`,
            helpText: fDef.helpText,
            required: fDef.required
          });
        }
      });
    }
    return Array.from(fieldsMap.values());
  }, [matrix, activeCategoryConfig, isProperty, isSpeciesStudio, dbData?.species_lineage]);

  // Extract all game mechanics fields relative to current dataset
  const relativeMechanicsFields = useMemo(() => {
    const fieldsMap = new Map();
    const isSpecies = isSpeciesStudio;

    const shouldExclude = (fName) => {
      if (SPECS_FIELD_NAMES.has(fName) || NARRATIVE_FIELD_NAMES.has(fName) || WIDGET_FIELD_NAMES.has(fName)) return true;
      if (isSpecies && SPECIES_EXCLUDED_FIELDS.has(fName)) return true;
      if (!isProperty && NON_PROPERTY_EXCLUDED_FIELDS.has(fName)) return true;
      return false;
    };

    // 1. Gather from matrix.fields
    if (matrix?.fields) {
      matrix.fields.forEach(f => {
        if (!shouldExclude(f.name)) {
          fieldsMap.set(f.name, { ...f });
        }
      });
    }

    // 2. Gather from activeCategoryConfig.fields
    if (activeCategoryConfig?.fields) {
      Object.entries(activeCategoryConfig.fields).forEach(([fName, fDef]) => {
        if (!shouldExclude(fName)) {
          if (fieldsMap.has(fName)) {
            const existing = fieldsMap.get(fName);
            if (!existing.source && fDef.source) existing.source = fDef.source;
            if (!existing.options && fDef.options) existing.options = fDef.options;
            return;
          }
          fieldsMap.set(fName, {
            name: fName,
            label: fDef.label || fName.replace(/_/g, ' ').toUpperCase(),
            type: fDef.type || 'text',
            source: fDef.source,
            options: fDef.options,
            min: fDef.min,
            max: fDef.max,
            placeholder: fDef.placeholder || `Enter ${fName.replace(/_/g, ' ')}...`,
            helpText: fDef.helpText,
            required: fDef.required
          });
        }
      });
    }

    return Array.from(fieldsMap.values());
  }, [matrix, activeCategoryConfig, isProperty, isSpeciesStudio]);

  // View & Edit mode state: Architect / Edit is default when authorized by roles
  const isEditMode = Boolean(isAdmin);

  // Dual Studio Mode: 'guided' when creating new entries; 'workbench' when editing existing records
  const [studioMode, setStudioMode] = useState(() => (isExistingRecord ? 'workbench' : 'guided'));
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [activeSubStepId, setActiveSubStepId] = useState(null);

  useEffect(() => {
    setStudioMode(isExistingRecord ? 'workbench' : 'guided');
    setActiveStepIndex(0);
    setActiveSubStepId(null);
  }, [isExistingRecord, activeItem?.id, resolvedKey]);

  // Studio Sub-Tab navigation state: 'specs' | 'mechanics' | 'narrative' | 'relational' | 'inspector'
  const [activeStudioTab, setActiveStudioTab] = useState('specs');
  const [activeGeneticsTab, setActiveGeneticsTab] = useState('chassis');
  const [isGeneticsBranchOpen, setIsGeneticsBranchOpen] = useState(true);
  const [loreViewMode, setLoreViewMode] = useState('preview');
  const [isMechanicsModalOpen, setIsMechanicsModalOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isIngestionModalOpen, setIsIngestionModalOpen] = useState(false);
  const [copiedBracketLink, setCopiedBracketLink] = useState(false);
  const [activeSelectorField, setActiveSelectorField] = useState(null);
  const [hoveredRailItem, setHoveredRailItem] = useState(null);
  const railHoverTimerRef = useRef(null);

  const handleGeneticsTabChange = (tabId) => {
    setActiveGeneticsTab(tabId);
    if (activeStudioTab !== 'mechanics') {
      setActiveStudioTab('mechanics');
    }
  };

  useEffect(() => {
    if (!isProperty && activeStudioTab === 'economatrix') {
      setActiveStudioTab('specs');
    }
    if (!isProperty && !['planetary-design', 'factions'].includes(matrix?.id) && activeStudioTab === 'technology') {
      setActiveStudioTab('specs');
    }
    if (!isProperty && !['invocation', 'meta-tech'].includes(matrix?.id) && activeStudioTab === 'scaling') {
      setActiveStudioTab('specs');
    }
  }, [isProperty, matrix?.id, activeStudioTab]);

  useEffect(() => {
    return () => {
      if (railHoverTimerRef.current) clearTimeout(railHoverTimerRef.current);
    };
  }, []);

  // Form Data State (synced only when incoming activeItem or baseMatrix changes, never wiped on user collection switch)
  const [formData, setFormData] = useState(() => {
    return adaptItemToCodexFormData(activeItem, baseMatrix);
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Synchronize when activeItem or baseMatrix changes
  useEffect(() => {
    setFormData(adaptItemToCodexFormData(activeItem, baseMatrix));
    setSaveSuccess(false);
    setErrorMessage('');
  }, [activeItem, baseMatrix]);

  const handleCollectionChange = useCallback((nextCollection) => {
    if (!nextCollection) return;
    setSelectedCollection(nextCollection);
    const nextMatrixId = getMatrixIdForAssetKey(nextCollection);
    const nextMatrix = nextMatrixId ? getMatrixById(nextMatrixId) : null;
    const nextCatConfig = resolveCategoryConfigEntry(nextCollection);

    setFormData(prev => {
      const next = { ...prev, collection: nextCollection };
      if (nextMatrix?.defaultValues) {
        Object.entries(nextMatrix.defaultValues).forEach(([k, v]) => {
          if (next[k] === undefined || next[k] === null || next[k] === '') {
            next[k] = v;
          }
        });
      }
      if (nextCatConfig?.fields) {
        Object.entries(nextCatConfig.fields).forEach(([fKey, fDef]) => {
          if (next[fKey] === undefined || next[fKey] === null || next[fKey] === '') {
            if (fDef.default !== undefined) {
              next[fKey] = fDef.default;
            } else if (fDef.required && Array.isArray(fDef.options) && fDef.options.length > 0) {
              next[fKey] = fDef.options[0];
            }
          }
        });
      }
      return next;
    });
    setSaveSuccess(false);
    setErrorMessage('');
  }, []);

  // Reactive live computed state hook
  const { computedValues, isCalculating } = useComputedState(matrix, formData);

  // Live Rules Codex Build Cost & Value Check
  const liveBuildCheck = useMemo(
    () => evaluateAssetBuildCost(formData, resolvedKey || matrix?.targetCollection || matrix?.id, computedValues),
    [formData, resolvedKey, matrix?.targetCollection, matrix?.id, computedValues]
  );

  const handleFieldChange = useCallback((name, value) => {
    setFormData(prev => {
      const next = { ...prev, [name]: value };

      // Two-way synchronization for Tech Level & Meta Level aliases
      if (name === 'tech_level') {
        next.tl = value;
      } else if (name === 'tl') {
        next.tech_level = value;
      } else if (name === 'meta_level') {
        next.ml = value;
      } else if (name === 'ml') {
        next.meta_level = value;
      }

      // Two-way synchronization for species modifiers and chassis type
      if (isSpeciesStudio) {
        if (name === 'species_type') {
          next.type = value;
        } else if (name === 'attribute_modifiers' || name === 'inherent_attribute_modifiers') {
          const attrList = Array.isArray(value) ? value : [];
          next.attribute_modifiers = attrList;
          next.inherent_attribute_modifiers = attrList;
          const otherMods = (next.modifiers || []).filter(m => !(m.type === 'attribute' && m.mode === 'inherent'));
          const newAttrMods = attrList.map(a => ({
            target: a.attribute || a.target || a.name || 'Strength',
            type: 'attribute',
            value: Number(a.bonus ?? a.value ?? 1),
            mode: 'inherent'
          }));
          next.modifiers = [...otherMods, ...newAttrMods];
        } else if (name === 'bonus_attribute_points') {
          const poolPts = Math.max(0, Number(value) || 0);
          next.bonus_attribute_points = poolPts;
          const otherMods = (next.modifiers || []).filter(m => !(m.type === 'attribute' && m.mode === 'bonus_pool'));
          next.modifiers = poolPts > 0
            ? [...otherMods, { target: 'Any Attribute', type: 'attribute', value: poolPts, mode: 'bonus_pool' }]
            : otherMods;
        } else if (name === 'skill_bundles' || name === 'bonus_skills') {
          const pts = name === 'skill_bundles' ? (Math.max(0, Number(value) || 0) * 5) : Math.max(0, Number(value) || 0);
          next.bonus_skills = pts;
          next.skill_bundles = Math.floor(pts / 5);
          const otherMods = (next.modifiers || []).filter(m => !(m.type === 'skill' && m.mode === 'bonus_pool'));
          next.modifiers = pts > 0
            ? [...otherMods, { target: 'Any Skill', type: 'skill', value: pts, mode: 'bonus_pool' }]
            : otherMods;
        } else if (name === 'specific_skill_bonuses') {
          const skillList = Array.isArray(value) ? value : [];
          next.specific_skill_bonuses = skillList;
          const otherMods = (next.modifiers || []).filter(m => !(m.type === 'skill' && m.mode === 'inherent'));
          const newSkillMods = skillList.map(s => ({
            target: s.skill_id || s.skill || s.target || s.name || 'Athletics',
            type: 'skill',
            value: Number(s.bonus ?? s.value ?? 1),
            mode: 'inherent'
          }));
          next.modifiers = [...otherMods, ...newSkillMods];
        } else if (name === 'inherent_features') {
          const featList = Array.isArray(value) ? value : [];
          next.inherent_features = featList;
          const otherMods = (next.modifiers || []).filter(m => m.type !== 'feature' || m.mode !== 'inherent');
          const newFeatMods = featList.map(f => ({
            target: typeof f === 'object' ? (f.name || f.id) : String(f),
            type: 'feature',
            value: 1,
            mode: 'inherent'
          }));
          next.modifiers = [...otherMods, ...newFeatMods];
        } else if (name === 'bonus_features') {
          const featPool = Math.max(0, Number(value) || 0);
          next.bonus_features = featPool;
          const otherMods = (next.modifiers || []).filter(m => !(m.type === 'feature' && m.mode === 'bonus_pool'));
          next.modifiers = featPool > 0
            ? [...otherMods, { target: 'General Feature', type: 'feature', value: featPool, mode: 'bonus_pool' }]
            : otherMods;
        } else if (name === 'recommended_features') {
          const recList = Array.isArray(value) ? value : [];
          next.recommended_features = recList;
          const otherMods = (next.modifiers || []).filter(m => m.type !== 'feature' || m.mode !== 'recommended');
          const newRecMods = recList.map(f => ({
            target: typeof f === 'object' ? (f.name || f.id) : String(f),
            type: 'feature',
            value: 1,
            mode: 'recommended'
          }));
          next.modifiers = [...otherMods, ...newRecMods];
        } else if (name === 'modifiers') {
          // When UniversalModifiersWidget updates modifiers, synchronize back into specific fields
          const mods = Array.isArray(value) ? value : [];
          next.modifiers = mods;
          next.attribute_modifiers = mods.filter(m => m.type === 'attribute' && m.mode === 'inherent').map(m => ({
            attribute: m.target,
            bonus: Number(m.value) || 1
          }));
          next.inherent_attribute_modifiers = next.attribute_modifiers;
          const attrPoolMods = mods.filter(m => m.type === 'attribute' && m.mode === 'bonus_pool');
          next.bonus_attribute_points = attrPoolMods.reduce((sum, m) => sum + (Number(m.value) || 0), 0);
          next.specific_skill_bonuses = mods.filter(m => m.type === 'skill' && m.mode === 'inherent').map(m => ({
            skill_id: m.target,
            skill: m.target,
            bonus: Number(m.value) || 1
          }));
          const skillPoolMods = mods.filter(m => m.type === 'skill' && m.mode === 'bonus_pool');
          next.bonus_skills = skillPoolMods.reduce((sum, m) => sum + (Number(m.value) || 0), 0);
          next.skill_bundles = Math.floor(next.bonus_skills / 5);
          next.inherent_features = mods.filter(m => m.type === 'feature' && m.mode === 'inherent').map(m => m.target);
          const featPoolMods = mods.filter(m => m.type === 'feature' && m.mode === 'bonus_pool');
          next.bonus_features = featPoolMods.reduce((sum, m) => sum + (Number(m.value) || 0), 0);
          next.recommended_features = mods.filter(m => m.type === 'feature' && m.mode === 'recommended').map(m => m.target);

          // Synchronize group choice and options pool into modifier_options
          const groupChoiceMod = mods.find(m => m.type === 'skill' && (m.mode === 'group_choice' || m.group_keys?.length || m.group_key));
          if (groupChoiceMod) {
            next.modifier_options = {
              enabled: true,
              mode: 'group_pool',
              group_keys: groupChoiceMod.group_keys || (groupChoiceMod.group_key ? [groupChoiceMod.group_key] : ['mental_vocations']),
              group_label: groupChoiceMod.group_label || groupChoiceMod.target || 'Skill Group Choice',
              max_skills: groupChoiceMod.max_choices || 2,
              value: groupChoiceMod.value || 2,
              options: []
            };
          } else {
            const choicePoolMod = mods.find(m => m.type === 'skill' && m.mode === 'choice_pool' && Array.isArray(m.options) && m.options.length > 0);
            if (choicePoolMod) {
              next.modifier_options = {
                enabled: true,
                mode: choicePoolMod.options[0]?.skills?.length > 1 ? 'pair' : 'single',
                value: choicePoolMod.value || 2,
                options: choicePoolMod.options
              };
            }
          }
        } else if (name === 'social_stigma' || name === 'stigma') {
          next.social_stigma = value;
          next.stigma = value;
        } else if (name === 'movement') {
          const list = Array.isArray(value) ? value.filter(Boolean) : (value ? [value] : []);
          next.movement = list;
          next.movement_modes = list;
        } else if (name === 'movement_modes') {
          const list = Array.isArray(value) ? value.filter(Boolean) : (value ? [value] : []);
          next.movement_modes = list;
          next.movement = list;
        } else if (name === 'traits' || name === 'trait') {
          const list = Array.isArray(value) ? value : [];
          next.traits = list;
          next.trait = list;
        }
      }

      return next;
    });
  }, [isSpeciesStudio]);

  const handleResetForm = () => {
    AudioService.playTerminalBeep(900, 0.03);
    setFormData(adaptItemToCodexFormData(null, matrix));
    setErrorMessage('');
  };

  // Ctrl+S / Cmd+S shortcut to save active Codex blueprint
  useEffect(() => {
    if (!isEditMode) return;
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key?.toLowerCase() === 's' || e.code === 'KeyS')) {
        e.preventDefault();
        if (!isSaving) {
          handleSave(e);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  // Save Handshake
  const handleSave = async (e) => {
    if (e) e.preventDefault();
    const resolvedTitle = (formData.name || formData.title || '').trim();
    if (!resolvedTitle) {
      setErrorMessage('A valid designation or name is required.');
      AudioService.playErrorSound();
      return;
    }

    setIsSaving(true);
    setErrorMessage('');

    try {
      // Compute final derived stats via computeOnSave
      let derivedComputed = {};
      if (typeof matrix.computeOnSave === 'function') {
        derivedComputed = matrix.computeOnSave(formData, {
          econ: econEngine,
          tech: techEngine,
          udu: uduEngine,
          items: itemEngines,
          complex: complexEngines,
          entities: entityEngines,
          planetary: planetaryEngine
        });
      }

      const mergedComputed = {
        ...computedValues,
        ...derivedComputed
      };

      const isDistinctDBMCollection = Boolean(
        resolvedKey && (
          ['special_abilities', 'world', 'universe', 'setting', 'philosophy', 'scene', 'companions', 'disciplines'].includes(resolvedKey) ||
          isDevelopmentField(resolvedKey) ||
          Boolean(resolveCategoryConfigEntry(resolvedKey))
        )
      );
      const targetCol = selectedCollection || (isDistinctDBMCollection ? resolvedKey : (matrix.targetCollection || resolvedKey));

      // Create normalized payload preserving user-edited category & collection
      const adaptedPayload = adaptCodexToOmnicortexItem(
        { ...formData, name: resolvedTitle, collection: targetCol },
        mergedComputed,
        matrix,
        targetCol
      );
      const docId = formData.id || activeItem?.id || adaptedPayload.id || `entry_${Date.now()}`;
      adaptedPayload.id = docId;
      adaptedPayload.collection = targetCol;
      adaptedPayload.userModified = true;

      const validation = validateDbmEntry(targetCol, adaptedPayload);
      if (!validation.valid) {
        setErrorMessage(validation.errors.join(' '));
        AudioService.playErrorSound();
        return;
      }

      const isMovingCollection = Boolean(
        isExistingRecord &&
        initialCollection &&
        targetCol &&
        targetCol !== initialCollection &&
        moveEntry
      );

      // Commit to Omnicortex collection (or move across collections via scoped tombstones)
      let success = true;
      if (isMovingCollection) {
        success = await moveEntry(adaptedPayload, initialCollection, targetCol);
      } else if (saveEntry) {
        success = await saveEntry(adaptedPayload, targetCol);
      } else {
        try {
          await setDoc(doc(db, targetCol, docId), sanitizeFirestoreData(adaptedPayload), { merge: true });
        } catch (err) {
          console.warn('[AssetStudio] Direct setDoc failed:', err);
          success = false;
        }
      }

      if (success === false || (success && typeof success === 'object' && success.ok === false)) {
        setErrorMessage('Failed to commit entry to Omnicortex.');
        AudioService.playErrorSound();
        return;
      }

      AudioService.playTerminalBeep(1400, 0.05);
      setSaveSuccess(true);
      setFormData(prev => ({ ...prev, ...adaptedPayload }));
      if (!saveEntry && !moveEntry) {
        showToast({ type: 'success', title: 'Saved', text: `Committed "${adaptedPayload.name}" to Omnicortex.` });
      }

      // Invoke parent handlers cleanly
      if (onSaveComplete) {
        onSaveComplete(adaptedPayload);
      } else if (onSave) {
        onSave(true, adaptedPayload);
      }

      if (isMovingCollection && onCategoryMoved) {
        onCategoryMoved(targetCol, adaptedPayload);
        return;
      }

      setTimeout(() => {
        if (onClose) onClose();
      }, 500);
    } catch (err) {
      setErrorMessage(`Commit error: ${err.message}`);
      AudioService.playErrorSound();
    } finally {
      setIsSaving(false);
    }
  };

  // Delete Handshake
  const handleDelete = async () => {
    const itemName = formData.name || activeItem.name || 'this entry';
    const confirmed = await confirmTypedDeletion(
      confirm,
      itemName,
      `${matrix.name} record`
    );

    if (confirmed) {
      AudioService.playTerminalBeep(700, 0.04);
      const deleteDomainKey = initialCollection || resolvedKey;
      const isDistinctDBMCollection = Boolean(
        deleteDomainKey && (
          ['special_abilities', 'world', 'universe', 'setting', 'philosophy', 'scene', 'companions', 'disciplines'].includes(deleteDomainKey) ||
          isDevelopmentField(deleteDomainKey) ||
          Boolean(resolveCategoryConfigEntry(deleteDomainKey))
        )
      );
      const targetCol = initialCollection || (isDistinctDBMCollection ? resolvedKey : (matrix.targetCollection || resolvedKey));
      const targetId = formData.id || activeItem.id;

      if (deleteEntry && targetId) {
        await deleteEntry(targetId, targetCol);
      } else if (targetId) {
        try {
          await deleteDoc(doc(db, targetCol, targetId));
        } catch (err) {
          console.warn('Failed to delete Firestore document:', err);
        }
      }

      if (onDelete) onDelete(activeItem || formData);
      if (onClose) onClose();
    }
  };

  const handleOpenPicker = useCallback((field) => {
    setActiveSelectorField(
      typeof field === 'string' ? { source: field, target: field, label: field } : field
    );
  }, []);

  const handleApplyBatchUpdates = useCallback((updates = []) => {
    if (!Array.isArray(updates) || updates.length === 0) return;
    updates.forEach((u) => {
      if (u && u.field) {
        const nextVal = u.proposedValue !== undefined
          ? u.proposedValue
          : (u.suggestedValue !== undefined ? u.suggestedValue : u.value);
        handleFieldChange(u.field, nextVal);
      }
    });
    AudioService.playTerminalBeep(1350, 0.04);
    showToast({
      type: 'success',
      title: 'Step Updates Applied',
      text: `Applied ${updates.length} calibrated field update${updates.length === 1 ? '' : 's'} to ${formData.name || matrix.name}.`
    });
  }, [handleFieldChange, formData.name, matrix.name]);

  const handleApplySeed = useCallback((seedPayload = {}, meta = {}) => {
    if (!seedPayload || typeof seedPayload !== 'object') return;
    const adapted = adaptItemToCodexFormData(seedPayload, matrix);
    setFormData((prev) => ({
      ...prev,
      ...adapted,
      ...seedPayload,
      id: prev.id || adapted.id,
      name: prev.name?.trim() ? prev.name : (seedPayload.name || adapted.name || prev.name || '')
    }));
    AudioService.playTerminalBeep(1320, 0.04);
    showToast({
      type: 'success',
      title: 'Blueprint Seeded',
      text: meta?.sourceName
        ? `Seeded blueprint parameters from "${meta.sourceName}".`
        : 'Seeded canonical archetype template.'
    });
  }, [matrix]);

  const Icon = matrix.icon;
  const showSocketsAndUDU = Boolean(matrix.hasSocketsAndUDU);
  const showDamageOrEffect = Boolean(matrix.hasDamageOrEffect);
  const showModifications = Boolean(matrix.hasModifications);
  const customConfiguratorName = useMemo(
    () => resolveCustomConfiguratorName(normalizedDomainKey, matrix),
    [normalizedDomainKey, matrix]
  );
  const CustomConfigurator = customConfiguratorName ? CUSTOM_COMPONENTS[customConfiguratorName] : null;
  const isSectionAwareConfigurator = Boolean(
    customConfiguratorName && SECTION_AWARE_CONFIGURATORS.has(customConfiguratorName)
  );
  const visibleMechanicsFields = useMemo(() => {
    const dedicatedSet = getDedicatedHandledFieldsForDomain(normalizedDomainKey, matrix.id);
    return relativeMechanicsFields.filter((f) => !dedicatedSet.has(f.name));
  }, [relativeMechanicsFields, normalizedDomainKey, matrix.id]);

  // Contextual labels & icons for Tab 2 depending on dataset
  const mechanicsTabConfig = useMemo(() => {
    const mId = matrix.id;
    if (mId === 'origins') {
      return {
        label: 'Society Skills & Traits',
        sublabel: '20 SP & Trait Pool',
        icon: Sparkles,
        color: '#10b981',
        activeBg: 'bg-emerald-950/80',
        activeBorder: 'border-emerald-500/60'
      };
    }
    if (mId === 'occupations') {
      return {
        label: 'Skills & Features',
        sublabel: '20 SP & Trait Pool',
        icon: Sparkles,
        color: '#f59e0b',
        activeBg: 'bg-amber-950/80',
        activeBorder: 'border-amber-500/60'
      };
    }
    if (mId === 'skills') {
      return {
        label: 'Skill Mechanics',
        sublabel: 'DCs & Specializations',
        icon: Zap,
        color: '#3b82f6',
        activeBg: 'bg-blue-950/80',
        activeBorder: 'border-blue-500/60'
      };
    }
    if (mId === 'archetypes') {
      return {
        label: 'Chassis & Attributes',
        sublabel: '80 CP Formula & Skills',
        icon: Award,
        color: '#8b5cf6',
        activeBg: 'bg-purple-950/80',
        activeBorder: 'border-purple-500/60'
      };
    }
    if (mId === 'factions') {
      return {
        label: 'Doctrine & Assets',
        sublabel: 'Perks, Military & Economy',
        icon: Flag,
        color: '#10b981',
        activeBg: 'bg-emerald-950/80',
        activeBorder: 'border-emerald-500/60'
      };
    }
    if (mId === 'species') {
      return {
        label: 'Genetics & Traits',
        sublabel: '20 CP Budget & Abilities',
        icon: Dna,
        color: '#38bdf8',
        activeBg: 'bg-sky-950/80',
        activeBorder: 'border-sky-500/60'
      };
    }
    if (mId === 'invocation') {
      return {
        label: 'Manifestation',
        sublabel: 'Surge, Backlash & DC',
        icon: Sparkles,
        color: '#a855f7',
        activeBg: 'bg-purple-950/80',
        activeBorder: 'border-purple-500/60'
      };
    }
    if (mId === 'weaponry') {
      return {
        label: 'Weapon Mechanics',
        sublabel: 'Sockets, Mods & Crits',
        icon: Crosshair,
        color: '#ef4444',
        activeBg: 'bg-red-950/80',
        activeBorder: 'border-red-500/60'
      };
    }
    if (mId === 'armor') {
      return {
        label: 'Defense & Plating',
        sublabel: 'Coverage, Sockets & Mods',
        icon: Shield,
        color: '#3b82f6',
        activeBg: 'bg-blue-950/80',
        activeBorder: 'border-blue-500/60'
      };
    }
    if (showSocketsAndUDU) {
      return {
        label: 'Hardware & Sockets',
        sublabel: 'UDU & Configurations',
        icon: Cpu,
        color: '#f59e0b',
        activeBg: 'bg-amber-950/80',
        activeBorder: 'border-amber-500/60'
      };
    }
    return {
      label: 'Game Mechanics',
      sublabel: 'Rules & Systems',
      icon: Zap,
      color: '#f59e0b',
      activeBg: 'bg-amber-950/80',
      activeBorder: 'border-amber-500/60'
    };
  }, [matrix.id, showSocketsAndUDU]);

  const navRailItems = useMemo(() => {
    const isOrigin = matrix.id === 'origins';
    const isOccu = matrix.id === 'occupations';
    const isArch = matrix.id === 'archetypes';
    const isSkill = matrix.id === 'skills';

    const getSpecsLabel = () => {
      if (isOrigin) return 'Origin Overview';
      if (isOccu) return 'Career Overview';
      if (isArch) return 'Archetype Overview';
      if (isSkill) return 'Skill Overview';
      return 'General Specs';
    };

    const getSpecsShort = () => {
      if (isOrigin || isOccu || isArch || isSkill) return 'OVERVIEW';
      return 'SPECS';
    };

    const getSpecsSublabel = () => {
      if (isOrigin) return 'Homeworld & 1.05 Rules';
      if (isOccu) return 'Profession & 1.06 Rules';
      if (isArch) return '80 CP Chassis & 1.02 Rules';
      if (isSkill) return 'Domain & 1.07 Rules';
      return 'Registry Dossier';
    };

    const getSpecsIcon = () => {
      if (isOrigin) return Globe;
      if (isOccu) return Briefcase;
      if (isArch) return Compass;
      if (isSkill) return BookOpen;
      return FileText;
    };

    const getSpecsColor = () => {
      if (isOrigin) return '#10b981';
      if (isOccu) return '#f59e0b';
      if (isArch) return '#8b5cf6';
      if (isSkill) return '#3b82f6';
      return '#06b6d4';
    };

    const getSpecsBg = () => {
      if (isOrigin) return 'bg-emerald-950/80';
      if (isOccu) return 'bg-amber-950/80';
      if (isArch) return 'bg-purple-950/80';
      if (isSkill) return 'bg-blue-950/80';
      return 'bg-cyan-950/80';
    };

    const getSpecsBorder = () => {
      if (isOrigin) return 'border-emerald-500/60';
      if (isOccu) return 'border-amber-500/60';
      if (isArch) return 'border-purple-500/60';
      if (isSkill) return 'border-blue-500/60';
      return 'border-cyan-500/60';
    };

    const items = [
      {
        id: 'specs',
        label: getSpecsLabel(),
        shortLabel: getSpecsShort(),
        sublabel: getSpecsSublabel(),
        icon: getSpecsIcon(),
        color: getSpecsColor(),
        activeBg: getSpecsBg(),
        activeBorder: getSpecsBorder()
      },
      {
        id: 'mechanics',
        label: mechanicsTabConfig.label,
        shortLabel: isOrigin ? 'SKILLS & TRAITS' : isOccu ? 'SKILLS & FEATURES' : isArch ? 'CHASSIS' : isSkill ? 'RULES & DCS' : (isSpeciesStudio ? 'GENETICS' : 'MECHANICS'),
        sublabel: mechanicsTabConfig.sublabel,
        icon: mechanicsTabConfig.icon,
        color: mechanicsTabConfig.color,
        activeBg: mechanicsTabConfig.activeBg,
        activeBorder: mechanicsTabConfig.activeBorder,
        subItems: isSpeciesStudio ? GENETICS_NAV_ITEMS : null
      }
    ];

    // Economatrix Valuation (TSC, Tools, Crafting & Liquidity) is strictly restricted to Property Assets (augmentations, architecture, armor, gear, mecha, weapons)
    if (isProperty) {
      items.push({
        id: 'economatrix',
        label: 'Economatrix Valuation',
        shortLabel: 'ECONOMATRIX',
        sublabel: 'TSC, Tools & Liquidity',
        icon: Coins,
        color: '#f59e0b',
        activeBg: 'bg-amber-950/80',
        activeBorder: 'border-amber-500/60'
      });
    }

    // Technology Codex workflow: Property Assets or Planetary/Faction Civilization Profiler
    if (isProperty || ['planetary-design', 'factions'].includes(matrix.id)) {
      items.push({
        id: 'technology',
        label: (matrix.id === 'planetary-design' || matrix.id === 'factions') ? 'Civilization Profiler' : 'Technology & Power',
        shortLabel: 'TECHNOLOGY',
        sublabel: (matrix.id === 'planetary-design' || matrix.id === 'factions') ? '16 Domains & Archetypes' : 'TL, Penalties & Schematics',
        icon: Cpu,
        color: '#38bdf8',
        activeBg: 'bg-blue-950/80',
        activeBorder: 'border-blue-500/60'
      });
    }

    // Volumetric Scaling: Property Assets or Invocations
    if (isProperty || ['invocation', 'meta-tech'].includes(matrix.id)) {
      items.push({
        id: 'scaling',
        label: ['invocation', 'meta-tech'].includes(matrix.id) ? 'Chassis Amplification' : 'Volumetric Scaling',
        shortLabel: ['invocation', 'meta-tech'].includes(matrix.id) ? 'RESONANCE' : 'SCALING',
        sublabel: ['invocation', 'meta-tech'].includes(matrix.id) ? 'Chassis Scale & Area' : '14 Tiers, Dice & Matchups',
        icon: Maximize2,
        color: '#10b981',
        activeBg: 'bg-emerald-950/80',
        activeBorder: 'border-emerald-500/60'
      });
    }

    items.push({
      id: 'narrative',
      label: (isOrigin || isOccu || isArch) ? 'Full Text & Lore' : 'Narrative & Lore',
      shortLabel: 'LORE',
      sublabel: isOrigin ? '1.05 Rules & History' : isOccu ? '1.06 Rules & Career' : isArch ? '1.02 Rules & Persona' : 'History & Operations',
      icon: BookOpen,
      color: (isOrigin ? '#10b981' : isOccu ? '#f59e0b' : isArch ? '#8b5cf6' : '#c084fc'),
      activeBg: (isOrigin ? 'bg-emerald-950/80' : isOccu ? 'bg-amber-950/80' : isArch ? 'bg-purple-950/80' : 'bg-purple-950/80'),
      activeBorder: (isOrigin ? 'border-emerald-500/60' : isOccu ? 'border-amber-500/60' : isArch ? 'border-purple-500/60' : 'border-purple-500/60')
    });

    if (isVisualizableCategory(resolvedKey || matrix.id, formData)) {
      items.push({
        id: 'visuals',
        label: 'Visuals & 3D Concept',
        shortLabel: 'VISUALS',
        sublabel: 'Prompt, Turnaround & 3D',
        icon: Eye,
        color: '#10b981',
        activeBg: 'bg-emerald-950/80',
        activeBorder: 'border-emerald-500/60'
      });
    }

    const isSpeciesRel = matrix.id === 'species' || isSpeciesStudio;
    const isInvocationRel = matrix.id === 'invocation' || matrix.id === 'invocations';
    const isOriginsRel = matrix.id === 'origins';
    const isFactionsRel = matrix.id === 'factions';
    const isOccuRel = matrix.id === 'occupations';
    const isSkillRel = matrix.id === 'skills';
    const isFeatureRel = matrix.id === 'features';
    const isOtherRel = matrix.id === 'other' || matrix.id === 'other_property' || formData.category === 'other' || resolvedKey === 'other';
    const isGearRel = matrix.id === 'gear' || matrix.id === 'equipment';
    const isWeaponryRel = matrix.id === 'weaponry';
    const isArmorRel = matrix.id === 'armor' || matrix.id === 'armoring';
    const isMechaRel = matrix.id === 'mecha' || matrix.id === 'vehicles';
    const isArchitectureRel = matrix.id === 'architecture';
    const isAugmentationsRel = matrix.id === 'augmentations' || matrix.id === 'augmentation' || matrix.id === 'cybernetics';
    const isArchRel = matrix.id === 'archetypes';
    const isDisadvRel = matrix.id === 'disadvantages';
    const isThreatRel = matrix.id === 'modular-characters' || matrix.id === 'modular_characters';
    const isPlanetRel = matrix.id === 'planetary-design' || matrix.id === 'planetary_design';
    const isWorldElemRel = ['universe', 'philosophy', 'technology', 'setting', 'scene'].includes(matrix.id);

    items.push({
      id: 'relational',
      label: isSpeciesRel ? 'Species Relations' : isInvocationRel ? 'Invocation Relations' : isArchRel ? 'Archetype Relations' : isDisadvRel ? 'Disadvantage Relations' : isThreatRel ? 'Threat Profile & AI' : isPlanetRel ? 'Planetary Relations' : isWorldElemRel ? 'World Design Relations' : isOtherRel ? 'Other Property Relations' : isArchitectureRel ? 'Architecture Relations' : isMechaRel ? 'Mecha Relations' : isAugmentationsRel ? 'Augmentation Relations' : isArmorRel ? 'Armor Relations' : isWeaponryRel ? 'Weapon Relations' : isGearRel ? 'Gear Relations' : isFeatureRel ? 'Feature Relations' : isSkillRel ? 'Skill Relations' : isOccuRel ? 'Career Relations' : isOriginsRel ? 'Origin Relations' : isFactionsRel ? 'Faction Relations' : 'Relational Links',
      shortLabel: 'RELATIONS',
      sublabel: isSpeciesRel ? 'Demographics & Directives' : isInvocationRel ? 'Synergies & Directives' : isArchRel ? 'Synergies & Directives' : isDisadvRel ? 'Debuffs & Railguards' : isThreatRel ? 'Combat AI & Directives' : isPlanetRel ? 'UWP & Directives' : isWorldElemRel ? 'Cosmology & Directives' : (isOtherRel || isArchitectureRel || isMechaRel || isAugmentationsRel || isArmorRel || isWeaponryRel || isGearRel || isSkillRel || isFeatureRel) ? 'TL, ML & Guidance' : (isOccuRel || isOriginsRel || isFactionsRel) ? 'Synergies & Guidance' : 'Entity Connections',
      icon: isSpeciesRel ? Users : isInvocationRel ? Wand2 : isArchRel ? Compass : isDisadvRel ? ShieldAlert : isThreatRel ? Bot : isPlanetRel ? Globe : isWorldElemRel ? Sparkles : isOtherRel ? HelpCircle : isArchitectureRel ? Building2 : isMechaRel ? Bot : isAugmentationsRel ? Cpu : isArmorRel ? Shield : isWeaponryRel ? Crosshair : isGearRel ? Package : isFeatureRel ? Sparkles : isSkillRel ? BookOpen : isOccuRel ? Briefcase : isOriginsRel ? Globe : Compass,
      color: isSpeciesRel ? '#38bdf8' : isInvocationRel ? '#a855f7' : isArchRel ? '#8b5cf6' : isDisadvRel ? '#f43f5e' : isThreatRel ? '#ef4444' : isPlanetRel ? '#14b8a6' : isWorldElemRel ? '#a855f7' : isOtherRel ? '#94a3b8' : isArchitectureRel ? '#f59e0b' : isMechaRel ? '#f59e0b' : isAugmentationsRel ? '#ec4899' : isArmorRel ? '#f59e0b' : isWeaponryRel ? '#dc2626' : isGearRel ? '#64748b' : isFeatureRel ? '#a855f7' : isSkillRel ? '#3b82f6' : isOccuRel ? '#f59e0b' : isOriginsRel ? '#10b981' : '#3b82f6',
      activeBg: isSpeciesRel ? 'bg-sky-950/80' : isInvocationRel ? 'bg-purple-950/80' : isArchRel ? 'bg-purple-950/80' : isDisadvRel ? 'bg-rose-950/80' : isThreatRel ? 'bg-red-950/80' : isPlanetRel ? 'bg-teal-950/80' : isWorldElemRel ? 'bg-purple-950/80' : isOtherRel ? 'bg-slate-900/90' : isArchitectureRel ? 'bg-amber-950/80' : isMechaRel ? 'bg-amber-950/80' : isAugmentationsRel ? 'bg-pink-950/80' : isArmorRel ? 'bg-amber-950/80' : isWeaponryRel ? 'bg-red-950/80' : isGearRel ? 'bg-slate-900/90' : isFeatureRel ? 'bg-purple-950/80' : isSkillRel ? 'bg-blue-950/80' : isOccuRel ? 'bg-amber-950/80' : isOriginsRel ? 'bg-emerald-950/80' : 'bg-blue-950/80',
      activeBorder: isSpeciesRel ? 'border-sky-500/60' : isInvocationRel ? 'border-purple-500/60' : isArchRel ? 'border-purple-500/60' : isDisadvRel ? 'border-rose-500/60' : isThreatRel ? 'border-red-500/60' : isPlanetRel ? 'border-teal-500/60' : isWorldElemRel ? 'border-purple-500/60' : isOtherRel ? 'border-slate-500/60' : isArchitectureRel ? 'border-amber-500/60' : isMechaRel ? 'border-amber-500/60' : isAugmentationsRel ? 'border-pink-500/60' : isArmorRel ? 'border-amber-500/60' : isWeaponryRel ? 'border-red-500/60' : isGearRel ? 'border-slate-500/60' : isFeatureRel ? 'border-purple-500/60' : isSkillRel ? 'border-blue-500/60' : isOccuRel ? 'border-amber-500/60' : isOriginsRel ? 'border-emerald-500/60' : 'border-blue-500/60'
    });

    if (devMode) {
      items.push({
        id: 'inspector',
        label: 'Dev Inspector',
        shortLabel: 'INSPECTOR',
        sublabel: 'Raw JSON Schema',
        icon: Code,
        color: '#10b981',
        activeBg: 'bg-emerald-950/80',
        activeBorder: 'border-emerald-500/60'
      });
    }

    return items;
  }, [mechanicsTabConfig, devMode, matrix.id, isProperty]);

  const speciesSummary = useMemo(() => {
    if (!isSpeciesStudio) return null;
    try {
      return calculateSpeciesState(formData);
    } catch {
      return null;
    }
  }, [isSpeciesStudio, formData]);

  const getGeneticsSubCount = useCallback((subId) => {
    if (!speciesSummary) return null;
    if (subId === 'chassis') {
      const nonDefaultType = speciesSummary.selectedType && speciesSummary.selectedType !== 'Humanoid' ? 1 : 0;
      const nonDefaultSize = speciesSummary.selectedSize && speciesSummary.selectedSize !== 'Medium' ? 1 : 0;
      return (nonDefaultType + nonDefaultSize) || null;
    }
    if (subId === 'traits') return speciesSummary.selectedTraits?.length || null;
    if (subId === 'attributes') {
      const attrCount = Object.values(speciesSummary.attributes || {}).filter(v => v !== 0).length;
      const bundleCount = speciesSummary.skillBundles > 0 ? 1 : 0;
      const specSkills = formData.specific_skill_bonuses?.length || 0;
      return (attrCount + bundleCount + specSkills) || null;
    }
    if (subId === 'features') {
      return ((speciesSummary.cleanedInherentFeatures?.length || 0) + (speciesSummary.cleanedRecommendedFeatures?.length || 0)) || null;
    }
    if (subId === 'movement') return speciesSummary.selectedModes?.length || null;
    if (subId === 'stigma') return (speciesSummary.selectedStigma && speciesSummary.selectedStigma !== 'None') ? 1 : null;
    if (subId === 'disadvantages') return speciesSummary.selectedDisadvantages?.length || null;
    if (subId === 'modifiers') return formData.modifiers?.length || null;
    return null;
  }, [speciesSummary, formData.specific_skill_bonuses, formData.modifiers]);

  const formatSummaryChip = useCallback((item) => {
    if (!item) return '';
    if (typeof item === 'object') {
      const base = item.name || item.title || item.label || item.id || '';
      const choice = item.choiceLabel || (Array.isArray(item.choice) ? item.choice.join(', ') : item.choice);
      const cleanBase = String(base)
        .replace(/^(trait|feature|ability|species_movement|movement|disadvantage|flaw)[-_]/i, '')
        .replace(/[-_]/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase());
      return choice ? `${cleanBase} (${choice})` : cleanBase;
    }
    return String(item)
      .replace(/^(trait|feature|ability|species_movement|movement|disadvantage|flaw)[-_]/i, '')
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase());
  }, []);

  const handleCopyBracketLink = useCallback(() => {
    const entryTitle = (formData.name || formData.title || activeItem?.name || activeItem?.title || matrix.name || 'Entry').trim();
    const linkToken = `[[${entryTitle}]]`;
    navigator.clipboard?.writeText(linkToken);
    AudioService.playTerminalBeep(1300, 0.02);
    setCopiedBracketLink(true);
    showToast({
      type: 'success',
      title: 'Bracket Link Copied',
      text: `Copied ${linkToken} for direct reference in chats & dossiers.`
    });
    setTimeout(() => setCopiedBracketLink(false), 2000);
  }, [formData.name, formData.title, activeItem?.name, activeItem?.title, matrix.name]);

  const renderFieldControl = useCallback((field, variant = 'specs') => {
    const rawVal = variant === 'specs'
      ? ((field.name === 'tech_level' || field.name === 'tl')
          ? (formData.tech_level ?? formData.tl)
          : (field.name === 'meta_level' || field.name === 'ml')
            ? (formData.meta_level ?? formData.ml)
            : field.name === 'parent_species'
              ? (resolveSpeciesLineageName(
                  formData,
                  Array.isArray(dbData?.species_lineage) && dbData.species_lineage.length > 0
                    ? dbData.species_lineage
                    : SPECIES_LINEAGES
                ) || formData.parent_species)
              : formData[field.name])
      : formData[field.name];
    const val = rawVal ?? '';
    const guidanceItem = CODEX_DATASET_GUIDANCE[matrix.id]?.sections?.find(s => s.id === field.name);
    const inputBg = variant === 'specs' ? 'bg-slate-950/80' : 'bg-slate-900';

    return (
      <div key={field.name} className="space-y-1">
        <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <span>{field.label} {field.required && <span className="text-amber-400">*</span>}</span>
          <CodexTooltip
            title={field.label}
            description={field.helpText || guidanceItem?.description || `Canonical metric for ${field.label}.`}
            rule={`BASTION Chapter 6 / ${matrix.name}`}
            color={matrix.color}
          />
        </label>
        {isEditMode ? (
          field.type === 'select' ? (
            (() => {
              const scalarVal = toScalarSelectValue(val);
              const selectOptions = resolveSelectOptionsForField(field, scalarVal, dbData);
              return (
                <select
                  aria-label={field.label}
                  value={scalarVal}
                  onChange={(e) => handleFieldChange(field.name, e.target.value)}
                  className={`w-full p-2.5 ${inputBg} border border-slate-700/80 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-400 font-mono`}
                >
                  {(scalarVal === '' || !field.required) && (
                    <option value="">— Select —</option>
                  )}
                  {selectOptions.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              );
            })()
          ) : field.type === 'textarea' ? (
            <textarea
              rows={3}
              value={typeof val === 'object' ? formatFieldValue(val) : val}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}...`}
              className={`w-full p-2.5 ${inputBg} border border-slate-700/80 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-400 resize-y leading-relaxed`}
            />
          ) : field.type === 'number' ? (
            <input
              type="number"
              min={field.min}
              max={field.max}
              value={toScalarNumberValue(val)}
              onChange={(e) => handleFieldChange(field.name, e.target.value === '' ? '' : (parseFloat(e.target.value) || 0))}
              className={`w-full p-2.5 ${inputBg} border border-slate-700/80 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-400`}
            />
          ) : field.type === 'boolean' || field.type === 'checkbox' ? (
            <label className={`flex items-center gap-2 p-2.5 ${inputBg} border border-slate-700/80 rounded-xl cursor-pointer`}>
              <input
                type="checkbox"
                checked={Boolean(val)}
                onChange={(e) => handleFieldChange(field.name, e.target.checked)}
                className="w-4 h-4 rounded border-slate-700 text-amber-500 focus:ring-amber-400 bg-slate-950"
              />
              <span className="text-xs font-mono text-slate-300">{field.label} Active</span>
            </label>
          ) : (field.type === 'multiselect' || Array.isArray(val)) ? (
            <InlineArrayFieldControl
              field={field}
              values={Array.isArray(val) ? val : (val ? [val] : [])}
              inputBg={inputBg}
              onChange={(nextArr) => handleFieldChange(field.name, nextArr)}
              onOpenPicker={handleOpenPicker}
              formatValue={formatFieldValue}
            />
          ) : (
            <input
              type="text"
              value={typeof val === 'object' ? formatFieldValue(val) : val}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}...`}
              className={`w-full p-2.5 ${inputBg} border border-slate-700/80 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-400`}
            />
          )
        ) : (
          <div className="p-2.5 bg-slate-950/40 border border-slate-800 rounded-xl text-xs font-mono text-slate-300">
            {Array.isArray(val) ? (
              val.length > 0 ? (
                <div className="flex flex-wrap gap-1">
                  {val.map((item, idx) => (
                    <span key={idx} className={`px-1.5 py-0.5 bg-slate-800 ${variant === 'specs' ? 'text-cyan-300' : 'text-amber-300'} rounded text-[10px] font-mono`}>
                      {formatFieldValue(item)}
                    </span>
                  ))}
                </div>
              ) : '—'
            ) : typeof val === 'object' ? (
              formatFieldValue(val)
            ) : (
              String(val || '—')
            )}
          </div>
        )}
      </div>
    );
  }, [formData, dbData, matrix.id, matrix.name, matrix.color, isEditMode, handleFieldChange, handleOpenPicker]);

  const renderCollectionSelector = useCallback(() => {
    if (!isEditMode) return null;
    const isChanged = Boolean(isExistingRecord && initialCollection && resolvedKey && resolvedKey !== initialCollection);
    const oldLabel = resolveCategoryConfigEntry(initialCollection)?.label || initialCollection;
    const newLabel = resolveCategoryConfigEntry(resolvedKey)?.label || resolvedKey;

    return (
      <div className="p-3 bg-slate-950/75 border border-slate-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="min-w-0">
          <label
            htmlFor="omnicortex-collection-select"
            className="block text-[11px] font-mono font-bold text-cyan-300 uppercase tracking-wider"
          >
            Omnicortex Category / Collection
          </label>
          <p className="text-[10px] font-mono text-slate-400">
            {isChanged
              ? `Will move from ${oldLabel} → ${newLabel} on Commit`
              : 'Assign or reassign which Omnicortex directory stores this asset.'}
          </p>
        </div>
        <select
          id="omnicortex-collection-select"
          aria-label="Omnicortex Category / Collection"
          value={resolvedKey}
          onChange={(e) => handleCollectionChange(e.target.value)}
          className={`sm:w-72 p-2 bg-slate-900 border rounded-lg text-xs font-mono text-slate-100 focus:outline-none ${
            isChanged ? 'border-amber-400 text-amber-200' : 'border-slate-700/80 focus:border-cyan-400'
          }`}
        >
          {editableCollectionGroups.map(group => (
            <optgroup key={group.label} label={group.label}>
              {group.items.map(opt => (
                <option key={opt.key} value={opt.key}>
                  {opt.label} ({opt.key})
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
    );
  }, [isEditMode, isExistingRecord, initialCollection, resolvedKey, editableCollectionGroups, handleCollectionChange]);

  const renderRelationalGuidance = useCallback(() => {
    const sharedProps = {
      formData,
      handleFieldChange,
      isEditMode,
      onOpenPicker: handleOpenPicker,
      dbData
    };
    if (matrix.id === 'species' || isSpeciesStudio) return <SpeciesArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'invocation' || matrix.id === 'invocations') return <InvocationArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'features') return <FeatureArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'skills') return <SkillArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'factions') return <FactionArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'origins') return <OriginArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'occupations') return <OccupationArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'gear' || matrix.id === 'equipment') return <GearArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'weaponry') return <WeaponArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'armor' || matrix.id === 'armoring') return <ArmorArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'augmentations' || matrix.id === 'augmentation' || matrix.id === 'cybernetics') return <AugmentationArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'mecha' || matrix.id === 'vehicles') return <MechaArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'architecture') return <ArchitectureArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'other' || matrix.id === 'other_property' || formData.category === 'other' || resolvedKey === 'other') return <OtherArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'archetypes' || matrix.id === 'archetype') return <ArchetypeArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'disadvantages' || matrix.id === 'disadvantage') return <DisadvantageArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'modular-characters' || matrix.id === 'modular_characters' || matrix.id === 'threats' || matrix.id === 'threat' || matrix.id === 'bestiary') return <ThreatArchitectGuidance {...sharedProps} />;
    if (matrix.id === 'planetary-design' || matrix.id === 'planetary_design' || matrix.id === 'world' || matrix.id === 'planets') return <PlanetaryArchitectGuidance {...sharedProps} />;
    if (['universe', 'philosophy', 'technology', 'setting', 'scene', 'world_design'].includes(matrix.id) || ['universe', 'philosophy', 'technology', 'setting', 'scene'].includes(formData.category) || WORLD_ELEMENT_KEYS.has(normalizedDomainKey)) {
      return <WorldElementArchitectGuidance {...sharedProps} matrix={matrix} />;
    }

    return (
      <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl">
        <h4 className="text-xs font-mono font-bold uppercase text-cyan-400 mb-2 flex items-center gap-1.5">
          <Compass size={14} />
          <span>Omnicortex Relational Entity Linking</span>
        </h4>
        <p className="text-xs text-slate-400 leading-relaxed mb-4">
          Link this {matrix.name} record to parent species lineages, homeworlds, factions, tactical requirements, or associated skills.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {['species', 'factions', 'skills', 'occupations', 'origins'].map(colKey => {
            const linked = formData[colKey] || formData[`${colKey}_id`] || [];
            const count = Array.isArray(linked) ? linked.length : (linked ? 1 : 0);

            return (
              <div key={colKey} className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono font-bold text-slate-200 uppercase">{colKey}</div>
                  <div className="text-[10px] font-mono text-slate-500">{count} attached</div>
                </div>
                {isEditMode && (
                  <button
                    type="button"
                    onClick={() => handleOpenPicker(colKey)}
                    className="px-2.5 py-1 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 rounded text-xs font-mono font-bold uppercase transition-colors cursor-pointer"
                  >
                    Browse
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }, [formData, handleFieldChange, isEditMode, handleOpenPicker, dbData, matrix, isSpeciesStudio, resolvedKey, normalizedDomainKey]);

  const handleSelectGuidedStep = useCallback((idx) => {
    const steps = playbook?.steps || [];
    const bounded = Math.max(0, Math.min(steps.length - 1, idx));
    AudioService.playTerminalBeep(1100, 0.02);
    setActiveStepIndex(bounded);
    const nextStepObj = steps[bounded];
    setActiveSubStepId(nextStepObj?.subSteps?.[0]?.id || null);
    if (isSpeciesStudio && nextStepObj?.geneticsTab) {
      setActiveGeneticsTab(nextStepObj.geneticsTab);
    }
  }, [playbook, isSpeciesStudio]);

  const handleSelectGuidedSubStep = useCallback((subOrId) => {
    const subId = typeof subOrId === 'object' ? subOrId?.id : subOrId;
    AudioService.playTerminalBeep(1120, 0.02);
    setActiveSubStepId(subId || null);
    if (isSpeciesStudio && typeof subOrId === 'object' && subOrId?.geneticsTab) {
      setActiveGeneticsTab(subOrId.geneticsTab);
    }
  }, [isSpeciesStudio]);

  const activeGuidedStep = playbook?.steps?.[activeStepIndex] || playbook?.steps?.[0] || null;
  const canDeleteRecord = Boolean(isExistingRecord && (activeItem?.id || formData?.id));

  const workbenchNarrativeCopy = useMemo(() => {
    const dk = String(normalizedDomainKey || matrix?.id || '').toLowerCase();
    if (isSpeciesStudio || dk.startsWith('species')) {
      return {
        overviewLabel: 'Biological Overview & Visual Morphology',
        overviewPlaceholder: 'Describe anatomy, physiology, lifespan, sensory organs, and visual appearance...',
        mechanicLabel: 'Biological Mechanics & Environmental Adaptations',
        mechanicPlaceholder: 'Inherent biological rules, sensory modifiers, environmental tolerances, or metabolic traits...',
        lorePlaceholder: 'Evolutionary origin, homeworld ecology, cultural structure, and diaspora history...'
      };
    }
    if (['factions', 'origins', 'occupations', 'archetypes', 'societies'].includes(dk) || SOCIETY_SPHERE_KEYS.has(dk)) {
      return {
        overviewLabel: `${matrix?.name || 'Pillar'} Overview & Identity Profile`,
        overviewPlaceholder: 'Define core mandate, cultural identity, institutional structure, or iconic persona silhouette...',
        mechanicLabel: 'Canonical Rules Summary & Pillar Mechanics',
        mechanicPlaceholder: '2d10 resolution benefits, skill/trait interactions, authority jurisdiction, or pillar rules...',
        lorePlaceholder: 'Historical founding, ideological tenets, political rivalries, and in-universe cultural standing...'
      };
    }
    if (['planetary_design', 'planetary-design', 'world', 'universe', 'setting', 'philosophy', 'scene'].includes(dk) || WORLD_ELEMENT_KEYS.has(dk)) {
      return {
        overviewLabel: `${matrix?.name || 'World'} Overview & Atmospheric Profile`,
        overviewPlaceholder: 'Describe astrography, environment, core tenets, or dramatic scene atmosphere...',
        mechanicLabel: 'Environmental Hazards, Laws & Encounter Mechanics',
        mechanicPlaceholder: 'Gravity/atmosphere modifiers, regional rules, environmental CR checks, or encounter triggers...',
        lorePlaceholder: 'Chronicle history, major settlements, faction flashpoints, and in-universe significance...'
      };
    }
    if (!isProperty) {
      return {
        overviewLabel: `${matrix?.name || 'Codex'} Summary & Conceptual Overview`,
        overviewPlaceholder: 'Define high-concept role, narrative expression, and in-game application...',
        mechanicLabel: '2d10 Resolution Mechanics & System Rules',
        mechanicPlaceholder: 'Exact 2d10 Dual Resolution check, CR benchmarks, action economy, modifiers, or duration...',
        lorePlaceholder: 'In-universe practitioners, training traditions, metaphysical origins, and tactical doctrine...'
      };
    }
    return {
      overviewLabel: 'Technical Overview & Visual Profile',
      overviewPlaceholder: 'Enter comprehensive design specifications, tactical role, and visual aesthetics...',
      mechanicLabel: 'Tactical Mechanics & Environmental Operations',
      mechanicPlaceholder: 'Environmental tolerances, operating conditions, fail-safe procedures...',
      lorePlaceholder: 'Corporate provenance, manufacturing history, cultural significance...'
    };
  }, [normalizedDomainKey, matrix?.id, matrix?.name, isSpeciesStudio, isProperty]);

  if (isModal && !isOpen) return null;

  const content = (
    <div className={`bg-[#070a13] flex flex-col overflow-hidden text-slate-100 w-full h-full min-w-0 min-h-0 ${
      isModal 
        ? 'w-full h-full rounded-none border-0 max-w-none max-h-none' 
        : 'border border-slate-800/90 rounded-2xl shadow-2xl w-full h-full'
    }`}>
      
      {/* ── Studio Top Header Bar ── */}
      <header className="bg-slate-950/90 px-4 sm:px-6 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shrink-0"
            style={{ background: `${matrix.color}20`, border: `1px solid ${matrix.color}60`, color: matrix.color }}
          >
            <Icon size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span 
                className="text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase tracking-wider"
                style={{ background: `${matrix.color}25`, color: matrix.color }}
              >
                {matrix.badge}
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-[11px] font-mono text-cyan-400 font-bold uppercase">
                {matrix.name} STUDIO
              </span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="text-[10px] font-mono text-slate-400 uppercase hidden sm:inline">
                COLLECTION: {resolvedKey || matrix.targetCollection}
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-bold font-mono text-white mt-0.5 truncate max-w-md">
              {formData.name ? `Studio: ${formData.name}` : `${matrix.name} STUDIO`}
            </h2>
          </div>
        </div>

        {/* Header Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Guided Walkthrough <-> Expert Workbench Mode Switcher */}
          <div className="flex items-center bg-slate-900/95 border border-slate-700/90 rounded-xl p-0.5 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1150, 0.02);
                setStudioMode('guided');
              }}
              className={`px-2.5 py-1 rounded-lg font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                studioMode === 'guided'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/60 shadow-[0_0_10px_rgba(6,182,212,0.22)]'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
              title="Progressive step-by-step Guided Walkthrough with Omnicortex RAG citations & peer benchmarks"
            >
              <Compass size={12} className={studioMode === 'guided' ? 'text-cyan-400' : 'text-slate-400'} />
              <span>Guided</span>
            </button>
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1150, 0.02);
                setStudioMode('workbench');
              }}
              className={`px-2.5 py-1 rounded-lg font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                studioMode === 'workbench'
                  ? 'bg-amber-950/90 text-amber-300 border border-amber-500/60 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
              title="All-tabs Expert Workbench for rapid direct multi-field editing"
            >
              <Wrench size={12} className={studioMode === 'workbench' ? 'text-amber-400' : 'text-slate-400'} />
              <span>Workbench</span>
            </button>
          </div>
          {/* Live Rules Codex Build Cost & Value Check Pill */}
          {liveBuildCheck && (
            <OmnicortexTooltip
              delay={180}
              position="bottom"
              color={liveBuildCheck.status === 'valid' && !liveBuildCheck.hasUnaccountedItems ? '#10b981' : '#f59e0b'}
              content={<SpeciesBuildCostTooltipCard buildCheck={liveBuildCheck} />}
            >
              <div
                className={`px-2.5 py-1 rounded-xl border text-[11px] font-mono font-bold flex items-center gap-2 shadow-sm cursor-help ${
                  liveBuildCheck.status === 'valid' && !liveBuildCheck.hasUnaccountedItems
                    ? 'bg-emerald-950/75 border-emerald-500/50 text-emerald-300'
                    : liveBuildCheck.status === 'info' && !liveBuildCheck.hasUnaccountedItems
                      ? 'bg-cyan-950/75 border-cyan-500/50 text-cyan-300'
                      : liveBuildCheck.status === 'error'
                        ? 'bg-red-950/75 border-red-500/50 text-red-300'
                        : 'bg-amber-950/75 border-amber-500/50 text-amber-300'
                }`}
                title=""
              >
                <span className="text-amber-300 font-extrabold">{liveBuildCheck.primaryCostLabel}</span>
                <span className="text-slate-600">•</span>
                <span className="text-[10px] uppercase tracking-wider">{liveBuildCheck.statusLabel}</span>
              </div>
            </OmnicortexTooltip>
          )}

          {/* Copy [[Link]] Reference for Chats */}
          <button
            type="button"
            onClick={handleCopyBracketLink}
            className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              copiedBracketLink
                ? 'bg-emerald-950/90 border-emerald-500/60 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.25)]'
                : 'bg-slate-900 hover:bg-slate-800 border-cyan-500/40 text-cyan-300'
            }`}
            title={`Copy [[${formData.name || formData.title || activeItem?.name || matrix.name}]] bracket link for direct reference in chats`}
          >
            {copiedBracketLink ? (
              <CheckCircle size={13} className="text-emerald-400" />
            ) : (
              <Copy size={13} className="text-cyan-400" />
            )}
            <span>{copiedBracketLink ? 'Copied [[Link]]' : '[[Link]]'}</span>
          </button>

          {/* Canonical Mechanics Modal Trigger */}
          {guidance && (
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(900, 0.02);
                setIsMechanicsModalOpen(true);
              }}
              className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                isMechanicsModalOpen
                  ? 'bg-cyan-950 border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.3)]'
                  : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-cyan-500/50 hover:text-cyan-200'
              }`}
              title="Open canonical rulebook mechanics modal"
            >
              <BookOpen size={13} className="text-cyan-400" />
              <span className="hidden sm:inline">Mechanics</span>
            </button>
          )}

          {/* BASTION AI Modal Trigger (Synthesizer & Ingestion) */}
          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(1200, 0.03);
              setIsAiModalOpen(true);
            }}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-950 to-blue-950 hover:from-cyan-900 hover:to-blue-900 border border-cyan-500/50 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            title="BASTION Synthesizer & Ingestion Studio"
          >
            <Bot size={13} className="text-cyan-400" />
            <span className="hidden sm:inline">BASTION AI</span>
          </button>

          {/* Studio Close Button */}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer ml-1"
              title="Close Studio (Return to Directory)"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </header>



      {/* ── Studio Body with Left Navigation Rail + Guided/Workbench Viewport ── */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-0">

        {studioMode === 'guided' ? (
          <GuidedStepRail
            playbook={playbook}
            matrix={matrix}
            activeStepIndex={activeStepIndex}
            activeSubStepId={activeSubStepId}
            onSelectStep={handleSelectGuidedStep}
            onSelectSubStep={handleSelectGuidedSubStep}
            formData={formData}
            liveBuildCheck={liveBuildCheck}
            speciesSummary={speciesSummary}
            isSpeciesStudio={isSpeciesStudio}
            isProperty={isProperty}
          />
        ) : (
        /* ── Standardized Left Navigation Sidebar with Expanding Subcategory Branch ── */
        <nav 
          aria-label="Studio Sub-Sections"
          className="w-full md:w-44 shrink-0 bg-[#070a12]/95 backdrop-blur-md border-b md:border-b-0 md:border-r border-slate-800/90 flex flex-col justify-between py-2 md:py-2.5 px-2 select-none z-20 font-sans shadow-lg"
        >
          {/* Top Section: Matrix Brand Crest + Category & Expanding Subcategory Branch */}
          <div className="flex flex-row md:flex-col flex-wrap md:flex-nowrap gap-1.5 w-full overflow-y-auto no-scrollbar min-h-0 items-center md:items-stretch">
            {/* Top Matrix Crest / Icon */}
            <div className="hidden md:flex items-center gap-2.5 px-1.5 py-1 mb-1 border-b border-slate-800/80 pb-2">
              <div 
                className="w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 shadow-lg"
                style={{
                  background: `${matrix.color || '#10b981'}18`,
                  borderColor: `${matrix.color || '#10b981'}50`,
                  color: matrix.color || '#10b981'
                }}
                title={`${matrix.name} • ${matrix.badge}`}
              >
                <Icon size={16} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-200 truncate">
                  {matrix.name}
                </div>
                <div className="font-mono text-[8.5px] text-slate-500 uppercase truncate">
                  {matrix.badge}
                </div>
              </div>
            </div>

            {/* Nav Rail Category Buttons + Expanding Subcategory Branches */}
            {navRailItems.map(item => {
              const ItemIcon = item.icon;
              const isActive = activeStudioTab === item.id || (item.id === 'mechanics' && activeStudioTab === 'genetics');
              const hasSubItems = Array.isArray(item.subItems) && item.subItems.length > 0;
              const isBranchExpanded = hasSubItems && (isActive ? isGeneticsBranchOpen : false);

              return (
                <div key={item.id} className="flex flex-col gap-0.5 flex-1 md:flex-none min-w-[110px] md:w-full">
                  <button
                    type="button"
                    onClick={() => {
                      AudioService.playTerminalBeep(1100, 0.02);
                      if (hasSubItems) {
                        if (isActive) {
                          setIsGeneticsBranchOpen(prev => !prev);
                        } else {
                          setActiveStudioTab(item.id);
                          setIsGeneticsBranchOpen(true);
                        }
                      } else {
                        setActiveStudioTab(item.id);
                      }
                    }}
                    onMouseEnter={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      if (railHoverTimerRef.current) clearTimeout(railHoverTimerRef.current);
                      railHoverTimerRef.current = setTimeout(() => {
                        setHoveredRailItem({ item, rect });
                      }, 1000);
                    }}
                    onMouseLeave={() => {
                      if (railHoverTimerRef.current) clearTimeout(railHoverTimerRef.current);
                      setHoveredRailItem(null);
                    }}
                    title={`${item.label} • ${item.sublabel}`}
                    className={`group relative w-full px-2 py-1.5 rounded-xl flex items-center justify-between gap-2 transition-all cursor-pointer select-none border ${
                      isActive 
                        ? `${item.activeBg || 'bg-slate-800/80'} ${item.activeBorder || 'border-cyan-500/60'} shadow-[0_0_15px_rgba(6,182,212,0.2)]`
                        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/70 border-transparent hover:border-slate-800/80'
                    }`}
                  >
                    {/* Left Glowing Indicator Bar */}
                    {isActive && (
                      <span 
                        className="absolute -left-1 top-2 bottom-2 w-1 rounded-r-full shadow-[0_0_8px_rgba(6,182,212,0.8)]"
                        style={{ backgroundColor: item.color || matrix.color }}
                      />
                    )}

                    <div className="flex items-center gap-2 min-w-0">
                      <div 
                        className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border transition-all ${
                          isActive ? 'border-cyan-400/80 shadow-sm' : 'border-slate-800 group-hover:border-slate-700 bg-slate-950/60'
                        }`}
                        style={isActive ? { background: `${item.color || matrix.color}25`, borderColor: `${item.color || matrix.color}80` } : {}}
                      >
                        <ItemIcon size={13} style={{ color: isActive ? (item.color || matrix.color) : undefined }} className={isActive ? '' : 'text-slate-400 group-hover:text-slate-200'} />
                      </div>

                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider truncate leading-tight select-none ${
                          isActive ? 'font-extrabold' : 'text-slate-400 group-hover:text-slate-200 font-semibold'
                        }`}
                        style={isActive ? { color: item.color || matrix.color } : {}}
                      >
                        {item.shortLabel || item.label}
                      </span>
                    </div>

                    {hasSubItems && (
                      <ChevronDown
                        size={13}
                        className={`shrink-0 transition-transform duration-200 ${
                          isBranchExpanded ? 'rotate-180 text-purple-300' : 'text-slate-500'
                        }`}
                      />
                    )}
                  </button>

                  {/* Expanding Branch Under Category for Subcategories */}
                  {hasSubItems && isBranchExpanded && (
                    <div className="relative pl-2.5 ml-3 my-1 flex flex-col gap-1 border-l-2 border-purple-500/40 animate-fade-in">
                      {item.subItems.map((subItem) => {
                        const SubIcon = subItem.icon;
                        const isSubActive = isActive && activeGeneticsTab === subItem.id;
                        const subCount = getGeneticsSubCount(subItem.id);

                        return (
                          <button
                            key={subItem.id}
                            type="button"
                            onClick={() => {
                              AudioService.playTerminalBeep(1100, 0.02);
                              handleGeneticsTabChange(subItem.id);
                            }}
                            title={`${subItem.name} • ${subItem.desc}`}
                            className={`group/sub relative w-full px-2 py-1.5 rounded-lg text-left font-mono text-[9.5px] font-bold uppercase tracking-wider transition-all flex items-center justify-between gap-1.5 cursor-pointer border ${
                              isSubActive
                                ? 'bg-purple-950/80 text-purple-200 border-purple-400/70 shadow-[0_0_10px_rgba(168,85,247,0.25)]'
                                : 'bg-slate-900/40 text-slate-400 border-slate-800/60 hover:text-slate-100 hover:bg-slate-800/70 hover:border-slate-700'
                            }`}
                          >
                            {/* Horizontal Branch Connector Tick */}
                            <span
                              className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-2 h-0.5"
                              style={{ backgroundColor: isSubActive ? subItem.color : 'rgba(168, 85, 247, 0.35)' }}
                            />
                            <div className="flex items-center gap-1.5 min-w-0">
                              <div
                                className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                                  isSubActive ? 'border-purple-400/70' : 'border-slate-800 bg-slate-950/60 group-hover/sub:border-slate-700'
                                }`}
                                style={isSubActive ? { background: `${subItem.color}25`, borderColor: `${subItem.color}80` } : {}}
                              >
                                <SubIcon size={11} style={{ color: isSubActive ? subItem.color : undefined }} className={isSubActive ? '' : 'text-slate-400 group-hover/sub:text-slate-200'} />
                              </div>
                              <span
                                className="truncate"
                                style={isSubActive ? { color: subItem.color } : {}}
                              >
                                {subItem.shortLabel || subItem.name}
                              </span>
                            </div>

                            {subCount !== null && subCount > 0 && (
                              <span className="px-1.5 py-0.2 rounded-full bg-purple-500/25 border border-purple-500/40 text-purple-200 font-mono text-[8.5px] font-bold shrink-0">
                                {subCount}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Rail System Metadata / Package Cost Status */}
          <div className="hidden md:flex w-full flex-col gap-1.5 pt-2 border-t border-slate-800/80 mt-auto shrink-0">
            {((isSpeciesStudio && speciesSummary) || (isProperty && liveBuildCheck)) && (
              <OmnicortexTooltip
                delay={180}
                position="right"
                color={(liveBuildCheck?.hasUnaccountedItems || liveBuildCheck?.status === 'warning' || liveBuildCheck?.status === 'error') ? '#f59e0b' : '#10b981'}
                content={<SpeciesBuildCostTooltipCard buildCheck={liveBuildCheck} />}
                className="w-full"
              >
                <div className={`w-full px-2 py-1.5 rounded-lg border flex items-center justify-between text-[9.5px] font-mono cursor-help ${
                  (liveBuildCheck?.hasUnaccountedItems || liveBuildCheck?.status === 'warning' || liveBuildCheck?.status === 'error')
                    ? 'bg-amber-950/70 border-amber-500/50'
                    : isSpeciesStudio
                      ? 'bg-purple-950/60 border-purple-500/40'
                      : 'bg-emerald-950/60 border-emerald-500/40'
                }`}>
                  <span className="text-slate-300 uppercase font-bold">
                    {isSpeciesStudio ? 'Package Cost' : 'Build Cost'}
                  </span>
                  <span className={(liveBuildCheck?.hasUnaccountedItems || liveBuildCheck?.status === 'warning' || liveBuildCheck?.status === 'error') ? 'text-amber-300 font-bold' : 'text-emerald-400 font-bold'}>
                    {isSpeciesStudio ? `${speciesSummary.bpData?.totalBPUsed ?? 0} CP` : (liveBuildCheck?.primaryCostLabel || '0 Cr')}
                  </span>
                </div>
              </OmnicortexTooltip>
            )}
            <div className="flex items-center justify-between text-[8.5px] font-mono text-slate-400 uppercase tracking-wider px-0.5">
              <span className="flex items-center gap-1 truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span className="truncate">{matrix.name}</span>
              </span>
              <span className="text-slate-500 truncate ml-1">{matrix.targetCollection}</span>
            </div>
          </div>
        </nav>
        )}

        {/* ── Main Studio Stage (Left Guided Walkthrough OR Workbench + Right Live Metrics) ── */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 pb-12 sm:pb-16 flex flex-col lg:flex-row gap-6 min-h-0">
          {studioMode === 'guided' ? (
            <div className="flex-1 flex flex-col gap-5 min-w-0">
              <GuidedStageRenderer
                playbook={playbook}
                step={activeGuidedStep}
                activeStepIndex={activeStepIndex}
                onSelectStep={handleSelectGuidedStep}
                activeSubStepId={activeSubStepId}
                onSelectSubStep={handleSelectGuidedSubStep}
                domainKey={normalizedDomainKey}
                matrix={matrix}
                isSpeciesStudio={isSpeciesStudio}
                isProperty={isProperty}
                showSocketsAndUDU={showSocketsAndUDU}
                showDamageOrEffect={showDamageOrEffect}
                showModifications={showModifications}
                CustomConfigurator={CustomConfigurator}
                isSectionAwareConfigurator={isSectionAwareConfigurator}
                specsFields={specsFields}
                visibleMechanicsFields={visibleMechanicsFields}
                formData={formData}
                computedValues={computedValues}
                liveBuildCheck={liveBuildCheck}
                speciesSummary={speciesSummary}
                dbData={dbData}
                isEditMode={isEditMode}
                loreViewMode={loreViewMode}
                setLoreViewMode={setLoreViewMode}
                activeGeneticsTab={activeGeneticsTab}
                onGeneticsTabChange={handleGeneticsTabChange}
                omnicortexMarkdownComponents={omnicortexMarkdownComponents}
                handleFieldChange={handleFieldChange}
                handleApplyBatchUpdates={handleApplyBatchUpdates}
                handleApplySeed={handleApplySeed}
                onOpenPicker={handleOpenPicker}
                renderFieldControl={renderFieldControl}
                renderRelationalGuidance={renderRelationalGuidance}
                collectionSelector={renderCollectionSelector()}
              />
              <StepFooterBar
                steps={playbook?.steps || []}
                activeStepIndex={activeStepIndex}
                onPrevStep={() => handleSelectGuidedStep(activeStepIndex - 1)}
                onNextStep={() => handleSelectGuidedStep(activeStepIndex + 1)}
                onSwitchToWorkbench={() => setStudioMode('workbench')}
                onReset={handleResetForm}
                onDelete={handleDelete}
                onSave={handleSave}
                isEditMode={isEditMode}
                isAdmin={isAdmin}
                canDelete={canDeleteRecord}
                isSaving={isSaving}
                errorMessage={errorMessage}
                saveSuccess={saveSuccess}
              />
            </div>
          ) : (
          /* Left Column: Expert Workbench Studio Forms & Configurators */
          <div className="flex-1 flex flex-col gap-5 min-w-0">
            
            {/* UDU Capacity Meter (if property matrix and budgets exist) */}
            {showSocketsAndUDU && matrix.budgets && matrix.budgets.length > 0 && (
              <div className="space-y-2">
                {matrix.budgets.map(b => (
                  <UDUCapacityMeter
                    key={b.id}
                    budget={b}
                    formData={formData}
                    computedValues={computedValues}
                  />
                ))}
              </div>
            )}

            {/* ── TAB 1: GENERAL SPECS ── */}
            {activeStudioTab === 'specs' && (
              <div className="space-y-4 animate-fade-in">
                {renderCollectionSelector()}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {specsFields.map(field => renderFieldControl(field, 'specs'))}
                </div>

                {/* Primary Overview / Description */}
                <div className="space-y-1">
                  <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                    {workbenchNarrativeCopy.overviewLabel}
                  </label>
                  {isEditMode ? (
                    <textarea
                      rows={4}
                      value={formData.description || ''}
                      onChange={(e) => handleFieldChange('description', e.target.value)}
                      placeholder={workbenchNarrativeCopy.overviewPlaceholder}
                      className="w-full p-3 bg-slate-950/80 border border-slate-700/80 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-400 resize-y leading-relaxed"
                    />
                  ) : (
                    <div className="p-4 bg-slate-950/50 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed">
                      <ReactMarkdown remarkPlugins={[remarkGfm]} components={omnicortexMarkdownComponents}>
                        {formData.description || 'No description provided.'}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ── TAB 2: GAME MECHANICS & SYSTEMS ── */}
            {(activeStudioTab === 'mechanics' || (isSpeciesStudio && activeStudioTab === 'genetics')) && (
              <div className="space-y-5 animate-fade-in">
                {/* Specialized Matrix Configurator */}
                {CustomConfigurator && (
                  <div className={(isSpeciesStudio || isSectionAwareConfigurator) ? 'space-y-4' : 'p-4 bg-slate-950/70 border border-amber-500/30 rounded-2xl shadow-inner'}>
                    {!isSpeciesStudio && !isSectionAwareConfigurator && (
                      <div className="flex items-center gap-2 mb-3 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                        <Sparkles size={14} />
                        <span>Specialized {matrix.name} Studio Configurator</span>
                      </div>
                    )}
                    <CustomConfigurator
                      formData={formData}
                      onChange={handleFieldChange}
                      isEditMode={isEditMode}
                      onOpenPicker={handleOpenPicker}
                      dbData={dbData}
                      domainKey={normalizedDomainKey}
                      stepSection="all"
                      activeTab={isSpeciesStudio ? activeGeneticsTab : undefined}
                      onTabChange={isSpeciesStudio ? handleGeneticsTabChange : undefined}
                      hideNavRail={isSpeciesStudio}
                    />
                  </div>
                )}

                {/* Relative Combat & Operational Parameters */}
                {visibleMechanicsFields.length > 0 && !isSpeciesStudio && (
                  <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-2xl space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                      <Zap size={14} />
                      <span>{matrix.name} {isProperty ? 'Operational Parameters & Combat Mechanics' : 'Game Mechanics & Tactical Parameters'}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {visibleMechanicsFields.map(field => renderFieldControl(field, 'mechanics'))}
                    </div>
                  </div>
                )}

              {/* Consolidated DBM Widgets - Filtered relative to dataset */}
              <div className="space-y-4">
                {/* Sockets Allocation Widget (Property Types with Sockets & UDU only) */}
                {isProperty && showSocketsAndUDU && (
                  <SocketsAllocationWidget
                    sockets={formData.sockets || getItemSockets(formData)}
                    onChange={newSockets => handleFieldChange('sockets', newSockets)}
                    isEditMode={isEditMode}
                  />
                )}

                {/* Critical Details Widget (Damage or Effect Types only) */}
                {isProperty && showDamageOrEffect && (
                  <CriticalDetailsWidget
                    criticalDetails={formData.critical_details || getItemCriticalDetails(formData)}
                    onChange={newCrit => handleFieldChange('critical_details', newCrit)}
                    isEditMode={isEditMode}
                  />
                )}

                {/* Modifications List Widget (Hardware / Equipment with Modifications only) */}
                {isProperty && showModifications && (
                  <ModificationsWidget
                    modifications={formData.modifications || getItemModifications(formData)}
                    onChange={newMods => handleFieldChange('modifications', newMods)}
                    isEditMode={isEditMode}
                  />
                )}

                {/* Universal Modifiers Widget (Supported on non-species matrices; species manages this in SpeciesTraitSelector) */}
                {matrix.id !== 'species' && (
                  <UniversalModifiersWidget
                    modifiers={formData.modifiers || getItemModifiers(formData)}
                    onChange={newMods => handleFieldChange('modifiers', newMods)}
                    relationalData={dbData}
                    isEditMode={isEditMode}
                  />
                )}

                {/* Cost Economy Widget (Only for Property Matrices) */}
                {isProperty && (
                  <CostEconomyWidget
                    costs={formData.costs || getItemCosts(formData)}
                    onChange={newCosts => handleFieldChange('costs', newCosts)}
                    isEditMode={isEditMode}
                  />
                )}
              </div>
            </div>
          )}

          {/* ── TAB: ECONOMATRIX CODEX WORKFLOW ── */}
          {Boolean(isProperty && activeStudioTab === 'economatrix') && (
            <div className="space-y-4 animate-fade-in">
              <EconomatrixStudioWorkflow
                matrix={matrix}
                formData={formData}
                onChange={handleFieldChange}
                isEditMode={isEditMode}
                computedValues={computedValues}
              />
            </div>
          )}

          {/* ── TAB: TECHNOLOGY CODEX WORKFLOW ── */}
          {activeStudioTab === 'technology' && (
            <div className="space-y-4 animate-fade-in">
              {['planetary-design', 'factions'].includes(matrix.id) ? (
                <PlanetaryCivilizationWorkflow
                  matrix={matrix}
                  formData={formData}
                  onChange={handleFieldChange}
                  isEditMode={isEditMode}
                />
              ) : (
                <TechnologyStudioWorkflow
                  matrix={matrix}
                  formData={formData}
                  onChange={handleFieldChange}
                  isEditMode={isEditMode}
                  computedValues={computedValues}
                />
              )}
            </div>
          )}

          {/* ── TAB: SCALING CODEX WORKFLOW ── */}
          {activeStudioTab === 'scaling' && (
            <div className="space-y-4 animate-fade-in">
              <ScalingStudioWorkflow
                matrix={matrix}
                formData={formData}
                onChange={handleFieldChange}
                isEditMode={isEditMode}
                computedValues={computedValues}
              />
            </div>
          )}

          {/* ── TAB: VISUALS & 3D CONCEPT ── */}
          {activeStudioTab === 'visuals' && (
            <div className="space-y-4 animate-fade-in">
              <UniversalVisualsPanel
                sourceSystem="OmniCortex"
                categoryKey={resolvedKey || matrix.id}
                record={formData}
                visuals={formData.visuals}
                readOnly={!isEditMode}
                onChangeVisuals={(nextVisuals) => {
                  handleFieldChange('visuals', nextVisuals);
                  if (nextVisuals?.descriptivePrompt) {
                    handleFieldChange('image_prompt', nextVisuals.descriptivePrompt);
                  }
                }}
              />
            </div>
          )}

          {/* ── TAB: NARRATIVE & LORE ── */}
          {activeStudioTab === 'narrative' && (
            <div className="space-y-4 animate-fade-in">
              <div className="space-y-1">
                <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                  {workbenchNarrativeCopy.mechanicLabel}
                </label>
                {isEditMode ? (
                  <textarea
                    rows={4}
                    value={formData.mechanic || ''}
                    onChange={(e) => handleFieldChange('mechanic', e.target.value)}
                    placeholder={workbenchNarrativeCopy.mechanicPlaceholder}
                    className="w-full p-3 bg-slate-950/80 border border-slate-700/80 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-400 leading-relaxed"
                  />
                ) : (
                  <div className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl text-xs text-slate-300 font-mono leading-relaxed">
                    {formData.mechanic || 'None defined.'}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                  <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen size={14} className="text-purple-400" />
                    <span>Lore, Origin & Historical Dossier</span>
                  </label>

                  {isEditMode && (
                    <div className="flex items-center gap-1 bg-slate-900/90 border border-slate-800 p-0.5 rounded-lg text-xs font-mono">
                      <button
                        type="button"
                        onClick={() => setLoreViewMode('preview')}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase transition-all flex items-center gap-1 cursor-pointer ${
                          loreViewMode === 'preview'
                            ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/50 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                        title="Show formatted Markdown preview with styled headings"
                      >
                        <Eye size={12} />
                        <span>Formatted</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setLoreViewMode('edit')}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase transition-all flex items-center gap-1 cursor-pointer ${
                          loreViewMode === 'edit'
                            ? 'bg-amber-950 text-amber-300 border border-amber-500/50 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                        title="Edit raw Markdown text"
                      >
                        <Edit3 size={12} />
                        <span>Editor</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setLoreViewMode('split')}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase transition-all flex items-center gap-1 cursor-pointer ${
                          loreViewMode === 'split'
                            ? 'bg-purple-950 text-purple-300 border border-purple-500/50 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                        title="Side-by-side Editor and Live Preview"
                      >
                        <Sliders size={12} />
                        <span>Split</span>
                      </button>
                    </div>
                  )}
                </div>

                {isEditMode ? (
                  loreViewMode === 'split' ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 min-h-[350px]">
                      <div className="space-y-1 flex flex-col">
                        <span className="text-[10px] font-mono text-amber-400 font-bold uppercase">Raw Markdown Editor</span>
                        <textarea
                          rows={14}
                          value={formData.body || formData.lore || ''}
                          onChange={(e) => handleFieldChange('body', e.target.value)}
                          placeholder={workbenchNarrativeCopy.lorePlaceholder}
                          className="w-full flex-1 p-3 bg-slate-950/90 border border-slate-700/80 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-400 leading-relaxed font-sans resize-y"
                        />
                      </div>
                      <div className="space-y-1 flex flex-col">
                        <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">Live Formatted Preview</span>
                        <div className="flex-1 p-4 bg-slate-950/70 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed">
                          <ReactMarkdown remarkPlugins={[remarkGfm]} components={omnicortexMarkdownComponents}>
                            {formData.body || formData.lore || '*No narrative lore recorded.*'}
                          </ReactMarkdown>
                        </div>
                      </div>
                    </div>
                  ) : loreViewMode === 'edit' ? (
                    <div className="space-y-1">
                      <textarea
                        rows={12}
                        value={formData.body || formData.lore || ''}
                        onChange={(e) => handleFieldChange('body', e.target.value)}
                        placeholder={workbenchNarrativeCopy.lorePlaceholder}
                        className="w-full p-3 bg-slate-950/80 border border-slate-700/80 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-400 leading-relaxed font-sans"
                      />
                      <span className="text-[10px] font-mono text-slate-500">Supports Markdown formatting (# Heading 1, ## Heading 2, ### Subhead, **bold**, bullet points)</span>
                    </div>
                  ) : (
                    <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed">
                      <ReactMarkdown remarkPlugins={[remarkGfm]} components={omnicortexMarkdownComponents}>
                        {formData.body || formData.lore || '*No narrative lore recorded. Click "Editor" above to add lore.*'}
                      </ReactMarkdown>
                    </div>
                  )
                ) : (
                  <div className="p-4 bg-slate-950/50 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed">
                    <ReactMarkdown remarkPlugins={[remarkGfm]} components={omnicortexMarkdownComponents}>
                      {formData.body || formData.lore || '*No narrative lore recorded.*'}
                    </ReactMarkdown>
                  </div>
                )}
              </div>

              {/* Canonical Rules Full Text (Origins 1.05, Occupations 1.06, Archetypes 1.02) */}
              {(formData.full_text || matrix.id === 'origins' || matrix.id === 'occupations' || matrix.id === 'archetypes') && (
                <div className="space-y-1 pt-2 border-t border-slate-800">
                  <label className="block text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen size={14} />
                    <span>Canonical Rules Text & Comprehensive Lore</span>
                  </label>
                  {isEditMode ? (
                    <div className="space-y-1">
                      <textarea
                        rows={12}
                        value={formData.full_text || ''}
                        onChange={(e) => handleFieldChange('full_text', e.target.value)}
                        placeholder="Full canonical Markdown text from rulebook (e.g. 1.05 ORIGINS.md, 1.06 OCCUPATIONS.md, 1.02 ARCHETYPES.md)..."
                        className="w-full p-3 bg-slate-950/80 border border-emerald-500/40 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-emerald-400 leading-relaxed font-sans"
                      />
                      <span className="text-[10px] font-mono text-slate-500">Supports Markdown formatting (#, ##, bullet points, bold)</span>
                    </div>
                  ) : (
                    <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed">
                      <ReactMarkdown remarkPlugins={[remarkGfm]} components={omnicortexMarkdownComponents}>
                        {formData.full_text || 'No full rules text recorded.'}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              )}

              {/* If Factions, display specialized sociological narrative sections */}
              {matrix.id === 'factions' && (
                <div className="space-y-4 pt-2 border-t border-slate-800/80">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                        Core Beliefs & Ideological Foundations
                      </label>
                      {isEditMode ? (
                        <textarea
                          rows={3}
                          value={formData.core_beliefs || ''}
                          onChange={(e) => handleFieldChange('core_beliefs', e.target.value)}
                          placeholder="Personal freedom is sacred, though it allows the powerful to exploit the weak..."
                          className="w-full p-2.5 bg-slate-950/80 border border-slate-700/80 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-400 leading-relaxed"
                        />
                      ) : (
                        <div className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl text-xs text-slate-300 font-mono leading-relaxed">
                          {formData.core_beliefs || 'None defined.'}
                        </div>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                        Social Structure & Internal Hierarchy
                      </label>
                      {isEditMode ? (
                        <textarea
                          rows={3}
                          value={formData.social_structure || ''}
                          onChange={(e) => handleFieldChange('social_structure', e.target.value)}
                          placeholder="Corporate Elites > Marshals > Citizens > Penal Legions..."
                          className="w-full p-2.5 bg-slate-950/80 border border-slate-700/80 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-400 leading-relaxed"
                        />
                      ) : (
                        <div className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl text-xs text-slate-300 font-mono leading-relaxed">
                          {formData.social_structure || 'None defined.'}
                        </div>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                        Diplomatic Posture & Foreign Relations
                      </label>
                      {isEditMode ? (
                        <textarea
                          rows={3}
                          value={formData.relationship_to_others || ''}
                          onChange={(e) => handleFieldChange('relationship_to_others', e.target.value)}
                          placeholder="How this faction views rival powers, trade partners, and alien neighbors..."
                          className="w-full p-2.5 bg-slate-950/80 border border-slate-700/80 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-400 leading-relaxed"
                        />
                      ) : (
                        <div className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl text-xs text-slate-300 font-mono leading-relaxed">
                          {formData.relationship_to_others || 'None defined.'}
                        </div>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                        Official Motto & Colloquial Slang
                      </label>
                      {isEditMode ? (
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={formData.motto || ''}
                            onChange={(e) => handleFieldChange('motto', e.target.value)}
                            placeholder='Motto: "Service Guarantees Citizenship."'
                            className="w-full p-2.5 bg-slate-950/80 border border-slate-700/80 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-400"
                          />
                          <input
                            type="text"
                            value={formData.colloquialisms || ''}
                            onChange={(e) => handleFieldChange('colloquialisms', e.target.value)}
                            placeholder="Slang: The Free Colonies, Rust-Walkers, The Gilded Core"
                            className="w-full p-2.5 bg-slate-950/80 border border-slate-700/80 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-400"
                          />
                        </div>
                      ) : (
                        <div className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl text-xs text-slate-300 font-mono space-y-1">
                          <div><span className="text-slate-500">Motto:</span> {formData.motto || '—'}</div>
                          <div><span className="text-slate-500">Slang:</span> {formData.colloquialisms || '—'}</div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="block text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                  Architect Notes & Secrets
                </label>
                {isEditMode ? (
                  <textarea
                    rows={3}
                    value={formData.note || ''}
                    onChange={(e) => handleFieldChange('note', e.target.value)}
                    placeholder="Confidential Architect notes, encounter hooks, salvage secrets..."
                    className="w-full p-3 bg-slate-950/80 border border-slate-700/80 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-amber-400"
                  />
                ) : (
                  <div className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl text-xs text-slate-300 font-mono">
                    {formData.note || 'No notes provided.'}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── TAB 4: RELATIONAL LINKS ── */}
          {activeStudioTab === 'relational' && (
            <div className="space-y-4 animate-fade-in">
              {renderRelationalGuidance()}
            </div>
          )}

          {/* ── TAB 5: DEV INSPECTOR ── */}
          {activeStudioTab === 'inspector' && devMode && (
            <div className="space-y-4 animate-fade-in font-mono">
              <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-xs text-emerald-400 font-bold uppercase">Raw Omnicortex Document</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(JSON.stringify(formData, null, 2));
                      AudioService.playTerminalBeep(1400, 0.03);
                    }}
                    className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded text-[10px] text-slate-300 flex items-center gap-1 cursor-pointer"
                  >
                    <Copy size={11} />
                    <span>Copy JSON</span>
                  </button>
                </div>
                <pre className="text-[11px] text-emerald-300/90 overflow-x-auto leading-relaxed bg-black/50 p-3 rounded-lg border border-slate-800/80">
                  {JSON.stringify(formData, null, 2)}
                </pre>
              </div>
            </div>
          )}

          {/* ── Action Controls Bar ── */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800 shrink-0">
            <div className="flex items-center gap-2">
              {isEditMode && (
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-mono font-bold uppercase transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw size={13} />
                  <span>Reset Form</span>
                </button>
              )}

              {canDeleteRecord && isAdmin && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="px-4 py-2 rounded-xl bg-red-950/60 hover:bg-red-900/80 border border-red-500/50 text-red-300 text-xs font-mono font-bold uppercase transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                  title="Delete Entry"
                >
                  <Trash2 size={13} />
                  <span>Delete</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              {errorMessage && (
                <span className="text-xs font-mono text-red-400 flex items-center gap-1">
                  <AlertTriangle size={13} />
                  <span>{errorMessage}</span>
                </span>
              )}

              {saveSuccess && (
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                  <CheckCircle size={13} />
                  <span>Committed to Omnicortex</span>
                </span>
              )}

              {isEditMode && (
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={handleSave}
                  className="px-6 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all cursor-pointer disabled:opacity-50"
                >
                  <Save size={14} className={isSaving ? 'animate-spin' : ''} />
                  <span>{isSaving ? 'Committing...' : 'Commit to Omnicortex'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
          )}

        {/* Right Column: Live Rules Codex Design Framework & Build Cost Value Checker (All Assets) */}
        <div className="w-full lg:w-84 xl:w-96 shrink-0">
          <ComputedOutputPanel
            computedOutputs={matrix.computedOutputs || []}
            computedValues={computedValues}
            formData={formData}
            matrix={matrix}
            currentKey={resolvedKey}
            onFieldChange={handleFieldChange}
            isLoading={isCalculating}
          />
        </div>
        </div>
      </div>

      {/* Embedded Sub-Modals */}
      <CodexMechanicsModal
        isOpen={isMechanicsModalOpen}
        onClose={() => setIsMechanicsModalOpen(false)}
        guidance={guidance}
        matrix={matrix}
        isSpeciesStudio={isSpeciesStudio}
        speciesSummary={speciesSummary}
        formData={formData}
        formatSummaryChip={formatSummaryChip}
      />

      <CodexAiSynthesizerModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        matrix={matrix}
        initialDatasetKey={resolvedKey || matrix.targetCollection || 'equipment'}
        onApplyGeneratedData={(aiData) => {
          const adapted = adaptItemToCodexFormData(aiData, matrix);
          setFormData(prev => ({
            ...prev,
            ...adapted,
            ...aiData,
            name: aiData.name || adapted.name || prev.name,
            description: aiData.description || adapted.description || prev.description
          }));
          AudioService.playTerminalBeep(1400, 0.05);
        }}
        onApplyIngestedEntry={(ingestedItem) => {
          const adapted = adaptItemToCodexFormData(ingestedItem, matrix);
          setFormData(prev => ({ ...prev, ...adapted }));
          AudioService.playTerminalBeep(1400, 0.05);
        }}
      />

      <CodexIngestionModal
        isOpen={isIngestionModalOpen}
        onClose={() => setIsIngestionModalOpen(false)}
        initialDatasetKey={resolvedKey || matrix.targetCollection || 'equipment'}
        focusedMode={true}
        onApplyEntry={(ingestedItem) => {
          const adapted = adaptItemToCodexFormData(ingestedItem, matrix);
          setFormData(prev => ({ ...prev, ...adapted }));
          AudioService.playTerminalBeep(1400, 0.05);
        }}
      />

      {activeSelectorField && (
        <UnifiedRelationalSelectorModal
          isOpen={Boolean(activeSelectorField)}
          onClose={() => setActiveSelectorField(null)}
          fieldKey={typeof activeSelectorField === 'object' ? activeSelectorField.target : activeSelectorField}
          sourceCollection={typeof activeSelectorField === 'object' ? activeSelectorField.source : activeSelectorField}
          fieldDef={{
            label: (typeof activeSelectorField === 'object' ? activeSelectorField.label : activeSelectorField).toUpperCase(),
            type: 'multiselect',
            source: typeof activeSelectorField === 'object' ? activeSelectorField.source : activeSelectorField
          }}
          currentValue={(() => {
            const targetKey = typeof activeSelectorField === 'object' ? activeSelectorField.target : activeSelectorField;
            const rawVal = formData[targetKey];
            if (Array.isArray(rawVal)) {
              return rawVal
                .map((v) => (typeof v === 'object' && v !== null ? (v.name || v.title || v.id || '') : String(v)))
                .map((s) => s.trim())
                .filter(Boolean);
            }
            if (typeof rawVal === 'string' && rawVal.trim()) {
              return rawVal.split(',').map((s) => s.trim()).filter(Boolean);
            }
            return [];
          })()}
          onSelect={(selectedValues) => {
            const targetKey = typeof activeSelectorField === 'object' ? activeSelectorField.target : activeSelectorField;
            const fmt = typeof activeSelectorField === 'object' ? activeSelectorField.valueFormat : undefined;
            const formattedValue = fmt === 'csv' && Array.isArray(selectedValues)
              ? selectedValues.join(', ')
              : selectedValues;
            handleFieldChange(targetKey, formattedValue);
            if (typeof activeSelectorField === 'object' && Array.isArray(activeSelectorField.alsoSyncFields)) {
              activeSelectorField.alsoSyncFields.forEach((syncKey) => {
                if (syncKey && syncKey !== targetKey) {
                  handleFieldChange(syncKey, selectedValues);
                }
              });
            }
            setActiveSelectorField(null);
          }}
          dbData={dbData}
          saveEntry={saveEntry}
          devMode={true}
        />
      )}

      {/* Floating Rail Hover Tooltip Portal */}
      {hoveredRailItem && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed z-[360] pointer-events-none px-3 py-2 bg-slate-900/95 border border-slate-700/80 rounded-xl shadow-2xl backdrop-blur-md font-mono text-xs flex flex-col gap-0.5 animate-in fade-in zoom-in-95 duration-100"
          style={{
            left: `${(hoveredRailItem.rect?.right || 0) + 12}px`,
            top: `${(hoveredRailItem.rect?.top || 0) + (hoveredRailItem.rect?.height || 0) / 2}px`,
            transform: 'translateY(-50%)'
          }}
        >
          <div className="font-bold text-slate-200 flex items-center gap-2">
            <span style={{ color: hoveredRailItem.item.color || matrix.color }}>●</span>
            <span>{hoveredRailItem.item.label}</span>
          </div>
          <div className="text-[10px] text-slate-400">
            {hoveredRailItem.item.sublabel}
          </div>
        </div>,
        document.body
      )}
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed top-[var(--header-height,52px)] left-0 md:left-18 right-0 bottom-0 z-[90] bg-[#070a13] border-2 border-cyan-400/80 shadow-[0_0_30px_rgba(6,182,212,0.25)] flex flex-col overflow-hidden select-none font-sans p-0 m-0">
        {content}
      </div>
    );
  }

  return content;
};

export default React.memo(AssetStudio);
