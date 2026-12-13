// ═══════════════════════════════════════════════════════════
// TANGENT SF RP — ECONOMIC CALCULATION ENGINE
// Pure mathematical functions implementing ECONOMATRIX formulas
// ═══════════════════════════════════════════════════════════

import {
  FINANCIAL_STATUS_TABLE,
  TOOL_TIERS,
  FENCE_RATES,
  COMPLEXITY_TIERS,
  FACTION_WEALTH_MODS,
  TECH_LEVELS,
  WORLD_TRADE_CODES,
  COMMODITIES,
  OCCUPATION_WEALTH_BASE,
  ORIGIN_WEALTH_MODS,
  SKILL_STAGE_WEALTH_BONUS,
  QUALIFYING_WEALTH_SKILLS,
  WEALTH_TRAIT_FEATURE_MODS
} from './tangentConstants.js';

/**
 * Canonical EUFT Linear Micro-Modifiers for intra-bracket CR offsets (-5, -2, -1, +0 to +4) per LAW-56:
 * Base_5 = floor(CR / 5) * 5; Base Credits = 10 * 4^(Base_5 / 5)
 * -5 (Clean Down-Tier) = 0.25x, -2 (Clean TL 2) = 0.575x, -1 (Flaw) = 0.75x (8 Cr floor at CR 0 Flaw),
 * +0 = 1.00x, +1 = 1.30x, +2 = 1.75x, +3 = 2.30x, +4 = 3.00x
 */
export const EUFT_MICRO_MODIFIERS = Object.freeze({
  '-5': 0.25,
  '-2': 0.575,
  '-1': 0.75,
  0: 1.00,
  1: 1.30,
  2: 1.75,
  3: 2.30,
  4: 3.00
});

export const EUFT_FLAW_MODIFIER = 0.75;
export const MAX_PLAYABLE_WEALTH_SCORE = 60;

/**
 * LAW-56 Skill-Stage Complexity Tiers (CR 0 Scrap to CR 60 Sovereign Playable Ceiling & CR 80 Plot-Scale).
 */
export const COMPLEXITY_TIERS_V6 = Object.freeze([
  { minCr: 0, maxCr: 4, label: 'Scrap / Crude', benchmarkCr: 0, benchmarkCredits: 10 },
  { minCr: 5, maxCr: 9, label: 'Simple / Mass-Market', benchmarkCr: 5, benchmarkCredits: 40 },
  { minCr: 10, maxCr: 14, label: 'Novice / Civilian', benchmarkCr: 10, benchmarkCredits: 160 },
  { minCr: 15, maxCr: 19, label: 'Trained / Professional', benchmarkCr: 15, benchmarkCredits: 640 },
  { minCr: 20, maxCr: 24, label: 'Expert / Military-Spec', benchmarkCr: 20, benchmarkCredits: 2560 },
  { minCr: 25, maxCr: 29, label: 'Master / Elite Spec-Ops', benchmarkCr: 25, benchmarkCredits: 10240 },
  { minCr: 30, maxCr: 34, label: 'Grand Master / Capital Craft', benchmarkCr: 30, benchmarkCredits: 40960 },
  { minCr: 35, maxCr: 39, label: 'Pinnacle / Vanguard Prototype', benchmarkCr: 35, benchmarkCredits: 163840 },
  { minCr: 40, maxCr: 44, label: 'Legendary / Polity Flagship', benchmarkCr: 40, benchmarkCredits: 655360 },
  { minCr: 45, maxCr: 49, label: 'Mythic / Precursor Relic', benchmarkCr: 45, benchmarkCredits: 2621440 },
  { minCr: 50, maxCr: 54, label: 'Transcendent / Citadel Asset', benchmarkCr: 50, benchmarkCredits: 10485760 },
  { minCr: 55, maxCr: 59, label: 'Ascendant (Apex / Super-Capital)', benchmarkCr: 55, benchmarkCredits: 41943040 },
  { minCr: 60, maxCr: 79, label: 'Sovereign Playable Ceiling', benchmarkCr: 60, benchmarkCredits: 167772160 },
  { minCr: 80, maxCr: 999, label: 'Plot-Scale Megastructure', benchmarkCr: 80, benchmarkCredits: 42949672960 }
]);

export function getComplexityTierV6(cr) {
  const numCr = Math.max(0, Math.round(Number(cr) || 0));
  return (
    COMPLEXITY_TIERS_V6.find((t) => numCr >= t.minCr && numCr <= t.maxCr) ||
    COMPLEXITY_TIERS_V6[COMPLEXITY_TIERS_V6.length - 1]
  );
}

/**
 * Unified Financial Theory (EUFT / TSC): Calculate credit value from Crafting/Purchase CR.
 * Formula: Base_5 = floor(CR / 5) * 5; Value = round((10 * 4^(Base_5 / 5)) * MicroModifier)
 * Supports explicit negative micro-modifiers (-5 = 0.25x, -2 = 0.575x, -1 = 0.75x) and hasFlaw.
 * @param {number} cr - Crafting or item Challenge Rating / DC (0-80)
 * @param {number|{ hasFlaw?: boolean, microMod?: number, microMods?: number }} [options] - Optional micro-modifier (-5, -2, -1 or +0..+4) or options object
 * @returns {number} Market value in credits (rounded to nearest integer)
 */
export function calculateCreditValue(cr, options = {}) {
  const numCr = Number(cr) || 0;
  if (numCr < 0) return 10;
  let intCr = Math.round(numCr);

  let explicitNegMicro = null;
  if (typeof options === 'number') {
    if (options < 0) {
      explicitNegMicro = Math.round(options);
    } else if (options > 0 && intCr % 5 === 0) {
      intCr += Math.min(4, Math.round(options));
    }
  } else if (options && typeof options === 'object') {
    const rawMicro = Number(options.microMod ?? options.microMods ?? 0) || 0;
    if (rawMicro < 0) {
      explicitNegMicro = Math.round(rawMicro);
    } else if (options.hasFlaw || options.flaw) {
      explicitNegMicro = -1;
    } else if (rawMicro > 0 && intCr % 5 === 0) {
      intCr += Math.min(4, Math.round(rawMicro));
    }
  }

  const base5 = Math.floor(intCr / 5) * 5;
  const offset = intCr - base5;
  const baseCredits = 10 * Math.pow(4, base5 / 5);
  const microMult =
    explicitNegMicro !== null
      ? (EUFT_MICRO_MODIFIERS[explicitNegMicro] ?? EUFT_FLAW_MODIFIER)
      : (EUFT_MICRO_MODIFIERS[offset] ?? Math.pow(4, offset / 5));
  return Math.round(baseCredits * microMult);
}

/**
 * Alias for calculateCreditValue for consistency with TSC / EUFT terminology
 */
export const calculateTSCValue = calculateCreditValue;
export const calculateEUFTValue = calculateCreditValue;

/**
 * Calculate Crafting / Purchase CR from Credit Value via inverse EUFT discrete step lookup.
 * The Golden Rule of Tangent Wealth: Crafting CR = Purchase CR = Cost CR.
 * @param {number} credits - Market credit value
 * @returns {number} Crafting / Purchase CR (integer >= 0)
 */
export function calculateCRFromCredits(credits) {
  const numCr = Math.max(10, Number(credits) || 0);
  if (numCr <= 10) return 0;
  const est = Math.max(0, Math.round(2.5 * Math.log2(numCr / 10)));
  let bestCr = est;
  let bestLogDist = Infinity;

  for (let cand = Math.max(0, est - 2); cand <= est + 2; cand++) {
    const candVal = calculateCreditValue(cand);
    const logDist = Math.abs(Math.log2(numCr / candVal));
    if (logDist < bestLogDist - 1e-9) {
      bestLogDist = logDist;
      bestCr = cand;
    }
  }
  return bestCr;
}

export const calculateDCFromCredits = calculateCRFromCredits;
export const calculateItemCR = calculateCRFromCredits;
export const calculatePurchaseCR = calculateCRFromCredits;
export const calculateCraftingCR = calculateCRFromCredits;
export const calculateItemDC = calculateCRFromCredits;
export const calculatePurchaseDC = calculateCRFromCredits;
export const calculateCraftingDC = calculateCRFromCredits;

/**
 * Resolves the operational/complexity Cost CR (Crafting CR / Purchase CR) for any catalog or inventory item.
 * Follows the Golden Rule of Tangent Wealth: Purchase CR = Crafting CR = Cost CR.
 * Supports both canonical *_cr fields and legacy *_dc fields.
 * @param {object} item - Item object
 * @returns {number} Crafting / Purchase CR
 */
export function resolveItemCostCR(item) {
  if (!item || typeof item !== 'object') return 10;
  const explicitCrFields = [
    item.craft_cr,
    item.final_crafting_cr,
    item.final_cr,
    item.design_cr,
    item.base_cr,
    item.purchase_cr,
    item.craftCr,
    item.cost_cr,
    item.cr,
    item.craft_dc,
    item.final_dc,
    item.design_dc,
    item.base_dc,
    item.purchase_dc,
    item.craftDc,
    item.cost_dc,
    item.dc
  ];
  for (const fieldVal of explicitCrFields) {
    if (fieldVal !== undefined && fieldVal !== null && fieldVal !== '') {
      return Math.max(0, parseInt(fieldVal, 10) || 0);
    }
  }
  const crCandidates = [
    item.costs?.credits,
    item.creditCost,
    item.credit_cost,
    item.credits,
    item.credit_value,
    item.cost,
    item.price
  ];
  const validCr = crCandidates.find(c => c !== undefined && c !== null && c !== '' && Number(c) > 0);
  if (validCr !== undefined) {
    return calculateCRFromCredits(validCr);
  }
  if (item.cp !== undefined && item.cp !== null && item.cp !== '' && Number(item.cp) > 0) {
    return Math.max(0, Math.round((Number(item.cp) || 0) * 2));
  }
  if (item.tech_level !== undefined && item.tech_level !== null && Number(item.tech_level) > 0) {
    return Math.max(5, Number(item.tech_level) * 5);
  }
  return 10; // Default baseline CR 10 (160 Cr) for standard equipment
}

export const resolveItemCostDC = resolveItemCostCR;


/**
 * Calculate raw pristine material cost required to fabricate an item (50% of market value).
 * @param {number} creditValue - Total market credit value
 * @returns {number} Material cost in credits
 */
export function calculateMaterialCost(creditValue) {
  const val = Math.max(0, Number(creditValue) || 0);
  const fraction = FENCE_RATES?.pristineMaterialFraction ?? 0.5;
  return Math.round(val * fraction);
}

/**
 * Calculate unrefined scrap mass equivalent required to fabricate an item without pristine parts (5x Item Value).
 * Per 4.00 ECONOMICS.md: Unrefined scrap yields 10% resale and requires 5x credit value in raw scrap mass.
 * @param {number} creditValue - Total market credit value
 * @returns {number} Unrefined scrap mass credit equivalent
 */
export function calculateScrapMassRequired(creditValue) {
  const val = Math.max(0, Number(creditValue) || 0);
  const mult = FENCE_RATES?.unrefinedScrapMassMultiplier ?? 5;
  return Math.round(val * mult);
}

/**
 * Calculate crafting duration in days given an item's credit value, crafter's skill check, tool tier, and crew size.
 * Daily Production Points (PP) = max(1, (Skill Check - 10) * Tier Multiplier * Crew Size)
 * Enforces the canonical Solitary Crafter Cap: Vocation Rank * 100 PP/day when crewSize < 10 on Tier 3 Industrial (200x)
 * or crewSize < 100 on Tier 5 Genesis (5000x).
 * Crafting Days = Credit Value / Daily PP
 * @param {number} creditValue - Total market credit value (= Target PP)
 * @param {number} [skillCheck=20] - Skill check total (defaults to 20)
 * @param {number} [tierMultiplier=10] - Tool tier multiplier (default 10 for Basic)
 * @param {number} [crewSize=1] - Concurrent skilled crew count
 * @param {number|{ vocationRank?: number, solitary?: boolean, enforceSolitaryCap?: boolean }} [options={}] - Optional vocation rank or solitary cap options
 * @returns {number} Crafting duration in days (floating point)
 */
export function calculateCraftingDays(creditValue, skillCheck = 20, tierMultiplier = 10, crewSize = 1, options = {}) {
  const val = Math.max(0, Number(creditValue) || 0);
  const check = Number(skillCheck) || 20;
  const mult = Math.max(1, Number(tierMultiplier) || 1);
  const crew = Math.max(1, Number(crewSize) || 1);

  const vocRank = Math.max(
    1,
    typeof options === 'number'
      ? options
      : Number(options?.vocationRank ?? options?.rank ?? (check - 10)) || 1
  );
  const enforceCap = typeof options === 'object' && options !== null
    ? options.enforceSolitaryCap !== false
    : true;
  const isSolitaryForced = typeof options === 'object' && options !== null && !!options.solitary;

  let effectiveBonus = Math.max(1, (check - 10) * mult * crew);
  if (enforceCap && ((mult === 200 && crew < 10) || (mult === 5000 && crew < 100) || (isSolitaryForced && mult > 100))) {
    const solitaryCap = Math.max(1, vocRank * 100);
    effectiveBonus = Math.min(effectiveBonus, solitaryCap);
  }
  const days = val / effectiveBonus;
  return Math.round(days * 100) / 100;
}

/**
 * Apply canonical High-Demand Vocation Wealth Score multiplier:
 * - x2 for Expression, Medicine, or Metafocus
 * - x3 for Medicine on Frontier worlds
 * @param {number} ws - Base Wealth Score or Vocation WS bonus
 * @param {string} domain - Vocation domain name
 * @param {boolean} [isFrontier=false] - Whether operating in a Frontier market
 * @returns {number} Multiplied Wealth Score
 */
export function applyHighDemandWSMultiplier(ws, domain = '', isFrontier = false) {
  const baseWS = Number(ws) || 0;
  const normDomain = String(domain || '').trim().toLowerCase();
  if (!normDomain) return baseWS;

  const isMedicine = normDomain === 'medicine' || normDomain === 'medical' || normDomain.includes('medicine');
  if (isMedicine) {
    return baseWS * (isFrontier ? 3 : 2);
  }

  const isHighDemand =
    normDomain === 'expression' ||
    normDomain === 'metafocus' ||
    normDomain === 'meta-focus' ||
    normDomain.includes('expression') ||
    normDomain.includes('metafocus');

  return isHighDemand ? baseWS * 2 : baseWS;
}

/**
 * Humanize days into a clean readable string (e.g., "3.2 hours", "4.5 days", "3.1 weeks", "2.4 years").
 * Assumes standard 8-hour crafting workday.
 * @param {number} days - Duration in days
 * @returns {string} Humanized duration
 */
export function formatCraftingDuration(days) {
  if (days <= 0) return 'Instant (<1 hour)';
  if (days < 1) {
    const hours = Math.max(0.1, Math.round(days * 8 * 10) / 10);
    return `${hours} hr${hours === 1 ? '' : 's'}`;
  }
  if (days < 7) {
    return `${Math.round(days * 10) / 10} days`;
  }
  if (days < 30) {
    const weeks = Math.round((days / 7) * 10) / 10;
    return `${weeks} week${weeks === 1 ? '' : 's'}`;
  }
  if (days < 365) {
    const months = Math.round((days / 30) * 10) / 10;
    return `${months} month${months === 1 ? '' : 's'}`;
  }
  const years = Math.round((days / 365) * 100) / 100;
  return `${years} year${years === 1 ? '' : 's'}`;
}

/**
 * Calculate crafting days across all 7 tool tiers for a given credit value and skill check.
 * Supports the canonical Solitary Crafter Cap (Vocation Rank * 100 PP/day when crewSize < 10 on Industrial
 * or crewSize < 100 on Genesis).
 * @param {number} creditValue - Total market credit value
 * @param {number} [skillCheck=20] - Skill check total
 * @param {number} [crewSize=1] - Concurrent skilled crew count
 * @param {number|{ vocationRank?: number, solitary?: boolean, enforceSolitaryCap?: boolean }} [options={}] - Optional vocation rank or solitary cap options
 * @returns {Array<{ id: string, name: string, multiplier: number, dailyPP: number, uncappedDailyPP: number, solitaryCapped: boolean, minCrewRequired: number, days: number, formatted: string }>}
 */
export function calculateAllCraftingTiers(creditValue, skillCheck = 20, crewSize = 1, options = {}) {
  const val = Math.max(0, Number(creditValue) || 0);
  const check = Number(skillCheck) || 20;
  const crew = Math.max(1, Number(crewSize) || 1);
  const vocRank = Math.max(
    1,
    typeof options === 'number'
      ? options
      : Number(options?.vocationRank ?? options?.rank ?? (check - 10)) || 1
  );
  const enforceCap = typeof options === 'object' && options !== null
    ? options.enforceSolitaryCap !== false
    : true;
  const isSolitaryForced = typeof options === 'object' && options !== null && !!options.solitary;

  return TOOL_TIERS.map(tier => {
    const uncappedDailyPP = Math.max(1, (check - 10) * tier.multiplier * crew);
    const minCrewRequired = tier.id === 'industrial' ? 10 : tier.id === 'genesis' ? 100 : 1;
    const isUnderCrew = (tier.id === 'industrial' && crew < 10) || (tier.id === 'genesis' && crew < 100) || (isSolitaryForced && tier.multiplier > 100);
    const solitaryCap = Math.max(1, vocRank * 100);
    const solitaryCapped = enforceCap && isUnderCrew && uncappedDailyPP > solitaryCap;
    const dailyPP = solitaryCapped ? solitaryCap : uncappedDailyPP;
    const days = val > 0 ? Math.round((val / dailyPP) * 100) / 100 : 0;
    return {
      id: tier.id,
      name: tier.name,
      multiplier: tier.multiplier,
      dailyPP,
      uncappedDailyPP,
      solitaryCapped,
      minCrewRequired,
      days,
      formatted: formatCraftingDuration(days)
    };
  });
}

/**
 * Calculate the liquidity gap between an item's CR and a character's Wealth Score.
 * Follows the canonical EUFT Gap Rule:
 * - Auto-Buy when Item CR <= Player WS (Gap = 0 Cr).
 * - Otherwise, Liquid Cost = Value(Item CR) - Value(Character WS).
 * @param {number} itemCR - Item complexity CR / DC
 * @param {number} playerWS - Player character's Wealth Score
 * @returns {{ itemCR: number, itemDC: number, playerWS: number, itemValue: number, playerWSValue: number, tierAutoBuyLimit: number, liquidGapCost: number, liquidCost: number, autoBuy: boolean, isAutoBuy: boolean }}
 */
export function calculateLiquidityGap(itemCR, playerWS) {
  const dc = Number(itemCR) || 0;
  const ws = Number(playerWS) || 0;
  const itemVal = calculateCreditValue(dc);
  const wsStatus = getFinancialStatus(ws);
  const exactWSValue = ws > 0 ? calculateCreditValue(ws) : 0;
  const tierAutoBuyLimit = wsStatus && wsStatus.autoBuyCr !== undefined ? wsStatus.autoBuyCr : exactWSValue;
  const isAutoBuy = dc <= ws;
  const gap = isAutoBuy ? 0 : Math.max(0, itemVal - exactWSValue);
  const surplus = isAutoBuy ? Math.max(0, exactWSValue - itemVal) : 0;
  return {
    itemCR: dc,
    itemDC: dc,
    playerWS: ws,
    itemValue: itemVal,
    playerWSValue: exactWSValue,
    tierAutoBuyLimit,
    liquidGapCost: gap,
    liquidCost: gap,
    autoBuy: isAutoBuy,
    isAutoBuy,
    canAfford: isAutoBuy,
    marginCredits: surplus,
    shortfallCredits: gap
  };
}

/**
 * Calculate sell price for gear or salvaged assets based on fence/resale channel.
 * @param {number} creditValue - Total market credit value
 * @param {'legal'|'blackMarket'|'scrap'} [fenceType='legal'] - Fence channel
 * @returns {number} Resale credit value
 */
export function calculateSellPrice(creditValue, fenceType = 'legal') {
  const val = Number(creditValue) || 0;
  const rate = FENCE_RATES[fenceType] !== undefined ? FENCE_RATES[fenceType] : FENCE_RATES.legal;
  return Math.round(val * rate);
}

/**
 * Look up a character or institution's financial status tier based on Wealth Score (WS).
 * @param {number} ws - Wealth Score (0-999)
 * @returns {typeof FINANCIAL_STATUS_TABLE[0]} Financial status record
 */
export function getFinancialStatus(ws) {
  const score = Math.max(0, Number(ws) || 0);
  const tier = FINANCIAL_STATUS_TABLE.find(t => score >= t.wsMin && score <= t.wsMax);
  return tier || FINANCIAL_STATUS_TABLE[FINANCIAL_STATUS_TABLE.length - 1];
}

/**
 * Reverse lookup: Find the minimum Wealth Score required to Auto-Buy an item of a given Crafting DC.
 * @param {number} dc - Item Crafting DC
 * @returns {number} Recommended minimum Wealth Score
 */
export function getWSFromDC(dc) {
  const itemVal = calculateCreditValue(dc);
  const tier = FINANCIAL_STATUS_TABLE.find(t => t.autoBuyCr >= itemVal);
  if (tier) return tier.wsMin;
  // If beyond standard table, approximate from TSC
  return Math.ceil(Number(dc) || 0);
}

/**
 * Look up the complexity tier label for a given Crafting DC.
 * @param {number} dc - Crafting DC
 * @returns {string} Complexity tier label (e.g. "Standard", "Advanced", "Legendary")
 */
export function getComplexityTier(dc) {
  const numDc = Number(dc) || 0;
  let matchingTier = COMPLEXITY_TIERS[0].label;
  for (const tier of COMPLEXITY_TIERS) {
    if (numDc >= tier.dc) {
      matchingTier = tier.label;
    } else {
      break;
    }
  }
  return matchingTier;
}

/**
 * Calculate starting Wealth Score from character creation parameters.
 * @param {object} params
 * @param {number} [params.occupationBase=10] - Base WS from starting occupation/career
 * @param {number} [params.occupationWS] - Override base WS
 * @param {number} [params.originMod=0] - Origin background modifier
 * @param {string} [params.faction='Coalition'] - Character faction name
 * @param {number} [params.factionMod] - Override faction modifier
 * @param {number} [params.tl=2] - Origin Tech Level (0-5)
 * @param {number} [params.tlMod] - Override TL modifier
 * @param {number} [params.skillRanks=0] - Commerce/Finance skill bonus
 * @returns {{ computedWS: number, status: typeof FINANCIAL_STATUS_TABLE[0], breakdown: object }}
 */
export function calculateStartingWealth({
  occupationBase = 10,
  occupationWS,
  originMod = 0,
  faction = 'Coalition',
  factionMod,
  tl = 2,
  tlMod,
  skillRanks = 0
} = {}) {
  const baseWS = occupationWS !== undefined ? Number(occupationWS) : Number(occupationBase);
  const fMod = factionMod !== undefined ? Number(factionMod) : (FACTION_WEALTH_MODS[faction] ?? 0);
  const tMod = tlMod !== undefined ? Number(tlMod) : (TECH_LEVELS[tl]?.wealthMod ?? 0);

  const totalWS = Math.max(0, baseWS + Number(originMod) + fMod + tMod + Number(skillRanks));
  const status = getFinancialStatus(totalWS);

  const creditValue = calculateCreditValue(totalWS);

  return {
    computedWS: totalWS,
    wealthScore: totalWS,
    status,
    financialStatus: status,
    statusName: status?.name || 'Middle Class',
    autoBuyCr: status?.autoBuyCr ?? creditValue,
    creditValue,
    startingCredits: creditValue,
    breakdown: {
      occupationBase: baseWS,
      originMod,
      factionMod: fMod,
      tlMod: tMod,
      skillRanks
    }
  };
}

/**
 * Calculate full character Wealth Score (WS), Financial Status ranking, and Credit Auto-Buy Limit
 * from live character data (identity fields, origin, faction, tech level, skills, and manual adjustments).
 * @param {object} characterData - Folio character data object
 * @returns {{
 *   computedWS: number,
 *   wealthScore: number,
 *   status: typeof FINANCIAL_STATUS_TABLE[0],
 *   statusName: string,
 *   autoBuyCr: number,
 *   creditValue: number,
 *   breakdown: {
 *     occupation: string,
 *     occupationBase: number,
 *     origin: string,
 *     originMod: number,
 *     faction: string,
 *     factionMod: number,
 *     techLevel: number,
 *     tlMod: number,
 *     qualifyingSkill: string|null,
 *     highestSkillRank: number,
 *     skillStage: string,
 *     skillBonus: number,
 *     customMod: number
 *   }
 * }}
 */
export function calculateCharacterWealth(characterData = {}) {
  // Extract liquid credits, trade goods & debits totals
  const rawCredits = characterData['credits'] ?? characterData['wealth-credits'] ?? 0;
  const liquidCredits = Math.max(0, parseInt(rawCredits, 10) || 0);

  let tradeGoods = [];
  const rawGoods = characterData['trade-goods'] ?? characterData['wealth-trade-goods'];
  if (Array.isArray(rawGoods)) {
    tradeGoods = rawGoods;
  } else if (typeof rawGoods === 'string' && rawGoods.trim()) {
    try {
      const parsed = JSON.parse(rawGoods);
      if (Array.isArray(parsed)) tradeGoods = parsed;
    } catch {}
  }
  const totalTradeGoodsCr = tradeGoods.reduce((sum, item) => sum + (Number(item?.creditValue) || 0), 0);
  const totalLiquidCr = liquidCredits + totalTradeGoodsCr;

  let debits = [];
  const rawDebits = characterData['debits'] ?? characterData['wealth-debits'];
  if (Array.isArray(rawDebits)) {
    debits = rawDebits;
  } else if (typeof rawDebits === 'string' && rawDebits.trim()) {
    try {
      const parsed = JSON.parse(rawDebits);
      if (Array.isArray(parsed)) debits = parsed;
    } catch {}
  }
  const totalDebtCr = debits.reduce((sum, item) => sum + (Number(item?.amount) || 0), 0);
  const netLiquidPosition = totalLiquidCr - totalDebtCr;

  // If character has an explicit manual override score defined
  const explicitWS = characterData['wealth-score-override'] ?? characterData.wealthScoreOverride;
  if (explicitWS !== undefined && explicitWS !== null && explicitWS !== '') {
    const forcedWS = Math.max(0, parseInt(explicitWS, 10) || 0);
    const forcedStatus = getFinancialStatus(forcedWS);
    return {
      computedWS: forcedWS,
      wealthScore: forcedWS,
      status: forcedStatus,
      statusName: forcedStatus?.name || 'Middle Class',
      autoBuyCr: forcedStatus?.autoBuyCr ?? calculateCreditValue(forcedWS),
      creditValue: calculateCreditValue(forcedWS),
      liquidCredits,
      tradeGoods,
      totalTradeGoodsCr,
      totalLiquidCr,
      debits,
      totalDebtCr,
      netLiquidPosition,
      breakdown: {
        occupation: 'Custom Override',
        occupationBase: forcedWS,
        origin: 'N/A',
        originMod: 0,
        faction: 'N/A',
        factionMod: 0,
        techLevel: 3,
        tlMod: 0,
        qualifyingSkill: null,
        highestSkillRank: 0,
        skillStage: 'None',
        skillBonus: 0,
        customMod: 0
      }
    };
  }

  // 1. Occupation Base WS (WS 1 - 6)
  const occuRaw = characterData['char-occu'] || characterData.occupation || '';
  let occuBase = 2; // Default baseline (Citizen)
  let occuName = 'Citizen';
  
  if (occuRaw) {
    const rawClean = String(occuRaw).trim().toLowerCase();
    for (const [key, val] of Object.entries(OCCUPATION_WEALTH_BASE)) {
      if (rawClean.includes(key.toLowerCase()) || key.toLowerCase().includes(rawClean)) {
        occuBase = val;
        occuName = key;
        break;
      }
    }
  }

  // 2. Origin Wealth Modifier (+0 to +3)
  const originRaw = characterData['char-origin'] || characterData.origin || '';
  let originMod = 0;
  let originName = 'Standard';
  if (originRaw) {
    const rawClean = String(originRaw).trim().toLowerCase();
    for (const [key, val] of Object.entries(ORIGIN_WEALTH_MODS)) {
      if (rawClean.includes(key.toLowerCase()) || key.toLowerCase().includes(rawClean)) {
        originMod = val;
        originName = key;
        break;
      }
    }
  }

  // 3. Faction Wealth Modifier (+0 to +6)
  const factionRaw = characterData['char-faction'] || characterData.faction || '';
  let factionMod = 0;
  let factionName = 'Coalition';
  if (factionRaw) {
    const rawClean = String(factionRaw).trim().toLowerCase();
    for (const [key, val] of Object.entries(FACTION_WEALTH_MODS)) {
      if (rawClean.includes(key.toLowerCase()) || key.toLowerCase().includes(rawClean)) {
        factionMod = val;
        factionName = key;
        break;
      }
    }
  }

  // 4. Tech Level Modifier (-4 to +8)
  const tlRaw = characterData['tech-level'] ?? characterData.techLevel ?? 3;
  const tl = Math.max(0, Math.min(5, parseInt(tlRaw, 10) || 0));
  const tlMod = TECH_LEVELS[tl]?.wealthMod ?? 0;

  // 5. Vocation / Commercial Skill Bonus (Highest qualifying skill rank stage + secondary Rank 6+ trade skills)
  let maxQualifyingRank = 0;
  let qualifyingSkillName = null;
  const qualifyingSkillMap = new Map();

  // Scan skill fields in characterData (e.g. skill-vocation-rank, skill-trade-rank, etc.)
  for (const [key, val] of Object.entries(characterData)) {
    if (key.startsWith('skill-') && key.endsWith('-rank')) {
      const rank = parseInt(val, 10) || 0;
      if (rank > 0) {
        const cleanKey = key.replace(/^skill-/, '').replace(/-rank$/, '').toLowerCase();
        const matches = QUALIFYING_WEALTH_SKILLS.some(qs => cleanKey.includes(qs));
        if (matches) {
          const displayName = cleanKey.replace(/[-_]/g, ' ');
          const prevRank = qualifyingSkillMap.get(displayName) || 0;
          if (rank > prevRank) qualifyingSkillMap.set(displayName, rank);
          if (rank > maxQualifyingRank) {
            maxQualifyingRank = rank;
            qualifyingSkillName = displayName;
          }
        }
      }
    }
  }

  // Also scan array of skills if present (e.g. characterData.skills)
  if (Array.isArray(characterData.skills)) {
    characterData.skills.forEach(s => {
      const rank = parseInt(s?.rank || s?.value || 0, 10);
      const name = String(s?.name || s?.id || '').toLowerCase();
      if (rank > 0 && QUALIFYING_WEALTH_SKILLS.some(qs => name.includes(qs))) {
        const displayName = s?.name || name;
        const normKey = displayName.toLowerCase().replace(/[-_]/g, ' ');
        const prevRank = qualifyingSkillMap.get(normKey) || 0;
        if (rank > prevRank) qualifyingSkillMap.set(normKey, rank);
        if (rank > maxQualifyingRank) {
          maxQualifyingRank = rank;
          qualifyingSkillName = displayName;
        }
      }
    });
  }

  // Check explicit skillRanks or skillBonus override if provided
  if (characterData.skillRanks && Number(characterData.skillRanks) > maxQualifyingRank) {
    maxQualifyingRank = Number(characterData.skillRanks);
  }

  // Map highest qualifying skill rank to Rank Stage Wealth Bonus (+1 to +5)
  let primarySkillBonus = 0;
  let skillStageName = 'None';
  for (const stage of SKILL_STAGE_WEALTH_BONUS) {
    if (maxQualifyingRank >= stage.minRank) {
      primarySkillBonus = stage.bonus;
      skillStageName = stage.stage;
    }
  }

  // Secondary Trade Skill Bonus: +1 WS per additional qualifying skill at Rank 6+, capped by primary skill stage bonus
  let additionalRank6Count = 0;
  let primaryCounted = false;
  for (const [, r] of qualifyingSkillMap.entries()) {
    if (!primaryCounted && r === maxQualifyingRank) {
      primaryCounted = true;
      continue;
    }
    if (r >= 6) {
      additionalRank6Count += 1;
    }
  }
  const secondarySkillBonus = Math.min(primarySkillBonus, additionalRank6Count);
  const skillBonus = primarySkillBonus + secondarySkillBonus;

  // 6. Traits, Features & Hindrances Wealth Modifiers (e.g. High Pay +2, Benefit (Wealth) +3/rank, Benefit (Status) +2/rank, Debt -2)
  let traitFeatureMod = 0;
  const traitFeatureSources = [];
  const seenTraitFeatureKeys = new Set();

  const parsePoolList = (raw) => {
    if (!raw) return [];
    if (Array.isArray(raw)) return raw;
    if (typeof raw === 'string' && raw.trim()) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      } catch {
        return raw.split(',').map(s => s.trim()).filter(Boolean);
      }
    }
    return [];
  };

  const allPossessedEntries = [
    ...parsePoolList(characterData.features),
    ...parsePoolList(characterData.traits),
    ...parsePoolList(characterData.hindrances),
    ...parsePoolList(characterData.disadvantages),
    ...parsePoolList(characterData['pool-faction-features']),
    ...parsePoolList(characterData['pool-occu-traits']),
    ...parsePoolList(characterData['pool-origin-traits']),
    ...parsePoolList(characterData['pool-species-traits'])
  ];

  for (const entry of allPossessedEntries) {
    if (!entry) continue;
    const isObj = typeof entry === 'object';
    const rawId = isObj ? String(entry.id || '').trim().toLowerCase() : '';
    const rawName = isObj ? String(entry.name || entry.title || entry.id || '').trim() : String(entry).trim();
    const normName = rawName.toLowerCase();
    const dedupKey = rawId || normName;
    if (!dedupKey || seenTraitFeatureKeys.has(dedupKey)) continue;
    seenTraitFeatureKeys.add(dedupKey);

    const ranks = isObj ? Math.max(1, parseInt(entry.rank ?? entry.ranks ?? entry.level ?? 1, 10) || 1) : 1;
    let entryMod = 0;

    if (isObj && Array.isArray(entry.modifiers) && entry.modifiers.length > 0) {
      for (const m of entry.modifiers) {
        if (!m) continue;
        const mType = String(m.type || '').toLowerCase();
        const mTarget = String(m.target || '').toLowerCase();
        if (mType === 'wealth' || mTarget === 'wealth' || mTarget === 'wealth score') {
          entryMod += (Number(m.value) || 0) * ranks;
        }
      }
    }

    if (entryMod === 0) {
      const lookupVal = WEALTH_TRAIT_FEATURE_MODS[rawId] ?? WEALTH_TRAIT_FEATURE_MODS[normName];
      if (lookupVal !== undefined) {
        entryMod = lookupVal * ranks;
      }
    }

    if (entryMod !== 0) {
      traitFeatureMod += entryMod;
      traitFeatureSources.push({ name: rawName, mod: entryMod, ranks });
    }
  }

  // Delinquent Cycle Debt Repercussion: If a debt remains unpaid after a wealth cycle rollover,
  // it imposes a -2 WS penalty (equivalent to the Debt Hindrance) until settled.
  const hasDelinquentDebt = debits.some(
    d => d && (Number(d.amount) || 0) > 0 && (d.status === 'delinquent' || (Number(d.missedCycles) || 0) > 0)
  );
  if (hasDelinquentDebt && !seenTraitFeatureKeys.has('debt') && !seenTraitFeatureKeys.has('hindrance-debt')) {
    traitFeatureMod -= 2;
    traitFeatureSources.push({ name: 'Delinquent Cycle Debt (Unpaid Rollover)', mod: -2, ranks: 1 });
  }

  // 7. Custom / Manual Wealth Modifier
  const customMod = parseInt(
    characterData['wealth-score-mod'] ?? characterData['wealth-mod'] ?? characterData.wealthMod ?? 0,
    10
  ) || 0;

  // Total Wealth Score
  const totalWS = Math.max(0, occuBase + originMod + factionMod + tlMod + skillBonus + traitFeatureMod + customMod);
  const status = getFinancialStatus(totalWS);
  const autoBuyCr = status?.autoBuyCr ?? calculateCreditValue(totalWS);
  const exactAutoBuyCr = totalWS > 0 ? calculateCreditValue(totalWS) : 0;
  const creditValue = exactAutoBuyCr;

  return {
    computedWS: totalWS,
    wealthScore: totalWS,
    status,
    statusName: status?.name || 'Middle Class',
    autoBuyCr,
    exactAutoBuyCr,
    creditValue,
    liquidCredits,
    tradeGoods,
    totalTradeGoodsCr,
    totalLiquidCr,
    debits,
    totalDebtCr,
    netLiquidPosition,
    breakdown: {
      occupation: occuName,
      occupationBase: occuBase,
      origin: originName,
      originMod,
      faction: factionName,
      factionMod,
      techLevel: tl,
      tlMod,
      qualifyingSkill: qualifyingSkillName,
      highestSkillRank: maxQualifyingRank,
      skillStage: skillStageName,
      primarySkillBonus,
      secondarySkillBonus,
      skillBonus,
      traitFeatureMod,
      traitFeatureSources,
      customMod
    }
  };
}

/**
 * Calculate speculative trade cargo profit pipeline between world trade codes.
 * @param {object} params
 * @param {string} params.commodityId - Commodity ID from COMMODITIES
 * @param {string} params.sourceTradeCode - Source world trade code key (e.g., 'Ag', 'In')
 * @param {string} params.destTradeCode - Destination world trade code key (e.g., 'Hi', 'Na')
 * @param {number} [params.tonnage=10] - Cargo tonnage
 * @param {number} [params.tons=10] - Alias for tonnage
 * @param {number} [params.marketRoll=0] - Market volatility roll modifier (-15 to +15%)
 * @returns {object} Trade profit calculation breakdown
 */
export function calculateTradeProfit({
  commodityId,
  sourceTradeCode,
  destTradeCode,
  tonnage,
  tons = 10,
  marketRoll = 0
} = {}) {
  const tonsCount = tonnage !== undefined ? Number(tonnage) : Number(tons);
  const commodity = COMMODITIES.find(c => c.id === commodityId) || COMMODITIES[0];
  const sourceWorld = WORLD_TRADE_CODES[sourceTradeCode] || { modifiers: {} };
  const destWorld = WORLD_TRADE_CODES[destTradeCode] || { modifiers: {} };

  const sourceMod = (sourceWorld.modifiers[commodity.name] || 0) / 100;
  const destMod = (destWorld.modifiers[commodity.name] || 0) / 100;
  const volatilityMod = (Number(marketRoll) || 0) / 100;

  const buyPricePerTon = Math.max(10, Math.round(commodity.baseCostPerTon * (1 + sourceMod)));
  const sellPricePerTon = Math.max(10, Math.round(commodity.baseCostPerTon * (1 + destMod + volatilityMod)));

  const totalBuyCost = buyPricePerTon * tonsCount;
  const totalSellRevenue = sellPricePerTon * tonsCount;
  const netProfit = totalSellRevenue - totalBuyCost;
  const profitMarginPercent = totalBuyCost > 0 ? Math.round((netProfit / totalBuyCost) * 1000) / 10 : 0;

  return {
    commodityName: commodity.name,
    tonnage: tonsCount,
    buyPricePerTon,
    sellPricePerTon,
    totalBuyCost,
    totalSellRevenue,
    netProfit,
    profitMargin: `${profitMarginPercent}%`,
    profitMarginPercent
  };
}

/**
 * Calculate cooperative/industrial fabrication calendar.
 * @param {number} workers - Number of concurrent workers
 * @param {number} avgCheck - Average crafting skill check
 * @param {number} tierMultiplier - Tool tier multiplier
 * @param {number} creditValue - Total project credit value
 * @returns {{ combinedDailyPP: number, totalDailyPP: number, perWorkerDailyPP: number, totalDays: number, daysRequired: number, formatted: string, humanized: string }}
 */
export function calculateCooperativeCrafting(workers = 1, avgCheck = 20, tierMultiplier = 10, creditValue = 2560) {
  const teamSize = Math.max(1, Number(workers) || 1);
  const singleDailyPP = Math.max(1, (avgCheck - 10) * tierMultiplier);
  const combinedDailyPP = teamSize * singleDailyPP;

  const val = Math.max(0, Number(creditValue) || 0);
  const totalDays = val > 0 ? Math.round((val / combinedDailyPP) * 100) / 100 : 0;

  return {
    combinedDailyPP,
    totalDailyPP: combinedDailyPP,
    perWorkerDailyPP: singleDailyPP,
    daysRequired: totalDays,
    totalDays,
    formatted: formatCraftingDuration(totalDays),
    humanized: formatCraftingDuration(totalDays)
  };
}

/**
 * Calculate wealth score growth investment cost (gold-sink formula).
 * Cost to raise WS by 1 = Credit Value of Auto-Buy threshold of target WS.
 * @param {number} currentWS - Starting Wealth Score
 * @param {number} targetWS - Desired Wealth Score
 * @returns {number} Total credits required for economic advancement
 */
export function calculateWealthGrowthCost(currentWS, targetWS) {
  const start = Math.max(0, Number(currentWS) || 0);
  const end = Math.max(start, Number(targetWS) || 0);
  let totalCost = 0;

  for (let ws = start + 1; ws <= end; ws++) {
    const status = getFinancialStatus(ws);
    totalCost += status.autoBuyCr > 0 ? status.autoBuyCr : calculateCreditValue(ws);
  }

  return totalCost;
}

/**
 * Resolve a character's Wealth Cycle Rollover against outstanding Credit Debts.
 * When a character's wealth rolls over on their pay schedule / monthly cycle:
 * - 'full': Settles the targeted debt (or all debts) in full.
 * - 'rollover' / 'partial': Applies the character's cycle WS purchasing power (Value(WS)) or a custom payment
 *   toward outstanding debt(s), paying off what it covers and leaving any remaining balance for the next cycle.
 * - 'unpaid' / 'issue': Debt is not paid due to an issue or player choice; debt remains on the ledger,
 *   increments missedCycles, marks status as 'delinquent', and triggers repercussions (-2 WS penalty & creditor escalation).
 *
 * @param {Array<object>} debits - Current array of debit entries
 * @param {number} playerWS - Character's current Wealth Score
 * @param {object} [options] - Rollover options
 * @param {'full'|'rollover'|'partial'|'unpaid'|'issue'} [options.mode='rollover'] - Settlement mode
 * @param {number|null} [options.customPayment=null] - Explicit credit amount to apply in 'partial'/'rollover' mode
 * @param {string|number|null} [options.targetDebtId=null] - Optional specific debt ID or index to settle
 * @param {number} [options.lateFeeRate=0] - Optional fractional late fee on unpaid delinquent debt (e.g. 0.1 for 10%)
 * @returns {{
 *   updatedDebits: Array<object>,
 *   totalPaidCr: number,
 *   remainingDebtCr: number,
 *   paidOffCount: number,
 *   delinquentCount: number,
 *   hasRepercussions: boolean,
 *   wsPenalty: number,
 *   cycleCapacityCr: number
 * }}
 */
export function resolveWealthCycleRollover(debits = [], playerWS = 10, options = {}) {
  const {
    mode = 'rollover',
    customPayment = null,
    targetDebtId = null,
    lateFeeRate = 0
  } = options;

  const list = Array.isArray(debits) ? debits.map(d => ({ ...d })) : [];
  const ws = Math.max(0, Number(playerWS) || 0);
  const cycleCapacityCr = ws > 0 ? calculateCreditValue(ws) : 0;

  let budget = customPayment !== null && customPayment !== undefined
    ? Math.max(0, Number(customPayment) || 0)
    : cycleCapacityCr;

  let totalPaidCr = 0;
  let paidOffCount = 0;
  const updatedDebits = [];

  list.forEach((debt, idx) => {
    const currentAmt = Math.max(0, Number(debt?.amount) || 0);
    if (currentAmt <= 0) return;

    const isTargeted = targetDebtId === null || targetDebtId === undefined || debt.id === targetDebtId || idx === targetDebtId;
    if (!isTargeted) {
      updatedDebits.push(debt);
      return;
    }

    if (mode === 'full') {
      totalPaidCr += currentAmt;
      paidOffCount += 1;
      return; // Debt fully paid off and removed
    }

    if (mode === 'unpaid' || mode === 'issue') {
      const missed = (Number(debt.missedCycles) || 0) + 1;
      const fee = lateFeeRate > 0 ? Math.round(currentAmt * lateFeeRate) : 0;
      const newAmt = currentAmt + fee;
      const baseNotes = String(debt.notes || '').replace(/\s*\[Delinquent:.*?\]$/i, '').trim();
      updatedDebits.push({
        ...debt,
        amount: newAmt,
        status: 'delinquent',
        missedCycles: missed,
        notes: `${baseNotes ? `${baseNotes} ` : ''}[Delinquent: ${missed} missed ${missed === 1 ? 'cycle' : 'cycles'} — -2 WS Repercussion]`
      });
      return;
    }

    // Default: 'rollover' / 'partial'
    if (budget >= currentAmt) {
      budget -= currentAmt;
      totalPaidCr += currentAmt;
      paidOffCount += 1;
      return; // Fully covered by cycle rollover
    } else if (budget > 0) {
      const remaining = currentAmt - budget;
      totalPaidCr += budget;
      budget = 0;
      updatedDebits.push({
        ...debt,
        amount: remaining,
        status: debt.status === 'delinquent' ? 'active' : (debt.status || 'active'),
        notes: debt.notes
          ? `${String(debt.notes).replace(/\s*\(Partial rollover paid.*?\)$/i, '')} (Partial rollover paid; ${remaining.toLocaleString()} Cr remaining)`
          : `Partial cycle rollover paid; ${remaining.toLocaleString()} Cr remaining for next cycle`
      });
    } else {
      updatedDebits.push(debt);
    }
  });

  const remainingDebtCr = updatedDebits.reduce((sum, d) => sum + (Number(d?.amount) || 0), 0);
  const delinquentCount = updatedDebits.filter(
    d => d.status === 'delinquent' || (Number(d.missedCycles) || 0) > 0
  ).length;

  return {
    updatedDebits,
    totalPaidCr,
    remainingDebtCr,
    paidOffCount,
    delinquentCount,
    hasRepercussions: delinquentCount > 0,
    wsPenalty: delinquentCount > 0 ? -2 : 0,
    cycleCapacityCr
  };
}

/**
 * Real-time validation of entered credit cost vs. calculated TSC/EUFT value from CR/DC.
 *
 * @param {number} enteredCR - Crafting or complexity CR/DC
 * @param {number} enteredCost - Entered or overridden credit cost
 * @param {number|object} [microMods=0] - Optional EUFT linear micro-modifiers
 * @returns {object} Valuation analysis
 */
export function validateAssetValuation(enteredCR, enteredCost, microMods = 0) {
  const dc = Number(enteredCR) || 0;
  const tscValue = calculateCreditValue(dc, microMods);
  const cost = enteredCost !== undefined && enteredCost !== null && !isNaN(enteredCost) ? Number(enteredCost) : tscValue;

  const ratio = tscValue > 0 ? cost / tscValue : 1.0;
  const isMatch = Math.abs(ratio - 1.0) < 0.05; // within 5%

  let status = 'Accurate Standard Curve';
  let color = '#10b981'; // Green

  if (ratio > 1.5) {
    status = 'Premium Overcharge (>150% TSC Value)';
    color = '#f59e0b'; // Amber
  } else if (ratio < 0.5 && cost > 0) {
    status = 'Subsidized / Black Market Salvage (<50% TSC Value)';
    color = '#38bdf8'; // Blue
  } else if (cost === 0 && dc > 5) {
    status = 'Unpriced / Zero Cost Flag';
    color = '#ef4444'; // Red
  }

  const complexity = getComplexityTier(dc);
  const wsStatus = getFinancialStatus(dc);

  return {
    cr: dc,
    dc,
    euftValue: tscValue,
    tscValue,
    enteredCost: cost,
    ratio: Math.round(ratio * 100) / 100,
    isMatch,
    status,
    color,
    complexityTier: complexity,
    wealthScoreRequired: dc,
    financialStatusTier: wsStatus?.name || 'Standard'
  };
}

/**
 * LAW-60 / RIP-102 Unified Cross-Forge Valuation (Highest-Complexity + Disconnected Component Credit Summation).
 * Replaces additive +CR module stacking across all 7 crafting frameworks.
 * @param {object} params
 * @param {number} [params.hostBaseCr=10] - Base chassis/frame Crafting CR
 * @param {Array<number>} [params.integratedComponentCrs=[]] - CRs of components integrated into the chassis complexity
 * @param {Array<number|{ cr: number, creditValue?: number, count?: number }>} [params.disconnectedComponents=[]] - External/socketed/modular components summed at 100% standalone Credit Value
 * @param {Array<number|{ cr: number, creditValue?: number, count?: number }>} [params.zeroSocketComponents=[]] - Hard-wired 0-socket components carrying +25% Integration Credit Surcharge on standalone value
 * @param {boolean} [params.isMultiFormVft=false] - Multi-Form VFT pricing (100% highest form + 80% each additional form + shared disconnected once)
 * @param {Array<number>} [params.additionalFormHostCrs=[]] - Additional VFT form chassis CRs
 * @param {number} [params.regionalEngineeringCrMod=0] - Optional LAW-60 Regional Engineering Package CR modifier (+1/+2 CR or -5 CR Outworlds Jury-Rigged)
 * @returns {object}
 */
export function calculateCrossForgeValuation({
  hostBaseCr = 10,
  integratedComponentCrs = [],
  disconnectedComponents = [],
  zeroSocketComponents = [],
  isMultiFormVft = false,
  additionalFormHostCrs = [],
  regionalEngineeringCrMod = 0
} = {}) {
  const allHostCrs = [Number(hostBaseCr) || 0, ...(Array.isArray(integratedComponentCrs) ? integratedComponentCrs.map(Number) : [])].filter(Number.isFinite);
  const maxHostCr = Math.max(0, ...allHostCrs);
  const hostComplexityCr = Math.max(0, Math.round(maxHostCr + (Number(regionalEngineeringCrMod) || 0)));

  let hostCreditValue = calculateCreditValue(hostComplexityCr);
  let vftAdditionalFormsValue = 0;

  if (isMultiFormVft && Array.isArray(additionalFormHostCrs) && additionalFormHostCrs.length > 0) {
    const formValues = [
      hostCreditValue,
      ...additionalFormHostCrs.map((cr) => calculateCreditValue(Math.max(0, Math.round((Number(cr) || 0) + (Number(regionalEngineeringCrMod) || 0)))))
    ].sort((a, b) => b - a);
    hostCreditValue = formValues[0];
    vftAdditionalFormsValue = formValues.slice(1).reduce((sum, v) => sum + Math.round(v * 0.8), 0);
  }

  const resolveItemCredits = (item) => {
    if (typeof item === 'number') return calculateCreditValue(item);
    if (item && typeof item === 'object') {
      const count = Math.max(1, Number(item.count) || 1);
      const unitVal = item.creditValue !== undefined ? Number(item.creditValue) : calculateCreditValue(item.cr ?? item.craft_cr ?? 0);
      return unitVal * count;
    }
    return 0;
  };

  const disconnectedCreditValue = (Array.isArray(disconnectedComponents) ? disconnectedComponents : [])
    .reduce((sum, item) => sum + resolveItemCredits(item), 0);

  const zeroSocketCreditValue = (Array.isArray(zeroSocketComponents) ? zeroSocketComponents : [])
    .reduce((sum, item) => sum + Math.round(resolveItemCredits(item) * 1.25), 0);

  const totalCreditValue = Math.round(hostCreditValue + vftAdditionalFormsValue + disconnectedCreditValue + zeroSocketCreditValue);

  return {
    hostComplexityCr,
    hostCreditValue,
    vftAdditionalFormsValue,
    disconnectedCreditValue,
    zeroSocketCreditValue,
    totalCreditValue,
    complexityTier: getComplexityTierV6(hostComplexityCr),
    pristineMaterialCost: calculateMaterialCost(totalCreditValue),
    scrapMassRequired: calculateScrapMassRequired(totalCreditValue)
  };
}

/**
 * LAW-60 Operational Complexity Gate mapping Item CR 1-for-1 to LAW-56 Skill-Stage Tiers.
 * @param {number} itemCr
 * @returns {{ cr: number, stage: string, requiredSkillRank: number }}
 */
export function getOperationalComplexityGate(itemCr = 0) {
  const cr = Math.max(0, Math.round(Number(itemCr) || 0));
  if (cr < 15) {
    return { cr, stage: cr < 5 ? 'Scrap' : cr < 10 ? 'Untrained' : 'Novice', requiredSkillRank: 0 };
  }
  if (cr <= 19) {
    return { cr, stage: 'Trained', requiredSkillRank: 6 };
  }
  if (cr <= 24) {
    return { cr, stage: 'Expert', requiredSkillRank: 11 };
  }
  if (cr <= 29) {
    return { cr, stage: 'Master', requiredSkillRank: 16 };
  }
  if (cr <= 34) {
    return { cr, stage: 'Grand Master', requiredSkillRank: 21 };
  }
  return { cr, stage: 'Pinnacle+', requiredSkillRank: 26 };
}

