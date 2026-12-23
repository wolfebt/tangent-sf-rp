import React, { useState } from 'react';
import FolioInput from '../shared/FolioInput';
import FolioTooltip from '../shared/FolioTooltip';
import { useFolioIdentity } from '../../../context/folio/FolioIdentityContext';
import { useFolioStats } from '../../../context/folio/FolioStatsContext';
import { useFolioVitals } from '../../../context/folio/FolioVitalsContext';
import { useConfirm } from '../../../context/ConfirmContext';
import { useDice } from '../../../context/DiceContext';
import { showToast } from '../../../context/ToastContext';
import { resolveWealthCycleRollover } from '../../../engines/tangentEconEngine';
import { getEffectiveSkillBonus } from '../../../utils/combatUtils';
import { Dices, ChevronDown, ChevronRight, Plus, Trash2, Coins, Receipt, Pencil, Check } from 'lucide-react';

// Lazy Loaded Rules & Codex Modals
const DiscreetFateOverrideModal = React.lazy(() => import('../modals/DiscreetFateOverrideModal'));
const PerceptionEssenceMovementModal = React.lazy(() => import('../modals/PerceptionEssenceMovementModal'));

import { ATTRIBUTES } from './corestats/coreStatsConfig';
import { CoreStatsLeftColumn } from './corestats/CoreStatsLeftColumn';
import { CoreStatsCombatVitalsBlock } from './corestats/CoreStatsCombatVitalsBlock';
import { CoreStatsWealthAndApBlock } from './corestats/CoreStatsWealthAndApBlock';


const CoreStatsTab = () => {
  const {
    characterData,
    updateField,
    isLocked,
    isPlayerOverride
  } = useFolioIdentity();
  const {
    derivedStats,
    getAttrMod,
    getAttrTotal,
    getSubAttrBase,
    enabledMovementModes,
    computedModifiers,
    economyBreakdown
  } = useFolioStats();
  const {
    spendKarma,
    gainKarma,
    resetKarmaToMax,
    spendPlotPoint,
    gainPlotPoint,
    takeCharacterRest,
    resetDailyCharacterRests,
    stabilizeCharacter,
    advanceCharacterDeathTurn,
    revivifyCharacter,
    payExperienceDebt,
    deathAndDyingRules,
    isInActiveGame,
    isGMConfirmed,
    updateCharacterVitality
  } = useFolioVitals();
  const confirm = useConfirm();

  const { openDiceRoller } = useDice();

  const isStatsLocked = isInActiveGame && !isGMConfirmed;
  const isSheetLocked = Boolean(isLocked && !isPlayerOverride);

  const [isFateOverrideOpen, setIsFateOverrideOpen] = useState(false);
  const [isCoreRulesModalOpen, setIsCoreRulesModalOpen] = useState(false);
  const [coreRulesInitialTab, setCoreRulesInitialTab] = useState('attributes');
  const [isEssenceExpanded, setIsEssenceExpanded] = useState(false);

  const openRulesModal = (tab = 'attributes') => {
    setCoreRulesInitialTab(tab);
    setIsCoreRulesModalOpen(true);
  };

  // Helper to safely get numeric field value
  const getNum = (id, defaultVal = 0) => parseInt(characterData[id] || defaultVal, 10);

  // Initiative Total with active combat modifiers
  const reflexTotal = getAttrTotal('attr-reflex');
  const initiativeIdentityMod = computedModifiers?.combatMods?.['initiative-mod'] || 0;
  const initiativeMod = getNum('initiative-mod') + initiativeIdentityMod;
  const initiativeTotal = reflexTotal + initiativeMod;

  // Perception calculations
  const intellectTotal = getAttrTotal('attr-intellect');
  const wisdomTotal = getAttrTotal('attr-wisdom');
  const alertnessBonus = getEffectiveSkillBonus('mental-alertness', characterData, computedModifiers);
  const attuneBonus = getEffectiveSkillBonus('meta-attune', characterData, computedModifiers);
  const awarenessBonus = getEffectiveSkillBonus('social-awareness', characterData, computedModifiers) ||
    getEffectiveSkillBonus('social-insight', characterData, computedModifiers);
  const techBonus = getEffectiveSkillBonus('mental-technology', characterData, computedModifiers);

  const basePerception = intellectTotal + wisdomTotal;
  const alertPerception = basePerception + alertnessBonus;
  const metaPerception = wisdomTotal + attuneBonus;
  const socialPerception = basePerception + awarenessBonus;
  const techPerception = basePerception + techBonus;

  // Essence calculation: Primary Attributes total + Attune & Discipline Focus skills
  const primaryAttrsTotal = 
    getAttrTotal('attr-strength') +
    getAttrTotal('attr-agility') +
    getAttrTotal('attr-stamina') +
    getAttrTotal('attr-intellect') +
    getAttrTotal('attr-wisdom') +
    getAttrTotal('attr-charisma');

  const defaultMetaSkills = [
    'meta-attune',
    'meta-summoning',
    'meta-teleport',
    'meta-elemental',
    'meta-force',
    'meta-chaos',
    'meta-order',
    'meta-phantasm',
    'meta-shadow',
    'meta-enhancement',
    'meta-transmutation',
    'meta-projection',
    'meta-sense'
  ];

  const customMetaKeys = Object.keys(characterData).filter(
    k => k.startsWith('skill-meta-') && k.endsWith('-rank')
  );

  const allMetaSkillIds = new Set([
    ...defaultMetaSkills,
    ...customMetaKeys.map(k => k.replace('skill-', '').replace('-rank', ''))
  ]);

  let metaSkillsTotal = 0;
  allMetaSkillIds.forEach(id => {
    metaSkillsTotal += getEffectiveSkillBonus(id, characterData, computedModifiers);
  });

  const attuneRankVal = Math.max(
    0,
    parseInt(characterData?.['skill-meta-attune-rank'] ?? characterData?.['skill-attune-rank'] ?? 0, 10) || 0
  );
  const purchasedEssenceVal = Math.max(0, parseInt(characterData?.purchased_essence || 0, 10) || 0);
  const essenceTotal = derivedStats?.maxEssence ?? Math.max(0, primaryAttrsTotal + attuneRankVal + purchasedEssenceVal);

  const getGrantedPoolPts = (attrId) => (
    (parseInt(characterData?.speciesAllocations?.attributes?.[attrId] || 0, 10) || 0) +
    (parseInt(characterData?.occuAllocations?.attributes?.[attrId] || 0, 10) || 0) +
    (parseInt(characterData?.originAllocations?.attributes?.[attrId] || 0, 10) || 0) +
    (parseInt(characterData?.factionAllocations?.attributes?.[attrId] || 0, 10) || 0)
  );

  // Handler for primary attribute changes (FolioContext automatically shifts sub-attribute base while preserving delta)
  const handlePrimaryChange = (attrId, value) => {
    const val = Math.max(0, parseInt(value, 10) || 0);
    updateField(attrId, val + getGrantedPoolPts(attrId));
  };

  const handleSubAttrChange = (subAttrId, value) => {
    const val = parseInt(value, 10) || 0;
    const attrConfig = ATTRIBUTES.find(a => a.id === subAttrId);
    const primaryId = attrConfig?.primaryId;
    const pVal = primaryId ? getNum(primaryId) : 0;
    const unmodifiedBase = (pVal * 2) + 2;
    const effectiveBase = getSubAttrBase(subAttrId);
    const purchasedDelta = val - effectiveBase;
    const storedVal = unmodifiedBase + purchasedDelta;
    updateField(subAttrId, storedVal);
    if (attrConfig?.aliasId) {
      updateField(attrConfig.aliasId, storedVal);
    }
  };

  const handleStatChange = (id, val) => {
    let newVal = parseInt(val, 10) || 0;
    const minVal = id === 'health' ? (derivedStats?.health || 30) : id === 'vitality' ? (derivedStats?.vitality || 30) : id === 'structure' ? 60 : 0;
    if (newVal < minVal) {
      newVal = minVal;
    }
    const maxVal = id === 'structure' ? (derivedStats?.maxAllowed ? derivedStats.maxAllowed * 2 : 240) : (derivedStats?.maxAllowed || 120);
    if (newVal > maxVal) {
      newVal = maxVal;
    }
    updateField(id, newVal);
  };

  // Movement options
  const allPossibleMoveModes = [
    { id: 'walk', label: 'Walk', defaultSpeed: 30 },
    { id: 'swim', label: 'Swim', defaultSpeed: 15 },
    { id: 'climb', label: 'Climb', defaultSpeed: 15 },
    { id: 'fly', label: 'Fly', defaultSpeed: 30 },
    { id: 'burrow', label: 'Burrow', defaultSpeed: 10 },
    { id: 'teleport', label: 'Teleport', defaultSpeed: 30 }
  ];

  const activeMoveModes = allPossibleMoveModes
    .map(m => m.id)
    .filter(mode => {
      if (mode === 'walk') return true;
      if (enabledMovementModes && enabledMovementModes[mode]) return true;
      const val = characterData[`move-${mode}`];
      return val !== undefined && val !== null && val !== '' && val !== 0 && val !== '0';
    });

  // Wealth: Credits & Debits Accordions State & Handlers
  const [isCreditsAccordionOpen, setIsCreditsAccordionOpen] = useState(false);
  const [isDebitsAccordionOpen, setIsDebitsAccordionOpen] = useState(false);

  // Per-row edit mode for trade goods & debts (rows are read-only until the edit button is pressed)
  const [editingRows, setEditingRows] = useState({});
  const isRowReadOnly = (item, idx) => isSheetLocked || !editingRows[item.id || idx];
  const toggleRowEditing = (item, idx) => {
    const key = item.id || idx;
    setEditingRows(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getArrayFromData = (key, altKey) => {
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
  };

  const handleAddTradeGood = () => {
    const current = getArrayFromData('trade-goods', 'wealth-trade-goods');
    const newItem = {
      id: `good-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      goods: 'material',
      name: '',
      amount: 1,
      creditValue: 0
    };
    const updated = [...current, newItem];
    updateField('trade-goods', updated);
    updateField('wealth-trade-goods', updated);
    setEditingRows(prev => ({ ...prev, [newItem.id]: true }));
  };

  const handleUpdateTradeGood = (index, field, value) => {
    const current = getArrayFromData('trade-goods', 'wealth-trade-goods');
    const updated = current.map((item, i) => i === index ? { ...item, [field]: value } : item);
    updateField('trade-goods', updated);
    updateField('wealth-trade-goods', updated);
  };

  const handleDeleteTradeGood = (index) => {
    const current = getArrayFromData('trade-goods', 'wealth-trade-goods');
    const updated = current.filter((_, i) => i !== index);
    updateField('trade-goods', updated);
    updateField('wealth-trade-goods', updated);
  };

  const handleAddDebit = () => {
    const current = getArrayFromData('debits', 'wealth-debits');
    const newDebit = {
      id: `debt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      amount: 0,
      debtor: '',
      repaymentCycle: 'Next Pay Cycle (Monthly)',
      status: 'active',
      missedCycles: 0,
      notes: ''
    };
    const updated = [...current, newDebit];
    updateField('debits', updated);
    updateField('wealth-debits', updated);
    setEditingRows(prev => ({ ...prev, [newDebit.id]: true }));
  };

  const handleUpdateDebit = (index, field, value) => {
    const current = getArrayFromData('debits', 'wealth-debits');
    const updated = current.map((item, i) => i === index ? { ...item, [field]: value } : item);
    updateField('debits', updated);
    updateField('wealth-debits', updated);
  };

  const handleDeleteDebit = (index) => {
    const current = getArrayFromData('debits', 'wealth-debits');
    const updated = current.filter((_, i) => i !== index);
    updateField('debits', updated);
    updateField('wealth-debits', updated);
  };

  const handleCycleDebtRollover = (mode = 'rollover', targetIdx = null) => {
    const current = getArrayFromData('debits', 'wealth-debits');
    if (current.length === 0) return;
    const currentWS = derivedStats?.wealthScore ?? 10;
    const result = resolveWealthCycleRollover(current, currentWS, {
      mode,
      targetDebtId: targetIdx
    });
    updateField('debits', result.updatedDebits);
    updateField('wealth-debits', result.updatedDebits);

    if (mode === 'full') {
      showToast({
        type: 'success',
        title: 'Wealth Cycle Rollover — Debt Paid Off',
        text: `Settled ${result.totalPaidCr.toLocaleString()} Ꞓ of debt (${result.remainingDebtCr.toLocaleString()} Ꞓ remaining).`
      });
    } else if (mode === 'rollover' || mode === 'partial') {
      showToast({
        type: 'info',
        title: 'Wealth Cycle Rollover — Partial / WS Settlement',
        text: `Applied ${result.totalPaidCr.toLocaleString()} Ꞓ from WS rollover capacity (${result.remainingDebtCr.toLocaleString()} Ꞓ remaining for next cycle).`
      });
    } else if (mode === 'unpaid' || mode === 'issue') {
      showToast({
        type: 'warning',
        title: 'Cycle Debt Unpaid — Repercussions Active',
        text: `Debt (${result.remainingDebtCr.toLocaleString()} Ꞓ) remains unpaid on ledger. Delinquent status imposes -2 WS and creditor escalation.`
      });
    }
  };

  const isMetaAwakened = metaSkillsTotal > 0 || ['dimension', 'energy', 'entropy', 'illusion', 'matter', 'mental'].some(d => Boolean(characterData[`meta-${d}-unlocked`]));

  return (
    <div className="tab-panel active p-4 space-y-4 pb-20 w-full">
      {/* Unified Core Stats Toolbar: Single Codex & Fate/AP Override Entry Point */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900/60 border border-slate-800 rounded-lg px-3 py-1.5">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <span className="font-bold uppercase tracking-wider text-cyan-400">Core Telemetry</span>
          <span className="text-slate-600">•</span>
          <span className="text-[10.5px]">Hover any stat or check for live formula &amp; modifier breakdown</span>
        </div>
        <div className="flex items-center gap-1.5 ml-auto">
          <button
            type="button"
            onClick={() => setIsFateOverrideOpen(true)}
            className="px-2 py-0.5 rounded bg-purple-950/80 hover:bg-purple-900 border border-purple-500/40 text-[10px] font-mono font-bold uppercase tracking-wider text-purple-300 transition-colors flex items-center gap-1 shadow-xs cursor-pointer"
            title="Open Karma, Plot Points & Advancement Points (AP) Ledger / Overrides"
          >
            <span>✨</span> Fate &amp; AP Ledger
          </button>
          <button
            type="button"
            onClick={() => openRulesModal('attributes')}
            className="px-2.5 py-0.5 rounded bg-cyan-950/90 hover:bg-cyan-900 border border-cyan-500/50 text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-300 transition-colors flex items-center gap-1 shadow-xs cursor-pointer"
            title="Open Unified Core Rules Codex (Attributes, Perception, Essence, Vitals, Rest, Movement & Wealth)"
          >
            <span>📖</span> Core Rules Codex
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        
        <CoreStatsLeftColumn
          alertPerception={alertPerception}
          alertnessBonus={alertnessBonus}
          attuneBonus={attuneBonus}
          awarenessBonus={awarenessBonus}
          basePerception={basePerception}
          characterData={characterData}
          computedModifiers={computedModifiers}
          derivedStats={derivedStats}
          essenceTotal={essenceTotal}
          gainKarma={gainKarma}
          gainPlotPoint={gainPlotPoint}
          getAttrMod={getAttrMod}
          getAttrTotal={getAttrTotal}
          getGrantedPoolPts={getGrantedPoolPts}
          getNum={getNum}
          getSubAttrBase={getSubAttrBase}
          handlePrimaryChange={handlePrimaryChange}
          handleSubAttrChange={handleSubAttrChange}
          isEssenceExpanded={isEssenceExpanded}
          isMetaAwakened={isMetaAwakened}
          isSheetLocked={isSheetLocked}
          isStatsLocked={isStatsLocked}
          metaPerception={metaPerception}
          metaSkillsTotal={metaSkillsTotal}
          openDiceRoller={openDiceRoller}
          primaryAttrsTotal={primaryAttrsTotal}
          setIsEssenceExpanded={setIsEssenceExpanded}
          socialPerception={socialPerception}
          spendKarma={spendKarma}
          spendPlotPoint={spendPlotPoint}
          techBonus={techBonus}
          techPerception={techPerception}
        />

        {/* Column 2: Combat & Vitals Status, Movement, Setting Tiers, Wealth, Experience */}
        <div className="space-y-4">
          <CoreStatsCombatVitalsBlock
            activeMoveModes={activeMoveModes}
            advanceCharacterDeathTurn={advanceCharacterDeathTurn}
            allPossibleMoveModes={allPossibleMoveModes}
            characterData={characterData}
            confirm={confirm}
            derivedStats={derivedStats}
            getAttrTotal={getAttrTotal}
            getNum={getNum}
            handleStatChange={handleStatChange}
            initiativeMod={initiativeMod}
            initiativeTotal={initiativeTotal}
            isSheetLocked={isSheetLocked}
            openDiceRoller={openDiceRoller}
            openRulesModal={openRulesModal}
            reflexTotal={reflexTotal}
            revivifyCharacter={revivifyCharacter}
            stabilizeCharacter={stabilizeCharacter}
            updateField={updateField}
          />
          <CoreStatsWealthAndApBlock
            characterData={characterData}
            derivedStats={derivedStats}
            economyBreakdown={economyBreakdown}
            getArrayFromData={getArrayFromData}
            getNum={getNum}
            handleAddDebit={handleAddDebit}
            handleAddTradeGood={handleAddTradeGood}
            handleCycleDebtRollover={handleCycleDebtRollover}
            handleDeleteDebit={handleDeleteDebit}
            handleDeleteTradeGood={handleDeleteTradeGood}
            handleUpdateDebit={handleUpdateDebit}
            handleUpdateTradeGood={handleUpdateTradeGood}
            isCreditsAccordionOpen={isCreditsAccordionOpen}
            isDebitsAccordionOpen={isDebitsAccordionOpen}
            isRowReadOnly={isRowReadOnly}
            isSheetLocked={isSheetLocked}
            payExperienceDebt={payExperienceDebt}
            setIsCreditsAccordionOpen={setIsCreditsAccordionOpen}
            setIsDebitsAccordionOpen={setIsDebitsAccordionOpen}
            toggleRowEditing={toggleRowEditing}
            updateField={updateField}
          />
        </div>
      </div>
      {/* Discreet Fate & Experience Override Modal */}
      {isFateOverrideOpen && (
        <React.Suspense fallback={null}>
          <DiscreetFateOverrideModal
            isOpen={isFateOverrideOpen}
            onClose={() => setIsFateOverrideOpen(false)}
            characterData={characterData}
            updateField={updateField}
            economyBreakdown={economyBreakdown}
            derivedStats={derivedStats}
            charismaScore={getAttrTotal('attr-charisma')}
          />
        </React.Suspense>
      )}

      {/* Consolidated Core Stats Rules Codex Modal */}
      {isCoreRulesModalOpen && (
        <React.Suspense fallback={null}>
          <PerceptionEssenceMovementModal
            isOpen={isCoreRulesModalOpen}
            onClose={() => setIsCoreRulesModalOpen(false)}
            initialTab={coreRulesInitialTab}
            characterData={characterData}
            getAttrTotal={getAttrTotal}
            derivedStats={derivedStats}
          />
        </React.Suspense>
      )}

    </div>
  );
};

export default React.memo(CoreStatsTab);
