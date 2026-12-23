import { getSpeciesRestProfile } from '../../engines/tangentRestEngine';
import { calculateCharacterWealth } from '../../engines/tangentEconEngine';
import { resolveCatalogItem } from '../../engines/tangentEntityEngines';
import { resolveCanonicalSkillAlias } from '../../data/skillsData';
import { SUB_TO_PRIMARY_ATTR } from './folioStatsConstants';

export function computeFolioDerivedStats({
  characterData,
  dbData,
  computedModifiers,
  getAttrTotal,
  getAttrMod,
  getSubAttrBase,
  getGrantedPoolAttrPts
}) {
    const strength = getAttrTotal('attr-strength');
    const might = getAttrTotal('attr-might');
    const agility = getAttrTotal('attr-agility');
    const reflex = getAttrTotal('attr-reflex');
    const stamina = getAttrTotal('attr-stamina');

    // In Tangent, Stamina directly determines base Toughness to reduce wound damage point-for-point
    const toughness = stamina;

    const fortitude = getAttrTotal('attr-fortitude');
    const intellect = getAttrTotal('attr-intellect');
    const logic = getAttrTotal('attr-logic');

    const wisdom = getAttrTotal('attr-wisdom');

    const will = getAttrTotal('attr-will');

    const charisma = getAttrTotal('attr-charisma');
    const etiquette = getAttrTotal('attr-etiquette');
    // Debt limit in Tangent RPG is Charisma score + 1
    const maxKarmaDebt = Math.max(1, charisma + 1);

    // Canonical Passive Saves (1.03 SAVES / 00.02): CR = 10 + Sub-Attribute Total = 12 + (2 * Primary) + Save Mods
    const passiveSaves = {
      Might: 10 + might,
      Reflex: 10 + reflex,
      Fortitude: 10 + fortitude,
      Reason: 10 + logic,
      Logic: 10 + logic,
      Willpower: 10 + will,
      Will: 10 + will,
      Etiquette: 10 + etiquette
    };

    // Canonical Tangent starting base values: Base 30 for Health, Base 30 for Vitality, Base 60 for Structure
    // ZERO STAMINA SCALING (1.00 CHARACTER CREATION.md): Stamina never caps or scales Vitality/Health pools.
    const baseHealth = 30;
    const baseVitality = 30;
    const baseStructure = 60;
    const maxStatIncrease = null;
    const suggestedStartingMax = 60;
    const suggestedStartingStructureMax = 120;
    
    // Canonical Tangent starting Karma: 3 points by default
    const baseKarma = 3;

    // Karmic Blessing feature increases maximum Karma Pool by +1 point per rank
    let karmicBlessingBonus = 0;
    const featuresList = Array.isArray(characterData.features) ? characterData.features : [];
    featuresList.forEach(f => {
      const name = (typeof f === 'string' ? f : (f?.name || f?.id || '')).toLowerCase();
      if (name.includes('karmic blessing')) {
        const ranks = typeof f === 'object' && f?.rank ? Math.max(1, parseInt(f.rank, 10) || 1) : 1;
        karmicBlessingBonus += ranks;
      } else if (name.includes('independence') || name.includes('optimistic') || name.includes('persistence') || name.includes('risk-taking')) {
        karmicBlessingBonus += 1;
      }
    });

    // Hindrances such as Unlucky reduce maximum Karma pool
    let hindranceKarmaPenalty = 0;
    const disadvantagesList = Array.isArray(characterData.disadvantages) ? characterData.disadvantages : [];
    disadvantagesList.forEach(d => {
      const name = (typeof d === 'string' ? d : (d?.name || d?.id || '')).toLowerCase();
      if (name.includes('unlucky')) {
        const bp = typeof d === 'object' && d?.bp ? parseInt(d.bp, 10) : 3;
        if (bp >= 9) hindranceKarmaPenalty += 6;
        else if (bp >= 6) hindranceKarmaPenalty += 4;
        else hindranceKarmaPenalty += 2;
      }
    });

    const maxKarma = Math.max(0, baseKarma + karmicBlessingBonus - hindranceKarmaPenalty);
    const maxAllowed = 120;
    
    const currentHealth = parseInt(characterData['health'], 10);
    const currentVitality = parseInt(characterData['vitality'], 10);
    const currentStructure = parseInt(characterData['structure'], 10);

    let purchasedHealth = 0;
    if (!isNaN(currentHealth) && currentHealth > baseHealth) {
      purchasedHealth = currentHealth - baseHealth;
    }

    let purchasedVitality = 0;
    if (!isNaN(currentVitality) && currentVitality > baseVitality) {
      purchasedVitality = currentVitality - baseVitality;
    }

    let purchasedStructure = 0;
    if (!isNaN(currentStructure) && currentStructure > baseStructure) {
      purchasedStructure = currentStructure - baseStructure;
    }

    // Canonical v6.310 Max Essence (00.02 / 99.Schema.OperatorCharacter):
    // Essence = (STR + AGI + STA + INT + WIS + CHA) + Permanent Attune Rank + Purchased Essence (+5 per 1 CP)
    const attuneRank = Math.max(
      0,
      parseInt(characterData['skill-meta-attune-rank'] ?? characterData['skill-attune-rank'] ?? 0, 10) || 0
    );
    let totalDisciplineRanks = 0;
    const seenMetaSkills = new Set();
    Object.keys(characterData || {}).forEach((k) => {
      if (!k.startsWith('skill-') || !k.endsWith('-rank')) return;
      const rawId = k.slice(6, -5);
      const resolvedId = resolveCanonicalSkillAlias(rawId)?.id || rawId;
      if (resolvedId === 'meta-attune' || resolvedId === 'attune') return;
      const groupVal = String(characterData[`skill-${rawId}-group`] || '').toLowerCase();
      if (resolvedId.startsWith('meta-') || groupVal === 'meta') {
        if (!seenMetaSkills.has(resolvedId)) {
          seenMetaSkills.add(resolvedId);
          totalDisciplineRanks += Math.min(30, Math.max(0, parseInt(characterData[k], 10) || 0));
        }
      }
    });
    const sixPrimaryAttrSum = strength + agility + stamina + intellect + wisdom + charisma;
    const purchasedEssence = Math.max(0, parseInt(characterData.purchased_essence || 0, 10) || 0);
    const calculatedMaxEssence = Math.max(0, sixPrimaryAttrSum + attuneRank + purchasedEssence);
    const explicitMaxEssence = parseInt(characterData.max_essence ?? characterData.essence, 10);
    const maxEssence = !isNaN(explicitMaxEssence) && explicitMaxEssence > 0 ? explicitMaxEssence : calculatedMaxEssence;

    // Canonical LAW-53 6-Layer Post-Hit Damage Mitigation Cascade:
    // 1. Aura -> 2. Outer Force Fields (MP = 5 x Field DR per LAW-51) -> 3. Barrier ->
    // 4. Cross-Domain Diminishing Returns Armor DR (Bio, Cyber, Meta, Wearable) -> 5. Corpus -> 6. STA Base Toughness (0 floor)
    const parseItemDR = (entry) => {
      if (!entry || typeof entry !== 'object') return 0;
      if (entry.equipped === false) return 0;
      const direct = entry.dr ?? entry.armor_dr ?? entry.av ?? entry.damage_reduction;
      if (direct !== undefined && direct !== null && !isNaN(Number(direct))) return Math.max(0, Number(direct));
      const text = String(entry.armor ?? entry.defense ?? entry.mechanic ?? entry.description ?? '');
      const m = text.match(/\b(?:DR|AV|Armor(?:\s+DR)?)\s*[:+-]?\s*(\d+)/i);
      return m ? Math.max(0, parseInt(m[1], 10) || 0) : 0;
    };
    const parseFieldDR = (entry) => {
      if (!entry || typeof entry !== 'object' || entry.equipped === false) return 0;
      const direct = entry.field_dr ?? entry.fieldDR ?? entry.force_field_dr;
      if (direct !== undefined && direct !== null && !isNaN(Number(direct))) return Math.max(0, Number(direct));
      const text = `${entry.name || ''} ${entry.type || ''} ${entry.armor || ''} ${entry.mechanic || ''} ${entry.description || ''}`;
      if (!/force\s*field|energy\s*shield|deflector|shield\s*belt|aegis/i.test(text)) return 0;
      const m = text.match(/\b(?:Field\s*DR|Shield\s*DR|DR)\s*[:+-]?\s*(\d+)/i);
      return m ? Math.max(0, parseInt(m[1], 10) || 0) : 0;
    };
    const wearableItems = [
      ...(Array.isArray(characterData.armor) ? characterData.armor : []),
      ...(Array.isArray(characterData.armoring) ? characterData.armoring : [])
    ];
    const wearableDR = wearableItems.reduce((mx, it) => Math.max(mx, parseItemDR(it)), 0);
    const cyberItems = Array.isArray(characterData.augmentations) ? characterData.augmentations : [];
    const cyberDR = cyberItems.reduce((mx, it) => Math.max(mx, parseItemDR(it)), 0);
    const bioItems = [
      ...(Array.isArray(characterData.traits) ? characterData.traits : []),
      ...featuresList
    ];
    const bioDR = bioItems.reduce((mx, it) => Math.max(mx, parseItemDR(it)), 0);
    const metaItems = [
      ...(Array.isArray(characterData.invocations) ? characterData.invocations : []),
      ...(Array.isArray(characterData.special_abilities) ? characterData.special_abilities : [])
    ];
    const metaDR = metaItems.reduce((mx, it) => {
      const txt = `${typeof it === 'object' ? `${it.name || ''} ${it.effect || ''} ${it.description || ''}` : String(it)}`;
      if (!/force\s*armor|ward|barrier|stoneskin|carapace|armor/i.test(txt)) return mx;
      return Math.max(mx, parseItemDR(it));
    }, 0);
    const explicitArmorDR = Math.max(0, parseInt(characterData.armor_dr ?? characterData['armor-rating'] ?? 0, 10) || 0);
    const activeDomainDRs = [bioDR, cyberDR, metaDR, wearableDR].filter((v) => v > 0).sort((a, b) => b - a);
    const stackedCrossDomainDR = activeDomainDRs.length === 0
      ? 0
      : activeDomainDRs[0] + activeDomainDRs.slice(1).reduce((sum, v) => sum + Math.ceil(v / 5), 0);
    const effectiveArmorRating = Math.max(stackedCrossDomainDR, explicitArmorDR);
    const armorDomains = { bioDR, cyberDR, metaDR, wearableDR, stackedCrossDomainDR };

    const gearItems = Array.isArray(characterData.gear) ? characterData.gear : [];
    const detectedFieldDR = [...wearableItems, ...gearItems, ...metaItems].reduce((mx, it) => Math.max(mx, parseFieldDR(it)), 0);
    const forceFieldDR = Math.max(0, parseInt(characterData.force_field_dr ?? detectedFieldDR, 10) || 0);
    const explicitFieldMaxMP = parseInt(characterData.force_field_max_mp ?? characterData.force_field_mp, 10);
    const forceFieldMaxMP = !isNaN(explicitFieldMaxMP) && explicitFieldMaxMP > 0 ? explicitFieldMaxMP : (forceFieldDR * 5);
    const auraDR = Math.max(0, parseInt(characterData.aura_dr ?? 0, 10) || 0);
    const barrierDR = Math.max(0, parseInt(characterData.barrier_dr ?? 0, 10) || 0);
    const corpusDR = Math.max(0, parseInt(characterData.corpus_dr ?? 0, 10) || 0);

    // Structure is calculated by combining Vitality and Health for non-typical anatomies
    const speciesStr = String(characterData?.['char-species'] || '').toLowerCase();
    const archetypeStr = String(characterData?.['char-archetype'] || '').toLowerCase();
    const isSynthetic = speciesStr.includes('synthetic') ||
      speciesStr.includes('mekan') ||
      speciesStr.includes('construct') ||
      speciesStr.includes('golem') ||
      speciesStr.includes('ooze') ||
      speciesStr.includes('undead') ||
      speciesStr.includes('mecha') ||
      speciesStr.includes('elemental') ||
      archetypeStr.includes('synthetic');

    const effectiveHealth = isSynthetic ? 0 : (baseHealth + purchasedHealth);
    const effectiveVitality = isSynthetic ? 0 : (baseVitality + purchasedVitality);
    const effectivePurchasedStructure = isSynthetic
      ? (purchasedStructure > 0 ? purchasedStructure : (purchasedHealth + purchasedVitality))
      : purchasedStructure;
    const totalStructure = isSynthetic
      ? (baseStructure + effectivePurchasedStructure)
      : (purchasedStructure > 0 ? (baseStructure + purchasedStructure) : 60);

    const speciesRestProfile = getSpeciesRestProfile(characterData);
    const lightRestsToday = parseInt(characterData?.light_rests_today || 0, 10);

    // Tangent Economic Unified Field Theory (EUFT) & Wealth Score Determination
    const wealthData = calculateCharacterWealth(characterData);

    return {
      health: isSynthetic ? 0 : baseHealth,
      vitality: isSynthetic ? 0 : baseVitality,
      stamina: Math.max(0, stamina),
      staminaDR: Math.max(0, stamina),
      zeroStaminaScaling: true,
      maxStatIncrease,
      suggestedStartingMax,
      suggestedStartingStructureMax,
      might,
      reflex,
      fortitude,
      logic,
      will,
      etiquette,
      passiveSaves,
      saveMods: computedModifiers.saveMods,
      maxHealth: effectiveHealth,
      maxVitality: effectiveVitality,
      maxEssence,
      calculatedMaxEssence,
      attuneRank,
      totalDisciplineRanks,
      armorRating: effectiveArmorRating,
      effectiveArmorRating,
      armorDomains,
      mitigationProfile: {
        auraDR,
        forceFieldDR,
        forceFieldMaxMP,
        barrierDR,
        armorDomains,
        effectiveArmorDR: effectiveArmorRating,
        corpusDR,
        baseToughness: Math.max(0, stamina)
      },
      stabilityMax: Math.max(1, stamina + 5),
      purchasedEssence,
      karma: maxKarma,
      maxKarma,
      maxKarmaDebt,
      toughness,
      structure: totalStructure,
      maxStructure: totalStructure,
      isSynthetic,
      maxAllowed,
      purchasedHealth: isSynthetic ? 0 : purchasedHealth,
      purchasedVitality: isSynthetic ? 0 : purchasedVitality,
      purchasedStructure,
      speciesRestProfile,
      lightRestsToday,
      maxLightRests: 4,
      // Wealth & Financial Status
      wealthScore: wealthData.computedWS,
      wealthStatus: wealthData.status,
      wealthStatusName: wealthData.statusName,
      wealthAutoBuyCr: wealthData.autoBuyCr,
      wealthCreditValue: wealthData.creditValue,
      wealthBreakdown: wealthData.breakdown,
      wealthLiquidCredits: wealthData.liquidCredits,
      wealthTradeGoods: wealthData.tradeGoods,
      wealthTotalTradeGoodsCr: wealthData.totalTradeGoodsCr,
      wealthTotalLiquidCr: wealthData.totalLiquidCr,
      wealthDebits: wealthData.debits,
      wealthTotalDebtCr: wealthData.totalDebtCr,
      wealthNetLiquidPosition: wealthData.netLiquidPosition
    };
}
