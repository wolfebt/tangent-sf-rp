/**
 * @file omnicortexSeedLoader.js
 * @description Hybrid dynamic-import + Node-sync loader for the 14 heavy static
 *   Omnicortex catalog modules (~11.6 MB uncompressed / ~3.3 MB gzip across
 *   data-species-catalog, data-factions, data-pillars, data-invocations,
 *   data-equipment, data-archetypes, and data-synthesis).
 *   - In the browser / PWA: loads chunks on demand via literal dynamic import()
 *     so cold boots on /, /compendium, and /network never download them.
 *   - In Node test / script runtimes: loads the ESM data modules synchronously
 *     via process.getBuiltinModule('node:module').createRequire(import.meta.url)
 *     so all synchronous engine and persistence callers stay 100% deterministic.
 */

export const HEAVY_SEED_CAT_KEYS = Object.freeze([
  'archetypes',
  'species',
  'species_lineage',
  'occupations',
  'origins',
  'factions',
  'weaponry',
  'armoring',
  'gear',
  'mecha',
  'architecture',
  'other',
  'augmentations',
  'invocations',
  'synthesis'
]);

const NODE_MODULE_PATHS = {
  archetypes: { rel: '../data/archetypesData.js', exportName: 'DEFAULT_ARCHETYPES' },
  species: { rel: '../data/speciesData.js', exportName: 'DEFAULT_SPECIES' },
  species_lineage: { rel: '../data/speciesData.js', exportName: 'SPECIES_LINEAGES' },
  occupations: { rel: '../data/occupationsData.js', exportName: 'DEFAULT_OCCUPATIONS' },
  origins: { rel: '../data/originsData.js', exportName: 'DEFAULT_ORIGINS' },
  factions: { rel: '../data/factionsData.js', exportName: 'DEFAULT_FACTIONS' },
  weaponry: { rel: '../data/weaponryData.js', exportName: 'DEFAULT_WEAPONRY' },
  armoring: { rel: '../data/armoringData.js', exportName: 'DEFAULT_ARMORING' },
  gear: { rel: '../data/gearData.js', exportName: 'DEFAULT_GEAR' },
  mecha: { rel: '../data/mechaData.js', exportName: 'DEFAULT_MECHA' },
  architecture: { rel: '../data/architectureData.js', exportName: 'DEFAULT_ARCHITECTURE' },
  other: { rel: '../data/otherPropertyData.js', exportName: 'DEFAULT_OTHER_PROPERTY' },
  augmentations: { rel: '../data/augmentationsData.js', exportName: 'DEFAULT_AUGMENTATIONS' },
  invocations: { rel: '../data/invocationsData.js', exportName: 'DEFAULT_INVOCATIONS' },
  synthesis: { rel: '../data/synthesisData.js', exportName: 'DEFAULT_SYNTHESIS' }
};

// Literal relative dynamic import() specifiers so Vite/Rolldown preserves named data-* chunks
const DYNAMIC_LOADERS = [
  () => import('../data/archetypesData.js').then((m) => {
    seedCache.archetypes = Array.isArray(m.DEFAULT_ARCHETYPES) ? m.DEFAULT_ARCHETYPES : [];
  }),
  () => import('../data/speciesData.js').then((m) => {
    seedCache.species = Array.isArray(m.DEFAULT_SPECIES) ? m.DEFAULT_SPECIES : [];
    seedCache.species_lineage = Array.isArray(m.SPECIES_LINEAGES) ? m.SPECIES_LINEAGES : [];
    if (typeof m.resolveSpeciesLineageName === 'function') {
      resolveSpeciesLineageNameFn = m.resolveSpeciesLineageName;
    }
  }),
  () => import('../data/occupationsData.js').then((m) => {
    seedCache.occupations = Array.isArray(m.DEFAULT_OCCUPATIONS) ? m.DEFAULT_OCCUPATIONS : [];
  }),
  () => import('../data/originsData.js').then((m) => {
    seedCache.origins = Array.isArray(m.DEFAULT_ORIGINS) ? m.DEFAULT_ORIGINS : [];
  }),
  () => import('../data/factionsData.js').then((m) => {
    seedCache.factions = Array.isArray(m.DEFAULT_FACTIONS) ? m.DEFAULT_FACTIONS : [];
  }),
  () => import('../data/weaponryData.js').then((m) => {
    seedCache.weaponry = Array.isArray(m.DEFAULT_WEAPONRY) ? m.DEFAULT_WEAPONRY : [];
  }),
  () => import('../data/armoringData.js').then((m) => {
    seedCache.armoring = Array.isArray(m.DEFAULT_ARMORING) ? m.DEFAULT_ARMORING : [];
  }),
  () => import('../data/gearData.js').then((m) => {
    seedCache.gear = Array.isArray(m.DEFAULT_GEAR) ? m.DEFAULT_GEAR : [];
  }),
  () => import('../data/mechaData.js').then((m) => {
    seedCache.mecha = Array.isArray(m.DEFAULT_MECHA) ? m.DEFAULT_MECHA : [];
  }),
  () => import('../data/architectureData.js').then((m) => {
    seedCache.architecture = Array.isArray(m.DEFAULT_ARCHITECTURE) ? m.DEFAULT_ARCHITECTURE : [];
  }),
  () => import('../data/otherPropertyData.js').then((m) => {
    seedCache.other = Array.isArray(m.DEFAULT_OTHER_PROPERTY) ? m.DEFAULT_OTHER_PROPERTY : [];
  }),
  () => import('../data/augmentationsData.js').then((m) => {
    seedCache.augmentations = Array.isArray(m.DEFAULT_AUGMENTATIONS) ? m.DEFAULT_AUGMENTATIONS : [];
  }),
  () => import('../data/invocationsData.js').then((m) => {
    seedCache.invocations = Array.isArray(m.DEFAULT_INVOCATIONS) ? m.DEFAULT_INVOCATIONS : [];
  }),
  () => import('../data/synthesisData.js').then((m) => {
    seedCache.synthesis = Array.isArray(m.DEFAULT_SYNTHESIS) ? m.DEFAULT_SYNTHESIS : [];
  })
];

const seedCache = Object.create(null);
let resolveSpeciesLineageNameFn = null;
let heavySeedsReady = false;
let inFlightPromise = null;
const subscribers = new Set();

function notifySubscribers() {
  for (const listener of subscribers) {
    try {
      listener();
    } catch {
      // Ignore subscriber errors
    }
  }
}

function tryLoadNodeModuleSync(relPath) {
  try {
    const proc = globalThis['process'];
    if (!proc || !proc.versions || !proc.versions.node) return null;
    if (typeof proc.getBuiltinModule !== 'function') return null;

    const moduleMod = proc.getBuiltinModule('node:module');
    const pathMod = proc.getBuiltinModule('node:path');
    const urlMod = proc.getBuiltinModule('node:url');
    if (!moduleMod || typeof moduleMod.createRequire !== 'function' || !pathMod || !urlMod) return null;

    const req = moduleMod.createRequire(import.meta.url);
    const currentDir = pathMod.dirname(urlMod.fileURLToPath(import.meta.url));
    const targetPath = pathMod.resolve(currentDir, relPath);
    return req(targetPath);
  } catch {
    return null;
  }
}

function populateKeySync(catKey) {
  const entry = NODE_MODULE_PATHS[catKey];
  if (!entry) return null;
  const mod = tryLoadNodeModuleSync(entry.rel);
  if (!mod) return null;

  if (entry.rel === '../data/speciesData.js') {
    seedCache.species = Array.isArray(mod.DEFAULT_SPECIES) ? mod.DEFAULT_SPECIES : [];
    seedCache.species_lineage = Array.isArray(mod.SPECIES_LINEAGES) ? mod.SPECIES_LINEAGES : [];
    if (typeof mod.resolveSpeciesLineageName === 'function') {
      resolveSpeciesLineageNameFn = mod.resolveSpeciesLineageName;
    }
    return seedCache[catKey];
  }

  const val = mod[entry.exportName];
  seedCache[catKey] = Array.isArray(val) ? val : [];
  return seedCache[catKey];
}

/**
 * Returns the cached heavy seed array for `catKey` synchronously.
 * In Node/Vitest runtimes, lazily loads and caches the module synchronously on first access.
 * In browser runtimes prior to `loadAllHeavyOmnicortexSeeds()`, returns `[]`.
 */
export function getHeavySeedSync(catKey) {
  if (Array.isArray(seedCache[catKey])) {
    return seedCache[catKey];
  }
  const loaded = populateKeySync(catKey);
  return Array.isArray(loaded) ? loaded : [];
}

/**
 * Returns cached `SPECIES_LINEAGES` synchronously (Node-sync fallback supported).
 */
export function getSpeciesLineagesSync() {
  return getHeavySeedSync('species_lineage');
}

/**
 * Calls `resolveSpeciesLineageName` when `speciesData` is loaded/cached (or Node-sync loaded),
 * otherwise falls back cleanly to extracting the raw parent_species / lineage string.
 */
export function resolveSpeciesLineageNameSafe(rawInput, lineagesList) {
  if (!resolveSpeciesLineageNameFn) {
    populateKeySync('species_lineage');
  }
  if (typeof resolveSpeciesLineageNameFn === 'function') {
    const activeLineages = Array.isArray(lineagesList) && lineagesList.length > 0
      ? lineagesList
      : getSpeciesLineagesSync();
    return resolveSpeciesLineageNameFn(rawInput, activeLineages);
  }
  if (typeof rawInput === 'object' && rawInput !== null) {
    return String(rawInput.parent_species || rawInput.lineage || '');
  }
  return String(rawInput || '');
}

/**
 * Returns true once all heavy Omnicortex seed modules have been loaded in memory.
 */
export function isHeavySeedsReady() {
  return heavySeedsReady;
}

/**
 * Subscribes to heavy seed hydration completion events.
 */
export function subscribeHeavySeeds(listener) {
  if (typeof listener !== 'function') return () => {};
  subscribers.add(listener);
  return () => {
    subscribers.delete(listener);
  };
}

/**
 * Idempotent single-flight loader for all 14 heavy Omnicortex data modules.
 * Loads synchronously in Node runtimes and via parallel dynamic import() in browsers.
 */
export async function loadAllHeavyOmnicortexSeeds() {
  if (heavySeedsReady) {
    return true;
  }
  if (inFlightPromise) {
    return inFlightPromise;
  }

  inFlightPromise = (async () => {
    // Fast synchronous path in Node runtimes (Vitest / node:test / scripts)
    const proc = globalThis['process'];
    if (proc?.versions?.node && typeof proc.getBuiltinModule === 'function') {
      let nodeLoadedAll = true;
      for (const k of HEAVY_SEED_CAT_KEYS) {
        if (!Array.isArray(seedCache[k]) && populateKeySync(k) === null) {
          nodeLoadedAll = false;
        }
      }
      if (nodeLoadedAll) {
        heavySeedsReady = true;
        notifySubscribers();
        return true;
      }
    }

    await Promise.all(DYNAMIC_LOADERS.map((fn) => fn()));
    heavySeedsReady = true;
    notifySubscribers();
    return true;
  })().catch((err) => {
    inFlightPromise = null;
    console.warn('[omnicortexSeedLoader] Failed to load heavy Omnicortex seeds:', err);
    return false;
  });

  return inFlightPromise;
}
