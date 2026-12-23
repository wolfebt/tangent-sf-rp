import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';

const MOCK_ARTICLES = [
  {
    id: 'doc-op-core',
    name: 'Core Resolution Rules',
    title: 'Core Resolution Rules',
    perspective: 'operator',
    parent: '1.00 OPERATOR CORE RULES (SOURCE OF TRUTH)',
    description: 'Operator dual-resolution 2d10 vs CR rules.',
    body: 'Operator dual-resolution 2d10 vs CR rules.'
  },
  {
    id: 'doc-arch-matrix',
    name: 'Architect Modular Matrix',
    title: 'Architect Modular Matrix',
    perspective: 'architect',
    parent: '5.00 ARCHITECT & MODULAR MATRICES (SOURCE OF TRUTH)',
    description: 'Public architect modular matrix blueprint rules.',
    body: 'Public architect modular matrix blueprint rules.'
  }
];

const mockEnsureCompendiumLoaded = vi.fn(() => Promise.resolve(MOCK_ARTICLES));
const mockSaveEntry = vi.fn(() => Promise.resolve(true));
const mockDeleteEntry = vi.fn(() => Promise.resolve(true));

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({ currentUser: null, isAdmin: false })
}));

vi.mock('../../../context/DBMContext', () => ({
  useDBMCatalog: () => ({
    dbData: { compendium: MOCK_ARTICLES },
    ensureCompendiumLoaded: mockEnsureCompendiumLoaded
  }),
  useDBMSync: () => ({
    saveEntry: mockSaveEntry,
    deleteEntry: mockDeleteEntry,
    toastMessage: null,
    clearToast: vi.fn()
  }),
  useDBM: () => ({
    dbData: { compendium: MOCK_ARTICLES },
    ensureCompendiumLoaded: mockEnsureCompendiumLoaded,
    saveEntry: mockSaveEntry,
    deleteEntry: mockDeleteEntry,
    toastMessage: null,
    clearToast: vi.fn()
  })
}));

vi.mock('../../../context/BastionContext', () => ({
  useBastion: () => ({
    registerSurfaceContext: vi.fn(),
    unregisterSurfaceContext: vi.fn()
  })
}));

vi.mock('../../../context/ToastContext', () => ({
  useToast: () => ({ toast: vi.fn() }),
  showToast: vi.fn()
}));

vi.mock('../../../context/ConfirmContext', () => ({
  useConfirm: () => vi.fn(() => Promise.resolve(false))
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: { playTerminalBeep: vi.fn() }
}));

vi.mock('../../../components/DBM/DBMItemModal', () => ({
  default: ({ isOpen }) => (isOpen ? <div data-testid="dbm-item-modal">MODAL OPEN</div> : null)
}));

import { CompendiumApp } from '../CompendiumApp';
import { DBMWikiView } from '../../../components/DBM/DBMWikiView';

const LocationProbe = () => {
  const location = useLocation();
  return <div data-testid="location-probe">{location.pathname}{location.search}</div>;
};

describe('Rules Compendium Alignment (Batch C1)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('opens ?article= deep-link directly in wiki reading pane without opening DBMItemModal', async () => {
    render(
      <MemoryRouter initialEntries={['/compendium?article=doc-arch-matrix']}>
        <CompendiumApp />
        <LocationProbe />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getAllByText(/Architect Modular Matrix/i).length).toBeGreaterThan(0);
    });
    expect(screen.queryByTestId('dbm-item-modal')).toBeNull();
    expect(screen.getByTestId('location-probe').textContent).toBe('/compendium?article=doc-arch-matrix');
  });

  it('updates URL ?article= when clicking another article in CompendiumApp', async () => {
    render(
      <MemoryRouter initialEntries={['/compendium']}>
        <CompendiumApp />
        <LocationProbe />
      </MemoryRouter>
    );

    const archTab = screen.getByRole('button', { name: 'Architect Matrices' });
    fireEvent.click(archTab);

    await waitFor(() => {
      expect(screen.getAllByText(/Architect Modular Matrix/i).length).toBeGreaterThan(0);
    });
    fireEvent.click(screen.getAllByText(/Architect Modular Matrix/i)[0]);

    await waitFor(() => {
      expect(screen.getByTestId('location-probe').textContent).toContain('article=doc-arch-matrix');
    });
    expect(screen.queryByTestId('dbm-item-modal')).toBeNull();
  });

  it('keeps all 4 public rules tabs (Operator, Architect, Gazetteer, Gear) visible without login', () => {
    render(
      <MemoryRouter initialEntries={['/compendium']}>
        <CompendiumApp />
      </MemoryRouter>
    );

    expect(screen.getByRole('button', { name: 'Operator Rules' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Architect Matrices' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Gazetteer (Atlas & Bestiary)' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Gear Catalogs' })).toBeTruthy();
  });

  it('defaults DBMWikiView isAdmin prop to false (hiding edit/delete/new controls)', () => {
    render(
      <DBMWikiView
        currentConfig={{ label: 'COMPENDIUM' }}
        currentItems={MOCK_ARTICLES}
        handleOpenItem={vi.fn()}
        handleCreateNew={vi.fn()}
        handleDeleteEntry={vi.fn()}
      />
    );

    expect(screen.queryByRole('button', { name: /Edit Article|Delete Article|New Article/i })).toBeNull();
    expect(screen.queryByTitle(/Delete Article/i)).toBeNull();
  });

  it('renders loading state and error/retry UI when currentItems is empty', () => {
    const onRetry = vi.fn();
    const { rerender } = render(
      <DBMWikiView
        currentConfig={{ label: 'COMPENDIUM' }}
        currentItems={[]}
        handleOpenItem={vi.fn()}
        isLoading={true}
      />
    );

    expect(screen.getByText(/Loading canonical rules compendium/i)).toBeTruthy();

    rerender(
      <DBMWikiView
        currentConfig={{ label: 'COMPENDIUM' }}
        currentItems={[]}
        handleOpenItem={vi.fn()}
        isLoading={false}
        loadError="Network timeout"
        onRetryLoad={onRetry}
      />
    );

    expect(screen.getByText('Network timeout')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Retry/i }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
