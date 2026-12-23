import React, { useState, useMemo } from 'react';
import { 
  Zap, 
  Sparkles, 
  BookOpen, 
  Plus, 
  X, 
  Search, 
  Dices, 
  Check, 
  Layers, 
  Flame, 
  Clock, 
  Shield, 
  Cpu, 
  Eye, 
  Copy, 
  Wand2, 
  Trash2, 
  Edit3,
  Filter,
  List,
  Grid,
  Info,
  ChevronRight,
  ArrowRight,
  AlertCircle,
  Lock,
  Compass,
  Tag
} from 'lucide-react';
import { useFolioIdentity } from '../../../context/folio/FolioIdentityContext';
import { useFolioStats } from '../../../context/folio/FolioStatsContext';
import { useFolioInventory } from '../../../context/folio/FolioInventoryContext';
import { useDice } from '../../../context/DiceContext';
import { METAPHYSICAL_DISCIPLINES } from '../../../data/skillsData';
import { rollDice } from '../../../services/diceService';
import { AudioService } from '../../../services/audioService';
import { showToast } from '../../../context/ToastContext';
import { confirmTypedDeletion } from '../../../utils/confirmationUtils';
import { DEFAULT_INVOCATIONS } from '../../../data/invocationsData';
import { resolveMetaSkillForInvocation, isSpecialAbility, resolvePowerFoundation } from '../../../utils/metaphysicsUtils';
import { META_KEY_ABILITY_OPTIONS, resolveAttuneKeyAttribute } from '../../../utils/metaKeyAbility';
import { SPECIAL_ABILITY_FOUNDATION_ATTRIBUTES } from '../../../engines/tangentConstants';
import FolioTooltip from '../shared/FolioTooltip';
import { checkPrerequisite } from '../../../utils/prerequisiteEvaluator';

import { ALL_CATALOG_INVOCATIONS, CANONICAL_INVOCATIONS, CANONICAL_SPECIAL_ABILITIES } from './metaphysics/metaphysicsCatalogData';
import { MetaphysicsBuildPowerModal } from './metaphysics/MetaphysicsBuildPowerModal';
import { MetaphysicsDisciplinesTab } from './metaphysics/MetaphysicsDisciplinesTab';
import { MetaphysicsCharacterCatalogTab } from './metaphysics/MetaphysicsCharacterCatalogTab';
import { MetaphysicsOmnicortexTab } from './metaphysics/MetaphysicsOmnicortexTab';


export const MetaphysicsModal = ({ isOpen, onClose }) => {
  const { characterData, updateField } = useFolioIdentity();
  const { handleAddItem } = useFolioInventory();
  const { getAttrTotal, computedModifiers } = useFolioStats();
  const { openDiceRoller } = useDice();

  // Navigation Tabs: 'disciplines' | 'character_catalog' | 'omnicortex_catalog'
  const [activeTab, setActiveTab] = useState('disciplines');

  // Character Catalog Sub-filters & Search
  const [catalogSearch, setCatalogSearch] = useState('');
  const [catalogTypeFilter, setCatalogTypeFilter] = useState('invocations'); // 'invocations' | 'special_abilities' | 'all'
  const [catalogDisciplineFilter, setCatalogDisciplineFilter] = useState('all');

  // Omnicortex Catalog Sub-filters & Search
  const [omnicortexSearch, setOmnicortexSearch] = useState('');
  const [omnicortexTypeFilter, setOmnicortexTypeFilter] = useState('invocations'); // 'invocations' | 'special_abilities' | 'all'
  const [omnicortexDisciplineFilter, setOmnicortexDisciplineFilter] = useState('all');

  // Tradition / Governing Attribute (persisted to characterData with species-guided default)
  const attuneKeyInfo = useMemo(
    () => resolveAttuneKeyAttribute(characterData),
    [characterData]
  );
  const governingAttr = attuneKeyInfo.attrKey || 'attr-wisdom';
  const handleSelectGoverningAttr = (nextAttr) => {
    updateField('meta_key_ability', nextAttr);
    updateField('skill-meta-attune-base', nextAttr);
    updateField('skill-attune-base', nextAttr);
  };
  const [latestRoll, setLatestRoll] = useState(null);

  // Custom Build & Edit Form State
  const [isBuildModalOpen, setIsBuildModalOpen] = useState(false);
  const [buildModalMode, setBuildModalMode] = useState('create_invocation'); // 'create_invocation' | 'create_special_ability' | 'edit_invocation' | 'edit_special_ability'
  const [editingTargetIndex, setEditingTargetIndex] = useState(null);
  const [customForm, setCustomForm] = useState({
    name: '',
    isSpecialAbility: false,
    foundationAttribute: 'attr-intellect',
    discipline: 'Entropy',
    subSkill: 'Chaos',
    baseDC: 15,
    time: '1 Action',
    range: '30 ft',
    area: 'Single Target',
    duration: 'Instantaneous',
    resistance: 'None',
    damage: '',
    description: '',
    scaling: '',
    rank: 1,
    cp: 1,
    isInherent: false,
    recommended_species: [],
    recommended_factions: [],
    recommended_origins: [],
    recommended_occupations: [],
    keywords: '',
    negative_keywords: ''
  });

  if (!isOpen) return null;

  const getNum = (id, defaultVal = 0) => parseInt(characterData[id] || defaultVal, 10);

  // Character cultural & career identity for synergy highlighting
  const charSpecies = String(characterData['char-species'] || characterData.species || '').toLowerCase();
  const charFaction = String(characterData['char-faction'] || characterData.faction || '').toLowerCase();
  const charOrigin = String(characterData['char-origin'] || characterData.origin || '').toLowerCase();
  const charOccupation = String(characterData['char-career'] || characterData['char-occupation'] || characterData.occupation || '').toLowerCase();

  // Character awakened disciplines list
  const awakenedList = Array.isArray(characterData.awakened) ? characterData.awakened : [];
  const isDisciplineAwakened = (discName) => {
    return awakenedList.some(d => {
      const n = typeof d === 'object' ? (d.name || '') : String(d);
      return n.toLowerCase().includes(discName.toLowerCase());
    }) || (Array.isArray(characterData.features) && characterData.features.some(f => {
      const n = typeof f === 'object' ? (f.name || '') : String(f);
      return n.toLowerCase().includes(`awakened: ${discName.toLowerCase()}`);
    }));
  };

  // Known Invocations list
  const knownInvocations = Array.isArray(characterData.invocations) ? characterData.invocations : [];
  // Special Abilities list
  const specialAbilities = Array.isArray(characterData.special_abilities) ? characterData.special_abilities : [];

  // Governing attribute score
  const governingAttrTotal = getAttrTotal(governingAttr);

  // ═══════════════════════════════════════════════════════════════════════════
  // CANONICAL ESSENCE POOL CALCULATION:
  // (Sum of all 6 Ability Scores) + (Attune Skill Rank) + (Total Discipline Ranks)
  // ═══════════════════════════════════════════════════════════════════════════
  const abilitySubstrate = [
    'attr-strength',
    'attr-agility',
    'attr-stamina',
    'attr-intellect',
    'attr-wisdom',
    'attr-charisma'
  ].reduce((sum, attrId) => sum + getAttrTotal(attrId), 0);

  const attuneRank = getNum('skill-meta-attune-rank', 0);
  const attuneMod = getNum('skill-meta-attune-mod', 0) +
    (computedModifiers?.skillMods?.['attune'] || 0) +
    (computedModifiers?.skillMods?.['meta-attune'] || 0);
  const totalAttune = attuneRank + attuneMod;

  const totalDisciplineRanks = METAPHYSICAL_DISCIPLINES.reduce((sum, disc) => {
    return sum + disc.skills.reduce((sSum, skill) => {
      const shortId = skill.id.replace(/^meta-/, '');
      const sRank = getNum(`skill-${skill.id}-rank`, 0);
      const sMod = getNum(`skill-${skill.id}-mod`, 0) +
        (computedModifiers?.skillMods?.[shortId] || 0) +
        (computedModifiers?.skillMods?.[skill.id] || 0);
      return sSum + sRank + sMod;
    }, 0);
  }, 0);

  const maxEssencePool = abilitySubstrate + totalAttune + totalDisciplineRanks;
  const currentEssence = characterData.essence_current !== undefined 
    ? Number(characterData.essence_current) 
    : maxEssencePool;

  const handleAdjustEssence = (delta) => {
    const nextVal = Math.max(0, Math.min(maxEssencePool, currentEssence + delta));
    updateField('essence_current', nextVal);
  };

  const handleRestoreFullEssence = () => {
    updateField('essence_current', maxEssencePool);
  };

  const handleLightRestEssence = () => {
    const recovery = Math.max(1, governingAttrTotal);
    const nextVal = Math.min(maxEssencePool, currentEssence + recovery);
    updateField('essence_current', nextVal);
  };

  const getEssenceCostForDC = (dc) => {
    if (dc <= 10) return 0;
    if (dc <= 15) return 1;
    if (dc <= 20) return 2;
    if (dc <= 25) return 3;
    if (dc <= 30) return 4;
    return 5;
  };

  // Helper to calculate total check score for an invocation or special ability
  const calculateInvocationScore = (inv) => {
    const isSpecial = isSpecialAbility(inv);
    const baseDC = inv.baseDC || 15;
    const baseEssenceCost = getEssenceCostForDC(baseDC);

    if (isSpecial) {
      // Special Ability: Stand-Alone trait with Attribute foundation + Special Ability ranks
      const rawAttr = inv.foundationAttribute || inv.foundation_attribute || inv.baseAttr || governingAttr;
      const attrKey = rawAttr.startsWith('attr-') ? rawAttr : `attr-${rawAttr.toLowerCase()}`;
      const attrTotal = getAttrTotal(attrKey);
      const attrDef = SPECIAL_ABILITY_FOUNDATION_ATTRIBUTES.find(a => a.id === attrKey);
      const attrName = attrDef ? attrDef.name : (attrKey.replace('attr-', '').charAt(0).toUpperCase() + attrKey.replace('attr-', '').slice(1));
      const abilRank = Math.min(10, Math.max(1, parseInt(inv.rank || inv.level || 1, 10)));
      const abilMod = parseInt(inv.mod || 0, 10);
      const totalScore = attrTotal + abilRank + abilMod;
      const take10Score = totalScore + 10;
      const targetSaveDC = 10 + attrTotal + abilRank;

      return {
        isSpecialAbility: true,
        foundationType: 'attribute',
        governingAttrTotal: attrTotal,
        foundationAttribute: attrKey,
        foundationAttributeName: attrName,
        skillName: `Stand-Alone (${attrName})`,
        skillRank: 0,
        invLevel: abilRank,
        totalScore,
        take10Score,
        baseDC,
        baseEssenceCost,
        targetSaveDC
      };
    }

    // Standard Invocation Specialization
    const disciplineObj = METAPHYSICAL_DISCIPLINES.find(d => 
      d.name.toLowerCase() === (inv.discipline || '').toLowerCase()
    );
    const subSkillObj = disciplineObj?.skills.find(s => 
      s.name.toLowerCase() === (inv.subSkill || '').toLowerCase()
    ) || disciplineObj?.skills[0];

    const resolvedMeta = resolveMetaSkillForInvocation(inv);
    const skillId = subSkillObj ? subSkillObj.id : (resolvedMeta?.baseSkillId || 'meta-attune');
    const shortId = skillId.replace(/^meta-/, '');
    const skillRank = Math.min(20, Math.max(0, getNum(`skill-${skillId}-rank`, 0)));
    const skillMod = getNum(`skill-${skillId}-mod`, 0) +
      (computedModifiers?.skillMods?.[shortId] || 0) +
      (computedModifiers?.skillMods?.[skillId] || 0);
    const invLevel = Math.min(10, Math.max(1, parseInt(inv.rank || inv.level || 1, 10)));
    const invMod = parseInt(inv.mod || 0, 10);
    const totalScore = governingAttrTotal + skillRank + skillMod + invLevel + invMod;
    const take10Score = totalScore + 10;
    const targetSaveDC = 10 + totalAttune + invLevel;

    return {
      isSpecialAbility: false,
      foundationType: 'discipline_meta_skill',
      governingAttrTotal,
      skillName: subSkillObj?.name || inv.discipline || 'Discipline',
      skillRank: skillRank + skillMod,
      invLevel,
      totalScore,
      take10Score,
      baseDC,
      baseEssenceCost,
      targetSaveDC
    };
  };

  // Toggle Awakened status for a discipline
  const handleToggleAwakened = async (disc) => {
    const isAwakened = isDisciplineAwakened(disc.name);
    if (isAwakened) {
      if (!(await confirmTypedDeletion(`Awakened: ${disc.name}`, 'awakened discipline feature'))) return;
      const updated = awakenedList.filter(d => {
        const n = typeof d === 'object' ? (d.name || '') : String(d);
        return !n.toLowerCase().includes(disc.name.toLowerCase());
      });
      updateField('awakened', updated);

      if (Array.isArray(characterData.features)) {
        const updatedFeats = characterData.features.filter(f => {
          const n = typeof f === 'object' ? (f.name || '') : String(f);
          return !n.toLowerCase().includes(`awakened: ${disc.name.toLowerCase()}`);
        });
        updateField('features', updatedFeats);
      }
    } else {
      const newItem = {
        id: `awakened_${disc.id}_${Date.now()}`,
        name: `Awakened: ${disc.name}`,
        discipline: disc.name,
        type: 'Awakened',
        category: 'Awakened Discipline',
        cp: 3,
        description: disc.description
      };
      updateField('awakened', [...awakenedList, newItem]);
      handleAddItem('features', newItem);

      if (getNum('skill-meta-attune-rank', 0) === 0) {
        updateField('skill-meta-attune-rank', 1);
        updateField('skill-meta-attune-name', 'Attune');
        updateField('skill-meta-attune-group', 'meta');
      }

      disc.skills.forEach(s => {
        if (getNum(`skill-${s.id}-rank`, 0) === 0) {
          updateField(`skill-${s.id}-rank`, 1);
          updateField(`skill-${s.id}-name`, s.name);
          updateField(`skill-${s.id}-group`, 'meta');
          updateField(`skill-${s.id}-subcategory`, disc.name);
        }
      });

      AudioService.playTerminalBeep(1400, 0.05);
    }
  };

  // Roll Invocation check
  const handleRollInvocation = (inv, e = null) => {
    const calc = calculateInvocationScore(inv);
    const scoreVal = calc.totalScore;
    openDiceRoller({
      label: `${inv.name} Metaphysics ${scoreVal >= 0 ? `+${scoreVal}` : scoreVal}`,
      baseModifier: scoreVal,
      expression: `2d10${scoreVal !== 0 ? (scoreVal > 0 ? `+${scoreVal}` : `${scoreVal}`) : ''}`,
      targetDC: inv.baseDC || 15,
      targetNumber: inv.baseDC || 15,
      rollMode: 'normal',
      characterName: characterData['char-name'] || 'Persona',
      personaId: characterData['character-doc-id'] || characterData.id,
      autoRoll: e?.shiftKey || false
    });
  };

  // Learn / Add Invocation to Character
  const handleLearnInvocation = (inv) => {
    const existingIdx = knownInvocations.findIndex(k => (k.name || '').toLowerCase() === (inv.name || '').toLowerCase());
    if (existingIdx >= 0) {
      showToast({
        type: 'info',
        title: 'Already Known',
        text: `Invocation "${inv.name}" is already known by this persona.`
      });
      return;
    }
    const resolved = resolveMetaSkillForInvocation(inv);
    const newInv = {
      ...inv,
      id: inv.id || `inv_${Date.now()}`,
      rank: 1,
      cp: 1,
      discipline: inv.discipline || resolved.discipline,
      subSkill: inv.subSkill || resolved.subSkill,
      baseSkillId: inv.baseSkillId || resolved.baseSkillId,
      mod: 0
    };
    updateField('invocations', [...knownInvocations, newInv]);
    AudioService.playTerminalBeep(1200, 0.03);
  };

  // Add Special Ability to Character
  const handleAddSpecialAbility = (abil) => {
    const existingIdx = specialAbilities.findIndex(a => (a.name || '').toLowerCase() === (abil.name || '').toLowerCase());
    if (existingIdx >= 0) {
      showToast({
        type: 'info',
        title: 'Already Possessed',
        text: `Special Ability "${abil.name}" is already possessed by this persona.`
      });
      return;
    }
    const newAbil = {
      ...abil,
      id: abil.id || `spec_abil_${Date.now()}`,
      category: 'Special Ability',
      type: 'Special Ability',
      cp: abil.cp || 5,
      isInherent: true
    };
    updateField('special_abilities', [...specialAbilities, newAbil]);
    AudioService.playTerminalBeep(1300, 0.04);
  };

  // Remove known Invocation
  const handleRemoveKnownInvocation = async (idx) => {
    const target = knownInvocations[idx];
    const name = target?.name || 'Invocation';
    if (!(await confirmTypedDeletion(name, 'invocation power'))) return;
    const updated = knownInvocations.filter((_, i) => i !== idx);
    updateField('invocations', updated);
  };

  // Update Invocation Rank
  const handleUpdateInvocationRank = (idx, newRank) => {
    const clamped = Math.min(10, Math.max(1, parseInt(newRank, 10) || 1));
    const updated = [...knownInvocations];
    updated[idx] = { ...updated[idx], rank: clamped };
    updateField('invocations', updated);
  };

  // Repurpose Invocation as Inherent Special Ability
  const handleRepurposeToSpecialAbility = (inv) => {
    const newAbility = {
      id: `spec_abil_${Date.now()}`,
      name: `${inv.name} (Inherent)`,
      category: 'Special Ability',
      type: 'Special Ability',
      discipline: inv.discipline,
      subSkill: inv.subSkill,
      baseDC: inv.baseDC,
      time: inv.time,
      range: inv.range,
      area: inv.area,
      duration: inv.duration,
      resistance: inv.resistance,
      damage: inv.damage,
      description: inv.description,
      scaling: inv.scaling,
      cp: 5,
      isInherent: true
    };
    updateField('special_abilities', [...specialAbilities, newAbility]);
    setActiveTab('character_catalog');
    setCatalogTypeFilter('special_abilities');
    AudioService.playCriticalChime(true);
  };

  // Codify Special Ability as Codified Invocation
  const handleCodifyToInvocation = (abil) => {
    const newInv = {
      id: `inv_${Date.now()}`,
      name: abil.name.replace('(Inherent)', '').trim(),
      discipline: abil.discipline || 'Energy',
      subSkill: abil.subSkill || 'Elemental',
      baseDC: abil.baseDC || 15,
      time: abil.time || '1 Action',
      range: abil.range || 'Touch',
      area: abil.area || 'Single Target',
      duration: abil.duration || 'Instantaneous',
      resistance: abil.resistance || 'None',
      damage: abil.damage || 'Effect',
      description: abil.description || '',
      scaling: abil.scaling || '+1d6 per Invocation level.',
      rank: 1,
      cp: 1
    };
    updateField('invocations', [...knownInvocations, newInv]);
    setActiveTab('character_catalog');
    setCatalogTypeFilter('invocations');
    AudioService.playCriticalChime(true);
  };

  // Remove Special Ability
  const handleRemoveSpecialAbility = async (idx) => {
    const target = specialAbilities[idx];
    const name = target?.name || 'Special Ability';
    if (!(await confirmTypedDeletion(name, 'special ability'))) return;
    const updated = specialAbilities.filter((_, i) => i !== idx);
    updateField('special_abilities', updated);
  };

  // Open Edit Form for Invocation
  const handleOpenEditInvocation = (inv, idx) => {
    const isSpecial = isSpecialAbility(inv);
    setCustomForm({
      name: inv.name || '',
      isSpecialAbility: isSpecial,
      foundationAttribute: inv.foundationAttribute || inv.foundation_attribute || inv.baseAttr || 'attr-intellect',
      discipline: inv.discipline || 'Entropy',
      subSkill: inv.subSkill || 'Chaos',
      baseDC: inv.baseDC || 15,
      time: inv.time || '1 Action',
      range: inv.range || '30 ft',
      area: inv.area || 'Single Target',
      duration: inv.duration || 'Instantaneous',
      resistance: inv.resistance || 'None',
      damage: inv.damage || '',
      description: inv.description || '',
      scaling: inv.scaling || '',
      rank: inv.rank || 1,
      cp: inv.cp || 1,
      isInherent: isSpecial,
      recommended_species: Array.isArray(inv.recommended_species) ? inv.recommended_species : [],
      recommended_factions: Array.isArray(inv.recommended_factions) ? inv.recommended_factions : [],
      recommended_origins: Array.isArray(inv.recommended_origins) ? inv.recommended_origins : [],
      recommended_occupations: Array.isArray(inv.recommended_occupations) ? inv.recommended_occupations : [],
      keywords: inv.keywords || '',
      negative_keywords: inv.negative_keywords || ''
    });
    setEditingTargetIndex(idx);
    setBuildModalMode('edit_invocation');
    setIsBuildModalOpen(true);
  };

  // Open Edit Form for Special Ability
  const handleOpenEditSpecialAbility = (abil, idx) => {
    setCustomForm({
      name: abil.name || '',
      isSpecialAbility: true,
      foundationAttribute: abil.foundationAttribute || abil.foundation_attribute || abil.baseAttr || 'attr-intellect',
      discipline: abil.discipline || 'Energy',
      subSkill: abil.subSkill || 'Force',
      baseDC: abil.baseDC || 15,
      time: abil.time || '1 Action',
      range: abil.range || '30 ft',
      area: abil.area || 'Single Target',
      duration: abil.duration || 'Instantaneous',
      resistance: abil.resistance || 'None',
      damage: abil.damage || '',
      description: abil.description || '',
      scaling: abil.scaling || '',
      rank: abil.rank || 1,
      cp: abil.cp || 5,
      isInherent: true,
      recommended_species: Array.isArray(abil.recommended_species) ? abil.recommended_species : [],
      recommended_factions: Array.isArray(abil.recommended_factions) ? abil.recommended_factions : [],
      recommended_origins: Array.isArray(abil.recommended_origins) ? abil.recommended_origins : [],
      recommended_occupations: Array.isArray(abil.recommended_occupations) ? abil.recommended_occupations : [],
      keywords: abil.keywords || '',
      negative_keywords: abil.negative_keywords || ''
    });
    setEditingTargetIndex(idx);
    setBuildModalMode('edit_special_ability');
    setIsBuildModalOpen(true);
  };

  // Save Build or Edit Form
  const handleSaveCustomForm = (e) => {
    e.preventDefault();
    if (!customForm.name.trim()) return;

    const isSpecial = Boolean(customForm.isSpecialAbility);

    if (isSpecial) {
      const newAbil = {
        ...customForm,
        id: customForm.id || `custom_abil_${Date.now()}`,
        type: 'Special Ability',
        category: 'Special Ability',
        powerType: 'special_ability',
        isSpecialAbility: true,
        isInherent: true,
        foundationAttribute: customForm.foundationAttribute || 'attr-intellect'
      };

      if (buildModalMode === 'edit_special_ability' && editingTargetIndex !== null) {
        const updated = [...specialAbilities];
        updated[editingTargetIndex] = newAbil;
        updateField('special_abilities', updated);
      } else if (buildModalMode === 'edit_invocation' && editingTargetIndex !== null) {
        // Shifted from standard invocation to special ability!
        const updatedInvs = knownInvocations.filter((_, i) => i !== editingTargetIndex);
        updateField('invocations', updatedInvs);
        updateField('special_abilities', [...specialAbilities, newAbil]);
      } else {
        updateField('special_abilities', [...specialAbilities, newAbil]);
      }
    } else {
      const newInv = {
        ...customForm,
        id: customForm.id || `custom_inv_${Date.now()}`,
        type: 'Invocation',
        category: 'invocations',
        powerType: 'invocation',
        isSpecialAbility: false,
        isInherent: false
      };

      if (buildModalMode === 'edit_invocation' && editingTargetIndex !== null) {
        const updated = [...knownInvocations];
        updated[editingTargetIndex] = newInv;
        updateField('invocations', updated);
      } else if (buildModalMode === 'edit_special_ability' && editingTargetIndex !== null) {
        // Shifted from special ability to invocation!
        const updatedAbs = specialAbilities.filter((_, i) => i !== editingTargetIndex);
        updateField('special_abilities', updatedAbs);
        updateField('invocations', [...knownInvocations, newInv]);
      } else {
        updateField('invocations', [...knownInvocations, newInv]);
      }
    }

    setIsBuildModalOpen(false);
    setEditingTargetIndex(null);
    AudioService.playCriticalChime(true);
  };

  // ═══════════════════════════════════════════════════════════════════════════
  // COMBINED CHARACTER'S INVOCATIONS & SPECIAL ABILITIES CATALOG
  // ═══════════════════════════════════════════════════════════════════════════
  const characterPowers = useMemo(() => {
    const invs = knownInvocations.map((inv, idx) => ({
      ...inv,
      powerType: 'invocation',
      originalIndex: idx
    }));
    const abs = specialAbilities.map((abil, idx) => ({
      ...abil,
      powerType: 'special_ability',
      originalIndex: idx
    }));
    return [...invs, ...abs];
  }, [knownInvocations, specialAbilities]);

  const filteredCharacterPowers = useMemo(() => {
    return characterPowers.filter(p => {
      // Type filter
      if (catalogTypeFilter === 'invocations' && p.powerType !== 'invocation') return false;
      if (catalogTypeFilter === 'special_abilities' && p.powerType !== 'special_ability') return false;

      // Discipline filter
      if (catalogDisciplineFilter !== 'all') {
        const disc = (p.discipline || '').toLowerCase();
        if (!disc.includes(catalogDisciplineFilter.toLowerCase())) return false;
      }

      // Search query
      if (catalogSearch.trim()) {
        const q = catalogSearch.toLowerCase();
        const matchName = (p.name || '').toLowerCase().includes(q);
        const matchDesc = (p.description || '').toLowerCase().includes(q);
        const matchDisc = (p.discipline || '').toLowerCase().includes(q);
        const matchSub = (p.subSkill || '').toLowerCase().includes(q);
        const matchDmg = (p.damage || '').toLowerCase().includes(q);
        if (!matchName && !matchDesc && !matchDisc && !matchSub && !matchDmg) return false;
      }

      return true;
    });
  }, [characterPowers, catalogTypeFilter, catalogDisciplineFilter, catalogSearch]);

  const totalCharacterCP = useMemo(() => {
    const invCP = knownInvocations.reduce((acc, inv) => acc + (parseInt(inv.cp, 10) || 1), 0);
    const abilCP = specialAbilities.reduce((acc, a) => acc + (parseInt(a.cp, 10) || 5), 0);
    return { invCP, abilCP, total: invCP + abilCP };
  }, [knownInvocations, specialAbilities]);

  // Combined Omnicortex Catalog (Invocations + Canonical Special Abilities)
  const combinedOmnicortexCatalog = useMemo(() => {
    const invocations = ALL_CATALOG_INVOCATIONS.map(inv => ({
      ...inv,
      powerType: 'invocation'
    }));
    const abilities = CANONICAL_SPECIAL_ABILITIES.map(abil => ({
      ...abil,
      powerType: 'special_ability'
    }));
    return [...invocations, ...abilities];
  }, []);

  const filteredOmnicortexCatalog = useMemo(() => {
    return combinedOmnicortexCatalog.filter(item => {
      if (omnicortexTypeFilter === 'invocations' && item.powerType !== 'invocation') return false;
      if (omnicortexTypeFilter === 'special_abilities' && item.powerType !== 'special_ability') return false;

      if (omnicortexDisciplineFilter !== 'all') {
        const disc = (item.discipline || '').toLowerCase();
        if (!disc.includes(omnicortexDisciplineFilter.toLowerCase())) return false;
      }

      if (omnicortexSearch.trim()) {
        const q = omnicortexSearch.toLowerCase();
        const matchName = (item.name || '').toLowerCase().includes(q);
        const matchDesc = (item.description || '').toLowerCase().includes(q);
        const matchDisc = (item.discipline || '').toLowerCase().includes(q);
        const matchSub = (item.subSkill || '').toLowerCase().includes(q);
        const matchDmg = (item.damage || '').toLowerCase().includes(q);
        if (!matchName && !matchDesc && !matchDisc && !matchSub && !matchDmg) return false;
      }

      return true;
    });
  }, [combinedOmnicortexCatalog, omnicortexTypeFilter, omnicortexDisciplineFilter, omnicortexSearch]);

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center bg-black/85 backdrop-blur-md p-2 sm:p-6 pt-8 sm:pt-12 pb-12 overflow-y-auto select-none font-sans">
      <div className="bg-[#0c121e] border border-purple-500/40 rounded-2xl max-w-5xl w-full p-4 sm:p-6 shadow-[0_0_50px_rgba(168,85,247,0.2)] text-slate-100 space-y-4">
        
        {/* Modal Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-purple-900/60 pb-3.5">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl p-1.5 bg-purple-950/80 rounded-lg border border-purple-500/40 text-purple-300">
                <Sparkles size={22} />
              </span>
              <div>
                <h2 className="text-lg sm:text-xl font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-fuchsia-200 to-cyan-200">
                  Metaphysics, Invocations &amp; Special Abilities
                </h2>
                <p className="text-xs text-slate-400">
                  Awakened Disciplines, 12 Core Focus Skills, Inherent Abilities &amp; Persona Catalog
                </p>
              </div>
            </div>
          </div>
          
          <button
            type="button"
            onClick={onClose}
            className="self-end sm:self-center px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-bold border border-slate-700 hover:border-purple-500/50 transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
          >
            <X size={14} />
            <span>Close Codex</span>
          </button>
        </div>

        {/* Latest Dice Roll Banner if present */}
        {latestRoll && (
          <div className={`p-3 rounded-lg border flex items-center justify-between transition-all ${
            latestRoll.isCritSuccess 
              ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.3)]'
              : latestRoll.isCritFail
              ? 'bg-rose-500/20 border-rose-500 text-red-200 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
              : 'bg-slate-900/95 border-purple-500/50 text-slate-100 shadow-lg'
          }`}>
            <div className="flex items-center gap-3">
              <div className="text-2xl font-bold font-mono text-purple-300 flex items-center gap-1.5">
                <span>🎲</span> {latestRoll.total}
              </div>
              <div>
                <div className="text-xs font-bold text-slate-200 flex items-center gap-2">
                  <span>{latestRoll.label}</span>
                  <span className="font-mono text-purple-300 bg-purple-950/80 px-1.5 py-0.5 rounded border border-purple-500/30 text-[10px]">
                    {latestRoll.expression}
                  </span>
                  {latestRoll.isCritSuccess && (
                    <span className="text-[10px] font-extrabold text-amber-300 uppercase tracking-wider animate-pulse">
                      ⚡ CRITICAL SUCCESS (+10 TO ROLL / MIRACULOUS TRANSCENDENCE)!
                    </span>
                  )}
                  {latestRoll.isCritFail && (
                    <span className="text-[10px] font-extrabold text-rose-400 uppercase tracking-wider">
                      💀 CRITICAL MISTAKE (FLAT -10 ROLL / DISASTROUS BACKFIRE)!
                    </span>
                  )}
                  {latestRoll.total <= 0 && (
                    <span className="text-[10px] font-extrabold text-amber-400 uppercase tracking-wider">
                      ⚠️ RESULT &le; 0: ENERGY SURGE / FIZZLE (Doubled Essence Cost &amp; Strain)!
                    </span>
                  )}
                </div>
                <div className="text-[10px] font-mono text-slate-400">
                  Rolls: [{latestRoll.rolls.map(r => r.value).join(', ')}] {latestRoll.modifier !== 0 ? (latestRoll.modifier > 0 ? `+ ${latestRoll.modifier}` : `${latestRoll.modifier}`) : ''}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLatestRoll(null)}
              className="text-slate-400 hover:text-white text-xs px-2 py-1 cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {/* Tradition / Governing Mental Attribute Configurator */}
        <div className="bg-slate-950/80 border border-purple-900/50 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-purple-300 uppercase tracking-wider flex items-center gap-1.5">
              <span>🧠</span> Attune / Key Ability:
            </span>
            <div className="flex flex-wrap items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
              {META_KEY_ABILITY_OPTIONS.map((opt) => {
                const isRecommended = attuneKeyInfo?.recommended?.attrKey === opt.value;
                const total = getAttrTotal(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    title={`${opt.tradition}${isRecommended ? ` • ★ ${attuneKeyInfo.recommended.reason}` : ''}`}
                    onClick={() => handleSelectGoverningAttr(opt.value)}
                    className={`px-2 py-0.5 rounded text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1 ${
                      governingAttr === opt.value
                        ? 'bg-purple-950 text-purple-200 border border-purple-500/60 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>{opt.label.replace(/\s*\([^)]*\)/, '')}</span>
                    <span className="text-amber-300">+{total}</span>
                    {isRecommended && <span className="text-cyan-400 text-[10px]" title={attuneKeyInfo.recommended.reason}>★</span>}
                  </button>
                );
              })}
            </div>
            {attuneKeyInfo?.recommended?.reason && (
              <span className="text-[10px] font-sans text-cyan-300/80">
                ★ {attuneKeyInfo.recommended.reason}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-slate-400">Attune Skill Rank:</span>
            <span className="px-2 py-0.5 rounded bg-purple-950 border border-purple-500/40 text-purple-300 font-bold">
              {attuneRank} Ranks (+{totalAttune})
            </span>
          </div>
        </div>

        {/* Dedicated Essence Pool & Channeling Hub */}
        <div className="bg-slate-950/90 border border-purple-900/60 rounded-xl p-3.5 space-y-2.5 shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="text-sm font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                <span>💠</span> Essence Reservoir:
              </span>
              <div className="flex items-center gap-1.5 font-mono">
                <span className={`text-base font-extrabold ${currentEssence === 0 ? 'text-rose-400 animate-pulse' : 'text-cyan-200'}`}>
                  {currentEssence}
                </span>
                <span className="text-slate-500 text-xs">/</span>
                <span className="text-xs text-slate-300 font-bold">{maxEssencePool} Max</span>
              </div>
              <div className="flex items-center gap-1 ml-2">
                <button
                  type="button"
                  onClick={() => handleAdjustEssence(-1)}
                  disabled={currentEssence <= 0}
                  className="w-6 h-6 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 flex items-center justify-center font-bold text-xs cursor-pointer disabled:opacity-40"
                  title="Spend 1 Essence"
                >
                  -1
                </button>
                <button
                  type="button"
                  onClick={() => handleAdjustEssence(1)}
                  disabled={currentEssence >= maxEssencePool}
                  className="w-6 h-6 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 flex items-center justify-center font-bold text-xs cursor-pointer disabled:opacity-40"
                  title="Gain 1 Essence"
                >
                  +1
                </button>
                <button
                  type="button"
                  onClick={handleLightRestEssence}
                  className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 text-purple-300 border border-purple-900/60 text-[10px] font-mono font-bold cursor-pointer"
                  title="Light Rest: Recover Key Ability Modifier (min 1) per hour"
                >
                  Light Rest (+{Math.max(1, governingAttrTotal)})
                </button>
                <button
                  type="button"
                  onClick={handleRestoreFullEssence}
                  className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-900/60 text-[10px] font-mono font-bold cursor-pointer"
                  title="Full Rest: 100% Restore"
                >
                  Full Rest
                </button>
              </div>
            </div>

            {/* Formula Breakdown Tooltip / Badge */}
            <div className="text-[11px] font-mono text-slate-400 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-800 flex items-center gap-2">
              <span title="Sum of all 6 Ability Scores">Substrate: <strong className="text-slate-200">+{abilitySubstrate}</strong></span>
              <span className="text-slate-600">•</span>
              <span title="Attune Skill Rank">Conduit (Attune): <strong className="text-purple-300">+{attuneRank}</strong></span>
              <span className="text-slate-600">•</span>
              <span title="Sum of ranks across all known Discipline focus skills">Breadth: <strong className="text-cyan-300">+{totalDisciplineRanks}</strong></span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
            <div 
              className={`h-full transition-all duration-300 ${
                currentEssence === 0 
                  ? 'bg-rose-600' 
                  : currentEssence / maxEssencePool < 0.25 
                    ? 'bg-amber-500' 
                    : 'bg-gradient-to-r from-purple-600 to-cyan-500'
              }`}
              style={{ width: `${maxEssencePool > 0 ? (currentEssence / maxEssencePool) * 100 : 0}%` }}
            />
          </div>

          {/* The Burn Warning */}
          {currentEssence === 0 && (
            <div className="bg-rose-950/70 border border-rose-600/70 text-rose-300 text-xs px-3 py-1.5 rounded-lg flex items-center justify-between font-mono animate-pulse">
              <span>🔥 <strong>THE BURN ACTIVE:</strong> Essence Pool depleted! Each point of Essence needed deals <strong>2 points of direct Health damage</strong> (bypasses DR &amp; Stamina).</span>
            </div>
          )}
        </div>

        {/* 3 Main Navigation Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-slate-950/90 p-1.5 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab('disciplines')}
            className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'disciplines'
                ? 'bg-purple-950 text-purple-200 border border-purple-500/60 shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <span>🔮</span>
            <span>Disciplines &amp; Awakened ({awakenedList.length}/6)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('character_catalog');
              setCatalogTypeFilter('all');
            }}
            className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'character_catalog' || activeTab === 'invocations' || activeTab === 'special_abilities'
                ? 'bg-purple-950 text-purple-200 border border-purple-500/60 shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <span>📋</span>
            <span>Persona's Catalog ({characterPowers.length} Active Powers)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('omnicortex_catalog')}
            className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'omnicortex_catalog'
                ? 'bg-purple-950 text-purple-200 border border-purple-500/60 shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <span>📚</span>
            <span>Omnicortex Catalog ({combinedOmnicortexCatalog.length} Formulas)</span>
          </button>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* TAB 1: CONSOLIDATED DISCIPLINES & AWAKENED FEATURE (LIST LAYOUT)  */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        <MetaphysicsDisciplinesTab
          activeTab={activeTab}
          awakenedList={awakenedList}
          getNum={getNum}
          handleToggleAwakened={handleToggleAwakened}
          isDisciplineAwakened={isDisciplineAwakened}
          updateField={updateField}
        />
        <MetaphysicsCharacterCatalogTab
          activeTab={activeTab}
          calculateInvocationScore={calculateInvocationScore}
          catalogDisciplineFilter={catalogDisciplineFilter}
          catalogSearch={catalogSearch}
          catalogTypeFilter={catalogTypeFilter}
          charFaction={charFaction}
          charOccupation={charOccupation}
          charOrigin={charOrigin}
          charSpecies={charSpecies}
          characterData={characterData}
          characterPowers={characterPowers}
          filteredCharacterPowers={filteredCharacterPowers}
          handleCodifyToInvocation={handleCodifyToInvocation}
          handleOpenEditInvocation={handleOpenEditInvocation}
          handleOpenEditSpecialAbility={handleOpenEditSpecialAbility}
          handleRemoveKnownInvocation={handleRemoveKnownInvocation}
          handleRemoveSpecialAbility={handleRemoveSpecialAbility}
          handleRepurposeToSpecialAbility={handleRepurposeToSpecialAbility}
          handleRollInvocation={handleRollInvocation}
          handleUpdateInvocationRank={handleUpdateInvocationRank}
          knownInvocations={knownInvocations}
          openDiceRoller={openDiceRoller}
          setActiveTab={setActiveTab}
          setBuildModalMode={setBuildModalMode}
          setCatalogDisciplineFilter={setCatalogDisciplineFilter}
          setCatalogSearch={setCatalogSearch}
          setCatalogTypeFilter={setCatalogTypeFilter}
          setCustomForm={setCustomForm}
          setIsBuildModalOpen={setIsBuildModalOpen}
          specialAbilities={specialAbilities}
          totalCharacterCP={totalCharacterCP}
        />
        <MetaphysicsOmnicortexTab
          activeTab={activeTab}
          calculateInvocationScore={calculateInvocationScore}
          charFaction={charFaction}
          charOccupation={charOccupation}
          charOrigin={charOrigin}
          charSpecies={charSpecies}
          characterData={characterData}
          combinedOmnicortexCatalog={combinedOmnicortexCatalog}
          filteredOmnicortexCatalog={filteredOmnicortexCatalog}
          handleAddSpecialAbility={handleAddSpecialAbility}
          handleLearnInvocation={handleLearnInvocation}
          handleRepurposeToSpecialAbility={handleRepurposeToSpecialAbility}
          knownInvocations={knownInvocations}
          omnicortexDisciplineFilter={omnicortexDisciplineFilter}
          omnicortexSearch={omnicortexSearch}
          omnicortexTypeFilter={omnicortexTypeFilter}
          setOmnicortexDisciplineFilter={setOmnicortexDisciplineFilter}
          setOmnicortexSearch={setOmnicortexSearch}
          setOmnicortexTypeFilter={setOmnicortexTypeFilter}
          specialAbilities={specialAbilities}
        />

        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* SUB-MODAL: UNIFIED BUILD & EDIT POWER MODAL                         */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        <MetaphysicsBuildPowerModal
          buildModalMode={buildModalMode}
          customForm={customForm}
          handleSaveCustomForm={handleSaveCustomForm}
          isBuildModalOpen={isBuildModalOpen}
          setCustomForm={setCustomForm}
          setIsBuildModalOpen={setIsBuildModalOpen}
        />

      </div>
    </div>
  );
};

export default React.memo(MetaphysicsModal);

