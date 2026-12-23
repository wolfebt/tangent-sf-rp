import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup, act } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  authUser: null,
  authListeners: [],
  navigateMock: vi.fn(),
  locationState: { pathname: '/folio', search: '' },
  setDocMock: vi.fn(async () => {}),
  getDocMock: vi.fn(async () => ({ exists: () => false })),
  getDocsMock: vi.fn(async () => ({ docs: [] })),
  deleteDocMock: vi.fn(async () => {}),
  onSnapshotMock: vi.fn(() => () => {}),
  showToastMock: vi.fn(),
  showConfirmMock: vi.fn(async () => true),
  storageSetMock: vi.fn(),
  storageRemoveMock: vi.fn(),
  loginWithGoogleMock: vi.fn()
}));

vi.mock('react-router-dom', () => ({
  useNavigate: () => hoisted.navigateMock,
  useLocation: () => hoisted.locationState,
  Link: ({ children, to, ...rest }) => <a href={to} {...rest}>{children}</a>
}));

vi.mock('firebase/auth', () => ({
  getAuth: vi.fn(() => ({ currentUser: hoisted.authUser })),
  onAuthStateChanged: vi.fn((_auth, cb) => {
    hoisted.authListeners.push(cb);
    cb(hoisted.authUser);
    return () => {
      hoisted.authListeners = hoisted.authListeners.filter((l) => l !== cb);
    };
  })
}));

vi.mock('firebase/firestore', () => ({
  getFirestore: vi.fn(() => ({})),
  collection: vi.fn((_db, ...segments) => ({ path: segments.join('/'), type: 'collection' })),
  collectionGroup: vi.fn((_db, name) => ({ path: name, type: 'collectionGroup' })),
  doc: vi.fn((_db, ...segments) => ({ path: segments.join('/'), id: segments[segments.length - 1], parent: { parent: { id: segments[1] || '' } } })),
  query: vi.fn((...args) => ({ args })),
  where: vi.fn((field, op, val) => ({ field, op, val })),
  setDoc: (...args) => hoisted.setDocMock(...args),
  getDoc: (...args) => hoisted.getDocMock(...args),
  getDocs: (...args) => hoisted.getDocsMock(...args),
  deleteDoc: (...args) => hoisted.deleteDocMock(...args),
  onSnapshot: (...args) => hoisted.onSnapshotMock(...args),
  arrayUnion: vi.fn((...items) => items)
}));

vi.mock('../../../firebase', () => ({
  db: { mocked: true },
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

vi.mock('../../AuthContext', () => ({
  useAuth: () => ({
    currentUser: hoisted.authUser,
    userHandle: hoisted.authUser ? 'auth_op' : '',
    confirmLogout: vi.fn(),
    loginWithGoogle: hoisted.loginWithGoogleMock
  })
}));

vi.mock('../../DiceContext', () => ({
  useDice: () => ({
    openDiceRoller: vi.fn(),
    isDiceOpen: false,
    closeDiceRoller: vi.fn()
  })
}));

vi.mock('../../ToastContext', () => ({
  useToast: () => ({ toast: hoisted.showToastMock }),
  showToast: (...args) => hoisted.showToastMock(...args)
}));

vi.mock('../../ConfirmContext', () => ({
  useConfirm: () => hoisted.showConfirmMock,
  showConfirm: (...args) => hoisted.showConfirmMock(...args)
}));

vi.mock('../../../services/storageService', () => ({
  StorageService: {
    setItem: (...args) => hoisted.storageSetMock(...args),
    getItem: vi.fn(async () => null),
    removeItem: (...args) => hoisted.storageRemoveMock(...args)
  }
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn()
  }
}));

vi.mock('../../../components/Folio/tabs/IdentityTab', () => ({
  default: () => <div data-testid="identity-tab">Identity Tab</div>
}));

import { FolioProvider, useFolio } from '../../FolioContext';
import FolioContainer from '../../../components/Folio/FolioContainer';
import { FolioFilesMenu } from '../../../components/Folio/FolioFilesMenu';

describe('Persona Folio Alignment & Guest Public-Only Enforcement', () => {
  let latestFolio = null;

  const Probe = () => {
    latestFolio = useFolio();
    return (
      <div>
        <span data-testid="char-name">{latestFolio.characterData?.['char-name'] || ''}</span>
        <span data-testid="is-guest">{String(Boolean(latestFolio.isGuest))}</span>
        <span data-testid="is-readonly">{String(Boolean(latestFolio.isReadOnly))}</span>
        <span data-testid="can-modify">{String(Boolean(latestFolio.canModify))}</span>
        <span data-testid="active-tab">{latestFolio.activeTab}</span>
        <span data-testid="roster-count">{latestFolio.personaRoster?.length || 0}</span>
        <span data-testid="inv-count">{latestFolio.characterData?.gear?.length || 0}</span>
        <span data-testid="hp-val">{latestFolio.characterData?.current_health ?? ''}</span>
      </div>
    );
  };

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    vi.clearAllMocks();
    hoisted.authUser = null;
    hoisted.authListeners = [];
    hoisted.locationState = { pathname: '/folio', search: '' };
    hoisted.getDocsMock.mockResolvedValue({ docs: [] });
    hoisted.getDocMock.mockResolvedValue({ exists: () => false });
    latestFolio = null;
  });

  afterEach(() => {
    cleanup();
  });

  it('zero eager collectionGroup getDocs calls fire when FolioProvider mounts outside Folio/Foundry', () => {
    hoisted.locationState = { pathname: '/', search: '' };
    render(
      <FolioProvider>
        <Probe />
      </FolioProvider>
    );
    expect(hoisted.getDocsMock).not.toHaveBeenCalled();
  });

  it('guest lands on Public Gallery in FolioContainer without My Personas, create, pull, or clone buttons', async () => {
    hoisted.authUser = null;
    hoisted.getDocsMock.mockResolvedValueOnce({
      docs: [
        {
          id: 'pub_guest_1',
          ref: { parent: { parent: { id: 'owner_pub' } } },
          data: () => ({ 'char-name': 'Public Sentinel', ownerUid: 'owner_pub', isPublic: true })
        }
      ]
    });

    render(
      <FolioProvider>
        <FolioContainer />
      </FolioProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Public Sentinel')).toBeInTheDocument();
    });

    expect(screen.queryByRole('button', { name: /My Personas/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /New Blank Folio/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Guided Creator/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Pull from MCM/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Clone$/i })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inspect/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Sign In to Create Personas/i })).toBeInTheDocument();
  });

  it('guest mutators across all 4 slices are blocked and never write to localStorage', async () => {
    hoisted.authUser = null;
    render(
      <FolioProvider>
        <Probe />
      </FolioProvider>
    );

    expect(screen.getByTestId('is-guest')).toHaveTextContent('true');
    expect(screen.getByTestId('is-readonly')).toHaveTextContent('true');
    expect(screen.getByTestId('can-modify')).toHaveTextContent('false');
    expect(screen.getByTestId('active-tab')).toHaveTextContent('catalog');

    const beforeName = latestFolio.characterData['char-name'];

    await act(async () => {
      latestFolio.updateField('char-name', 'Guest Tamper');
      latestFolio.handleNewCharacter();
      latestFolio.handleAddItem('gear', { id: 'g1', name: 'Guest Medkit' });
      latestFolio.handleAddSkill({ id: 'athletics', name: 'Athletics', rank: 3 });
      await latestFolio.updateCharacterHealth('active', 1);
      const cloned = await latestFolio.clonePublicPersona({ id: 'pub_x', 'char-name': 'Remote', isPublic: true });
      expect(cloned).toBeNull();
    });

    expect(latestFolio.characterData['char-name']).toBe(beforeName);
    expect(screen.getByTestId('inv-count')).toHaveTextContent('0');
    expect(latestFolio.characterData['skill-athletics-rank']).toBeUndefined();
    expect(localStorage.getItem('personaFolioData')).toBeNull();
    expect(localStorage.getItem('personaRoster')).toBeNull();
    expect(hoisted.setDocMock).not.toHaveBeenCalled();
  });

  it('authenticated user inspecting a foreign public persona is blocked from mutating across slices but can clone', async () => {
    hoisted.authUser = { uid: 'user_auth', displayName: 'AuthUser' };
    hoisted.getDocMock.mockResolvedValueOnce({
      exists: () => true,
      id: 'foreign_pub_1',
      data: () => ({
        'character-doc-id': 'foreign_pub_1',
        'char-name': 'Foreign Ace',
        ownerUid: 'owner_other',
        isPublic: true,
        current_health: 20,
        gear: []
      })
    });

    render(
      <FolioProvider>
        <Probe />
      </FolioProvider>
    );

    await act(async () => {
      await latestFolio.handleLoadCloud('owner_other', 'foreign_pub_1');
    });

    expect(screen.getByTestId('is-readonly')).toHaveTextContent('true');
    expect(screen.getByTestId('char-name')).toHaveTextContent('Foreign Ace');

    await act(async () => {
      latestFolio.updateField('char-name', 'Hacked Ace');
      latestFolio.handleAddItem('gear', { id: 'g2', name: 'Injected Gear' });
      latestFolio.handleAddSkill({ id: 'stealth', name: 'Stealth', rank: 4 });
      await latestFolio.updateCharacterHealth('foreign_pub_1', 0);
    });

    expect(screen.getByTestId('char-name')).toHaveTextContent('Foreign Ace');
    expect(screen.getByTestId('inv-count')).toHaveTextContent('0');
    expect(latestFolio.characterData['skill-stealth-rank']).toBeUndefined();
    expect(screen.getByTestId('hp-val')).toHaveTextContent('20');

    let cloned;
    await act(async () => {
      cloned = await latestFolio.clonePublicPersona();
    });
    expect(cloned).toBeTruthy();
    expect(cloned['char-name']).toBe('Foreign Ace (Copy)');
    expect(screen.getByTestId('is-readonly')).toHaveTextContent('false');
  });

  it('logout clears in-memory personaRoster, resets characterData, switches to catalog, and wipes localStorage', async () => {
    hoisted.authUser = { uid: 'user_a', displayName: 'UserA' };
    const savedChar = {
      'character-doc-id': 'priv_1',
      id: 'priv_1',
      'char-name': 'Secret Operative',
      ownerUid: 'user_a'
    };
    localStorage.setItem('personaFolioData', JSON.stringify(savedChar));
    localStorage.setItem('tangent_folio_character', JSON.stringify(savedChar));
    localStorage.setItem('personaRoster', JSON.stringify([savedChar]));
    localStorage.setItem('tangent_folio_roster', JSON.stringify([savedChar]));

    render(
      <FolioProvider>
        <Probe />
      </FolioProvider>
    );

    expect(screen.getByTestId('char-name')).toHaveTextContent('Secret Operative');
    expect(screen.getByTestId('roster-count')).toHaveTextContent('1');

    // Simulate logout via onAuthStateChanged
    await act(async () => {
      hoisted.authUser = null;
      hoisted.authListeners.forEach((cb) => cb(null));
    });

    expect(screen.getByTestId('roster-count')).toHaveTextContent('0');
    expect(screen.getByTestId('active-tab')).toHaveTextContent('catalog');
    expect(screen.getByTestId('char-name')).not.toHaveTextContent('Secret Operative');
    expect(screen.getByTestId('is-guest')).toHaveTextContent('true');
    expect(localStorage.getItem('personaFolioData')).toBeNull();
    expect(localStorage.getItem('personaRoster')).toBeNull();
    expect(localStorage.getItem('tangent_folio_character')).toBeNull();
    expect(localStorage.getItem('tangent_folio_roster')).toBeNull();
  });

  it('togglePersonaVisibility and awardExperience pack Firestore payloads via packPersonaForCloud', async () => {
    hoisted.authUser = { uid: 'user_pack', displayName: 'PackOp' };
    const bigChar = {
      'character-doc-id': 'pack_1',
      id: 'pack_1',
      'char-name': 'Heavy Skill Op',
      ownerUid: 'user_pack',
      role: 'Infiltrator'
    };
    for (let i = 0; i < 180; i += 1) {
      bigChar[`skill-test${i}-rank`] = 1;
    }
    localStorage.setItem('personaFolioData', JSON.stringify(bigChar));
    localStorage.setItem('personaRoster', JSON.stringify([bigChar]));

    hoisted.getDocMock.mockResolvedValue({
      exists: () => true,
      id: 'pack_1',
      data: () => ({ ...bigChar })
    });

    render(
      <FolioProvider>
        <Probe />
      </FolioProvider>
    );

    await act(async () => {
      await latestFolio.togglePersonaVisibility('pack_1', true);
    });

    expect(hoisted.setDocMock).toHaveBeenCalledTimes(1);
    const visPayload = hoisted.setDocMock.mock.calls[0][1];
    expect(visPayload._flatSkills).toBeDefined();
    expect(visPayload.role).toBeUndefined();
    expect(visPayload.roleInStory).toBe('Infiltrator');
    expect(Object.keys(visPayload).length).toBeLessThanOrEqual(150);

    await act(async () => {
      await latestFolio.awardExperience('pack_1', 5, 'Mission Success');
    });

    expect(hoisted.setDocMock).toHaveBeenCalledTimes(2);
    const xpPayload = hoisted.setDocMock.mock.calls[1][1];
    expect(xpPayload._flatSkills).toBeDefined();
    expect(xpPayload.role).toBeUndefined();
    expect(Object.keys(xpPayload).length).toBeLessThanOrEqual(150);
  });

  it('FolioFilesMenu hides mutating/creating/cloning items when guest or read-only', () => {
    render(
      <FolioFilesMenu
        characterData={{ 'char-name': 'Public Op' }}
        cloudSaveStatus="idle"
        isLocked={false}
        isGuest={true}
        isReadOnly={true}
      />
    );

    fireEvent.click(screen.getByTestId('folio-files-menu-btn'));

    expect(screen.getByRole('menuitem', { name: /Preview \/ Print Folio/i })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /User Guide & Manual/i })).toBeInTheDocument();
    expect(screen.queryByRole('menuitem', { name: /Cloud Auto-Sync/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('menuitem', { name: /Clone Variant/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('menuitem', { name: /New Operator/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('menuitem', { name: /Pull from MCM/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('menuitem', { name: /Delete Operator/i })).not.toBeInTheDocument();
  });
});
