/**
 * @file workingContextAssembler.ts
 * @description Deterministic pre-turn context compiler for ADE Dynamic Story.
 * Implements Pillar 2 (Anti-Amnesia Element Injection) and Pillar 3 (Guidance Gems & Role Partitioning):
 * - Scans campaign-local standalone Elements (`dbmSyncStatus: "standalone"`) across all 17 ADE Element Types
 * - Supports scope (`global`, `scene`, `entity`), keywords + regex triggers, `stickyTurns` (default 4), `cooldown`, and `priority`
 * - Enforces a hard 25 percent token budget ceiling (`maxLoreTokens = Math.floor(activeContextBudgetTokens * 0.25)`)
 * - Separates Layer 1 `guidanceJson` (Guidance Gems) from Layer 2 factual Traits
 * - Partitions runtime prompts into AIME-Narrator, Gem-NPC, and Gem-Director roles
 */

import {
  compileTriggerRegex,
  estimateTokenCount,
  extractLoreSnippet,
  normalizeTriggers,
  testKeywordList
} from '../../services/lorebookScanner.ts';
import { formatLayerStackSummaryForPrompt } from '../../utils/narrativeLayerGraph.js';
import type { AdeElementRecord, ElementContextScope, LayerMountDirection } from '../../types/ade.ts';

export type DynamicPlayMode =
  | 'dialogue'
  | 'action'
  | 'story_prose'
  | 'dialogue_action_hybrid';

export interface GuidanceGemsPayload {
  genre?: string;
  tone?: string;
  pacing?: string;
  pov?: string;
  literaryDevices?: string[];
  structure?: string;
  [key: string]: unknown;
}

export interface BastionOutcomeSummary {
  checkType: string;
  rollResult: number;
  outcome: string;
  stateDeltas: string[];
  d1?: number;
  d2?: number;
  margin?: number;
  targetCR?: number;
  locked?: boolean;
}

export type ElementTriggerMode = 'global' | 'scene' | 'keyword' | 'regex' | 'sticky';

export interface ActiveContextElement {
  assetId: string;
  assetType: string;
  title: string;
  scope: ElementContextScope;
  triggerMode: ElementTriggerMode;
  stickyTurnsRemaining: number;
  cooldownRemaining: number;
  priority: number;
  tokensUsed: number;
  snippet: string;
  matchedTrigger: string;
  layerDirection?: LayerMountDirection;
  sourceLayerId?: string;
  sourceLayerTitle?: string;
  sourceLayerScale?: string;
  sourceLayerRealm?: string;
}

export interface SceneMeter {
  id: string;
  label: string;
  current: number;
  min?: number;
  max?: number;
  category?: 'threat' | 'disposition' | 'resource' | 'location' | 'condition' | 'custom';
  valueText?: string;
  updatedTurn?: number;
}

export interface NarrationFormatConfig {
  speakEmotesInBrackets: boolean;
  muteParentheticalStageActions: boolean;
  maxOutputSentences: number;
}

export interface TokenBudgetTelemetry {
  activeContextBudgetTokens: number;
  maxLoreTokens: number;
  loreTokensUsed: number;
  loreBudgetPercent: number;
}

export interface WorkingContextPayload {
  campaignId: string;
  dbmSyncStatus: 'standalone';
  turnIndex: number;
  playMode: DynamicPlayMode;
  oocSteering: string;
  guidanceGems: GuidanceGemsPayload;
  bastionResolvedOutcome: BastionOutcomeSummary | null;
  activeElements: ActiveContextElement[];
  sceneMeters: SceneMeter[];
  narrationFormat: NarrationFormatConfig;
  tokenBudget: TokenBudgetTelemetry;
  layerSummary?: string;
}

export interface ElementStickyEntry {
  stickyTurnsRemaining: number;
  cooldownRemaining: number;
  lastTriggeredTurn: number;
}

export type StickyTrackerState = Record<string, ElementStickyEntry>;

export interface AssembleWorkingContextParams {
  campaignId?: string;
  turnIndex?: number;
  playMode?: DynamicPlayMode;
  oocSteering?: string;
  playerInput?: string;
  recentTurnText?: string;
  activeScene?: {
    id?: string;
    title?: string;
    content?: string;
    linkedElementIds?: string[];
    fields?: Record<string, unknown>;
  } | null;
  workingCopies?: AdeElementRecord[];
  stickyState?: StickyTrackerState;
  guidanceGems?: GuidanceGemsPayload;
  bastionResolvedOutcome?: BastionOutcomeSummary | null;
  sceneMeters?: SceneMeter[];
  narrationFormat?: Partial<NarrationFormatConfig>;
  activeContextBudgetTokens?: number;
  excludeGmSecrets?: boolean;
  userHandle?: string;
  targetCharName?: string;
  layerStack?: any;
  layerFilters?: {
    up?: boolean;
    side?: boolean;
    down?: boolean;
  };
}

export interface AssembleWorkingContextResult {
  payload: WorkingContextPayload;
  nextStickyState: StickyTrackerState;
}

export interface PartitionedStoryPrompt {
  systemInstruction: string;
  userPrompt: string;
  maxNewTokens: number;
  stopSequences: string[];
  roleDirectives: {
    narrator: string;
    npc: string;
    director: string;
  };
}

const DEFAULT_ACTIVE_CONTEXT_BUDGET_TOKENS = 4000;
const LORE_BUDGET_CAP_RATIO = 0.25;
const DEFAULT_STICKY_TURNS = 4;

function resolveElementScope(elem: AdeElementRecord): ElementContextScope {
  const raw = elem.scope || elem.lorebook?.scope || elem.fields?.scope;
  if (raw === 'global' || raw === 'scene' || raw === 'entity') {
    return raw;
  }
  const typeLower = String(elem.type || '').toLowerCase();
  if (
    typeLower.includes('scene') ||
    typeLower.includes('setting') ||
    typeLower.includes('location') ||
    typeLower.includes('world')
  ) {
    return 'scene';
  }
  return 'entity';
}

function resolveStickyTurns(elem: AdeElementRecord): number {
  const raw = elem.stickyTurns ?? elem.lorebook?.stickyTurns ?? elem.fields?.stickyTurns;
  const num = Number(raw);
  if (Number.isFinite(num) && num >= 0) {
    return Math.floor(num);
  }
  return DEFAULT_STICKY_TURNS;
}

function resolveCooldownTurns(elem: AdeElementRecord): number {
  const raw =
    elem.cooldown ??
    elem.lorebook?.cooldown ??
    elem.lorebook?.cooldownTurns ??
    elem.fields?.cooldown;
  const num = Number(raw);
  if (Number.isFinite(num) && num >= 0) {
    return Math.floor(num);
  }
  return 0;
}

function resolvePriority(elem: AdeElementRecord): number {
  const raw = elem.priority ?? elem.lorebook?.priority ?? elem.fields?.loreScanPriority;
  const num = Number(raw);
  return Number.isFinite(num) ? num : 50;
}

function resolveElementTriggers(elem: AdeElementRecord): string[] {
  const fields = elem.fields || {};
  const lorebook: Partial<NonNullable<AdeElementRecord['lorebook']>> = elem.lorebook || {};
  const list = [
    ...normalizeTriggers(elem.triggers),
    ...normalizeTriggers(lorebook.triggers),
    ...normalizeTriggers(lorebook.primaryTriggers),
    ...normalizeTriggers(fields.triggers),
    ...normalizeTriggers(fields.primaryTriggers),
    ...normalizeTriggers(fields.keywords),
    ...normalizeTriggers(elem.keywords)
  ];
  if (elem.title && elem.title.trim()) {
    list.push(elem.title.trim());
  }
  if (elem.name && typeof elem.name === 'string' && elem.name.trim()) {
    list.push(elem.name.trim());
  }
  if (elem.aliases || fields.aliases) {
    list.push(...normalizeTriggers(elem.aliases || fields.aliases));
  }
  const seen = new Set<string>();
  const deduped: string[] = [];
  for (const item of list) {
    const key = item.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      deduped.push(item);
    }
  }
  return deduped;
}

function isSceneBoundElement(
  elem: AdeElementRecord,
  activeScene: AssembleWorkingContextParams['activeScene']
): boolean {
  if (!activeScene) return false;
  const linked = new Set<string>(
    Array.isArray(activeScene.linkedElementIds) ? activeScene.linkedElementIds : []
  );
  if (linked.has(elem.id) || (elem.sourceElementId && linked.has(String(elem.sourceElementId)))) {
    return true;
  }
  const elemSceneId = elem.sceneId || elem.fields?.sceneId || elem.lorebook?.sceneId;
  if (elemSceneId && activeScene.id && String(elemSceneId) === String(activeScene.id)) {
    return true;
  }
  return false;
}

const TRIGGER_MODE_WEIGHT: Record<ElementTriggerMode, number> = {
  global: 5,
  regex: 4,
  keyword: 3,
  scene: 2,
  sticky: 1
};

const LAYER_DIRECTION_WEIGHT: Record<LayerMountDirection, number> = {
  self: 4,
  down: 3,
  side: 2,
  up: 1
};

function resolveLayerWeight(dir?: LayerMountDirection): number {
  if (!dir) return LAYER_DIRECTION_WEIGHT.self;
  return LAYER_DIRECTION_WEIGHT[dir] ?? LAYER_DIRECTION_WEIGHT.self;
}

/**
 * Deterministically compiles the pre-turn Working Context payload with sticky elements,
 * cooldown tracking, and a hard 25 percent lore token budget cap.
 */
export function assembleWorkingContext(
  params: AssembleWorkingContextParams = {}
): AssembleWorkingContextResult {
  const {
    campaignId = 'camp_local_01',
    turnIndex = 1,
    playMode = 'dialogue_action_hybrid',
    oocSteering = '',
    playerInput = '',
    recentTurnText = '',
    activeScene = null,
    workingCopies = [],
    stickyState = {},
    guidanceGems = {},
    bastionResolvedOutcome = null,
    sceneMeters = [],
    narrationFormat = {},
    activeContextBudgetTokens = DEFAULT_ACTIVE_CONTEXT_BUDGET_TOKENS,
    excludeGmSecrets = false,
    userHandle = 'Operator',
    targetCharName = 'NPC',
    layerStack = null,
    layerFilters = {}
  } = params;

  const safeBudgetTokens =
    Number.isFinite(activeContextBudgetTokens) && activeContextBudgetTokens > 0
      ? Math.floor(activeContextBudgetTokens)
      : DEFAULT_ACTIVE_CONTEXT_BUDGET_TOKENS;
  const maxLoreTokens = Math.max(0, Math.floor(safeBudgetTokens * LORE_BUDGET_CAP_RATIO));

  const scanText = [
    playerInput,
    recentTurnText,
    activeScene?.title || '',
    typeof activeScene?.fields?.readAloud === 'string' ? activeScene.fields.readAloud : ''
  ]
    .filter(Boolean)
    .join(' ')
    .trim();

  const nextStickyState: StickyTrackerState = {};
  const candidateEntries: Array<{
    elem: AdeElementRecord;
    scope: ElementContextScope;
    triggerMode: ElementTriggerMode;
    stickyTurnsRemaining: number;
    cooldownRemaining: number;
    priority: number;
    matchedTrigger: string;
    snippet: string;
    rawTokens: number;
  }> = [];

  for (const elem of Array.isArray(workingCopies) ? workingCopies : []) {
    if (!elem || !elem.id) continue;
    if (
      excludeGmSecrets &&
      (elem.isHidden || elem.isGmOnly || elem.fields?.playerVisible === false)
    ) {
      continue;
    }
    if (elem.layerDirection === 'up' && layerFilters?.up === false) continue;
    if (elem.layerDirection === 'side' && layerFilters?.side === false) continue;
    if (elem.layerDirection === 'down' && layerFilters?.down === false) continue;

    const scope = resolveElementScope(elem);
    const stickyConfig = resolveStickyTurns(elem);
    const cooldownConfig = resolveCooldownTurns(elem);
    const priority = resolvePriority(elem);
    const prevTracker = stickyState[elem.id];

    const triggers = resolveElementTriggers(elem);
    const regexStr = String(
      elem.triggerRegex ?? elem.lorebook?.triggerRegex ?? elem.fields?.triggerRegex ?? ''
    ).trim();
    const compiledRegex = regexStr
      ? compileTriggerRegex(regexStr, userHandle, targetCharName)
      : null;

    let directMode: ElementTriggerMode | null = null;
    let matchedTrigger = '';

    if (scope === 'global') {
      directMode = 'global';
      matchedTrigger = 'Scope: global';
    } else if (compiledRegex && scanText && compiledRegex.test(scanText)) {
      directMode = 'regex';
      matchedTrigger = `Regex: ${regexStr}`;
    } else if (triggers.length > 0 && scanText) {
      const kwMatches = testKeywordList(triggers, scanText, false);
      if (kwMatches.length > 0) {
        directMode = 'keyword';
        matchedTrigger = `Keyword: "${kwMatches[0]}"`;
      }
    }

    if (!directMode && scope === 'scene' && isSceneBoundElement(elem, activeScene)) {
      directMode = 'scene';
      matchedTrigger = `Scene: ${activeScene?.title || activeScene?.id || 'active'}`;
    }

    // Evaluate cooldown vs sticky activation
    const prevCooldown = prevTracker?.cooldownRemaining ?? 0;
    const prevSticky = prevTracker?.stickyTurnsRemaining ?? 0;

    if (prevCooldown > 0 && scope !== 'global') {
      const nextCooldown = prevCooldown - 1;
      if (nextCooldown > 0) {
        nextStickyState[elem.id] = {
          stickyTurnsRemaining: 0,
          cooldownRemaining: nextCooldown,
          lastTriggeredTurn: prevTracker?.lastTriggeredTurn ?? turnIndex
        };
      }
      continue;
    }

    let finalMode: ElementTriggerMode | null = directMode;
    let nextStickyRemaining = 0;
    let nextCooldownRemaining = 0;
    let lastTriggeredTurn = prevTracker?.lastTriggeredTurn ?? turnIndex;

    if (directMode) {
      nextStickyRemaining = stickyConfig;
      nextCooldownRemaining = 0;
      lastTriggeredTurn = turnIndex;
    } else if (prevSticky > 0) {
      finalMode = 'sticky';
      nextStickyRemaining = prevSticky - 1;
      nextCooldownRemaining = nextStickyRemaining === 0 ? cooldownConfig : 0;
      matchedTrigger = `Sticky (${nextStickyRemaining} turns left after turn ${turnIndex})`;
    }

    if (!finalMode) {
      continue;
    }

    nextStickyState[elem.id] = {
      stickyTurnsRemaining: nextStickyRemaining,
      cooldownRemaining: nextCooldownRemaining,
      lastTriggeredTurn
    };

    const elementBudget = Math.min(
      maxLoreTokens > 0 ? maxLoreTokens : 250,
      Number(elem.lorebook?.budgetTokens ?? elem.fields?.loreBudgetTokens) || 250
    );
    const { snippet, tokens } = extractLoreSnippet(elem, Math.max(16, elementBudget), {
      excludeGmSecrets
    });

    const formattedSnippet = snippet || `${elem.title} (${elem.type || 'Element'})`;
    const actualTokens = Math.max(1, tokens || estimateTokenCount(formattedSnippet));

    candidateEntries.push({
      elem,
      scope,
      triggerMode: finalMode,
      stickyTurnsRemaining: nextStickyRemaining,
      cooldownRemaining: nextCooldownRemaining,
      priority,
      matchedTrigger,
      snippet: formattedSnippet,
      rawTokens: actualTokens
    });
  }

  // Sort by effective priority descending, then layer proximity (self > down > side > up), then trigger specificity
  candidateEntries.sort((a, b) => {
    const aOff = Number.isFinite(Number(a.elem.layerPriorityOffset)) ? Number(a.elem.layerPriorityOffset) : 0;
    const bOff = Number.isFinite(Number(b.elem.layerPriorityOffset)) ? Number(b.elem.layerPriorityOffset) : 0;
    const bEff = b.priority + bOff;
    const aEff = a.priority + aOff;
    if (bEff !== aEff) return bEff - aEff;
    const lDiff = resolveLayerWeight(b.elem.layerDirection) - resolveLayerWeight(a.elem.layerDirection);
    if (lDiff !== 0) return lDiff;
    const wDiff = TRIGGER_MODE_WEIGHT[b.triggerMode] - TRIGGER_MODE_WEIGHT[a.triggerMode];
    if (wDiff !== 0) return wDiff;
    return b.stickyTurnsRemaining - a.stickyTurnsRemaining;
  });

  const activeElements: ActiveContextElement[] = [];
  let loreTokensUsed = 0;

  for (const cand of candidateEntries) {
    if (loreTokensUsed >= maxLoreTokens) break;
    const remaining = maxLoreTokens - loreTokensUsed;
    let finalSnippet = cand.snippet;
    let used = cand.rawTokens;

    if (used > remaining) {
      if (remaining < 16) {
        continue;
      }
      finalSnippet = `${cand.snippet.slice(0, Math.max(12, remaining * 4 - 3))}...`;
      used = Math.min(remaining, estimateTokenCount(finalSnippet));
    }

    if (loreTokensUsed + used > maxLoreTokens) {
      used = maxLoreTokens - loreTokensUsed;
    }

    loreTokensUsed += used;
    activeElements.push({
      assetId: String(cand.elem.sourceElementId || cand.elem.id),
      assetType: cand.elem.type || 'Element',
      title: cand.elem.title || 'Untitled Element',
      scope: cand.scope,
      triggerMode: cand.triggerMode,
      stickyTurnsRemaining: cand.stickyTurnsRemaining,
      cooldownRemaining: cand.cooldownRemaining,
      priority: cand.priority,
      tokensUsed: used,
      snippet: finalSnippet,
      matchedTrigger: cand.matchedTrigger,
      ...(cand.elem.layerDirection ? { layerDirection: cand.elem.layerDirection } : {}),
      ...(cand.elem.sourceLayerId ? { sourceLayerId: String(cand.elem.sourceLayerId) } : {}),
      ...(cand.elem.sourceLayerTitle ? { sourceLayerTitle: String(cand.elem.sourceLayerTitle) } : {}),
      ...(cand.elem.sourceLayerScale ? { sourceLayerScale: String(cand.elem.sourceLayerScale) } : {}),
      ...(cand.elem.sourceLayerRealm ? { sourceLayerRealm: String(cand.elem.sourceLayerRealm) } : {})
    });
  }

  const loreBudgetPercent =
    safeBudgetTokens > 0
      ? Math.round((loreTokensUsed / safeBudgetTokens) * 1000) / 10
      : 0;

  const payload: WorkingContextPayload = {
    campaignId,
    dbmSyncStatus: 'standalone',
    turnIndex,
    playMode,
    oocSteering: String(oocSteering || '').trim(),
    guidanceGems: {
      genre: guidanceGems.genre || 'Hard Science Fantasy',
      tone: guidanceGems.tone || 'Taut Noir',
      pacing: guidanceGems.pacing || 'Measured',
      pov: guidanceGems.pov || 'Third Person Limited',
      literaryDevices: Array.isArray(guidanceGems.literaryDevices)
        ? guidanceGems.literaryDevices
        : ['Sensory Grounding', 'Subtext'],
      structure: guidanceGems.structure || 'Scene-Sequel'
    },
    bastionResolvedOutcome: bastionResolvedOutcome
      ? {
          checkType: bastionResolvedOutcome.checkType,
          rollResult: bastionResolvedOutcome.rollResult,
          outcome: bastionResolvedOutcome.outcome,
          stateDeltas: Array.isArray(bastionResolvedOutcome.stateDeltas)
            ? [...bastionResolvedOutcome.stateDeltas]
            : [],
          ...(bastionResolvedOutcome.d1 !== undefined ? { d1: bastionResolvedOutcome.d1 } : {}),
          ...(bastionResolvedOutcome.d2 !== undefined ? { d2: bastionResolvedOutcome.d2 } : {}),
          ...(bastionResolvedOutcome.margin !== undefined
            ? { margin: bastionResolvedOutcome.margin }
            : {}),
          ...(bastionResolvedOutcome.targetCR !== undefined
            ? { targetCR: bastionResolvedOutcome.targetCR }
            : {}),
          locked: true
        }
      : null,
    activeElements,
    sceneMeters: Array.isArray(sceneMeters) ? sceneMeters.map((m) => ({ ...m })) : [],
    narrationFormat: {
      speakEmotesInBrackets: narrationFormat.speakEmotesInBrackets ?? true,
      muteParentheticalStageActions: narrationFormat.muteParentheticalStageActions ?? true,
      maxOutputSentences:
        Number.isFinite(Number(narrationFormat.maxOutputSentences)) &&
        Number(narrationFormat.maxOutputSentences) > 0
          ? Math.floor(Number(narrationFormat.maxOutputSentences))
          : 6
    },
    tokenBudget: {
      activeContextBudgetTokens: safeBudgetTokens,
      maxLoreTokens,
      loreTokensUsed,
      loreBudgetPercent
    },
    ...(layerStack ? { layerSummary: formatLayerStackSummaryForPrompt(layerStack) } : {})
  };

  return { payload, nextStickyState };
}

/**
 * Builds the 3-role partitioned runtime prompt (AIME-Narrator, Gem-NPC, Gem-Director),
 * keeping Layer 1 Guidance Gems strictly isolated from Layer 2 factual Traits and
 * locking AIME behind the resolved BASTION outcome.
 */
export function buildPartitionedStoryPrompt(
  payload: WorkingContextPayload,
  options: {
    playerInput?: string;
    recentTranscript?: string;
    sceneTitle?: string;
    hifiAnchorLine?: string;
    maxNewTokens?: number;
  } = {}
): PartitionedStoryPrompt {
  const {
    playerInput = '',
    recentTranscript = '',
    sceneTitle = 'Active Scene',
    hifiAnchorLine = '',
    maxNewTokens = 384
  } = options;

  const gems = payload.guidanceGems || {};
  const devices = Array.isArray(gems.literaryDevices) ? gems.literaryDevices.join(', ') : '';

  const narratorRole = [
    '[ROLE 1: AIME-Narrator (Scene Prose & Sensory Grounding)]',
    `- Genre: ${gems.genre || 'Hard Science Fantasy'} | Tone: ${gems.tone || 'Taut Noir'} | POV: ${gems.pov || 'Third Person Limited'}`,
    `- Literary Devices: ${devices || 'Sensory Grounding, Subtext'} | Max Sentences: ${payload.narrationFormat.maxOutputSentences}`,
    '- Ground descriptions in concrete tactile, acoustic, and visual telemetry without repeating identical phrasing.',
    '- NEVER alter or contradict the locked BASTION mechanical outcome below.'
  ].join('\n');

  const npcRole = [
    '[ROLE 2: Gem-NPC (Distinct Character Dialogue & Hidden Motives)]',
    '- Render NPC speech with Speaker prefixes (`Name: ...`), acoustic vocal cues in [brackets] such as [whispers] or [sighs], and silent stage actions in (parentheses) such as (checks the damaged relay).',
    '- Maintain distinct character agendas and hidden motives derived from Layer 2 Element Traits.'
  ].join('\n');

  const directorRole = [
    '[ROLE 3: Gem-Director (Pacing & Beat Progression)]',
    `- Pacing: ${gems.pacing || 'Measured'} | Structure: ${gems.structure || 'Scene-Sequel'} | Play Mode: ${payload.playMode}`,
    '- Advance scene stakes naturally via live Scene Meters without railroading player agency.'
  ].join('\n');

  const systemInstruction = [
    '=== LAYER 1: DIRECTORIAL GUIDANCE GEMS (STYLE & VOICE PARTITION) ===',
    narratorRole,
    npcRole,
    directorRole,
    '=== SYNTAX & GUARDRAILS ===',
    '- Keep responses concise, plain-text Markdown, free of assistant meta-chatter.',
    '- Use [bracketed] vocal emotes for spoken tone and (parenthetical) stage actions for silent motion.'
  ].join('\n\n');

  const layer2TraitsBlock =
    payload.activeElements.length > 0
      ? payload.activeElements
          .map(
            (el) => {
              const layerMeta =
                el.layerDirection && el.layerDirection !== 'self'
                  ? ` | layer=${el.layerDirection}${el.sourceLayerTitle ? ` (${el.sourceLayerTitle})` : ''}`
                  : '';
              return `- [${el.assetType} | ${el.assetId} | scope=${el.scope} | mode=${el.triggerMode} | sticky=${el.stickyTurnsRemaining} | pri=${el.priority}${layerMeta}] ${el.title}: ${el.snippet}`;
            }
          )
          .join('\n')
      : '- No active campaign-local elements triggered this turn.';

  const metersBlock =
    payload.sceneMeters.length > 0
      ? payload.sceneMeters
          .map((m) =>
            m.valueText
              ? `- ${m.label} (${m.id}): ${m.valueText}`
              : `- ${m.label} (${m.id}): ${m.current}${m.max !== undefined ? ` / ${m.max}` : ''}`
          )
          .join('\n')
      : '- No active scene meters.';

  const bastionBlock = payload.bastionResolvedOutcome
    ? [
        '=== LOCKED BASTION MECHANICAL RESOLUTION (IMMUTABLE) ===',
        `- Check: ${payload.bastionResolvedOutcome.checkType}`,
        `- Roll Result: ${payload.bastionResolvedOutcome.rollResult}`,
        `- Outcome: ${payload.bastionResolvedOutcome.outcome}`,
        `- State Deltas: ${payload.bastionResolvedOutcome.stateDeltas.join(', ') || 'none'}`
      ].join('\n')
    : '=== BASTION RESOLUTION ===\n- Narrative / Dialogue beat (no dice check required).';

  const oocBlock = payload.oocSteering
    ? `\n=== EPHEMERAL OOC STEERING (APPLY THIS TURN ONLY; NEVER SAVE TO CANON) ===\n${payload.oocSteering}`
    : '';

  const hifiBlock = hifiAnchorLine ? `\n=== HI-FI VISUAL ANCHOR ===\n${hifiAnchorLine}` : '';

  const layerSummaryBlock = payload.layerSummary
    ? `=== NARRATIVE LAYER STACK & ACTIVE REALMS ===\n${payload.layerSummary}`
    : '';

  const userPrompt = [
    `=== SCENE: ${sceneTitle} (Turn ${payload.turnIndex}, Mode: ${payload.playMode}) ===`,
    layerSummaryBlock,
    `=== LAYER 2: FACTUAL ELEMENT TRAITS (${payload.tokenBudget.loreTokensUsed}/${payload.tokenBudget.maxLoreTokens} tokens, <=25% cap) ===`,
    layer2TraitsBlock,
    '=== LIVE SCENE METERS ===',
    metersBlock,
    bastionBlock,
    hifiBlock,
    oocBlock,
    recentTranscript ? `=== RECENT TRANSCRIPT ===\n${recentTranscript}` : '',
    `=== PLAYER INPUT ===\n${playerInput || '(Continue scene)'}`
  ]
    .filter(Boolean)
    .join('\n\n');

  return {
    systemInstruction,
    userPrompt,
    maxNewTokens:
      Number.isFinite(maxNewTokens) && maxNewTokens > 0 ? Math.floor(maxNewTokens) : 384,
    stopSequences: ['\nPlayer:', '\nOperator:', '\n[OOC]'],
    roleDirectives: {
      narrator: narratorRole,
      npc: npcRole,
      director: directorRole
    }
  };
}
