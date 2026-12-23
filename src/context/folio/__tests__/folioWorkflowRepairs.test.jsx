import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup, act } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  authUser: { uid: 'user_self', displayName: 'SelfOperator' },
  navigateMock: vi.fn(),
  locationState: { pathname: '/folio', search: '?tab=identity' },
  setDocMock: vi.fn(async () => {}),
  getDocMock: vi.fn(async () => ({ exists: () => false })),
  getDocsMock: vi.fn(async () => ({ docs: [] })),
  deleteDocMock: vi.fn(async () => {}),
  onSnapshotMock: vi.fn(() => () => {}),
  showToastMock: vi.fn(),
  showConfirmMock: vi.fn(async () => true),
  storageSetMock: vi.fn(),
  storageGetMock: vi.fn(async () => null)
}));

vi.mock('react-router-dom', () => ({
  useNavigate: () => hoisted.navigateMock,
  useLocation: () => hoisted.locationState,
  Link: ({ children, to, ...rest }) => <a href={to} {...rest}>{children}</a>
}));

vi.mock('firebase/auth', () => ({
  getAuth: vi.fn(() => ({ currentUser: hoisted.authUser })),
  onAuthStateChanged: vi.fn((_auth, cb) => {
    cb(hoisted.authUser);
    return () => {};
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
    userHandle: 'self_op',
    confirmLogout: vi.fn(),
    loginWithGoogle: vi.fn()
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
    getItem: (...args) => hoisted.storageGetMock(...args),
    removeItem: vi.fn()
  }
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn()
  }
}));

// Lightweight stubs for heavy Folio tabs & lazy modals to keep FolioContainer tests fast and focused
vi.mock('../../../components/Folio/tabs/IdentityTab', () => ({
  default: () => <div data-testid="identity-tab">Identity Tab</div>
}));
vi.mock('../../../components/Folio/tabs/PropertyTab', () => ({
  default: ({ activeSection }) => <div data-testid="property-tab">Property: {activeSection}</div>
}));
vi.mock('../../../components/Folio/modals/EconomyModal', () => ({
  default: ({ isOpen }) => (isOpen ? <div data-testid="economy-modal">Economy Modal Open</div> : null)
}));

import { FolioProvider, useFolio } from '../../FolioContext';
import FolioInput from '../../../components/Folio/shared/FolioInput';
import FolioContainer from '../../../components/Folio/FolioContainer';

describe('Persona Folio Workflow Repairs', () => {
  let latestFolio = null;

  const FolioProbe = () => {
    latestFolio = useFolio();
    return (
      <div>
        <div data-testid="char-name">{latestFolio.characterData?.['char-name'] || ''}</div>
        <div data-testid="is-readonly">{String(Boolean(latestFolio.isReadOnly))}</div>
        <div data-testid="active-tab">{latestFolio.activeTab}</div>
        <div data-testid="public-count">{latestFolio.publicCatalog?.length || 0}</div>
        <FolioInput
          id="char-name"
          label="Persona Name"
          value={latestFolio.characterData?.['char-name'] || ''}
          onChange={(k, v) => latestFolio.updateField(k, v)}
        />
      </div>
    );
  };

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    vi.clearAllMocks();
    hoisted.authUser = { uid: 'user_self', displayName: 'SelfOperator' };
    hoisted.locationState = { pathname: '/folio', search: '?tab=identity' };
    hoisted.getDocsMock.mockResolvedValue({ docs: [] });
    hoisted.getDocMock.mockResolvedValue({ exists: () => false });
    latestFolio = null;
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('handleSaveLocal downloads a formatted JSON blob instead of only calling roster save', async () => {
    const createObjectUrlSpy = vi.fn(() => 'blob:mock-folio-url');
    const revokeObjectUrlSpy = vi.fn();
    globalThis.URL.createObjectURL = createObjectUrlSpy;
    globalThis.URL.revokeObjectURL = revokeObjectUrlSpy;

    const clickSpy = vi.fn();
    const origCreateElement = document.createElement.bind(document);
    const createElementSpy = vi.spyOn(document, 'createElement').mockImplementation((tag) => {
      const el = origCreateElement(tag);
      if (tag === 'a') {
        el.click = clickSpy;
      }
      return el;
    });

    render(
      <FolioProvider>
        <FolioProbe />
      </FolioProvider>
    );

    act(() => {
      latestFolio.updateField('char-name', 'Nova Vance');
    });

    let ok = false;
    act(() => {
      ok = latestFolio.handleSaveLocal();
    });

    expect(ok).toBe(true);
    expect(createObjectUrlSpy).toHaveBeenCalledTimes(1);
    const blobArg = createObjectUrlSpy.mock.calls[0][0];
    expect(blobArg).toBeInstanceOf(Blob);
    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(revokeObjectUrlSpy).toHaveBeenCalledWith('blob:mock-folio-url');

    const anchorEl = createElementSpy.mock.results.find(r => r.value?.tagName === 'A')?.value;
    expect(anchorEl.download).toBe('nova_vance-folio.json');

    createElementSpy.mockRestore();
  });

  it('handleLoadLocal parses File/Blob payloads (raw Folio & TangentStoryElement), clears isReadOnly, and updates roster', async () => {
    render(
      <FolioProvider>
        <FolioProbe />
      </FolioProvider>
    );

    const rawPersona = {
      'character-doc-id': 'char_imported_1',
      'char-name': 'Cipher Rex',
      'char-species': 'Human',
      'attr-strength': 3
    };
    const fileBlob = new File([JSON.stringify(rawPersona)], 'cipher.json', { type: 'application/json' });

    await act(async () => {
      latestFolio.setIsReadOnly(true);
    });
    expect(screen.getByTestId('is-readonly').textContent).toBe('true');

    await act(async () => {
      await latestFolio.handleLoadLocal(fileBlob);
    });

    expect(screen.getByTestId('char-name').textContent).toBe('Cipher Rex');
    expect(screen.getByTestId('is-readonly').textContent).toBe('false');
    expect(screen.getByTestId('active-tab').textContent).toBe('identity');
    expect(latestFolio.personaRoster.some(p => p['character-doc-id'] === 'char_imported_1')).toBe(true);

    // Also verify TangentStoryElement conversion via File/Blob
    const storyElementPayload = {
      type: 'TangentStoryElement',
      version: '2.0',
      element: {
        id: 'el_persona_77',
        title: 'Lyra Solis',
        type: 'Persona',
        fields: { species: 'Alterian', archetype: 'Operative' }
      }
    };
    const elementBlob = new Blob([JSON.stringify(storyElementPayload)], { type: 'application/json' });

    await act(async () => {
      await latestFolio.handleLoadLocal(elementBlob);
    });

    expect(screen.getByTestId('char-name').textContent).toBe('Lyra Solis');
    expect(screen.getByTestId('is-readonly').textContent).toBe('false');
  });

  it('loadPublicPersonas is exposed on useFolio() and refreshes publicCatalog lazily', async () => {
    hoisted.getDocsMock.mockResolvedValueOnce({
      docs: [
        {
          id: 'pub_doc_1',
          ref: { parent: { parent: { id: 'owner_remote' } } },
          data: () => ({ 'char-name': 'Public Ace', isPublic: true })
        }
      ]
    });

    render(
      <FolioProvider>
        <FolioProbe />
      </FolioProvider>
    );

    expect(typeof latestFolio.loadPublicPersonas).toBe('function');
    expect(hoisted.getDocsMock).not.toHaveBeenCalled();

    await act(async () => {
      const items = await latestFolio.loadPublicPersonas();
      expect(items).toHaveLength(1);
      expect(items[0].ownerUid).toBe('owner_remote');
    });

    expect(hoisted.getDocsMock).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('public-count').textContent).toBe('1');
  });

  it('handleLoadCloud supports public object, (ownerUid, docId) share link, single docId, and enforces read-only protection', async () => {
    const remoteDocData = {
      'character-doc-id': 'pub_share_9',
      'char-name': 'Shared Ghost',
      ownerUid: 'owner_other',
      isPublic: true
    };
    hoisted.getDocMock.mockResolvedValueOnce({
      exists: () => true,
      id: 'pub_share_9',
      data: () => remoteDocData
    });

    render(
      <FolioProvider>
        <FolioProbe />
      </FolioProvider>
    );

    // 1. Load via (ownerUid, docId) share link
    await act(async () => {
      await latestFolio.handleLoadCloud('owner_other', 'pub_share_9');
    });

    expect(screen.getByTestId('char-name').textContent).toBe('Shared Ghost');
    expect(screen.getByTestId('is-readonly').textContent).toBe('true');

    // FolioInput renders read-only text instead of an <input>/<textarea>
    expect(document.querySelector('textarea#char-name')).toBeNull();
    expect(document.querySelector('div#char-name')).toHaveTextContent('Shared Ghost');

    // updateField and triggerSave must be blocked while isReadOnly is true
    act(() => {
      latestFolio.updateField('char-name', 'Tampered Name');
      latestFolio.triggerSave();
    });
    expect(screen.getByTestId('char-name').textContent).toBe('Shared Ghost');
    expect(localStorage.getItem('personaFolioData')).toBeNull();

    // 2. Load via single docId from collectionGroup fallback
    hoisted.getDocMock.mockResolvedValueOnce({ exists: () => false });
    hoisted.getDocsMock.mockResolvedValueOnce({
      docs: [
        {
          id: 'pub_group_5',
          ref: { parent: { parent: { id: 'owner_group' } } },
          data: () => ({ 'char-name': 'Group Runner', isPublic: true })
        }
      ]
    });

    await act(async () => {
      await latestFolio.handleLoadCloud('pub_group_5');
    });
    expect(screen.getByTestId('char-name').textContent).toBe('Group Runner');
    expect(screen.getByTestId('is-readonly').textContent).toBe('true');

    // 3. Load via public persona object
    await act(async () => {
      await latestFolio.handleLoadCloud({
        id: 'pub_obj_3',
        'char-name': 'Object Scout',
        ownerUid: 'owner_obj',
        isPublic: true
      });
    });
    expect(screen.getByTestId('char-name').textContent).toBe('Object Scout');
    expect(screen.getByTestId('is-readonly').textContent).toBe('true');
  });

  it('clonePublicPersona supports (), (charObj), and (ownerUid, docId), clears isReadOnly, and saves to roster', async () => {
    hoisted.getDocsMock.mockResolvedValue({
      docs: [
        {
          id: 'pub_clone_1',
          ref: { parent: { parent: { id: 'owner_alpha' } } },
          data: () => ({ 'char-name': 'Valkyrie Prime', ownerUid: 'owner_alpha', isPublic: true, is_locked: true, folio_phase: 'tactical' })
        }
      ]
    });

    render(
      <FolioProvider>
        <FolioProbe />
      </FolioProvider>
    );

    await act(async () => {
      await latestFolio.loadPublicPersonas();
    });

    await waitFor(() => {
      expect(screen.getByTestId('public-count').textContent).toBe('1');
    });

    // Clone via (ownerUid, docId)
    let clonedByIds;
    await act(async () => {
      clonedByIds = await latestFolio.clonePublicPersona('owner_alpha', 'pub_clone_1');
    });
    expect(clonedByIds).toBeTruthy();
    expect(clonedByIds['char-name']).toBe('Valkyrie Prime (Copy)');
    expect(clonedByIds.isPublic).toBe(false);
    expect(clonedByIds.is_locked).toBe(false);
    expect(clonedByIds.folio_phase).toBe('development');
    expect(clonedByIds['character-doc-id']).not.toBe('pub_clone_1');
    expect(screen.getByTestId('is-readonly').textContent).toBe('false');

    // Clone via (charObj)
    let clonedByObj;
    await act(async () => {
      clonedByObj = await latestFolio.clonePublicPersona({
        id: 'pub_clone_2',
        'char-name': 'Sentinel Zero',
        ownerUid: 'owner_beta',
        isPublic: true
      });
    });
    expect(clonedByObj['char-name']).toBe('Sentinel Zero (Copy)');
    expect(clonedByObj['character-doc-id']).not.toBe('pub_clone_2');

    // Clone active inspected persona via ()
    await act(async () => {
      await latestFolio.handleLoadCloud({
        id: 'pub_clone_3',
        'char-name': 'Echo Nine',
        ownerUid: 'owner_gamma',
        isPublic: true
      });
    });
    expect(screen.getByTestId('is-readonly').textContent).toBe('true');

    let clonedActive;
    await act(async () => {
      clonedActive = await latestFolio.clonePublicPersona();
    });
    expect(clonedActive['char-name']).toBe('Echo Nine (Copy)');
    expect(screen.getByTestId('is-readonly').textContent).toBe('false');
  });

  it('saveToCloudDebounced strips undefined values before writing to Firestore', async () => {
    vi.useFakeTimers();

    render(
      <FolioProvider>
        <FolioProbe />
      </FolioProvider>
    );

    act(() => {
      latestFolio.updateField('char-name', 'Sanitized Operative');
      latestFolio.updateField('notes', [{ text: 'Clean', optionalTag: undefined }]);
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1300);
    });

    expect(hoisted.setDocMock).toHaveBeenCalled();
    const payload = hoisted.setDocMock.mock.calls[hoisted.setDocMock.mock.calls.length - 1][1];
    expect(payload['char-name']).toBe('Sanitized Operative');
    expect(payload.notes[0]).not.toHaveProperty('optionalTag');
  });

  it('FolioContainer resolves Property sub-tab breadcrumbs, loads ?user=&id= share URLs, and opens EconomyModal cleanly', async () => {
    hoisted.locationState = { pathname: '/folio', search: '?tab=property-weaponry&char=op_1' };
    localStorage.setItem('personaFolioData', JSON.stringify({
      'character-doc-id': 'op_1',
      id: 'op_1',
      'char-name': 'Breacher',
      ownerUid: 'user_self'
    }));

    const { rerender } = render(
      <FolioProvider>
        <FolioContainer />
      </FolioProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('property-tab')).toHaveTextContent('Property: weaponry');
    });
    expect(screen.getByText('Weaponry')).toBeInTheDocument();

    // Dispatch open-folio-economy once and verify EconomyModal opens
    act(() => {
      window.dispatchEvent(new CustomEvent('open-folio-economy'));
    });
    await waitFor(() => {
      expect(screen.getByTestId('economy-modal')).toBeInTheDocument();
    });

    // Navigate to ?user=remote_u&id=shared_99 and verify public read-only banner activates
    hoisted.getDocMock.mockResolvedValueOnce({
      exists: () => true,
      id: 'shared_99',
      data: () => ({ 'char-name': 'Shared Pathfinder', ownerUid: 'remote_u', isPublic: true })
    });
    hoisted.locationState = { pathname: '/folio', search: '?user=remote_u&id=shared_99' };

    rerender(
      <FolioProvider>
        <FolioContainer />
      </FolioProvider>
    );

    await waitFor(() => {
      expect(screen.getByText(/PUBLIC READ-ONLY VIEW:/i)).toBeInTheDocument();
    });
  });
});
