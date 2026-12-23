/**
 * @file dbmSliceIsolation.test.jsx
 * @description Verifies granular DBM context slice isolation:
 *  - DBMNavContext updates trigger 0 re-renders on useDBMCatalog() and useDBMSync() subscribers.
 *  - useDBM() backward-compatible facade exposes catalog, sync, and nav properties.
 *  - useDBMSync().deleteEntry performs targeted deleteDoc with 0 getDocs calls.
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, cleanup, act, waitFor } from '@testing-library/react';

const mockDeleteDoc = vi.fn(async () => undefined);
const mockGetDocs = vi.fn(async () => ({ docs: [] }));
const mockDoc = vi.fn((db, col, id) => ({ path: `${col}/${id}`, col, id }));

vi.mock('../../../firebase', () => ({
  db: { _mock: true },
  auth: { currentUser: { uid: 'slice-test-uid' } },
  isFirestoreQuotaExhausted: () => false,
  handleFirestoreQuotaError: vi.fn()
}));

vi.mock('firebase/firestore', () => ({
  collection: vi.fn((db, col) => ({ path: col })),
  onSnapshot: vi.fn(() => () => {}),
  doc: (...args) => mockDoc(...args),
  setDoc: vi.fn(async () => undefined),
  deleteDoc: (...args) => mockDeleteDoc(...args),
  getDocs: (...args) => mockGetDocs(...args)
}));

vi.mock('firebase/auth', () => ({
  onAuthStateChanged: vi.fn((auth, cb) => {
    cb({ uid: 'slice-test-uid' });
    return () => {};
  })
}));

import {
  DBMProvider,
  useDBM,
  useDBMCatalog,
  useDBMSync,
  useDBMNav
} from '../../DBMContext.jsx';

describe('DBMContext Granular Slice Isolation', () => {
  beforeEach(() => {
    mockDeleteDoc.mockClear();
    mockGetDocs.mockClear();
    mockDoc.mockClear();
  });

  afterEach(() => {
    cleanup();
  });

  it('does not re-render useDBMCatalog or useDBMSync subscribers on DBMNavContext updates', async () => {
    let catalogRenders = 0;
    let syncRenders = 0;
    let navApi = null;
    let facadeApi = null;

    const CatalogProbe = () => {
      catalogRenders += 1;
      useDBMCatalog();
      return null;
    };

    const SyncProbe = () => {
      syncRenders += 1;
      useDBMSync();
      return null;
    };

    const NavProbe = () => {
      navApi = useDBMNav();
      return null;
    };

    const FacadeProbe = () => {
      facadeApi = useDBM();
      return null;
    };

    render(
      <DBMProvider>
        <CatalogProbe />
        <SyncProbe />
        <NavProbe />
        <FacadeProbe />
      </DBMProvider>
    );

    await waitFor(() => expect(navApi?.navigateToCategory).toBeTypeOf('function'));

    // Snapshot render counts after initial mount/auth settlement
    const initialCatalogRenders = catalogRenders;
    const initialSyncRenders = syncRenders;

    act(() => {
      navApi.setActiveCategory('weaponry');
      navApi.setIsSidebarOpen(false);
    });

    act(() => {
      navApi.navigateToCategory('armoring', null);
    });

    act(() => {
      navApi.handleBack();
    });

    expect(catalogRenders).toBe(initialCatalogRenders);
    expect(syncRenders).toBe(initialSyncRenders);

    // Verify backward-compatible useDBM() facade exposes all expected fields
    expect(facadeApi.dbData).toBeTruthy();
    expect(facadeApi.saveEntry).toBeTypeOf('function');
    expect(facadeApi.moveEntry).toBeTypeOf('function');
    expect(facadeApi.deleteEntry).toBeTypeOf('function');
    expect(facadeApi.activeCategory).toBe('species');
    expect(facadeApi.navigateToCategory).toBeTypeOf('function');
    expect(facadeApi.handleExportMasterJSON).toBeTypeOf('function');
    expect(facadeApi.ensureCompendiumLoaded).toBeTypeOf('function');
  });

  it('performs targeted deleteDoc with zero getDocs scans via useDBMSync().deleteEntry', async () => {
    let syncApi = null;
    const SyncProbe = () => {
      syncApi = useDBMSync();
      return null;
    };

    render(
      <DBMProvider>
        <SyncProbe />
      </DBMProvider>
    );

    await waitFor(() => expect(syncApi?.deleteEntry).toBeTypeOf('function'));

    await act(async () => {
      await syncApi.deleteEntry('wpn-pulse-1', 'weaponry');
    });

    expect(mockGetDocs).not.toHaveBeenCalled();
    expect(mockDeleteDoc).toHaveBeenCalledTimes(1);
    expect(mockDoc).toHaveBeenCalledWith(expect.anything(), 'weaponry', 'wpn-pulse-1');
  });
});
