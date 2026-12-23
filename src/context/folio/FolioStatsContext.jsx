import React, { createContext, useContext, useMemo, useCallback, useEffect } from 'react';
import { useDBMCatalog } from '../DBMContext';
import { useFolioIdentity, DEFAULT_CHARACTER } from './FolioIdentityContext';
import { ALL_CANONICAL_SKILLS, resolveCanonicalSkillAlias, resolveCanonicalOrCortexSkill, resolveAllCortexSkillsFromSpec, BANNED_SKILL_CATEGORY_TOKENS } from '../../data/skillsData';
import {
  POOL_KEY_TO_SKILL_SOURCE,
  hydrateSkillSources,
  reconcileCharacterSkillRanks,
  updateManualSkillRank
} from '../../engines/tangentIdentityEngine';
import { 
  enrichItemWithModifiers, 
  parseModifiersFromText,
  getSkillCheckBreakdown,
  isSkillTargetMatch,
  extractEquipmentSkillModifiers
} from '../../engines/tangentModifierEngine';
import { 
  resolveCatalogItem,
  calculateFullSpeciesCost,
  getSpeciesComponentDataset,
  formatGrantedCost,
  computeEconomyBreakdown
} from '../../engines/tangentEntityEngines';
import { getSpeciesRestProfile } from '../../engines/tangentRestEngine';
import { calculateCharacterWealth } from '../../engines/tangentEconEngine';
import { getEnrichedTraitData } from '../../data/speciesTraitsData';
import { getEnrichedFeatureData } from '../../data/featuresData';
import {
  formatSpeciesTrait,
  cleanTraitDescriptionText,
  isCorruptedTraitDescription,
  isGeneratedTraitId
} from '../../utils/speciesDisplayUtils';
import { showToast } from '../ToastContext';

import { ATTR_NAME_TO_ID, PRIMARY_TO_SUB_ATTR, SUB_TO_PRIMARY_ATTR, normalizeTraitName } from './folioStatsConstants';
import { computeFolioModifiers } from './folioModifiersEngine';
import { computeFolioDerivedStats } from './folioDerivedStatsEngine';

export { ATTR_NAME_TO_ID, PRIMARY_TO_SUB_ATTR, SUB_TO_PRIMARY_ATTR, normalizeTraitName };

export const DEFAULT_STATS_FALLBACK = {
  computeSpentCP: () => 0,
  economyBreakdown: {},
  derivedStats: {
    stamina: 0,
    toughness: 0,
    fortitude: 2,
    wisdom: 0,
    will: 2,
    charisma: 0,
    maxKarmaDebt: 1,
    baseHealth: 30,
    baseVitality: 30,
    baseStructure: 60,
    health: 30,
    vitality: 30,
    structure: 60,
    maxKarma: 3,
    maxAllowed: 120,
    armorRating: 0,
    energyShielding: 0,
    effectiveArmorRating: 0,
    effectiveEnergyShielding: 0,
    armorLocations: {},
    totalCredits: 1000,
    tradeGoods: 0,
    totalDebits: 0,
    netWorth: 1000,
    totalCashOnHand: 1000
  },
  computedModifiers: {
    attributeMods: {},
    combatMods: {},
    saveMods: {},
    skillMods: {},
    identityPools: {},
    activeFeatureModifiers: [],
    activeTraitModifiers: [],
    activeHindranceModifiers: [],
    activeEquipmentModifiers: [],
    activeSkillModifiers: []
  },
  saveMods: {},
  activeFeatureModifiers: [],
  activeTraitModifiers: [],
  activeHindranceModifiers: [],
  activeEquipmentModifiers: [],
  activeSkillModifiers: [],
  getSkillBreakdown: () => ({ total: 0 }),
  getAttrMod: () => 0,
  getAttrTotal: (attrId) => (SUB_TO_PRIMARY_ATTR[attrId] ? 2 : 0),
  getSubAttrBase: () => 2,
  enabledMovementModes: ['walk'],
  calculateFullSpeciesCost: () => 0,
  speciesComponentData: {},
  allocatePoolSkillRank: () => {},
  togglePoolTrait: () => {},
  removePoolTrait: () => {},
  togglePoolFeature: () => {},
  removePoolFeature: () => {},
  allocatePoolAttribute: () => {},
  handleAddSkill: () => {},
  handleDeleteSkill: () => {},
  handleAddSpecialization: () => {},
  handleUpdateSpecialization: () => {},
  handleDeleteSpecialization: () => {}
};

export const FolioStatsContext = globalThis.__TANGENT_FOLIO_STATS_CONTEXT__ || (globalThis.__TANGENT_FOLIO_STATS_CONTEXT__ = createContext(DEFAULT_STATS_FALLBACK));

export const useFolioStats = () => {
  const context = useContext(FolioStatsContext);
  if (!context) {
    console.warn('[useFolioStats] Hook called outside of FolioStatsSliceProvider. Returning fallback empty state.');
    return DEFAULT_STATS_FALLBACK;
  }
  return context;
};

export const FolioStatsSliceProvider = ({ children }) => {
  const { characterData: rawCharacterData, setCharacterData, triggerSave, isReadOnly } = useFolioIdentity();
  const characterData = (rawCharacterData && typeof rawCharacterData === 'object') ? rawCharacterData : DEFAULT_CHARACTER;
  const dbContext = useDBMCatalog() || {};
  const dbData = dbContext.dbData || {};

  // Comprehensive Identity & Modifier Calculation Engine
  const computedModifiers = useMemo(
    () => computeFolioModifiers({ characterData, dbData }),
    [characterData, dbData]
  );


  // Helper to get allocated identity pool attribute points (stored in characterData[attrId] alongside CP/AP purchases)
  const getGrantedPoolAttrPts = useCallback((attrId, data = characterData) => {
    if (!data || !attrId) return 0;
    return (
      (parseInt(data.speciesAllocations?.attributes?.[attrId] || 0, 10) || 0) +
      (parseInt(data.occuAllocations?.attributes?.[attrId] || 0, 10) || 0) +
      (parseInt(data.originAllocations?.attributes?.[attrId] || 0, 10) || 0) +
      (parseInt(data.factionAllocations?.attributes?.[attrId] || 0, 10) || 0)
    );
  }, [characterData]);

  // Helper to get strictly CP/AP purchased primary attribute base (excluding species/identity pool bonuses)
  const getPrimaryPurchasedBase = useCallback((attrId, data = characterData) => {
    if (!data || !attrId) return 0;
    const rawVal = parseInt(data[attrId] || 0, 10) || 0;
    return Math.max(0, rawVal - getGrantedPoolAttrPts(attrId, data));
  }, [characterData, getGrantedPoolAttrPts]);

  // Attribute Mod & Total Calculation Helpers
  const getAttrMod = useCallback((attrId) => {
    const userMod = parseInt(characterData[`${attrId}-mod`] || 0, 10) || 0;
    const identityMod = computedModifiers.attributeMods[attrId] || 0;
    let saveMod = 0;
    if (attrId === 'attr-fortitude') saveMod = computedModifiers.saveMods?.Fortitude || 0;
    else if (attrId === 'attr-reflex') saveMod = computedModifiers.saveMods?.Reflex || 0;
    else if (attrId === 'attr-will' || attrId === 'attr-willpower') saveMod = computedModifiers.saveMods?.Will || 0;
    let primaryModEffect = 0;
    if (SUB_TO_PRIMARY_ATTR[attrId]) {
      const primaryKey = SUB_TO_PRIMARY_ATTR[attrId];
      const pUserMod = parseInt(characterData[`${primaryKey}-mod`] || 0, 10) || 0;
      const pIdentityMod = computedModifiers.attributeMods[primaryKey] || 0;
      primaryModEffect = (pUserMod + pIdentityMod) * 2;
    }
    return primaryModEffect + userMod + identityMod + saveMod;
  }, [characterData, computedModifiers.attributeMods, computedModifiers.saveMods]);

  // Helper to get dynamic sub-attribute base strictly from CP/AP purchased Primary Attribute: (Purchased Primary * 2) + 2
  const getSubAttrBase = useCallback((subKey, data = characterData) => {
    const primaryKey = SUB_TO_PRIMARY_ATTR[subKey];
    if (!primaryKey) return 2;
    const pVal = getPrimaryPurchasedBase(primaryKey, data);
    return (pVal * 2) + 2;
  }, [characterData, getPrimaryPurchasedBase]);

  const getAttrTotal = useCallback((attrId) => {
    let val;
    if (SUB_TO_PRIMARY_ATTR[attrId]) {
      const primaryKey = SUB_TO_PRIMARY_ATTR[attrId];
      const pVal = getPrimaryPurchasedBase(primaryKey, characterData);
      const base = (pVal * 2) + 2;
      const rawPVal = parseInt(characterData[primaryKey] || 0, 10) || 0;
      const rawUnmodifiedBase = (rawPVal * 2) + 2;
      const explicitRaw = characterData[attrId] ?? (
        attrId === 'attr-logic' ? characterData['attr-reason'] :
        attrId === 'attr-reason' ? characterData['attr-logic'] :
        attrId === 'attr-will' ? characterData['attr-willpower'] :
        attrId === 'attr-willpower' ? characterData['attr-will'] :
        undefined
      );
      const parsedExplicit = parseInt(explicitRaw, 10);
      const purchasedBonus = (!isNaN(parsedExplicit) && parsedExplicit > 0)
        ? Math.max(0, parsedExplicit - rawUnmodifiedBase)
        : 0;
      val = base + purchasedBonus;
    } else {
      val = getPrimaryPurchasedBase(attrId, characterData);
    }
    return val + getAttrMod(attrId);
  }, [characterData, getAttrMod, getPrimaryPurchasedBase]);

  // Skill Check Breakdown Helper (Score, Attribute Used, Rank, Modifiers, Equipment)
  const getSkillBreakdown = useCallback((skill, extraOptions = {}) => {
    return getSkillCheckBreakdown(skill, characterData, dbData, {
      attributeMods: computedModifiers.attributeMods,
      getAttrTotal,
      ...extraOptions
    });
  }, [characterData, dbData, computedModifiers.attributeMods, getAttrTotal]);

  // Derived Stats Auto-Calculation
  const derivedStats = useMemo(
    () => computeFolioDerivedStats({
      characterData,
      dbData,
      computedModifiers,
      getAttrTotal,
      getAttrMod,
      getSubAttrBase,
      getGrantedPoolAttrPts
    }),
    [characterData, dbData, computedModifiers, getAttrTotal, getAttrMod, getSubAttrBase, getGrantedPoolAttrPts]
  );


  // Automatically keep health/vitality/structure/karma synchronized if unmodified (or below base)
  useEffect(() => {
    setCharacterData(prev => {
      let needsUpdate = false;
      const updates = {};
      
      const currentHealth = parseInt(prev.health, 10);
      if (isNaN(currentHealth) || currentHealth < derivedStats.health) {
        updates.health = derivedStats.health;
        needsUpdate = true;
      }
      
      const currentVitality = parseInt(prev.vitality, 10);
      if (isNaN(currentVitality) || currentVitality < derivedStats.vitality) {
        updates.vitality = derivedStats.vitality;
        needsUpdate = true;
      }

      const currentStructure = parseInt(prev.structure, 10);
      if (isNaN(currentStructure) || currentStructure < 60) {
        updates.structure = derivedStats.structure;
        needsUpdate = true;
      }
      
      const currentKarma = parseInt(prev.karma, 10);
      if (isNaN(currentKarma)) {
        updates.karma = derivedStats.maxKarma;
        needsUpdate = true;
      }

      const currentPlotPoints = parseInt(prev['plot-points'], 10);
      if (isNaN(currentPlotPoints)) {
        updates['plot-points'] = 0;
        needsUpdate = true;
      }
      
      if (needsUpdate) {
        return { ...prev, ...updates };
      }
      return prev;
    });
  }, [derivedStats.health, derivedStats.vitality, derivedStats.structure, derivedStats.maxKarma, setCharacterData]);

  // Comprehensive Character Point & Pool Economy Calculation
  const economyBreakdown = useMemo(() => {
    return computeEconomyBreakdown(characterData, {
      derivedStats,
      dbData,
      identityPools: computedModifiers.identityPools
    });
  }, [characterData, derivedStats, computedModifiers.identityPools, dbData]);

  // Top level computed spent CP
  const computeSpentCP = useCallback(() => {
    return economyBreakdown.spentCP;
  }, [economyBreakdown]);

  // Dynamically compute which movement modes are currently enabled for the character
  const enabledMovementModes = useMemo(() => {
    const modes = new Set(['walk']); // Ground walk is always enabled as base

    ['swim', 'climb', 'fly', 'burrow', 'flicker'].forEach(mode => {
      const val = parseInt(characterData[`move-${mode}`] || 0, 10);
      if (val > 0) modes.add(mode);
    });

    const speciesVal = characterData['char-species'];
    const speciesObj = typeof speciesVal === 'object' ? speciesVal : (dbData.species || []).find(s => (s.name || s.id || '').toLowerCase() === String(speciesVal || '').toLowerCase());
    if (speciesObj) {
      const moveArray = Array.isArray(speciesObj.movement) ? speciesObj.movement : [];
      const moveStr = JSON.stringify(speciesObj).toLowerCase();
      if (moveArray.some(m => String(m).includes('swim')) || moveStr.includes('swim') || moveStr.includes('aquatic') || moveStr.includes('amphibious')) modes.add('swim');
      if (moveArray.some(m => String(m).includes('climb')) || moveStr.includes('climb') || moveStr.includes('arboreal')) modes.add('climb');
      if (moveArray.some(m => String(m).includes('fly') || String(m).includes('wing')) || moveStr.includes('flight') || moveStr.includes('winged') || moveStr.includes('aerial')) modes.add('fly');
      if (moveArray.some(m => String(m).includes('burrow')) || moveStr.includes('burrow')) modes.add('burrow');
      if (moveArray.some(m => String(m).includes('flicker') || String(m).includes('phase')) || moveStr.includes('flicker') || moveStr.includes('teleport')) modes.add('flicker');
    }

    const allFeats = [
      ...(Array.isArray(characterData.features) ? characterData.features : []),
      ...(Array.isArray(characterData.augmentations) ? characterData.augmentations : []),
      ...(Array.isArray(characterData.awakened) ? characterData.awakened : [])
    ];

    allFeats.forEach(f => {
      const name = (typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f)).toLowerCase();
      const desc = (typeof f === 'object' ? (f.description || f.mechanic || '') : '').toLowerCase();
      const combined = `${name} ${desc}`;

      if (combined.includes('swim') || combined.includes('amphibious') || combined.includes('aquatic')) modes.add('swim');
      if (combined.includes('climb') || combined.includes('climber') || combined.includes('arboreal')) modes.add('climb');
      if (combined.includes('fly') || combined.includes('flight') || combined.includes('wings') || combined.includes('winged') || combined.includes('jetpack') || combined.includes('aerial')) modes.add('fly');
      if (combined.includes('burrow') || combined.includes('tunneler') || combined.includes('burrowing')) modes.add('burrow');
      if (combined.includes('flicker') || combined.includes('phase shift') || combined.includes('dimension') || combined.includes('teleport') || combined.includes('blink')) modes.add('flicker');
    });

    return Array.from(modes);
  }, [characterData, dbData.species]);

  // Identity Pool Allocation Helpers (Skills, Features, Attributes)
  const allocatePoolSkillRank = useCallback((poolKey, skillName, newRank, delta, maxSP = 20) => {
    if (isReadOnly) return;
    if (!skillName || !poolKey) return;
    const sNameLower = skillName.trim().toLowerCase();

    if (BANNED_SKILL_CATEGORY_TOKENS.has(sNameLower)) {
      return;
    }

    const effectiveSkills = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;
    const FOUNDATION_POOL_KEYS = new Set([
      'archetypeAllocations',
      'speciesAllocations',
      'originAllocations',
      'factionAllocations',
      'occuAllocations'
    ]);

    let innerName = skillName;
    const parenMatch = skillName.match(/^([^(]+)\(([^)]+)\)$/);
    if (parenMatch) {
      innerName = parenMatch[2].trim();
    } else {
      innerName = skillName.replace(/^(knowledge|vocation|discipline|metafocus)\s*[-:]?\s*/i, '').trim();
    }
    const cleanId = skillName.toLowerCase().replace(/^skill[-_]/i, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    const innerCleanId = innerName.toLowerCase().replace(/^skill[-_]/i, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    const canonSkill =
      resolveCanonicalOrCortexSkill(skillName, effectiveSkills, { allowOrSplit: true }) ||
      resolveAllCortexSkillsFromSpec(skillName, effectiveSkills)[0] ||
      null;

    const targetRankInPool = Math.max(0, parseInt(newRank, 10) || 0);
    if (FOUNDATION_POOL_KEYS.has(poolKey) && !canonSkill && targetRankInPool > 0) {
      return;
    }

    const canonicalId = String(canonSkill?.id || innerCleanId || cleanId).replace(/^skill[-_]/i, '');
    if (!canonicalId || BANNED_SKILL_CATEGORY_TOKENS.has(canonicalId.toLowerCase())) {
      return;
    }

    setCharacterData(prev => {
      const pool = prev[poolKey] || { skills: {}, features: [] };
      const currentSkills = { ...(pool.skills || {}) };
      const normalizedSkillKey = canonSkill?.name || skillName;

      // Remove any stale aliased/duplicate key pointing to the same canonical skill ID
      Object.keys(currentSkills).forEach((existingKey) => {
        if (existingKey === normalizedSkillKey || existingKey.toLowerCase() === normalizedSkillKey.toLowerCase()) {
          delete currentSkills[existingKey];
          return;
        }
        const existingResolved =
          resolveCanonicalOrCortexSkill(existingKey, effectiveSkills, { allowOrSplit: true }) ||
          resolveAllCortexSkillsFromSpec(existingKey, effectiveSkills)[0];
        const existingId = String(existingResolved?.id || existingKey)
          .replace(/^skill[-_]/i, '')
          .toLowerCase();
        if (existingId === canonicalId.toLowerCase()) {
          delete currentSkills[existingKey];
        }
      });

      if (targetRankInPool > 0) {
        currentSkills[normalizedSkillKey] = targetRankInPool;
      }

      const sources = hydrateSkillSources(prev, effectiveSkills);
      const sourceSlot = POOL_KEY_TO_SKILL_SOURCE[poolKey];
      if (sourceSlot) {
        const entry = sources[canonicalId] || (sources[canonicalId] = {});
        if (targetRankInPool > 0) {
          entry[sourceSlot] = targetRankInPool;
        } else {
          delete entry[sourceSlot];
          if (Object.keys(entry).length === 0) {
            delete sources[canonicalId];
          }
        }
      }

      const updates = {
        ...prev,
        [poolKey]: {
          ...pool,
          skills: currentSkills
        }
      };

      const reconciled = reconcileCharacterSkillRanks(updates, effectiveSkills, { explicitSources: sources });
      if (canonSkill && reconciled[`skill-${canonicalId}-rank`] > 0) {
        if (canonSkill.baseAttr && !reconciled[`skill-${canonicalId}-base`]) {
          reconciled[`skill-${canonicalId}-base`] = canonSkill.baseAttr;
        }
        if (canonSkill.group && !reconciled[`skill-${canonicalId}-group`]) {
          reconciled[`skill-${canonicalId}-group`] = canonSkill.group;
        }
        if (canonSkill.subcategory && !reconciled[`skill-${canonicalId}-subcategory`]) {
          reconciled[`skill-${canonicalId}-subcategory`] = canonSkill.subcategory;
        }
      }

      triggerSave?.(reconciled);
      return reconciled;
    });
  }, [setCharacterData, triggerSave, dbData.skills, isReadOnly]);

  const togglePoolTrait = useCallback((poolKey, traitName, traitDetail = {}, maxTraits = 2) => {
    if (isReadOnly) return;
    if (!traitName || !poolKey) return;
    const cleanTitle = normalizeTraitName(traitName);

    setCharacterData(prev => {
      const pool = prev[poolKey] || { skills: {}, traits: [], features: [] };
      const currentTraits = [...(pool.traits || [])];
      const isAlreadySelected = currentTraits.some(t => normalizeTraitName(t).toLowerCase() === cleanTitle.toLowerCase() || String(t).toLowerCase() === traitName.toLowerCase());

      let updatedPoolTraits;
      let updatedGlobalTraits = Array.isArray(prev.traits) ? [...prev.traits] : [];
      let updatedGlobalFeatures = Array.isArray(prev.features) ? [...prev.features] : [];

      if (isAlreadySelected) {
        updatedPoolTraits = currentTraits.filter(t => normalizeTraitName(t).toLowerCase() !== cleanTitle.toLowerCase() && String(t).toLowerCase() !== traitName.toLowerCase());
        updatedGlobalTraits = updatedGlobalTraits.filter(t => {
          const tName = typeof t === 'object' ? (t.name || t.title || t.id) : String(t);
          return normalizeTraitName(tName).toLowerCase() !== cleanTitle.toLowerCase() && tName.toLowerCase() !== traitName.toLowerCase();
        });
        updatedGlobalFeatures = updatedGlobalFeatures.filter(f => {
          const fName = typeof f === 'object' ? (f.name || f.title || f.id) : String(f);
          return normalizeTraitName(fName).toLowerCase() !== cleanTitle.toLowerCase() && fName.toLowerCase() !== traitName.toLowerCase();
        });
      } else {
        if (currentTraits.length >= maxTraits && poolKey !== 'originAllocations') {
          showToast({ type: 'warning', text: `Maximum of ${maxTraits} traits already selected in this pool.` });
          return prev;
        }
        const isGrantedPool = ['speciesAllocations', 'occuAllocations', 'originAllocations', 'factionAllocations'].includes(poolKey);
        updatedPoolTraits = [...currentTraits, cleanTitle];
        const isOrigin = poolKey === 'originAllocations';
        const isFreeOriginTrait = isOrigin && currentTraits.length < 2;
        const isGrantedTrait = isOrigin ? isFreeOriginTrait : isGrantedPool;

        const enrichedTrait = getEnrichedTraitData((traitDetail && (traitDetail.name || traitDetail.id)) ? traitDetail : cleanTitle) || {};
        const formattedTrait = formatSpeciesTrait((traitDetail && (traitDetail.name || traitDetail.id)) ? traitDetail : cleanTitle);
        const resolvedName = (enrichedTrait.name && !/^(?:trait|feature)[-_]/i.test(enrichedTrait.name) && !isGeneratedTraitId(enrichedTrait.name))
          ? enrichedTrait.name
          : ((formattedTrait?.name && formattedTrait.name !== 'Species Adaptation') ? formattedTrait.name : cleanTitle);
        const rawDesc = traitDetail.description || traitDetail.desc || '';
        const rawDetailMech = traitDetail.mechanic || traitDetail.mechanics || '';
        const isDupTraitMech = !rawDetailMech ||
          (rawDesc && rawDetailMech.trim().replace(/^\[|\]$/g, '').toLowerCase() === rawDesc.trim().replace(/^\[|\]$/g, '').toLowerCase());
        const resolvedMech = (!isDupTraitMech ? rawDetailMech : '') || enrichedTrait.mechanic || formattedTrait?.mechanic || '';
        const resolvedDesc = cleanTraitDescriptionText(
          (!isCorruptedTraitDescription(rawDesc) ? rawDesc : '') || enrichedTrait.description || formattedTrait?.description || '',
          resolvedMech
        );

        const rawTraitObj = {
          id: (!isGeneratedTraitId(traitDetail.id) && traitDetail.id) || (!isGeneratedTraitId(enrichedTrait.id) && enrichedTrait.id) || (!isGeneratedTraitId(formattedTrait?.id) && formattedTrait?.id) || `trait_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
          name: resolvedName,
          category: traitDetail.category || traitDetail.trait_type || enrichedTrait.trait_type || (poolKey === 'originAllocations' ? 'Origin Trait' : poolKey === 'occuAllocations' ? 'Occupation Trait' : poolKey === 'factionAllocations' ? 'Faction Trait' : 'Species Trait'),
          trait_type: traitDetail.trait_type || enrichedTrait.trait_type || (poolKey === 'originAllocations' ? 'Origin Trait' : poolKey === 'occuAllocations' ? 'Occupational Trait' : poolKey === 'factionAllocations' ? 'Faction Trait' : 'Species Trait'),
          trait_tier: traitDetail.trait_tier || traitDetail.tier || enrichedTrait.trait_tier || 'Basic',
          classification: traitDetail.classification || enrichedTrait.classification || 'Physical',
          source: poolKey === 'occuAllocations' ? 'occupation' : poolKey === 'originAllocations' ? 'origin' : poolKey === 'factionAllocations' ? 'faction' : poolKey === 'speciesAllocations' ? 'species' : poolKey.replace('Allocations', ''),
          description: resolvedDesc,
          mechanic: resolvedMech,
          mechanics: resolvedMech,
          rules: traitDetail.rules || traitDetail.special_rules || enrichedTrait.rules || '',
          special_rules: traitDetail.special_rules || traitDetail.rules || enrichedTrait.special_rules || '',
          notes: traitDetail.notes || enrichedTrait.notes || '',
          modifiers: Array.isArray(traitDetail.modifiers) && traitDetail.modifiers.length > 0 ? traitDetail.modifiers : (Array.isArray(enrichedTrait.modifiers) ? enrichedTrait.modifiers : []),
          bp: isGrantedTrait ? 0 : (traitDetail.bp !== undefined ? traitDetail.bp : 1),
          standaloneBp: traitDetail.bp !== undefined ? traitDetail.bp : 1,
          cp: isGrantedTrait ? 0 : (traitDetail.cp !== undefined ? traitDetail.cp : 1),
          standaloneCp: traitDetail.cp !== undefined ? traitDetail.cp : (traitDetail.bp !== undefined ? traitDetail.bp : 1),
          isGranted: isGrantedTrait,
          isPaidOriginTrait: isOrigin ? !isFreeOriginTrait : false
        };
        const newTraitObj = enrichItemWithModifiers(rawTraitObj, traitDetail);
        updatedGlobalTraits.push(newTraitObj);
        updatedGlobalFeatures.push(newTraitObj);
      }

      if (poolKey === 'originAllocations') {
        const reconcileOriginTraits = (list) => list.map(item => {
          const itemTitle = normalizeTraitName(typeof item === 'object' ? (item.name || item.title || item.id) : String(item)).toLowerCase();
          const pIdx = updatedPoolTraits.findIndex(pt => normalizeTraitName(typeof pt === 'object' ? (pt.name || pt.id) : pt).toLowerCase() === itemTitle);
          if (pIdx !== -1) {
            const isFree = pIdx < 2;
            return {
              ...item,
              isGranted: isFree,
              isPaidOriginTrait: !isFree,
              cp: isFree ? 0 : 1,
              bp: isFree ? 0 : 1
            };
          }
          return item;
        });
        updatedGlobalTraits = reconcileOriginTraits(updatedGlobalTraits);
        updatedGlobalFeatures = reconcileOriginTraits(updatedGlobalFeatures);
      }

      const extraFields = {};
      if (poolKey === 'occuAllocations') {
        extraFields['char-occu-traits'] = updatedPoolTraits;
        extraFields.occu_traits = updatedPoolTraits;
      } else if (poolKey === 'originAllocations') {
        extraFields['char-origin-traits'] = updatedPoolTraits;
        extraFields.origin_traits = updatedPoolTraits;
      }

      const updates = {
        ...prev,
        [poolKey]: {
          ...pool,
          traits: updatedPoolTraits
        },
        traits: updatedGlobalTraits,
        features: updatedGlobalFeatures,
        ...extraFields
      };
      triggerSave?.(updates);
      return updates;
    });
  }, [setCharacterData, triggerSave]);

  const removePoolTrait = useCallback((poolKey, traitName) => {
    if (isReadOnly) return;
    if (!traitName || !poolKey) return;
    const cleanTitle = normalizeTraitName(traitName);

    setCharacterData(prev => {
      const pool = prev[poolKey] || { skills: {}, traits: [], features: [] };
      const currentTraits = Array.isArray(pool.traits) ? pool.traits : [];
      const updatedPoolTraits = currentTraits.filter(t => normalizeTraitName(t).toLowerCase() !== cleanTitle.toLowerCase() && String(t).toLowerCase() !== traitName.toLowerCase());
      
      let currentGlobalTraits = Array.isArray(prev.traits) ? prev.traits : [];
      let updatedGlobalTraits = currentGlobalTraits.filter(t => {
        const tName = typeof t === 'object' ? (t.name || t.title || t.id) : String(t);
        return normalizeTraitName(tName).toLowerCase() !== cleanTitle.toLowerCase() && tName.toLowerCase() !== traitName.toLowerCase();
      });

      let currentGlobalFeatures = Array.isArray(prev.features) ? prev.features : [];
      let updatedGlobalFeatures = currentGlobalFeatures.filter(f => {
        const fName = typeof f === 'object' ? (f.name || f.title || f.id) : String(f);
        return normalizeTraitName(fName).toLowerCase() !== cleanTitle.toLowerCase() && fName.toLowerCase() !== traitName.toLowerCase();
      });

      if (poolKey === 'originAllocations') {
        const reconcileOriginTraits = (list) => list.map(item => {
          const itemTitle = normalizeTraitName(typeof item === 'object' ? (item.name || item.title || item.id) : String(item)).toLowerCase();
          const pIdx = updatedPoolTraits.findIndex(pt => normalizeTraitName(typeof pt === 'object' ? (pt.name || pt.id) : pt).toLowerCase() === itemTitle);
          if (pIdx !== -1) {
            const isFree = pIdx < 2;
            return {
              ...item,
              isGranted: isFree,
              isPaidOriginTrait: !isFree,
              cp: isFree ? 0 : 1,
              bp: isFree ? 0 : 1
            };
          }
          return item;
        });
        updatedGlobalTraits = reconcileOriginTraits(updatedGlobalTraits);
        updatedGlobalFeatures = reconcileOriginTraits(updatedGlobalFeatures);
      }

      const extraFields = {};
      if (poolKey === 'occuAllocations') {
        extraFields['char-occu-traits'] = updatedPoolTraits;
        extraFields.occu_traits = updatedPoolTraits;
      } else if (poolKey === 'originAllocations') {
        extraFields['char-origin-traits'] = updatedPoolTraits;
        extraFields.origin_traits = updatedPoolTraits;
      }

      const updates = {
        ...prev,
        [poolKey]: {
          ...pool,
          traits: updatedPoolTraits
        },
        traits: updatedGlobalTraits,
        features: updatedGlobalFeatures,
        ...extraFields
      };
      triggerSave?.(updates);
      return updates;
    });
  }, [setCharacterData, triggerSave]);

  const togglePoolFeature = useCallback((poolKey, featureName, featureDetail = {}, maxFeatures = 2) => {
    if (isReadOnly) return;
    if (!featureName || !poolKey) return;
    const cleanTitle = normalizeTraitName(featureName);

    setCharacterData(prev => {
      const pool = prev[poolKey] || { skills: {}, traits: [], features: [] };
      const currentFeats = [...(pool.features || [])];
      const isAlreadySelected = currentFeats.some(f => normalizeTraitName(f).toLowerCase() === cleanTitle.toLowerCase() || String(f).toLowerCase() === featureName.toLowerCase());

      let updatedPoolFeats;
      let updatedGlobalFeats = Array.isArray(prev.features) ? [...prev.features] : [];

      if (isAlreadySelected) {
        updatedPoolFeats = currentFeats.filter(f => normalizeTraitName(f).toLowerCase() !== cleanTitle.toLowerCase() && String(f).toLowerCase() !== featureName.toLowerCase());
        updatedGlobalFeats = updatedGlobalFeats.filter(f => {
          const fName = typeof f === 'object' ? (f.name || f.title || f.id) : String(f);
          return normalizeTraitName(fName).toLowerCase() !== cleanTitle.toLowerCase() && fName.toLowerCase() !== featureName.toLowerCase();
        });
      } else {
        if (currentFeats.length >= maxFeatures) {
          showToast({ type: 'warning', text: `Maximum of ${maxFeatures} features already selected in this pool.` });
          return prev;
        }
        updatedPoolFeats = [...currentFeats, cleanTitle];
        const isGrantedPool = ['speciesAllocations', 'occuAllocations', 'originAllocations', 'factionAllocations'].includes(poolKey);
        const enrichedFeat = getEnrichedFeatureData((featureDetail && (featureDetail.name || featureDetail.id)) ? featureDetail : cleanTitle) || {};
        const resolvedName = (enrichedFeat.name && !/^(?:feature|trait)[-_]/i.test(enrichedFeat.name) && !isGeneratedTraitId(enrichedFeat.name))
          ? enrichedFeat.name
          : cleanTitle;
        const rawDesc = featureDetail.description || featureDetail.desc || '';
        const rawDetailMech = featureDetail.mechanic || featureDetail.mechanics || '';
        const isDupFeatMech = !rawDetailMech ||
          (rawDesc && rawDetailMech.trim().replace(/^\[|\]$/g, '').toLowerCase() === rawDesc.trim().replace(/^\[|\]$/g, '').toLowerCase());
        const resolvedMech = (!isDupFeatMech ? rawDetailMech : '') || enrichedFeat.mechanic || '';
        const resolvedDesc = cleanTraitDescriptionText(
          (!isCorruptedTraitDescription(rawDesc) ? rawDesc : '') || enrichedFeat.description || '',
          resolvedMech
        );

        const rawFeatObj = {
          id: (!isGeneratedTraitId(featureDetail.id) && featureDetail.id) || (!isGeneratedTraitId(enrichedFeat.id) && enrichedFeat.id) || `feat_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
          name: resolvedName,
          category: featureDetail.category || enrichedFeat.category || (poolKey === 'factionAllocations' ? 'Faction Feature' : poolKey === 'speciesAllocations' ? 'Species Feature' : poolKey === 'occuAllocations' ? 'Occupation Feature' : poolKey === 'originAllocations' ? 'Origin Feature' : 'General Feature'),
          source: poolKey === 'occuAllocations' ? 'occupation' : poolKey === 'originAllocations' ? 'origin' : poolKey === 'factionAllocations' ? 'faction' : poolKey === 'speciesAllocations' ? 'species' : poolKey.replace('Allocations', ''),
          description: resolvedDesc || '',
          mechanic: resolvedMech,
          mechanics: resolvedMech,
          rules: featureDetail.rules || featureDetail.special_rules || enrichedFeat.rules || '',
          special_rules: featureDetail.special_rules || featureDetail.rules || enrichedFeat.special_rules || '',
          notes: featureDetail.notes || enrichedFeat.notes || '',
          modifiers: Array.isArray(featureDetail.modifiers) && featureDetail.modifiers.length > 0 ? featureDetail.modifiers : (Array.isArray(enrichedFeat.modifiers) ? enrichedFeat.modifiers : []),
          cp: isGrantedPool ? 0 : (featureDetail.cp !== undefined ? featureDetail.cp : 3),
          standaloneCp: featureDetail.cp !== undefined ? featureDetail.cp : 3,
          isGranted: isGrantedPool
        };
        const newFeatObj = enrichItemWithModifiers(rawFeatObj, featureDetail);
        updatedGlobalFeats.push(newFeatObj);
      }

      const updates = {
        ...prev,
        [poolKey]: {
          ...pool,
          features: updatedPoolFeats
        },
        features: updatedGlobalFeats
      };
      triggerSave?.(updates);
      return updates;
    });
  }, [setCharacterData, triggerSave]);

  const removePoolFeature = useCallback((poolKey, featureName) => {
    if (isReadOnly) return;
    if (!featureName || !poolKey) return;
    const cleanTitle = normalizeTraitName(featureName);

    setCharacterData(prev => {
      const pool = prev[poolKey] || { skills: {}, traits: [], features: [] };
      const currentFeats = Array.isArray(pool.features) ? pool.features : [];
      const updatedPoolFeats = currentFeats.filter(f => normalizeTraitName(f).toLowerCase() !== cleanTitle.toLowerCase() && String(f).toLowerCase() !== featureName.toLowerCase());
      
      const currentGlobalFeats = Array.isArray(prev.features) ? prev.features : [];
      const updatedGlobalFeats = currentGlobalFeats.filter(f => {
        const fName = typeof f === 'object' ? (f.name || f.title || f.id) : String(f);
        return normalizeTraitName(fName).toLowerCase() !== cleanTitle.toLowerCase() && fName.toLowerCase() !== featureName.toLowerCase();
      });

      const updates = {
        ...prev,
        [poolKey]: {
          ...pool,
          features: updatedPoolFeats
        },
        features: updatedGlobalFeats
      };
      triggerSave?.(updates);
      return updates;
    });
  }, [setCharacterData, triggerSave]);

  const allocatePoolAttribute = useCallback((poolKey, attrId, delta, maxPoints = 1) => {
    if (isReadOnly) return;
    if (!attrId || !poolKey) return;
    const cleanAttrKey = attrId.startsWith('attr-') ? attrId : `attr-${attrId.toLowerCase()}`;

    setCharacterData(prev => {
      const pool = prev[poolKey] || { skills: {}, features: [], attributes: {} };
      const currentAttrs = { ...(pool.attributes || {}) };
      const currentValInPool = parseInt(currentAttrs[cleanAttrKey] || 0, 10);
      const totalSpent = Object.values(currentAttrs).reduce((acc, v) => acc + (parseInt(v, 10) || 0), 0);

      if (delta > 0 && totalSpent >= maxPoints) {
        showToast({ type: 'warning', text: `All ${maxPoints} bonus attribute points in this pool have already been assigned.` });
        return prev;
      }
      if (delta < 0 && currentValInPool <= 0) {
        return prev;
      }

      const newValInPool = currentValInPool + delta;
      if (newValInPool > 0) {
        currentAttrs[cleanAttrKey] = newValInPool;
      } else {
        delete currentAttrs[cleanAttrKey];
      }

      const currentGlobalVal = parseInt(prev[cleanAttrKey] || 0, 10);
      const newGlobalVal = Math.max(0, currentGlobalVal + delta);

      let subUpdates = {};
      if (PRIMARY_TO_SUB_ATTR[cleanAttrKey]) {
        const subKey = PRIMARY_TO_SUB_ATTR[cleanAttrKey];
        const oldBase = (currentGlobalVal * 2) + 2;
        const newBase = (newGlobalVal * 2) + 2;
        const rawSub = prev[subKey] !== undefined && prev[subKey] !== null && prev[subKey] !== '' ? parseInt(prev[subKey], 10) : null;
        const hasExplicitSub = rawSub !== null && !isNaN(rawSub) && rawSub > 0;
        const currentSubVal = hasExplicitSub ? rawSub : oldBase;
        const subDelta = currentSubVal - oldBase;
        const newSubVal = newBase + subDelta;
        subUpdates[subKey] = newSubVal;
        if (subKey === 'attr-logic') subUpdates['attr-reason'] = newSubVal;
        if (subKey === 'attr-will') subUpdates['attr-willpower'] = newSubVal;
      }

      const updates = {
        ...prev,
        [poolKey]: {
          ...pool,
          attributes: currentAttrs
        },
        [cleanAttrKey]: newGlobalVal,
        ...subUpdates
      };
      triggerSave?.(updates);
      return updates;
    });
  }, [setCharacterData, triggerSave]);

  // Add Custom Skill Handler (max level 30 Stage 6 Pinnacle)
  const handleAddSkill = useCallback((skill) => {
    if (isReadOnly) return;
    const rankVal = Math.min(30, Math.max(0, parseInt(skill?.rank ?? 1, 10)));
    const effectiveSkills = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;
    const resolved = resolveCanonicalOrCortexSkill(skill, effectiveSkills);
    const targetId = String(resolved?.id || skill?.id || '').replace(/^skill[-_]/i, '');
    if (!targetId || BANNED_SKILL_CATEGORY_TOKENS.has(targetId.toLowerCase())) return;

    const rawId = skill?.id ? String(skill.id).replace(/^skill[-_]/i, '') : '';
    setCharacterData((prev) => {
      const next = {
        ...prev,
        [`skill-${targetId}-name`]: resolved?.name || skill.name,
        [`skill-${targetId}-rank`]: rankVal,
        [`skill-${targetId}-base`]: skill.baseAttr || resolved?.baseAttr || prev[`skill-${targetId}-base`] || 'attr-intellect',
        [`skill-${targetId}-group`]: resolved?.group || skill.group || 'mental',
        [`skill-${targetId}-subcategory`]: resolved?.subcategory || skill.subcategory || 'General'
      };
      [skill?.id, rawId, resolved?.v6_id].filter(Boolean).forEach((dupId) => {
        if (dupId !== targetId) {
          delete next[`skill-${dupId}-rank`];
          delete next[`skill-${dupId}-base`];
          delete next[`skill-${dupId}-mod`];
          delete next[`skill-${dupId}-name`];
          delete next[`skill-${dupId}-group`];
          delete next[`skill-${dupId}-subcategory`];
        }
      });
      let result;
      if (rankVal > 0) {
        result = updateManualSkillRank(next, targetId, rankVal, effectiveSkills);
      } else {
        const sources = hydrateSkillSources(next, effectiveSkills);
        if (sources[targetId]?.manual !== undefined) {
          delete sources[targetId].manual;
          if (Object.keys(sources[targetId]).length === 0) {
            delete sources[targetId];
          }
        }
        result = { ...next, skillSources: sources };
      }
      triggerSave(result);
      return result;
    });
  }, [setCharacterData, triggerSave, dbData.skills]);

  // Delete Custom Skill Handler
  const handleDeleteSkill = useCallback((skillId) => {
    if (isReadOnly) return;
    const effectiveSkills = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;
    setCharacterData((prev) => {
      const next = { ...prev };
      const canon = resolveCanonicalOrCortexSkill(skillId, effectiveSkills);
      const idsToDelete = new Set([
        skillId,
        String(skillId || '').replace(/^skill[-_]/i, ''),
        canon?.id ? String(canon.id).replace(/^skill[-_]/i, '') : ''
      ].filter(Boolean));

      idsToDelete.forEach((idToDel) => {
        delete next[`skill-${idToDel}-rank`];
        delete next[`skill-${idToDel}-base`];
        delete next[`skill-${idToDel}-mod`];
        delete next[`skill-${idToDel}-name`];
        delete next[`skill-${idToDel}-group`];
        delete next[`skill-${idToDel}-subcategory`];
        delete next[`skill-${idToDel}-description`];
        delete next[`skill-${idToDel}-desc`];
      });

      if (next.skillSources && typeof next.skillSources === 'object') {
        const nextSources = { ...next.skillSources };
        idsToDelete.forEach(idToDel => delete nextSources[idToDel]);
        next.skillSources = nextSources;
      }

      if (Array.isArray(next.skills)) {
        const lowerSet = new Set(Array.from(idsToDelete).map(id => id.toLowerCase()));
        next.skills = next.skills.filter((s) => {
          const sid = String(typeof s === 'object' ? (s.id || s.name || '') : s).replace(/^skill[-_]/i, '').toLowerCase();
          return !lowerSet.has(sid);
        });
      }

      if (Array.isArray(next.specializations)) {
        next.specializations = next.specializations.filter(s => !idsToDelete.has(s.baseSkillId));
      }
      triggerSave(next);
      return next;
    });
  }, [setCharacterData, triggerSave, dbData.skills]);

  // Specialization Handlers (max level 10)
  const handleAddSpecialization = useCallback((spec) => {
    if (isReadOnly) return;
    const rankVal = Math.min(10, Math.max(0, parseInt(spec.rank ?? 1, 10)));
    const newSpec = {
      id: spec.id || `spec_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name: spec.name || 'New Specialization',
      baseSkillId: spec.baseSkillId || '',
      rank: rankVal,
      mod: parseInt(spec.mod || 0, 10),
      category: spec.category || ''
    };
    setCharacterData((prev) => {
      const current = Array.isArray(prev.specializations) ? prev.specializations : [];
      const next = {
        ...prev,
        specializations: [...current, newSpec]
      };
      triggerSave(next);
      return next;
    });
  }, [setCharacterData, triggerSave]);

  const handleUpdateSpecialization = useCallback((specId, field, value) => {
    if (isReadOnly) return;
    setCharacterData((prev) => {
      const current = Array.isArray(prev.specializations) ? prev.specializations : [];
      const next = {
        ...prev,
        specializations: current.map((s) => {
          if (s.id === specId) {
            let updatedVal = value;
            if (field === 'rank') {
              updatedVal = Math.min(10, Math.max(0, parseInt(value, 10) || 0));
            } else if (field === 'mod') {
              updatedVal = parseInt(value, 10) || 0;
            }
            return { ...s, [field]: updatedVal };
          }
          return s;
        })
      };
      triggerSave(next);
      return next;
    });
  }, [setCharacterData, triggerSave]);

  const handleDeleteSpecialization = useCallback((specId) => {
    if (isReadOnly) return;
    setCharacterData((prev) => {
      const current = Array.isArray(prev.specializations) ? prev.specializations : [];
      const next = {
        ...prev,
        specializations: current.filter((s) => s.id !== specId)
      };
      triggerSave(next);
      return next;
    });
  }, [setCharacterData, triggerSave]);

  const updateTraitSkillSelection = useCallback((traitOrName, selectionPayload = {}) => {
    if (isReadOnly) return;
    if (!traitOrName) return;
    const rawId = typeof traitOrName === 'object' ? String(traitOrName.id || '').trim().toLowerCase() : '';
    const rawName = typeof traitOrName === 'object' ? (traitOrName.name || traitOrName.title || traitOrName.id || '') : String(traitOrName);
    const cleanName = normalizeTraitName(rawName).toLowerCase();

    setCharacterData(prev => {
      const nextTraitSelections = { ...(prev.traitSkillSelections || {}) };
      if (rawId) {
        nextTraitSelections[rawId] = { ...(nextTraitSelections[rawId] || {}), ...selectionPayload };
      }
      if (cleanName) {
        nextTraitSelections[cleanName] = { ...(nextTraitSelections[cleanName] || {}), ...selectionPayload };
      }

      const matchesTrait = (t) => {
        if (!t) return false;
        const tId = typeof t === 'object' ? String(t.id || '').trim().toLowerCase() : '';
        const tName = normalizeTraitName(typeof t === 'object' ? (t.name || t.title || t.id) : String(t)).toLowerCase();
        return (rawId && tId === rawId) || (cleanName && tName === cleanName);
      };

      const nextTraits = Array.isArray(prev.traits)
        ? prev.traits.map(t => {
            if (!matchesTrait(t)) return t;
            const baseObj = typeof t === 'object' ? t : { name: String(t) };
            return { ...baseObj, ...selectionPayload };
          })
        : prev.traits;

      const nextFeatures = Array.isArray(prev.features)
        ? prev.features.map(f => {
            if (!matchesTrait(f)) return f;
            const baseObj = typeof f === 'object' ? f : { name: String(f) };
            return { ...baseObj, ...selectionPayload };
          })
        : prev.features;

      const updates = {
        ...prev,
        traitSkillSelections: nextTraitSelections,
        traits: nextTraits,
        features: nextFeatures
      };
      triggerSave?.(updates);
      return updates;
    });
  }, [setCharacterData, triggerSave]);

  const updateFeatureSkillSelection = useCallback((featureOrName, selectionPayload = {}) => {
    if (isReadOnly) return;
    if (!featureOrName) return;
    const rawId = typeof featureOrName === 'object' ? String(featureOrName.id || '').trim().toLowerCase() : '';
    const rawName = typeof featureOrName === 'object' ? (featureOrName.name || featureOrName.title || featureOrName.id || '') : String(featureOrName);
    const cleanName = normalizeTraitName(rawName).toLowerCase();

    setCharacterData(prev => {
      const nextFeatSelections = { ...(prev.featureSkillSelections || {}) };
      if (rawId) {
        nextFeatSelections[rawId] = { ...(nextFeatSelections[rawId] || {}), ...selectionPayload };
      }
      if (cleanName) {
        nextFeatSelections[cleanName] = { ...(nextFeatSelections[cleanName] || {}), ...selectionPayload };
      }

      const matchesFeat = (f) => {
        if (!f) return false;
        const fId = typeof f === 'object' ? String(f.id || '').trim().toLowerCase() : '';
        const fName = normalizeTraitName(typeof f === 'object' ? (f.name || f.title || f.id) : String(f)).toLowerCase();
        return (rawId && fId === rawId) || (cleanName && fName === cleanName);
      };

      const nextFeatures = Array.isArray(prev.features)
        ? prev.features.map(f => {
            if (!matchesFeat(f)) return f;
            const baseObj = typeof f === 'object' ? f : { name: String(f) };
            return { ...baseObj, ...selectionPayload };
          })
        : prev.features;

      const updates = {
        ...prev,
        featureSkillSelections: nextFeatSelections,
        features: nextFeatures
      };
      triggerSave?.(updates);
      return updates;
    });
  }, [setCharacterData, triggerSave]);

  const speciesComponentData = useMemo(() => getSpeciesComponentDataset(), []);

  const value = useMemo(() => ({
    computedModifiers,
    saveMods: computedModifiers.saveMods,
    activeFeatureModifiers: computedModifiers.activeFeatureModifiers,
    activeTraitModifiers: computedModifiers.activeTraitModifiers,
    activeHindranceModifiers: computedModifiers.activeHindranceModifiers,
    activeEquipmentModifiers: computedModifiers.activeEquipmentModifiers,
    activeSkillModifiers: computedModifiers.activeSkillModifiers,
    getSkillBreakdown,
    getAttrMod,
    getAttrTotal,
    getSubAttrBase,
    derivedStats,
    economyBreakdown,
    computeSpentCP,
    enabledMovementModes,
    calculateFullSpeciesCost,
    speciesComponentData,
    allocatePoolSkillRank,
    togglePoolTrait,
    removePoolTrait,
    togglePoolFeature,
    removePoolFeature,
    allocatePoolAttribute,
    handleAddSkill,
    handleDeleteSkill,
    handleAddSpecialization,
    handleUpdateSpecialization,
    handleDeleteSpecialization,
    updateTraitSkillSelection,
    updateFeatureSkillSelection
  }), [
    computedModifiers,
    getSkillBreakdown,
    getAttrMod,
    getAttrTotal,
    getSubAttrBase,
    derivedStats,
    economyBreakdown,
    computeSpentCP,
    enabledMovementModes,
    calculateFullSpeciesCost,
    speciesComponentData,
    allocatePoolSkillRank,
    togglePoolTrait,
    removePoolTrait,
    togglePoolFeature,
    removePoolFeature,
    allocatePoolAttribute,
    handleAddSkill,
    handleDeleteSkill,
    handleAddSpecialization,
    handleUpdateSpecialization,
    handleDeleteSpecialization,
    updateTraitSkillSelection,
    updateFeatureSkillSelection
  ]);

  return (
    <FolioStatsContext.Provider value={value}>
      {children}
    </FolioStatsContext.Provider>
  );
};

