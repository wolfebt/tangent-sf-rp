import React, { useState, useEffect, useMemo, useRef, Suspense } from 'react';
import {
  Play,
  Send,
  GitBranch,
  Bookmark,
  Download,
  Upload,
  Edit3,
  Check,
  X,
  Volume2,
  VolumeX,
  Shield,
  Sparkles,
  MessageSquare,
  Swords,
  BookOpen,
  Layers,
  Palette,
  Dice5,
  Terminal,
  Cloud
} from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';
import { useFolioIdentity } from '../../context/folio/FolioIdentityContext';
import { useAdeStore } from '../../pages/Foundry/store/adeStore';
import { cloneCampaignWorkingCopies } from '../../services/cronicleService.js';
import { generateContent } from '../../services/aimeService.js';
import { gateAimeGenerationWithBastion } from '../../services/ade/adeEngineBridge.ts';
import { VttEventBus } from '../../utils/vttEventBus';
import { lazyWithRetry } from '../../utils/lazyWithRetry';
import {
  assembleWorkingContext,
  buildPartitionedStoryPrompt
} from '../../engine/story/workingContextAssembler.ts';
import {
  createTurnTree,
  appendTurn,
  editTurnInline,
  createCheckpoint,
  branchFromTurn,
  switchBranch,
  getActiveBranch,
  getActiveTimeline,
  exportSessionToMarkdown,
  exportSessionToJson,
  exportSessionToAimeBundle,
  importSessionBundle
} from '../../engine/story/turnBranchManager.ts';
import {
  createDefaultSceneMeters,
  extractSceneMetersPostTurn,
  parseSceneMetersJsonBlock
} from '../../engine/story/sceneMeterExtractor.ts';
import {
  parseNarrationSyntax,
  prepareTtsSpeechPlan,
  buildHifiSceneAnchor
} from '../../engine/story/narrationSyntaxParser.ts';
import { AudioService } from '../../services/audioService.js';
import WorkingContextDrawer from './WorkingContextDrawer';

const EpistemicPlayPanel = lazyWithRetry(() =>
  import('../../pages/Foundry/StoryModule/workspaces/EpistemicPlayPanel')
);

const PLAY_MODES = [
  { id: 'dialogue', label: 'Dialogue', icon: MessageSquare },
  { id: 'action', label: 'Action', icon: Swords },
  { id: 'story_prose', label: 'Story Prose', icon: BookOpen },
  { id: 'dialogue_action_hybrid', label: 'Hybrid', icon: Sparkles }
];

const HIFI_MODES = [
  { id: 'HI_FI_INK', label: 'HI-FI INK' },
  { id: 'HI_FI_SKETCH', label: 'HI-FI SKETCH' },
  { id: 'HI_FI_CHROMA', label: 'HI-FI CHROMA' }
];

const DEFAULT_GEMS = {
  genre: 'Hard Science Fantasy',
  tone: 'Taut Noir',
  pacing: 'Measured',
  pov: 'Third Person Limited',
  literaryDevices: ['Sensory Grounding', 'Subtext'],
  structure: 'Scene-Sequel'
};

function flattenScenarios(nodes = []) {
  const out = [];
  const walk = (list) => {
    if (!Array.isArray(list)) return;
    for (const n of list) {
      if (!n) continue;
      out.push(n);
      if (Array.isArray(n.children) && n.children.length > 0) walk(n.children);
    }
  };
  walk(nodes);
  return out;
}

function triggerFileDownload(filename, content, mimeType = 'text/plain;charset=utf-8') {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function buildOfflineBastionNarration(outcome, playerInput, playMode) {
  if (!outcome) {
    return `Narrator: [calm] (monitors local telemetry) ${playerInput ? `The scene responds to "${playerInput}" in ${playMode} cadence.` : 'The corridor holds its breath under amber emergency strips.'}`;
  }
  const deltas = outcome.stateDeltas?.length ? outcome.stateDeltas.join(', ') : 'none';
  return `Narrator: [tense] (${outcome.checkType} -> ${outcome.rollResult}) ${outcome.mandate?.narrativeBounds?.prescribedOutcome || `Action resolves as ${outcome.outcome}.`} State deltas locked: ${deltas}.`;
}

export default function DynamicStoryWorkspace({
  activeNode = null,
  onSelectScenario,
  onSwitchView
}) {
  const campaign = useCampaign() || {};
  const {
    universeState = {},
    layerStack = null,
    elementsCatalog = [],
    activeScenarioId,
    setActiveScenarioId,
    saveDynamicStorySession,
    updateCronicle,
    cronicle = null,
    isStoryReadOnly = false
  } = campaign;

  // Read-only Persona Folio bridge (zero writes to global Folio or OmniCortex DBM)
  const folio = useFolioIdentity() || {};
  const folioOperatives = useMemo(() => {
    const list =
      Array.isArray(folio.roster) && folio.roster.length > 0
        ? folio.roster
        : Array.isArray(folio.personaRoster)
          ? folio.personaRoster
          : [];
    const activeDoc = folio.characterData;
    const merged = [...list];
    if (
      activeDoc &&
      typeof activeDoc === 'object' &&
      (activeDoc['character-doc-id'] || activeDoc.id) &&
      !merged.some(
        (op) =>
          (op?.['character-doc-id'] || op?.id) ===
          (activeDoc['character-doc-id'] || activeDoc.id)
      )
    ) {
      merged.unshift(activeDoc);
    }
    return merged.filter(Boolean);
  }, [folio.roster, folio.personaRoster, folio.characterData]);

  const perspectiveMode = useAdeStore((s) => s.perspectiveMode || 'architect');
  const excludeGmSecrets = perspectiveMode === 'operator';
  const campaignId = universeState?.id || 'camp_local_01';
  const campaignTitle = universeState?.projectName || universeState?.title || 'Tangent Campaign';
  const storageKey = `tangent_dynamic_story_${campaignId}`;

  const allScenarios = useMemo(
    () => flattenScenarios(universeState?.scenarios || []),
    [universeState?.scenarios]
  );

  const activeScene = useMemo(() => {
    if (activeNode) return activeNode;
    return (
      allScenarios.find((s) => s.id === activeScenarioId) ||
      allScenarios[0] ||
      null
    );
  }, [activeNode, allScenarios, activeScenarioId]);

  const sessionId = `ds_${campaignId}_${activeScene?.id || 'default'}`;
  const persistedCloudSession = useMemo(() => {
    const map = universeState?.dynamicStorySessions;
    if (!map || typeof map !== 'object') return null;
    return map[sessionId] || map[`ds_${campaignId}`] || null;
  }, [universeState?.dynamicStorySessions, sessionId, campaignId]);

  const initialGuidanceGems = useMemo(() => {
    const rawGems = activeScene?.guidance || universeState?.creativeState?.guidance || {};
    return {
      genre: rawGems.genre || DEFAULT_GEMS.genre,
      tone: rawGems.tone || DEFAULT_GEMS.tone,
      pacing: rawGems.pacing || DEFAULT_GEMS.pacing,
      pov: rawGems.pov || DEFAULT_GEMS.pov,
      literaryDevices: Array.isArray(rawGems.literaryDevices) && rawGems.literaryDevices.length > 0
        ? rawGems.literaryDevices
        : DEFAULT_GEMS.literaryDevices,
      structure: rawGems.structure || DEFAULT_GEMS.structure
    };
  }, [activeScene, universeState?.creativeState?.guidance]);

  // Campaign-local standalone state (zero writes to global DBM or Persona Folio)
  const [workingCopies, setWorkingCopies] = useState(() =>
    Array.isArray(persistedCloudSession?.workingCopyOverrides) &&
    persistedCloudSession.workingCopyOverrides.length > 0
      ? persistedCloudSession.workingCopyOverrides
      : cloneCampaignWorkingCopies(elementsCatalog, campaignTitle)
  );
  const [turnTree, setTurnTree] = useState(() => {
    if (persistedCloudSession?.turnTree?.branches) {
      return persistedCloudSession.turnTree;
    }
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed?.turnTree?.branches) return parsed.turnTree;
        }
      } catch {
        // Ignore storage read errors
      }
    }
    return createTurnTree(campaignId, activeScene?.title || campaignTitle);
  });
  const [sceneMeters, setSceneMeters] = useState(() => {
    if (Array.isArray(persistedCloudSession?.sceneMeters) && persistedCloudSession.sceneMeters.length >= 5) {
      return persistedCloudSession.sceneMeters;
    }
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed?.sceneMeters) && parsed.sceneMeters.length >= 5) {
            return parsed.sceneMeters;
          }
        }
      } catch {
        // Ignore storage read errors
      }
    }
    return createDefaultSceneMeters(activeScene);
  });
  const [stickyState, setStickyState] = useState(() =>
    persistedCloudSession?.stickyState && typeof persistedCloudSession.stickyState === 'object'
      ? persistedCloudSession.stickyState
      : {}
  );
  const [layerFilters, setLayerFilters] = useState({ up: true, side: true, down: true });
  const [guidanceGems, setGuidanceGems] = useState(initialGuidanceGems);
  const [selectedOperativeId, setSelectedOperativeId] = useState('');
  const [isEpistemicOpen, setIsEpistemicOpen] = useState(false);
  const [lastMeterDeltas, setLastMeterDeltas] = useState([]);
  const hasMigratedRef = useRef(false);

  // Sync any newly added catalog items into standalone workingCopies without overwriting local edits
  useEffect(() => {
    const fresh = cloneCampaignWorkingCopies(elementsCatalog, campaignTitle);
    setWorkingCopies((prev) => {
      const existingBySource = new Map(
        prev.map((item) => [item.sourceElementId || item.id, item])
      );
      let changed = prev.length !== fresh.length;
      const merged = [];
      for (const copy of fresh) {
        const key = copy.sourceElementId || copy.id;
        const existing = existingBySource.get(key);
        if (existing) {
          if (
            existing.layerDirection !== copy.layerDirection ||
            existing.sourceLayerId !== copy.sourceLayerId ||
            existing.sourceLayerTitle !== copy.sourceLayerTitle ||
            existing.sourceLayerScale !== copy.sourceLayerScale ||
            existing.sourceLayerRealm !== copy.sourceLayerRealm ||
            existing.layerDistance !== copy.layerDistance ||
            existing.layerPriorityOffset !== copy.layerPriorityOffset
          ) {
            changed = true;
            merged.push({
              ...existing,
              layerDirection: copy.layerDirection,
              sourceLayerId: copy.sourceLayerId,
              sourceLayerTitle: copy.sourceLayerTitle,
              sourceLayerScale: copy.sourceLayerScale,
              sourceLayerRealm: copy.sourceLayerRealm,
              layerDistance: copy.layerDistance,
              layerPriorityOffset: copy.layerPriorityOffset
            });
          } else {
            merged.push(existing);
          }
        } else {
          changed = true;
          merged.push(copy);
        }
      }
      return changed ? merged : prev;
    });
  }, [elementsCatalog, campaignTitle]);

  // Persist campaign-local state safely in localStorage (offline mirror) AND cloud-synced CampaignContext
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(
          storageKey,
          JSON.stringify({
            dbmSyncStatus: 'standalone',
            campaignId,
            sessionId,
            turnTree,
            sceneMeters,
            stickyState
          })
        );
      } catch {
        // Ignore quota errors
      }
    }
  }, [storageKey, campaignId, sessionId, turnTree, sceneMeters, stickyState]);

  // One-time idempotent migration of legacy localStorage state into CampaignContext cloud session
  useEffect(() => {
    if (hasMigratedRef.current || isStoryReadOnly || typeof saveDynamicStorySession !== 'function') return;
    if (persistedCloudSession?.turnTree?.branches) {
      hasMigratedRef.current = true;
      return;
    }
    if (typeof window === 'undefined') return;
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.turnTree?.branches) {
          hasMigratedRef.current = true;
          saveDynamicStorySession({
            id: sessionId,
            storyId: campaignId,
            scenarioId: activeScene?.id || null,
            title: activeScene?.title || campaignTitle,
            turnTree: parsed.turnTree,
            sceneMeters: Array.isArray(parsed.sceneMeters) ? parsed.sceneMeters : sceneMeters,
            stickyState: parsed.stickyState || {},
            workingCopyOverrides: workingCopies,
            dbmSyncStatus: 'standalone',
            updatedAt: new Date().toISOString()
          });
        }
      }
    } catch {
      // Ignore migration parse errors
    }
  }, [isStoryReadOnly, saveDynamicStorySession, persistedCloudSession, storageKey, sessionId, campaignId, activeScene?.id, activeScene?.title, campaignTitle]);

  // Debounced sync to CampaignContext / Firestore story document
  const [playMode, setPlayMode] = useState(() => persistedCloudSession?.playMode || 'dialogue_action_hybrid');
  useEffect(() => {
    if (isStoryReadOnly || typeof saveDynamicStorySession !== 'function') return undefined;
    const hasTurns = Object.values(turnTree?.branches || {}).some(
      (b) => Array.isArray(b?.turns) && b.turns.length > 0
    );
    if (!hasTurns && !persistedCloudSession) return undefined;
    const timer = setTimeout(() => {
      saveDynamicStorySession({
        id: sessionId,
        storyId: campaignId,
        scenarioId: activeScene?.id || null,
        title: activeScene?.title || campaignTitle,
        playMode,
        turnTree,
        sceneMeters,
        stickyState,
        workingCopyOverrides: workingCopies,
        dbmSyncStatus: 'standalone',
        updatedAt: new Date().toISOString()
      });
    }, 400);
    return () => clearTimeout(timer);
  }, [
    isStoryReadOnly,
    saveDynamicStorySession,
    persistedCloudSession,
    sessionId,
    campaignId,
    activeScene?.id,
    activeScene?.title,
    campaignTitle,
    playMode,
    turnTree,
    sceneMeters,
    stickyState,
    workingCopies
  ]);

  const selectedOperative = useMemo(() => {
    if (!selectedOperativeId) return null;
    return (
      folioOperatives.find(
        (op) => (op?.['character-doc-id'] || op?.id) === selectedOperativeId
      ) || null
    );
  }, [folioOperatives, selectedOperativeId]);

  const handleSelectOperative = (opId) => {
    setSelectedOperativeId(opId);
    const op = folioOperatives.find(
      (item) => (item?.['character-doc-id'] || item?.id) === opId
    );
    if (!op) return;
    // Read-only stat pull into BASTION gate (zero writes to global Folio)
    const attrs = op.attributes || {};
    const inferredCha = Number(
      op['attr-charisma'] ?? op.charisma ?? attrs.charisma ?? op['attr-intellect'] ?? attrs.intellect ?? 0
    );
    if (Number.isFinite(inferredCha)) {
      setAttributeScore(Math.max(-5, Math.min(6, inferredCha)));
    }
    setStatusBanner(`Linked Folio Operative "${op['char-name'] || op.name || opId}" (read-only stats).`);
  };

  // Composer & UI controls
  const [playerInput, setPlayerInput] = useState('');
  const [oocSteering, setOocSteering] = useState('');
  const [requireBastionCheck, setRequireBastionCheck] = useState(true);
  const [skillName, setSkillName] = useState('Persuasion');
  const [attributeScore, setAttributeScore] = useState(0);
  const [targetCR, setTargetCR] = useState(14);
  const [maxNewTokens, setMaxNewTokens] = useState(384);
  const [isGenerating, setIsGenerating] = useState(false);

  // Inline turn edit state
  const [editingTurnId, setEditingTurnId] = useState(null);
  const [editingTurnDraft, setEditingTurnDraft] = useState('');

  // Drawer, HI-FI & TTS state
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);
  const [hifiMode, setHifiMode] = useState('HI_FI_INK');
  const [showHifiAnchor, setShowHifiAnchor] = useState(false);
  const [checkpointLabel, setCheckpointLabel] = useState('');
  const [speakingTurnId, setSpeakingTurnId] = useState(null);
  const [statusBanner, setStatusBanner] = useState('');
  const importInputRef = useRef(null);
  const feedEndRef = useRef(null);

  const activeBranch = useMemo(() => getActiveBranch(turnTree), [turnTree]);
  const activeTimeline = useMemo(() => getActiveTimeline(turnTree), [turnTree]);
  const nextTurnIndex = activeTimeline.length + 1;

  const recentTurnText = useMemo(
    () =>
      activeTimeline
        .slice(-3)
        .map((t) => `${t.speaker}: ${t.content}`)
        .join(' '),
    [activeTimeline]
  );

  // Live pre-turn Working Context preview (updates reactively as player types or edits elements/meters)
  const previewContext = useMemo(() => {
    const res = assembleWorkingContext({
      campaignId,
      turnIndex: nextTurnIndex,
      playMode,
      oocSteering,
      playerInput,
      recentTurnText,
      activeScene,
      workingCopies,
      stickyState,
      guidanceGems,
      sceneMeters,
      excludeGmSecrets,
      layerStack,
      layerFilters
    });
    return res.payload;
  }, [
    campaignId,
    nextTurnIndex,
    playMode,
    oocSteering,
    playerInput,
    recentTurnText,
    activeScene,
    workingCopies,
    stickyState,
    guidanceGems,
    sceneMeters,
    excludeGmSecrets,
    layerStack,
    layerFilters
  ]);

  const hifiAnchor = useMemo(
    () =>
      buildHifiSceneAnchor({
        mode: hifiMode,
        sceneTitle: activeScene?.title || campaignTitle,
        sceneSummary: activeScene?.fields?.goal || activeScene?.fields?.summary || 'Tactical narrative encounter',
        locationName:
          sceneMeters.find((m) => m.id === 'meter_location')?.valueText ||
          activeScene?.title ||
          'Staging Sector'
      }),
    [hifiMode, activeScene, campaignTitle, sceneMeters]
  );

  const handleUpdateWorkingCopy = (copyId, updates) => {
    setWorkingCopies((prev) =>
      prev.map((wc) => {
        if (wc.id !== copyId && wc.sourceElementId !== copyId) return wc;
        return {
          ...wc,
          ...updates,
          dbmSyncStatus: 'standalone',
          lorebook: {
            ...(wc.lorebook || {}),
            ...(updates.scope !== undefined ? { scope: updates.scope } : {}),
            ...(updates.triggers !== undefined
              ? { triggers: updates.triggers, primaryTriggers: updates.triggers }
              : {}),
            ...(updates.stickyTurns !== undefined ? { stickyTurns: updates.stickyTurns } : {}),
            ...(updates.cooldown !== undefined ? { cooldown: updates.cooldown } : {}),
            ...(updates.priority !== undefined ? { priority: updates.priority } : {})
          }
        };
      })
    );
  };

  const handleUpdateSceneMeter = (meterId, updates) => {
    setSceneMeters((prev) =>
      prev.map((m) => (m.id === meterId ? { ...m, ...updates, updatedTurn: nextTurnIndex } : m))
    );
  };

  const handleAddSceneMeter = ({ label, max }) => {
    if (sceneMeters.length >= 15) return;
    const slug = label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '');
    setSceneMeters((prev) => [
      ...prev,
      {
        id: `meter_${slug || Date.now()}`,
        label,
        current: 0,
        min: 0,
        max: Number(max) || 6,
        category: 'custom',
        updatedTurn: nextTurnIndex
      }
    ]);
  };

  const handleRemoveSceneMeter = (meterId) => {
    if (sceneMeters.length <= 5) return;
    setSceneMeters((prev) => prev.filter((m) => m.id !== meterId));
  };

  const handleImportMetersJson = (parsedArray) => {
    const valid = parsedArray
      .filter((m) => m && m.id && m.label)
      .slice(0, 15)
      .map((m) => ({
        ...m,
        current: Number.isFinite(Number(m.current)) ? Number(m.current) : 0
      }));
    if (valid.length >= 5) {
      setSceneMeters(valid);
    }
  };

  const handleSpeakTurn = (turn) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      setStatusBanner('Speech synthesis unavailable in this browser environment.');
      return;
    }
    if (speakingTurnId === turn.id) {
      window.speechSynthesis.cancel();
      setSpeakingTurnId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const plan = prepareTtsSpeechPlan(turn.content, {
      speakEmotesInBrackets: true,
      muteParentheticalStageActions: true
    });
    const utterance = new SpeechSynthesisUtterance(plan.spokenText || turn.content);
    utterance.rate = plan.prosody.rate;
    utterance.pitch = plan.prosody.pitch;
    utterance.volume = plan.prosody.volume;
    utterance.onend = () => setSpeakingTurnId(null);
    utterance.onerror = () => setSpeakingTurnId(null);
    setSpeakingTurnId(turn.id);
    window.speechSynthesis.speak(utterance);
  };

  const handleSubmitTurn = async (e) => {
    e?.preventDefault?.();
    if (isGenerating || isStoryReadOnly) return;
    const trimmedInput = playerInput.trim();
    if (!trimmedInput) return;

    AudioService.playTerminalBeep?.(1040, 0.04);
    setIsGenerating(true);
    setStatusBanner('');

    try {
      const shouldGateBastion =
        requireBastionCheck || playMode === 'action' || playMode === 'dialogue_action_hybrid';

      // 1. BICAMERAL GATE: Resolve BASTION 2d10 & zero-centered attribute math BEFORE AIME
      let bastionOutcome = null;
      let mandateDirective = '';
      if (shouldGateBastion) {
        const gateResult = gateAimeGenerationWithBastion({
          actionText: trimmedInput,
          skillName: skillName || 'Persuasion',
          attributeScore: Number(attributeScore) || 0,
          targetCR: Number(targetCR) || 14,
          targetEntity: activeScene
        });
        bastionOutcome = gateResult.bastionResolvedOutcome;
        mandateDirective = gateResult.mandateDirective;
      }

      // 2. Assemble Working Context (25% token cap + Sticky Elements)
      const { payload, nextStickyState } = assembleWorkingContext({
        campaignId,
        turnIndex: nextTurnIndex,
        playMode,
        oocSteering,
        playerInput: trimmedInput,
        recentTurnText,
        activeScene,
        workingCopies,
        stickyState,
        guidanceGems,
        bastionResolvedOutcome: bastionOutcome,
        sceneMeters,
        excludeGmSecrets,
        layerStack,
        layerFilters
      });

      // 3. Build 3-Role Partitioned Prompt (AIME-Narrator, Gem-NPC, Gem-Director)
      const promptSpec = buildPartitionedStoryPrompt(payload, {
        playerInput: trimmedInput,
        recentTranscript: recentTurnText,
        sceneTitle: activeScene?.title || campaignTitle,
        hifiAnchorLine: hifiAnchor.anchorPrompt,
        maxNewTokens
      });

      // 4. Append Player Turn (OOC steering is intentionally excluded from story canon)
      const activeIds = payload.activeElements.map((ae) => ae.assetId);
      let nextTree = appendTurn(turnTree, {
        role: 'player',
        speaker: 'Operator',
        playMode,
        content: trimmedInput,
        bastionOutcome,
        activeElementIds: activeIds
      });

      // 5. Generate AIME prose subordinated to BASTION
      const combinedUserPrompt = mandateDirective
        ? `${promptSpec.userPrompt}\n\n${mandateDirective}`
        : promptSpec.userPrompt;

      let aimeText = '';
      try {
        const res = await generateContent(combinedUserPrompt, {
          systemInstruction: promptSpec.systemInstruction,
          maxOutputTokens: promptSpec.maxNewTokens,
          stopSequences: promptSpec.stopSequences,
          perspectiveMode
        });
        aimeText =
          typeof res === 'string'
            ? res
            : res?.text || res?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      } catch {
        aimeText = '';
      }

      if (!aimeText || !aimeText.trim()) {
        aimeText = buildOfflineBastionNarration(bastionOutcome, trimmedInput, playMode);
      }

      // 6. Post-turn JSON Scene Meter Extraction + Append AIME Turn
      const parsedJson = parseSceneMetersJsonBlock(aimeText);
      const updatedMeters = extractSceneMetersPostTurn({
        turnText: `${trimmedInput} ${aimeText}`,
        bastionOutcome,
        currentMeters: sceneMeters,
        turnIndex: nextTurnIndex + 1,
        extractedJson: parsedJson
      });

      const changedMeters = updatedMeters.filter((m) => {
        const prev = sceneMeters.find((p) => p.id === m.id);
        return !prev || prev.current !== m.current;
      });
      setLastMeterDeltas(changedMeters);

      nextTree = appendTurn(nextTree, {
        role: 'aime',
        speaker: 'AIME',
        playMode,
        content: aimeText.trim(),
        bastionOutcome,
        activeElementIds: activeIds
      });

      setTurnTree(nextTree);
      setSceneMeters(updatedMeters);
      setStickyState(nextStickyState);
      setPlayerInput('');
      setOocSteering('');
      setTimeout(() => feedEndRef.current?.scrollIntoView?.({ behavior: 'smooth' }), 30);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleStageMeterDeltasToCronicle = () => {
    if (isStoryReadOnly || excludeGmSecrets || typeof updateCronicle !== 'function' || lastMeterDeltas.length === 0) {
      return;
    }
    const existingPending = Array.isArray(cronicle?.pendingDeltas) ? cronicle.pendingDeltas : [];
    const newDeltas = lastMeterDeltas.map((m) => ({
      id: `delta_ds_${Date.now()}_${m.id}`,
      entityId: activeScene?.id || campaignId,
      entityName: activeScene?.title || campaignTitle,
      source: 'dynamic_story',
      summary: `${m.label}: ${m.current}/${m.max}`,
      field: m.id,
      newValue: m.current,
      timestamp: new Date().toISOString()
    }));
    updateCronicle({ pendingDeltas: [...existingPending, ...newDeltas] });
    setLastMeterDeltas([]);
    setStatusBanner(`Staged ${newDeltas.length} Dynamic Story delta(s) to CRONICLE pending review.`);
  };

  const handleEscalateToStage = () => {
    const mapId = activeScene?.mapId || activeScene?.fields?.mapId || universeState?.maps?.[0]?.id || null;
    const summary = `Dynamic Story escalated from "${activeScene?.title || campaignTitle}" at Turn ${nextTurnIndex - 1}.`;
    VttEventBus.emit('dynamic-story-escalate', {
      campaignId,
      scenarioId: activeScene?.id || null,
      mapId,
      turnIndex: Math.max(0, nextTurnIndex - 1),
      summary,
      sceneMeters
    });
    VttEventBus.emit('chat-message', {
      sender: 'Dynamic Story',
      text: summary,
      type: 'system',
      timestamp: new Date().toISOString()
    });
    onSwitchView?.('stage', 'run');
    setStatusBanner('Escalated active scene to Stage VTT.');
  };

  const handleSaveInlineEdit = (turnId) => {
    setTurnTree((prev) => editTurnInline(prev, turnId, editingTurnDraft));
    setEditingTurnId(null);
    setEditingTurnDraft('');
  };

  const handleCreateCheckpoint = () => {
    const label = checkpointLabel.trim() || `Checkpoint Turn ${activeTimeline.length}`;
    const res = createCheckpoint(turnTree, label, null, {
      sceneMeters,
      stickyState
    });
    setTurnTree(res.tree);
    setCheckpointLabel('');
    setStatusBanner(`Saved checkpoint "${res.checkpoint.label}".`);
  };

  const handleBranchFromTurn = (turn) => {
    const res = branchFromTurn(
      turnTree,
      turn.id,
      `Fork @ T${turn.turnIndex}`,
      { sceneMeters, stickyState }
    );
    setTurnTree(res.tree);
    setStatusBanner(`Branched isolated timeline from Turn ${turn.turnIndex}.`);
  };

  const handleExport = (format) => {
    const meta = {
      campaignId,
      campaignTitle,
      sceneTitle: activeScene?.title || campaignTitle,
      workingCopies,
      guidanceGems,
      sceneMeters
    };
    const slug = campaignTitle.toLowerCase().replace(/[^a-z0-9]+/g, '_');
    if (format === 'md') {
      triggerFileDownload(
        `${slug}-dynamic-story.md`,
        exportSessionToMarkdown(turnTree, meta),
        'text/markdown;charset=utf-8'
      );
    } else if (format === 'json') {
      triggerFileDownload(
        `${slug}-dynamic-story.json`,
        exportSessionToJson(turnTree, meta),
        'application/json;charset=utf-8'
      );
    } else if (format === 'aime') {
      triggerFileDownload(
        `${slug}-dynamic-story.aime`,
        exportSessionToAimeBundle(turnTree, {
          workingCopies,
          guidanceGems,
          sceneMeters,
          metadata: meta
        }),
        'application/json;charset=utf-8'
      );
    }
  };

  const handleImportBundleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const imported = importSessionBundle(text);
      setTurnTree(imported.turnTree);
      if (imported.workingCopies.length > 0) setWorkingCopies(imported.workingCopies);
      if (imported.sceneMeters.length >= 5) setSceneMeters(imported.sceneMeters);
      if (imported.guidanceGems) setGuidanceGems((prev) => ({ ...prev, ...imported.guidanceGems }));
      setStatusBanner(`Imported bundle "${file.name}".`);
    } catch (err) {
      setStatusBanner(err?.message || 'Failed to import session bundle.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div
      data-testid="dynamic-story-workspace"
      className="flex h-full w-full bg-[#080c14] text-slate-100 font-mono overflow-hidden"
    >
      {/* Main Story Column */}
      <div className="flex-1 min-w-0 flex flex-col h-full overflow-hidden">
        {/* Top Workspace Control Bar */}
        <div className="px-3 py-2 border-b border-slate-800 bg-slate-950/90 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-purple-950/60 border border-purple-500/40 text-purple-200 text-xs font-bold">
              <Play size={13} className="text-purple-400" />
              <span>DYNAMIC STORY</span>
            </div>

            {allScenarios.length > 0 && (
              <select
                aria-label="Active Scene"
                value={activeScene?.id || ''}
                onChange={(e) => {
                  const id = e.target.value;
                  onSelectScenario?.(id);
                  setActiveScenarioId?.(id);
                }}
                className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-[11px] text-slate-200 max-w-[190px]"
              >
                {allScenarios.map((sc) => (
                  <option key={sc.id} value={sc.id}>
                    {sc.title || 'Untitled Scene'}
                  </option>
                ))}
              </select>
            )}

            {/* Branch Selector */}
            <div className="flex items-center gap-1">
              <GitBranch size={12} className="text-cyan-400" />
              <select
                aria-label="Active Timeline Branch"
                value={activeBranch.id}
                onChange={(e) => setTurnTree((prev) => switchBranch(prev, e.target.value))}
                className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-[11px] text-cyan-200"
              >
                {Object.values(turnTree.branches).map((br) => (
                  <option key={br.id} value={br.id}>
                    {br.name} ({br.turns.length})
                  </option>
                ))}
              </select>
            </div>

            {/* Named Checkpoint Creator */}
            <div className="flex items-center gap-1">
              <input
                type="text"
                value={checkpointLabel}
                onChange={(e) => setCheckpointLabel(e.target.value)}
                placeholder="Checkpoint name..."
                className="w-28 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-[10px] text-slate-200 placeholder-slate-500"
              />
              <button
                type="button"
                onClick={handleCreateCheckpoint}
                className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] text-amber-300 flex items-center gap-1 cursor-pointer"
                title="Save named checkpoint"
              >
                <Bookmark size={11} />
                <span>Checkpoint</span>
              </button>
            </div>
          </div>

          {/* Right Controls: HI-FI, Export, Import, Drawer */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <select
              aria-label="HI-FI Visual Style Mode"
              value={hifiMode}
              onChange={(e) => setHifiMode(e.target.value)}
              className="bg-slate-900 border border-slate-700 rounded-lg px-1.5 py-1 text-[10px] text-fuchsia-300"
            >
              {HIFI_MODES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setShowHifiAnchor((prev) => !prev)}
              className={`px-2 py-1 rounded-lg border text-[10px] flex items-center gap-1 cursor-pointer ${
                showHifiAnchor
                  ? 'bg-fuchsia-950/70 border-fuchsia-500/50 text-fuchsia-200'
                  : 'bg-slate-900 border-slate-700 text-slate-300'
              }`}
              title="Toggle HI-FI scene visual anchor prompt"
            >
              <Palette size={11} />
              <span>Visual Anchor</span>
            </button>

            <button
              type="button"
              onClick={() => handleExport('md')}
              className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] text-slate-200 flex items-center gap-1 cursor-pointer"
            >
              <Download size={10} />
              <span>.md</span>
            </button>
            <button
              type="button"
              onClick={() => handleExport('json')}
              className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] text-slate-200 flex items-center gap-1 cursor-pointer"
            >
              <Download size={10} />
              <span>.json</span>
            </button>
            <button
              type="button"
              onClick={() => handleExport('aime')}
              className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] text-cyan-300 flex items-center gap-1 cursor-pointer"
            >
              <Download size={10} />
              <span>.aime</span>
            </button>

            <input
              ref={importInputRef}
              type="file"
              accept=".json,.aime"
              onChange={handleImportBundleFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] text-slate-300 flex items-center gap-1 cursor-pointer"
              title="Import .json or .aime Dynamic Story bundle"
            >
              <Upload size={10} />
              <span>Import</span>
            </button>

            <button
              type="button"
              onClick={() => setIsEpistemicOpen((prev) => !prev)}
              className={`px-2 py-1 rounded-lg border text-[10px] flex items-center gap-1 cursor-pointer ${
                isEpistemicOpen
                  ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200'
                  : 'bg-slate-900 border-slate-700 text-emerald-300 hover:bg-slate-800'
              }`}
              title="Open Epistemic Terminal & NPC Interrogation drawer"
            >
              <Terminal size={11} />
              <span>Terminal</span>
            </button>

            {lastMeterDeltas.length > 0 && !isStoryReadOnly && !excludeGmSecrets && typeof updateCronicle === 'function' && (
              <button
                type="button"
                onClick={handleStageMeterDeltasToCronicle}
                className="px-2 py-1 rounded-lg bg-amber-950/70 hover:bg-amber-900 border border-amber-500/50 text-[10px] text-amber-200 font-bold flex items-center gap-1 cursor-pointer"
                title="Stage updated scene meter deltas into CRONICLE pending review"
              >
                <Cloud size={11} />
                <span>Stage to Cronicle ({lastMeterDeltas.length})</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleEscalateToStage}
              className="px-2 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900/70 border border-rose-500/40 text-[10px] text-rose-200 flex items-center gap-1 cursor-pointer"
              title="Escalate this scene to Stage VTT live combat"
            >
              <Swords size={11} />
              <span>Escalate to Stage</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDrawerOpen((prev) => !prev)}
              className="px-2 py-1 rounded-lg bg-purple-950/70 hover:bg-purple-900 border border-purple-500/40 text-[10px] text-purple-200 flex items-center gap-1 cursor-pointer"
            >
              <Layers size={11} />
              <span>{isDrawerOpen ? 'Hide Context' : 'Working Context'}</span>
            </button>
          </div>
        </div>

        {/* Layer 1 Guidance Gems & 3-Role Partition Strip */}
        <div className="px-3 py-1.5 border-b border-slate-800/80 bg-[#0b101b] flex flex-wrap items-center justify-between gap-2 text-[10px] shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold uppercase text-amber-300">Guidance Gems (L1):</span>
            <input
              type="text"
              aria-label="Guidance Genre"
              value={guidanceGems.genre}
              onChange={(e) => setGuidanceGems((prev) => ({ ...prev, genre: e.target.value }))}
              className="bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-slate-200 w-32"
              title="Genre"
            />
            <input
              type="text"
              aria-label="Guidance Tone"
              value={guidanceGems.tone}
              onChange={(e) => setGuidanceGems((prev) => ({ ...prev, tone: e.target.value }))}
              className="bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-slate-200 w-24"
              title="Tone"
            />
            <input
              type="text"
              aria-label="Guidance Pacing"
              value={guidanceGems.pacing}
              onChange={(e) => setGuidanceGems((prev) => ({ ...prev, pacing: e.target.value }))}
              className="bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-slate-200 w-24"
              title="Pacing"
            />
            <input
              type="text"
              aria-label="Guidance POV"
              value={guidanceGems.pov}
              onChange={(e) => setGuidanceGems((prev) => ({ ...prev, pov: e.target.value }))}
              className="bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-slate-200 w-32"
              title="Point of View"
            />
          </div>
          <div className="flex items-center gap-1">
            <span className="px-1.5 py-0.5 rounded bg-cyan-950/70 border border-cyan-500/30 text-cyan-300">
              AIME-Narrator
            </span>
            <span className="px-1.5 py-0.5 rounded bg-purple-950/70 border border-purple-500/30 text-purple-300">
              Gem-NPC
            </span>
            <span className="px-1.5 py-0.5 rounded bg-amber-950/70 border border-amber-500/30 text-amber-300">
              Gem-Director
            </span>
          </div>
        </div>

        {/* Optional HI-FI Scene Visual Anchor Panel */}
        {showHifiAnchor && (
          <div className="px-3 py-2 border-b border-fuchsia-500/30 bg-fuchsia-950/20 text-[10px] text-fuchsia-200 shrink-0">
            <div className="font-bold uppercase mb-0.5">{hifiAnchor.label} Scene Anchor</div>
            <p className="text-slate-300 font-sans leading-snug">{hifiAnchor.anchorPrompt}</p>
          </div>
        )}

        {statusBanner && (
          <div className="px-3 py-1 bg-cyan-950/60 border-b border-cyan-500/30 text-[10px] text-cyan-200 shrink-0">
            {statusBanner}
          </div>
        )}

        {/* Turn Feed */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {activeTimeline.length === 0 ? (
            <div className="max-w-2xl mx-auto p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2 text-center">
              <div className="text-xs font-bold uppercase tracking-wider text-purple-300">
                Bicameral BASTION / AIME Engine Ready
              </div>
              <p className="text-xs text-slate-400 font-sans">
                {activeScene?.fields?.readAloud ||
                  activeScene?.content?.replace(/<[^>]+>/g, ' ').trim() ||
                  'Choose Dialogue, Action, Story Prose, or Hybrid below. Mechanical 2d10 checks resolve deterministically via BASTION before AIME writes prose.'}
              </p>
            </div>
          ) : (
            activeTimeline.map((turn) => {
              const parsed = parseNarrationSyntax(turn.content);
              const isEditing = editingTurnId === turn.id;
              const isPlayer = turn.role === 'player';

              return (
                <article
                  key={turn.id}
                  data-testid={`story-turn-${turn.turnIndex}`}
                  className={`max-w-3xl mx-auto rounded-2xl border p-3.5 space-y-2 ${
                    isPlayer
                      ? 'bg-slate-900/90 border-cyan-500/30'
                      : 'bg-[#0d1322] border-purple-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md border ${
                          isPlayer
                            ? 'bg-cyan-950/80 border-cyan-500/40 text-cyan-200'
                            : 'bg-purple-950/80 border-purple-500/40 text-purple-200'
                        }`}
                      >
                        Turn {turn.turnIndex} · {parsed.speaker || turn.speaker}
                      </span>
                      <span className="text-[9px] text-slate-400 uppercase">{turn.playMode}</span>
                      {turn.editedAt && (
                        <span className="text-[9px] text-amber-300">(edited)</span>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleSpeakTurn(turn)}
                        className="px-1.5 py-0.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] text-slate-300 flex items-center gap-1 cursor-pointer"
                        title="Read turn aloud (strips parenthetical stage cues)"
                      >
                        {speakingTurnId === turn.id ? <VolumeX size={11} /> : <Volume2 size={11} />}
                        <span>{speakingTurnId === turn.id ? 'Stop' : 'Speak'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setEditingTurnId(turn.id);
                          setEditingTurnDraft(turn.content);
                        }}
                        className="px-1.5 py-0.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] text-slate-300 flex items-center gap-1 cursor-pointer"
                        title="Edit turn inline"
                      >
                        <Edit3 size={11} />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleBranchFromTurn(turn)}
                        className="px-1.5 py-0.5 rounded bg-slate-900 hover:bg-cyan-950 border border-slate-700 hover:border-cyan-500/40 text-[10px] text-cyan-300 flex items-center gap-1 cursor-pointer"
                        title="Branch an isolated timeline fork from this turn"
                      >
                        <GitBranch size={11} />
                        <span>Branch From Here</span>
                      </button>
                    </div>
                  </div>

                  {/* Locked BASTION Resolution Badge */}
                  {turn.bastionOutcome && (
                    <div className="px-2.5 py-1.5 rounded-xl bg-slate-950/90 border border-emerald-500/30 text-[10px] flex flex-wrap items-center gap-2">
                      <span className="flex items-center gap-1 font-bold text-emerald-300">
                        <Shield size={11} />
                        <span>BASTION LOCKED:</span>
                      </span>
                      <span className="text-slate-200">{turn.bastionOutcome.checkType}</span>
                      <span className="text-cyan-300 font-bold">
                        Roll {turn.bastionOutcome.rollResult} ({turn.bastionOutcome.outcome})
                      </span>
                      {turn.bastionOutcome.stateDeltas?.length > 0 && (
                        <span className="text-amber-300">
                          [{turn.bastionOutcome.stateDeltas.join(', ')}]
                        </span>
                      )}
                    </div>
                  )}

                  {/* Body or Inline Editor */}
                  {isEditing ? (
                    <div className="space-y-2">
                      <textarea
                        aria-label={`Edit Turn ${turn.turnIndex}`}
                        rows={3}
                        value={editingTurnDraft}
                        onChange={(e) => setEditingTurnDraft(e.target.value)}
                        className="w-full bg-slate-950 border border-cyan-500/50 rounded-xl p-2 text-xs text-slate-100 font-sans"
                      />
                      <div className="flex items-center gap-2 justify-end">
                        <button
                          type="button"
                          onClick={() => setEditingTurnId(null)}
                          className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-[10px] text-slate-300 flex items-center gap-1 cursor-pointer"
                        >
                          <X size={11} />
                          <span>Cancel</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveInlineEdit(turn.id)}
                          className="px-2 py-1 rounded bg-emerald-950 border border-emerald-500/50 text-[10px] text-emerald-200 font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Check size={11} />
                          <span>Save Edit</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm text-slate-200 font-sans leading-relaxed flex flex-wrap items-baseline gap-1">
                      {parsed.segments.length > 0 ? (
                        parsed.segments.map((seg, idx) => {
                          if (seg.kind === 'emote') {
                            return (
                              <span
                                key={idx}
                                className="px-1.5 py-0.2 rounded bg-purple-950/70 border border-purple-500/40 text-purple-200 font-mono text-[11px]"
                              >
                                [{seg.text}]
                              </span>
                            );
                          }
                          if (seg.kind === 'stage') {
                            return (
                              <span
                                key={idx}
                                className="italic text-slate-400 text-xs"
                              >
                                ({seg.text})
                              </span>
                            );
                          }
                          return <span key={idx}>{seg.text}</span>;
                        })
                      ) : (
                        <span>{turn.content}</span>
                      )}
                    </div>
                  )}
                </article>
              );
            })
          )}
          <div ref={feedEndRef} />
        </div>

        {/* AI CRAFT Composer */}
        <form
          onSubmit={handleSubmitTurn}
          className="p-3 border-t border-slate-800 bg-slate-950/95 space-y-2 shrink-0"
        >
          {/* Mode Toggle & BASTION Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
            <div className="flex items-center gap-1" role="group" aria-label="Story Play Mode">
              {PLAY_MODES.map((m) => {
                const Icon = m.icon;
                const active = playMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPlayMode(m.id)}
                    className={`px-2 py-1 rounded-lg border flex items-center gap-1 cursor-pointer transition-colors ${
                      active
                        ? 'bg-purple-950/80 border-purple-400 text-purple-200 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon size={11} />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {folioOperatives.length > 0 && (
                <select
                  aria-label="Folio Operative (Read-Only)"
                  value={selectedOperativeId}
                  onChange={(e) => handleSelectOperative(e.target.value)}
                  className="bg-slate-900 border border-cyan-500/40 rounded px-1.5 py-0.5 text-cyan-200 max-w-[150px]"
                  title="Pull read-only operative stats from Persona Folio (zero global writes)"
                >
                  <option value="">Operative: Manual</option>
                  {folioOperatives.map((op) => {
                    const opId = op['character-doc-id'] || op.id || '';
                    return (
                      <option key={opId} value={opId}>
                        {op['char-name'] || op.name || opId}
                      </option>
                    );
                  })}
                </select>
              )}
              <label className="flex items-center gap-1 text-emerald-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={requireBastionCheck}
                  onChange={(e) => setRequireBastionCheck(e.target.checked)}
                />
                <Dice5 size={12} />
                <span>BASTION 2d10 Gate</span>
              </label>
              <input
                type="text"
                aria-label="Check Skill"
                value={skillName}
                onChange={(e) => setSkillName(e.target.value)}
                className="w-24 bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-slate-200"
                title="Skill name"
              />
              <label className="flex items-center gap-1 text-slate-400">
                <span>Attr</span>
                <input
                  type="number"
                  aria-label="Zero-Centered Attribute Score"
                  min={-5}
                  max={6}
                  value={attributeScore}
                  onChange={(e) => setAttributeScore(Number(e.target.value) || 0)}
                  className="w-12 bg-slate-900 border border-slate-800 rounded px-1 py-0.5 text-slate-200"
                  title="Zero-centered attribute score (0 = average)"
                />
              </label>
              <label className="flex items-center gap-1 text-slate-400">
                <span>CR</span>
                <input
                  type="number"
                  aria-label="Target CR"
                  min={5}
                  max={30}
                  value={targetCR}
                  onChange={(e) => setTargetCR(Number(e.target.value) || 14)}
                  className="w-12 bg-slate-900 border border-slate-800 rounded px-1 py-0.5 text-slate-200"
                />
              </label>
              <select
                aria-label="Max Output Tokens"
                value={maxNewTokens}
                onChange={(e) => setMaxNewTokens(Number(e.target.value) || 384)}
                className="bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-slate-300"
                title="max_new_tokens guardrail"
              >
                <option value={256}>256 tok</option>
                <option value={384}>384 tok</option>
                <option value={512}>512 tok</option>
              </select>
            </div>
          </div>

          {/* Ephemeral OOC Steering Input */}
          <input
            type="text"
            aria-label="OOC Steering"
            value={oocSteering}
            onChange={(e) => setOocSteering(e.target.value)}
            placeholder="OOC Steering (ephemeral director note — never saved to story canon)..."
            className="w-full bg-amber-950/20 border border-amber-500/30 rounded-xl px-3 py-1.5 text-[11px] text-amber-100 placeholder-amber-300/50"
          />

          {/* Main Action / Dialogue / Prose Input */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              aria-label="Dynamic Story Input"
              value={playerInput}
              onChange={(e) => setPlayerInput(e.target.value)}
              disabled={isGenerating || isStoryReadOnly}
              placeholder={
                isStoryReadOnly
                  ? 'Read-only mode active...'
                  : 'Enter dialogue, tactical action, or story prose...'
              }
              className="flex-1 bg-slate-900 border border-slate-700 focus:border-purple-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 outline-none font-sans"
            />
            <button
              type="submit"
              disabled={isGenerating || isStoryReadOnly || !playerInput.trim()}
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
            >
              <Send size={13} />
              <span>{isGenerating ? 'Resolving...' : 'Execute Turn'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Collapsible Working Context Side Drawer */}
      <WorkingContextDrawer
        isOpen={isDrawerOpen}
        onToggle={() => setIsDrawerOpen((prev) => !prev)}
        workingContext={previewContext}
        workingCopies={workingCopies}
        onUpdateWorkingCopy={handleUpdateWorkingCopy}
        sceneMeters={sceneMeters}
        onUpdateSceneMeter={handleUpdateSceneMeter}
        onAddSceneMeter={handleAddSceneMeter}
        onRemoveSceneMeter={handleRemoveSceneMeter}
        onImportMetersJson={handleImportMetersJson}
        layerStack={layerStack}
        layerFilters={layerFilters}
        onToggleLayerFilter={(dir) =>
          setLayerFilters((prev) => ({ ...prev, [dir]: !(prev?.[dir] !== false) }))
        }
      />

      {/* Optional Epistemic Terminal & Interrogation Drawer */}
      {isEpistemicOpen && (
        <Suspense fallback={null}>
          <EpistemicPlayPanel
            isOpen={isEpistemicOpen}
            onClose={() => setIsEpistemicOpen(false)}
            activeOperative={selectedOperative}
            activeNode={activeScene}
            elementsCatalog={elementsCatalog}
            isStoryReadOnly={isStoryReadOnly}
            onInsertToProse={(text) => {
              if (text && !isStoryReadOnly) {
                setPlayerInput((prev) => (prev ? `${prev} ${text}` : text));
              }
            }}
          />
        </Suspense>
      )}
    </div>
  );
}
