import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useFolioIdentity } from '../../../context/folio/FolioIdentityContext';
import { useFolioStats } from '../../../context/folio/FolioStatsContext';
import { useFolioVitals } from '../../../context/folio/FolioVitalsContext';
import { useDice } from '../../../context/DiceContext';
import { rollDice } from '../../../services/diceService';
import { AudioService } from '../../../services/audioService';
import { useToast } from '../../../context/ToastContext';
import { ALL_CANONICAL_SKILLS } from '../../../data/skillsData';
import { resolveSubAttrScore } from '../../../utils/attributeUtils';
import { scaleCarryingCapacity } from '../../../engines/tangentScalingEngine';
import { 
  resolveAllTacticalAttacks, 
  sanitizeDiceExpression, 
  createAttackFromWeapon, 
  buildWeaponNotes,
  getEffectiveSkillBonus
} from '../../../utils/combatUtils';
import { resolveMetaSkillForInvocation } from '../../../utils/metaphysicsUtils';
import { resolveAttuneKeyAttribute } from '../../../utils/metaKeyAbility';
import { enrichItemWithModifiers } from '../../../engines/tangentModifierEngine';
import FolioTooltip from '../shared/FolioTooltip';
import { getSpeciesRestProfile } from '../../../engines/tangentRestEngine';
import {
  getInherentSpeciesTraits,
  formatSpeciesTrait,
  normalizeTraitLookupKey,
  cleanTraitDescriptionText,
  isCorruptedTraitDescription,
  isGeneratedTraitId,
  cleanTraitName
} from '../../../utils/speciesDisplayUtils';
import { resolveCatalogItem } from '../../../engines/tangentIdentityEngine';
import { DEFAULT_SPECIES } from '../../../data/speciesData';
import { 
  Shield, 
  ShieldAlert,
  ShieldCheck,
  Swords,
  Heart, 
  Activity, 
  Dices, 
  Crosshair, 
  Sword, 
  Lock, 
  Unlock, 
  Moon, 
  Sun, 
  AlertTriangle, 
  Skull, 
  CheckCircle2, 
  RotateCcw, 
  Zap, 
  Sparkles,
  Layers,
  Flame,
  User,
  Cpu,
  X,
  Eye,
  Info,
  ChevronRight,
  ChevronDown,
  BookOpen,
  BatteryCharging,
  Wrench,
  Briefcase,
  Package,
  Boxes,
  Scale,
  Search,
  Edit3
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { getEnrichedSkillData } from '../../../data/skillsData';
import { getEnrichedFeatureData } from '../../../data/featuresData';
import { getEnrichedTraitData } from '../../../data/speciesTraitsData';
import { getEnrichedInvocationData } from '../../../data/invocationsData';
import { getEnrichedAugmentationData } from '../../../data/augmentationsData';
import { TacticalSkillsDeck } from './tactical/TacticalSkillsDeck';
import { TacticalPropertyDeck } from './tactical/TacticalPropertyDeck';
import { TacticalHeaderBanner } from './tactical/TacticalHeaderBanner';
import { TacticalAspectsDeck } from './tactical/TacticalAspectsDeck';
import { TacticalRestDeck } from './tactical/TacticalRestDeck';
import { TacticalVitalsTriageDeck } from './tactical/TacticalVitalsTriageDeck';
import { TacticalOffenseDefenseDeck } from './tactical/TacticalOffenseDefenseDeck';

export const TacticalPlayView = ({ 
  onSwitchToBuilder, 
  characterOverride = null, 
  isModal = false, 
  isPreview = false, 
  onClose = null,
  onLockSheet = null 
}) => {
  const { toast } = useToast();
  const { isAdmin } = useAuth() || {};
  const folioIdentity = useFolioIdentity() || {};
  const folioStats = useFolioStats() || {};
  const folioVitals = useFolioVitals() || {};

  const handleOpenInvocationDataset = useCallback((inv) => {
    const enriched = getEnrichedInvocationData(inv);
    window.dispatchEvent(new CustomEvent('open-folio-asset', {
      detail: {
        key: 'invocations',
        title: `${enriched?.name || 'Invocation'} Matrix`,
        mode: 'edit',
        initialData: enriched
      }
    }));
  }, []);

  const handleOpenAugmentationDataset = useCallback((aug) => {
    const enriched = getEnrichedAugmentationData(aug);
    window.dispatchEvent(new CustomEvent('open-folio-asset', {
      detail: {
        key: 'augmentations',
        title: `${enriched?.name || 'Augmentation'} Matrix`,
        mode: 'edit',
        initialData: enriched
      }
    }));
  }, []);

  const handleOpenSkillDataset = useCallback((skill) => {
    const enriched = getEnrichedSkillData(skill);
    window.dispatchEvent(new CustomEvent('open-folio-asset', {
      detail: {
        key: 'skills',
        title: `${enriched?.name || 'Skill'} Matrix`,
        mode: 'edit',
        initialData: enriched
      }
    }));
  }, []);

  const handleOpenFeatureDataset = useCallback((feat) => {
    const enriched = getEnrichedFeatureData(feat);
    window.dispatchEvent(new CustomEvent('open-folio-asset', {
      detail: {
        key: 'features',
        title: `${enriched?.name || 'Feature'} Matrix`,
        mode: 'edit',
        initialData: enriched
      }
    }));
  }, []);

  const handleOpenTraitDataset = useCallback((trait) => {
    const enriched = getEnrichedTraitData(trait);
    window.dispatchEvent(new CustomEvent('open-folio-asset', {
      detail: {
        key: 'traits',
        title: `${enriched?.name || 'Trait'} Matrix`,
        mode: 'edit',
        initialData: enriched
      }
    }));
  }, []);

  const rawCharacterData = characterOverride || folioIdentity.characterData || {};
  const [localVitalsOverride, setLocalVitalsOverride] = useState({});

  // Reset local override when the persona switches
  useEffect(() => {
    setLocalVitalsOverride({});
  }, [rawCharacterData['character-doc-id'], rawCharacterData.id]);

  const characterData = useMemo(() => ({
    ...rawCharacterData,
    ...localVitalsOverride
  }), [rawCharacterData, localVitalsOverride]);

  const derivedStats = folioStats.derivedStats || {};
  const getAttrTotal = folioStats.getAttrTotal;
  const computedModifiers = folioStats.computedModifiers || null;
  const getSkillBreakdown = folioStats.getSkillBreakdown || null;
  const applyCharacterDamage = folioVitals.applyCharacterDamage;
  const updateCharacterHealth = folioVitals.updateCharacterHealth;
  const updateCharacterVitality = folioVitals.updateCharacterVitality;
  const updateCharacterStructure = folioVitals.updateCharacterStructure;
  const updateCharacterKarma = folioVitals.updateCharacterKarma;
  const spendKarma = folioVitals.spendKarma;
  const takeCharacterRest = folioVitals.takeCharacterRest;
  const stabilizeCharacter = folioVitals.stabilizeCharacter;
  const advanceCharacterDeathTurn = folioVitals.advanceCharacterDeathTurn;
  const revivifyCharacter = folioVitals.revivifyCharacter;
  const unlockPersona = folioIdentity.unlockPersona;
  const lockPersona = folioIdentity.lockPersona;
  const isLocked = folioIdentity.isLocked;
  const updateField = folioIdentity.updateField;

  const { openDiceRoller } = useDice();

  // Section Tab State: 'all' | 'vitals' | 'combat' | 'aspects' | 'skills' | 'property'
  // Default land to all cockpit
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    setActiveTab('all');
  }, [characterData['character-doc-id'], characterData.id]);

  // Combat Triage State
  const [damageInput, setDamageInput] = useState('5');
  const [damageType, setDamageType] = useState('kinetic'); // kinetic | lethal | direct_health | direct_vit | crit | concussive
  const [applyToughnessSoak, setApplyToughnessSoak] = useState(false);
  const [healInput, setHealInput] = useState('5');
  const [healTarget, setHealTarget] = useState('smart'); // smart | vitality | health | structure
  const [triageFeedback, setTriageFeedback] = useState(null);
  const [latestDamageResult, setLatestDamageResult] = useState(null);
  const [attackCategoryFilter, setAttackCategoryFilter] = useState('all'); // all | weapon | natural | metaphysics
  const [latestTacticalRoll, setLatestTacticalRoll] = useState(null);
  // LAW-45 7-Action Successive Line state (1..7 -> 0 / -5 / -10 / -15 / -20 / -25 / -30)
  const [successiveActionStep, setSuccessiveActionStep] = useState(1);
  // LAW-54 Overchannel Burn input
  const [burnEssenceAmount, setBurnEssenceAmount] = useState('1');
  const [showFieldControls, setShowFieldControls] = useState(false);

  // Consolidated Aspects State
  const [aspectSearchQuery, setAspectSearchQuery] = useState('');
  const [aspectFilter, setAspectFilter] = useState('all'); // 'all' | 'traits' | 'metaphysics' | 'augmentations'

  // Property State: Collapsible Categories (No slider bar)
  const [propertySearchQuery, setPropertySearchQuery] = useState('');
  const [openCategories, setOpenCategories] = useState(() => ({
    weaponry: true,
    armoring: true,
    gear: true,
    mecha: true,
    architecture: false,
    other: false
  }));

  // Sync aspect filter if external tabs request specific subfeature
  useEffect(() => {
    if (activeTab === 'metaphysics') {
      setAspectFilter('metaphysics');
    } else if (activeTab === 'augmentations') {
      setAspectFilter('augmentations');
    } else if (activeTab === 'aspects' || activeTab === 'traits' || activeTab === 'features') {
      setAspectFilter('traits');
    }
  }, [activeTab]);

  // Synthetic vs Biological Vitals Rule:
  // A synthetic (mecha, construct) character has structure and does NOT have health or vitality.
  // Otherwise, character has health and vitality and does NOT have structure.
  const speciesStr = String(characterData['char-species'] || characterData.species || '').toLowerCase();
  const archetypeStr = String(characterData['char-archetype'] || characterData.archetype || '').toLowerCase();
  const isSynthetic = Boolean(
    characterData.isSynthetic ?? characterData.is_synthetic ?? derivedStats?.isSynthetic ?? (
      speciesStr.includes('synthetic') || speciesStr.includes('mekan') || 
      speciesStr.includes('construct') || speciesStr.includes('golem') || 
      speciesStr.includes('ooze') || speciesStr.includes('undead') ||
      speciesStr.includes('mecha') || speciesStr.includes('robot') || speciesStr.includes('drone') ||
      archetypeStr.includes('synthetic')
    )
  );

  // Vitals calculation
  const curHealth = isSynthetic ? null : parseInt(characterData.current_health ?? characterData.health ?? 30, 10);
  const maxHealth = isSynthetic ? null : parseInt(characterData.health || derivedStats?.health || 30, 10);
  const curVitality = isSynthetic ? null : parseInt(characterData.current_vitality ?? characterData.vitality ?? 30, 10);
  const maxVitality = isSynthetic ? null : parseInt(characterData.vitality || derivedStats?.vitality || 30, 10);

  const curStructure = isSynthetic 
    ? parseInt(characterData.current_structure ?? characterData.structure ?? derivedStats?.structure ?? 60, 10)
    : null;
  const maxStructure = isSynthetic 
    ? parseInt(characterData.structure || derivedStats?.structure || 60, 10)
    : null;

  const curKarma = parseInt(characterData.karma ?? derivedStats?.maxKarma ?? 3, 10);
  const maxKarma = parseInt(derivedStats?.maxKarma ?? 3, 10);
  const plotPoints = parseInt(characterData['plot-points'] || 0, 10);

  // Status checks
  const isDead = Boolean(characterData.is_dead);
  const isStabilized = Boolean(characterData.is_stabilized);
  const atDeathsDoor = !isDead && !isStabilized && (
    isSynthetic 
      ? Boolean(curStructure <= 0 || characterData.is_at_deaths_door)
      : Boolean(characterData.is_at_deaths_door || (curHealth <= 0 && curVitality <= 0))
  );
  const isIncapacitated = !isDead && !atDeathsDoor && !isStabilized && (
    isSynthetic ? (curStructure <= 10 && curStructure > 0) : (curHealth <= 0)
  );

  // Damage already sustained from maximum vitals
  const hpDamageTaken = !isSynthetic && maxHealth !== null && curHealth !== null ? Math.max(0, maxHealth - curHealth) : 0;
  const vitDamageTaken = !isSynthetic && maxVitality !== null && curVitality !== null ? Math.max(0, maxVitality - curVitality) : 0;
  const structDamageTaken = isSynthetic && maxStructure !== null && curStructure !== null ? Math.max(0, maxStructure - curStructure) : 0;

  // Attributes
  const attrStr = getAttrTotal ? getAttrTotal('attr-strength') : parseInt(characterData['attr-strength'] || 0, 10);
  const attrAgi = getAttrTotal ? getAttrTotal('attr-agility') : parseInt(characterData['attr-agility'] || 0, 10);
  const attrSta = getAttrTotal ? getAttrTotal('attr-stamina') : parseInt(characterData['attr-stamina'] || 0, 10);
  const attrInt = getAttrTotal ? getAttrTotal('attr-intellect') : parseInt(characterData['attr-intellect'] || 0, 10);
  const attrWis = getAttrTotal ? getAttrTotal('attr-wisdom') : parseInt(characterData['attr-wisdom'] || 0, 10);
  const attrCha = getAttrTotal ? getAttrTotal('attr-charisma') : parseInt(characterData['attr-charisma'] || 0, 10);
  const effectiveToughness = derivedStats?.toughness ?? attrSta ?? 0;

  // Live damage preview for visual feedback on vitals bars
  const previewDamage = useMemo(() => {
    const amt = parseInt(damageInput, 10);
    if (!amt || amt <= 0) {
      return {
        netDamage: 0,
        vitLoss: 0,
        hpLoss: 0,
        structLoss: 0,
        immune: false,
        remainingVit: curVitality,
        remainingHp: curHealth,
        remainingStruct: curStructure
      };
    }

    if (isSynthetic) {
      if (damageType === 'nonlethal') {
        return {
          netDamage: 0,
          vitLoss: 0,
          hpLoss: 0,
          structLoss: 0,
          immune: true,
          remainingVit: 0,
          remainingHp: 0,
          remainingStruct: curStructure
        };
      }
      const mult = damageType === 'crit' ? 2 : 1;
      let net = amt * mult;
      if (applyToughnessSoak && effectiveToughness > 0) {
        net = Math.max(1, net - effectiveToughness);
      }
      const sLoss = Math.min(curStructure || 0, net);
      return {
        netDamage: net,
        vitLoss: 0,
        hpLoss: 0,
        structLoss: sLoss,
        immune: false,
        remainingVit: 0,
        remainingHp: 0,
        remainingStruct: Math.max(0, (curStructure || 0) - sLoss)
      };
    }

    // Biological targets
    const mult = damageType === 'crit' ? 2 : 1;
    let net = amt * mult;
    if (applyToughnessSoak && effectiveToughness > 0) {
      net = Math.max(1, net - effectiveToughness);
    }

    let vLoss = 0;
    let hLoss = 0;

    if (damageType === 'kinetic' || damageType === 'nonlethal') {
      // Depletes Vitality (stamina) buffer first, then spills into Health
      vLoss = Math.min(curVitality || 0, net);
      const spill = net - vLoss;
      hLoss = Math.min(curHealth || 0, spill);
    } else if (damageType === 'lethal' || damageType === 'crit') {
      // Damages Health directly, excess spills to Vitality
      hLoss = Math.min(curHealth || 0, net);
      const excess = net - hLoss;
      vLoss = Math.min(curVitality || 0, excess);
    } else if (damageType === 'direct_health') {
      hLoss = Math.min(curHealth || 0, net);
      vLoss = 0;
    } else if (damageType === 'direct_vit') {
      vLoss = Math.min(curVitality || 0, net);
      hLoss = 0;
    } else if (damageType === 'concussive') {
      // Concussive fatigue split: half to Vitality, half to Health
      const half = Math.floor(net / 2);
      const otherHalf = net - half;
      let tentativeVitLoss = Math.min(curVitality || 0, half);
      let tentativeHpLoss = Math.min(curHealth || 0, otherHalf);
      let vitSpill = half - tentativeVitLoss;
      let hpSpill = otherHalf - tentativeHpLoss;
      hLoss = Math.min(curHealth || 0, tentativeHpLoss + vitSpill);
      vLoss = Math.min(curVitality || 0, tentativeVitLoss + hpSpill);
    }

    return {
      netDamage: net,
      vitLoss: vLoss,
      hpLoss: hLoss,
      structLoss: 0,
      immune: false,
      remainingVit: Math.max(0, (curVitality || 0) - vLoss),
      remainingHp: Math.max(0, (curHealth || 0) - hLoss)
    };
  }, [damageInput, damageType, applyToughnessSoak, effectiveToughness, isSynthetic, curStructure, curVitality, curHealth]);

  // Live heal preview for visual feedback on vitals bars
  const previewHeal = useMemo(() => {
    const pts = parseInt(healInput, 10);
    if (!pts || pts <= 0) {
      return { hpGain: 0, vitGain: 0, structGain: 0, resultingHp: curHealth, resultingVit: curVitality, resultingStruct: curStructure };
    }
    if (isSynthetic) {
      const cur = curStructure || 0;
      const gain = Math.min(pts, Math.max(0, maxStructure - cur));
      return { hpGain: 0, vitGain: 0, structGain: gain, resultingStruct: cur + gain };
    }
    const curH = curHealth || 0;
    const curV = curVitality || 0;
    let hGain = 0;
    let vGain = 0;
    if (healTarget === 'smart') {
      const hDef = Math.max(0, maxHealth - curH);
      hGain = Math.min(hDef, pts);
      const rem = pts - hGain;
      if (rem > 0) {
        const vDef = Math.max(0, maxVitality - curV);
        vGain = Math.min(vDef, rem);
      }
    } else if (healTarget === 'health') {
      hGain = Math.min(Math.max(0, maxHealth - curH), pts);
    } else if (healTarget === 'vitality') {
      vGain = Math.min(Math.max(0, maxVitality - curV), pts);
    }
    return {
      hpGain: hGain,
      vitGain: vGain,
      structGain: 0,
      resultingHp: curH + hGain,
      resultingVit: curV + vGain
    };
  }, [healInput, healTarget, isSynthetic, curStructure, maxStructure, curHealth, maxHealth, curVitality, maxVitality]);

  // Canonical Primary Attributes & Paired Secondary Checks (Saves & Features)
  const attributeCheckPairs = useMemo(() => [
    {
      primaryKey: 'attr-strength',
      subKey: 'attr-might',
      primaryName: 'Strength',
      primaryCode: 'STR',
      primaryScore: attrStr,
      subName: 'Might',
      subCode: 'MGT',
      subScore: getAttrTotal ? getAttrTotal('attr-might') : resolveSubAttrScore('attr-might', characterData, attrStr),
      role: 'Brute Force & Heavy Lifting',
      desc: 'Power, physical force, breaking bulkheads, melee impact'
    },
    {
      primaryKey: 'attr-agility',
      subKey: 'attr-reflex',
      primaryName: 'Agility',
      primaryCode: 'AGI',
      primaryScore: attrAgi,
      subName: 'Reflex',
      subCode: 'REF',
      subScore: getAttrTotal ? getAttrTotal('attr-reflex') : resolveSubAttrScore('attr-reflex', characterData, attrAgi),
      role: 'Reaction Save & Evasion',
      desc: 'Balance, coordination, dodging explosions/traps, initiative base'
    },
    {
      primaryKey: 'attr-stamina',
      subKey: 'attr-fortitude',
      primaryName: 'Stamina',
      primaryCode: 'STA',
      primaryScore: attrSta,
      subName: 'Fortitude',
      subCode: 'FOR',
      subScore: getAttrTotal ? getAttrTotal('attr-fortitude') : resolveSubAttrScore('attr-fortitude', characterData, attrSta),
      role: 'Endurance & Pathogen/Shock Save',
      desc: isSynthetic ? 'Structural shearing, power overload, kinetic shock' : 'Resisting toxins, radiation, biological trauma, exhaustion'
    },
    {
      primaryKey: 'attr-intellect',
      subKey: 'attr-logic',
      primaryName: 'Intellect',
      primaryCode: 'INT',
      primaryScore: attrInt,
      subName: 'Reason',
      subCode: 'LOG',
      subScore: getAttrTotal ? getAttrTotal('attr-logic') : resolveSubAttrScore('attr-logic', characterData, attrInt),
      role: 'Deduction & Tech Override',
      desc: 'Cracking ciphers, cybernetic decoding, tech system operation'
    },
    {
      primaryKey: 'attr-wisdom',
      subKey: 'attr-will',
      primaryName: 'Wisdom',
      primaryCode: 'WIS',
      primaryScore: attrWis,
      subName: 'Willpower',
      subCode: 'WIL',
      subScore: getAttrTotal ? getAttrTotal('attr-will') : resolveSubAttrScore('attr-will', characterData, attrWis),
      role: 'Mental & Psychic Screen',
      desc: isSynthetic ? 'Resisting cyber-intrusion, electronic warfare' : 'Resisting psychic coercion, fear, metaphysical breach'
    },
    {
      primaryKey: 'attr-charisma',
      subKey: 'attr-etiquette',
      primaryName: 'Charisma',
      primaryCode: 'CHA',
      primaryScore: attrCha,
      subName: 'Etiquette',
      subCode: 'ETI',
      subScore: getAttrTotal ? getAttrTotal('attr-etiquette') : resolveSubAttrScore('attr-etiquette', characterData, attrCha),
      role: 'Composure & Tactical Command',
      desc: 'Diplomacy, morale, leadership commands, social de-escalation'
    }
  ], [attrStr, attrAgi, attrSta, attrInt, attrWis, attrCha, characterData, getAttrTotal, isSynthetic]);

  // Defense Skill & Combat Defense Rank + Modifiers
  const defRank = getEffectiveSkillBonus('combat-defense', characterData, computedModifiers);
  const acroRank = getEffectiveSkillBonus('physical-acrobatics', characterData, computedModifiers);
  const meleeRank = getEffectiveSkillBonus('combat-melee', characterData, computedModifiers);
  const combatDefMod = (computedModifiers?.combatMods?.['defense-mod'] || 0) + parseInt(characterData['defense-mod'] || 0, 10);
  const combatEvasionMod = (computedModifiers?.combatMods?.['evasion-mod'] || 0) + parseInt(characterData['evasion-mod'] || 0, 10);

  // Size Category Defense Modifier
  const sizeKey = characterData['char-size'] || derivedStats?.size || 'Medium';
  const sizeLower = String(sizeKey).toLowerCase();
  let sizeDefenseMod = 0;
  if (sizeLower.includes('fine')) sizeDefenseMod = 8;
  else if (sizeLower.includes('diminutive')) sizeDefenseMod = 4;
  else if (sizeLower.includes('tiny')) sizeDefenseMod = 2;
  else if (sizeLower.includes('small')) sizeDefenseMod = 1;
  else if (sizeLower.includes('large')) sizeDefenseMod = -1;
  else if (sizeLower.includes('huge')) sizeDefenseMod = -2;
  else if (sizeLower.includes('gargantuan')) sizeDefenseMod = -4;
  else if (sizeLower.includes('colossal')) sizeDefenseMod = -8;

  // Canonical Base Defense Score: 10 + Agility + Defense Bonus + Size/Armor/Combat Modifiers
  const baseDefenseScore = 10 + attrAgi + defRank + sizeDefenseMod + combatDefMod;
  const baseDefenseCheckMod = attrAgi + defRank + combatDefMod;

  // Physical Armor & Energy Shield (Equipped Armor DR + Natural/Cybernetic Armor DR + Toughness)
  const equippedArmorDR = (Array.isArray(characterData.armor) ? characterData.armor : []).reduce((acc, arm) => {
    const val = parseInt(typeof arm === 'object' ? (arm.resistance ?? arm.dr ?? arm.armor ?? 0) : 0, 10);
    return acc + (isNaN(val) ? 0 : val);
  }, 0);
  const naturalArmorDR = computedModifiers?.combatMods?.['armor-dr'] || 0;
  const physicalArmor = characterData.physical_armor !== undefined
    ? parseInt(characterData.physical_armor, 10) || 0
    : (equippedArmorDR + naturalArmorDR + (derivedStats?.toughness ?? 0));
  const energyShield = parseInt(characterData.energy_shield || characterData.shield || 0, 10);

  // Shield Item Bonus (from armoring, shield property, or characterData.shield_bonus)
  const shieldBonus = parseInt(characterData.shield_bonus || characterData.shield_rating || (characterData.shield ? 2 : 0), 10);

  // Dedicated Reaction Slots (Specialties): Dodge (Evasion), Parry (Weapon Block), Block (Shield)
  // 1. Dodge Slot (Evasion Specialization / Acrobatics Synergy)
  const dodgeBonus = attrAgi + defRank + acroRank + parseInt(characterData.dodge_mod || 0, 10) + combatDefMod + combatEvasionMod;
  const dodgeScore = 10 + dodgeBonus + sizeDefenseMod;

  // 2. Parry Slot (Weapon Block Specialization / Melee Synergy)
  const meleeAttr = Math.max(attrAgi, attrStr);
  const parryBonus = meleeAttr + defRank + meleeRank + parseInt(characterData.parry_mod || 0, 10) + combatDefMod;
  const parryScore = 10 + parryBonus + sizeDefenseMod;

  // 3. Block Slot (Shield Specialization / Equipped Shield)
  const blockBonus = attrAgi + defRank + shieldBonus + parseInt(characterData.block_mod || 0, 10) + combatDefMod;
  const blockScore = 10 + blockBonus + sizeDefenseMod;

  // Species Rest Profile (Minimal Rest: Synthetics, Fae, Insects; Meditative: Alterians, Mondi)
  const speciesRestProfile = useMemo(() => {
    return getSpeciesRestProfile(characterData);
  }, [characterData]);
  const isMinimalRestSpecies = Boolean(speciesRestProfile.lightRestCountsAsFull || isSynthetic);

  // Key Ability Modifier for Essence Recovery (Wisdom default, or Intellect / Charisma per tradition)
  const resolvedMetaAttr = resolveAttuneKeyAttribute(characterData).attrKey;
  const activeKeyAttrScore =
    resolvedMetaAttr === 'attr-intellect'
      ? attrInt
      : resolvedMetaAttr === 'attr-charisma'
        ? attrCha
        : attrWis;
  const keyAbilityMod = Math.max(1, activeKeyAttrScore);

  // Light Rests Tracking (max 4/day)
  const lightRestsToday = parseInt(characterData.light_rests_today || 0, 10);
  const maxLightRests = 4;

  // Unified Mortality State: Stability Points = STA + 5 (canonical v6.310, falling back to death_clock)
  const stabilityMax = derivedStats?.stabilityMax ?? Math.max(1, attrSta + 5);
  const stabilityCurrent = characterData.stability_points ?? characterData.death_clock ?? stabilityMax;
  const deathClockRounds = stabilityCurrent;

  // LAW-51 Force Field Matrix Points (MP = 5 x Field DR)
  const mitigationProfile = derivedStats?.mitigationProfile || {};
  const forceFieldDR = Math.max(0, parseInt(characterData.force_field_dr ?? mitigationProfile.forceFieldDR ?? 0, 10) || 0);
  const forceFieldMaxMP = mitigationProfile.forceFieldMaxMP > 0 ? mitigationProfile.forceFieldMaxMP : (forceFieldDR * 5);
  const currentForceFieldMP = Math.max(0, parseInt(characterData.current_force_field_mp ?? forceFieldMaxMP, 10) || 0);

  // LAW-45 7-Action Successive Penalty
  const LAW45_ACTION_STEPS = [
    { step: 1, pen: 0, label: '1st +0', gate: 'Open' },
    { step: 2, pen: -5, label: '2nd -5', gate: 'Open' },
    { step: 3, pen: -10, label: '3rd -10', gate: '10+' },
    { step: 4, pen: -15, label: '4th -15', gate: '15+' },
    { step: 5, pen: -20, label: '5th -20', gate: '20+' },
    { step: 6, pen: -25, label: '6th -25', gate: '25+' },
    { step: 7, pen: -30, label: '7th -30', gate: '30' }
  ];
  const activeActionPenalty = (successiveActionStep - 1) * -5;

  const isAwakenedTactical = (
    (Array.isArray(characterData.awakened) && characterData.awakened.length > 0) ||
    (Array.isArray(characterData.invocations) && characterData.invocations.length > 0) ||
    (parseInt(characterData['skill-meta-attune-rank'] ?? characterData['skill-attune-rank'] ?? 0, 10) > 0)
  );
  const maxEssenceTactical = derivedStats?.maxEssence ?? Math.max(0, attrStr + attrAgi + attrSta + attrInt + attrWis + attrCha + (parseInt(characterData['skill-meta-attune-rank'] ?? 0, 10) || 0));
  const curEssenceTactical = Math.max(0, parseInt(characterData.current_essence ?? maxEssenceTactical, 10) || 0);

  const handleAdjustForceFieldMP = (delta) => {
    const next = Math.max(0, Math.min(forceFieldMaxMP || Math.max(0, currentForceFieldMP + delta), currentForceFieldMP + delta));
    setLocalVitalsOverride(prev => ({ ...prev, current_force_field_mp: next }));
    updateField?.('current_force_field_mp', next);
    setTriageFeedback(`🛡️ Force Field MP: ${next} / ${forceFieldMaxMP} MP`);
  };

  const handleOverchannelBurn = () => {
    const amt = Math.max(1, parseInt(burnEssenceAmount, 10) || 1);
    const burnDamage = amt * 2; // LAW-54: 2 unmitigated Vitality (or SP) per 1 Essence past 0
    if (isSynthetic) {
      const nextStruct = Math.max(0, curStructure - burnDamage);
      setLocalVitalsOverride(prev => ({ ...prev, current_structure: nextStruct, current_essence: 0 }));
      updateCharacterStructure?.(characterData['character-doc-id'] || characterData.id, nextStruct);
      setTriageFeedback(`🔥 LAW-54 Overchannel Burn: ${amt} Essence past 0 → -${burnDamage} unmitigated SP (${nextStruct}/${maxStructure} SP). LAW-20: 0 KP on Metaphysics.`);
    } else {
      const remVit = curVitality - burnDamage;
      const nextVit = Math.max(0, remVit);
      const overflowToHealth = remVit < 0 ? Math.abs(remVit) : 0;
      const nextHealth = Math.max(0, curHealth - overflowToHealth);
      setLocalVitalsOverride(prev => ({ ...prev, current_vitality: nextVit, current_health: nextHealth, current_essence: 0 }));
      updateCharacterVitality?.(characterData['character-doc-id'] || characterData.id, nextVit);
      if (overflowToHealth > 0) {
        updateCharacterHealth?.(characterData['character-doc-id'] || characterData.id, nextHealth);
      }
      setTriageFeedback(`🔥 LAW-54 Overchannel Burn: ${amt} Essence past 0 → -${burnDamage} Vitality${overflowToHealth > 0 ? ` (${overflowToHealth} overflow → Health)` : ''}. LAW-20: 0 KP on Metaphysics.`);
    }
    updateField?.('current_essence', 0);
  };

  // Reaction Saves (Saves are rolled using the sub-attributes Reflex, Fortitude, Willpower)
  const reflexSaveBonus = attributeCheckPairs.find(p => p.subKey === 'attr-reflex')?.subScore ?? (getAttrTotal ? getAttrTotal('attr-reflex') : resolveSubAttrScore('attr-reflex', characterData, attrAgi));
  const fortitudeSaveBonus = attributeCheckPairs.find(p => p.subKey === 'attr-fortitude')?.subScore ?? (getAttrTotal ? getAttrTotal('attr-fortitude') : resolveSubAttrScore('attr-fortitude', characterData, attrSta));
  const willpowerSaveBonus = attributeCheckPairs.find(p => p.subKey === 'attr-will')?.subScore ?? (getAttrTotal ? getAttrTotal('attr-will') : resolveSubAttrScore('attr-will', characterData, attrWis));

  const reactionSaves = useMemo(() => [
    { name: 'Reflex Save', code: 'REF', bonus: reflexSaveBonus, desc: 'Dodge explosions, area hazards, traps' },
    { name: 'Fortitude Save', code: 'FOR', bonus: fortitudeSaveBonus, desc: isSynthetic ? 'Resist structural shearing, overload, kinetic shock' : 'Resist toxins, radiation, biological shock' },
    { name: 'Willpower Save', code: 'WIL', bonus: willpowerSaveBonus, desc: isSynthetic ? 'Resist cyber-intrusion, electronic warfare, AI override' : 'Resist psychic coercion, fear, metaphysical breach' }
  ], [reflexSaveBonus, fortitudeSaveBonus, willpowerSaveBonus, isSynthetic]);

  // Tactical Attacks & Offensive Capabilities List (Weapons, Natural Attacks & Offensive Metaphysics)
  const weaponsList = useMemo(() => {
    return resolveAllTacticalAttacks(characterData, getAttrTotal, isSynthetic, computedModifiers);
  }, [characterData, getAttrTotal, isSynthetic, computedModifiers]);

  const attackCounts = useMemo(() => ({
    all: weaponsList.length,
    weapon: weaponsList.filter(item => item.category === 'weapon').length,
    natural: weaponsList.filter(item => item.category === 'natural').length,
    metaphysics: weaponsList.filter(item => item.category === 'metaphysics').length
  }), [weaponsList]);

  const filteredAttacks = useMemo(() => {
    if (attackCategoryFilter === 'all') return weaponsList;
    return weaponsList.filter(item => item.category === attackCategoryFilter);
  }, [weaponsList, attackCategoryFilter]);

  // Trained Skills Grouped by Category (EMPTY GROUPS ARE NOT DISPLAYED)
  const trainedSkillsByGroup = useMemo(() => {
    const groupLabels = {
      combat: '⚔️ Combat Skills',
      physical: '🏃 Physical Skills',
      mental: '🧠 Mental Skills',
      social: '💬 Social Skills',
      meta: '🔮 Metafocus Skills',
      metafocus: '🔮 Metafocus Skills'
    };

    const canonicalMap = new Map();
    ALL_CANONICAL_SKILLS.forEach(s => {
      canonicalMap.set(s.id.toLowerCase(), s);
      const cleanId = s.id.replace(/^[a-z]+-/, '').toLowerCase();
      canonicalMap.set(cleanId, s);
    });

    const trainedSkills = new Map();

    // Also include skills from pillar allocations if not yet written to skill-*-rank
    const rawSkillRanks = new Map();
    Object.entries(characterData).forEach(([key, val]) => {
      if (key.startsWith('skill-') && key.endsWith('-rank')) {
        const rank = parseInt(val, 10) || 0;
        if (rank > 0) {
          const rawId = key.replace('skill-', '').replace('-rank', '').toLowerCase();
          rawSkillRanks.set(rawId, rank);
        }
      }
    });
    ['speciesAllocations', 'occuAllocations', 'originAllocations', 'factionAllocations'].forEach(pk => {
      const allocSkills = characterData[pk]?.skills;
      if (allocSkills && typeof allocSkills === 'object') {
        Object.entries(allocSkills).forEach(([sId, rVal]) => {
          const rNum = parseInt(rVal, 10) || 0;
          const lowerId = sId.toLowerCase();
          if (rNum > 0 && !rawSkillRanks.has(lowerId)) {
            rawSkillRanks.set(lowerId, rNum);
          }
        });
      }
    });

    rawSkillRanks.forEach((rank, rawId) => {
      const cleanId = rawId.replace(/^[a-z]+-/, '');
      const canon = canonicalMap.get(rawId) || canonicalMap.get(cleanId);
      const fullSkillId = canon?.id || rawId;
      const name = canon?.name || characterData[`skill-${rawId}-name`] || characterData[`skill-${cleanId}-name`] || cleanId.replace(/-/g, ' ');
      const group = canon?.group === 'meta' ? 'metafocus' : (canon?.group || 'combat');
      const baseAttr = canon?.baseAttr || 'attr-agility';
      const attrKey = baseAttr.replace('attr-', '');
      const attrScore = getAttrTotal ? getAttrTotal(baseAttr) : parseInt(characterData[baseAttr] || 0, 10);

      let total = attrScore + getEffectiveSkillBonus(fullSkillId, characterData, computedModifiers);
      if (typeof getSkillBreakdown === 'function') {
        const bd = getSkillBreakdown(fullSkillId, attrKey);
        if (bd && typeof bd.total === 'number') {
          total = bd.total;
        }
      }

      if (!trainedSkills.has(cleanId) || rank > trainedSkills.get(cleanId).rank) {
        trainedSkills.set(cleanId, {
          id: cleanId,
          fullId: fullSkillId,
          name,
          group,
          rank,
          baseAttr,
          attrKey: attrKey.toUpperCase().slice(0, 3),
          attrScore,
          total,
          description: canon?.description || ''
        });
      }
    });

    const groups = {};
    trainedSkills.forEach(skill => {
      const grp = skill.group || 'combat';
      if (!groups[grp]) groups[grp] = [];
      groups[grp].push(skill);
    });

    Object.values(groups).forEach(list => {
      list.sort((a, b) => a.name.localeCompare(b.name));
    });

    const order = ['combat', 'physical', 'mental', 'social', 'metafocus'];
    const result = [];
    order.forEach(gKey => {
      if (groups[gKey] && groups[gKey].length > 0) {
        result.push({
          key: gKey,
          label: groupLabels[gKey] || `${gKey.toUpperCase()} Skills`,
          skills: groups[gKey]
        });
      }
    });

    Object.keys(groups).forEach(gKey => {
      if (!order.includes(gKey) && groups[gKey].length > 0) {
        result.push({
          key: gKey,
          label: groupLabels[gKey] || `${gKey.toUpperCase()} Skills`,
          skills: groups[gKey]
        });
      }
    });

    return result;
  }, [characterData, getAttrTotal, computedModifiers, getSkillBreakdown]);

  // Identity Pillars extraction
  const speciesName = characterData['char-species'] || characterData.species || '';
  const occuName = characterData['char-occu'] || characterData.occupation || '';
  const originName = characterData['char-origin'] || characterData.origin || '';
  const factionName = characterData['char-faction'] || characterData.faction || '';

  // 4 Identity Pillars Traits Grouping (Granted vs Chosen, empty pillar omission)
  const pillarTraitsData = useMemo(() => {
    const specObj = speciesName ? (resolveCatalogItem('species', speciesName) || DEFAULT_SPECIES.find(s => (s.name || s.id || '').toLowerCase() === String(speciesName).toLowerCase())) : null;

    // Helper to normalize trait entry
    const normalizeTrait = (raw, defaultSource, isGrantedDefault = false) => {
      if (!raw) return null;
      const feat = enrichItemWithModifiers(raw);
      const formatted = formatSpeciesTrait(raw, specObj);
      const rawName = typeof feat === 'object' ? (feat.name || feat.title || feat.id || '') : String(feat);
      const isSlugOrGen = !rawName || /^(?:trait|feature)[-_]/i.test(rawName) || isGeneratedTraitId(rawName);
      const bestName = (formatted?.name && formatted.name !== 'Species Adaptation') ? formatted.name : '';
      const name = (!isSlugOrGen && (!bestName || normalizeTraitLookupKey(rawName) !== normalizeTraitLookupKey(bestName)))
        ? rawName
        : (bestName || cleanTraitName(rawName));
      if (!name) return null;
      const rawDesc = typeof feat === 'object' ? (feat.description || feat.desc || feat.summary || feat.effect || '') : '';
      const rules = (typeof feat === 'object' ? (feat.rules || feat.mechanic || '') : '') || formatted?.mechanic || formatted?.tooltip?.rules || '';
      const desc = cleanTraitDescriptionText(
        (!isCorruptedTraitDescription(rawDesc) ? rawDesc : '') || formatted?.description || formatted?.tooltip?.description || '',
        rules
      );
      const source = typeof feat === 'object' ? (feat.source || defaultSource) : defaultSource;
      const cp = typeof feat === 'object' && feat.cp !== undefined ? feat.cp : (isGrantedDefault ? 0 : 1);
      const isGranted = Boolean(isGrantedDefault || cp === 0 || feat.isGranted || feat.isInherent || source?.toLowerCase().includes('inherent') || defaultSource?.toLowerCase().includes('inherent'));
      return {
        id: (!isGeneratedTraitId(feat?.id) && feat?.id) || (!isGeneratedTraitId(formatted?.id) && formatted?.id) || name,
        name,
        description: desc,
        rules,
        source,
        cp: isGranted ? 0 : 1,
        isGranted,
        category: typeof feat === 'object' ? (feat.category || feat.type || 'Trait') : 'Trait',
        modifiers: Array.isArray(feat?.modifiers) ? feat.modifiers : []
      };
    };

    const seenNames = new Set();
    const addUnique = (list, item) => {
      if (!item) return;
      const key = normalizeTraitLookupKey(item.name) || String(item.name || '').toLowerCase().trim();
      if (key && !seenNames.has(key)) {
        seenNames.add(key);
        list.push(item);
      }
    };

    // 1. Species Pillar
    const speciesList = [];
    if (specObj) {
      const inherentList = getInherentSpeciesTraits(specObj);
      inherentList.forEach(t => {
        const canonical = formatSpeciesTrait(t, specObj);
        if (canonical) {
          addUnique(speciesList, {
            id: canonical.id || String(t),
            name: canonical.name || String(t),
            description: canonical.tooltip?.description || 'Inherent species trait.',
            rules: canonical.tooltip?.rules || '',
            source: 'Species Inherent',
            cp: 0,
            isGranted: true,
            category: 'Species Trait',
            modifiers: []
          });
        }
      });
    }
    const speciesAlloc = characterData.speciesAllocations?.traits || [];
    speciesAlloc.forEach(t => addUnique(speciesList, normalizeTrait(t, 'Species', false)));
    (characterData.speciesAllocations?.features || []).forEach(f => addUnique(speciesList, normalizeTrait(f, 'Species', false)));

    // 2. Occupation Pillar
    const occuList = [];
    const occuAlloc = characterData.occuAllocations?.traits || [];
    occuAlloc.forEach(t => addUnique(occuList, normalizeTrait(t, 'Occupation', false)));
    (characterData.occuAllocations?.features || []).forEach(f => addUnique(occuList, normalizeTrait(f, 'Occupation', false)));

    // 3. Origin Pillar
    const originList = [];
    const originAlloc = characterData.originAllocations?.traits || [];
    originAlloc.forEach(t => addUnique(originList, normalizeTrait(t, 'Origin', false)));
    (characterData.originAllocations?.features || []).forEach(f => addUnique(originList, normalizeTrait(f, 'Origin', false)));

    // 4. Faction Pillar
    const factionList = [];
    const factionAlloc = characterData.factionAllocations?.traits || [];
    factionAlloc.forEach(t => addUnique(factionList, normalizeTrait(t, 'Faction', false)));
    (characterData.factionAllocations?.features || []).forEach(f => addUnique(factionList, normalizeTrait(f, 'Faction', false)));

    // Sort characterData.traits into pillars or general
    const rawTraits = Array.isArray(characterData.traits) ? characterData.traits : [];
    rawTraits.forEach(t => {
      const src = (typeof t === 'object' ? (t.source || t.columnCategory || t.category || '') : '').toLowerCase();
      if (src.includes('species')) {
        addUnique(speciesList, normalizeTrait(t, 'Species', false));
      } else if (src.includes('occu')) {
        addUnique(occuList, normalizeTrait(t, 'Occupation', false));
      } else if (src.includes('origin')) {
        addUnique(originList, normalizeTrait(t, 'Origin', false));
      } else if (src.includes('faction')) {
        addUnique(factionList, normalizeTrait(t, 'Faction', false));
      }
    });

    // General Features
    const generalList = [];
    (Array.isArray(characterData.features) ? characterData.features : []).forEach(f => {
      const isAwakened = typeof f === 'object' && (f.source?.toLowerCase().includes('awakened') || (f.name || '').toLowerCase().startsWith('awakened:'));
      if (!isAwakened) {
        const norm = normalizeTrait(f, 'Purchased Feature', false);
        if (norm) {
          const key = String(norm.name || '').toLowerCase().trim();
          if (!seenNames.has(key)) {
            seenNames.add(key);
            generalList.push(norm);
          }
        }
      }
    });
    rawTraits.forEach(t => {
      const norm = normalizeTrait(t, 'General Trait', false);
      if (norm) {
        const key = String(norm.name || '').toLowerCase().trim();
        if (!seenNames.has(key)) {
          seenNames.add(key);
          generalList.push(norm);
        }
      }
    });

    // ONLY SHOW PILLAR IF PILLAR IS CHOSEN AND HAS AT LEAST 1 ENTRY
    const pillars = [
      {
        id: 'species',
        title: 'Species Traits',
        pillarName: speciesName,
        icon: '🧬',
        color: 'emerald',
        traits: speciesList.sort((a, b) => (b.isGranted ? 1 : 0) - (a.isGranted ? 1 : 0) || a.name.localeCompare(b.name))
      },
      {
        id: 'occupation',
        title: 'Occupation Traits',
        pillarName: occuName,
        icon: '💼',
        color: 'cyan',
        traits: occuList.sort((a, b) => (b.isGranted ? 1 : 0) - (a.isGranted ? 1 : 0) || a.name.localeCompare(b.name))
      },
      {
        id: 'origin',
        title: 'Origin Traits',
        pillarName: originName,
        icon: '🌍',
        color: 'amber',
        traits: originList.sort((a, b) => (b.isGranted ? 1 : 0) - (a.isGranted ? 1 : 0) || a.name.localeCompare(b.name))
      },
      {
        id: 'faction',
        title: 'Faction Traits',
        pillarName: factionName,
        icon: '🏛️',
        color: 'purple',
        traits: factionList.sort((a, b) => (b.isGranted ? 1 : 0) - (a.isGranted ? 1 : 0) || a.name.localeCompare(b.name))
      }
    ].filter(p => Boolean(p.pillarName && p.traits.length > 0));

    const totalTraitsCount = pillars.reduce((sum, p) => sum + p.traits.length, 0) + generalList.length;

    return {
      pillars,
      generalList,
      totalTraitsCount
    };
  }, [speciesName, occuName, originName, factionName, characterData]);

  // Metaphysics: Awakened Disciplines & Invocations
  const awakenedDisciplines = useMemo(() => {
    if (!Array.isArray(characterData.awakened)) return [];
    return characterData.awakened.filter(Boolean).map(awk => (
      typeof awk === 'object' ? awk : { name: String(awk) }
    ));
  }, [characterData.awakened]);

  const invocationsList = useMemo(() => {
    if (!Array.isArray(characterData.invocations)) return [];
    return characterData.invocations.filter(Boolean).map((inv, idx) => {
      const obj = typeof inv === 'object' ? inv : { name: String(inv) };
      const metaInfo = resolveMetaSkillForInvocation(obj);
      const baseSkillId = obj.baseSkillId || metaInfo?.baseSkillId || 'meta-attune';
      const metaSkillBonus = getEffectiveSkillBonus(baseSkillId, characterData, computedModifiers);
      const rank = parseInt(obj.rank || obj.level || 1, 10) || 1;
      const mod = parseInt(obj.mod || 0, 10) || 0;
      const total = attrWis + metaSkillBonus + rank + mod;
      return {
        id: obj.id || `inv_${idx}`,
        name: obj.name || obj.title || 'Invocation',
        discipline: obj.discipline || metaInfo?.discipline || 'Metaphysics',
        subSkill: obj.subSkill || metaInfo?.subSkill || '',
        baseDC: obj.baseDC || 15,
        total,
        rank,
        desc: obj.description || obj.desc || ''
      };
    });
  }, [characterData, computedModifiers, attrWis]);

  // Augmentations & Cyberware
  const augmentationsList = useMemo(() => {
    const list = [];
    const seen = new Set();
    const addAug = (aug) => {
      if (!aug) return;
      const name = typeof aug === 'object' ? (aug.name || aug.title || '') : String(aug);
      if (!name || seen.has(name.toLowerCase())) return;
      seen.add(name.toLowerCase());
      list.push(typeof aug === 'object' ? aug : { name, type: 'Chassis Cyberware' });
    };

    if (Array.isArray(characterData.augmentations)) {
      characterData.augmentations.forEach(addAug);
    }
    if (Array.isArray(characterData['property-augmentations'])) {
      characterData['property-augmentations'].forEach(addAug);
    }
    list.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    return list;
  }, [characterData.augmentations, characterData['property-augmentations']]);

  // Consolidate Features, Metaphysics, and Augmentations into unified Aspects list
  const allAspects = useMemo(() => {
    const list = [];
    // 1. Pillar Traits
    pillarTraitsData.pillars.forEach(p => {
      p.traits.forEach(t => {
        list.push({
          ...t,
          subfeature: 'traits',
          pillarId: p.id,
          pillarTitle: p.title,
          aspectType: `${p.pillarName} ${t.isGranted ? '[Granted]' : '[Chosen]'}`
        });
      });
    });
    // General Features
    pillarTraitsData.generalList.forEach(t => {
      list.push({
        ...t,
        subfeature: 'traits',
        pillarId: 'general',
        pillarTitle: 'General Features',
        aspectType: 'Purchased Feature'
      });
    });
    // 2. Awakened Disciplines
    awakenedDisciplines.forEach((awk, idx) => {
      list.push({
        id: `awk_${idx}`,
        name: awk.name || 'Awakened Discipline',
        category: 'Awakened Domain',
        source: 'Metaphysics',
        description: awk.description || awk.desc || 'Awakened discipline resonance.',
        subfeature: 'metaphysics',
        aspectType: 'Awakened Domain'
      });
    });
    // 3. Learned Invocations
    invocationsList.forEach(inv => {
      list.push({
        id: inv.id,
        name: inv.name,
        category: inv.discipline || 'Metaphysics',
        source: 'Invocation',
        description: inv.desc || `Rank ${inv.rank} Invocation. Base Target DC ${inv.baseDC}.`,
        subfeature: 'metaphysics',
        aspectType: 'Learned Invocation',
        baseDC: inv.baseDC,
        total: inv.total,
        rank: inv.rank,
        discipline: inv.discipline
      });
    });
    // 4. Augmentations
    augmentationsList.forEach((aug, idx) => {
      list.push({
        id: aug.id || `aug_${idx}`,
        name: aug.name || `Augmentation #${idx + 1}`,
        category: aug.type || 'Chassis Cyberware',
        source: 'Augmentation',
        description: aug.description || aug.desc || aug.summary || 'Cybernetic / synthetic enhancement installed.',
        subfeature: 'augmentations',
        aspectType: 'Installed Augmentation',
        tl: aug.tl || null,
        cost: aug.cost || null
      });
    });
    return list;
  }, [pillarTraitsData, awakenedDisciplines, invocationsList, augmentationsList]);

  const aspectCounts = useMemo(() => ({
    all: allAspects.length,
    traits: pillarTraitsData.totalTraitsCount,
    metaphysics: awakenedDisciplines.length + invocationsList.length,
    augmentations: augmentationsList.length
  }), [allAspects.length, pillarTraitsData.totalTraitsCount, awakenedDisciplines.length, invocationsList.length, augmentationsList.length]);

  const filteredAspects = useMemo(() => {
    return allAspects.filter(item => {
      if (aspectFilter !== 'all' && item.subfeature !== aspectFilter) {
        return false;
      }
      if (aspectSearchQuery) {
        const q = aspectSearchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesDesc = (item.description || '').toLowerCase().includes(q);
        const matchesCategory = (item.category || '').toLowerCase().includes(q);
        const matchesSource = (item.source || '').toLowerCase().includes(q);
        return matchesName || matchesDesc || matchesCategory || matchesSource;
      }
      return true;
    });
  }, [allAspects, aspectFilter, aspectSearchQuery]);

  // Property & Equipment Catalog Aggregation
  const getArray = useCallback((key, altKey) => {
    let val = characterData[key];
    if (!val && altKey) val = characterData[altKey];
    if (Array.isArray(val)) return val;
    if (typeof val === 'string' && val.trim()) {
      try {
        const parsed = JSON.parse(val);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }
    return [];
  }, [characterData]);

  const propertyCatalog = useMemo(() => {
    const rawCategories = [
      {
        id: 'weaponry',
        name: 'Weaponry',
        icon: '⚔️',
        color: 'amber',
        items: [...getArray('weapons', 'weaponry'), ...getArray('property-weaponry')]
      },
      {
        id: 'armoring',
        name: 'Armoring',
        icon: '🛡️',
        color: 'emerald',
        items: [...getArray('armoring', 'armor'), ...getArray('property-armoring')]
      },
      {
        id: 'gear',
        name: 'Gear & Equipment',
        icon: '🎒',
        color: 'cyan',
        items: [...getArray('gear', 'equipment'), ...getArray('property-gear')]
      },
      {
        id: 'mecha',
        name: 'Vehicles, Mechs & Drones',
        icon: '🤖',
        color: 'purple',
        items: [...getArray('mecha', 'mech'), ...getArray('property-mech')]
      },
      {
        id: 'architecture',
        name: 'Architecture & Real Estate',
        icon: '🏛️',
        color: 'blue',
        items: [...getArray('architecture', 'structures'), ...getArray('property-architecture')]
      },
      {
        id: 'other',
        name: 'Valuables & Misc',
        icon: '📦',
        color: 'slate',
        items: [...getArray('other', 'misc'), ...getArray('property-other')]
      }
    ];

    const categories = rawCategories.map(cat => {
      const seen = new Set();
      const cleanItems = [];
      cat.items.forEach((raw, idx) => {
        if (!raw) return;
        const itemObj = typeof raw === 'object' ? raw : { name: String(raw) };
        const name = itemObj.name || itemObj.title || itemObj.label || `Item #${idx + 1}`;
        const key = `${name.toLowerCase()}_${itemObj.id || idx}`;
        if (!seen.has(key)) {
          seen.add(key);
          cleanItems.push({
            id: itemObj.id || `prop_${cat.id}_${idx}`,
            name,
            qty: parseInt(itemObj.qty ?? itemObj.quantity ?? 1, 10) || 1,
            weight: parseFloat(itemObj.weight ?? itemObj.wt ?? itemObj.mass ?? 0) || 0,
            tl: itemObj.tl || itemObj.techLevel || null,
            cost: itemObj.cost || itemObj.price || null,
            category: cat.name,
            categoryId: cat.id,
            damage: itemObj.damage || itemObj.damageExpr || null,
            attackMod: parseInt(itemObj.attackMod || itemObj.mod || 0, 10),
            armorDr: itemObj.armor || itemObj.dr || itemObj.defense || null,
            range: itemObj.range || null,
            desc: itemObj.description || itemObj.desc || itemObj.effect || itemObj.summary || '',
            properties: itemObj.properties || itemObj.tags || []
          });
        }
      });
      return {
        ...cat,
        items: cleanItems
      };
    }).filter(cat => cat.items.length > 0);

    const allItems = categories.flatMap(c => c.items);
    return {
      categories,
      allItems
    };
  }, [getArray]);

  // Carried weight vs capacity
  const carriedWeight = useMemo(() => {
    const portableCats = ['weaponry', 'armoring', 'gear', 'other'];
    return Math.round(
      propertyCatalog.categories
        .filter(c => portableCats.includes(c.id))
        .flatMap(c => c.items)
        .reduce((sum, item) => sum + (item.weight * item.qty), 0) * 10
    ) / 10;
  }, [propertyCatalog]);

  const baseMaxCapacity = (Math.max(0, attrStr) + 2) * 50;
  const maxCapacity = scaleCarryingCapacity(baseMaxCapacity, sizeKey);
  const lightCapacity = Math.round(maxCapacity * 0.5);
  const isOverburdened = carriedWeight > maxCapacity;
  const isEncumbered = carriedWeight > lightCapacity && !isOverburdened;

  // Collapsible category toggles
  const toggleCategory = useCallback((catId) => {
    setOpenCategories(prev => ({
      ...prev,
      [catId]: !prev[catId]
    }));
  }, []);

  const toggleAllCategories = useCallback((expand) => {
    setOpenCategories(prev => {
      const next = { ...prev };
      propertyCatalog.categories.forEach(cat => {
        next[cat.id] = expand;
      });
      return next;
    });
  }, [propertyCatalog.categories]);

  // Horizontal Navigation Tabs (Aspects consolidates Traits, Metaphysics, and Augmentations)
  const sideTabs = useMemo(() => [
    { id: 'all', label: 'All Cockpit', icon: <Layers size={13} className="shrink-0" /> },
    { id: 'vitals', label: isSynthetic ? 'Structure & Rest' : 'Vitals & Rest', icon: isSynthetic ? <Cpu size={13} className="shrink-0" /> : <Heart size={13} className="shrink-0" /> },
    { id: 'combat', label: 'Combat', icon: <Crosshair size={13} className="shrink-0" />, badge: weaponsList.length },
    { id: 'aspects', label: 'Aspects', icon: <Sparkles size={13} className="shrink-0" />, badge: aspectCounts.all },
    { id: 'skills', label: 'Skills', icon: <Dices size={13} className="shrink-0" />, badge: trainedSkillsByGroup.reduce((acc, g) => acc + g.skills.length, 0) },
    { id: 'property', label: 'Property', icon: <Briefcase size={13} className="shrink-0" />, badge: propertyCatalog.allItems.length }
  ], [isSynthetic, weaponsList.length, aspectCounts.all, trainedSkillsByGroup, propertyCatalog.allItems.length]);

  // Handlers
  const handleApplyDamageSubmit = async () => {
    const amt = parseInt(damageInput, 10);
    if (!amt || amt <= 0) return;

    if (isSynthetic && (damageType === 'nonlethal')) {
      AudioService.playCombatHit(false);
      setTriageFeedback(`🤖 Chassis is IMMUNE to non-lethal fatigue damage! Suffered 0 SP loss.`);
      return;
    }

    const charId = characterData['character-doc-id'] || characterData.id;
    const res = await applyCharacterDamage(charId, {
      incomingDamage: amt,
      isNonLethal: damageType === 'nonlethal' || damageType === 'kinetic',
      isCritical: damageType === 'crit',
      isConcussive: damageType === 'concussive',
      isDirectHealth: damageType === 'direct_health',
      isDirectVitality: damageType === 'direct_vit',
      attemptedReduction: applyToughnessSoak
    });

    AudioService.playCombatHit(damageType === 'crit');
    if (res) {
      setLocalVitalsOverride(prev => ({
        ...prev,
        current_vitality: isSynthetic ? prev.current_vitality : res.newVitality,
        current_health: isSynthetic ? prev.current_health : res.newHealth,
        current_structure: isSynthetic ? res.newStructure : prev.current_structure,
        is_at_deaths_door: res.atDeathsDoor,
        death_clock: res.deathClock,
        is_dead: res.dead,
        is_comatose: res.comatose,
        is_stabilized: res.atDeathsDoor ? false : prev.is_stabilized
      }));
      if (isSynthetic) {
        setTriageFeedback(`Chassis suffered ${amt} ${damageType} damage: -${res.structureDamage || res.netDamage || amt} SP. (Structure: ${res.newStructure}/${maxStructure} SP).`);
      } else {
        const vDmg = res.vitalityDamage !== undefined ? res.vitalityDamage : Math.max(0, curVitality - res.newVitality);
        const hDmg = res.healthDamage !== undefined ? res.healthDamage : Math.max(0, curHealth - res.newHealth);
        const soaked = res.damageAbsorbed || res.damageSoaked || 0;
        setTriageFeedback(`Suffered ${amt} ${damageType} damage: -${vDmg} VIT, -${hDmg} HP.${soaked > 0 ? ` (Soaked ${soaked} DR).` : ''}`);
      }
    }
  };

  const handleApplyHealSubmit = async () => {
    const pts = parseInt(healInput, 10);
    if (!pts || pts <= 0) return;
    const charId = characterData['character-doc-id'] || characterData.id;

    if (isSynthetic) {
      const nextStruct = Math.min(maxStructure, (curStructure || 0) + pts);
      if (updateCharacterStructure) await updateCharacterStructure(charId, nextStruct);
      setLocalVitalsOverride(prev => ({
        ...prev,
        current_structure: nextStruct,
        is_dead: nextStruct > 0 ? false : prev.is_dead,
        is_at_deaths_door: nextStruct > 0 ? false : prev.is_at_deaths_door,
        is_stabilized: nextStruct > 0 ? false : prev.is_stabilized,
        death_clock: nextStruct > 0 ? null : prev.death_clock
      }));
      setTriageFeedback(`Repaired +${pts} Chassis Structure (${nextStruct}/${maxStructure} SP)`);
      AudioService.playPointSpendSound();
      toast({
        type: 'success',
        title: 'Chassis Repaired',
        message: `+${pts} SP restored (${nextStruct}/${maxStructure} SP).`
      });
      return;
    }

    // Biological targets
    let nextHp = curHealth || 0;
    let nextVit = curVitality || 0;
    let hpHealed = 0;
    let vitHealed = 0;

    if (healTarget === 'smart') {
      const hpDeficit = Math.max(0, maxHealth - nextHp);
      hpHealed = Math.min(hpDeficit, pts);
      nextHp += hpHealed;
      const rem = pts - hpHealed;
      if (rem > 0) {
        const vitDeficit = Math.max(0, maxVitality - nextVit);
        vitHealed = Math.min(vitDeficit, rem);
        nextVit += vitHealed;
      }
    } else if (healTarget === 'health') {
      const hpDeficit = Math.max(0, maxHealth - nextHp);
      hpHealed = Math.min(hpDeficit, pts);
      nextHp += hpHealed;
    } else if (healTarget === 'vitality') {
      const vitDeficit = Math.max(0, maxVitality - nextVit);
      vitHealed = Math.min(vitDeficit, pts);
      nextVit += vitHealed;
    }

    if (hpHealed > 0 && updateCharacterHealth) {
      await updateCharacterHealth(charId, nextHp);
    }
    if (vitHealed > 0 && updateCharacterVitality) {
      await updateCharacterVitality(charId, nextVit);
    }

    const isNowConscious = nextHp > 0;
    setLocalVitalsOverride(prev => ({
      ...prev,
      current_health: nextHp,
      current_vitality: nextVit,
      is_dead: isNowConscious ? false : prev.is_dead,
      is_at_deaths_door: isNowConscious ? false : prev.is_at_deaths_door,
      is_stabilized: isNowConscious ? false : prev.is_stabilized,
      death_clock: isNowConscious ? null : prev.death_clock
    }));

    const details = [];
    if (hpHealed > 0) details.push(`+${hpHealed} HP`);
    if (vitHealed > 0) details.push(`+${vitHealed} VIT`);
    setTriageFeedback(`Field Healing applied: ${details.join(', ') || '0'} (Health: ${nextHp}/${maxHealth}, Vitality: ${nextVit}/${maxVitality})`);
    AudioService.playPointSpendSound();
    toast({
      type: 'success',
      title: 'Healing Applied',
      message: `${details.join(' & ') || '0 healed'}. Persona vitals updated.`
    });
  };

  const handleFullRestore = async () => {
    const charId = characterData['character-doc-id'] || characterData.id;

    if (isSynthetic) {
      if (updateCharacterStructure) await updateCharacterStructure(charId, maxStructure);
      setLocalVitalsOverride(prev => ({
        ...prev,
        current_structure: maxStructure,
        is_dead: false,
        is_at_deaths_door: false,
        is_stabilized: false,
        death_clock: null
      }));
      setTriageFeedback(`Full Chassis Restoration: 100% Structure restored (${maxStructure}/${maxStructure} SP).`);
    } else {
      if (updateCharacterHealth) await updateCharacterHealth(charId, maxHealth);
      if (updateCharacterVitality) await updateCharacterVitality(charId, maxVitality);
      setLocalVitalsOverride(prev => ({
        ...prev,
        current_health: maxHealth,
        current_vitality: maxVitality,
        is_dead: false,
        is_at_deaths_door: false,
        is_stabilized: false,
        death_clock: null
      }));
      setTriageFeedback(`Full Vitals Restored: 100% Health (${maxHealth}/${maxHealth}) & Vitality (${maxVitality}/${maxVitality}).`);
    }

    AudioService.playCriticalChime(true);
    toast({
      type: 'success',
      title: isSynthetic ? 'Chassis Fully Restored' : 'Vitals Fully Restored',
      message: 'All vital tracks replenished to maximum.'
    });
  };

  const handleQuickHeal = (amount, target = 'vitality') => {
    const pts = parseInt(amount, 10);
    if (!pts || pts <= 0) return;
    const charId = characterData['character-doc-id'] || characterData.id;

    if (isSynthetic) {
      const next = Math.min(maxStructure, (curStructure || 0) + pts);
      if (updateCharacterStructure) updateCharacterStructure(charId, next);
      if (next > 0) {
        setLocalVitalsOverride(prev => ({
          ...prev,
          current_structure: next,
          is_dead: false,
          is_at_deaths_door: false,
          is_stabilized: false,
          death_clock: null
        }));
      }
      setTriageFeedback(`Repaired +${pts} Structure (${next}/${maxStructure} SP)`);
    } else {
      if (target === 'vitality') {
        const next = Math.min(maxVitality, (curVitality || 0) + pts);
        if (updateCharacterVitality) updateCharacterVitality(charId, next);
        setLocalVitalsOverride(prev => ({
          ...prev,
          current_vitality: next
        }));
        setTriageFeedback(`Healed +${pts} Vitality (${next}/${maxVitality})`);
      } else {
        const next = Math.min(maxHealth, (curHealth || 0) + pts);
        if (updateCharacterHealth) updateCharacterHealth(charId, next);
        if (next > 0) {
          setLocalVitalsOverride(prev => ({
            ...prev,
            current_health: next,
            is_dead: false,
            is_at_deaths_door: false,
            is_stabilized: false,
            death_clock: null
          }));
        }
        setTriageFeedback(`Healed +${pts} Health (${next}/${maxHealth})`);
      }
    }
    AudioService.playPointSpendSound();
  };

  const handleStabilizePersona = async () => {
    const charId = characterData['character-doc-id'] || characterData.id;

    // Instant optimistic UI update
    setLocalVitalsOverride(prev => ({
      ...prev,
      is_stabilized: true,
      is_at_deaths_door: false,
      is_comatose: false,
      death_clock: null
    }));

    if (stabilizeCharacter) {
      await stabilizeCharacter(charId, { hasHealingEffect: true, isMedicineSuccess: true, force: true });
    }

    AudioService.playCriticalChime(true);
    toast({
      type: 'success',
      title: isSynthetic ? 'Unit Stabilized' : 'Persona Stabilized',
      message: isSynthetic 
        ? 'Emergency stabilization successful. Chassis shutdown stabilized.' 
        : 'Persona successfully stabilized. Death clock halted.'
    });
  };

  const handleAdvanceDeathTurn = async () => {
    const charId = characterData['character-doc-id'] || characterData.id;
    const currentClock = characterData.death_clock !== undefined && characterData.death_clock !== null 
      ? Number(characterData.death_clock) 
      : Math.max(1, attrSta);
    const nextClock = Math.max(0, currentClock - 1);
    const willDie = nextClock <= 0;

    // Instant optimistic UI update
    setLocalVitalsOverride(prev => ({
      ...prev,
      death_clock: nextClock,
      is_dead: willDie,
      is_at_deaths_door: !willDie
    }));

    if (advanceCharacterDeathTurn) {
      await advanceCharacterDeathTurn(charId);
    }

    if (willDie) {
      AudioService.playCriticalChime(false);
      toast({
        type: 'danger',
        title: isSynthetic ? 'Unit Destroyed' : 'Persona Perished',
        message: 'Death clock reached 0 rounds. Persona has succumbed to trauma.'
      });
    } else {
      AudioService.playDiceRollSound();
      toast({
        type: 'warning',
        title: 'Turn Advanced',
        message: `Death clock advanced by 1 turn. ${nextClock} round${nextClock === 1 ? '' : 's'} remaining.`
      });
    }
  };

  const handleRevivifyPersona = async () => {
    const charId = characterData['character-doc-id'] || characterData.id;

    // Instant optimistic UI update
    setLocalVitalsOverride(prev => ({
      ...prev,
      is_dead: false,
      is_at_deaths_door: false,
      is_stabilized: true,
      death_clock: null,
      current_health: isSynthetic ? 0 : 1,
      current_structure: isSynthetic ? 1 : prev.current_structure
    }));

    if (revivifyCharacter) {
      await revivifyCharacter(charId, { revivedHealth: 1 });
    }

    AudioService.playCriticalChime(true);
    toast({
      type: 'success',
      title: isSynthetic ? 'Chassis Reconstructed' : 'Persona Revivified',
      message: 'Persona revived with 1 HP. Note: The High Cost of Dying rules apply (-5 AP Debt).'
    });
  };

  const handleExecuteRest = async (type = 'light') => {
    const charId = characterData['character-doc-id'] || characterData.id;
    if (type === 'light' && lightRestsToday >= maxLightRests) {
      toast({ type: 'warning', text: "Exceeded maximum Light Rests (4/day). Persona requires a Full Rest to recharge." });
      return;
    }

    if (type === 'light' && isMinimalRestSpecies) {
      // Minimal Rest species (Synthetic, Fae, Insect) gain Full Rest recovery from a Light Rest!
      if (isSynthetic) {
        if (updateCharacterStructure) updateCharacterStructure(charId, maxStructure);
      } else {
        if (updateCharacterVitality) updateCharacterVitality(charId, maxVitality);
      }
      const nextRests = Math.min(maxLightRests, lightRestsToday + 1);
      if (folioIdentity.setCharacterData) {
        folioIdentity.setCharacterData(prev => ({ ...prev, light_rests_today: nextRests }));
      }
      AudioService.playCriticalChime(true);
      setTriageFeedback(`⚡ Minimal Rest Profile (${speciesRestProfile.subType}): Diagnostic Light Rest completed! Vitals restored to 100% (+full recovery). Used ${nextRests}/${maxLightRests} daily cycles.`);
      return;
    }

    const res = await takeCharacterRest(charId, { restType: type });
    if (res?.success) {
      AudioService.playCriticalChime(true);
      if (type === 'full') {
        if (isSynthetic && updateCharacterStructure) updateCharacterStructure(charId, maxStructure);
        setTriageFeedback(`${isSynthetic ? 'Full Shipyard Overhaul' : 'Full Rest'} (6–8h) completed. 100% Vitals & Essence restored, Exhaustion cleared, daily rest cycles reset to 0.`);
      } else {
        setTriageFeedback(`${isSynthetic ? 'Quick diagnostic cycle' : 'Light Rest'} completed (+${res.vitalityRecovered || 5} recovery, +${keyAbilityMod} Essence). Used ${res.newLightRestsToday}/${maxLightRests} daily cycles.`);
      }
    }
  };

  const handleSecondWind = async () => {
    const charId = characterData['character-doc-id'] || characterData.id;
    if (curKarma < 1) {
      toast({ type: 'warning', text: "Insufficient Karma Points. Second Wind requires 1 Karma Point." });
      return;
    }

    // Spend 1 Karma
    if (spendKarma) {
      await spendKarma(charId, 1, 'Second Wind');
    } else if (updateCharacterKarma) {
      await updateCharacterKarma(charId, curKarma - 1);
    }

    // Execute instant recovery without downtime
    if (isSynthetic) {
      const missingSP = Math.max(0, maxStructure - (curStructure || 0));
      const recoveryAmt = Math.max(10, Math.ceil(maxStructure * 0.5));
      const nextSP = Math.min(maxStructure, (curStructure || 0) + recoveryAmt);
      if (updateCharacterStructure) updateCharacterStructure(charId, nextSP);
      setTriageFeedback(`⚡ Second Wind (1 Karma spent): 1 min internal focus restored +${nextSP - curStructure} SP (${nextSP}/${maxStructure} SP) with 0 downtime.`);
    } else {
      const missingVit = Math.max(0, maxVitality - (curVitality || 0));
      const recoveryAmt = Math.max(10, Math.ceil(maxVitality * 0.5));
      const nextVit = Math.min(maxVitality, (curVitality || 0) + recoveryAmt);
      if (updateCharacterVitality) updateCharacterVitality(charId, nextVit);
      setTriageFeedback(`⚡ Second Wind (1 Karma spent): 1 min internal focus recovered +${nextVit - curVitality} Vitality (${nextVit}/${maxVitality}) with 0 downtime.`);
    }
    AudioService.playCriticalChime(true);
  };

  // Unified Interactive Dice Rolling Pipeline (applies LAW-45 successive action penalty on checks)
  const handleExecuteTacticalRoll = useCallback((label, modifier, customExpression = null) => {
    const charName = characterData['char-name'] || characterData.name || 'Persona';
    const isDamageRoll = label.includes('Damage');
    const actionPen = (!isDamageRoll && !customExpression) ? activeActionPenalty : 0;
    const modNum = (parseInt(modifier, 10) || 0) + actionPen;
    const expr = customExpression || `2d10${modNum !== 0 ? (modNum > 0 ? `+${modNum}` : `${modNum}`) : ''}`;
    const effectiveLabel = actionPen < 0 ? `${label} [Action ${successiveActionStep} ${actionPen}]` : label;

    const result = rollDice(expr, { characterName: charName, label: effectiveLabel });

    AudioService.playDiceRollSound();
    if (result.isCritSuccess) AudioService.playCriticalChime(true);
    if (result.isCritFail) AudioService.playCriticalChime(false);

    setLatestTacticalRoll({
      label,
      total: result.total,
      expression: expr,
      rolls: result.rolls,
      modifier: modNum,
      isCrit: result.isCritSuccess,
      isFumble: result.isCritFail,
      timestamp: Date.now()
    });

    if (label.includes('Damage')) {
      setLatestDamageResult({
        weaponName: label.replace(' Damage', ''),
        expression: expr,
        total: result.total,
        rolls: result.rolls
      });
    }

    if (openDiceRoller) {
      openDiceRoller({
        label,
        baseModifier: modNum,
        expression: expr,
        rollMode: 'normal',
        characterName: charName,
        personaId: characterData['character-doc-id'] || characterData.id,
        autoRoll: false
      });
    }

    window.dispatchEvent(new CustomEvent('vtt-trigger-floating-text', {
      detail: {
        text: `${charName}: ${label} [${result.total}]`,
        type: result.isCritSuccess ? 'critical' : result.isCritFail ? 'crit_fail' : 'damage'
      }
    }));

    window.dispatchEvent(new CustomEvent('vtt-tactical-roll', {
      detail: {
        characterName: charName,
        label,
        total: result.total,
        expression: expr,
        rolls: result.rolls,
        isCrit: result.isCritSuccess,
        isFumble: result.isCritFail
      }
    }));
  }, [characterData, openDiceRoller, activeActionPenalty, successiveActionStep]);

  const handleRollCheck = (label, modifier) => {
    handleExecuteTacticalRoll(label, modifier);
  };

  const handleRollWeaponDamage = (weapon) => {
    const rawExpr = weapon.damage || '1d10';
    const expr = sanitizeDiceExpression(rawExpr);
    handleExecuteTacticalRoll(`${weapon.name} Damage`, 0, expr);
  };

  return (
    <div className={`space-y-4 font-sans select-none ${isModal ? 'p-1' : 'pb-20'}`}>
      {/* 1. Tactical Cockpit Header Banner */}
      <TacticalHeaderBanner
      atDeathsDoor={atDeathsDoor}
      characterData={characterData}
      folio={folioIdentity}
      isDead={isDead}
      isIncapacitated={isIncapacitated}
      isLocked={isLocked}
      isModal={isModal}
      isPreview={isPreview}
      isStabilized={isStabilized}
      isSynthetic={isSynthetic}
      lockPersona={lockPersona}
      onClose={onClose}
      onLockSheet={onLockSheet}
      onSwitchToBuilder={onSwitchToBuilder}
      stabilityCurrent={stabilityCurrent}
      stabilityMax={stabilityMax}
      unlockPersona={unlockPersona}
    />

      {/* 2. Live Tactical Roll HUD Result Banner */}
      {latestTacticalRoll && (
        <div className={`p-2.5 px-4 rounded-xl border flex items-center justify-between gap-2 backdrop-blur-md shadow-lg transition-all animate-in fade-in duration-200 ${
          latestTacticalRoll.isCrit 
            ? 'bg-amber-950/80 border-amber-400/80 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.25)]' 
            : latestTacticalRoll.isFumble 
            ? 'bg-red-950/80 border-red-500 text-red-200 shadow-[0_0_15px_rgba(239,68,68,0.25)]' 
            : 'bg-cyan-950/70 border-cyan-500/60 text-cyan-200'
        }`}>
          <div className="flex items-center gap-2 text-xs font-mono min-w-0">
            <Dices size={16} className={latestTacticalRoll.isCrit ? 'text-amber-400 animate-spin shrink-0' : 'text-cyan-400 shrink-0'} />
            <div className="truncate">
              <span className="font-bold text-slate-100">{latestTacticalRoll.label}:</span>{' '}
              <span className="text-white font-bold text-sm bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700 ml-1">
                {latestTacticalRoll.total}
              </span>{' '}
              <span className="text-slate-400 text-[11px] ml-1">
                ({latestTacticalRoll.expression} &bull; Rolls: [{latestTacticalRoll.rolls?.map(r => r.value ?? r).join(', ')}])
              </span>
            </div>
            {latestTacticalRoll.isCrit && (
              <span className="px-2 py-0.5 rounded bg-amber-400 text-black text-[9.5px] font-bold uppercase tracking-wider shrink-0 shadow">
                CRITICAL SUCCESS!
              </span>
            )}
            {latestTacticalRoll.isFumble && (
              <span className="px-2 py-0.5 rounded bg-red-600 text-white text-[9.5px] font-bold uppercase tracking-wider shrink-0 shadow">
                FUMBLE!
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setLatestTacticalRoll(null)}
            className="text-slate-400 hover:text-white text-xs font-bold leading-none p-1 shrink-0 cursor-pointer"
            title="Dismiss Roll Banner"
          >
            ×
          </button>
        </div>
      )}

      {/* 2B. v6.310 Tactical Action & Mitigation Bar (LAW-45 7-Action Line • LAW-51 Force Field MP • LAW-54 Overchannel Burn) */}
      <div className="bg-slate-900/85 border border-slate-800 rounded-xl p-2.5 sm:p-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 text-[10px] font-mono">
        {/* LAW-45 7-Action Successive Line Stepper */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-cyan-400 font-bold uppercase tracking-wider mr-1">LAW-45 Actions:</span>
          {LAW45_ACTION_STEPS.map(item => (
            <button
              key={item.step}
              type="button"
              onClick={() => setSuccessiveActionStep(item.step)}
              title={`Action #${item.step} (${item.pen}): Requires Effective Rank ${item.gate}`}
              className={`px-2 py-0.5 rounded border font-bold cursor-pointer transition-colors ${
                successiveActionStep === item.step
                  ? 'bg-cyan-950 border-cyan-400 text-cyan-200 ring-1 ring-cyan-400/60'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.label}{item.step >= 3 ? ` [${item.gate}]` : ''}
            </button>
          ))}
          {successiveActionStep > 1 && (
            <button
              type="button"
              onClick={() => setSuccessiveActionStep(1)}
              className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 font-bold cursor-pointer"
            >
              Reset Round
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* LAW-51 Force Field MP Tracker */}
          {(forceFieldDR > 0 || showFieldControls) ? (
            <div className="flex items-center gap-1.5 bg-slate-950 border border-cyan-900/70 px-2 py-1 rounded-lg">
              <Shield size={11} className="text-cyan-400" />
              <span className="text-cyan-300 font-bold">Field DR {forceFieldDR}:</span>
              <span className="text-slate-200 font-bold">{currentForceFieldMP}/{forceFieldMaxMP} MP</span>
              <button
                type="button"
                onClick={() => handleAdjustForceFieldMP(-5)}
                className="px-1.5 py-0.5 rounded bg-slate-900 hover:bg-rose-950 border border-slate-700 text-rose-300 cursor-pointer"
                title="Spend 5 Matrix Points"
              >
                -5
              </button>
              <button
                type="button"
                onClick={() => handleAdjustForceFieldMP(5)}
                className="px-1.5 py-0.5 rounded bg-slate-900 hover:bg-emerald-950 border border-slate-700 text-emerald-300 cursor-pointer"
                title="Regenerate 5 Matrix Points (LAW-51)"
              >
                +5 MP
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowFieldControls(true)}
              className="px-2 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-cyan-300 cursor-pointer"
            >
              + Force Field MP
            </button>
          )}

          {/* LAW-54 Essence Overchannel Burn */}
          {isAwakenedTactical && (
            <div className="flex items-center gap-1.5 bg-purple-950/50 border border-purple-700/60 px-2 py-1 rounded-lg" title="LAW-20: 0 KP may ever be spent on Metaphysics. Overchannel Burn inflicts 2 unmitigated Vitality (or SP) per 1 Essence past 0.">
              <Sparkles size={11} className="text-purple-400" />
              <span className="text-purple-200 font-bold">ESS {curEssenceTactical}/{maxEssenceTactical}</span>
              <input
                type="number"
                min="1"
                value={burnEssenceAmount}
                onChange={(e) => setBurnEssenceAmount(e.target.value)}
                aria-label="Overchannel Essence amount"
                className="w-10 px-1 py-0.5 bg-slate-950 border border-purple-700/60 rounded text-center text-purple-200"
              />
              <button
                type="button"
                onClick={handleOverchannelBurn}
                className="px-2 py-0.5 rounded bg-purple-800 hover:bg-purple-700 text-white font-bold cursor-pointer"
              >
                LAW-54 Burn
              </button>
              <span className="text-[9px] text-purple-300/80 hidden xl:inline">0 KP</span>
            </div>
          )}
        </div>
      </div>

      {/* 3. Emergency Triage Banner (When at Death's Door, Dead, or Stabilized at 0 HP) */}
      {(atDeathsDoor || isDead || isStabilized) && (
        isStabilized && !isDead ? (
          <div className="bg-emerald-950/90 border-2 border-emerald-500/80 rounded-xl p-3 sm:p-4 backdrop-blur-md shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-emerald-200">
            <div className="flex items-center gap-3">
              <ShieldCheck size={28} className="text-emerald-400 shrink-0" />
              <div>
                <div className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-emerald-300">
                  LIFE STATUS: {isSynthetic ? 'CHASSIS STABILIZED (SHUTDOWN)' : 'PERSONA STABILIZED (COMATOSE)'}
                </div>
                <p className="text-xs text-emerald-300/80">
                  {isSynthetic 
                    ? 'Emergency repairs secured chassis integrity. Death clock halted. Apply repairs to restore online operations.' 
                    : 'Death clock has been halted. Persona remains unconscious at 0 HP. Apply medical healing or Rest to restore consciousness.'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleQuickHeal(5, isSynthetic ? 'structure' : 'health')}
                className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white font-mono text-xs font-bold rounded uppercase cursor-pointer transition-colors shadow"
              >
                {isSynthetic ? '⚡ Emergency Repair (+5 SP)' : '💉 Administer Med (+5 HP)'}
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-red-950/90 border-2 border-red-500 rounded-xl p-3 sm:p-4 backdrop-blur-md shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-red-200 animate-pulse">
            <div className="flex items-center gap-3">
              <Skull size={28} className="text-red-400 shrink-0" />
              <div>
                <div className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-red-300">
                  CRITICAL LIFE STATUS: {isDead ? (isSynthetic ? 'CHASSIS DESTROYED' : 'PERSONA PERISHED') : (isSynthetic ? 'CATASTROPHIC STRUCTURAL FAILURE' : `MORTALITY STATE: ${stabilityCurrent} / ${stabilityMax} STABILITY (STA + 5)`)}
                </div>
                <p className="text-xs text-red-300/80">
                  {isDead 
                    ? (isSynthetic ? 'Chassis suffered total mechanical failure. Requires shipyard reconstruction.' : 'Persona has succumbed to trauma. Requires high-tier medical resuscitation.')
                    : (isSynthetic ? 'Structural Integrity at 0. Unit requires immediate emergency repairs.' : 'Health and Vitality are both at 0. Persona must be stabilized before death clock expires.')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {!isDead ? (
                <>
                  <button
                    type="button"
                    onClick={handleStabilizePersona}
                    className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white font-mono text-xs font-bold rounded uppercase cursor-pointer transition-colors shadow flex items-center gap-1.5"
                  >
                    <span>{isSynthetic ? '🔧 Emergency Stabilize' : '🩹 Stabilize Persona'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleAdvanceDeathTurn}
                    className="px-3 py-1.5 bg-red-800 hover:bg-red-700 text-white font-mono text-xs font-bold rounded uppercase cursor-pointer transition-colors shadow flex items-center gap-1.5"
                  >
                    <span>⏳ Advance Turn (-1)</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleRevivifyPersona}
                  className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold rounded uppercase cursor-pointer transition-colors shadow flex items-center gap-1.5"
                >
                  <span>⚡ {isSynthetic ? 'Reconstruct Unit' : 'Revivify Persona'}</span>
                </button>
              )}
            </div>
          </div>
        )
      )}

      {/* 4. Main Body: Horizontal Navigation Tabs + 2-Column Responsive Cockpit */}
      <div className="space-y-4 w-full">
        {/* Horizontal Navigation Tabs (Grid layout to fit full width with no slider/scrollbar) */}
        <nav
          className="w-full bg-[#090e16]/95 border border-slate-800 rounded-xl p-1.5 shadow-lg"
          aria-label="Tactical Cockpit Navigation Tabs"
        >
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 sm:gap-1.5 w-full">
            {sideTabs.map(tab => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    AudioService.playTerminalBeep(900, 0.02);
                  }}
                  className={`px-2 py-1.5 sm:py-2 rounded-lg font-mono text-[11px] sm:text-xs font-bold uppercase transition-all flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer text-center border min-w-0 ${
                    isActive
                      ? 'bg-cyan-950/90 text-cyan-300 border-cyan-500/70 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
                      : 'bg-slate-950/50 hover:bg-slate-900 text-slate-400 hover:text-slate-200 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className={`shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`}>{tab.icon}</span>
                  <span className="truncate">{tab.label}</span>
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono shrink-0 ml-0.5 ${
                      isActive ? 'bg-cyan-800 text-cyan-100' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* 5. Main Content Area */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* ========================================================
              LEFT COLUMN: Attributes, Aspects & Rest (Under Aspects)
              ======================================================== */}
          {(activeTab === 'all' || activeTab === 'vitals' || activeTab === 'aspects' || activeTab === 'features' || activeTab === 'metaphysics' || activeTab === 'augmentations') && (
            <div className={`${(activeTab === 'all' || activeTab === 'vitals') ? 'lg:col-span-5' : 'lg:col-span-12'} space-y-4`}>

              {/* Core Attributes & Secondary Checks Card */}
              {(activeTab === 'all' || activeTab === 'vitals') && (
                <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3 sm:p-4 space-y-3 backdrop-blur-sm shadow-lg">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-1.5">
                      <Dices size={15} className="text-rose-400" />
                      <h3 className="text-xs font-mono font-bold uppercase text-slate-200 tracking-wider">
                        Core Attributes &amp; Secondary Checks
                      </h3>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">
                      Saves &amp; Checks: 2d10 + Score
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {attributeCheckPairs.map(pair => (
                      <div
                        key={pair.primaryKey}
                        className="p-2.5 rounded-lg bg-[#0d1117]/80 border border-slate-800/80 hover:border-cyan-500/50 transition-all flex flex-col justify-between gap-2 shadow-sm group"
                      >
                        {/* Primary Attribute display */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="text-[9.5px] font-mono px-1.5 py-0.2 rounded font-bold bg-cyan-950 text-cyan-300 border border-cyan-800">
                              {pair.primaryCode}
                            </span>
                            <span className="font-bold text-xs text-white truncate">
                              {pair.primaryName}
                            </span>
                          </div>

                          <span
                            className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300 text-xs font-mono font-bold shrink-0 shadow-inner"
                            title={`Primary Attribute Score: ${pair.primaryName} (${pair.primaryScore >= 0 ? `+${pair.primaryScore}` : pair.primaryScore})`}
                          >
                            {pair.primaryScore >= 0 ? `+${pair.primaryScore}` : pair.primaryScore}
                          </span>
                        </div>

                        {/* Secondary Check / Save roll trigger */}
                        <div className="pt-1.5 border-t border-slate-800/60 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-amber-950 text-amber-300 border border-amber-800 font-bold">
                                {pair.subCode}
                              </span>
                              <span className="text-xs font-mono font-bold text-amber-300 truncate">
                                {pair.subName}
                              </span>
                            </div>
                            <span className="text-[9px] text-slate-500 font-sans block truncate mt-0.5" title={pair.desc}>
                              {pair.role}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleExecuteTacticalRoll(`${pair.subName} (${pair.subCode}) Save/Check`, pair.subScore)}
                            className="px-2.5 py-1 rounded bg-rose-950/90 hover:bg-rose-800 border border-rose-500/70 hover:border-rose-400 text-rose-200 text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0 shadow-md hover:shadow-rose-500/20 active:scale-95"
                            title={`Roll Secondary Check: 2d10 + ${pair.subScore}`}
                          >
                            <Dices size={12} className="text-rose-400" />
                            <span>+{pair.subScore}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ========================================================
                  ASPECTS (Features, Perks, Metaphysics, Augmentations)
                  Moved directly UNDER Attributes on Left Column!
                  No scrollbar - content flows naturally!
                  ======================================================== */}
              {(activeTab === 'all' || activeTab === 'aspects' || activeTab === 'features' || activeTab === 'metaphysics' || activeTab === 'augmentations') && (
                <TacticalAspectsDeck
      aspectCounts={aspectCounts}
      aspectFilter={aspectFilter}
      aspectSearchQuery={aspectSearchQuery}
      augmentationsList={augmentationsList}
      awakenedDisciplines={awakenedDisciplines}
      filteredAspects={filteredAspects}
      handleExecuteTacticalRoll={handleExecuteTacticalRoll}
      handleOpenAugmentationDataset={handleOpenAugmentationDataset}
      handleOpenFeatureDataset={handleOpenFeatureDataset}
      handleOpenInvocationDataset={handleOpenInvocationDataset}
      handleOpenTraitDataset={handleOpenTraitDataset}
      invocationsList={invocationsList}
      isAdmin={isAdmin}
      pillarTraitsData={pillarTraitsData}
      setAspectFilter={setAspectFilter}
      setAspectSearchQuery={setAspectSearchQuery}
    />
              )}

              {/* Rest & Recovery Tracking (At bottom of Left Column) */}
              {(activeTab === 'all' || activeTab === 'vitals') && (
                <TacticalRestDeck
      curKarma={curKarma}
      handleExecuteRest={handleExecuteRest}
      handleSecondWind={handleSecondWind}
      isMinimalRestSpecies={isMinimalRestSpecies}
      isSynthetic={isSynthetic}
      keyAbilityMod={keyAbilityMod}
      lightRestsToday={lightRestsToday}
      maxLightRests={maxLightRests}
      speciesRestProfile={speciesRestProfile}
    />
              )}

            </div>
          )}

          {/* ========================================================
              RIGHT COLUMN: Top-Right Integrated Combat Console,
              Trained Skills, and Reworked Property Catalog
              ======================================================== */}
          {(activeTab === 'all' || activeTab === 'combat' || activeTab === 'weapons' || activeTab === 'skills' || activeTab === 'property' || activeTab === 'vitals') && (
            <div className={`${(activeTab === 'all' || activeTab === 'vitals') ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-4`}>
              
              {/* ========================================================
                  TOP RIGHT: INTEGRATED COMBAT SECTION
                  (Includes Vitals & Damage Triage, Defenses, Arsenal)
                  ======================================================== */}
              {(activeTab === 'all' || activeTab === 'combat' || activeTab === 'weapons' || activeTab === 'vitals') && (
                <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3 sm:p-4 space-y-4 backdrop-blur-sm shadow-lg">
                  {/* Combat Section Top Title */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <Crosshair size={16} className="text-cyan-400" />
                      <h3 className="text-xs font-mono font-bold uppercase text-slate-200 tracking-wider">
                        Tactical Combat &amp; Triage Console
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      Vitals &amp; Triage • Defenses • Arsenal
                    </span>
                  </div>

                  {/* 1. Consolidated Dual-Track Vitals & Damage Triage Terminal (AT TOP OF COMBAT GROUP) */}
                  <TacticalVitalsTriageDeck
      applyToughnessSoak={applyToughnessSoak}
      atDeathsDoor={atDeathsDoor}
      curHealth={curHealth}
      curStructure={curStructure}
      curVitality={curVitality}
      damageInput={damageInput}
      damageType={damageType}
      effectiveToughness={effectiveToughness}
      handleApplyDamageSubmit={handleApplyDamageSubmit}
      handleApplyHealSubmit={handleApplyHealSubmit}
      handleFullRestore={handleFullRestore}
      healInput={healInput}
      healTarget={healTarget}
      hpDamageTaken={hpDamageTaken}
      isIncapacitated={isIncapacitated}
      isSynthetic={isSynthetic}
      maxHealth={maxHealth}
      maxStructure={maxStructure}
      maxVitality={maxVitality}
      previewDamage={previewDamage}
      previewHeal={previewHeal}
      setApplyToughnessSoak={setApplyToughnessSoak}
      setDamageInput={setDamageInput}
      setDamageType={setDamageType}
      setHealInput={setHealInput}
      setHealTarget={setHealTarget}
      setTriageFeedback={setTriageFeedback}
      structDamageTaken={structDamageTaken}
      triageFeedback={triageFeedback}
      vitDamageTaken={vitDamageTaken}
    />

                  {/* 2. Tactical Defenses & Reaction Saves (Visible on combat/all tabs) */}
                  {(activeTab === 'all' || activeTab === 'combat' || activeTab === 'weapons') && (
                    <TacticalOffenseDefenseDeck
      attackCategoryFilter={attackCategoryFilter}
      attackCounts={attackCounts}
      attrAgi={attrAgi}
      baseDefenseCheckMod={baseDefenseCheckMod}
      baseDefenseScore={baseDefenseScore}
      blockBonus={blockBonus}
      blockScore={blockScore}
      curKarma={curKarma}
      defRank={defRank}
      dodgeBonus={dodgeBonus}
      dodgeScore={dodgeScore}
      energyShield={energyShield}
      filteredAttacks={filteredAttacks}
      handleExecuteTacticalRoll={handleExecuteTacticalRoll}
      handleRollCheck={handleRollCheck}
      handleRollWeaponDamage={handleRollWeaponDamage}
      latestDamageResult={latestDamageResult}
      maxKarma={maxKarma}
      parryBonus={parryBonus}
      parryScore={parryScore}
      physicalArmor={physicalArmor}
      reactionSaves={reactionSaves}
      setAttackCategoryFilter={setAttackCategoryFilter}
      shieldBonus={shieldBonus}
      sizeDefenseMod={sizeDefenseMod}
      weaponsList={weaponsList}
    />
                  )}
                </div>
              )}

              {/* Trained Skills (Grouped by Category, Empty Groups Hidden, No scrollbars) */}
              {(activeTab === 'all' || activeTab === 'skills') && (
                <TacticalSkillsDeck
                  trainedSkillsByGroup={trainedSkillsByGroup}
                  isAdmin={isAdmin}
                  handleOpenSkillDataset={handleOpenSkillDataset}
                  handleRollCheck={handleRollCheck}
                />
              )}

              {/* ========================================================
                  REWORKED PROPERTY & EQUIPMENT CATALOG
                  No Slider Bar • Collapsible Categories • No Scrollbars
                  ======================================================== */}
              {(activeTab === 'all' || activeTab === 'property') && (
                <TacticalPropertyDeck
                  propertyCatalog={propertyCatalog}
                  carriedWeight={carriedWeight}
                  maxCapacity={maxCapacity}
                  isOverburdened={isOverburdened}
                  isEncumbered={isEncumbered}
                  toggleAllCategories={toggleAllCategories}
                  propertySearchQuery={propertySearchQuery}
                  setPropertySearchQuery={setPropertySearchQuery}
                  openCategories={openCategories}
                  toggleCategory={toggleCategory}
                  handleRollCheck={handleRollCheck}
                  handleRollWeaponDamage={handleRollWeaponDamage}
                />
              )}

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default React.memo(TacticalPlayView);
