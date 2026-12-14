/**
 * @file routeLoaders.js
 * @description Centralized dynamic import factories and idempotent chunk prefetching
 * for top-level application sections.
 */

export const routeLoaders = {
  home: () => import('../pages/Home'),
  compendium: () => import('../pages/Compendium'),
  dbm: () => import('../pages/DBM'),
  folio: () => import('../pages/Folio'),
  foundry: () => import('../pages/Foundry/FoundryApp'),
  spectator: () => import('../pages/Foundry/MapMaker/PlayerSpectatorView'),
  network: () => import('../pages/NetworkPage'),
  comms: () => import('../pages/CommsPage'),
  squads: () => import('../pages/SquadsPage'),
  stage: () => import('../components/VTT/TripartiteStageView')
};

const ROUTE_ALIASES = {
  rules: 'compendium',
  cortex: 'dbm',
  ade: 'foundry'
};

const prefetchedRoutes = new Set();

export function prefetchRoute(routeKey) {
  if (!routeKey) return;
  const resolvedKey = ROUTE_ALIASES[routeKey] || routeKey;
  if (prefetchedRoutes.has(resolvedKey)) return;
  const loader = routeLoaders[resolvedKey];
  if (typeof loader !== 'function') return;
  prefetchedRoutes.add(resolvedKey);
  try {
    Promise.resolve(loader()).catch(() => {
      prefetchedRoutes.delete(resolvedKey);
    });
  } catch {
    prefetchedRoutes.delete(resolvedKey);
  }
}
