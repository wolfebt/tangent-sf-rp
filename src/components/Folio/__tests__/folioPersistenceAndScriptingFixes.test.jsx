import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  authUser: { uid: 'user_folio_test', displayName: 'TestOp' },
  setDocMock: vi.fn(async () => {}),
  getDocMock: vi.fn(async () => ({ exists: () => false })),
  getDocsMock: vi.fn(async () => ({ docs: [] })),
  deleteDocMock: vi.fn(async () => {}),
  personasSnapshotCallback: null,
  showToastMock: vi.fn(),
  storageSetMock: vi.fn(),
  storageGetMock: vi.fn(async () => null)
}));

vi.mock('react-router-dom', () => ({
  useNavigate: () => vi.fn(),
  useLocation: () => ({ pathname: '/folio', search: '?tab=identity' }),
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
  doc: vi.fn((_db, ...segments) => ({
    path: segments.join('/'),
    id: segments[segments.length - 1],
    parent: { parent: { id: segments[1] || '' } }
  })),
  query: vi.fn((...args) => ({ args })),
  where: vi.fn((field, op, val) => ({ field, op, val })),
  setDoc: (...args) => hoisted.setDocMock(...args),
  getDoc: (...args) => hoisted.getDocMock(...args),
  getDocs: (...args) => hoisted.getDocsMock(...args),
  deleteDoc: (...args) => hoisted.deleteDocMock(...args),
  onSnapshot: vi.fn((ref, cb) => {
    if (ref?.type === 'collection' && String(ref.path || '').endsWith('/personas')) {
      hoisted.personasSnapshotCallback = cb;
    }
    return () => {};
  }),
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

vi.mock('../../../context/DBMContext', () => {
  const mockDbData = {
    skills: [],
    traits: [],
    features: [],
    species: [],
    occupations: [],
    origins: [],
    factions: []
  };
  const mockSaveEntry = vi.fn();
  return {
    useDBM: () => ({ dbData: mockDbData, saveEntry: mockSaveEntry }),
    useDBMCatalog: () => ({ dbData: mockDbData, saveEntry: mockSaveEntry }),
    useDBMSync: () => ({ saveEntry: mockSaveEntry })
  };
});

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({
    currentUser: hoisted.authUser,
    userHandle: 'test_op',
    isAdmin: false
  })
}));

vi.mock('../../../context/ToastContext', () => ({
  useToast: () => ({ toast: hoisted.showToastMock }),
  showToast: (...args) => hoisted.showToastMock(...args)
}));

vi.mock('../../../context/ConfirmContext', () => ({
  useConfirm: () => vi.fn(async () => true),
  showConfirm: vi.fn(async () => true)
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
    playTerminalBeep: vi.fn(),
    getMuted: () => true
  }
}));

import { FolioProvider, useFolio } from '../../../context/FolioContext';
import EconomyModal from '../modals/EconomyModal.jsx';
import AimeGuidanceDeck from '../../../pages/Foundry/ElementForge/components/AimeGuidanceDeck.jsx';
import AimeThreeTierStack from '../../../pages/Foundry/ElementForge/components/AimeThreeTierStack.jsx';
import { formatAimeGuidanceDirective } from '../../../pages/Foundry/StoryModule/guidanceGemsConfig.js';

describe('Persona Folio Persistence, Economy, Layer 1 Script Gems & Extended Systems Parity', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    vi.clearAllMocks();
    hoisted.personasSnapshotCallback = null;
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('1. Preserves augmentations, hindrances, and all property categories across debounced cloud saves and stale snapshots', async () => {
    vi.useFakeTimers();
    let latestFolio = null;

    const Probe = () => {
      latestFolio = useFolio();
      return (
        <div>
          <div data-testid="aug-count">{(latestFolio.characterData?.augmentations || []).length}</div>
          <div data-testid="hind-count">{(latestFolio.characterData?.disadvantages || []).length}</div>
          <div data-testid="weap-count">{(latestFolio.characterData?.weapons || []).length}</div>
          <div data-testid="arm-count">{(latestFolio.characterData?.armoring || []).length}</div>
          <div data-testid="gear-count">{(latestFolio.characterData?.gear || []).length}</div>
          <div data-testid="mech-count">{(latestFolio.characterData?.mecha || []).length}</div>
          <div data-testid="arch-count">{(latestFolio.characterData?.architecture || []).length}</div>
          <div data-testid="other-count">{(latestFolio.characterData?.other || []).length}</div>
        </div>
      );
    };

    render(
      <FolioProvider>
        <Probe />
      </FolioProvider>
    );

    const docId = latestFolio.characterData['character-doc-id'];

    // Seed initial cloud state before selections
    act(() => {
      latestFolio.updateField('char-name', 'Kael Vance');
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1300);
    });
    hoisted.setDocMock.mockClear();

    // Add augmentations, hindrances, and property items via handleAddItem
    act(() => {
      latestFolio.handleAddItem('augmentations', { id: 'aug_1', name: 'Subdermal Plating' });
      latestFolio.handleAddItem('disadvantages', { id: 'hind_1', name: 'Wanted Fugitive' });
      latestFolio.handleAddItem('weapons', { id: 'wpn_1', name: 'Pulse Carbine', damage: '2d8' });
      latestFolio.handleAddItem('armoring', { id: 'arm_1', name: 'Aegis Vest', dr: 4 });
      latestFolio.handleAddItem('gear', { id: 'gear_1', name: 'Medkit Pro' });
      latestFolio.handleAddItem('mecha', { id: 'mech_1', name: 'Valkyrie Frame' });
      latestFolio.handleAddItem('architecture', { id: 'arch_1', name: 'Orbital Safehouse' });
      latestFolio.handleAddItem('other', { id: 'oth_1', name: 'Data Relic' });
    });

    expect(screen.getByTestId('aug-count').textContent).toBe('1');
    expect(screen.getByTestId('hind-count').textContent).toBe('1');
    expect(screen.getByTestId('weap-count').textContent).toBe('1');
    expect(screen.getByTestId('arm-count').textContent).toBe('1');
    expect(screen.getByTestId('gear-count').textContent).toBe('1');
    expect(screen.getByTestId('mech-count').textContent).toBe('1');
    expect(screen.getByTestId('arch-count').textContent).toBe('1');
    expect(screen.getByTestId('other-count').textContent).toBe('1');

    // Simulate a stale Firestore onSnapshot echoing empty arrays mid-debounce window
    expect(typeof hoisted.personasSnapshotCallback).toBe('function');
    act(() => {
      hoisted.personasSnapshotCallback({
        docs: [
          {
            id: docId,
            data: () => ({
              'character-doc-id': docId,
              'char-name': 'Kael Vance',
              augmentations: [],
              disadvantages: [],
              weapons: [],
              armoring: [],
              gear: [],
              mecha: [],
              architecture: [],
              other: [],
              updatedAt: '2020-01-01T00:00:00.000Z'
            })
          }
        ]
      });
    });

    // Selections MUST survive the stale snapshot
    expect(screen.getByTestId('aug-count').textContent).toBe('1');
    expect(screen.getByTestId('hind-count').textContent).toBe('1');
    expect(screen.getByTestId('weap-count').textContent).toBe('1');
    expect(screen.getByTestId('arm-count').textContent).toBe('1');
    expect(screen.getByTestId('gear-count').textContent).toBe('1');
    expect(screen.getByTestId('mech-count').textContent).toBe('1');
    expect(screen.getByTestId('arch-count').textContent).toBe('1');
    expect(screen.getByTestId('other-count').textContent).toBe('1');

    // Advance past 1200ms debounce and verify cloud setDoc receives all added items (never stale empty arrays)
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1300);
    });

    expect(hoisted.setDocMock).toHaveBeenCalledTimes(1);
    const savedPayload = hoisted.setDocMock.mock.calls[0][1];
    expect(savedPayload.augmentations).toHaveLength(1);
    expect(savedPayload.disadvantages).toHaveLength(1);
    expect(savedPayload.weapons).toHaveLength(1);
    expect(savedPayload.armoring).toHaveLength(1);
    expect(savedPayload.gear).toHaveLength(1);
    expect(savedPayload.mecha).toHaveLength(1);
    expect(savedPayload.architecture).toHaveLength(1);
    expect(savedPayload.other).toHaveLength(1);
  });

  it('2. EconomyModal explains General Point Buy Skill Points relative to Identity Pillars and omits 0/99 counters', () => {
    const charData = {
      'char-name': 'Aria Solis',
      'char-species': 'Human',
      'char-occu': 'Operative',
      'char-origin': 'Frontier Colony',
      'char-faction': 'Independent',
      occuAllocations: { skills: { Stealth: 3 }, traits: [], features: [] },
      originAllocations: { skills: {}, traits: [], features: [] },
      factionAllocations: { skills: {}, traits: [], features: [] },
      speciesAllocations: { skills: {}, attributes: {}, traits: [], features: [] },
      generalAllocations: { skills: { Athletics: 2 }, traits: [], features: [] }
    };

    const economyBreakdown = {
      startingCP: 150,
      earnedAP: 0,
      totalBudget: 150,
      spentCP: 22,
      remainingCP: 128,
      availableAP: 0,
      experienceDebt: 0,
      identityPools: {
        occupation: { activeModifiers: [] },
        origin: { activeModifiers: [] },
        faction: { activeModifiers: [] },
        species: { activeModifiers: [] }
      },
      itemizedList: [],
      experienceAwards: [],
      dbData: {
        occupations: [{ name: 'Operative', skill_points: 20, professional_skills: ['Stealth', 'Perception'] }],
        origins: [{ name: 'Frontier Colony', skill_points: 10, society_skills: ['Survival'] }],
        factions: [{ name: 'Independent', skill_points: 0 }],
        species: [{ name: 'Human', bonus_skills: 0 }],
        traits: [],
        features: [],
        skills: []
      }
    };

    render(
      <EconomyModal
        isOpen={true}
        onClose={vi.fn()}
        characterData={charData}
        updateField={vi.fn()}
        economyBreakdown={economyBreakdown}
      />
    );

    expect(screen.getByText(/About Listed Skill Points \(SP\):/i)).toBeInTheDocument();
    expect(screen.getByText(/As Identity Pillars are allotted or adjusted above/i)).toBeInTheDocument();
    expect(screen.getByText(/Allotted Pillar SP Pools:/i)).toBeInTheDocument();
    expect(screen.queryByText(/0\s*\/\s*99\s*Selected/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Choose up to 99/i)).not.toBeInTheDocument();
  });

  it('3. AimeGuidanceDeck renders character-script gems in Persona mode and serializes them via formatAimeGuidanceDirective', () => {
    const onChangeGuidance = vi.fn();
    render(
      <AimeGuidanceDeck
        elementType="Persona"
        guidance={{}}
        onChangeGuidance={onChangeGuidance}
      />
    );

    expect(screen.getByText(/Layer 1: Character Script Guidance/i)).toBeInTheDocument();
    expect(screen.getByText(/1\. Voice & Cadence/i)).toBeInTheDocument();
    expect(screen.getByText(/2\. Demeanor & Attitude/i)).toBeInTheDocument();
    expect(screen.getByText(/3\. Response Rhythm/i)).toBeInTheDocument();
    expect(screen.getByText(/4\. Interaction Stance/i)).toBeInTheDocument();
    expect(screen.getByText(/5\. Roleplay Habits & Cues/i)).toBeInTheDocument();
    expect(screen.getByText(/6\. Decision & Tactical Instinct/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText('Crisp & Tactical'));
    expect(onChangeGuidance).toHaveBeenCalledWith(expect.objectContaining({ voiceRegister: 'Crisp & Tactical' }));

    const directive = formatAimeGuidanceDirective({
      voiceRegister: 'Crisp & Tactical',
      demeanor: 'Guarded & Suspicious',
      behavioralTics: ['Checks Exits & Threats']
    });
    expect(directive).toContain('Voice & Cadence: Crisp & Tactical');
    expect(directive).toContain('Demeanor & Attitude: Guarded & Suspicious');
    expect(directive).toContain('Roleplay Habits & Cues: Checks Exits & Threats');
  });

  it('4. AimeThreeTierStack keeps Extended Systems expanded by default without Hide Systems toggle and matches Folio vitals', () => {
    render(
      <AimeThreeTierStack
        elementType="Persona"
        elementTitle="Kael Vance"
        fields={{
          name: 'Kael Vance',
          health: 42,
          vitality: 38,
          structure: 60,
          mcmTier: '1'
        }}
        onChangeField={vi.fn()}
        onChangeGuidance={vi.fn()}
        onChangeAssetHub={vi.fn()}
        isFolioMode={true}
        folioDerivedStats={{
          isSynthetic: false,
          health: 42,
          vitality: 38,
          structure: 60,
          defenseDC: 16,
          armorDR: 5,
          toughness: 3,
          primaryAttackBonus: 7,
          primaryDamageDice: '2d8+2'
        }}
      />
    );

    expect(screen.queryByText('Hide Systems')).not.toBeInTheDocument();
    expect(screen.getByText('Modular Assembly (MCM)')).toBeInTheDocument();
    expect(screen.getByText('Folio Vitals')).toBeInTheDocument();
    expect(screen.getByText('42')).toBeInTheDocument();
    expect(screen.getByText('38')).toBeInTheDocument();
    expect(screen.getByText('16')).toBeInTheDocument();
    expect(screen.getByText(/\+7 \(2d8\+2\)/)).toBeInTheDocument();
    expect(screen.getByText(/DR 5\+3/)).toBeInTheDocument();

    // Verify Mechanics: Vitals tab has accurate Vitality label (not "Mental")
    fireEvent.click(screen.getByText('Mechanics: Vitals'));
    expect(screen.getByText('Vitality (Endurance / Guard)')).toBeInTheDocument();
    expect(screen.queryByText('Vitality (Mental)')).not.toBeInTheDocument();
  });
});
