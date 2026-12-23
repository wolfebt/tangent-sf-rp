import React, { useState, useMemo } from 'react';
import { useFolioStats } from '../../../context/folio/FolioStatsContext';
import { useFolioVitals } from '../../../context/folio/FolioVitalsContext';
import { EXPERIENCE_RULES } from '../../../engines/tangentConstants';
import {
  FeatureMultiselectPulldown,
  TraitMultiselectPulldown,
  SkillPoolRankPulldown
} from '../shared/IdentityPoolPulldown';
import { ALL_CANONICAL_SKILLS } from '../../../data/skillsData';
import { ALL_CANONICAL_TRAITS } from '../../../data/speciesTraitsData';
import { DEFAULT_FEATURES } from '../../../data/featuresData';
import { DEFAULT_SPECIES } from '../../../data/speciesData';
import { DEFAULT_FACTIONS } from '../../../data/factionsData';
import { COMMON_OCCUPATIONAL_TRAITS } from '../../../data/occupationsData';
import { resolveCatalogItem } from '../../../engines/tangentIdentityEngine';
import { getInherentSpeciesTraits, formatSpeciesTrait } from '../../../utils/speciesDisplayUtils';
import { BookOpen, Shield, Dna, Layers, Sparkles } from 'lucide-react';

const extractNameList = (raw) => {
  if (!raw) return [];
  const list = Array.isArray(raw) ? raw : [raw];
  return list.map(item => {
    if (typeof item === 'object' && item !== null) {
      return item.name || item.title || item.skill || item.id || '';
    }
    return String(item);
  }).filter(Boolean);
};

const normalizeTraitName = (trait) => {
  if (!trait) return '';
  const raw = typeof trait === 'object' ? (trait.name || trait.title || trait.id || '') : String(trait);
  const cleaned = raw.replace(/^(trait|feature)-/i, '').replace(/[-_]/g, ' ').trim();
  return cleaned.replace(/\b\w/g, c => c.toUpperCase());
};

const EconomyModal = ({ isOpen, onClose, characterData, updateField, economyBreakdown }) => {
  const [activeTab, setActiveTab] = useState('pools'); // 'pools' | 'itemized' | 'experience'
  const { awardExperience, payExperienceDebt } = useFolioVitals();
  const {
    allocatePoolSkillRank,
    togglePoolTrait,
    removePoolTrait,
    togglePoolFeature,
    removePoolFeature
  } = useFolioStats();

  // Experience Award Form State
  const [awardAmount, setAwardAmount] = useState(5);
  const [awardCategory, setAwardCategory] = useState('Campaign Progress');
  const [awardReason, setAwardReason] = useState('Mission Milestone');
  const [awardNotes, setAwardNotes] = useState('');
  const [sessionNum, setSessionNum] = useState('');
  const [autoPayDebt, setAutoPayDebt] = useState(true);

  // Resolved identity catalog objects
  const { dbData } = economyBreakdown || {};

  const speciesObj = useMemo(() => {
    return resolveCatalogItem('species', characterData?.['char-species'], dbData) || 
      (dbData?.species || DEFAULT_SPECIES).find(s => (s.name || s.id || '').toLowerCase() === (characterData?.['char-species'] || '').toLowerCase());
  }, [characterData?.['char-species'], dbData]);

  const originObj = useMemo(() => {
    return resolveCatalogItem('origins', characterData?.['char-origin'], dbData) || 
      (dbData?.origins || []).find(o => (o.name || o.id || '').toLowerCase() === (characterData?.['char-origin'] || '').toLowerCase());
  }, [characterData?.['char-origin'], dbData]);

  const secondaryOriginObj = useMemo(() => {
    const secName = characterData?.['char-secondary-origin'] || characterData?.['char-origin-secondary'];
    if (!secName) return null;
    return resolveCatalogItem('origins', secName, dbData) || 
      (dbData?.origins || []).find(o => (o.name || o.id || '').toLowerCase() === String(secName).toLowerCase());
  }, [characterData?.['char-secondary-origin'], characterData?.['char-origin-secondary'], dbData]);

  const occuObj = useMemo(() => {
    return resolveCatalogItem('occupations', characterData?.['char-occu'], dbData) || 
      (dbData?.occupations || []).find(oc => (oc.name || oc.id || '').toLowerCase() === (characterData?.['char-occu'] || '').toLowerCase());
  }, [characterData?.['char-occu'], dbData]);

  const secondaryOccuObj = useMemo(() => {
    const secOccName = characterData?.['char-secondary-occu'] || characterData?.['char-background-occu'] || characterData?.['char-occu-secondary'];
    if (!secOccName) return null;
    return resolveCatalogItem('occupations', secOccName, dbData) || 
      (dbData?.occupations || []).find(oc => (oc.name || oc.id || '').toLowerCase() === String(secOccName).toLowerCase());
  }, [characterData?.['char-secondary-occu'], characterData?.['char-background-occu'], characterData?.['char-occu-secondary'], dbData]);

  const factionObj = useMemo(() => {
    return resolveCatalogItem('factions', characterData?.['char-faction'], dbData) || 
      (dbData?.factions || DEFAULT_FACTIONS).find(f => (f.name || f.id || '').toLowerCase() === (characterData?.['char-faction'] || '').toLowerCase());
  }, [characterData?.['char-faction'], dbData]);

  const allTraitsMerged = useMemo(() => {
    const map = new Map();
    ALL_CANONICAL_TRAITS.forEach(t => {
      const idKey = (t.id || '').toLowerCase();
      const normKey = normalizeTraitName(t.name || t.title || '').toLowerCase();
      if (idKey) map.set(idKey, t);
      if (normKey) map.set(normKey, t);
    });
    const extraTraits = [...(dbData?.traits || []), ...(dbData?.trait || [])];
    extraTraits.forEach(t => {
      if (!t) return;
      const idKey = (t.id || '').toLowerCase();
      const normKey = normalizeTraitName(t.name || t.title || '').toLowerCase();
      const merged = { ...(map.get(idKey) || map.get(normKey) || {}), ...t };
      if (idKey) map.set(idKey, merged);
      if (normKey) map.set(normKey, merged);
    });
    return Array.from(new Set(map.values()));
  }, [dbData?.traits, dbData?.trait]);

  if (!isOpen || !economyBreakdown) return null;

  const {
    startingCP = 150,
    earnedAP = 0,
    totalBudget = startingCP + earnedAP,
    spentCP = 0,
    remainingCP = totalBudget - spentCP,
    availableAP = 0,
    experienceDebt = 0,
    identityPools = {},
    itemizedList = [],
    experienceAwards = []
  } = economyBreakdown;

  // Identity pool categories to render
  const identityCategories = [
    { key: 'occupation', label: 'Occupation', data: identityPools.occupation },
    { key: 'origin', label: 'Origin', data: identityPools.origin },
    { key: 'faction', label: 'Faction', data: identityPools.faction },
    { key: 'species', label: 'Species', data: identityPools.species }
  ];

  const isOver = spentCP > totalBudget;

  const handleApplyPreset = (category, amount, reason) => {
    setAwardCategory(category);
    setAwardAmount(amount);
    setAwardReason(reason);
  };

  const handleGrantAward = async (e) => {
    e.preventDefault();
    if (!awardExperience) return;
    const heroId = characterData['character-doc-id'] || characterData.id;
    await awardExperience(heroId, {
      amount: parseInt(awardAmount, 10) || 1,
      category: awardCategory,
      reason: awardReason,
      notes: awardNotes,
      sessionNumber: sessionNum ? parseInt(sessionNum, 10) : undefined,
      autoPayDebt: Boolean(autoPayDebt)
    });
    setAwardNotes('');
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center bg-black/80 backdrop-blur-md p-2 sm:p-4 md:p-6 pt-6 sm:pt-10 md:pt-12 pb-8 overflow-y-auto select-none font-sans">
      <div className={`bg-[#121824] border rounded-xl w-[96vw] max-w-7xl p-4 sm:p-6 shadow-[0_0_30px_rgba(34,211,238,0.2)] text-slate-100 space-y-6 flex flex-col ${isOver ? 'border-red-500/80 ring-2 ring-red-500/60' : 'border-cyan-500/60'}`}>
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-cyan-900/60 pb-3 shrink-0">
          <div className="flex items-center gap-3">
            <h3 className="text-base font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
              <span>💎</span> Creation Point &amp; Award Point Economy
            </h3>
            {isOver && (
              <span className="px-2 py-0.5 bg-red-950 text-red-300 border border-red-500/80 rounded text-[10px] font-mono font-bold uppercase tracking-wider animate-pulse">
                Over Budget
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white text-xl font-bold leading-none transition-colors cursor-pointer"
          >
            &times;
          </button>
        </div>

        {/* Over-Budget Alert Banner */}
        {isOver && (
          <div className="bg-red-950/90 border border-red-500/80 rounded-lg p-3 flex items-center justify-between text-red-200 shadow-[0_0_15px_rgba(239,68,68,0.4)] animate-pulse shrink-0">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">⚠️</span>
              <div className="flex flex-col">
                <span className="text-xs font-bold font-mono uppercase tracking-wider text-red-300">
                  OVER BUDGET ALERT (-{Math.abs(remainingCP)} CP DEFICIT)
                </span>
                <span className="text-[11px] text-red-200/90">
                  Persona point expenditure ({spentCP} CP) exceeds effective budget ({totalBudget} CP = {startingCP} CP + {earnedAP} AP).
                </span>
              </div>
            </div>
            <span className="px-2 py-1 bg-red-900/90 border border-red-400 text-red-100 rounded text-[10px] font-mono font-bold uppercase tracking-wider shrink-0">
              Illegal Folio
            </span>
          </div>
        )}

        {/* CP & AP Overview Summary Cards (Counters) */}
        <div className={`grid grid-cols-2 sm:grid-cols-4 gap-3 text-center bg-slate-900/90 p-3.5 rounded-lg border shrink-0 ${isOver ? 'border-red-500/70 ring-1 ring-red-500/40 shadow-[0_0_10px_rgba(239,68,68,0.2)]' : 'border-slate-800'}`}>
          <div className="flex flex-col">
            <label className="text-[9.5px] uppercase font-bold text-slate-400 mb-1">
              Starting CP (Creation)
            </label>
            <input
              type="number"
              step="5"
              value={startingCP}
              onChange={(e) => updateField('starting-cp', parseInt(e.target.value, 10) || 0)}
              className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded text-center py-1 text-sm font-mono font-bold text-cyan-300 outline-none"
              title="Base persona creation Creation Points (Standard 150 CP default)"
            />
            {/* Quick Campaign Tier Presets */}
            <div className="flex items-center justify-center gap-1 mt-1.5 flex-wrap">
              {[
                { label: '100', cp: 100, title: 'Gritty / Low-Powered (100 CP)' },
                { label: '150', cp: 150, title: 'Standard Persona (150 CP Default)' },
                { label: '200', cp: 200, title: 'Heroic / Veteran (200 CP)' },
                { label: '250', cp: 250, title: 'Mythic / Apex (250 CP)' }
              ].map((preset) => (
                <button
                  key={preset.cp}
                  type="button"
                  onClick={() => updateField('starting-cp', preset.cp)}
                  className={`px-1.5 py-0.5 rounded text-[8.5px] font-mono font-bold transition-all cursor-pointer ${
                    startingCP === preset.cp
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-400 shadow-sm'
                      : 'bg-slate-950/80 text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700'
                  }`}
                  title={preset.title}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-[9.5px] uppercase font-bold text-slate-400 mb-1">
              Campaign AP (+Earned)
            </span>
            <span className="text-lg font-bold font-mono py-1 text-emerald-400">
              +{earnedAP} AP
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-[9.5px] uppercase font-bold text-slate-400 mb-1">
              Spent Points
            </span>
            <span className={`text-lg font-bold font-mono py-1 ${isOver ? 'text-red-400' : 'text-amber-400'}`}>
              {spentCP} / {totalBudget} CP
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-[9.5px] uppercase font-bold text-slate-400 mb-1">
              Remaining Budget
            </span>
            <span className={`text-lg font-bold font-mono py-1 ${remainingCP >= 0 ? 'text-emerald-400' : 'text-red-400 animate-pulse'}`}>
              {remainingCP} CP
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 overflow-x-auto no-scrollbar gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('experience')}
            className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 shrink-0 whitespace-nowrap ${
              activeTab === 'experience'
                ? 'border-emerald-400 text-emerald-300 bg-slate-900/60'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>🎖️</span> Advancement Points (AP) ({earnedAP} AP)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('pools')}
            className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 shrink-0 whitespace-nowrap ${
              activeTab === 'pools'
                ? 'border-cyan-400 text-cyan-300 bg-slate-900/60'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>🧩</span> Identity Point Pools
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('itemized')}
            className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 shrink-0 whitespace-nowrap ${
              activeTab === 'itemized'
                ? 'border-cyan-400 text-cyan-300 bg-slate-900/60'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>📋</span> Itemized Expenditures ({itemizedList.length})
          </button>
        </div>

        {/* TAB 1: ADVANCEMENT POINTS (AP) */}
        {activeTab === 'experience' && (
          <div className="space-y-4 overflow-y-auto pr-1 flex-1 min-h-0">
            
            {/* The Increment Rule (CRITICAL) Callout Banner */}
            <div className="bg-amber-950/40 border border-amber-500/50 rounded-lg p-3 space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold font-mono text-amber-300 uppercase tracking-wider">
                <span>⚠️</span> The Increment Rule (CRITICAL CANON RULE)
              </div>
              <p className="text-[11.5px] text-slate-300 leading-relaxed">
                <strong>Exchange Rate:</strong> 1 Advancement Point (AP) = 1 Creation Point (CP). Points are spent exactly like CP during creation, except that <strong className="text-amber-200">abilities, skills, or other traits may ONLY have a 1-point increment of any score per advancement award event</strong>. A player cannot dump 10 AP into a single skill instantly.
              </p>
            </div>

            {/* Advancement Debt Banner (If Active) */}
            {experienceDebt > 0 && (
              <div className="bg-rose-950/50 border border-rose-500/60 rounded-lg p-3 flex flex-wrap items-center justify-between gap-3 text-rose-200 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">💀</span>
                  <div>
                    <div className="text-xs font-bold font-mono uppercase text-rose-300 flex items-center gap-2">
                      <span>Advancement Debt Active</span>
                      <span className="bg-rose-900 border border-rose-500 px-1.5 py-0.2 rounded font-black text-rose-100">
                        -{experienceDebt} AP
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-300">
                      Revivification trauma. Settled 1-for-1 from future AP awards or trait reductions.
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => payExperienceDebt(characterData['character-doc-id'] || characterData.id, 1)}
                    className="px-2.5 py-1 bg-rose-900 hover:bg-rose-800 border border-rose-500 text-rose-100 rounded text-xs font-bold uppercase cursor-pointer transition-colors"
                  >
                    Pay 1 AP Debt
                  </button>
                  <button
                    type="button"
                    onClick={() => payExperienceDebt(characterData['character-doc-id'] || characterData.id, experienceDebt)}
                    className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 rounded text-xs font-bold uppercase cursor-pointer transition-colors"
                  >
                    Clear All Debt
                  </button>
                </div>
              </div>
            )}

            {/* Award Advancement Points Tool (Architect & Session Award Panel) */}
            <div className="bg-slate-950/80 border border-cyan-900/60 rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                  <span>🎖️</span> Award Advancement Points (Architect Tool)
                </h4>
                <span className="text-[10px] font-mono text-slate-400">
                  Pacing: 1-3 AP / session • 5-10 AP / chapter
                </span>
              </div>

              {/* Quick Preset Buttons */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block">
                  Quick Award Presets:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('story', 7, 'Chapter Completion (Complex Arc & Downtime)')}
                    className="px-2 py-1 bg-cyan-950 hover:bg-cyan-900 border border-cyan-700/50 rounded text-[11px] text-cyan-300 font-mono cursor-pointer transition-colors"
                  >
                    📖 Chapter Completion (+7 AP)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('story', 2, 'Overcoming Major Villain / Plot Climax')}
                    className="px-2 py-1 bg-cyan-950 hover:bg-cyan-900 border border-cyan-700/50 rounded text-[11px] text-cyan-300 font-mono cursor-pointer transition-colors"
                  >
                    ⚔️ Overcame Villain (+2 AP)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('session', 2, 'Standard Session: Tactical Focus (+1) & Roleplaying (+1)')}
                    className="px-2 py-1 bg-emerald-950 hover:bg-emerald-900 border border-emerald-700/50 rounded text-[11px] text-emerald-300 font-mono cursor-pointer transition-colors"
                  >
                    🎲 Standard Session (+2 AP)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('session', 1, 'Exceptional In-Persona Roleplay Interaction')}
                    className="px-2 py-1 bg-emerald-950 hover:bg-emerald-900 border border-emerald-700/50 rounded text-[11px] text-emerald-300 font-mono cursor-pointer transition-colors"
                  >
                    🎭 Roleplaying (+1 AP)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyPreset('epic', 5, 'Epic Action & Stumping the Architect (Saved Plot)')}
                    className="px-2 py-1 bg-purple-950 hover:bg-purple-900 border border-purple-700/50 rounded text-[11px] text-purple-300 font-mono cursor-pointer transition-colors"
                  >
                    ⚡ Stumped Architect (+5 AP)
                  </button>
                </div>
              </div>

              {/* Award Form */}
              <form onSubmit={handleGrantAward} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-2">
                <div className="sm:col-span-3 flex flex-col">
                  <label className="text-[10px] uppercase font-bold text-slate-400 mb-1">
                    AP Amount
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={awardAmount}
                    onChange={(e) => setAwardAmount(Math.max(1, parseInt(e.target.value, 10) || 1))}
                    className="bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded px-2 py-1 text-sm font-mono font-bold text-emerald-300 outline-none"
                    required
                  />
                </div>

                <div className="sm:col-span-4 flex flex-col">
                  <label className="text-[10px] uppercase font-bold text-slate-400 mb-1">
                    Category
                  </label>
                  <select
                    value={awardCategory}
                    onChange={(e) => setAwardCategory(e.target.value)}
                    className="bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded px-2 py-1 text-xs text-slate-200 outline-none h-[30px]"
                  >
                    <option value="session">Session Award (0-3 AP)</option>
                    <option value="story">Story / Chapter Award (5-10 AP)</option>
                    <option value="epic">Epic / Ad Hoc Award (1-5 AP)</option>
                    <option value="custom">Custom Award</option>
                  </select>
                </div>

                <div className="sm:col-span-5 flex flex-col">
                  <label className="text-[10px] uppercase font-bold text-slate-400 mb-1">
                    Session # (Optional)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 4"
                    value={sessionNum}
                    onChange={(e) => setSessionNum(e.target.value)}
                    className="bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded px-2 py-1 text-xs font-mono text-slate-200 outline-none"
                  />
                </div>

                <div className="sm:col-span-12 flex flex-col">
                  <label className="text-[10px] uppercase font-bold text-slate-400 mb-1">
                    Reason &amp; Narrative Achievement
                  </label>
                  <input
                    type="text"
                    value={awardReason}
                    onChange={(e) => setAwardReason(e.target.value)}
                    placeholder="e.g. Completed Chapter 1; defeated the Dread-Commander"
                    className="bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded px-2.5 py-1 text-xs text-slate-200 outline-none"
                    required
                  />
                </div>

                {experienceDebt > 0 && (
                  <div className="sm:col-span-12 flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="autoPayDebt"
                      checked={autoPayDebt}
                      onChange={(e) => setAutoPayDebt(e.target.checked)}
                      className="rounded bg-slate-900 border-slate-700 text-rose-500 focus:ring-0"
                    />
                    <label htmlFor="autoPayDebt" className="text-xs text-rose-300 font-medium">
                      Automatically dedicate up to {experienceDebt} AP from this award to settle active Experience Debt
                    </label>
                  </div>
                )}

                <div className="sm:col-span-12 flex justify-end pt-1">
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white border border-emerald-400 rounded text-xs font-bold uppercase tracking-wider shadow-sm transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <span>➕</span> Grant Experience Award (+{awardAmount} AP)
                  </button>
                </div>
              </form>
            </div>

            {/* Experience Awards Ledger / History */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center justify-between">
                <span>Award History Ledger ({experienceAwards.length})</span>
                <span className="text-[10px] font-mono text-emerald-400 font-normal">
                  Lifetime Earned: +{earnedAP} AP
                </span>
              </h4>

              <div className="bg-slate-950/80 border border-slate-800 rounded divide-y divide-slate-800/70 text-xs">
                {experienceAwards.length === 0 ? (
                  <div className="p-5 text-center text-slate-500 italic">
                    No experience awards logged yet. Use the tool above to grant session, story, or epic AP!
                  </div>
                ) : (
                  experienceAwards.map((award, idx) => (
                    <div key={award.id || idx} className="p-3 flex items-start justify-between gap-3 hover:bg-slate-900/50 transition-colors">
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`px-1.5 py-0.2 text-[9px] font-mono font-bold uppercase rounded border ${
                            award.category === 'story'
                              ? 'bg-cyan-950 text-cyan-300 border-cyan-600/50'
                              : award.category === 'epic'
                              ? 'bg-purple-950 text-purple-300 border-purple-600/50'
                              : 'bg-emerald-950 text-emerald-300 border-emerald-600/50'
                          }`}>
                            {award.category || 'Session'}
                          </span>
                          {award.sessionNumber && (
                            <span className="text-[10px] text-slate-400 font-mono">
                              Session {award.sessionNumber}
                            </span>
                          )}
                          <span className="text-[10px] text-slate-500 font-mono">
                            {award.timestamp ? new Date(award.timestamp).toLocaleDateString() : 'Recorded'}
                          </span>
                        </div>
                        <div className="font-semibold text-slate-200 text-xs truncate">
                          {award.reason || 'Experience Award'}
                        </div>
                        {award.notes && (
                          <div className="text-[11px] text-slate-400 italic">
                            {award.notes}
                          </div>
                        )}
                        {award.debtPaid > 0 && (
                          <div className="text-[10px] text-rose-300 font-mono">
                            Paid {award.debtPaid} AP toward Experience Debt
                          </div>
                        )}
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-mono font-black text-emerald-400 text-sm">
                          +{award.amount} AP
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: IDENTITY POINT POOLS */}
        {activeTab === 'pools' && (
          <div className="space-y-5 overflow-y-auto pr-1 flex-1 min-h-0">
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-cyan-950/40 border border-cyan-500/40 text-xs">
              <span className="text-cyan-200 font-mono">
                Identity Pillar Point Pools Audit Ledger (Read-Only)
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  window.dispatchEvent(new CustomEvent('navigate-folio-tab', { detail: 'identity' }));
                }}
                className="px-2.5 py-1 rounded bg-cyan-600/20 hover:bg-cyan-500/30 border border-cyan-400/50 text-cyan-200 font-mono font-bold text-[10px] uppercase tracking-wider cursor-pointer transition-colors"
              >
                Configure in Identity Tab &rarr;
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* Read-Only Identity Pillar Audit Cards (Single Source of Truth in Identity Tab) */}
              {(() => {
                const sumPoolSP = (pool) => Object.values(pool?.skills || {}).reduce((acc, v) => acc + (parseInt(v, 10) || 0), 0);
                const listNames = (arr) => (Array.isArray(arr) ? arr : []).map((x) => typeof x === 'object' && x !== null ? (x.name || x.title || x.id || '') : String(x)).filter(Boolean);
                const jumpToPillar = (pillarKey) => {
                  onClose();
                  window.dispatchEvent(new CustomEvent('navigate-folio-tab', { detail: { tab: 'identity', pillar: pillarKey } }));
                };

                const occName = characterData?.['char-occu'] || 'Not Selected';
                const secOccName = characterData?.['char-secondary-occu'] || characterData?.['char-background-occu'] || characterData?.['char-occu-secondary'];
                const occSelected = Boolean(characterData?.['char-occu'] && characterData?.['char-occu'] !== 'Not Selected');
                const occProfSkills = extractNameList(occuObj?.professional_skills || occuObj?.skills);
                const occMaxSP = parseInt(occuObj?.skill_points ?? (occProfSkills.length > 0 ? 20 : 0), 10) || 0;
                const occTraitsCount = Array.from(new Set([...extractNameList(occuObj?.traits || occuObj?.trait), ...COMMON_OCCUPATIONAL_TRAITS.map((t) => t.name)])).length;
                const occMaxTraits = parseInt(occuObj?.bonus_traits || occuObj?.bonus_features || (occTraitsCount > 0 ? 2 : 0), 10) || 0;
                const occFeatsList = extractNameList(occuObj?.features || occuObj?.recommended_features || occuObj?.bonus_features);
                const occMaxFeats = parseInt(occuObj?.bonus_features || (occFeatsList.length > 0 ? 1 : 0), 10) || 0;

                const origName = characterData?.['char-origin'] || 'Not Selected';
                const secOrigName = characterData?.['char-secondary-origin'] || characterData?.['char-origin-secondary'];
                const origSelected = Boolean(characterData?.['char-origin'] && characterData?.['char-origin'] !== 'Not Selected');
                const origSocSkills = Array.from(new Set([...extractNameList(originObj?.society_skills), ...extractNameList(secondaryOriginObj?.society_skills)]));
                const origMaxSP = parseInt(originObj?.skill_points ?? (origSocSkills.length > 0 ? 20 : 0), 10) || 0;
                const origTraitsCount = extractNameList(originObj?.traits || originObj?.trait).length;
                const origMaxTraits = parseInt(originObj?.bonus_traits || (origTraitsCount > 0 ? 2 : 0), 10) || 0;
                const origMaxFeats = parseInt(originObj?.bonus_features || 0, 10) || 0;

                const facName = characterData?.['char-faction'] || 'Not Selected';
                const facSelected = Boolean(characterData?.['char-faction'] && characterData?.['char-faction'] !== 'Not Selected');
                const facSkillsList = extractNameList(factionObj?.skill_package || factionObj?.skills);
                const facMaxSP = parseInt(factionObj?.skill_points || (facSkillsList.length > 0 ? 20 : 0), 10) || 0;
                const facMaxTraits = parseInt(factionObj?.bonus_traits || 0, 10) || 0;
                const facMaxFeats = parseInt(factionObj?.bonus_features || 0, 10) || 0;

                const specName = characterData?.['char-species'] || 'Not Selected';
                const specSelected = Boolean(characterData?.['char-species'] && characterData?.['char-species'] !== 'Not Selected');
                const specMaxSP = parseInt(speciesObj?.bonus_skills || speciesObj?.bonus_skill_points || 0, 10) || 0;
                const specMaxAttrs = parseInt(speciesObj?.bonus_attributes || speciesObj?.bonus_attribute_points || 0, 10) || 0;
                const specSpentAttrs = Object.values(characterData?.speciesAllocations?.attributes || {}).reduce((acc, v) => acc + (parseInt(v, 10) || 0), 0);
                const specInherentTraits = speciesObj ? getInherentSpeciesTraits(speciesObj).map((t) => formatSpeciesTrait(t).name) : [];

                const auditCards = [
                  {
                    key: 'occupation',
                    title: 'Occupation Career',
                    name: occName,
                    secondary: secOccName,
                    selected: occSelected,
                    border: 'border-sky-500/40',
                    text: 'text-sky-300',
                    bar: 'bg-sky-400',
                    badge: 'bg-sky-950 text-sky-300 border-sky-500/40',
                    pool: characterData?.occuAllocations || {},
                    maxSP: occMaxSP,
                    maxTraits: occMaxTraits,
                    maxFeats: occMaxFeats,
                    activeMods: identityPools.occupation?.activeModifiers || []
                  },
                  {
                    key: 'origin',
                    title: 'Origin Background',
                    name: origName,
                    secondary: secOrigName,
                    selected: origSelected,
                    border: 'border-emerald-500/40',
                    text: 'text-emerald-300',
                    bar: 'bg-emerald-400',
                    badge: 'bg-emerald-950 text-emerald-300 border-emerald-500/40',
                    pool: characterData?.originAllocations || {},
                    maxSP: origMaxSP,
                    maxTraits: origMaxTraits,
                    maxFeats: origMaxFeats,
                    activeMods: identityPools.origin?.activeModifiers || []
                  },
                  {
                    key: 'faction',
                    title: 'Faction Allegiance',
                    name: facName,
                    secondary: null,
                    selected: facSelected,
                    border: 'border-purple-500/40',
                    text: 'text-purple-300',
                    bar: 'bg-purple-400',
                    badge: 'bg-purple-950 text-purple-300 border-purple-500/40',
                    pool: characterData?.factionAllocations || {},
                    maxSP: facMaxSP,
                    maxTraits: facMaxTraits,
                    maxFeats: facMaxFeats,
                    activeMods: identityPools.faction?.activeModifiers || []
                  },
                  {
                    key: 'species',
                    title: 'Species Lineage',
                    name: specName,
                    secondary: null,
                    selected: specSelected,
                    border: 'border-cyan-500/40',
                    text: 'text-cyan-300',
                    bar: 'bg-cyan-400',
                    badge: 'bg-cyan-950 text-cyan-300 border-cyan-500/40',
                    pool: characterData?.speciesAllocations || {},
                    maxSP: specMaxSP,
                    maxTraits: parseInt(speciesObj?.bonus_traits || 0, 10) || 0,
                    maxFeats: parseInt(speciesObj?.bonus_features || 0, 10) || 0,
                    maxAttrs: specMaxAttrs,
                    spentAttrs: specSpentAttrs,
                    inherentTraits: specInherentTraits,
                    activeMods: identityPools.species?.activeModifiers || []
                  }
                ];

                return auditCards.map((card) => {
                  const spentSP = sumPoolSP(card.pool);
                  const spPct = card.maxSP > 0 ? Math.min(100, Math.round((spentSP / card.maxSP) * 100)) : 0;
                  const skillEntries = Object.entries(card.pool?.skills || {}).filter(([, v]) => (parseInt(v, 10) || 0) > 0);
                  const traitsList = listNames(card.pool?.traits);
                  const featsList = listNames(card.pool?.features);
                  const unspentSP = Math.max(0, card.maxSP - spentSP);

                  return (
                    <div key={card.key} className={`bg-slate-950/90 border ${card.border} rounded-xl p-4 space-y-3 flex flex-col justify-between`}>
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`text-xs font-bold uppercase tracking-wider ${card.text}`}>{card.title}</span>
                              <span className={`text-[10px] px-1.5 py-0.2 rounded border font-mono font-bold ${card.badge}`}>
                                {spentSP}/{card.maxSP} SP
                              </span>
                            </div>
                            <span className={`text-xs font-semibold block truncate mt-0.5 ${card.selected ? 'text-slate-200' : 'text-slate-500 italic'}`}>
                              {card.name}{card.secondary ? ` + ${card.secondary}` : ''}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => jumpToPillar(card.key)}
                            className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/60 text-cyan-300 text-[10px] font-mono font-bold uppercase tracking-wider shrink-0 cursor-pointer transition-colors"
                          >
                            Edit in Identity &rarr;
                          </button>
                        </div>

                        {card.selected ? (
                          <div className="space-y-2 text-[11px] font-mono">
                            {card.maxSP > 0 && (
                              <div className="space-y-1">
                                <div className="flex justify-between text-[10px] text-slate-400">
                                  <span>Skill Points</span>
                                  <span className={unspentSP > 0 ? 'text-amber-300 font-bold' : 'text-emerald-300 font-bold'}>
                                    {spentSP} / {card.maxSP} SP{unspentSP > 0 ? ` (${unspentSP} unspent)` : ' ✓'}
                                  </span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                                  <div className={`h-full transition-all ${card.bar}`} style={{ width: `${spPct}%` }} />
                                </div>
                              </div>
                            )}

                            <div className="flex flex-wrap gap-2 text-[10px] text-slate-400">
                              {card.maxAttrs > 0 && (
                                <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">
                                  Attrs: <strong className="text-slate-200">{card.spentAttrs}/{card.maxAttrs}</strong>
                                </span>
                              )}
                              {card.maxTraits > 0 && (
                                <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">
                                  Traits: <strong className="text-slate-200">{traitsList.length}/{card.maxTraits}</strong>
                                </span>
                              )}
                              {card.maxFeats > 0 && (
                                <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">
                                  Features: <strong className="text-slate-200">{featsList.length}/{card.maxFeats}</strong>
                                </span>
                              )}
                            </div>

                            {skillEntries.length > 0 && (
                              <div className="flex flex-wrap gap-1 pt-1">
                                {skillEntries.map(([sName, rank]) => (
                                  <span key={sName} className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-200">
                                    {sName} +{rank}
                                  </span>
                                ))}
                              </div>
                            )}

                            {traitsList.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {traitsList.map((t, i) => (
                                  <span key={i} className="px-1.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/50 text-[10px] text-emerald-200">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            )}

                            {featsList.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {featsList.map((f, i) => (
                                  <span key={i} className="px-1.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/50 text-[10px] text-cyan-200">
                                    {f}
                                  </span>
                                ))}
                              </div>
                            )}

                            {Array.isArray(card.inherentTraits) && card.inherentTraits.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {card.inherentTraits.map((t, i) => (
                                  <span key={i} className="px-1.5 py-0.5 rounded bg-cyan-950/40 border border-cyan-900/50 text-[10px] text-cyan-300/90">
                                    {t} (Inherent)
                                  </span>
                                ))}
                              </div>
                            )}

                            {card.activeMods.length > 0 && (
                              <div className="flex flex-wrap gap-1 pt-1 border-t border-slate-800/60">
                                {card.activeMods.map((m, i) => (
                                  <span key={i} className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] text-amber-200">
                                    {m.name || m.label}: {m.value > 0 ? `+${m.value}` : m.value}
                                  </span>
                                ))}
                              </div>
                            )}

                            {skillEntries.length === 0 && traitsList.length === 0 && featsList.length === 0 && card.activeMods.length === 0 && (
                              <div className="text-[11px] text-slate-500 italic">
                                No allocations recorded yet. Open Identity Tab to configure.
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="text-[11px] text-slate-500 italic py-2">
                            Not selected. Choose {/^[aeiou]/i.test(card.title) ? 'an' : 'a'} {card.title.toLowerCase()} in the Identity Tab.
                          </div>
                        )}
                      </div>
                    </div>
                  );
                });
              })()}
            </div>

            {/* 5. GENERAL POINT BUY (OPEN CP BUDGET) */}
            {(() => {
              const sumPoolSP = (pool) => Object.values(pool?.skills || {}).reduce((acc, v) => acc + (parseInt(v, 10) || 0), 0);
              const occSelected = Boolean(characterData?.['char-occu'] && characterData?.['char-occu'] !== 'Not Selected');
              const origSelected = Boolean(characterData?.['char-origin'] && characterData?.['char-origin'] !== 'Not Selected');
              const facSelected = Boolean(characterData?.['char-faction'] && characterData?.['char-faction'] !== 'Not Selected');
              const specSelected = Boolean(characterData?.['char-species'] && characterData?.['char-species'] !== 'Not Selected');
              const archSelected = Boolean(characterData?.['char-archetype'] && characterData?.['char-archetype'] !== 'Not Selected');

              const occMaxSP = occSelected ? parseInt(occuObj?.skill_points ?? (extractNameList(occuObj?.professional_skills || occuObj?.skills).length > 0 ? 20 : 0), 10) : 0;
              const origMaxSP = origSelected ? parseInt(originObj?.skill_points ?? (Array.from(new Set([...extractNameList(originObj?.society_skills), ...extractNameList(secondaryOriginObj?.society_skills)])).length > 0 ? 20 : 0), 10) : 0;
              const facMaxSP = facSelected ? parseInt(factionObj?.skill_points || (extractNameList(factionObj?.skill_package || factionObj?.skills).length > 0 ? 20 : 0), 10) : 0;
              const specMaxSP = specSelected ? parseInt(speciesObj?.bonus_skills || speciesObj?.bonus_skill_points || 0, 10) : 0;

              const occSpentSP = sumPoolSP(characterData?.occuAllocations);
              const origSpentSP = sumPoolSP(characterData?.originAllocations);
              const facSpentSP = sumPoolSP(characterData?.factionAllocations);
              const specSpentSP = sumPoolSP(characterData?.speciesAllocations);
              const archSpentSP = sumPoolSP(characterData?.archetypeAllocations);

              const pillarSPItems = [
                occSelected && occMaxSP > 0 ? `Occupation (${occSpentSP}/${occMaxSP} SP)` : null,
                origSelected && origMaxSP > 0 ? `Origin (${origSpentSP}/${origMaxSP} SP)` : null,
                facSelected && facMaxSP > 0 ? `Faction (${facSpentSP}/${facMaxSP} SP)` : null,
                specSelected && specMaxSP > 0 ? `Species (${specSpentSP}/${specMaxSP} SP)` : null,
                archSelected && archSpentSP > 0 ? `Archetype (${archSpentSP} SP)` : null
              ].filter(Boolean);

              const unspentPillarSP =
                Math.max(0, occMaxSP - occSpentSP) +
                Math.max(0, origMaxSP - origSpentSP) +
                Math.max(0, facMaxSP - facSpentSP) +
                Math.max(0, specMaxSP - specSpentSP);

              const generalSkillsSpent = sumPoolSP(characterData?.generalAllocations);
              const maxGeneralSP = Math.max(0, remainingCP + generalSkillsSpent);

              return (
                <div className="p-4 rounded-xl border border-cyan-500/40 bg-slate-950/90 space-y-3 shadow-[0_0_15px_rgba(34,211,238,0.06)]">
                  <div className="flex justify-between items-center border-b border-cyan-900/40 pb-2">
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-cyan-400" />
                      <h4 className="font-bold text-xs uppercase tracking-wider text-cyan-300">
                        General Point Buy (Open CP Budget)
                      </h4>
                    </div>
                    <span className="text-xs font-mono font-bold text-cyan-400">
                      {remainingCP} CP Remaining
                    </span>
                  </div>

                  {/* Explanation of listed Skill Points as Identity Pillars are allotted */}
                  <div className="rounded-lg bg-cyan-950/30 border border-cyan-800/50 p-2.5 text-[11px] text-slate-300 space-y-1 leading-relaxed">
                    <div>
                      <strong className="text-cyan-300 font-mono uppercase text-[10px]">About Listed Skill Points (SP):</strong>{' '}
                      The <strong>Additional Skill Ranks</strong> pool (<span className="text-cyan-200 font-mono">{generalSkillsSpent} / {maxGeneralSP} SP</span>) draws directly from your <strong>open Remaining CP/AP budget</strong> (1 CP = 1 Skill Rank) and is separate from the dedicated free SP pools granted by your allotted Identity Pillars above.
                    </div>
                    <div className="text-slate-400">
                      As Identity Pillars are allotted or adjusted above (changing pillar CP costs, discounts, or skill packages), your Remaining CP recalculates automatically—shifting how many open-budget Skill Points are available here ({remainingCP} SP left).
                      {generalSkillsSpent > 0 && (
                        <> Currently, <span className="text-cyan-200 font-mono">{generalSkillsSpent} SP</span> listed here are open-budget CP ranks purchased beyond your pillar pools.</>
                      )}
                    </div>
                    {pillarSPItems.length > 0 && (
                      <div className="text-[10px] font-mono text-cyan-200/90 pt-0.5">
                        Allotted Pillar SP Pools: {pillarSPItems.join(' • ')}
                      </div>
                    )}
                    {unspentPillarSP > 0 && (
                      <div className="text-[10px] font-mono text-amber-300/90">
                        Tip: You still have {unspentPillarSP} unspent free Identity Pillar SP above — allocate those before spending open CP here.
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <SkillPoolRankPulldown
                      title="Additional Skill Ranks (1 CP / Rank)"
                      categoryLabel="General Skill"
                      maxSP={maxGeneralSP}
                      allocatedSkills={characterData?.generalAllocations?.skills || {}}
                      recommendedSkills={[]}
                      allSkills={dbData?.skills?.length > 0 ? dbData.skills : ALL_CANONICAL_SKILLS}
                      onUpdateRank={(sName, newRank, delta) => allocatePoolSkillRank && allocatePoolSkillRank('generalAllocations', sName, newRank, delta, 999)}
                      onRemoveSkill={(sName) => allocatePoolSkillRank && allocatePoolSkillRank('generalAllocations', sName, 0, 0, 999)}
                      colorTheme="cyan"
                    />

                    <TraitMultiselectPulldown
                      title="Additional Traits (1 CP / Trait)"
                      categoryLabel="General Trait"
                      maxSelectable={99}
                      hideCapacityCounter={true}
                      selectedTraits={characterData?.generalAllocations?.traits || []}
                      recommendedTraits={[]}
                      allTraits={allTraitsMerged}
                      onToggleTrait={(tName, tObj) => togglePoolTrait && togglePoolTrait('generalAllocations', tName, tObj, 99)}
                      onRemoveTrait={(tName) => removePoolTrait && removePoolTrait('generalAllocations', tName)}
                      colorTheme="cyan"
                    />

                    <FeatureMultiselectPulldown
                      title="Additional Features & Perks (3 CP each)"
                      categoryLabel="General Feature"
                      maxSelectable={99}
                      hideCapacityCounter={true}
                      selectedFeatures={characterData?.generalAllocations?.features || []}
                      recommendedFeatures={[]}
                      allFeatures={dbData?.features?.length > 0 ? dbData.features : DEFAULT_FEATURES}
                      onToggleFeature={(fName, fObj) => togglePoolFeature && togglePoolFeature('generalAllocations', fName, fObj, 99)}
                      onRemoveFeature={(fName) => removePoolFeature && removePoolFeature('generalAllocations', fName)}
                      colorTheme="cyan"
                    />
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* TAB 3: ITEMIZED EXPENDITURES */}
        {activeTab === 'itemized' && (
          <div className="space-y-2 flex-1 flex flex-col min-h-0">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Detailed Expenditures List
            </h4>
            <div className="bg-slate-950/80 border border-slate-800 rounded flex-1 text-xs divide-y divide-slate-800/60">
              {itemizedList.length === 0 ? (
                <div className="p-6 text-center text-slate-500 italic">No point expenditures recorded.</div>
              ) : (
                itemizedList.map((item, idx) => {
                  const costVal = item.costVal !== undefined ? item.costVal : parseInt(item.cost, 10);
                  const costStr = String(item.cost || `${costVal} CP`);
                  const isPackageIncluded = costStr.includes('[') || (costVal === 0 && item.standaloneCost);

                  // Color and badge styling for cost
                  let costStyle = 'text-amber-400'; // Default positive cost
                  if (costVal < 0) {
                    costStyle = 'text-emerald-400'; // Refund
                  } else if (isPackageIncluded) {
                    costStyle = 'text-cyan-300 bg-cyan-950/60 border border-cyan-500/40 px-1.5 py-0.5 rounded shadow-sm'; // 0 [X] Package-included
                  } else if (costVal === 0) {
                    costStyle = 'text-slate-400/80'; // 0 CP baseline
                  }

                  return (
                    <div key={idx} className="grid grid-cols-12 p-2.5 items-center hover:bg-slate-900/60 transition-colors">
                      <span className="col-span-3 font-bold uppercase text-[10px] text-cyan-400 tracking-wider truncate">
                        {item.category}
                      </span>
                      <span className="col-span-4 font-medium text-slate-200 truncate pr-2">
                        {item.item}
                      </span>
                      <span className="col-span-3 text-slate-400 text-center font-mono text-[11px] truncate">
                        {item.val}
                      </span>
                      <span className="col-span-2 text-right">
                        <span className={`font-mono font-bold text-xs ${costStyle}`}>
                          {item.cost}
                        </span>
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-between items-center pt-3 border-t border-slate-800">
          <span className="text-[11px] font-mono text-slate-400">
            Rule: 1 AP = 1 CP • Increment Rule: Max +1 per award
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-1.5 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/60 text-cyan-300 rounded text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
          >
            Close Breakdown
          </button>
        </div>

      </div>
    </div>
  );
};

export default React.memo(EconomyModal);
