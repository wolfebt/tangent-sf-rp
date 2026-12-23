import React, { useState, useEffect } from 'react';
import { 
  Eye, 
  Zap, 
  Footprints, 
  Shield, 
  Wind, 
  Sparkles, 
  Activity, 
  AlertTriangle, 
  X, 
  Search, 
  BookOpen, 
  Compass, 
  Flame, 
  Clock, 
  Layers,
  Award,
  Coffee,
  Heart,
  Target,
  RefreshCw,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useFolioIdentity } from '../../../context/folio/FolioIdentityContext';
import { useFolioStats } from '../../../context/folio/FolioStatsContext';
import { useFolioVitals } from '../../../context/folio/FolioVitalsContext';
import { useConfirm } from '../../../context/ConfirmContext';
import { 
  CORE_ATTRIBUTES, 
  ATTRIBUTE_CHECKS, 
  REST_SYSTEM_RULES, 
  EXPERIENCE_RULES, 
  PERCEPTION_RULES, 
  MOVEMENT_MODES_AND_PACES, 
  MOVEMENT_FATIGUE_SYSTEM, 
  FLYING_COMBAT_RULES,
  FINANCIAL_STATUS_TABLE,
  TOOL_TIERS
} from '../../../engines/tangentConstants';
import { calculateRestDegradation, getSpeciesRestProfile } from '../../../engines/tangentRestEngine';
import { 
  calculateCreditValue,
  calculateMaterialCost,
  calculateCraftingDays,
  formatCraftingDuration,
  calculateAllCraftingTiers,
  calculateLiquidityGap,
  calculateSellPrice,
  calculateCooperativeCrafting,
  getFinancialStatus
} from '../../../engines/tangentEconEngine';
import { AudioService } from '../../../services/audioService';

import { RulesAttributesVitalsPanels } from './rules/RulesAttributesVitalsPanels';
import { RulesKarmaExperiencePanels } from './rules/RulesKarmaExperiencePanels';
import { RulesPerceptionEssenceMovementPanels } from './rules/RulesPerceptionEssenceMovementPanels';


const PerceptionEssenceMovementModal = ({
  isOpen,
  onClose,
  initialTab = 'perception',
  characterData: propCharacterData,
  getAttrTotal: propGetAttrTotal,
  derivedStats: propDerivedStats
}) => {
  // Use granular Folio slices for live reactive state & methods
  const folioIdentity = useFolioIdentity() || {};
  const folioStats = useFolioStats() || {};
  const folioVitals = useFolioVitals() || {};
  const confirm = useConfirm();
  const characterData = propCharacterData || folioIdentity.characterData || {};
  const getAttrTotal = propGetAttrTotal || folioStats.getAttrTotal || (() => 0);
  const derivedStats = propDerivedStats || folioStats.derivedStats || {};
  const economyBreakdown = folioStats.economyBreakdown || {};
  const takeCharacterRest = folioVitals.takeCharacterRest;
  const resetDailyCharacterRests = folioVitals.resetDailyCharacterRests;
  const stabilizeCharacter = folioVitals.stabilizeCharacter;
  const advanceCharacterDeathTurn = folioVitals.advanceCharacterDeathTurn;
  const revivifyCharacter = folioVitals.revivifyCharacter;
  const payExperienceDebt = folioVitals.payExperienceDebt;

  const [activeTab, setActiveTab] = useState(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMovementMode, setActiveMovementMode] = useState('all'); // 'all' | 'ground' | 'flying' | 'swimming' | 'climbing' | 'burrowing'

  // Rest execution local state
  const [restType, setRestType] = useState('light'); // 'light' | 'full'
  const [activityTier, setActivityTier] = useState('nap'); // 'nap' | 'lounging' | 'light_duty'
  const [interruptions, setInterruptions] = useState(0);
  const [restFeedback, setRestFeedback] = useState(null);
  const [isRestProcessing, setIsRestProcessing] = useState(false);

  // Sync initial tab when reopened
  useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
      setSearchQuery('');
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const handleTabChange = (tabId) => {
    try {
      AudioService?.playTerminalBeep?.(1200, 0.03);
    } catch (e) {
      // Audio fallback
    }
    setActiveTab(tabId);
    setSearchQuery('');
  };

  const getNum = (id, defaultVal = 0) => parseInt(characterData[id] || defaultVal, 10);

  // ═══════════════════════════════════════════════════════════════════════
  // TELEMETRY EVALUATIONS
  // ═══════════════════════════════════════════════════════════════════════

  // Vitals & Mortality
  const maxHealth = parseInt(characterData.health || 30, 10);
  const maxVitality = parseInt(characterData.vitality || 30, 10);
  const curHealth = parseInt(characterData.current_health ?? maxHealth, 10);
  const curVitality = parseInt(characterData.current_vitality ?? maxVitality, 10);
  const staminaScore = getAttrTotal('attr-stamina') || 0;
  const toughness = derivedStats?.toughness ?? staminaScore;
  const reflexTotal = getAttrTotal('check-reflex') || 0;
  const initiativeMod = Number(characterData?.['initiative-mod'] || 0);
  const initiativeTotal = reflexTotal + initiativeMod;
  const isSynthetic = derivedStats?.isSynthetic || false;
  const structure = derivedStats?.structure ?? (curHealth + curVitality);
  const isDead = characterData?.is_dead || false;
  const atDeathsDoor = !isDead && (characterData?.is_at_deaths_door || (curHealth <= 0 && curVitality <= 0));
  const isIncapacitated = !isDead && !atDeathsDoor && curHealth <= 0;
  const isStabilized = characterData?.is_stabilized || false;
  const deathClock = characterData?.death_clock ?? Math.max(1, staminaScore || 1);

  // Rest state
  const speciesProfile = derivedStats?.speciesRestProfile || getSpeciesRestProfile(characterData);
  const lightRestsToday = characterData.light_rests_today !== undefined ? parseInt(characterData.light_rests_today, 10) : (derivedStats?.lightRestsToday || 0);
  const restDegradation = calculateRestDegradation(activityTier, interruptions);

  // Karma & Plot
  const currentKarma = getNum('karma', derivedStats?.maxKarma ?? 3);
  const maxKarma = derivedStats?.maxKarma ?? 3;
  const plotPoints = getNum('plot-points', 0);
  const charismaScore = getAttrTotal('attr-charisma');
  const karmicDebtLimit = Math.max(1, charismaScore + 1);

  // Experience & AP
  const earnedAP = Number(characterData?.earned_ap || 0);
  const availableAP = economyBreakdown?.availableAP ?? earnedAP;
  const experienceDebt = Number(characterData?.experience_debt || 0);

  // Perception
  const intellectTotal = getAttrTotal('attr-intellect');
  const wisdomTotal = getAttrTotal('attr-wisdom');
  const basePerception = intellectTotal + wisdomTotal;
  const alertnessRank = getNum('skill-mental-alertness-rank');
  const alertnessMod = getNum('skill-mental-alertness-mod');
  const alertPerception = basePerception + alertnessRank + alertnessMod;
  const attuneRank = getNum('skill-meta-attune-rank');
  const attuneMod = getNum('skill-meta-attune-mod');
  const metaPerception = wisdomTotal + attuneRank + attuneMod;
  const insightRank = getNum('skill-social-insight-rank');
  const insightMod = getNum('skill-social-insight-mod');
  const socialPerception = basePerception + insightRank + insightMod;
  const techRank = getNum('skill-mental-technology-rank');
  const techMod = getNum('skill-mental-technology-mod');
  const techPerception = basePerception + techRank + techMod;

  // Essence
  const primaryAttrs = [
    { name: 'Strength', id: 'attr-strength', score: getAttrTotal('attr-strength') },
    { name: 'Agility', id: 'attr-agility', score: getAttrTotal('attr-agility') },
    { name: 'Stamina', id: 'attr-stamina', score: getAttrTotal('attr-stamina') },
    { name: 'Intellect', id: 'attr-intellect', score: getAttrTotal('attr-intellect') },
    { name: 'Wisdom', id: 'attr-wisdom', score: getAttrTotal('attr-wisdom') },
    { name: 'Charisma', id: 'attr-charisma', score: getAttrTotal('attr-charisma') }
  ];
  const primaryAttrsTotal = primaryAttrs.reduce((sum, a) => sum + a.score, 0);

  const defaultMetaSkills = [
    { id: 'meta-attune', name: 'Attune (Conduit)' },
    { id: 'meta-dimension', name: 'Dimension Discipline' },
    { id: 'meta-energy', name: 'Energy Discipline' },
    { id: 'meta-entropy', name: 'Entropy Discipline' },
    { id: 'meta-illusion', name: 'Illusion Discipline' },
    { id: 'meta-matter', name: 'Matter Discipline' },
    { id: 'meta-mental', name: 'Mental Discipline' }
  ];
  const customMetaKeys = Object.keys(characterData).filter(
    k => k.startsWith('skill-meta-') && k.endsWith('-rank')
  );
  const allMetaSkillEntries = [
    ...defaultMetaSkills,
    ...customMetaKeys
      .map(k => k.replace('skill-', '').replace('-rank', ''))
      .filter(id => !defaultMetaSkills.some(d => d.id === id))
      .map(id => ({ id, name: id.replace('meta-', '').toUpperCase() + ' Discipline' }))
  ];
  const metaSkillsList = allMetaSkillEntries.map(s => {
    const rank = getNum(`skill-${s.id}-rank`);
    const mod = getNum(`skill-${s.id}-mod`);
    return { ...s, rank, mod, total: rank + mod };
  });
  const metaSkillsTotal = metaSkillsList.reduce((sum, s) => sum + s.total, 0);
  const essenceTotal = primaryAttrsTotal + metaSkillsTotal;

  // Movement
  const fortitudeTotal = getAttrTotal('attr-fortitude');
  const walkSpeed = getNum('move-walk', 30);
  const flySpeed = getNum('move-fly', 0);
  const swimSpeed = getNum('move-swim', 0);
  const climbSpeed = getNum('move-climb', 0);
  const burrowSpeed = getNum('move-burrow', 0);
  const teleportSpeed = getNum('move-teleport', 0);

  // Dynamic calculated bases for pace charts
  const flyBaseSpeed = flySpeed > 0 ? flySpeed : walkSpeed * 2;
  const swimBaseSpeed = swimSpeed > 0 ? swimSpeed : Math.max(5, Math.round(walkSpeed * 0.5));
  const climbBaseSpeed = climbSpeed > 0 ? climbSpeed : Math.max(5, Math.round(walkSpeed * 0.5));
  const burrowBaseSpeed = burrowSpeed > 0 ? burrowSpeed : Math.max(2.5, Math.round(walkSpeed * 0.25 * 10) / 10);

  // Wealth & Financial Status State
  const characterWS = derivedStats?.wealthScore ?? 10;
  const wealthStatus = derivedStats?.wealthStatus ?? FINANCIAL_STATUS_TABLE[3];
  const wealthAutoBuyCr = derivedStats?.wealthAutoBuyCr ?? 600;
  const wealthCreditValue = derivedStats?.wealthCreditValue ?? 600;
  const wealthBreakdown = derivedStats?.wealthBreakdown || {};

  // Interactive Wealth & EUFT Calculators State
  const [simItemDC, setSimItemDC] = useState(20);
  const [simCustomWS, setSimCustomWS] = useState(characterWS);
  const [craftCheck, setCraftCheck] = useState(20);
  const [craftToolTier, setCraftToolTier] = useState('basic');
  const [craftTargetCredits, setCraftTargetCredits] = useState(2560);
  const [craftWorkers, setCraftWorkers] = useState(1);

  // Tab definitions
  const TABS = [
    { id: 'attributes', label: 'Attributes & Checks', icon: '🛡️', badge: null },
    { id: 'vitals', label: 'Vitals & Dying', icon: '⚡', badge: `${curHealth}/${curVitality}` },
    { id: 'rest', label: 'Rest & Recovery', icon: '☕', badge: `${lightRestsToday}/4` },
    { id: 'karma', label: 'Karma & Fate', icon: '💠', badge: currentKarma },
    { id: 'experience', label: 'Experience & AP', icon: '🎖️', badge: `+${earnedAP}` },
    { id: 'perception', label: 'Perception', icon: '👁️', badge: basePerception },
    { id: 'essence', label: 'Essence Pool', icon: '🔮', badge: essenceTotal },
    { id: 'movement', label: 'Movement & Paces', icon: '🏃', badge: `${walkSpeed} ft` },
    { id: 'wealth', label: 'Wealth & EUFT', icon: '💎', badge: `WS ${characterWS}` }
  ];

  // Rest execution handler
  const handleExecuteRest = async () => {
    if (!takeCharacterRest) return;
    setIsRestProcessing(true);
    setRestFeedback(null);
    try {
      const heroId = characterData['character-doc-id'] || characterData.id || 'active';
      const result = await takeCharacterRest(heroId, {
        restType,
        activityTier,
        interruptions
      });
      if (!result.success) {
        setRestFeedback({ type: 'error', text: result.error });
      } else {
        setRestFeedback({ type: 'success', text: result.logMessage });
        setInterruptions(0);
      }
    } catch (err) {
      setRestFeedback({ type: 'error', text: err.message || 'Rest execution failed' });
    } finally {
      setIsRestProcessing(false);
    }
  };

  const handleResetDaily = async () => {
    if (!resetDailyCharacterRests) return;
    const heroId = characterData['character-doc-id'] || characterData.id || 'active';
    await resetDailyCharacterRests(heroId);
    setRestFeedback({ type: 'success', text: 'Daily rest counter reset to 0/4 for the new day.' });
  };

  const checksList = Object.values(ATTRIBUTE_CHECKS);

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center bg-black/85 backdrop-blur-md p-2 sm:p-6 pt-10 sm:pt-14 pb-12 overflow-y-auto select-none font-sans">
      <div className="bg-[#0c121e] border border-cyan-500/40 rounded-2xl max-w-5xl w-full p-4 sm:p-7 shadow-[0_0_50px_rgba(6,182,212,0.2)] text-slate-100 space-y-5">
        
        {/* Modal Top Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-cyan-900/60 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl p-1.5 bg-cyan-950/80 rounded-lg border border-cyan-500/40">
                {TABS.find(t => t.id === activeTab)?.icon || '📖'}
              </span>
              <div>
                <h2 className="text-lg sm:text-xl font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-200 to-amber-200">
                  Core Stats Rules &amp; Mechanics Codex
                </h2>
                <p className="text-xs text-slate-400">
                  Canonical Tangent Science Fantasy Roleplay Reference &amp; Live Hero Evaluation
                </p>
              </div>
            </div>
          </div>
          
          <button
            type="button"
            onClick={onClose}
            className="self-end sm:self-center px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-bold border border-slate-700 hover:border-cyan-500/50 transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
          >
            <X size={14} />
            <span>Close Codex</span>
          </button>
        </div>

        {/* 9-Tab Consolidated Navigation Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-1.5 bg-slate-950/90 p-2 rounded-xl border border-slate-800 shadow-inner">
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`py-2 px-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-between gap-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-950 to-cyan-900 text-cyan-200 border border-cyan-500/60 shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-1.5 truncate">
                  <span className="text-sm">{tab.icon}</span>
                  <span className="truncate">{tab.label}</span>
                </div>
                {tab.badge !== null && (
                  <span className={`px-1.5 py-0.2 rounded text-[10px] font-mono shrink-0 ${
                    isActive
                      ? 'bg-cyan-900/80 text-cyan-300 border border-cyan-700/50'
                      : 'bg-slate-900 text-slate-500 border border-slate-800'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* TAB 1: ATTRIBUTES & CHECKS */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        <RulesAttributesVitalsPanels
          activeTab={activeTab}
          activityTier={activityTier}
          advanceCharacterDeathTurn={advanceCharacterDeathTurn}
          atDeathsDoor={atDeathsDoor}
          checksList={checksList}
          confirm={confirm}
          curHealth={curHealth}
          curVitality={curVitality}
          deathClock={deathClock}
          derivedStats={derivedStats}
          getAttrTotal={getAttrTotal}
          handleExecuteRest={handleExecuteRest}
          handleResetDaily={handleResetDaily}
          initiativeMod={initiativeMod}
          initiativeTotal={initiativeTotal}
          interruptions={interruptions}
          isDead={isDead}
          isIncapacitated={isIncapacitated}
          isRestProcessing={isRestProcessing}
          isStabilized={isStabilized}
          isSynthetic={isSynthetic}
          lightRestsToday={lightRestsToday}
          reflexTotal={reflexTotal}
          restDegradation={restDegradation}
          restFeedback={restFeedback}
          restType={restType}
          revivifyCharacter={revivifyCharacter}
          setActivityTier={setActivityTier}
          setInterruptions={setInterruptions}
          setRestType={setRestType}
          speciesProfile={speciesProfile}
          stabilizeCharacter={stabilizeCharacter}
          structure={structure}
          toughness={toughness}
        />
        <RulesKarmaExperiencePanels
          activeTab={activeTab}
          availableAP={availableAP}
          characterData={characterData}
          characterWS={characterWS}
          charismaScore={charismaScore}
          craftCheck={craftCheck}
          craftTargetCredits={craftTargetCredits}
          craftToolTier={craftToolTier}
          craftWorkers={craftWorkers}
          currentKarma={currentKarma}
          earnedAP={earnedAP}
          experienceDebt={experienceDebt}
          karmicDebtLimit={karmicDebtLimit}
          maxKarma={maxKarma}
          payExperienceDebt={payExperienceDebt}
          plotPoints={plotPoints}
          setCraftCheck={setCraftCheck}
          setCraftTargetCredits={setCraftTargetCredits}
          setCraftToolTier={setCraftToolTier}
          setCraftWorkers={setCraftWorkers}
          setSimCustomWS={setSimCustomWS}
          setSimItemDC={setSimItemDC}
          simCustomWS={simCustomWS}
          simItemDC={simItemDC}
          wealthAutoBuyCr={wealthAutoBuyCr}
          wealthBreakdown={wealthBreakdown}
          wealthStatus={wealthStatus}
        />
        <RulesPerceptionEssenceMovementPanels
          activeMovementMode={activeMovementMode}
          activeTab={activeTab}
          alertPerception={alertPerception}
          alertnessMod={alertnessMod}
          alertnessRank={alertnessRank}
          attuneMod={attuneMod}
          attuneRank={attuneRank}
          basePerception={basePerception}
          burrowBaseSpeed={burrowBaseSpeed}
          burrowSpeed={burrowSpeed}
          climbBaseSpeed={climbBaseSpeed}
          climbSpeed={climbSpeed}
          essenceTotal={essenceTotal}
          flyBaseSpeed={flyBaseSpeed}
          flySpeed={flySpeed}
          fortitudeTotal={fortitudeTotal}
          insightMod={insightMod}
          insightRank={insightRank}
          intellectTotal={intellectTotal}
          metaPerception={metaPerception}
          metaSkillsTotal={metaSkillsTotal}
          primaryAttrs={primaryAttrs}
          primaryAttrsTotal={primaryAttrsTotal}
          setActiveMovementMode={setActiveMovementMode}
          socialPerception={socialPerception}
          swimBaseSpeed={swimBaseSpeed}
          swimSpeed={swimSpeed}
          techMod={techMod}
          techPerception={techPerception}
          techRank={techRank}
          teleportSpeed={teleportSpeed}
          walkSpeed={walkSpeed}
          wisdomTotal={wisdomTotal}
        />

        {/* Modal Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 border-t border-cyan-900/60 pt-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="text-cyan-400 font-mono">⚡ Tangent SFF RP Master Codex</span>
            <span>•</span>
            <span>All 9 Core Rules Sections Integrated</span>
          </div>
          
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-1.5 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-200 rounded-lg text-xs font-bold transition-colors cursor-pointer"
          >
            Done / Close Codex
          </button>
        </div>

      </div>
    </div>
  );
};

export { PerceptionEssenceMovementModal as CoreStatsRulesModal };
export default React.memo(PerceptionEssenceMovementModal);

