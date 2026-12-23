import React, { useState, useMemo } from 'react';
import {
  Bot,
  Plus,
  Trash2,
  Edit3,
  Radio,
  Heart,
  Crosshair,
  Cpu,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  X,
  Layers,
  Sparkles,
  GripVertical
} from 'lucide-react';
import { useFolioIdentity } from '../../../context/folio/FolioIdentityContext';
import { useFolioInventory } from '../../../context/folio/FolioInventoryContext';
import { useDBMCatalog } from '../../../context/DBMContext';
import { useConfirm } from '../../../context/ConfirmContext';
import { AudioService } from '../../../services/audioService';
import {
  CHASSIS_TYPES,
  FORM_PACKAGES,
  FUNCTION_PACKAGES,
  COMPANION_SUB_FEATURES,
  COMMAND_ECONOMY_MODES
} from '../../../data/companionModularMatrix';

const SIZE_ORDER = [
  'Miniscule',
  'Diminutive',
  'Tiny',
  'Small',
  'Medium',
  'Large',
  'Huge',
  'Gargantuan',
  'Colossal',
  'Super Colossal'
];

function getMaxSizeIndexForStage(stage = 1) {
  const s = Math.max(1, Number(stage) || 1);
  if (s <= 2) return SIZE_ORDER.indexOf('Large'); // Stage 1-2: <= Large (<= 2 Mounts)
  if (s === 3) return SIZE_ORDER.indexOf('Huge'); // Stage 3: Huge (5 Mounts)
  if (s === 4) return SIZE_ORDER.indexOf('Gargantuan'); // Stage 4: Gargantuan (10 Mounts)
  return Math.min(SIZE_ORDER.length - 1, SIZE_ORDER.indexOf('Colossal') + (s - 5)); // Stage 5+: Colossal (+1 step/Stage)
}

function getStageSizeGateLabel(stage = 1) {
  const idx = getMaxSizeIndexForStage(stage);
  const maxSize = SIZE_ORDER[idx] || 'Large';
  if (stage <= 2) return `${maxSize} (<= 2 Mounts)`;
  if (stage === 3) return `${maxSize} (5 Mounts)`;
  if (stage === 4) return `${maxSize} (10 Mounts / 1 Module)`;
  return `${maxSize} (+1 step/Stage)`;
}

function detectOperatorBondSubFeatures(characterData = {}) {
  const rawFeatures = Array.isArray(characterData?.features) ? characterData.features : [];
  const detected = new Set();
  rawFeatures.forEach((f) => {
    const label = (typeof f === 'object' ? (f?.name || f?.title || f?.id || '') : String(f)).toLowerCase();
    COMPANION_SUB_FEATURES.forEach((sf) => {
      if (label.includes(sf.name.toLowerCase()) || label.includes(sf.id.replace('_', ' '))) {
        detected.add(sf.id);
      }
    });
  });
  return Array.from(detected);
}

export const CompanionsTab = () => {
  const { characterData = {} } = useFolioIdentity();
  const {
    companions = [],
    handleAddCompanion,
    handleUpdateCompanion,
    handleDeleteCompanion,
    handleToggleDeployCompanion,
    handleAddItem
  } = useFolioInventory();
  const { dbData = {} } = useDBMCatalog() || {};
  const confirm = useConfirm();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCompanion, setEditingCompanion] = useState(null);

  // Companion Feature Unlocking Logic
  const rawFeatures = Array.isArray(characterData?.features)
    ? characterData.features
    : (typeof characterData?.features === 'string' && characterData.features.trim() ? [characterData.features] : []);

  const companionFeatureEntries = rawFeatures.filter(f => {
    const name = (typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f)).toLowerCase();
    return name === 'companion' || name.startsWith('companion ') || name.startsWith('companion:');
  });

  const companionFeatureUnlocked = companionFeatureEntries.length > 0;
  const companionFeatureCount = companionFeatureEntries.reduce((acc, f) => {
    const r = typeof f === 'object' ? (Number(f.rank) || 1) : 1;
    return acc + r;
  }, 0);

  const maxCompanionSlots = Math.max(1, companionFeatureCount);

  // Modular Builder State (LAW-59 / RIP-101)
  const [name, setName] = useState('');
  const [rank, setRank] = useState(1); // Companion Feature Stage (1..5+)
  const [sourceMode, setSourceMode] = useState('preset'); // 'preset' | 'bestiary'
  const [selectedFormId, setSelectedFormId] = useState('predator');
  const [selectedFunctionId, setSelectedFunctionId] = useState('guardian');
  const [selectedBondSubFeatures, setSelectedBondSubFeatures] = useState([]);
  const [bestiaryRefId, setBestiaryRefId] = useState('');
  const [customChassisType, setCustomChassisType] = useState('biological');
  const [customSize, setCustomSize] = useState('Medium');
  const [customBaseCp, setCustomBaseCp] = useState(16);
  const [customHp, setCustomHp] = useState(30);
  const [customVit, setCustomVit] = useState(30);
  const [customStruct, setCustomStruct] = useState(60);
  const [customArmorDr, setCustomArmorDr] = useState(0);
  const [customSpeed, setCustomSpeed] = useState(30);
  const [unionAspects, setUnionAspects] = useState('');
  const [commandMode, setCommandMode] = useState('direct');
  const [commandTether, setCommandTether] = useState('Voice / Visual (50ft)');
  const [notes, setNotes] = useState('');
  const [customSocketText, setCustomSocketText] = useState('');

  // Bestiary / Species entries available for LAW-59 Bestiary-Pull
  const bestiaryPool = useMemo(() => {
    const pool = [];
    const pushList = (arr, sourceLabel) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((item, idx) => {
        if (!item || typeof item !== 'object') return;
        const itemName = item.name || item.title || item.id;
        if (!itemName) return;
        const rawCp = item.cp_cost ?? item.cpCost ?? item.cp ?? item.costs?.cp ?? item.bp ?? 16;
        const cpVal = Math.max(0, parseInt(rawCp, 10) || 16);
        pool.push({
          key: `${sourceLabel}:${item.id || idx}`,
          sourceLabel,
          name: itemName,
          cp: cpVal,
          size: typeof item.size === 'string' && item.size ? item.size : 'Medium',
          chassis: /synth|construct|drone|mekan|bot/i.test(`${item.type || ''} ${item.category || ''} ${itemName}`)
            ? 'synthetic'
            : /spirit|elemental|planar|ghost|void/i.test(`${item.type || ''} ${item.category || ''} ${itemName}`)
            ? 'metaphysical'
            : 'biological',
          armorDr: parseInt(item.armor_dr ?? item.dr ?? 0, 10) || 0,
          speed: parseInt(item.speed ?? 30, 10) || 30
        });
      });
    };
    pushList(dbData?.bestiary, 'Bestiary');
    pushList(dbData?.species, 'Species');
    return pool;
  }, [dbData]);

  const activeForm = FORM_PACKAGES.find(f => f.id === selectedFormId) || FORM_PACKAGES[0];
  const activeFunction = FUNCTION_PACKAGES.find(f => f.id === selectedFunctionId) || FUNCTION_PACKAGES[0];
  const effectiveChassisKey = sourceMode === 'bestiary' ? customChassisType : activeForm.category;
  const activeChassis = CHASSIS_TYPES[effectiveChassisKey] || CHASSIS_TYPES.biological;

  // LAW-59 / RIP-101 Companion Capacity = 40 CP * Stage + Bond Sub-Feature Capacity Bonus
  const normalizedStage = Math.max(1, Number(rank) || 1);
  const bondCapacityBonus = selectedBondSubFeatures.reduce((sum, sfId) => {
    const def = COMPANION_SUB_FEATURES.find(s => s.id === sfId);
    return sum + (def?.capacityBonus || 0);
  }, 0);
  const cpBudget = (40 * normalizedStage) + bondCapacityBonus;
  const baseBuildCp = sourceMode === 'bestiary'
    ? Math.max(0, Number(customBaseCp) || 0)
    : (activeForm.cpCost || activeForm.bpCost || 16);
  const unionSurplusCp = Math.max(0, cpBudget - baseBuildCp);
  const presetFunctionCp = sourceMode === 'preset' ? (activeFunction.cpCost || activeFunction.bpCost || 25) : 0;
  const cpSpent = baseBuildCp + presetFunctionCp;
  const isOverBudget = baseBuildCp > cpBudget;
  const isPresetTrimNeeded = sourceMode === 'preset' && cpSpent > cpBudget;
  const bpBudget = cpBudget;
  const bpSpent = cpSpent;

  // LAW-59 Staged Companion Size Gate
  const effectiveSize = sourceMode === 'bestiary' ? customSize : (activeForm.size || 'Medium');
  const selectedSizeIdx = SIZE_ORDER.findIndex(s => s.toLowerCase() === String(effectiveSize).toLowerCase());
  const maxAllowedSizeIdx = getMaxSizeIndexForStage(normalizedStage);
  const exceedsSizeGate = selectedSizeIdx >= 0 && selectedSizeIdx > maxAllowedSizeIdx;
  const sizeGateLabel = getStageSizeGateLabel(normalizedStage);

  const toggleBondSubFeature = (sfId) => {
    setSelectedBondSubFeatures(prev => (
      prev.includes(sfId) ? prev.filter(id => id !== sfId) : [...prev, sfId]
    ));
  };

  const handleSelectBestiaryEntry = (key) => {
    setBestiaryRefId(key);
    const match = bestiaryPool.find(b => b.key === key);
    if (!match) return;
    if (!name.trim()) setName(match.name);
    setCustomBaseCp(match.cp);
    setCustomSize(match.size);
    setCustomChassisType(match.chassis);
    setCustomArmorDr(match.armorDr);
    setCustomSpeed(match.speed);
  };

  const openNewModal = () => {
    AudioService.playTerminalBeep(1100, 0.02);
    setEditingCompanion(null);
    setName('');
    setRank(1);
    setSourceMode('preset');
    setSelectedFormId('predator');
    setSelectedFunctionId('guardian');
    setSelectedBondSubFeatures(detectOperatorBondSubFeatures(characterData));
    setBestiaryRefId('');
    setCustomChassisType('biological');
    setCustomSize('Medium');
    setCustomBaseCp(16);
    setCustomHp(30);
    setCustomVit(30);
    setCustomStruct(60);
    setCustomArmorDr(0);
    setCustomSpeed(30);
    setUnionAspects('');
    setCommandMode('direct');
    setCommandTether('Voice / Visual (50ft)');
    setCustomSocketText('');
    setNotes('');
    setIsModalOpen(true);
  };

  const openEditModal = (comp) => {
    AudioService.playTerminalBeep(1100, 0.02);
    setEditingCompanion(comp);
    setName(comp.name || '');
    setRank(comp.rank || 1);
    setSourceMode(comp.sourceMode || 'preset');
    setSelectedFormId(comp.formPackageId || 'predator');
    setSelectedFunctionId(comp.functionPackageId || 'guardian');
    setSelectedBondSubFeatures(Array.isArray(comp.bondSubFeatures) ? comp.bondSubFeatures : []);
    setBestiaryRefId(comp.bestiaryRefId || '');
    setCustomChassisType(comp.chassisType || 'biological');
    setCustomSize(comp.size || 'Medium');
    setCustomBaseCp(comp.baseBuildCp ?? 16);
    setCustomHp(comp.vitals?.max_hp ?? 30);
    setCustomVit(comp.vitals?.max_vitality ?? 30);
    setCustomStruct(comp.vitals?.max_structure ?? 60);
    setCustomArmorDr(comp.armor?.dr ?? 0);
    setCustomSpeed(comp.speed ?? 30);
    setUnionAspects(comp.unionAspects || '');
    setCommandMode(comp.commandMode || 'direct');
    setCommandTether(comp.commandTether || 'Voice / Visual (50ft)');
    setCustomSocketText(Array.isArray(comp.sockets) ? comp.sockets.map(s => s.name || s).join(', ') : '');
    setNotes(comp.notes || '');
    setIsModalOpen(true);
  };

  const handleSaveModal = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const isSynth = effectiveChassisKey === 'synthetic';
    const isMeta = effectiveChassisKey === 'metaphysical';

    const healthVal = sourceMode === 'bestiary' ? (Number(customHp) || 30) : (activeForm.baseHealth || 30);
    const vitVal = sourceMode === 'bestiary' ? (Number(customVit) || 30) : (activeForm.baseVitality || 30);
    const structVal = isSynth
      ? (sourceMode === 'bestiary' ? (Number(customStruct) || 60) : (activeForm.baseStructure || (healthVal + vitVal)))
      : 0;
    const essenceVal = isMeta ? (sourceMode === 'bestiary' ? (Number(customHp) || 30) : (activeForm.baseHealth || 30)) : 0;

    const combinedAttributes = sourceMode === 'bestiary'
      ? { strength: 0, agility: 0, stamina: 0, intellect: 0, wisdom: 0, charisma: 0 }
      : {
          strength: (activeForm.attributes?.strength || 0) + (activeFunction.attributesBonus?.strength || 0),
          agility: (activeForm.attributes?.agility || 0) + (activeFunction.attributesBonus?.agility || 0),
          stamina: (activeForm.attributes?.stamina || 0) + (activeFunction.attributesBonus?.stamina || 0),
          intellect: (activeForm.attributes?.intellect || 0) + (activeFunction.attributesBonus?.intellect || 0),
          wisdom: (activeForm.attributes?.wisdom || 0) + (activeFunction.attributesBonus?.wisdom || 0),
          charisma: (activeForm.attributes?.charisma || 0) + (activeFunction.attributesBonus?.charisma || 0)
        };

    const combinedProtocols = sourceMode === 'bestiary'
      ? ['Bestiary-Pull Companion']
      : [
          ...(activeForm.protocols || []),
          `Directive: ${activeFunction.name}`
        ];

    const parsedSockets = customSocketText
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)
      .map((sName, idx) => ({ id: `sock_${idx}`, name: sName, tier: 'socket' }));

    const armorDr = sourceMode === 'bestiary' ? (Number(customArmorDr) || 0) : (activeForm.armorDr || 0);

    const compPayload = {
      name: name.trim(),
      sourceMode,
      bestiaryRefId: sourceMode === 'bestiary' ? bestiaryRefId : '',
      chassisType: effectiveChassisKey,
      formPackageId: sourceMode === 'preset' ? activeForm.id : 'bestiary_custom',
      functionPackageId: sourceMode === 'preset' ? activeFunction.id : 'union_custom',
      rank: normalizedStage,
      cpBudget,
      cpSpent,
      bpBudget,
      bpSpent,
      baseBuildCp,
      unionSurplusCp,
      unionAspects: unionAspects.trim(),
      bondSubFeatures: selectedBondSubFeatures,
      size: effectiveSize,
      role: sourceMode === 'bestiary' ? 'Bestiary Bonded' : activeFunction.name.replace(/ \(.*\)/, ''),
      commandMode,
      commandTether,
      vitals: {
        current_hp: isSynth ? structVal : isMeta ? essenceVal : healthVal,
        max_hp: isSynth ? structVal : isMeta ? essenceVal : healthVal,
        vitality: isSynth ? 0 : vitVal,
        max_vitality: isSynth ? 0 : vitVal,
        structure: structVal,
        max_structure: structVal,
        essence: essenceVal,
        max_essence: essenceVal
      },
      attributes: combinedAttributes,
      armor: { dr: armorDr, kinetic: armorDr, energy: armorDr },
      speed: sourceMode === 'bestiary' ? (Number(customSpeed) || 30) : (activeForm.speed || 30),
      attacks: sourceMode === 'bestiary' ? [] : (activeForm.attacks || []),
      skills: sourceMode === 'bestiary' ? [] : [...(activeForm.skills || []), ...(activeFunction.skills || [])],
      features: sourceMode === 'bestiary' ? [] : [...(activeForm.features || []), ...(activeFunction.features || [])],
      disadvantages: sourceMode === 'bestiary' ? [] : (activeForm.disadvantages || []),
      protocols: combinedProtocols,
      sockets: parsedSockets,
      notes: notes.trim()
    };

    if (editingCompanion) {
      handleUpdateCompanion(editingCompanion.id, compPayload);
    } else {
      handleAddCompanion(compPayload);
    }

    AudioService.playTerminalBeep(1200, 0.03);
    setIsModalOpen(false);
  };

  const handleDelete = async (comp) => {
    const ok = await confirm({
      title: 'Decommission Companion',
      message: `Decommission companion unit "${comp.name}"? (No CP penalty; narrative retraining required)`,
      danger: true,
      confirmLabel: 'Decommission'
    });
    if (ok) {
      AudioService.playTerminalBeep(900, 0.03);
      handleDeleteCompanion(comp.id);
    }
  };

  return (
    <div className="tab-panel active p-4 space-y-4 pb-20 w-full font-mono text-xs">
      {/* Feature Unlock Banner / Status */}
      {!companionFeatureUnlocked ? (
        <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-amber-200 shadow-md">
          <div className="flex items-center gap-2.5">
            <AlertCircle size={20} className="text-amber-400 shrink-0" />
            <div>
              <span className="font-bold uppercase tracking-wider text-xs block text-amber-300">
                COMPANION FEATURE REQUIRED
              </span>
              <p className="text-[11px] text-amber-200/90 font-sans mt-0.5">
                Access to companions requires purchasing the <strong>Companion</strong> feature (3 CP, or 2 CP if Recommended). Under <strong>LAW-59</strong>, Capacity = <strong>40 CP &times; Stage</strong> (+ Bond Sub-Features: Familiar +20, Mind Link +10, Shared Senses +10).
              </p>
            </div>
          </div>
          {handleAddItem && (
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1200, 0.03);
                handleAddItem('features', {
                  id: `special-companion-${Date.now()}`,
                  name: 'Companion',
                  type: 'special',
                  category: 'Special',
                  cp: 3,
                  rank: 1,
                  prerequisites: 'Charisma 1',
                  description: 'Unlocks LAW-59 Modular Companion Matrix (40 CP x Stage capacity).'
                });
              }}
              className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold uppercase tracking-wider text-[11px] shrink-0 cursor-pointer shadow transition-colors"
            >
              + Unlock Companion Feature (3 CP)
            </button>
          )}
        </div>
      ) : (
        <div className="p-2.5 rounded-xl bg-purple-950/30 border border-purple-500/40 flex items-center justify-between text-xs text-purple-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-purple-400 shrink-0" />
            <span>
              <strong>Companion Feature Active:</strong> Stage {companionFeatureCount} ({40 * companionFeatureCount} CP base capacity &bull; {companions.length} / {maxCompanionSlots} slot{maxCompanionSlots > 1 ? 's' : ''}).
            </span>
          </div>
          {handleAddItem && (
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1200, 0.03);
                handleAddItem('features', {
                  id: `special-companion-${Date.now()}`,
                  name: `Companion (Stage ${companionFeatureCount + 1})`,
                  type: 'special',
                  category: 'Special',
                  cp: 3,
                  rank: 1,
                  prerequisites: 'Charisma 1',
                  description: 'Additional Companion Stage (+40 CP capacity / cohort slot under LAW-59).'
                });
              }}
              className="px-2.5 py-1 rounded bg-purple-900/80 hover:bg-purple-800 border border-purple-500/60 text-purple-200 font-bold uppercase text-[10px] cursor-pointer"
            >
              + Upgrade Stage (3 CP)
            </button>
          )}
        </div>
      )}

      {/* Tab Header Banner */}
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-purple-500/15 border border-purple-500/40 text-purple-300">
            <Bot size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm sm:text-base font-bold text-slate-100 uppercase tracking-wider">
                MODULAR COMPANION MATRIX
              </h2>
              <span className="text-[10px] px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/40 font-bold">
                LAW-59 / RIP-101 UNIFIED SPECIES ENGINE
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans mt-0.5">
              Capacity = <strong>40 CP &times; Stage</strong> + Bond Sub-Features. Bond any Bestiary/Species creature with Base Build CP &le; Capacity, then spend Union Surplus CP on Union Aspects. External gear uses Operator EUFT Credits / WS.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openNewModal}
          className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg shadow-purple-900/30 transition-all cursor-pointer shrink-0"
        >
          <Plus size={14} />
          <span>ASSEMBLE COMPANION</span>
        </button>
      </div>

      {/* Companions Registry Grid */}
      {companions.length === 0 ? (
        <div className="p-12 rounded-xl bg-slate-950/60 border border-dashed border-slate-800 flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 text-2xl">
            🛸
          </div>
          <div className="space-y-1 max-w-md">
            <h4 className="text-sm font-bold text-slate-200 uppercase">NO ACTIVE COMPANIONS</h4>
            <p className="text-[11px] text-slate-400 font-sans">
              Bond a Bestiary xenofauna, drone chassis, or metaphysical familiar under the LAW-59 40 CP &times; Stage unified species engine.
            </p>
          </div>
          <button
            type="button"
            onClick={openNewModal}
            className="px-4 py-2 rounded-lg bg-purple-950 hover:bg-purple-900 border border-purple-500/50 text-purple-200 font-bold uppercase text-xs transition-all cursor-pointer shadow-md"
          >
            + Assemble First Companion
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {companions.map((comp) => {
            const formObj = FORM_PACKAGES.find(f => f.id === comp.formPackageId);
            const funcObj = FUNCTION_PACKAGES.find(f => f.id === comp.functionPackageId);
            const chassisInfo = CHASSIS_TYPES[comp.chassisType || 'biological'] || CHASSIS_TYPES.biological;

            const isSynth = comp.chassisType === 'synthetic';
            const isMeta = comp.chassisType === 'metaphysical';

            const curHp = comp.vitals?.current_hp ?? 30;
            const maxHp = comp.vitals?.max_hp ?? 30;
            const curVit = comp.vitals?.vitality ?? 30;
            const maxVit = comp.vitals?.max_vitality ?? 30;
            const curStruct = comp.vitals?.structure ?? ((comp.vitals?.current_hp || 30) + (comp.vitals?.vitality || 30));
            const maxStruct = comp.vitals?.max_structure ?? ((comp.vitals?.max_hp || 30) + (comp.vitals?.max_vitality || 30));

            const isDeployed = !!comp.is_deployed;
            const compStage = Math.max(1, Number(comp.rank) || 1);
            const compMaxSizeIdx = getMaxSizeIndexForStage(compStage);
            const compSizeIdx = SIZE_ORDER.findIndex(s => s.toLowerCase() === String(comp.size || 'Medium').toLowerCase());
            const compExceedsGate = compSizeIdx >= 0 && compSizeIdx > compMaxSizeIdx;

            const handleCompanionDragStart = (e) => {
              const resolvedMaxHp = isSynth ? 0 : (Number(maxHp ?? comp.health ?? comp.hp ?? 20) || 20);
              const resolvedCurHp = isSynth ? 0 : (Number(curHp ?? comp.current_health ?? resolvedMaxHp) || 0);
              const resolvedMaxVit = isSynth ? 0 : (Number(maxVit ?? comp.vitality ?? 20) || 20);
              const resolvedCurVit = isSynth ? 0 : (Number(curVit ?? comp.current_vitality ?? resolvedMaxVit) || 0);
              const resolvedMaxStruct = Number(maxStruct ?? comp.structure ?? 0) || 0;
              const resolvedCurStruct = Number(curStruct ?? comp.current_structure ?? resolvedMaxStruct) || 0;
              const resolvedDefense = Number(comp.defense ?? comp.stats?.defense ?? 12) || 12;
              const resolvedArmorDR = Number(comp.armor ?? comp.dr ?? comp.stats?.armor ?? 0) || 0;
              const resolvedToughness = Number(comp.toughness ?? comp.stats?.toughness ?? 0) || 0;
              const resolvedSize = comp.size || 'Medium';

              const tokenPayload = {
                type: 'folio_hero_token',
                isCompanion: true,
                isSynthetic: isSynth,
                is_synthetic: isSynth,
                species: comp.species || (isSynth ? 'Synthetic' : 'Biological'),
                id: `comp_${comp.id || 'item'}_${Date.now()}`,
                heroId: `comp_${comp.id || 'item'}`,
                ownerPersonaId: characterData?.['character-doc-id'] || characterData?.id || null,
                name: comp.name || 'Companion',
                health: resolvedMaxHp,
                hp: resolvedMaxHp,
                base_health: resolvedMaxHp,
                current_health: resolvedCurHp,
                maxHealth: resolvedMaxHp,
                currentHealth: resolvedCurHp,
                vitality: resolvedMaxVit,
                base_vitality: resolvedMaxVit,
                current_vitality: resolvedCurVit,
                maxVitality: resolvedMaxVit,
                currentVitality: resolvedCurVit,
                structure: resolvedMaxStruct,
                base_structure: resolvedMaxStruct,
                current_structure: resolvedCurStruct,
                maxStructure: resolvedMaxStruct,
                currentStructure: resolvedCurStruct,
                dr: resolvedArmorDR,
                armor_dr: resolvedArmorDR,
                armorDR: resolvedArmorDR,
                toughness: resolvedToughness,
                stamina_dr: resolvedToughness,
                defense: resolvedDefense,
                defense_dc: resolvedDefense,
                defenseDC: resolvedDefense,
                size_category: resolvedSize,
                'char-size': resolvedSize,
                avatar: comp.avatar || comp.imageUrl || null,
                tokenUrl: comp.tokenUrl || comp.avatar || null,
                companionData: comp
              };
              e.dataTransfer.setData('application/json', JSON.stringify(tokenPayload));
              e.dataTransfer.effectAllowed = 'copy';
            };

            return (
              <div
                key={comp.id}
                draggable
                onDragStart={handleCompanionDragStart}
                className={`p-4 rounded-xl bg-slate-950/90 border transition-all duration-200 flex flex-col justify-between gap-3 ${
                  isDeployed
                    ? 'border-purple-500/80 shadow-[0_0_20px_rgba(168,85,247,0.18)] ring-1 ring-purple-500/50'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Header */}
                <div className="space-y-1.5 pb-2 border-b border-slate-800/80">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="text-slate-500 hover:text-purple-300 cursor-grab active:cursor-grabbing shrink-0"
                        title="Drag onto Stage VTT canvas or toggle Deploy to Stage"
                        aria-label={`Drag ${comp.name || 'Companion'} to Stage VTT`}
                      >
                        <GripVertical size={15} />
                      </span>
                      <span className="text-2xl p-1.5 rounded-lg bg-slate-900 border border-slate-800">
                        {chassisInfo.icon}
                      </span>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-bold text-slate-100 text-sm">{comp.name}</h3>
                          <span className="text-[9px] px-1.5 py-0.2 rounded font-bold uppercase bg-purple-500/20 text-purple-300 border border-purple-500/40">
                            {comp.sourceMode === 'bestiary' ? 'Bestiary-Pull' : (formObj?.name || 'Custom Form')}
                          </span>
                          <span className="text-[9px] px-1.5 py-0.2 rounded font-bold uppercase bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                            {comp.role || (funcObj?.name || '').replace(/ \(.*\)/, '')}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-slate-400 font-sans mt-0.5 flex-wrap">
                          <span>Stage {compStage} ({comp.cpBudget || comp.bpBudget || 40 * compStage} CP Cap)</span>
                          <span>&bull;</span>
                          <span className={`capitalize ${compExceedsGate ? 'text-amber-300 font-bold' : ''}`}>
                            {comp.size || 'Medium'}{compExceedsGate ? ' ⚠' : ''}
                          </span>
                          <span>&bull;</span>
                          <span className="text-amber-400 font-mono text-[9px] uppercase">{comp.commandMode || 'Direct'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditModal(comp)}
                        className="p-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                        title="Edit Companion Specs"
                      >
                        <Edit3 size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(comp)}
                        className="p-1 rounded bg-slate-900 hover:bg-red-950 border border-slate-700 hover:border-red-500/50 text-slate-400 hover:text-red-300 transition-colors cursor-pointer"
                        title="Decommission Companion"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Vitals Telemetry */}
                <div className="space-y-1.5">
                  {isSynth ? (
                    <div>
                      <div className="flex items-center justify-between text-[10px] mb-1">
                        <span className="text-slate-400 flex items-center gap-1">
                          <Cpu size={11} className="text-purple-400" />
                          STRUCTURE POINTS (SP)
                        </span>
                        <span className="font-bold text-purple-300">{curStruct}/{maxStruct} SP</span>
                      </div>
                      <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                        <div
                          className="h-full bg-purple-500 transition-all duration-300"
                          style={{ width: `${Math.min(100, (curStruct / (maxStruct || 1)) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ) : isMeta ? (
                    <div>
                      <div className="flex items-center justify-between text-[10px] mb-1">
                        <span className="text-slate-400 flex items-center gap-1">
                          <Sparkles size={11} className="text-cyan-400" />
                          ESSENCE INTEGRITY
                        </span>
                        <span className="font-bold text-cyan-300">{curHp}/{maxHp} ESSENCE</span>
                      </div>
                      <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                        <div
                          className="h-full bg-cyan-400 transition-all duration-300"
                          style={{ width: `${Math.min(100, (curHp / (maxHp || 1)) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-slate-400 flex items-center gap-1">
                          <Heart size={11} className="text-emerald-400" />
                          HEALTH &amp; VITALITY
                        </span>
                        <span className="font-bold text-emerald-300">
                          {curHp}/{maxHp} HP &bull; {curVit}/{maxVit} VIT
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                          <div className="h-full bg-emerald-400" style={{ width: `${Math.min(100, (curHp / (maxHp || 1)) * 100)}%` }} />
                        </div>
                        <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                          <div className="h-full bg-amber-400" style={{ width: `${Math.min(100, (curVit / (maxVit || 1)) * 100)}%` }} />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Attributes & Defense Strip */}
                  <div className="grid grid-cols-4 gap-1.5 pt-1 text-center">
                    <div className="p-1.5 rounded-lg bg-slate-900/70 border border-slate-800">
                      <span className="text-[9px] text-slate-500 block">STR / AGI</span>
                      <span className="font-bold text-slate-200">
                        {comp.attributes?.strength >= 0 ? `+${comp.attributes?.strength}` : comp.attributes?.strength} / {comp.attributes?.agility >= 0 ? `+${comp.attributes?.agility}` : comp.attributes?.agility}
                      </span>
                    </div>
                    <div className="p-1.5 rounded-lg bg-slate-900/70 border border-slate-800">
                      <span className="text-[9px] text-slate-500 block">STA / INT</span>
                      <span className="font-bold text-slate-200">
                        {comp.attributes?.stamina >= 0 ? `+${comp.attributes?.stamina}` : comp.attributes?.stamina} / {comp.attributes?.intellect >= 0 ? `+${comp.attributes?.intellect}` : comp.attributes?.intellect}
                      </span>
                    </div>
                    <div className="p-1.5 rounded-lg bg-slate-900/70 border border-slate-800">
                      <span className="text-[9px] text-slate-500 block">ARMOR DR</span>
                      <span className="font-bold text-cyan-300">{comp.armor?.dr ?? 0}</span>
                    </div>
                    <div className="p-1.5 rounded-lg bg-slate-900/70 border border-slate-800">
                      <span className="text-[9px] text-slate-500 block">SPEED</span>
                      <span className="font-bold text-amber-300">{comp.speed ?? 30} ft</span>
                    </div>
                  </div>
                </div>

                {/* Bond Sub-Features & Union Surplus */}
                {(Array.isArray(comp.bondSubFeatures) && comp.bondSubFeatures.length > 0 || comp.unionAspects) && (
                  <div className="space-y-1 text-[10px] p-2 rounded-lg bg-slate-900/50 border border-slate-800/80">
                    {Array.isArray(comp.bondSubFeatures) && comp.bondSubFeatures.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {comp.bondSubFeatures.map(sfId => {
                          const def = COMPANION_SUB_FEATURES.find(s => s.id === sfId);
                          return (
                            <span key={sfId} className="px-1.5 py-0.5 rounded bg-indigo-950/80 border border-indigo-500/40 text-indigo-300 text-[9px]">
                              {def ? `${def.name} (+${def.capacityBonus} CP)` : sfId}
                            </span>
                          );
                        })}
                      </div>
                    )}
                    {comp.unionAspects && (
                      <p className="text-[10px] text-slate-300 font-sans">
                        <strong className="text-purple-300">Union Aspects ({comp.unionSurplusCp ?? 0} CP):</strong> {comp.unionAspects}
                      </p>
                    )}
                  </div>
                )}

                {/* Tactical Attacks & Skills */}
                <div className="space-y-1 text-[10px]">
                  {comp.attacks && comp.attacks.length > 0 && (
                    <div className="p-1.5 rounded-lg bg-slate-900/50 border border-slate-800/80">
                      <span className="text-[9px] text-slate-500 font-bold uppercase block mb-0.5">ATTACKS &amp; WEAPONS</span>
                      {comp.attacks.map((atk, idx) => (
                        <div key={idx} className="flex items-center justify-between text-slate-300">
                          <span className="flex items-center gap-1">
                            <Crosshair size={10} className="text-purple-400 shrink-0" />
                            <strong>{atk.name}</strong>
                          </span>
                          <span className="font-bold text-amber-300">{atk.damage} ({atk.range})</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {comp.skills && comp.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-0.5">
                      {comp.skills.map((sk, idx) => (
                        <span key={idx} className="px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[9px]">
                          {sk.name}: R{sk.rank}
                        </span>
                      ))}
                    </div>
                  )}

                  {comp.sockets && comp.sockets.length > 0 && (
                    <div className="flex items-center gap-1 text-[9.5px] text-slate-400 pt-0.5">
                      <Layers size={11} className="text-cyan-400" />
                      <span>Sockets: {comp.sockets.map(s => s.name).join(', ')}</span>
                    </div>
                  )}
                </div>

                {/* VTT Deploy Toggle */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${isDeployed ? 'bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]' : 'bg-slate-600'}`} />
                    <span>{isDeployed ? 'DEPLOYED ON STAGE' : 'STOWED / IN HANGAR'}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      AudioService.playTerminalBeep(isDeployed ? 950 : 1250, 0.03);
                      handleToggleDeployCompanion(comp.id);
                    }}
                    className={`px-3 py-1 rounded-lg font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                      isDeployed
                        ? 'bg-amber-950/80 hover:bg-amber-900 border border-amber-500/50 text-amber-300'
                        : 'bg-purple-950/80 hover:bg-purple-900 border border-purple-500/50 text-purple-200'
                    }`}
                  >
                    <Radio size={11} className={isDeployed ? 'text-amber-400' : 'text-purple-400'} />
                    <span>{isDeployed ? 'RECALL TO HANGAR' : 'DEPLOY TO STAGE'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modular Builder Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 overflow-y-auto">
          <form
            onSubmit={handleSaveModal}
            className="w-full max-w-3xl bg-[#0b0f19] border border-purple-500/50 rounded-2xl p-5 space-y-4 shadow-2xl animate-in fade-in zoom-in-95 duration-150 my-auto max-h-[92vh] overflow-y-auto"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Bot size={20} className="text-purple-400" />
                <div>
                  <h3 className="font-bold text-slate-100 uppercase tracking-wider text-sm">
                    {editingCompanion ? 'RECONFIGURE COMPANION MATRIX' : 'MODULAR COMPANION ASSEMBLY'}
                  </h3>
                  <span className="text-[10px] text-purple-300 font-sans">
                    LAW-59 / RIP-101: 40 CP &times; Stage + Bond Sub-Features &bull; Base Build CP + Union Surplus CP
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Step 1: Designation & Companion Stage (FIRST <select> — preserves comboboxes[0] contract) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">UNIT DESIGNATION / NAME</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Fenris Attack Hound, Sky-Eye Drone"
                  className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 focus:border-purple-400 rounded-lg text-slate-100 text-xs outline-none font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">COMPANION STAGE</label>
                <select
                  aria-label="Companion Stage"
                  value={rank}
                  onChange={(e) => setRank(Number(e.target.value) || 1)}
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 focus:border-purple-400 rounded-lg text-slate-200 text-xs outline-none font-mono"
                >
                  <option value={1}>Stage 1 (40 CP • &le; Large)</option>
                  <option value={2}>Stage 2 (80 CP • &le; Large)</option>
                  <option value={3}>Stage 3 (120 CP • &le; Huge)</option>
                  <option value={4}>Stage 4 (160 CP • &le; Gargantuan)</option>
                  <option value={5}>Stage 5 (200 CP • &le; Colossal)</option>
                </select>
              </div>
            </div>

            {/* LAW-59 Bond Sub-Features & Size Gate Bar */}
            <div className="p-3 rounded-xl bg-slate-900/60 border border-indigo-900/60 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
                <span className="font-bold text-indigo-300 uppercase tracking-wider">
                  Bond Sub-Features (Capacity Bonus)
                </span>
                <span className={`font-mono font-bold ${exceedsSizeGate ? 'text-amber-300' : 'text-emerald-400'}`}>
                  Size Gate: {sizeGateLabel}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {COMPANION_SUB_FEATURES.map(sf => {
                  const active = selectedBondSubFeatures.includes(sf.id);
                  return (
                    <button
                      key={sf.id}
                      type="button"
                      onClick={() => toggleBondSubFeature(sf.id)}
                      title={sf.benefit}
                      className={`px-2 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-indigo-950/90 border-indigo-400 text-indigo-200'
                          : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="text-[10.5px] font-bold flex items-center justify-between">
                        <span>{sf.name}</span>
                        <span className="text-[9px] text-emerald-300">+{sf.capacityBonus} CP</span>
                      </div>
                    </button>
                  );
                })}
              </div>
              {exceedsSizeGate && (
                <div className="flex items-center gap-1.5 text-[10px] text-amber-300 bg-amber-950/50 border border-amber-600/60 px-2.5 py-1 rounded-lg">
                  <AlertTriangle size={12} className="shrink-0" />
                  <span>
                    Size <strong>{effectiveSize}</strong> exceeds the Stage {normalizedStage} gate ({sizeGateLabel}). Upgrade Companion Stage to bond this creature.
                  </span>
                </div>
              )}
            </div>

            {/* Source Mode Switch: Preset Form + Union Kit vs Bestiary / Custom Pull */}
            <div className="flex items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-xl">
              <button
                type="button"
                onClick={() => setSourceMode('preset')}
                className={`flex-1 py-1.5 px-3 rounded-lg text-[10.5px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                  sourceMode === 'preset'
                    ? 'bg-purple-950 text-purple-200 border border-purple-500/60'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Form + Union Role Preset
              </button>
              <button
                type="button"
                onClick={() => setSourceMode('bestiary')}
                className={`flex-1 py-1.5 px-3 rounded-lg text-[10.5px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                  sourceMode === 'bestiary'
                    ? 'bg-cyan-950 text-cyan-200 border border-cyan-500/60'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Bestiary / Custom Pull
              </button>
            </div>

            {sourceMode === 'preset' ? (
              <>
                {/* Form Package (16-24 CP Base Creature Chassis) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px]">
                    <label className="font-bold text-slate-300 uppercase flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center font-bold text-[9px]">1</span>
                      <span>BASE FORM CHASSIS (16-24 CP)</span>
                    </label>
                    <span className="text-purple-400 font-bold uppercase">{activeChassis.label}</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 p-1 bg-slate-950/60 rounded-xl border border-slate-800/80">
                    {FORM_PACKAGES.map(f => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setSelectedFormId(f.id)}
                        className={`p-2 rounded-lg border text-left transition-all cursor-pointer ${
                          selectedFormId === f.id
                            ? 'bg-purple-950/90 border-purple-400 text-purple-200 shadow-sm'
                            : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-bold text-[10.5px] truncate">{f.name}</span>
                          <span className="text-[9px] text-amber-300 shrink-0">{f.cpCost || f.bpCost} CP</span>
                        </div>
                        <div className="text-[9px] text-slate-500 truncate font-sans">{f.size} &bull; {f.archetypeDesc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Union Role Reference Kit */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px]">
                    <label className="font-bold text-slate-300 uppercase flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center font-bold text-[9px]">2</span>
                      <span>UNION ASPECT REFERENCE KIT (UP TO 25 CP)</span>
                    </label>
                    <span className="text-emerald-300 font-mono">Surplus: {unionSurplusCp} CP</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                    {FUNCTION_PACKAGES.map(fn => (
                      <button
                        key={fn.id}
                        type="button"
                        onClick={() => setSelectedFunctionId(fn.id)}
                        className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                          selectedFunctionId === fn.id
                            ? 'bg-purple-950/90 border-purple-400 text-purple-200 shadow-sm'
                            : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <div className="font-bold text-[11px] text-slate-100">{fn.name.replace(/ \(.*\)/, '')}</div>
                        <p className="text-[9.5px] text-slate-400 font-sans mt-0.5 line-clamp-2">{fn.desc}</p>
                      </button>
                    ))}
                  </div>
                  {isPresetTrimNeeded && (
                    <p className="text-[10px] text-amber-300 bg-amber-950/40 border border-amber-700/50 rounded-lg px-2.5 py-1">
                      Reference kit exceeds Stage {normalizedStage} Union Surplus ({unionSurplusCp} CP). Trim {cpSpent - cpBudget} CP of kit skills/features or add a Bond Sub-Feature / Stage.
                    </p>
                  )}
                </div>
              </>
            ) : (
              /* Bestiary / Custom Creature Pull Panel */
              <div className="space-y-3 p-3 rounded-xl bg-slate-950/70 border border-cyan-900/60">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[10px] font-bold text-cyan-300 uppercase block mb-1">
                      Pull from Bestiary / Species ({bestiaryPool.length} entries)
                    </label>
                    <select
                      aria-label="Bestiary Creature"
                      value={bestiaryRefId}
                      onChange={(e) => handleSelectBestiaryEntry(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded-lg text-slate-200 text-xs outline-none font-mono"
                    >
                      <option value="">-- Custom / Manual Creature --</option>
                      {bestiaryPool.map(entry => (
                        <option key={entry.key} value={entry.key}>
                          [{entry.sourceLabel}] {entry.name} ({entry.cp} CP • {entry.size})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-300 uppercase block mb-1">Base Build CP</label>
                    <input
                      type="number"
                      min="0"
                      value={customBaseCp}
                      onChange={(e) => setCustomBaseCp(Number(e.target.value) || 0)}
                      className={`w-full px-2.5 py-1.5 bg-slate-900 border rounded-lg text-xs font-mono outline-none ${
                        isOverBudget ? 'border-rose-500 text-rose-300' : 'border-slate-700 text-cyan-200'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div>
                    <label className="text-[9.5px] font-bold text-slate-400 uppercase block mb-1">Chassis</label>
                    <select
                      aria-label="Chassis Type"
                      value={customChassisType}
                      onChange={(e) => setCustomChassisType(e.target.value)}
                      className="w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs text-slate-200 font-mono"
                    >
                      <option value="biological">Biological</option>
                      <option value="synthetic">Synthetic</option>
                      <option value="metaphysical">Metaphysical</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[9.5px] font-bold text-slate-400 uppercase block mb-1">Size</label>
                    <select
                      aria-label="Companion Size"
                      value={customSize}
                      onChange={(e) => setCustomSize(e.target.value)}
                      className={`w-full px-2 py-1 bg-slate-900 border rounded text-xs font-mono ${
                        exceedsSizeGate ? 'border-amber-500 text-amber-300' : 'border-slate-700 text-slate-200'
                      }`}
                    >
                      {SIZE_ORDER.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[9.5px] font-bold text-slate-400 uppercase block mb-1">
                      {customChassisType === 'synthetic' ? 'Structure (SP)' : 'Health / Vit'}
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={customChassisType === 'synthetic' ? customStruct : customHp}
                      onChange={(e) => {
                        const v = Number(e.target.value) || 1;
                        if (customChassisType === 'synthetic') setCustomStruct(v);
                        else { setCustomHp(v); setCustomVit(v); }
                      }}
                      className="w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs text-slate-200 font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[9.5px] font-bold text-slate-400 uppercase block mb-1">Armor DR</label>
                    <input
                      type="number"
                      min="0"
                      value={customArmorDr}
                      onChange={(e) => setCustomArmorDr(Number(e.target.value) || 0)}
                      className="w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs text-slate-200 font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Union Aspects Notes */}
            <div>
              <label className="text-[10px] font-bold text-purple-300 uppercase block mb-1">
                UNION ASPECTS ALLOCATION (Surplus Budget: {unionSurplusCp} CP)
              </label>
              <input
                type="text"
                value={unionAspects}
                onChange={(e) => setUnionAspects(e.target.value)}
                placeholder="e.g. Alertness +4 (4 CP), Stealth +4 (4 CP), Loyal Protector (2 CP)..."
                className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 focus:border-purple-400 rounded-lg text-slate-200 text-xs outline-none font-mono"
              />
            </div>

            {/* Command Economy & Tether Range */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800 text-[10px]">
              <div>
                <label className="font-bold text-slate-300 uppercase block mb-1">COMMAND ECONOMY MODE</label>
                <select
                  value={commandMode}
                  onChange={(e) => setCommandMode(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 focus:border-purple-400 rounded-lg text-slate-200 outline-none font-mono"
                >
                  {COMMAND_ECONOMY_MODES.map(cm => (
                    <option key={cm.id} value={cm.id}>
                      {cm.label} ({cm.actionCost})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-bold text-slate-300 uppercase block mb-1">TETHER / SENSORY LINK RANGE</label>
                <input
                  type="text"
                  value={commandTether}
                  onChange={(e) => setCommandTether(e.target.value)}
                  placeholder="e.g. Voice / Visual (50ft), Data-Tether (1 mile)"
                  className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 focus:border-purple-400 rounded-lg text-slate-200 outline-none font-mono"
                />
              </div>
            </div>

            {/* Equipment Sockets (UDU) */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                OWNER-GRANTED EQUIPMENT SOCKETS / MOUNTS (EUFT Credits / WS)
              </label>
              <input
                type="text"
                value={customSocketText}
                onChange={(e) => setCustomSocketText(e.target.value)}
                placeholder="e.g. Camera Collar (1 Socket), Built-in Dartgun (1 Socket), Saddle Rig (1 Mount)"
                className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 focus:border-purple-400 rounded-lg text-slate-200 text-xs outline-none font-mono"
              />
            </div>

            {/* Calculated Vitals & Telemetry Preview */}
            <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-[11px] flex flex-wrap items-center justify-between gap-2">
              <span className="text-slate-400 uppercase font-semibold text-[10px] tracking-wider">
                Base Build: <strong className="text-slate-200">{baseBuildCp} CP</strong> &bull; Union Surplus: <strong className="text-emerald-300">{unionSurplusCp} CP</strong>
              </span>
              {effectiveChassisKey === 'synthetic' ? (
                <span className="font-mono font-bold text-amber-300 flex items-center gap-1.5">
                  <Cpu size={13} className="text-amber-400" />
                  STRUCTURE: {sourceMode === 'bestiary' ? customStruct : (activeForm.baseStructure || 60)} SP
                </span>
              ) : effectiveChassisKey === 'metaphysical' ? (
                <span className="font-mono font-bold text-cyan-300 flex items-center gap-1.5">
                  <Sparkles size={13} className="text-cyan-400" />
                  ESSENCE: {sourceMode === 'bestiary' ? customHp : (activeForm.baseHealth || 30)}
                </span>
              ) : (
                <span className="font-mono font-bold text-emerald-300 flex items-center gap-2">
                  <Heart size={13} className="text-emerald-400" />
                  {sourceMode === 'bestiary' ? `${customHp} HP / ${customVit} VIT` : `${activeForm.baseHealth || 30} HP / ${activeForm.baseVitality || 30} VIT`}
                </span>
              )}
            </div>

            {/* Budget & Actions Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
              <div className="flex items-center gap-2 text-[11px]">
                <span className="text-slate-400 font-bold">CAPACITY:</span>
                <span className={`px-2 py-0.5 rounded border font-bold ${
                  isOverBudget
                    ? 'bg-rose-950 border-rose-500/60 text-rose-300'
                    : 'bg-purple-950 border-purple-500/40 text-purple-300'
                }`}>
                  {cpSpent} / {cpBudget} CP
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-bold uppercase text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold uppercase tracking-wider text-xs shadow-lg shadow-purple-900/40 cursor-pointer"
                >
                  Save Companion
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default React.memo(CompanionsTab);
