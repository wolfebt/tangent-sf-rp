/**
 * @file InteractiveStoryStudio.jsx
 * @description Clean Text-Based Interactive Story Engine for ADE (Adventure Development Environment).
 * Driven by database content (Folio Roster, Story Foundry Elements, Omnicortex DB):
 *   1. Focused single-column narrative flow with Story and Book reading modes (no map/VTT clutter).
 *   2. Collapsible on-demand Operator Vitals & Active Modifiers drawer.
 *   3. Dual-mode decision matrix: Pre-authored Story Graph branches + AIME dynamic overseer.
 *   4. Canonical Tangent SF RP 2d10 dice check evaluation & neuro-symbolic mandate arbitration.
 *   5. Epistemic interrogation console, Dynamic Lorebook dossier linking, TTS, and session management.
 */

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useCampaign } from '../../../../context/CampaignContext';
import { useAuth } from '../../../../context/AuthContext';
import { useFolio } from '../../../../context/FolioContext';
import { useDBM } from '../../../../context/DBMContext';
import { showConfirm } from '../../../../context/ConfirmContext';
import { AudioService } from '../../../../services/audioService';
import ChatParser from '../../../../components/UI/ChatParser';
import {
  streamContent,
  generateContent,
  calculateVramTelemetry
} from '../../../../services/aimeService.js';
import { adjudicateActionCheck } from '../../../../services/ade/adeEngineBridge.ts';
import { useAdeStore, evaluateConditionExpression } from '../../store/adeStore.ts';
import {
  Sparkles,
  Play,
  RotateCcw,
  BookOpen,
  Bookmark,
  Send,
  User,
  Users,
  FileText,
  ChevronRight,
  ArrowRight,
  Loader2,
  Compass,
  Volume2,
  VolumeX,
  Radio,
  Plus,
  GitBranch,
  Database,
  Cpu,
  Brain,
  MessageSquare,
  ChevronDown,
  Download,
  Trash2,
  History,
  Copy,
  SlidersHorizontal
} from 'lucide-react';

import ActiveModifiersPillBar from '../panels/ActiveModifiersPillBar';
import FireteamVitalsBar from '../panels/FireteamVitalsBar';
import {
  loadDatabasePersonas,
  loadDatabaseModifiers,
  evaluateTangentCheck,
  loadAllSessions,
  persistAllSessions,
  createInteractiveSession,
  exportSessionMarkdown
} from '../interactivePlayService';
import InteractiveBookView from './InteractiveBookView';
import LorebookDossierModal from '../panels/LorebookDossierModal';
import EditElementModal from '../../ElementForge/EditElementModal';
import { persistAdeElement } from '../../../../utils/adeElementPersistence';
import { scanDynamicLorebook } from '../../../../services/lorebookScanner.ts';
import { getTypePillStyle } from '../../ElementForge/elementSchemas';
import { stripGmSecretHtmlBlocks } from '../../../../utils/gmSecretSanitizer';

const formatOpeningProse = (scenario, operatorSafe) => {
  const raw = scenario?.fields?.readAloud || scenario?.content || '';
  if (!raw) return '';
  const sanitized = operatorSafe ? stripGmSecretHtmlBlocks(raw) : raw;
  return sanitized
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(?:p|div|li|h[1-6]|blockquote)>/gi, '\n\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};

export const InteractiveStoryStudio = ({
  activeNode: propActiveNode,
  onSelectScenario,
  modePulldown = null
}) => {
  const campaign = useCampaign() || {};
  const {
    universeState,
    elementsCatalog = [],
    updateStory,
    setActiveScenarioId,
    getActiveGemsText,
    updateSavedElement,
    deleteSavedElement,
    isStoryReadOnly = false
  } = campaign;
  const { isAdmin = false } = useAuth() || {};

  const folio = useFolio() || {};
  const {
    roster = [],
    characterData,
    applyVTTStatusConditions,
    recordTrackedModification,
    updateCharacterHealth,
    updateCharacterVitality,
    updateCharacterStructure,
    saveCurrentToRoster
  } = folio;

  const dbm = useDBM() || {};
  const dbData = dbm.dbData || {};
  const saveEntry = dbm.saveEntry;

  // ── FOUNDRY SCENARIO SELECTION ──
  const allFoundryScenarios = useMemo(() => {
    const list = [];
    const extract = (nodes) => {
      if (!Array.isArray(nodes)) return;
      for (const n of nodes) {
        list.push(n);
        if (n.children && n.children.length > 0) extract(n.children);
      }
    };
    extract(universeState?.scenarios || []);
    return list;
  }, [universeState?.scenarios]);

  const [selectedScenarioId, setSelectedScenarioId] = useState(
    propActiveNode?.id || allFoundryScenarios[0]?.id || ''
  );
  const [directorMode, setDirectorMode] = useState('solo');
  const storyFlags = useAdeStore((s) => s.storyFlags);
  const perspectiveMode = useAdeStore((s) => s.perspectiveMode || 'architect');
  const isOperatorSafe = perspectiveMode === 'operator';
  const effectiveDirectorMode = isOperatorSafe ? 'solo' : directorMode;

  useEffect(() => {
    if (isOperatorSafe && directorMode === 'director') {
      setDirectorMode('solo');
    }
  }, [isOperatorSafe, directorMode]);

  useEffect(() => {
    if (propActiveNode?.id && propActiveNode.id !== selectedScenarioId) {
      setSelectedScenarioId(propActiveNode.id);
    }
  }, [propActiveNode?.id]);

  const activeScenario = useMemo(() => {
    return allFoundryScenarios.find(s => s.id === selectedScenarioId) || propActiveNode || allFoundryScenarios[0] || null;
  }, [allFoundryScenarios, selectedScenarioId, propActiveNode]);

  // ── PRE-AUTHORED STORY GRAPH BRANCHES ──
  const preAuthoredBranches = useMemo(() => {
    if (!activeScenario) return [];
    const branches = [];
    if (Array.isArray(activeScenario.children) && activeScenario.children.length > 0) {
      for (const child of activeScenario.children) {
        branches.push({
          id: child.id,
          targetScenarioId: child.id,
          text: `Advance to: ${child.title || 'Next Scene'}`,
          type: child.type || 'Scene',
          readAloud: child.fields?.readAloud || child.content || ''
        });
      }
    }
    const graphConnections = [
      ...(Array.isArray(activeScenario.branchConnections) ? activeScenario.branchConnections : []),
      ...(Array.isArray(activeScenario.fields?.connections) ? activeScenario.fields.connections : []),
      ...(Array.isArray(activeScenario.fields?.choices) ? activeScenario.fields.choices : [])
    ];
    for (const conn of graphConnections) {
      const targetId = conn?.targetScenarioId || conn?.targetId || conn?.targetNodeId;
      if (!targetId) continue;
      const condition = String(conn?.condition || conn?.requireCondition || '').trim();
      const conditionMet = !condition || evaluateConditionExpression(condition, storyFlags);
      if (!conditionMet && effectiveDirectorMode !== 'director') continue;
      const target = allFoundryScenarios.find(s => s.id === targetId);
      if (target && (!isOperatorSafe || (!target.isHidden && !target.isGmOnly)) && !branches.some(b => b.targetScenarioId === target.id)) {
        const edgeLabel = conn.label || conn.text;
        branches.push({
          id: `conn_${target.id}`,
          targetScenarioId: target.id,
          text: edgeLabel ? `${edgeLabel} ➔ ${target.title}` : `Branch to: ${target.title}`,
          type: target.type || 'Scene',
          readAloud: target.fields?.readAloud || target.content || '',
          condition,
          conditionMet,
          checkDc: conn.checkDc,
          attribute: conn.attribute
        });
      }
    }
    return branches;
  }, [activeScenario, allFoundryScenarios, storyFlags, effectiveDirectorMode, isOperatorSafe]);

  // ── DATABASE OPERATIVES & MODIFIERS AGGREGATION ──
  const allDatabasePersonas = useMemo(() => {
    return loadDatabasePersonas({
      roster,
      characterData,
      elementsCatalog,
      activeScenario,
      dbArchetypes: dbData.archetypes || [],
      excludeGmSecrets: isOperatorSafe
    });
  }, [roster, characterData, elementsCatalog, activeScenario, dbData.archetypes, isOperatorSafe]);

  const availableDatabaseModifiers = useMemo(() => {
    return loadDatabaseModifiers({
      dbModifiers: dbData.modifiers || [],
      galleryModifiers: universeState?.galleryModifiers || [],
      activeCharacter: characterData
    });
  }, [dbData.modifiers, universeState?.galleryModifiers, characterData]);

  // ── TEXT PRESENTATION MODE: STORY vs BOOK ──
  const [readingMode, setReadingMode] = useState('story'); // 'story' | 'book'
  const [selectedLoreEntry, setSelectedLoreEntry] = useState(null);
  const [editingElement, setEditingElement] = useState(null);

  const handleOpenLorebookDossier = useCallback((entry) => {
    if (!entry) return;
    if (entry.rawElement || (entry.fields && entry.id)) {
      setSelectedLoreEntry(entry.rawElement ? entry : { ...entry, rawElement: entry });
      return;
    }
    const targetId = entry.id;
    const targetTitle = (entry.title || entry.name || '').trim().toLowerCase();
    const catalog = elementsCatalog || [];
    const found = catalog.find(el => (el.id && el.id === targetId) || (el.title && el.title.trim().toLowerCase() === targetTitle));
    if (found) {
      setSelectedLoreEntry({
        id: found.id,
        title: found.title,
        type: found.type || 'Element',
        snippet: found.fields?.description || found.content || found.fields?.oneLinePitch || '',
        triggerMatched: `[[${found.title}]]`,
        rawElement: found
      });
    } else {
      setSelectedLoreEntry(entry);
    }
  }, [elementsCatalog]);

  const handleOpenElementEditor = useCallback((entry) => {
    if (!entry) return;
    if (entry.id && entry.fields) {
      setEditingElement(entry);
      return;
    }
    if (entry.rawElement) {
      setEditingElement(entry.rawElement);
      return;
    }
    const targetId = entry.id;
    const targetTitle = (entry.title || entry.name || '').trim().toLowerCase();
    const catalog = elementsCatalog || [];
    const found = catalog.find(el => (el.id && el.id === targetId) || (el.title && el.title.trim().toLowerCase() === targetTitle));
    if (found) {
      setEditingElement(found);
    } else {
      setEditingElement({
        id: entry.id || `elem_${Date.now()}`,
        title: entry.title || entry.name || 'New Element',
        type: entry.type || 'Element',
        fields: {
          description: entry.snippet || '',
          oneLinePitch: entry.triggerMatched || ''
        }
      });
    }
  }, [elementsCatalog]);

  const handleChatWikiLinkClick = useCallback((resolved) => {
    if ((resolved.targetType === 'catalog' || resolved.targetType === 'codex') && resolved.rawEntity) {
      handleOpenLorebookDossier({
        ...resolved.rawEntity,
        title: resolved.title,
        name: resolved.title,
        type: resolved.rawEntity.type || (resolved.targetType === 'codex' ? 'Codex' : 'Element'),
        rawElement: resolved.rawEntity,
        triggerMatched: `[[${resolved.title}]] Wiki Link`
      });
    }
  }, [handleOpenLorebookDossier]);

  // ── PARTY & OPERATIVE STATE ──
  const [partyMode, setPartyMode] = useState('solo');
  const [selectedOperativeId, setSelectedOperativeId] = useState(() => {
    return characterData?.['character-doc-id'] || characterData?.id || allDatabasePersonas[0]?.id || '';
  });

  useEffect(() => {
    if (!selectedOperativeId && allDatabasePersonas.length > 0) {
      setSelectedOperativeId(allDatabasePersonas[0].id);
    }
  }, [allDatabasePersonas, selectedOperativeId]);

  const [operatives, setOperatives] = useState(() => {
    const match = allDatabasePersonas.find(p => p.id === selectedOperativeId);
    return match ? [match] : (allDatabasePersonas.slice(0, 1) || []);
  });

  useEffect(() => {
    const match = allDatabasePersonas.find(p => p.id === selectedOperativeId);
    if (match) {
      if (partyMode === 'solo') {
        setOperatives(prev => {
          if (
            prev.length === 1 &&
            prev[0]?.id === match.id &&
            prev[0]?.name === match.name &&
            JSON.stringify(prev[0]?.vitals) === JSON.stringify(match.vitals)
          ) {
            return prev;
          }
          return [match];
        });
      } else {
        setOperatives(prev => {
          if (prev.some(p => p.id === match.id)) return prev;
          return [match, ...prev];
        });
      }
    }
  }, [selectedOperativeId, allDatabasePersonas, partyMode]);

  const [activeOperativeId, setActiveOperativeId] = useState(() => selectedOperativeId || operatives[0]?.id || '');

  useEffect(() => {
    if (operatives.length > 0 && !operatives.some(o => o.id === activeOperativeId)) {
      setActiveOperativeId(operatives[0].id);
    }
  }, [operatives, activeOperativeId]);

  const activeOperative = useMemo(() => {
    return operatives.find(o => o.id === activeOperativeId) || operatives[0] || null;
  }, [operatives, activeOperativeId]);

  // ── DYNAMIC MODIFIERS LEDGER & VITALS SYNC ──
  const [activeModifiers, setActiveModifiers] = useState([]);

  const handleAddModifier = useCallback((modifier) => {
    setActiveModifiers(prev => {
      const next = [...prev, modifier];
      if (typeof recordTrackedModification === 'function' && activeOperative?.sourceType === 'folio') {
        recordTrackedModification({
          field: 'active_modifiers',
          label: modifier.name,
          value: modifier.value,
          reason: `ADE Interactive Play: ${modifier.description || modifier.name}`
        });
      }
      return next;
    });
  }, [recordTrackedModification, activeOperative]);

  const handleRemoveModifier = useCallback((instanceId) => {
    setActiveModifiers(prev => prev.filter(m => (m.instanceId || m.id) !== instanceId));
  }, []);

  const handleUpdateOperativeVitals = useCallback((opId, nextVitals) => {
    setOperatives(prev => prev.map(op => {
      if (op.id !== opId) return op;
      return { ...op, vitals: nextVitals };
    }));

    if (activeOperative?.sourceType === 'folio' && opId === activeOperative?.id) {
      if (
        typeof updateCharacterHealth === 'function' &&
        Number.isFinite(nextVitals.health) &&
        nextVitals.health !== activeOperative.vitals?.health
      ) {
        updateCharacterHealth(opId, nextVitals.health);
      }
      if (
        !activeOperative.isSynthetic &&
        typeof updateCharacterVitality === 'function' &&
        Number.isFinite(nextVitals.vitality) &&
        nextVitals.vitality !== activeOperative.vitals?.vitality
      ) {
        updateCharacterVitality(opId, nextVitals.vitality);
      }
      if (
        activeOperative.isSynthetic &&
        typeof updateCharacterStructure === 'function' &&
        Number.isFinite(nextVitals.structure) &&
        nextVitals.structure !== activeOperative.vitals?.structure
      ) {
        updateCharacterStructure(opId, nextVitals.structure);
      }
    }
  }, [activeOperative, updateCharacterHealth, updateCharacterVitality, updateCharacterStructure]);

  // ── SESSION MANAGEMENT & PERSISTENCE ──
  const activeStoryScopeId = universeState?.id || null;
  const [currentSessionId, setCurrentSessionId] = useState(() => `ips_${Date.now()}`);
  const [savedSessions, setSavedSessions] = useState(() => loadAllSessions(activeStoryScopeId));
  const [isSessionsDrawerOpen, setIsSessionsDrawerOpen] = useState(false);

  useEffect(() => {
    setSavedSessions(loadAllSessions(activeStoryScopeId));
  }, [activeStoryScopeId]);

  const syncSessionToStorage = useCallback((sessionData) => {
    const all = loadAllSessions();
    const idx = all.findIndex(s => s.id === sessionData.id);
    let next;
    if (idx >= 0) {
      next = [...all];
      next[idx] = sessionData;
    } else {
      next = [sessionData, ...all];
    }
    persistAllSessions(next);
    setSavedSessions(activeStoryScopeId ? next.filter(s => !s.storyId || s.storyId === activeStoryScopeId) : next);
  }, [activeStoryScopeId]);

  const [beats, setBeats] = useState([]);
  const [customActionInput, setCustomActionInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeStreamingText, setActiveStreamingText] = useState('');
  const [skillCheckRoll, setSkillCheckRoll] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const endOfBeatsRef = useRef(null);

  const [selectedLodTier, setSelectedLodTier] = useState('auto');

  // ── EPISTEMIC INTERROGATION & DEDUCTION CONSOLE ──
  const [isEpistemicConsoleOpen, setIsEpistemicConsoleOpen] = useState(false);
  const [epistemicTargetType, setEpistemicTargetType] = useState('npc');
  const [epistemicTargetName, setEpistemicTargetName] = useState('');
  const [epistemicQuery, setEpistemicQuery] = useState('');
  const [isEpistemicSubmitting, setIsEpistemicSubmitting] = useState(false);
  const [epistemicFeed, setEpistemicFeed] = useState([]);

  // ── AUDIO & TTS ──
  const [isAmbientDroneActive, setIsAmbientDroneActive] = useState(false);
  const [isSpeakingBeatId, setIsSpeakingBeatId] = useState(null);

  useEffect(() => {
    endOfBeatsRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [beats, activeStreamingText, isGenerating]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const handleCreateNewSession = () => {
    const fresh = createInteractiveSession({
      storyId: universeState?.id || 'default_story',
      activeScenarioId: activeScenario?.id || '',
      activeScenarioTitle: activeScenario?.title || 'Untitled Scenario',
      mode: directorMode,
      partyMode,
      operatives,
      activeOperativeId,
      activeModifiers
    });
    setCurrentSessionId(fresh.id);
    setBeats([]);
    setActiveStreamingText('');
    setSkillCheckRoll(null);
    syncSessionToStorage(fresh);
    setIsSessionsDrawerOpen(false);
    showToast('✓ Started new interactive session');
  };

  const handleResumeSession = (session) => {
    if (!session) return;
    setCurrentSessionId(session.id);
    setBeats(Array.isArray(session.beats) ? session.beats : []);
    setActiveStreamingText('');
    setSkillCheckRoll(null);
    if (session.mode === 'solo' || session.mode === 'director') {
      setDirectorMode(session.mode);
    }
    if (session.partyMode === 'solo' || session.partyMode === 'group') {
      setPartyMode(session.partyMode);
    }
    if (Array.isArray(session.operatives) && session.operatives.length > 0) {
      setOperatives(session.operatives);
      const nextActiveOpId = session.activeOperativeId || session.operatives[0]?.id || '';
      if (nextActiveOpId) {
        setSelectedOperativeId(nextActiveOpId);
        setActiveOperativeId(nextActiveOpId);
      }
    } else if (session.activeOperativeId) {
      setSelectedOperativeId(session.activeOperativeId);
      setActiveOperativeId(session.activeOperativeId);
    }
    setActiveModifiers(Array.isArray(session.activeModifiers) ? session.activeModifiers : []);
    if (session.activeScenarioId) {
      setSelectedScenarioId(session.activeScenarioId);
      if (typeof onSelectScenario === 'function') onSelectScenario(session.activeScenarioId);
      if (typeof setActiveScenarioId === 'function') setActiveScenarioId(session.activeScenarioId);
    }
    setIsSessionsDrawerOpen(false);
    showToast(`✓ Resumed session (${(session.beats || []).length} beats)`);
  };

  const handleForkSession = (session) => {
    if (!session) return;
    const forked = {
      ...session,
      id: `ips_${Date.now()}`,
      storyId: session.storyId || universeState?.id || 'default_story',
      activeScenarioTitle: `${session.activeScenarioTitle || activeScenario?.title || 'Scenario'} (Fork)`,
      beats: Array.isArray(session.beats) ? [...session.beats] : [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    syncSessionToStorage(forked);
    setCurrentSessionId(forked.id);
    setBeats(forked.beats);
    setActiveStreamingText('');
    setIsSessionsDrawerOpen(false);
    showToast(`✓ Forked checkpoint "${forked.activeScenarioTitle}"`);
  };

  const handleDeleteSession = (sessionId) => {
    const all = loadAllSessions();
    const next = all.filter(s => s.id !== sessionId);
    persistAllSessions(next);
    const scopedNext = activeStoryScopeId ? next.filter(s => !s.storyId || s.storyId === activeStoryScopeId) : next;
    setSavedSessions(scopedNext);
    if (sessionId === currentSessionId) {
      const replacement = scopedNext[0] || null;
      if (replacement) {
        setCurrentSessionId(replacement.id);
        setBeats(Array.isArray(replacement.beats) ? replacement.beats : []);
      } else {
        setCurrentSessionId(`ips_${Date.now()}`);
        setBeats([]);
      }
      setActiveStreamingText('');
    }
    showToast('✓ Deleted saved session');
  };

  const handleToggleAmbientAudio = () => {
    if (isAmbientDroneActive) {
      AudioService.stopAmbientDrone();
      setIsAmbientDroneActive(false);
    } else {
      AudioService.startAmbientDrone();
      setIsAmbientDroneActive(true);
    }
  };

  const handleSpeakBeat = (beatId, text) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      showToast('Speech synthesis not supported in this environment');
      return;
    }

    if (isSpeakingBeatId === beatId) {
      window.speechSynthesis.cancel();
      setIsSpeakingBeatId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text.replace(/<[^>]+>/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.95;
    utterance.pitch = 0.95;

    utterance.onend = () => setIsSpeakingBeatId(null);
    utterance.onerror = () => setIsSpeakingBeatId(null);

    setIsSpeakingBeatId(beatId);
    window.speechSynthesis.speak(utterance);
  };

  // ── TANGENT 2D10 SKILL CHECK ARBITRATION ──
  const handleRollCheck = (skillName, dc = 12) => {
    let subAttrKey = 'attr-might';
    const lower = (skillName || '').toLowerCase();

    if (lower.includes('kinetic') || lower.includes('might') || lower.includes('melee') || lower.includes('strength')) {
      subAttrKey = 'attr-might';
    } else if (lower.includes('agility') || lower.includes('reflex') || lower.includes('stealth') || lower.includes('ballistics')) {
      subAttrKey = 'attr-reflex';
    } else if (lower.includes('slicing') || lower.includes('tech') || lower.includes('intellect') || lower.includes('logic')) {
      subAttrKey = 'attr-logic';
    } else if (lower.includes('fortitude') || lower.includes('stamina') || lower.includes('endurance') || lower.includes('soak')) {
      subAttrKey = 'attr-fortitude';
    } else if (lower.includes('perception') || lower.includes('survival') || lower.includes('psionic') || lower.includes('will')) {
      subAttrKey = 'attr-will';
    } else if (lower.includes('influence') || lower.includes('culture') || lower.includes('diplomacy') || lower.includes('charisma')) {
      subAttrKey = 'attr-etiquette';
    }

    const checkResult = evaluateTangentCheck({
      operative: activeOperative,
      skillName,
      subAttrKey,
      targetCR: dc,
      activeModifiers
    });

    if (checkResult.isSuccess) {
      AudioService.playCriticalChime(true);
    } else {
      AudioService.playCombatHit(checkResult.tier === 'critical_fumble');
    }

    setSkillCheckRoll(checkResult);
  };

  // ── ADVANCE STORY BEAT ──
  const handleAdvanceBeat = async (selectedOptionText, targetScenarioId = null) => {
    if (isGenerating) return;
    if (isStoryReadOnly) {
      showToast('Read-only story: AI beat generation is disabled.');
      return;
    }
    const chosenAction = (selectedOptionText || customActionInput || '').trim();
    if (!chosenAction) return;

    AudioService.playTerminalBeep(980, 0.08);
    setIsGenerating(true);
    setActiveStreamingText('');

    if (targetScenarioId && targetScenarioId !== activeScenario?.id) {
      setSelectedScenarioId(targetScenarioId);
      if (typeof onSelectScenario === 'function') onSelectScenario(targetScenarioId);
      if (typeof setActiveScenarioId === 'function') setActiveScenarioId(targetScenarioId);
    }

    const flagsSnapshot = useAdeStore.getState().storyFlags || {};
    const mandate = adjudicateActionCheck({
      actionText: chosenAction,
      operative: activeOperative,
      targetEntity: activeScenario,
      targetDC: skillCheckRoll ? skillCheckRoll.targetCR : 12,
      skillName: skillCheckRoll ? skillCheckRoll.skillName : '',
      subAttrKey: skillCheckRoll ? skillCheckRoll.subAttrKey : '',
      activeModifiers,
      storyFlags: flagsSnapshot,
      diceOverride: skillCheckRoll && Number.isFinite(skillCheckRoll.d1) && Number.isFinite(skillCheckRoll.d2)
        ? [skillCheckRoll.d1, skillCheckRoll.d2]
        : null
    });

    if (mandate.systemIntent === 'CRITICAL_TRIUMPH' || mandate.systemIntent === 'EXECUTE_SUCCESS') {
      AudioService.playCriticalChime(mandate.systemIntent === 'CRITICAL_TRIUMPH');
    } else if (mandate.systemIntent === 'CRITICAL_FUMBLE' || mandate.systemIntent === 'REFUSE_ACTION') {
      AudioService.playCombatHit(true);
    } else {
      AudioService.playCombatHit(false);
    }

    if (activeOperative && (mandate.mechanicalOutcomes?.shieldsDelta || mandate.mechanicalOutcomes?.hpDelta)) {
      const currentVitals = activeOperative.vitals || { shields: 10, maxShields: 10, health: 10, maxHealth: 10, strain: 0 };
      const nextShields = Math.max(0, Math.min(currentVitals.maxShields || 10, (currentVitals.shields || 0) + (mandate.mechanicalOutcomes.shieldsDelta || 0)));
      const nextHealth = Math.max(0, Math.min(currentVitals.maxHealth || 10, (currentVitals.health || 0) + (mandate.mechanicalOutcomes.hpDelta || 0)));
      handleUpdateOperativeVitals(activeOperative.id, {
        ...currentVitals,
        shields: nextShields,
        health: nextHealth
      });
    }

    if (
      activeOperative?.sourceType === 'folio' &&
      Array.isArray(mandate.mechanicalOutcomes?.conditionsApplied) &&
      mandate.mechanicalOutcomes.conditionsApplied.length > 0 &&
      typeof applyVTTStatusConditions === 'function'
    ) {
      const existingConditions = Array.isArray(characterData?.active_conditions)
        ? characterData.active_conditions
        : [];
      const mergedConditions = Array.from(
        new Set([
          ...existingConditions,
          ...mandate.mechanicalOutcomes.conditionsApplied.filter(Boolean)
        ])
      );
      applyVTTStatusConditions(mergedConditions);
    }

    if (mandate.mechanicalOutcomes?.flagUpdates) {
      Object.entries(mandate.mechanicalOutcomes.flagUpdates).forEach(([k, v]) => {
        useAdeStore.getState().setStoryFlag(k, v, 'scenario', activeScenario?.id);
      });
    }

    let updatedBeats = [...beats];
    if (beats.length > 0) {
      const lastIndex = beats.length - 1;
      const currentBeat = beats[lastIndex];
      if (currentBeat) {
        updatedBeats[lastIndex] = {
          ...currentBeat,
          gate: {
            ...(currentBeat.gate || {}),
            chosenOption: chosenAction,
            checkResult: mandate.diceSummary ? mandate.diceSummary.formula : (skillCheckRoll ? skillCheckRoll.summary : null)
          }
        };
        setBeats(updatedBeats);
      }
    }

    const protagonistContext = activeOperative
      ? `Protagonist: ${activeOperative.name} (${activeOperative.species} ${activeOperative.archetype}). Focus: ${activeOperative.focus || activeOperative.concept}. Vitals: Shields ${activeOperative.vitals.shields}/${activeOperative.vitals.maxShields}, Health ${activeOperative.vitals.health}/${activeOperative.vitals.maxHealth}. Source: ${activeOperative.sourceLabel}. Active Modifiers: ${activeModifiers.map(m => m.name).join(', ') || 'None'}.`
      : 'Perspective: Open Narrative Script / Omniscient Director Directive.';

    const scenarioContext = `
Foundry Scenario: "${activeScenario?.title || 'Interactive Encounter'}"
Location Type: ${activeScenario?.type || 'Encounter Area'}
Read-Aloud Briefing: ${activeScenario?.fields?.readAloud || activeScenario?.content || 'Immediate narrative scene'}
Tactical Clues & Obstacles: ${(activeScenario?.fields?.bulletPoints || []).join('; ')}
Threats: ${(activeScenario?.fields?.threats || []).map(t => `${t.name} (${t.tier})`).join(', ')}
Guidance: ${typeof getActiveGemsText === 'function' ? getActiveGemsText() : 'Sci-Fi Action'}
`;

    const recentBeatsText = updatedBeats.slice(-3).map(b => `[Beat #${b.beatIndex} - ${b.protagonistName}]: ${b.text}`).join('\n\n');

    let injectedLoreEntries = [];
    let lorebookPromptContext = '';
    try {
      const loreScanInput = `${chosenAction} ${recentBeatsText} ${activeScenario?.title || ''} ${activeScenario?.content || ''}`;
      const adeState = useAdeStore.getState();
      const lorebookCfg = adeState.lorebookConfig || { maxTokens: 1200, maxRecursionPasses: 3 };
      const loreResult = scanDynamicLorebook({
        input: loreScanInput,
        activeScenario,
        catalog: elementsCatalog || [],
        storyFlags: adeState.storyFlags || {},
        excludeGmSecrets: true,
        config: lorebookCfg
      });
      if (loreResult && loreResult.injectedEntries?.length > 0) {
        injectedLoreEntries = loreResult.injectedEntries;
        lorebookPromptContext = `\n=== [CANONICAL LOREBOOK & COMPENDIUM DOSSIER] ===\n${loreResult.formattedPromptContext}\nCRITICAL DIRECTIVE: Faithfully depict and incorporate the active lore elements above (factions, Tech Levels, species traits, custom codices) into your sensory narrative description.\n`;
      }
    } catch (loreErr) {
      console.warn('Lorebook scanning error:', loreErr);
    }

    const prompt = `Run this interactive Tangent SF RP narrative story beat:
${scenarioContext}
${protagonistContext}
${lorebookPromptContext}
Story history so far:
${recentBeatsText || 'Scene commencement.'}

INSTRUCTIONS:
1. Write exactly ONE OR TWO atmospheric paragraphs (120-180 words) depicting direct sensory consequences. Honor Tangent SF RP rules (Tech Levels 0-5, Shield MP, physical armor soak, called shots, and trauma thresholds).
2. Conclude with a Decision Gate containing exactly 3 distinct branching options for the next action.
FORMAT YOUR OUTPUT AS VALID JSON:
{
  "narrative": "Paragraph text here...",
  "mandateExecutionSummary": "${mandate.systemIntent} - ${mandate.narrativeBounds.prescribedOutcome.replace(/"/g, "'")}",
  "gate": {
    "prompt": "What is the operator's next move?",
    "options": [
      { "id": "1", "text": "Aggressive or kinetic move...", "skillCheck": "Athletics / Ballistic CR 12" },
      { "id": "2", "text": "Tactical, technical, or stealth move...", "skillCheck": "Slicing / Stealth CR 13" },
      { "id": "3", "text": "Diplomatic, metaphysical, or unconventional move...", "skillCheck": "Alertness / Attune CR 12" }
    ]
  }
}`;

    try {
      let accumulated = '';
      await streamContent({
        prompt,
        context: {
          activeNode: activeScenario,
          catalog: elementsCatalog || [],
          storyFlags: useAdeStore.getState().storyFlags || {},
          folioCharacter: activeOperative,
          guidanceGems: typeof getActiveGemsText === 'function' ? getActiveGemsText() : 'Sci-Fi Action',
          operatorSafe: true,
          excludeGmSecrets: true
        },
        mandate,
        enforceJson: true,
        tierKey: selectedLodTier,
        onChunk: (chunk) => {
          accumulated += chunk;
          setActiveStreamingText(accumulated);
        }
      });

      let parsed = null;
      try {
        const cleaned = accumulated.replace(/```json/g, '').replace(/```/g, '').trim();
        parsed = JSON.parse(cleaned);
      } catch {
        parsed = {
          narrative: accumulated.trim(),
          gate: {
            prompt: 'What is your next move?',
            options: [
              { id: '1', text: 'Press offensive from cover', skillCheck: 'Ballistic CR 12' },
              { id: '2', text: 'Slice terminal to cycle blast doors', skillCheck: 'Slicing CR 13' },
              { id: '3', text: 'Reposition and assess perimeter', skillCheck: 'Agility / Athletics CR 11' }
            ]
          }
        };
      }

      const newBeat = {
        id: `beat_${Date.now()}`,
        beatIndex: updatedBeats.length + 1,
        scenarioId: activeScenario?.id,
        scenarioTitle: activeScenario?.title,
        protagonistName: activeOperative?.name || 'Operator',
        text: parsed.narrative || accumulated,
        gate: parsed.gate || null,
        mandate,
        injectedLore: injectedLoreEntries,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const finalBeats = [...updatedBeats, newBeat];
      setBeats(finalBeats);
      setActiveStreamingText('');
      setCustomActionInput('');
      setSkillCheckRoll(null);
      AudioService.playTerminalBeep(1200, 0.05);

      syncSessionToStorage({
        id: currentSessionId,
        storyId: universeState?.id || 'default_story',
        activeScenarioId: activeScenario?.id,
        activeScenarioTitle: activeScenario?.title,
        mode: directorMode,
        partyMode,
        operatives,
        activeOperativeId,
        activeModifiers,
        beats: finalBeats,
        updatedAt: new Date().toISOString()
      });
    } catch (err) {
      console.error('Interactive beat error:', err);
      showToast('Error synthesizing story beat');
    } finally {
      setIsGenerating(false);
    }
  };

  // ── EPISTEMIC INTERROGATION & DEDUCTION HANDLER ──
  const handleExecuteEpistemicInterrogation = async () => {
    if (!epistemicQuery.trim() || isEpistemicSubmitting) return;
    if (isStoryReadOnly) {
      showToast('Read-only story: epistemic interrogation is disabled.');
      return;
    }
    setIsEpistemicSubmitting(true);
    AudioService.playTerminalBeep(1100, 0.05);

    try {
      const skillName = epistemicTargetType === 'terminal' ? 'Slicing' : (epistemicTargetType === 'artifact' ? 'Alertness' : 'Etiquette');
      const dc = 12;

      const check = adjudicateActionCheck({
        actionText: `Epistemic interrogation: "${epistemicQuery}" directed at ${epistemicTargetName || epistemicTargetType}`,
        operative: activeOperative,
        targetEntity: activeScenario,
        targetDC: dc,
        skillName,
        activeModifiers,
        storyFlags: useAdeStore.getState().storyFlags || {}
      });

      const prompt = `Epistemic Investigation & Deduction Query:
Target: ${epistemicTargetName || epistemicTargetType} (${epistemicTargetType.toUpperCase()})
Investigator: ${activeOperative?.name || 'Operator'}
Question: "${epistemicQuery}"
Check Result: ${check.systemIntent} (${check.diceSummary?.formula || 'Adjudicated'})

Instructions:
Ground your response strictly in the scenario lore, active story flags, and facts from the database.
If the check succeeded (${check.systemIntent === 'EXECUTE_SUCCESS' || check.systemIntent === 'CRITICAL_TRIUMPH'}), reveal genuine verifiable clues, tactical frequencies, motives, or logical deductions without hallucinating invalid stats.
If the check failed or was refused, have the target stonewall, deflect with disinformation, or emit a security rejection bark.
Respond in 2-3 concise in-character sentences.`;

      const response = await generateContent({
        prompt,
        context: {
          activeNode: activeScenario,
          catalog: elementsCatalog || [],
          storyFlags: useAdeStore.getState().storyFlags || {},
          folioCharacter: activeOperative,
          guidanceGems: typeof getActiveGemsText === 'function' ? getActiveGemsText() : 'Sci-Fi Action',
          operatorSafe: isOperatorSafe,
          excludeGmSecrets: isOperatorSafe,
          perspectiveMode
        },
        tierKey: selectedLodTier
      });

      const logEntry = {
        id: `epi_${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        target: epistemicTargetName || (epistemicTargetType === 'npc' ? 'Interrogated NPC' : epistemicTargetType === 'terminal' ? 'Security Terminal' : 'Investigated Artifact'),
        targetType: epistemicTargetType,
        query: epistemicQuery,
        checkSummary: check.diceSummary?.formula || check.systemIntent,
        systemIntent: check.systemIntent,
        isSuccess: check.systemIntent === 'EXECUTE_SUCCESS' || check.systemIntent === 'CRITICAL_TRIUMPH',
        answer: response
      };

      setEpistemicFeed(prev => [logEntry, ...prev]);
      setEpistemicQuery('');

      if (check.systemIntent === 'CRITICAL_TRIUMPH') {
        useAdeStore.getState().setStoryFlag('epistemic_breakthrough', true, 'scenario', activeScenario?.id);
      } else if (check.systemIntent === 'CRITICAL_FUMBLE') {
        useAdeStore.getState().setStoryFlag('investigation_compromised', true, 'scenario', activeScenario?.id);
      }

      AudioService.playTerminalBeep(1300, 0.06);
    } catch (e) {
      console.warn('Epistemic interrogation failed:', e);
      showToast('Epistemic interrogation query failed');
    } finally {
      setIsEpistemicSubmitting(false);
    }
  };

  const handleCommitToStoryWeaver = () => {
    if (isStoryReadOnly) {
      showToast('Read-only story: cannot commit beats to Story Weaver.');
      return;
    }
    if (beats.length === 0 || !activeScenario?.id) return;
    const beatTexts = beats.map(b => `<p><strong>[Beat #${b.beatIndex} - ${b.protagonistName}]:</strong> ${b.text}</p>`).join('');
    const existing = activeScenario.content || '';
    const merged = existing ? `${existing}<br/><hr/><h3>Interactive Play Beats Log:</h3>${beatTexts}` : beatTexts;

    if (typeof updateStory === 'function') {
      updateStory(activeScenario.id, { content: merged });
      AudioService.playTerminalBeep(1300, 0.08);
      showToast(`✓ Committed ${beats.length} beats into Story Weaver for "${activeScenario.title}"!`);
    }
  };

  const handleExportMarkdown = () => {
    const md = exportSessionMarkdown({
      id: currentSessionId,
      activeScenarioTitle: activeScenario?.title,
      partyMode,
      mode: directorMode,
      operatives,
      activeModifiers,
      beats,
      createdAt: new Date().toISOString()
    }, activeScenario);

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(activeScenario?.title || 'interactive-session').toLowerCase().replace(/\s+/g, '-')}-transcript.md`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('✓ Exported Markdown Transcript');
  };

  const handleResetSession = async () => {
    const confirmed = await showConfirm({
      title: 'Reset Interactive Session',
      message: 'Reset interactive story timeline beats for this scenario?',
      confirmText: 'Reset Session',
      danger: true
    });
    if (confirmed) {
      setBeats([]);
      setActiveStreamingText('');
      setSkillCheckRoll(null);
      AudioService.playTerminalBeep(700, 0.04);
    }
  };

  const activeBeat = beats.length > 0 ? beats[beats.length - 1] : null;
  const openingProse = useMemo(
    () => formatOpeningProse(activeScenario, isOperatorSafe),
    [activeScenario, isOperatorSafe]
  );

  // Popover state for streamlined single-row header menus
  const [isOperativeMenuOpen, setIsOperativeMenuOpen] = useState(false);
  const [isOptionsMenuOpen, setIsOptionsMenuOpen] = useState(false);
  const operativeMenuRef = useRef(null);
  const optionsMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (operativeMenuRef.current && !operativeMenuRef.current.contains(e.target)) {
        setIsOperativeMenuOpen(false);
      }
      if (optionsMenuRef.current && !optionsMenuRef.current.contains(e.target)) {
        setIsOptionsMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', handleClickOutside, true);
    return () => window.removeEventListener('pointerdown', handleClickOutside, true);
  }, []);

  const vramTelemetry = calculateVramTelemetry(selectedLodTier);

  const activeVitals = activeOperative?.vitals || {};
  const poolLabel = activeOperative?.isSynthetic ? 'STR' : 'VIT';
  const poolVal = activeOperative?.isSynthetic
    ? (activeVitals.structure ?? 0)
    : (activeVitals.vitality ?? activeVitals.health ?? 0);
  const poolMax = activeOperative?.isSynthetic
    ? (activeVitals.maxStructure ?? 60)
    : (activeVitals.maxVitality ?? activeVitals.maxHealth ?? 30);

  return (
    <div className="flex-1 flex flex-col h-full w-full overflow-hidden bg-[#080c14] font-mono select-none">
      {/* ── STREAMLINED SINGLE-ROW STORY ENGINE HEADER ── */}
      <div className="px-4 py-2 border-b border-slate-800/90 bg-slate-950/90 flex items-center justify-between gap-2 shrink-0 flex-wrap text-xs z-30 relative">
        {/* Left Cluster: Mode Pulldown + Scenario Select + Operator & Party */}
        <div className="flex items-center gap-2 flex-wrap min-w-0">
          {modePulldown}

          {allFoundryScenarios.length > 0 && (
            <select
              aria-label="Active Scenario"
              value={activeScenario?.id || ''}
              onChange={(e) => {
                const val = e.target.value;
                setSelectedScenarioId(val);
                if (typeof onSelectScenario === 'function') onSelectScenario(val);
                if (typeof setActiveScenarioId === 'function') setActiveScenarioId(val);
              }}
              className="max-w-[200px] sm:max-w-[240px] bg-slate-900 border border-slate-700/80 hover:border-cyan-500/50 text-cyan-200 font-bold text-xs rounded-xl px-2.5 py-1 outline-none cursor-pointer truncate"
            >
              {allFoundryScenarios.map(s => (
                <option key={s.id} value={s.id} className="bg-slate-950 text-slate-100">
                  {s.title || 'Untitled Scenario'}
                </option>
              ))}
            </select>
          )}

          {/* Operator, Party & Authority Popover */}
          <div className="relative" ref={operativeMenuRef}>
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1000, 0.02);
                setIsOptionsMenuOpen(false);
                setIsOperativeMenuOpen(prev => !prev);
              }}
              className="px-2.5 py-1 bg-slate-900 hover:bg-slate-850 text-slate-200 border border-slate-700/80 hover:border-cyan-500/50 rounded-xl text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
              title="Select Active Operator, Solo/Squad Party Mode & Architect Director Role"
            >
              {partyMode === 'group' ? <Users size={12} className="text-purple-400 shrink-0" /> : <User size={12} className="text-cyan-400 shrink-0" />}
              <span className="max-w-[110px] sm:max-w-[140px] truncate text-slate-100">
                {activeOperative?.name || 'Operator'}
              </span>
              <span className={`text-[9px] px-1.5 py-0.2 rounded uppercase font-extrabold ${
                partyMode === 'group'
                  ? 'bg-purple-950/90 text-purple-300 border border-purple-500/40'
                  : 'bg-cyan-950/90 text-cyan-300 border border-cyan-500/40'
              }`}>
                {partyMode === 'group' ? 'Squad' : 'Solo'}
              </span>
              {directorMode === 'director' && (
                <span className="text-[9px] px-1 py-0.2 rounded bg-rose-950 text-rose-300 border border-rose-500/50 uppercase font-extrabold">
                  GM
                </span>
              )}
              <ChevronDown size={11} className={`text-slate-400 transition-transform duration-150 ${isOperativeMenuOpen ? 'rotate-180 text-cyan-400' : ''}`} />
            </button>

            {isOperativeMenuOpen && (
              <div className="absolute left-0 mt-1.5 w-72 bg-[#0b101b] border border-cyan-500/40 rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.95)] p-3 z-[130] text-xs font-mono space-y-3 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider flex items-center gap-1.5">
                    <Database size={11} />
                    <span>Operator Database</span>
                  </label>
                  <select
                    value={selectedOperativeId}
                    onChange={(e) => setSelectedOperativeId(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 hover:border-cyan-500/50 text-slate-100 font-bold text-xs rounded-lg px-2 py-1.5 outline-none cursor-pointer"
                  >
                    {allDatabasePersonas.map(p => (
                      <option key={p.id} value={p.id} className="bg-slate-950 text-slate-100">
                        {p.name} [{p.sourceLabel}]
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1 pt-2 border-t border-slate-800/80">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                    Party Formation
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPartyMode('solo')}
                      className={`py-1.5 px-2 rounded-lg font-bold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                        partyMode === 'solo'
                          ? 'bg-cyan-950 text-cyan-300 border-cyan-500/60 shadow-xs'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <User size={11} />
                      <span>Solo Operator</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPartyMode('group');
                        if (operatives.length < 2 && allDatabasePersonas.length > 1) {
                          setOperatives(allDatabasePersonas.slice(0, 3));
                        }
                      }}
                      className={`py-1.5 px-2 rounded-lg font-bold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                        partyMode === 'group'
                          ? 'bg-purple-950 text-purple-300 border-purple-500/60 shadow-xs'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <Users size={11} />
                      <span>Fireteam Squad</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-1 pt-2 border-t border-slate-800/80">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                    Session Authority Mode
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setDirectorMode('solo')}
                      className={`py-1.5 px-2 rounded-lg font-bold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                        directorMode === 'solo'
                          ? 'bg-cyan-950 text-cyan-300 border-cyan-500/60'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <Play size={10} />
                      <span>Solo Play</span>
                    </button>
                    <button
                      type="button"
                      disabled={isOperatorSafe}
                      onClick={() => {
                        if (!isOperatorSafe) setDirectorMode('director');
                      }}
                      className={`py-1.5 px-2 rounded-lg font-bold flex items-center justify-center gap-1.5 border transition-all ${
                        isOperatorSafe
                          ? 'bg-slate-950 border-slate-800/60 text-slate-600 cursor-not-allowed opacity-50'
                          : directorMode === 'director'
                            ? 'bg-rose-950 text-rose-300 border-rose-500/60 cursor-pointer'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white cursor-pointer'
                      }`}
                      title={isOperatorSafe ? 'Locked in Operator Safe Mode' : 'Switch to Architect Director mode'}
                    >
                      <Radio size={11} />
                      <span>Architect Director</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Cluster: Reading Mode (Story | Book) + Sessions + Options */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* 2-Button Text Reading Mode Switcher */}
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setReadingMode('story')}
              className={`px-2.5 py-0.5 rounded-lg font-bold flex items-center gap-1 transition-all cursor-pointer ${
                readingMode === 'story'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/60 shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Interactive Story Feed"
            >
              <Play size={11} />
              <span>Story</span>
            </button>
            <button
              type="button"
              onClick={() => setReadingMode('book')}
              className={`px-2.5 py-0.5 rounded-lg font-bold flex items-center gap-1 transition-all cursor-pointer ${
                readingMode === 'book'
                  ? 'bg-amber-950 text-amber-300 border border-amber-500/60 shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Interactive Book Mode (Typographical reader with Lorebook margin dossiers)"
            >
              <BookOpen size={11} />
              <span>Book</span>
            </button>
          </div>

          {/* Saved Interactive Sessions Drawer Trigger */}
          <button
            type="button"
            onClick={() => {
              setIsOperativeMenuOpen(false);
              setIsOptionsMenuOpen(false);
              setIsSessionsDrawerOpen(prev => !prev);
            }}
            className={`px-2.5 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
              isSessionsDrawerOpen
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/60'
                : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
            }`}
            title="Manage Saved Interactive Play Sessions (Resume, Fork Checkpoint, Delete)"
          >
            <History size={12} className="text-emerald-400" />
            <span>Sessions ({savedSessions.length})</span>
          </button>

          {/* Compact Secondary Options Popover */}
          <div className="relative" ref={optionsMenuRef}>
            <button
              type="button"
              aria-label="Story & Session Options"
              title="Story & Session Options"
              onClick={() => {
                AudioService.playTerminalBeep(1000, 0.02);
                setIsOperativeMenuOpen(false);
                setIsOptionsMenuOpen(prev => !prev);
              }}
              className={`px-2.5 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                isOptionsMenuOpen
                  ? 'bg-cyan-950/80 text-cyan-200 border-cyan-500/60'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
            >
              <SlidersHorizontal size={12} className="text-cyan-400" />
              <span className="hidden sm:inline">Options</span>
            </button>

            {isOptionsMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-80 bg-[#0b101b] border border-cyan-500/40 rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.95)] p-3 z-[130] text-xs font-mono space-y-3 animate-in fade-in slide-in-from-top-2 duration-150">
                {/* Ambient Audio */}
                <button
                  type="button"
                  onClick={handleToggleAmbientAudio}
                  className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-800 text-slate-200 cursor-pointer transition-colors"
                >
                  <span className="flex items-center gap-2 font-bold">
                    {isAmbientDroneActive ? <Volume2 size={13} className="text-cyan-400" /> : <VolumeX size={13} className="text-slate-400" />}
                    <span>Ambient Audio</span>
                  </span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                    isAmbientDroneActive ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40' : 'bg-slate-950 text-slate-400'
                  }`}>
                    {isAmbientDroneActive ? 'On' : 'Off'}
                  </span>
                </button>

                {/* Inference LOD Tiering */}
                <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                  <label className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider flex items-center gap-1.5">
                    <Cpu size={11} />
                    <span>Inference LOD Tiering</span>
                  </label>
                  <select
                    value={selectedLodTier}
                    onChange={(e) => setSelectedLodTier(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 hover:border-cyan-500/50 text-slate-100 text-xs rounded-lg px-2 py-1.5 outline-none cursor-pointer"
                  >
                    <option value="auto" className="bg-slate-950 text-slate-100">Auto LOD (Adaptive)</option>
                    <option value="tier1_hero" className="bg-slate-950 text-slate-100">LOD-1: 8B Q4_K_M (Hero/Boss)</option>
                    <option value="tier2_tactical" className="bg-slate-950 text-slate-100">LOD-2: 3B Q4_K_M (Tactical)</option>
                    <option value="tier3_ambient" className="bg-slate-950 text-slate-100">LOD-3: 1B Q4_K_M (Ambient)</option>
                  </select>
                  <div className="text-[10px] px-2 py-1 rounded-lg bg-cyan-950/60 border border-cyan-800/50 text-cyan-300 flex items-center justify-between">
                    <span>{vramTelemetry.badge}</span>
                    <span>{vramTelemetry.fits8GbVram ? '✓ Fits 8GB' : 'High VRAM'} • ~{vramTelemetry.gqaSavingsMb}MB saved</span>
                  </div>
                </div>

                {/* Session Transcript & Commit Actions */}
                <div className="space-y-1 pt-2 border-t border-slate-800/80">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                    Session &amp; Transcript Actions
                  </span>
                  <button
                    type="button"
                    disabled={beats.length === 0 || isStoryReadOnly}
                    onClick={() => {
                      setIsOptionsMenuOpen(false);
                      handleCommitToStoryWeaver();
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-cyan-950/60 text-cyan-300 disabled:opacity-40 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <FileText size={12} />
                    <span>Commit Beats to Story Weaver</span>
                  </button>
                  <button
                    type="button"
                    disabled={beats.length === 0}
                    onClick={() => {
                      setIsOptionsMenuOpen(false);
                      handleExportMarkdown();
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-800 text-slate-200 disabled:opacity-40 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Download size={12} className="text-amber-400" />
                    <span>Export Session Markdown (.md)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOptionsMenuOpen(false);
                      handleResetSession();
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-red-950/60 text-red-400 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <RotateCcw size={12} />
                    <span>Reset Timeline Beats</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── ON-DEMAND COLLAPSIBLE OPERATOR STATUS & MODIFIERS STRIP ── */}
      <details className="group border-b border-slate-800/90 bg-[#0b101c] shrink-0 text-xs font-mono">
        <summary className="px-4 py-1.5 flex items-center justify-between gap-3 cursor-pointer list-none hover:bg-slate-900/60 transition-colors">
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap min-w-0">
            {activeOperative ? (
              <>
                <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-rose-300 font-bold text-[10px]">
                  HP {activeVitals.health ?? 0}/{activeVitals.maxHealth ?? 30}
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-300 font-bold text-[10px]">
                  SHD {activeVitals.shields ?? 0}/{activeVitals.maxShields ?? 15}
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-amber-300 font-bold text-[10px]">
                  {poolLabel} {poolVal}/{poolMax}
                </span>
              </>
            ) : (
              <span className="text-[10px] text-slate-400">No active operator</span>
            )}
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 text-[10px]">
              Modifiers ({activeModifiers.length})
            </span>
          </div>
          <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 group-open:text-cyan-300 shrink-0">
            <span>Vitals &amp; Modifiers</span>
            <ChevronDown size={12} className="transition-transform duration-150 group-open:rotate-180" />
          </span>
        </summary>

        <div className="border-t border-slate-800/80">
          <FireteamVitalsBar
            partyMode={partyMode}
            operatives={operatives}
            activeOperativeId={activeOperativeId}
            onSelectActiveOperative={setActiveOperativeId}
            onUpdateOperativeVitals={handleUpdateOperativeVitals}
            isFolioLinked={activeOperative?.sourceType === 'folio'}
          />
          <ActiveModifiersPillBar
            activeModifiers={activeModifiers}
            onAddModifier={handleAddModifier}
            onRemoveModifier={handleRemoveModifier}
            availableDatabaseModifiers={availableDatabaseModifiers}
            folioCharacter={characterData}
          />
        </div>
      </details>

      {/* Toast Alert */}
      {toastMessage && (
        <div className="absolute top-24 right-6 z-50 bg-slate-900 border border-cyan-500 text-cyan-200 text-xs px-3 py-1.5 rounded-xl shadow-2xl animate-in fade-in">
          {toastMessage}
        </div>
      )}

      {/* ── MAIN TEXT STORY ENGINE VIEWPORT ── */}
      <div className="flex-1 flex overflow-hidden min-h-0 w-full relative">
        {readingMode === 'book' ? (
          <InteractiveBookView
            activeScenario={activeScenario}
            beats={beats}
            activeStreamingText={activeStreamingText}
            isGenerating={isGenerating}
            activeOperative={activeOperative}
            skillCheckRoll={skillCheckRoll}
            onAdvanceBeat={handleAdvanceBeat}
            onRollCheck={handleRollCheck}
            onSpeakBeat={handleSpeakBeat}
            isSpeakingBeatId={isSpeakingBeatId}
            onOpenLorebookDossier={handleOpenLorebookDossier}
            customActionInput={customActionInput}
            setCustomActionInput={setCustomActionInput}
            preAuthoredBranches={preAuthoredBranches}
            isEpistemicConsoleOpen={isEpistemicConsoleOpen}
            setIsEpistemicConsoleOpen={setIsEpistemicConsoleOpen}
            epistemicTargetType={epistemicTargetType}
            setEpistemicTargetType={setEpistemicTargetType}
            epistemicTargetName={epistemicTargetName}
            setEpistemicTargetName={setEpistemicTargetName}
            epistemicQuery={epistemicQuery}
            setEpistemicQuery={setEpistemicQuery}
            epistemicFeed={epistemicFeed}
            isEpistemicSubmitting={isEpistemicSubmitting}
            handleExecuteEpistemicInterrogation={handleExecuteEpistemicInterrogation}
          />
        ) : (
          <div className="h-full w-full flex flex-col overflow-hidden bg-[#090d16]">
            {/* Scrollable Centered Story Log */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-5 scrollbar-thin">
              <div className="max-w-3xl mx-auto w-full space-y-5">
                {/* Empty Timeline: Clean Opening Scene Briefing */}
                {beats.length === 0 && !activeStreamingText && !isGenerating && (
                  <div className="bg-slate-900/75 border border-slate-800/90 rounded-2xl p-6 sm:p-8 space-y-4 shadow-lg">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2 text-cyan-400 text-[11px] font-bold uppercase tracking-wider">
                        <Compass size={15} />
                        <span>Opening Scene Briefing</span>
                      </div>
                      {activeScenario?.type && (
                        <span className="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-700 text-slate-300 text-[10px] font-bold uppercase">
                          {activeScenario.type}
                        </span>
                      )}
                    </div>

                    <h2 className="text-lg sm:text-xl font-bold text-slate-100 font-sans tracking-tight">
                      {activeScenario?.title || 'Interactive Scenario'}
                    </h2>

                    <p className="text-[15px] leading-7 font-sans text-slate-300 whitespace-pre-line select-text">
                      {openingProse || 'No read-aloud briefing authored yet. Begin the scene or declare an operator action below to start the story.'}
                    </p>

                    <div className="pt-2 flex items-center gap-3 flex-wrap">
                      <button
                        type="button"
                        disabled={isStoryReadOnly || isGenerating}
                        onClick={() =>
                          handleAdvanceBeat(
                            `Begin the scene: ${activeScenario?.title || 'Assess the situation and take stock of the surroundings.'}`
                          )
                        }
                        className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Play size={13} />
                        <span>Begin Scene</span>
                      </button>
                      <span className="text-[11px] text-slate-500 font-sans">
                        Or enter a custom action in the composer below.
                      </span>
                    </div>
                  </div>
                )}

                {/* Story Beats Feed */}
                {beats.map((beat) => (
                  <article
                    key={beat.id}
                    className="bg-slate-900/70 border border-slate-800/90 rounded-2xl p-5 space-y-3 shadow-sm"
                  >
                    <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800/70 pb-2">
                      <span className="font-bold text-cyan-300 uppercase tracking-wider">
                        Beat #{beat.beatIndex} · {beat.protagonistName}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleSpeakBeat(beat.id, beat.text)}
                          className={`hover:text-cyan-300 transition-colors p-0.5 rounded cursor-pointer ${
                            isSpeakingBeatId === beat.id ? 'text-cyan-400 animate-pulse' : 'text-slate-500'
                          }`}
                          title="Narrate Beat Aloud (TTS)"
                        >
                          <Volume2 size={13} />
                        </button>
                        <span>{beat.timestamp}</span>
                      </div>
                    </div>

                    <div className="text-[15px] leading-7 font-sans text-slate-100 select-text">
                      <ChatParser text={beat.text} onLinkClick={handleChatWikiLinkClick} />
                    </div>

                    {/* Compact Single-Row Mechanical Outcome Pill Bar */}
                    {beat.mandate && (
                      <div className="flex items-center flex-wrap gap-1.5 pt-1 text-[10px]">
                        <span
                          className={`px-2 py-0.5 rounded-md font-bold uppercase tracking-wider border ${
                            beat.mandate.systemIntent === 'CRITICAL_TRIUMPH'
                              ? 'bg-emerald-950/90 text-emerald-300 border-emerald-500/60'
                              : beat.mandate.systemIntent === 'EXECUTE_SUCCESS'
                                ? 'bg-cyan-950/90 text-cyan-300 border-cyan-600/60'
                                : beat.mandate.systemIntent === 'REFUSE_ACTION'
                                  ? 'bg-amber-950/90 text-amber-300 border-amber-600/60'
                                  : beat.mandate.systemIntent === 'CRITICAL_FUMBLE'
                                    ? 'bg-red-950/90 text-red-300 border-red-600/60'
                                    : 'bg-rose-950/90 text-rose-300 border-rose-800/60'
                          }`}
                        >
                          ⚙️ {beat.mandate.systemIntent}
                        </span>

                        {beat.mandate.diceSummary?.formula && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-slate-400">
                            🎲 {beat.mandate.diceSummary.formula}
                          </span>
                        )}

                        {beat.mandate.mechanicalOutcomes?.shieldsDelta !== undefined &&
                          beat.mandate.mechanicalOutcomes.shieldsDelta !== 0 && (
                            <span className="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-cyan-300">
                              Shields {beat.mandate.mechanicalOutcomes.shieldsDelta > 0 ? '+' : ''}
                              {beat.mandate.mechanicalOutcomes.shieldsDelta}
                            </span>
                          )}

                        {beat.mandate.mechanicalOutcomes?.damageDealt !== undefined &&
                          beat.mandate.mechanicalOutcomes.damageDealt !== 0 && (
                            <span className="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-rose-300">
                              Damage {beat.mandate.mechanicalOutcomes.damageDealt}
                            </span>
                          )}

                        {beat.mandate.mechanicalOutcomes?.conditionsApplied?.map((cond) => (
                          <span key={cond} className="px-2 py-0.5 rounded-md bg-red-950/80 border border-red-800 text-red-300">
                            + {cond}
                          </span>
                        ))}

                        {beat.mandate.mechanicalOutcomes?.bulkheadToggled && (
                          <span className="px-2 py-0.5 rounded-md bg-emerald-950/80 border border-emerald-800 text-emerald-300">
                            Bulkhead: {beat.mandate.mechanicalOutcomes.bulkheadToggled.state}
                          </span>
                        )}

                        {beat.mandate.mechanicalOutcomes?.alarmRaised && (
                          <span className="px-2 py-0.5 rounded-md bg-amber-950/80 border border-amber-800 text-amber-300">
                            Security Alert Raised
                          </span>
                        )}
                      </div>
                    )}

                    {/* Clickable Lorebook Reference Chips */}
                    {beat.injectedLore && beat.injectedLore.length > 0 && (
                      <div className="flex items-center gap-1.5 flex-wrap pt-1 text-[10px]">
                        <span className="text-cyan-400 font-bold flex items-center gap-1">
                          <Bookmark size={10} />
                          <span>Lore:</span>
                        </span>
                        {beat.injectedLore.map(entry => (
                          <button
                            key={entry.id}
                            type="button"
                            onClick={() => handleOpenLorebookDossier(entry)}
                            className={`px-2 py-0.5 rounded-lg border text-[10px] font-bold flex items-center gap-1 cursor-pointer hover:scale-105 transition-all shadow-xs ${getTypePillStyle(entry.type)}`}
                            title={`Inspect ${entry.title} (${entry.triggerMatched || 'Matched Lore'})`}
                          >
                            <span>🏷️ {entry.title}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Player Action Echo */}
                    {beat.gate?.chosenOption && (
                      <div className="pt-2 border-t border-slate-800/70 flex items-center justify-between flex-wrap gap-2 text-[11px] text-cyan-300">
                        <span className="font-semibold flex items-center gap-1.5">
                          <ArrowRight size={12} className="text-cyan-400 shrink-0" />
                          <span>{beat.gate.chosenOption}</span>
                        </span>
                        {beat.gate.checkResult && (
                          <span className="text-[10px] text-amber-300">🎲 {beat.gate.checkResult}</span>
                        )}
                      </div>
                    )}
                  </article>
                ))}

                {/* Streaming Active Beat */}
                {activeStreamingText && (
                  <div className="bg-slate-900/90 border border-cyan-500/60 rounded-2xl p-5 shadow-[0_0_20px_rgba(6,182,212,0.15)] animate-in fade-in">
                    <div className="flex items-center justify-between text-[10px] text-cyan-400 mb-2 font-bold uppercase">
                      <span>Synthesizing Beat #{beats.length + 1}...</span>
                      <Loader2 size={12} className="animate-spin" />
                    </div>
                    <div className="text-slate-100 text-[15px] leading-7 font-sans select-text whitespace-pre-wrap">
                      <ChatParser text={activeStreamingText} onLinkClick={handleChatWikiLinkClick} />
                    </div>
                  </div>
                )}

                <div ref={endOfBeatsRef} />
              </div>
            </div>

            {/* Pinned Bottom Action Composer */}
            <div className="border-t border-slate-800/90 bg-slate-950/95 px-4 sm:px-6 py-3 shrink-0 shadow-2xl">
              <div className="max-w-3xl mx-auto space-y-2.5">
                {/* Canonical Story Branches */}
                {preAuthoredBranches.length > 0 && (
                  <div className="flex items-center gap-1.5 flex-wrap pb-2 border-b border-slate-800/80">
                    <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider flex items-center gap-1 mr-1">
                      <GitBranch size={11} />
                      <span>Branches:</span>
                    </span>
                    {preAuthoredBranches.map(branch => {
                      const isLocked = branch.conditionMet === false;
                      return (
                        <button
                          key={branch.id}
                          type="button"
                          disabled={isGenerating || isLocked}
                          title={isLocked ? `Locked by condition: ${branch.condition}` : branch.text}
                          onClick={() => handleAdvanceBeat(branch.text, branch.targetScenarioId)}
                          className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 transition-all disabled:opacity-50 ${
                            isLocked
                              ? 'bg-slate-900 border-slate-700 text-slate-400 cursor-not-allowed'
                              : 'bg-purple-950/70 hover:bg-purple-900 border-purple-500/50 text-purple-200 cursor-pointer'
                          }`}
                        >
                          <ChevronRight size={11} className="text-purple-400" />
                          <span>{branch.text}</span>
                          {isLocked && branch.condition && (
                            <span className="text-[9px] text-amber-300 ml-1">🔒 {branch.condition}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Roll Telemetry Pill */}
                {skillCheckRoll && (
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded font-mono border flex items-center gap-1.5 ${
                        skillCheckRoll.isSuccess
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50 shadow-sm'
                          : 'bg-rose-950 text-rose-300 border-rose-500/50'
                      }`}
                    >
                      <span>{skillCheckRoll.formula} ➔ {skillCheckRoll.tierLabel}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSkillCheckRoll(null)}
                      aria-label="Clear roll result"
                      className="text-[10px] text-slate-400 hover:text-white px-1 cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                )}

                {/* Decision Choices */}
                {activeBeat?.gate?.options && activeBeat.gate.options.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {activeBeat.gate.options.map((opt, i) => (
                      <div
                        key={opt.id || i}
                        role="group"
                        className={`p-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-850 hover:border-cyan-500/60 border border-slate-800 text-left transition-all flex flex-col justify-between gap-1.5 shadow-sm ${
                          isGenerating ? 'opacity-50 pointer-events-none' : ''
                        }`}
                      >
                        <button
                          type="button"
                          disabled={isGenerating}
                          onClick={() => handleAdvanceBeat(opt.text)}
                          className="flex items-start gap-1.5 text-left w-full cursor-pointer"
                        >
                          <span className="text-[9px] font-bold text-cyan-400 bg-cyan-950 px-1 py-0.2 rounded border border-cyan-500/30 shrink-0">
                            #{i + 1}
                          </span>
                          <span className="text-xs font-sans text-slate-200 hover:text-cyan-300 leading-snug">
                            {opt.text}
                          </span>
                        </button>

                        {(opt.skillCheck || opt.skill) && (() => {
                          const optSkill = opt.skillCheck || opt.skill;
                          const dcMatch = String(optSkill).match(/(?:CR|DC)\s*(\d+)/i);
                          const parsedDc = dcMatch ? parseInt(dcMatch[1], 10) : 12;
                          return (
                            <div className="flex items-center justify-between text-[10px] text-amber-300/90 pt-1 border-t border-slate-800/80">
                              <span className="truncate">{optSkill}</span>
                              <button
                                type="button"
                                disabled={isGenerating}
                                onClick={() => handleRollCheck(optSkill, parsedDc)}
                                className="px-1.5 py-0.2 bg-amber-950/80 hover:bg-amber-900 border border-amber-500/40 text-amber-300 rounded text-[9px] font-bold uppercase transition-colors shrink-0 ml-1 cursor-pointer"
                                title="Roll Canonical 2d10 with Operator Sub-Attributes & Active Modifiers"
                              >
                                🎲 2d10
                              </button>
                            </div>
                          );
                        })()}
                      </div>
                    ))}
                  </div>
                )}

                {/* On-Demand Epistemic Interrogation & Deduction Console */}
                {isEpistemicConsoleOpen && (
                  <div className="p-3 bg-slate-900/95 border border-amber-500/50 rounded-xl space-y-2 text-xs animate-in fade-in">
                    <div className="flex items-center justify-between text-xs flex-wrap gap-2">
                      <span className="font-bold text-amber-300 flex items-center gap-1.5">
                        <Brain size={13} className="text-amber-400" />
                        <span>Epistemic Interrogation &amp; Deduction</span>
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setEpistemicTargetType('npc')}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${epistemicTargetType === 'npc' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                        >
                          NPC
                        </button>
                        <button
                          type="button"
                          onClick={() => setEpistemicTargetType('terminal')}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${epistemicTargetType === 'terminal' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                        >
                          Terminal
                        </button>
                        <button
                          type="button"
                          onClick={() => setEpistemicTargetType('artifact')}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${epistemicTargetType === 'artifact' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                        >
                          Artifact
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={epistemicTargetName}
                        onChange={e => setEpistemicTargetName(e.target.value)}
                        placeholder={
                          epistemicTargetType === 'npc'
                            ? 'Target NPC...'
                            : epistemicTargetType === 'terminal'
                              ? 'Terminal ID...'
                              : 'Clue Object...'
                        }
                        className="w-1/3 bg-slate-950 border border-slate-700 text-slate-200 text-xs px-2.5 py-1.5 rounded-lg outline-none focus:border-amber-400"
                      />
                      <input
                        type="text"
                        value={epistemicQuery}
                        onChange={e => setEpistemicQuery(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter') handleExecuteEpistemicInterrogation(); }}
                        placeholder="Ask epistemic question..."
                        className="flex-1 bg-slate-950 border border-slate-700 text-slate-200 text-xs px-2.5 py-1.5 rounded-lg outline-none focus:border-amber-400"
                      />
                      <button
                        type="button"
                        disabled={isEpistemicSubmitting || !epistemicQuery.trim()}
                        onClick={handleExecuteEpistemicInterrogation}
                        className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-slate-950 text-xs font-bold rounded-lg uppercase tracking-wider flex items-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        {isEpistemicSubmitting ? <Loader2 size={12} className="animate-spin" /> : <MessageSquare size={12} />}
                        <span>Inquire</span>
                      </button>
                    </div>

                    {epistemicFeed.length > 0 && (
                      <div className="max-h-36 overflow-y-auto space-y-1.5 pt-1.5 border-t border-slate-800 text-[11px] scrollbar-thin">
                        {epistemicFeed.slice(0, 3).map(entry => (
                          <div key={entry.id} className="p-2 rounded bg-slate-950/80 border border-slate-800 space-y-0.5">
                            <div className="flex items-center justify-between text-[10px]">
                              <span className="font-bold text-amber-300">Target: {entry.target}</span>
                              <span className={`px-1 py-0.2 rounded font-mono ${entry.isSuccess ? 'bg-emerald-950 text-emerald-300' : 'bg-rose-950 text-rose-300'}`}>
                                {entry.systemIntent}
                              </span>
                            </div>
                            <div className="text-slate-400 italic">"{entry.query}"</div>
                            <div className="text-slate-200 font-sans">{entry.answer}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Primary Input Row */}
                <div className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={customActionInput}
                    onChange={e => setCustomActionInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') handleAdvanceBeat(); }}
                    disabled={isGenerating}
                    placeholder="Declare operator action..."
                    className="flex-1 bg-slate-900 border border-slate-700 text-slate-100 text-xs px-3 py-2 rounded-xl outline-none focus:border-cyan-400 placeholder-slate-500"
                  />
                  <button
                    type="button"
                    onClick={() => setIsEpistemicConsoleOpen(prev => !prev)}
                    className={`px-2.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                      isEpistemicConsoleOpen
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/60'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                    }`}
                    title="Toggle Epistemic Interrogation & Deduction Console"
                  >
                    <Brain size={13} className="text-amber-400" />
                    <span className="hidden sm:inline">Interrogate</span>
                  </button>
                  <button
                    type="button"
                    disabled={isGenerating || !customActionInput.trim()}
                    onClick={() => handleAdvanceBeat()}
                    className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl uppercase tracking-wider transition-all shadow-md flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shrink-0"
                  >
                    <Send size={12} />
                    <span>Act</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Saved Sessions & Checkpoint Fork Drawer */}
      {isSessionsDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
          onClick={() => setIsSessionsDrawerOpen(false)}
        >
          <div
            className="w-full max-w-md h-full bg-[#0b101b] border-l border-emerald-500/40 shadow-2xl flex flex-col p-4 space-y-3 font-mono text-xs"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2 text-emerald-300 font-bold uppercase tracking-wider">
                <History size={14} />
                <span>Saved Play Sessions ({savedSessions.length})</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCreateNewSession}
                  className="px-2.5 py-1 rounded-lg bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/50 text-emerald-200 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Plus size={12} />
                  <span>New Session</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsSessionsDrawerOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {savedSessions.length === 0 ? (
                <div className="text-center py-8 text-slate-500 space-y-2">
                  <p>No saved interactive sessions yet.</p>
                  <p className="text-[10px]">Advance a story beat or click New Session above to create a checkpoint.</p>
                </div>
              ) : (
                savedSessions.map((sess) => {
                  const isCurrent = sess.id === currentSessionId;
                  const beatCount = Array.isArray(sess.beats) ? sess.beats.length : 0;
                  return (
                    <div
                      key={sess.id}
                      className={`p-3 rounded-xl border space-y-2 ${
                        isCurrent
                          ? 'bg-emerald-950/30 border-emerald-500/50'
                          : 'bg-slate-900/80 border-slate-800'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-slate-100 font-bold truncate">
                            {sess.activeScenarioTitle || 'Interactive Session'}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {beatCount} {beatCount === 1 ? 'beat' : 'beats'} • {sess.mode === 'director' ? 'Director' : 'Solo'}
                            {isCurrent ? ' • Active' : ''}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <button
                          type="button"
                          onClick={() => handleResumeSession(sess)}
                          className="px-2 py-1 rounded-lg bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-200 font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Play size={10} />
                          <span>Resume</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleForkSession(sess)}
                          className="px-2 py-1 rounded-lg bg-purple-950 hover:bg-purple-900 border border-purple-500/40 text-purple-200 font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Copy size={10} />
                          <span>Fork Checkpoint</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSession(sess.id)}
                          aria-label={`Delete session ${sess.activeScenarioTitle || sess.id}`}
                          className="px-2 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900 border border-rose-500/40 text-rose-300 font-bold flex items-center gap-1 cursor-pointer ml-auto"
                        >
                          <Trash2 size={10} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* Lorebook Dossier Inspector Modal */}
      <LorebookDossierModal
        isOpen={!!selectedLoreEntry}
        onClose={() => setSelectedLoreEntry(null)}
        entry={selectedLoreEntry}
        onNavigateToElement={(elId) => {
          setSelectedLoreEntry(null);
          const match = (elementsCatalog || []).find((e) => e.id === elId);
          handleOpenElementEditor(match || { id: elId });
        }}
        onEditElement={handleOpenElementEditor}
      />

      {/* In-Situ Element Forge Editor Modal */}
      {editingElement && (
        <EditElementModal
          isOpen={!!editingElement}
          element={editingElement}
          onClose={() => setEditingElement(null)}
          onSave={async (saved, options = {}) => {
            const res = await persistAdeElement({
              element: saved,
              elementsCatalog,
              updateSavedElement,
              saveEntry,
              saveCurrentToRoster,
              showToast: (payload) => showToast(typeof payload === 'string' ? payload : (payload?.text || `✓ Saved "${saved?.title || 'element'}"`)),
              isStoryReadOnly: Boolean(isStoryReadOnly),
              fromEditModal: true,
              isAdmin: Boolean(isAdmin),
              activeStoryId: universeState?.id || null
            });
            if (!res) return null;
            if (options?.closeAfter !== false) {
              setEditingElement(null);
            }
            return res;
          }}
          onDelete={(id) => {
            if (isStoryReadOnly) return false;
            if (typeof deleteSavedElement === 'function' && id) {
              deleteSavedElement(id);
              showToast('✓ Deleted element');
            }
            setEditingElement(null);
            return true;
          }}
        />
      )}
    </div>
  );
};

export default InteractiveStoryStudio;
