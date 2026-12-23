import React, { useEffect } from 'react';
import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import {
  FolioSyncStatusProvider,
  useFolioSyncStatus,
  useFolioSyncStatusDispatch
} from '../FolioSyncStatusContext';
import {
  FolioIdentitySliceProvider,
  useFolioIdentity
} from '../FolioIdentityContext';
import { FolioProvider, useFolio } from '../../FolioContext';

const hoisted = vi.hoisted(() => ({
  authUser: null
}));

vi.mock('firebase/auth', () => ({
  onAuthStateChanged: vi.fn(() => () => {})
}));

vi.mock('../../../firebase', () => ({
  db: null,
  auth: {
    get currentUser() {
      return hoisted.authUser;
    }
  },
  isFirestoreQuotaExhausted: () => false,
  handleFirestoreQuotaError: () => false
}));

vi.mock('../../DBMContext', () => ({
  useDBM: () => ({ dbData: {} }),
  useDBMCatalog: () => ({ dbData: {} }),
  useDBMSync: () => ({})
}));

vi.mock('../../../services/storageService', () => ({
  StorageService: {
    getItem: vi.fn(async () => null),
    setItem: vi.fn(async () => {})
  }
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn(),
    getMuted: () => true
  }
}));

vi.mock('../../ToastContext', () => ({
  showToast: vi.fn()
}));

vi.mock('../../ConfirmContext', () => ({
  showConfirm: vi.fn(async () => true)
}));

describe('FolioSyncStatusContext isolation & updateRosterPersonaFields', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    hoisted.authUser = null;
  });

  it('updates sync status readers without re-rendering FolioIdentity or useFolio facade consumers', () => {
    let identityRenders = 0;
    let facadeRenders = 0;
    let triggerStatusUpdate = null;

    const SyncReader = () => {
      const { cloudSaveStatus, lastSavedTime } = useFolioSyncStatus();
      return (
        <div>
          <span data-testid="sync-status">{cloudSaveStatus}</span>
          <span data-testid="sync-time">{lastSavedTime ? 'has-time' : 'no-time'}</span>
        </div>
      );
    };

    const SyncWriter = () => {
      const { setCloudSaveStatus, setLastSavedTime } = useFolioSyncStatusDispatch();
      useEffect(() => {
        triggerStatusUpdate = (status) => {
          setCloudSaveStatus(status);
          setLastSavedTime(new Date('2026-12-22T15:00:00Z'));
        };
      }, [setCloudSaveStatus, setLastSavedTime]);
      return null;
    };

    const IdentityConsumer = () => {
      identityRenders += 1;
      const { activeHeroName } = useFolioIdentity();
      return <span data-testid="identity-name">{activeHeroName}</span>;
    };

    const FacadeConsumer = () => {
      facadeRenders += 1;
      const { activeHeroName } = useFolio();
      return <span data-testid="facade-name">{activeHeroName}</span>;
    };

    render(
      <FolioProvider>
        <SyncReader />
        <SyncWriter />
        <IdentityConsumer />
        <FacadeConsumer />
      </FolioProvider>
    );

    const baselineIdentityRenders = identityRenders;
    const baselineFacadeRenders = facadeRenders;
    expect(screen.getByTestId('sync-status')).toHaveTextContent('idle');
    expect(screen.getByTestId('sync-time')).toHaveTextContent('no-time');

    act(() => {
      triggerStatusUpdate('saving');
    });
    expect(screen.getByTestId('sync-status')).toHaveTextContent('saving');
    expect(screen.getByTestId('sync-time')).toHaveTextContent('has-time');
    expect(identityRenders).toBe(baselineIdentityRenders);
    expect(facadeRenders).toBe(baselineFacadeRenders);

    act(() => {
      triggerStatusUpdate('saved');
    });
    expect(screen.getByTestId('sync-status')).toHaveTextContent('saved');
    expect(identityRenders).toBe(baselineIdentityRenders);
    expect(facadeRenders).toBe(baselineFacadeRenders);
  });

  it('updateRosterPersonaFields updates matching personaRoster entry and active characterData', () => {
    hoisted.authUser = { uid: 'user_sync_test', displayName: 'SyncOperator' };
    const activeChar = {
      'character-doc-id': 'p_alpha',
      'char-name': 'Vesper',
      health: 30,
      current_health: 30
    };
    const otherChar = {
      'character-doc-id': 'p_beta',
      'char-name': 'Rook',
      health: 35,
      current_health: 35
    };
    localStorage.setItem('personaFolioData', JSON.stringify(activeChar));
    localStorage.setItem('personaRoster', JSON.stringify([activeChar, otherChar]));

    let updaterRef = null;
    let latestState = null;

    const Harness = () => {
      const id = useFolioIdentity();
      updaterRef = id.updateRosterPersonaFields;
      latestState = id;
      return (
        <div>
          <span data-testid="active-status">{id.characterData?.cronicle_status || 'none'}</span>
          <span data-testid="roster-beta-status">
            {id.personaRoster.find((p) => p['character-doc-id'] === 'p_beta')?.cronicle_status || 'none'}
          </span>
        </div>
      );
    };

    render(
      <FolioSyncStatusProvider>
        <FolioIdentitySliceProvider>
          <Harness />
        </FolioIdentitySliceProvider>
      </FolioSyncStatusProvider>
    );

    let activeOk = false;
    act(() => {
      activeOk = updaterRef('p_alpha', { cronicle_status: 'injured', current_health: 15 });
    });
    expect(activeOk).toBe(true);
    expect(screen.getByTestId('active-status')).toHaveTextContent('injured');
    expect(latestState.characterData.current_health).toBe(15);

    let betaOk = false;
    act(() => {
      betaOk = updaterRef('folio_p_beta', { cronicle_status: 'unconscious', current_health: 0 });
    });
    expect(betaOk).toBe(true);
    expect(screen.getByTestId('roster-beta-status')).toHaveTextContent('unconscious');
    expect(latestState.personaRoster.find((p) => p['character-doc-id'] === 'p_beta').current_health).toBe(0);
    const persisted = JSON.parse(localStorage.getItem('personaRoster') || '[]');
    expect(persisted.find((p) => p['character-doc-id'] === 'p_beta')?.cronicle_status).toBe('unconscious');
  });
});
