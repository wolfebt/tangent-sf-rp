import React, { createContext, useContext, useMemo, useState } from 'react';

export const FolioSyncStatusStateContext =
  globalThis.__TANGENT_FOLIO_SYNC_STATUS_STATE_CTX__ ||
  (globalThis.__TANGENT_FOLIO_SYNC_STATUS_STATE_CTX__ = createContext(null));

export const FolioSyncStatusDispatchContext =
  globalThis.__TANGENT_FOLIO_SYNC_STATUS_DISPATCH_CTX__ ||
  (globalThis.__TANGENT_FOLIO_SYNC_STATUS_DISPATCH_CTX__ = createContext(null));

const FALLBACK_STATE = Object.freeze({
  cloudSaveStatus: 'idle',
  lastSavedTime: null
});

const NOOP = () => {};
const FALLBACK_DISPATCH = Object.freeze({
  setCloudSaveStatus: NOOP,
  setLastSavedTime: NOOP
});

/**
 * Split State + Dispatch provider for Folio save/sync telemetry.
 * Writers (e.g. FolioIdentityContext) subscribe only to the dispatch context so
 * status flips ('saving' -> 'saved') never invalidate the identity/stats/inventory/vitals slices.
 */
export const FolioSyncStatusProvider = ({ children }) => {
  const [cloudSaveStatus, setCloudSaveStatus] = useState('idle');
  const [lastSavedTime, setLastSavedTime] = useState(null);

  const stateValue = useMemo(
    () => ({
      cloudSaveStatus,
      lastSavedTime
    }),
    [cloudSaveStatus, lastSavedTime]
  );

  const dispatchValue = useMemo(
    () => ({
      setCloudSaveStatus,
      setLastSavedTime
    }),
    []
  );

  return (
    <FolioSyncStatusDispatchContext.Provider value={dispatchValue}>
      <FolioSyncStatusStateContext.Provider value={stateValue}>
        {children}
      </FolioSyncStatusStateContext.Provider>
    </FolioSyncStatusDispatchContext.Provider>
  );
};

export const useFolioSyncStatus = () => {
  const context = useContext(FolioSyncStatusStateContext);
  return context || FALLBACK_STATE;
};

export const useFolioSyncStatusDispatch = () => {
  const context = useContext(FolioSyncStatusDispatchContext);
  return context || FALLBACK_DISPATCH;
};

export default FolioSyncStatusProvider;
