/**
 * @file turnBranchManager.ts
 * @description Immutable turn-tree, checkpoint, fork, and .md/.json/.aime export manager
 * for ADE Dynamic Story.
 * Guarantees:
 * - Inline turn editing for both Player and AIME turns
 * - Named Checkpoints & isolated `branchFromTurn(turnId)` forks without mutating original branches
 * - OOC steering is never persisted into canonical turn records
 * - Full one-click local export & round-trip import (.md, .json, .aime) with zero LaTeX/dollar symbols
 */

import type { AdeElementRecord } from '../../types/ade.ts';
import type {
  BastionOutcomeSummary,
  DynamicPlayMode,
  GuidanceGemsPayload,
  SceneMeter,
  StickyTrackerState
} from './workingContextAssembler.ts';

export type TurnRole = 'player' | 'aime' | 'system';

export interface StoryTurn {
  id: string;
  turnIndex: number;
  role: TurnRole;
  speaker: string;
  playMode: DynamicPlayMode;
  content: string;
  bastionOutcome?: BastionOutcomeSummary | null;
  activeElementIds?: string[];
  createdAt: string;
  editedAt?: string;
  originalContent?: string;
}

export interface StoryBranch {
  id: string;
  name: string;
  parentBranchId: string | null;
  forkedFromTurnId: string | null;
  createdAt: string;
  turns: StoryTurn[];
}

export interface StoryCheckpoint {
  id: string;
  label: string;
  branchId: string;
  turnId: string | null;
  turnIndex: number;
  createdAt: string;
  sceneMeters?: SceneMeter[];
  stickyState?: StickyTrackerState;
}

export interface TurnTreeState {
  campaignId: string;
  sceneTitle: string;
  activeBranchId: string;
  branches: Record<string, StoryBranch>;
  checkpoints: StoryCheckpoint[];
}

export interface AppendTurnInput {
  id?: string;
  role: TurnRole;
  speaker?: string;
  playMode?: DynamicPlayMode;
  content: string;
  bastionOutcome?: BastionOutcomeSummary | null;
  activeElementIds?: string[];
  createdAt?: string;
  // Explicitly ignored if accidentally passed so OOC steering never enters story canon
  oocSteering?: unknown;
}

export interface ExportSessionMetadata {
  campaignId: string;
  campaignTitle?: string;
  sceneTitle?: string;
  exportedAt?: string;
  workingCopies?: AdeElementRecord[];
  guidanceGems?: GuidanceGemsPayload;
  sceneMeters?: SceneMeter[];
}

function cloneTurns(turns: StoryTurn[]): StoryTurn[] {
  return turns.map((t) => ({
    ...t,
    ...(t.bastionOutcome
      ? {
          bastionOutcome: {
            ...t.bastionOutcome,
            stateDeltas: [...(t.bastionOutcome.stateDeltas || [])]
          }
        }
      : {}),
    ...(t.activeElementIds ? { activeElementIds: [...t.activeElementIds] } : {})
  }));
}

function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Creates a fresh immutable TurnTreeState with a root `branch_main`.
 */
export function createTurnTree(
  campaignId: string = 'camp_local_01',
  sceneTitle: string = 'Dynamic Story Scene'
): TurnTreeState {
  const mainId = 'branch_main';
  return {
    campaignId,
    sceneTitle,
    activeBranchId: mainId,
    branches: {
      [mainId]: {
        id: mainId,
        name: 'Main Timeline',
        parentBranchId: null,
        forkedFromTurnId: null,
        createdAt: new Date().toISOString(),
        turns: []
      }
    },
    checkpoints: []
  };
}

export function getActiveBranch(tree: TurnTreeState): StoryBranch {
  return tree.branches[tree.activeBranchId] || Object.values(tree.branches)[0]!;
}

export function getActiveTimeline(tree: TurnTreeState): StoryTurn[] {
  return getActiveBranch(tree)?.turns || [];
}

/**
 * Appends a canonical turn to the active branch without mutating prior state.
 * Strips any ephemeral `oocSteering` field so OOC steering is never saved to story canon.
 */
export function appendTurn(tree: TurnTreeState, input: AppendTurnInput): TurnTreeState {
  const activeBranch = getActiveBranch(tree);
  if (!activeBranch) return tree;

  const nextIndex = activeBranch.turns.length + 1;
  const newTurn: StoryTurn = {
    id: input.id || generateId('turn'),
    turnIndex: nextIndex,
    role: input.role,
    speaker: input.speaker || (input.role === 'player' ? 'Operator' : 'AIME'),
    playMode: input.playMode || 'dialogue_action_hybrid',
    content: String(input.content || '').trim(),
    ...(input.bastionOutcome
      ? {
          bastionOutcome: {
            checkType: input.bastionOutcome.checkType,
            rollResult: input.bastionOutcome.rollResult,
            outcome: input.bastionOutcome.outcome,
            stateDeltas: [...(input.bastionOutcome.stateDeltas || [])],
            locked: true
          }
        }
      : {}),
    ...(Array.isArray(input.activeElementIds)
      ? { activeElementIds: [...input.activeElementIds] }
      : {}),
    createdAt: input.createdAt || new Date().toISOString()
  };

  return {
    ...tree,
    branches: {
      ...tree.branches,
      [activeBranch.id]: {
        ...activeBranch,
        turns: [...activeBranch.turns, newTurn]
      }
    }
  };
}

/**
 * Edits a player or AIME turn inline on the active branch without altering other branches.
 */
export function editTurnInline(
  tree: TurnTreeState,
  turnId: string,
  newContent: string
): TurnTreeState {
  const activeBranch = getActiveBranch(tree);
  if (!activeBranch) return tree;

  const idx = activeBranch.turns.findIndex((t) => t.id === turnId);
  if (idx < 0) return tree;

  const updatedTurns = activeBranch.turns.map((t, i) => {
    if (i !== idx) return t;
    return {
      ...t,
      originalContent: t.originalContent ?? t.content,
      content: String(newContent),
      editedAt: new Date().toISOString()
    };
  });

  return {
    ...tree,
    branches: {
      ...tree.branches,
      [activeBranch.id]: {
        ...activeBranch,
        turns: updatedTurns
      }
    }
  };
}

/**
 * Creates a named Checkpoint anchored to a turn (defaults to the latest turn on the active branch).
 */
export function createCheckpoint(
  tree: TurnTreeState,
  label: string,
  turnId?: string | null,
  snapshot: { sceneMeters?: SceneMeter[]; stickyState?: StickyTrackerState } = {}
): { tree: TurnTreeState; checkpoint: StoryCheckpoint } {
  const activeBranch = getActiveBranch(tree);
  const turns = activeBranch?.turns || [];
  const targetTurn =
    (turnId ? turns.find((t) => t.id === turnId) : turns[turns.length - 1]) || null;

  const checkpoint: StoryCheckpoint = {
    id: generateId('ckpt'),
    label: String(label || `Checkpoint Turn ${targetTurn?.turnIndex ?? 0}`).trim(),
    branchId: activeBranch.id,
    turnId: targetTurn?.id ?? null,
    turnIndex: targetTurn?.turnIndex ?? 0,
    createdAt: new Date().toISOString(),
    ...(snapshot.sceneMeters
      ? { sceneMeters: snapshot.sceneMeters.map((m) => ({ ...m })) }
      : {}),
    ...(snapshot.stickyState
      ? { stickyState: JSON.parse(JSON.stringify(snapshot.stickyState)) }
      : {})
  };

  return {
    tree: {
      ...tree,
      checkpoints: [checkpoint, ...tree.checkpoints]
    },
    checkpoint
  };
}

/**
 * Forks an isolated branch starting from `turnId` (inclusive) without altering the source branch.
 */
export function branchFromTurn(
  tree: TurnTreeState,
  turnId: string,
  branchName?: string,
  snapshot: { sceneMeters?: SceneMeter[]; stickyState?: StickyTrackerState } = {}
): { tree: TurnTreeState; newBranchId: string } {
  const activeBranch = getActiveBranch(tree);
  if (!activeBranch) {
    return { tree, newBranchId: tree.activeBranchId };
  }

  const cutIndex = activeBranch.turns.findIndex((t) => t.id === turnId);
  if (cutIndex < 0) {
    return { tree, newBranchId: activeBranch.id };
  }

  const slicedTurns = cloneTurns(activeBranch.turns.slice(0, cutIndex + 1));
  const newBranchId = generateId('branch');
  const resolvedName =
    String(branchName || '').trim() ||
    `Fork from Turn ${slicedTurns[slicedTurns.length - 1]?.turnIndex ?? cutIndex + 1}`;

  const forkedBranch: StoryBranch = {
    id: newBranchId,
    name: resolvedName,
    parentBranchId: activeBranch.id,
    forkedFromTurnId: turnId,
    createdAt: new Date().toISOString(),
    turns: slicedTurns
  };

  const checkpoint: StoryCheckpoint = {
    id: generateId('ckpt'),
    label: `Branch Point: ${resolvedName}`,
    branchId: activeBranch.id,
    turnId,
    turnIndex: slicedTurns[slicedTurns.length - 1]?.turnIndex ?? cutIndex + 1,
    createdAt: new Date().toISOString(),
    ...(snapshot.sceneMeters
      ? { sceneMeters: snapshot.sceneMeters.map((m) => ({ ...m })) }
      : {}),
    ...(snapshot.stickyState
      ? { stickyState: JSON.parse(JSON.stringify(snapshot.stickyState)) }
      : {})
  };

  return {
    newBranchId,
    tree: {
      ...tree,
      activeBranchId: newBranchId,
      branches: {
        ...tree.branches,
        [newBranchId]: forkedBranch
      },
      checkpoints: [checkpoint, ...tree.checkpoints]
    }
  };
}

export function switchBranch(tree: TurnTreeState, branchId: string): TurnTreeState {
  if (!tree.branches[branchId]) return tree;
  return {
    ...tree,
    activeBranchId: branchId
  };
}

function sanitizePlainTextExport(text: string): string {
  return String(text || '').replace(/\$/g, 'USD ');
}

/**
 * Exports the active Dynamic Story session as 100 percent plain-text Markdown (no LaTeX, no dollar signs).
 */
export function exportSessionToMarkdown(
  tree: TurnTreeState,
  metadata: ExportSessionMetadata = { campaignId: tree.campaignId }
): string {
  const activeBranch = getActiveBranch(tree);
  const title = sanitizePlainTextExport(metadata.campaignTitle || tree.sceneTitle || 'Dynamic Story Session');
  const exportedAt = metadata.exportedAt || new Date().toISOString();

  const lines: string[] = [
    `# ${title}`,
    '',
    `- **Campaign ID:** \`${tree.campaignId}\``,
    `- **Active Branch:** \`${activeBranch.name}\` (\`${activeBranch.id}\`)`,
    `- **Working Copy Mode:** \`standalone\``,
    `- **Exported:** ${exportedAt}`,
    ''
  ];

  if (metadata.guidanceGems) {
    lines.push('## Guidance Gems (Layer 1)');
    for (const [k, v] of Object.entries(metadata.guidanceGems)) {
      if (!v || (Array.isArray(v) && v.length === 0)) continue;
      lines.push(`- **${k}:** ${sanitizePlainTextExport(Array.isArray(v) ? v.join(', ') : String(v))}`);
    }
    lines.push('');
  }

  if (Array.isArray(metadata.sceneMeters) && metadata.sceneMeters.length > 0) {
    lines.push('## Live Scene Meters');
    for (const m of metadata.sceneMeters) {
      const val = m.valueText
        ? m.valueText
        : `${m.current}${m.max !== undefined ? ` / ${m.max}` : ''}`;
      lines.push(`- **${sanitizePlainTextExport(m.label)}:** ${sanitizePlainTextExport(val)}`);
    }
    lines.push('');
  }

  lines.push('## Story Transcript');
  lines.push('');

  if (activeBranch.turns.length === 0) {
    lines.push('*No turns recorded yet.*');
  } else {
    for (const turn of activeBranch.turns) {
      lines.push(`### Turn ${turn.turnIndex} — ${sanitizePlainTextExport(turn.speaker)} (${turn.playMode})`);
      if (turn.bastionOutcome) {
        lines.push(
          `> BASTION Check: ${sanitizePlainTextExport(turn.bastionOutcome.checkType)} -> Roll ${turn.bastionOutcome.rollResult} (${turn.bastionOutcome.outcome})`
        );
      }
      lines.push('');
      lines.push(sanitizePlainTextExport(turn.content));
      lines.push('');
    }
  }

  return lines.join('\n');
}

/**
 * Exports full Dynamic Story session state to portable JSON.
 */
export function exportSessionToJson(
  tree: TurnTreeState,
  metadata: ExportSessionMetadata = { campaignId: tree.campaignId }
): string {
  const payload = {
    format: 'tangent-dynamic-story-json',
    version: '1.0',
    dbmSyncStatus: 'standalone',
    exportedAt: metadata.exportedAt || new Date().toISOString(),
    metadata: {
      campaignId: metadata.campaignId || tree.campaignId,
      campaignTitle: metadata.campaignTitle || tree.sceneTitle,
      sceneTitle: metadata.sceneTitle || tree.sceneTitle
    },
    guidanceGems: metadata.guidanceGems || {},
    sceneMeters: metadata.sceneMeters || [],
    workingCopies: metadata.workingCopies || [],
    turnTree: tree
  };
  return JSON.stringify(payload, null, 2);
}

/**
 * Exports the full session as a portable `.aime` bundle conforming to AIME schema v1.0.
 */
export function exportSessionToAimeBundle(
  tree: TurnTreeState,
  options: {
    workingCopies?: AdeElementRecord[];
    guidanceGems?: GuidanceGemsPayload;
    sceneMeters?: SceneMeter[];
    metadata?: ExportSessionMetadata;
  } = {}
): string {
  const now = options.metadata?.exportedAt || new Date().toISOString();
  const bundle = {
    schema: 'https://tangent-rpg.com/schemas/aime-asset-v1.json',
    aimeVersion: '1.0',
    assetType: 'DynamicStorySession',
    dbmSyncStatus: 'standalone',
    id: `aime_story_${tree.campaignId}`,
    title: options.metadata?.campaignTitle || tree.sceneTitle || 'Dynamic Story Session',
    guidance: options.guidanceGems || {},
    sceneMeters: options.sceneMeters || [],
    workingCopies: options.workingCopies || [],
    turnTree: tree,
    updatedAt: now
  };
  return JSON.stringify(bundle, null, 2);
}

/**
 * Imports and validates a `.json` or `.aime` Dynamic Story bundle back into live state.
 */
export function importSessionBundle(rawString: string): {
  turnTree: TurnTreeState;
  workingCopies: AdeElementRecord[];
  guidanceGems: GuidanceGemsPayload;
  sceneMeters: SceneMeter[];
  metadata: ExportSessionMetadata;
} {
  const parsed = JSON.parse(rawString);
  if (!parsed || typeof parsed !== 'object' || !parsed.turnTree || !parsed.turnTree.branches) {
    throw new Error('Invalid Dynamic Story session bundle: missing turnTree.');
  }

  const tree: TurnTreeState = {
    campaignId: String(parsed.turnTree.campaignId || parsed.metadata?.campaignId || 'camp_imported'),
    sceneTitle: String(parsed.turnTree.sceneTitle || parsed.title || 'Imported Dynamic Story'),
    activeBranchId: String(
      parsed.turnTree.activeBranchId || Object.keys(parsed.turnTree.branches)[0] || 'branch_main'
    ),
    branches: parsed.turnTree.branches,
    checkpoints: Array.isArray(parsed.turnTree.checkpoints) ? parsed.turnTree.checkpoints : []
  };

  return {
    turnTree: tree,
    workingCopies: Array.isArray(parsed.workingCopies) ? parsed.workingCopies : [],
    guidanceGems: (parsed.guidanceGems || parsed.guidance || {}) as GuidanceGemsPayload,
    sceneMeters: Array.isArray(parsed.sceneMeters) ? parsed.sceneMeters : [],
    metadata: {
      campaignId: tree.campaignId,
      campaignTitle: parsed.metadata?.campaignTitle || parsed.title || tree.sceneTitle,
      sceneTitle: tree.sceneTitle,
      exportedAt: parsed.updatedAt || parsed.exportedAt
    }
  };
}
