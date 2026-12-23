import React, { createContext, useContext, useMemo } from 'react';
import {
  DBMCatalogProvider,
  useDBMCatalog,
  useDBMSync
} from './dbm/DBMCatalogContext.jsx';
import {
  DBMNavProvider,
  useDBMNav
} from './dbm/DBMNavContext.jsx';

export {
  TOMBSTONES_KEY,
  CUSTOM_ENTRIES_KEY,
  loadCompendiumCatalog,
  getOmnicortexCustomEntries,
  saveOmnicortexCustomEntry,
  removeOmnicortexCustomEntry,
  getOmnicortexTombstones,
  addOmnicortexTombstone,
  addScopedOmnicortexTombstone,
  removeOmnicortexTombstones,
  removeScopedOmnicortexTombstone,
  clearOmnicortexTombstones,
  isOmnicortexDeleted,
  filterInitialData,
  mergeSeedsWithDocs,
  getFallbackSeedForCategory
} from '../utils/omnicortexPersistence.js';

export {
  DBMCatalogProvider,
  useDBMCatalog,
  useDBMSync,
  DBMNavProvider,
  useDBMNav
};

const DBMContext =
  globalThis.__TANGENT_DBM_CONTEXT__ ||
  (globalThis.__TANGENT_DBM_CONTEXT__ = createContext(null));

const DBMCompositeBridge = ({ children }) => {
  const catalog = useDBMCatalog();
  const sync = useDBMSync();
  const nav = useDBMNav();

  const contextValue = useMemo(() => ({
    ...catalog,
    ...sync,
    ...nav
  }), [catalog, sync, nav]);

  return (
    <DBMContext.Provider value={contextValue}>
      {children}
    </DBMContext.Provider>
  );
};

export const useDBM = () => {
  const composite = useContext(DBMContext);
  return composite || {};
};

export const DBMProvider = ({ children }) => (
  <DBMCatalogProvider>
    <DBMNavProvider>
      <DBMCompositeBridge>
        {children}
      </DBMCompositeBridge>
    </DBMNavProvider>
  </DBMCatalogProvider>
);
