/**
 * @file omnicortexBatch1Alignment.test.jsx
 * @description Batch 1 alignment tests covering:
 *  - Public read-only /dbm mode without login (no login blocker, no private dev fields, ?mode=studio rejected)
 *  - Matrix Tools cluster (Economatrix, Technology 17-domain radar, Scaling)
 *  - cortexResolver canModify gating
 *  - OmnicortexAssetDrawer category filtering (modular_characters, mecha, armoring) & DBMItemModal props
 *  - FeaturesSelector retaining newly typed custom features
 *  - DBMContext.deleteEntry targeted deleteDoc (no getDocs collection scans)
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, waitFor, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const mockDeleteDoc = vi.fn(async () => undefined);
const mockGetDocs = vi.fn(async () => ({ docs: [] }));
const mockDoc = vi.fn((db, col, id) => ({ path: `${col}/${id}`, col, id }));
const mockCollection = vi.fn((db, col) => ({ path: col }));
const mockShowToast = vi.fn();

vi.mock('../../../firebase', () => ({
  db: { _mock: true },
  auth: { currentUser: { uid: 'test-uid' } },
  isFirestoreQuotaExhausted: () => false,
  handleFirestoreQuotaError: vi.fn()
}));

vi.mock('firebase/firestore', () => ({
  collection: (...args) => mockCollection(...args),
  onSnapshot: vi.fn(() => () => {}),
  doc: (...args) => mockDoc(...args),
  setDoc: vi.fn(async () => undefined),
  deleteDoc: (...args) => mockDeleteDoc(...args),
  getDocs: (...args) => mockGetDocs(...args)
}));

vi.mock('firebase/auth', () => ({
  onAuthStateChanged: vi.fn((auth, cb) => {
    cb(null);
    return () => {};
  })
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn()
  }
}));

vi.mock('../../../context/ToastContext', () => ({
  showToast: (...args) => mockShowToast(...args),
  useToast: () => ({ toast: mockShowToast })
}));

vi.mock('../../../context/ConfirmContext', () => ({
  useConfirm: () => vi.fn(async () => true)
}));

vi.mock('../../../context/BastionContext', () => ({
  useBastion: () => ({
    registerSurfaceContext: vi.fn(),
    unregisterSurfaceContext: vi.fn(),
    openBastion: vi.fn()
  })
}));

const mockAuthState = {
  currentUser: null,
  userHandle: '',
  loginWithGoogle: vi.fn(),
  openAuthModal: vi.fn(),
  isAdmin: false,
  toggleAdminOverride: vi.fn()
};

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => mockAuthState
}));

const capturedModalProps = [];
vi.mock('../DBMItemModal', () => ({
  default: (props) => {
    capturedModalProps.push(props);
    return props.isOpen ? (
      <div data-testid="mock-dbm-item-modal">
        modal:{props.currentKey}:{props.selectedItem?.id || 'none'}:edit={String(props.isEditMode)}:dev={String(props.devMode)}
      </div>
    ) : null;
  },
  DBMItemModal: (props) => {
    capturedModalProps.push(props);
    return props.isOpen ? (
      <div data-testid="mock-dbm-item-modal">
        modal:{props.currentKey}:{props.selectedItem?.id || 'none'}:edit={String(props.isEditMode)}:dev={String(props.devMode)}
      </div>
    ) : null;
  }
}));

vi.mock('../ArchitectDevFieldsModal', () => ({
  default: (props) => (props.isOpen ? <div data-testid="mock-architect-dev-modal">DEV MODAL</div> : null)
}));

const mockDbData = {
  species: [{ id: 'sp-1', name: 'Terran Human', type: 'Humanoid' }],
  modular_characters: [{ id: 'mcm-1', name: 'Syndicate Enforcer', role: 'Tank' }],
  mecha: [{ id: 'mech-1', name: 'Valkyrie Frame', size: 'Huge' }],
  armoring: [{ id: 'arm-1', name: 'Combat Carapace', category: 'Mediumweight', dr: 6 }],
  weaponry: [{ id: 'wpn-1', name: 'Pulse Rifle', damage: '2d8' }],
  features: [{ id: 'ability-great-fortitude', name: 'Great Fortitude', category: 'Ability', bp: 3 }]
};

const mockDbmNav = {
  activeCategory: 'species',
  activeSubcategory: null
};

vi.mock('../../../context/DBMContext', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useDBMCatalog: () => ({ dbData: mockDbData }),
    useDBMNav: () => ({
      activeCategory: mockDbmNav.activeCategory,
      setActiveCategory: (c) => { mockDbmNav.activeCategory = c; },
      activeSubcategory: mockDbmNav.activeSubcategory,
      setActiveSubcategory: (s) => { mockDbmNav.activeSubcategory = s; },
      navigateToCategory: (c, s = null) => {
        mockDbmNav.activeCategory = c;
        mockDbmNav.activeSubcategory = s;
      }
    }),
    useDBM: () => ({
      dbData: mockDbData,
      activeCategory: mockDbmNav.activeCategory,
      setActiveCategory: (c) => { mockDbmNav.activeCategory = c; },
      activeSubcategory: mockDbmNav.activeSubcategory,
      setActiveSubcategory: (s) => { mockDbmNav.activeSubcategory = s; },
      history: ['species'],
      historyIndex: 0,
      navigateToCategory: (c, s = null) => {
        mockDbmNav.activeCategory = c;
        mockDbmNav.activeSubcategory = s;
      },
      handleBack: vi.fn(),
      handleForward: vi.fn(),
      isSidebarOpen: false,
      setIsSidebarOpen: vi.fn(),
      isBastionOpen: false,
      setIsBastionOpen: vi.fn(),
      isArchitectModalOpen: false,
      setIsArchitectModalOpen: vi.fn(),
      saveEntry: vi.fn(async () => true),
      moveEntry: vi.fn(async () => true),
      deleteEntry: vi.fn(async () => true),
      importJSON: vi.fn(async () => true),
      toastMessage: null,
      clearToast: vi.fn(),
      showToast: mockShowToast
    })
  };
});

import { DBMContainer } from '../DBMContainer.jsx';
import { DBMLandingView } from '../DBMLandingView.jsx';
import { resolveCortexMenu } from '../../UI/ContextMenu/resolvers/cortexResolver.js';
import { OmnicortexAssetDrawer } from '../../Tactical/drawers/OmnicortexAssetDrawer.jsx';
import { FeaturesSelector } from '../widgets/OmnicortexFieldSelector.jsx';
import { TechnologyCodex } from '../../../pages/Codex/TechnologyCodex.jsx';
import { categoryConfig } from '../categoryConfig.js';
import { OMNICORTEX_SECTIONS } from '../OmnicortexNavRail.jsx';

describe('OmniCortex Batch 1 Alignment (Tracks O1 + O2)', () => {
  beforeEach(() => {
    capturedModalProps.length = 0;
    mockShowToast.mockClear();
    mockDeleteDoc.mockClear();
    mockGetDocs.mockClear();
    mockDoc.mockClear();
    mockAuthState.currentUser = null;
    mockAuthState.isAdmin = false;
    mockDbmNav.activeCategory = 'species';
    mockDbmNav.activeSubcategory = null;
    if (typeof globalThis.ResizeObserver === 'undefined') {
      globalThis.ResizeObserver = class {
        observe() {}
        unobserve() {}
        disconnect() {}
      };
    }
  });

  afterEach(() => {
    cleanup();
  });

  it('opens /dbm directly in Read-Only mode without login blocker and hides private Architect tools', async () => {
    render(
      <MemoryRouter initialEntries={['/dbm?cat=species']}>
        <DBMContainer />
      </MemoryRouter>
    );

    expect(screen.queryByText(/Proceed with Key Developer Master Access/i)).toBeNull();
    expect(screen.getByText(/READ-ONLY/i)).toBeTruthy();
    expect(screen.getByText(/SIGN IN/i)).toBeTruthy();
    expect(screen.queryByTestId('mock-architect-dev-modal')).toBeNull();
    expect(screen.queryByTitle(/Developer Fields/i)).toBeNull();
  });

  it('rejects ?mode=studio creation when unauthenticated', async () => {
    render(
      <MemoryRouter initialEntries={['/dbm?cat=species&mode=studio']}>
        <DBMContainer />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(mockShowToast).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'Read-Only Mode'
        })
      );
    });
    expect(screen.queryByTestId('mock-dbm-item-modal')).toBeNull();
  });

  it('registers the Matrix Tools cluster in categoryConfig, NavRail, and LandingView (including world icon)', () => {
    expect(categoryConfig.tools?.subItems).toEqual(['tool_economatrix', 'tool_technology', 'tool_scaling']);
    expect(categoryConfig.tool_economatrix?.viewType).toBe('tool');
    expect(categoryConfig.tool_technology?.isVirtualTool).toBe(true);
    expect(categoryConfig.tool_scaling?.isVirtualTool).toBe(true);

    const toolsSection = OMNICORTEX_SECTIONS.find(s => s.id === 'tools');
    expect(toolsSection).toBeTruthy();
    expect(toolsSection.subItems).toEqual(['tool_economatrix', 'tool_technology', 'tool_scaling']);

    const onNav = vi.fn();
    render(<DBMLandingView parentKey="tools" onNavigateToSubItem={onNav} dbData={{}} />);
    expect(screen.getByText('ECONOMATRIX SUITE')).toBeTruthy();
    expect(screen.getByText('TECHNOLOGY TL0-TL5')).toBeTruthy();
    expect(screen.getByText('14-TIER SCALING')).toBeTruthy();
    fireEvent.click(screen.getByText('ECONOMATRIX SUITE'));
    expect(onNav).toHaveBeenCalledWith('tool_economatrix');
  });

  it('renders 17 evenly spaced radar axes in TechnologyCodex domains tab', () => {
    const { container } = render(<TechnologyCodex />);
    fireEvent.click(screen.getByText(/16-Domain|Domain Profiler/i));

    const svg = container.querySelector('svg[viewBox="0 0 300 300"]');
    expect(svg).toBeTruthy();
    const lines = svg.querySelectorAll('line');
    expect(lines.length).toBe(17);

    // Axis index 1 should use 2*pi/17, not 2*pi/16
    const line1 = lines[1];
    const x2 = Number(line1.getAttribute('x2'));
    const expectedX2 = 150 + 110 * Math.cos((1 * 2 * Math.PI) / 17 - Math.PI / 2);
    expect(Math.abs(x2 - expectedX2)).toBeLessThan(0.05);
  });

  it('gates cortexResolver mutating actions strictly behind canModify', () => {
    const entity = { id: 'wpn-1', name: 'Pulse Rifle' };
    const readOnlyRowMenu = resolveCortexMenu(
      { subcategory: 'weaponry', entityId: 'wpn-1', entityData: entity },
      { canModify: false },
      { currentCategoryConfig: { label: 'WEAPONRY' } }
    );
    const readOnlyIds = readOnlyRowMenu.map(i => i.id).filter(Boolean);
    expect(readOnlyIds).toContain('inspect-cortex-entry');
    expect(readOnlyIds).not.toContain('edit-cortex-entry');
    expect(readOnlyIds).not.toContain('duplicate-cortex-entry');
    expect(readOnlyIds).not.toContain('delete-cortex-entry');
    expect(readOnlyIds).not.toContain('bastion-autofill-fields');

    const readOnlyBgMenu = resolveCortexMenu(
      { subcategory: 'weaponry' },
      { canModify: false },
      { currentCategoryConfig: { label: 'WEAPONRY' } }
    );
    expect(readOnlyBgMenu.map(i => i.id).filter(Boolean)).not.toContain('create-new-cortex-entry');

    const adminRowMenu = resolveCortexMenu(
      { subcategory: 'weaponry', entityId: 'wpn-1', entityData: entity },
      { canModify: true },
      { currentCategoryConfig: { label: 'WEAPONRY' } }
    );
    const adminIds = adminRowMenu.map(i => i.id).filter(Boolean);
    expect(adminIds).toContain('edit-cortex-entry');
    expect(adminIds).toContain('duplicate-cortex-entry');
    expect(adminIds).toContain('delete-cortex-entry');
    expect(adminIds).toContain('bastion-autofill-fields');

    const adminBgMenu = resolveCortexMenu(
      { subcategory: 'weaponry' },
      { canModify: true },
      { currentCategoryConfig: { label: 'WEAPONRY' } }
    );
    expect(adminBgMenu.map(i => i.id).filter(Boolean)).toContain('create-new-cortex-entry');
  });

  it('filters modular_characters, mecha, and armoring in OmnicortexAssetDrawer and passes valid DBMItemModal props', () => {
    render(
      <OmnicortexAssetDrawer
        showDrawer={true}
        setShowDrawer={vi.fn()}
        onSummonAsset={vi.fn()}
      />
    );

    // Default tab is Bestiary & Units -> should show modular_characters
    expect(screen.getByText('Syndicate Enforcer')).toBeTruthy();

    // Vehicles tab -> should show mecha
    fireEvent.click(screen.getByRole('button', { name: /Vehicles/i }));
    expect(screen.getByText('Valkyrie Frame')).toBeTruthy();

    // Armoring tab -> item.category='Mediumweight' must NOT shadow _categoryKey='armoring'
    fireEvent.click(screen.getByRole('button', { name: /Armoring/i }));
    expect(screen.getByText('Combat Carapace')).toBeTruthy();

    // Inspect button opens DBMItemModal with currentKey/selectedItem
    fireEvent.click(screen.getByTitle('Inspect Omnicortex Codex'));
    const lastProps = capturedModalProps[capturedModalProps.length - 1];
    expect(lastProps.currentKey).toBe('armoring');
    expect(lastProps.selectedItem?.id).toBe('arm-1');
    expect(lastProps.isEditMode).toBe(false);
    expect(lastProps.isModal).toBe(true);
    expect(lastProps.isAdmin).toBe(false);
    expect(lastProps.devMode).toBe(false);
  });

  it('retains newly typed custom features in FeaturesSelector instead of dropping them', () => {
    const onChange = vi.fn();
    render(
      <FeaturesSelector
        value={['ability-great-fortitude', 'Quantum Drift Sense']}
        onChange={onChange}
        dbData={{ features: mockDbData.features }}
      />
    );

    expect(screen.getByText('Great Fortitude')).toBeTruthy();
    expect(screen.getByText('Quantum Drift Sense')).toBeTruthy();
  });

  it('issues targeted deleteDoc without getDocs collection scans in real DBMContext.deleteEntry', async () => {
    const realDbmMod = await vi.importActual('../../../context/DBMContext.jsx');
    const { DBMProvider, useDBM } = realDbmMod;

    let ctxValue = null;
    const Probe = () => {
      ctxValue = useDBM();
      return null;
    };

    render(
      <DBMProvider>
        <Probe />
      </DBMProvider>
    );

    await waitFor(() => expect(ctxValue?.deleteEntry).toBeTypeOf('function'));

    await act(async () => {
      await ctxValue.deleteEntry('wpn-1', 'weaponry');
    });

    expect(mockGetDocs).not.toHaveBeenCalled();
    expect(mockDeleteDoc).toHaveBeenCalledTimes(1);
    expect(mockDoc).toHaveBeenCalledWith(expect.anything(), 'weaponry', 'wpn-1');
  });
});
