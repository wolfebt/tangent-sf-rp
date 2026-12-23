import { createContext } from 'react';
import { createDefaultCronicleState } from '../../services/cronicleService.js';
import { DEFAULT_NARRATIVE_LAYERS } from '../../utils/narrativeLayerGraph.js';

export const StoryContext =
  globalThis.__TANGENT_STORY_CONTEXT__ ||
  (globalThis.__TANGENT_STORY_CONTEXT__ = createContext({}));

export const StoryActionsContext =
  globalThis.__TANGENT_STORY_ACTIONS_CONTEXT__ ||
  (globalThis.__TANGENT_STORY_ACTIONS_CONTEXT__ = createContext({}));

export const CampaignStorageContext =
  globalThis.__TANGENT_CAMPAIGN_STORAGE_CONTEXT__ ||
  (globalThis.__TANGENT_CAMPAIGN_STORAGE_CONTEXT__ = createContext(undefined));

export const CampaignScenariosContext =
  globalThis.__TANGENT_CAMPAIGN_SCENARIOS_CONTEXT__ ||
  (globalThis.__TANGENT_CAMPAIGN_SCENARIOS_CONTEXT__ = createContext(undefined));

export const CampaignElementsContext =
  globalThis.__TANGENT_CAMPAIGN_ELEMENTS_CONTEXT__ ||
  (globalThis.__TANGENT_CAMPAIGN_ELEMENTS_CONTEXT__ = createContext(undefined));

export const CampaignMapsContext =
  globalThis.__TANGENT_CAMPAIGN_MAPS_CONTEXT__ ||
  (globalThis.__TANGENT_CAMPAIGN_MAPS_CONTEXT__ = createContext(undefined));

export const CampaignLayersContext =
  globalThis.__TANGENT_CAMPAIGN_LAYERS_CONTEXT__ ||
  (globalThis.__TANGENT_CAMPAIGN_LAYERS_CONTEXT__ = createContext(undefined));

// Helper to format filenames as {name}-{type}.{ext}
export const formatExportFilename = (name, type, ext) => {
  const cleanName = (name || 'untitled')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]/g, '_')
    .replace(/_+/g, '_');
  const cleanType = (type || 'file')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]/g, '_');
  const cleanExt = ext.startsWith('.') ? ext : `.${ext}`;
  return `${cleanName}-${cleanType}${cleanExt}`;
};

export const LEGACY_DEFAULT_PROJECT_ID = 'proj_default_universe';

export const getDefaultProjectId = (user) =>
  (user?.uid ? `proj_default_${user.uid}` : LEGACY_DEFAULT_PROJECT_ID);

export const resolveProjectId = (rawId, user) => {
  const trimmed = typeof rawId === 'string' ? rawId.trim() : '';
  if (!trimmed || (trimmed === LEGACY_DEFAULT_PROJECT_ID && user?.uid)) {
    return getDefaultProjectId(user);
  }
  return trimmed;
};

export const DEFAULT_CREATIVE_STATE = {
  gems: [],
  storyCards: [],
  storyOutline: '',
  sceneBeats: '',
  storyDraft: '',
  linkedElements: []
};

export const DEFAULT_UNIVERSE_STATE = {
  id: LEGACY_DEFAULT_PROJECT_ID,
  projectName: 'Tangent Universe',
  description: 'Default Story Project',
  scenarios: [
    {
      id: 'elem_default_overview',
      title: 'Universe Overview',
      type: 'Scenario',
      content: '',
      children: []
    }
  ],
  maps: [],
  stages: [],
  dynamicStorySessions: {},
  customAssets: { terrains: [], objects: [], chunks: [] },
  creativeState: { ...DEFAULT_CREATIVE_STATE },
  cronicle: createDefaultCronicleState('Tangent Universe'),
  galleryModifiers: [],
  customTemplates: [],
  narrativeLayers: { ...DEFAULT_NARRATIVE_LAYERS },
  updatedAt: new Date().toISOString()
};

export const DELETED_STORY_IDS_KEY = 'tangent_deleted_story_ids';

export const getDeletedStoryIds = () => {
  try {
    const raw = localStorage.getItem(DELETED_STORY_IDS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
};

export const markStoryIdDeleted = (storyId) => {
  if (!storyId) return;
  try {
    const set = getDeletedStoryIds();
    set.add(storyId);
    localStorage.setItem(DELETED_STORY_IDS_KEY, JSON.stringify(Array.from(set)));
  } catch {}
};

export const unmarkStoryIdDeleted = (storyId) => {
  if (!storyId) return;
  try {
    const set = getDeletedStoryIds();
    if (set.has(storyId)) {
      set.delete(storyId);
      localStorage.setItem(DELETED_STORY_IDS_KEY, JSON.stringify(Array.from(set)));
    }
  } catch {}
};

export const stripStageManagedFromMapPatch = (patch) => {
  if (!patch || typeof patch !== 'object') return patch;
  const next = { ...patch };
  for (const key of ['tokens', 'objects', 'waypoints', 'regions', 'spawns']) {
    if (Array.isArray(next[key])) {
      next[key] = next[key].filter((item) => !item?.stageManaged);
    }
  }
  return next;
};
