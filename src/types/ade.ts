/**
 * @file ade.ts
 * @description Core TypeScript contracts and interfaces for the Adventure Development Environment (ADE)
 * and AIME Creative Suite ("The Art of AI Crafting").
 */

export interface AdeElementFieldValues {
  [key: string]: any;
}

/**
 * Importance rankings for linked assets in AIME Layer 3 (Asset Hub).
 * Controls how prominence and weighting are synthesized into generative prompts.
 */
export type AssetHubImportance = 'high' | 'typical' | 'low' | 'non_informative';

/**
 * Rich contextual link representation in the AIME Asset Hub.
 */
export interface LinkedAssetRef {
  assetId: string;
  assetType?: string;
  assetTitle?: string;
  importance: AssetHubImportance;
  annotation?: string; // Directorial note / the "why"
}

/**
 * Directorial guidance settings in AIME Layer 1 (Guidance Gems).
 */
export interface AimeGuidanceSettings {
  genre?: string;
  tone?: string;
  pacing?: string;
  pov?: string;
  literaryDevices?: string[];
  structure?: string;
  customGems?: Record<string, string[]>;
  [key: string]: any;
}

export type LoreTriggerLogic = 'OR' | 'AND_ANY' | 'AND_ALL' | 'NOT_ANY' | 'NOT_ALL';
export type ElementContextScope = 'global' | 'scene' | 'entity';

export type NarrativeScaleTier =
  | 'universe'
  | 'sector'
  | 'star_system'
  | 'world'
  | 'continent'
  | 'region'
  | 'city'
  | 'building'
  | 'site'
  | 'dimension'
  | 'custom';

export type NarrativeRealmType =
  | 'prime'
  | 'dream'
  | 'pocket'
  | 'alternate'
  | 'subspace'
  | 'astral'
  | 'virtual'
  | 'custom';

export type LayerMountDirection = 'self' | 'up' | 'side' | 'down';

export interface ParallelLayerMount {
  storyId: string;
  label?: string;
  relation?: 'sibling' | 'dimension' | 'faction_arc' | 'timeline';
  realmType?: NarrativeRealmType;
  active?: boolean;
  activationCondition?: string;
  includeElements?: boolean;
  includeMaps?: boolean;
  priorityOffset?: number;
}

export interface ChildLayerMount {
  storyId: string;
  label?: string;
  includeElements?: boolean;
  includeMaps?: boolean;
}

export interface StoryNarrativeLayersConfig {
  scaleTier: NarrativeScaleTier;
  realmType: NarrativeRealmType;
  realmLabel?: string;
  parentStoryId: string | null;
  parallelLayers: ParallelLayerMount[];
  childLayers: ChildLayerMount[];
  inheritAncestors: boolean;
  maxAncestorDepth?: number;
  layerAxioms?: string;
}

export interface ResolvedLayerNode {
  storyId: string;
  title: string;
  direction: LayerMountDirection;
  distance: number;
  scaleTier: NarrativeScaleTier;
  realmType: NarrativeRealmType;
  realmLabel?: string;
  relation?: string;
  active: boolean;
  activationCondition?: string;
  includeElements: boolean;
  includeMaps: boolean;
  priorityOffset: number;
  layerAxioms?: string;
}

export interface ResolvedNarrativeLayerStack {
  self: ResolvedLayerNode;
  up: ResolvedLayerNode[];
  side: ResolvedLayerNode[];
  down: ResolvedLayerNode[];
  breadcrumbChain: ResolvedLayerNode[];
  allMountedStoryIds: string[];
}

export interface LorebookTriggerConfig {
  primaryTriggers: string[] | string;
  secondaryTriggers?: string[] | string;
  triggerLogic?: LoreTriggerLogic;
  triggerRegex?: string;
  speakerFilter?: 'user_only' | 'npc_only' | 'any';
  priority?: number;
  budgetTokens?: number;
  requireCondition?: string;
  suppressCondition?: string;
  scope?: ElementContextScope;
  sceneId?: string;
  triggers?: string[] | string;
  stickyTurns?: number;
  cooldown?: number;
  cooldownTurns?: number;
}

export interface AdeElementRecord {
  id: string;
  title: string;
  type: string;
  category?: string;
  icon?: string;
  content?: string;
  description?: string;
  fields?: AdeElementFieldValues;
  guidance?: AimeGuidanceSettings;
  assetHub?: LinkedAssetRef[];
  linkedElements?: (string | LinkedAssetRef)[];
  lorebook?: LorebookTriggerConfig;
  dbmSyncStatus?: 'standalone' | 'synced' | 'modified' | null;
  scope?: ElementContextScope;
  sceneId?: string;
  triggers?: string[] | string;
  stickyTurns?: number;
  cooldown?: number;
  priority?: number;
  createdAt?: string | number;
  updatedAt?: string | number;
  authorId?: string;
  tags?: string[];
  sourceCollection?: string;
  imageUrl?: string | null;
  overridesElementId?: string | null;
  inheritedFromStoryId?: string | null;
  layerSyncStatus?: 'local_override' | 'promoted' | null;
  layerDirection?: LayerMountDirection;
  sourceLayerId?: string | null;
  sourceLayerTitle?: string | null;
  sourceLayerScale?: NarrativeScaleTier | string;
  sourceLayerRealm?: NarrativeRealmType | string;
  layerDistance?: number;
  isInheritedReadOnly?: boolean;
  [key: string]: any;
}

export interface AdePreflightIssue {
  id?: string;
  message: string;
  severity: 'error' | 'warning' | 'info';
  targetId?: string;
}

export interface AdePreflightTelemetry {
  score: number;
  issues: string[];
  warnings: string[];
}

export interface AdeScenarioRecord {
  id: string;
  title?: string;
  type?: string;
  content?: string;
  guidance?: AimeGuidanceSettings;
  assetHub?: LinkedAssetRef[];
  linkedElements?: (string | LinkedAssetRef)[];
  completedBeats?: number[];
  fields?: {
    goal?: string;
    summary?: string;
    sceneBeats?: string;
    completedBeats?: number[];
    [key: string]: any;
  };
  [key: string]: any;
}

export interface CronicleDeltaRecord {
  id: string;
  action?: string;
  target?: string;
  entityId?: string;
  explanation?: string;
  value?: any;
  [key: string]: any;
}

/**
 * Neuro-Symbolic Action Request emitted by generative models (AIME).
 * The generative model NEVER directly mutates game state; it must submit an action request
 * for deterministic adjudication and validation against Folio stats and 2d10 rules.
 */
export interface CronicleActionRequest {
  requestId: string;
  action: string;
  actorId?: string;
  targetId?: string;
  parameters?: Record<string, any>;
  proposedDelta?: Partial<CronicleDeltaRecord>;
  sensoryNarration?: string;
  timestamp?: number;
}

export interface CronicleValidationResult {
  allowed: boolean;
  refusalReason?: string;
  adjudicatedMandate?: any;
  appliedDelta?: CronicleDeltaRecord;
  error?: string;
}

