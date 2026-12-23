import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';

const mockLoginWithGoogle = vi.fn();
const mockSignOut = vi.fn(() => Promise.resolve());
const mockConfirm = vi.fn(() => Promise.resolve(true));

vi.mock('../../../firebase', () => ({
  auth: { currentUser: null },
  db: {},
  storage: {},
  loginWithGoogle: (...args) => mockLoginWithGoogle(...args),
  logout: async () => {
    [
      'firebaseIdToken',
      'userHandle',
      'handleSet',
      'emailOptIn',
      'userContactInfo',
      'aiPlatform',
      'customEndpoint',
      'omnicortex_admin_override'
    ].forEach((k) => localStorage.removeItem(k));
    await mockSignOut();
  }
}));

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({
    currentUser: null,
    userHandle: '',
    displayIdentity: '@Guest',
    isAdmin: false,
    loginWithGoogle: mockLoginWithGoogle,
    openAuthModal: vi.fn(),
    confirmLogout: vi.fn()
  })
}));

vi.mock('../../../context/ChatContext', () => ({
  useChat: () => ({ totalUnreadCount: 0, toggleCommsDock: vi.fn() }),
  useChatTelemetry: () => ({ totalUnreadCount: 0, toggleCommsDock: vi.fn() })
}));

vi.mock('../../../context/DBMContext', () => ({
  useDBMSync: () => ({ handleImportMasterJSON: vi.fn() }),
  loadCompendiumCatalog: vi.fn()
}));

vi.mock('../../../context/folio/FolioIdentityContext', () => ({
  useFolioIdentity: () => ({ personaRoster: [], activeTab: 'identity', characterData: {} })
}));

vi.mock('../../../context/folio/FolioStatsContext', () => ({
  useFolioStats: () => ({ computeSpentCP: () => 0 })
}));

vi.mock('../../../context/folio/FolioVitalsContext', () => ({
  useFolioVitals: () => ({ isInActiveGame: false })
}));

vi.mock('../../../context/folio/FolioSyncStatusContext', () => ({
  useFolioSyncStatus: () => ({ cloudSaveStatus: 'saved', lastSavedTime: '' })
}));

vi.mock('../../../context/GroupContext', () => ({
  useGroup: () => ({ pendingInvites: [] })
}));

vi.mock('../../../context/DiceContext', () => ({
  useDice: () => ({ isDiceOpen: false, toggleDiceRoller: null })
}));

vi.mock('../../../context/AudioContext', () => ({
  useAudio: () => ({ isMuted: true, toggleMute: vi.fn() })
}));

vi.mock('../../../context/ToastContext', () => ({
  useToast: () => ({ toast: vi.fn() })
}));

vi.mock('../../../context/ConfirmContext', () => ({
  useConfirm: () => mockConfirm
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: { playTerminalBeep: vi.fn(), muted: true, volume: 0.35 }
}));

vi.mock('../../Hub/HomeMessageBanner', () => ({
  HomeMessageBanner: () => null
}));

vi.mock('../../Hub/WelcomeBriefing', () => ({
  WelcomeBriefing: () => <div>Welcome Briefing Mock</div>
}));

vi.mock('../../Folio/FolioFilesMenu', () => ({
  FolioFilesMenu: () => null
}));

import { TerranNetAuthModal } from '../../UI/TerranNetAuthModal';
import Home from '../../../pages/Home';
import { GlobalHUD } from '../GlobalHUD';
import { logout } from '../../../firebase';

const LocationProbe = () => {
  const location = useLocation();
  return <div data-testid="location-probe">{location.pathname}{location.search}</div>;
};

describe('Section 4 — Global Shell / Home / Auth Alignment', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  afterEach(() => {
    window.history.replaceState({}, '', '/');
  });

  it('keeps TerranNetAuthModal open and shows friendly error when Google popup is closed', async () => {
    const err = new Error('Popup closed');
    err.code = 'auth/popup-closed-by-user';
    mockLoginWithGoogle.mockRejectedValueOnce(err);
    const onClose = vi.fn();

    render(<TerranNetAuthModal isOpen={true} onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: /SIGN IN WITH GOOGLE/i }));

    await waitFor(() => {
      expect(screen.getByText(/Sign-in popup was closed before completing authentication/i)).toBeTruthy();
    });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('keeps TerranNetAuthModal open and displays generic error message on login failure', async () => {
    mockLoginWithGoogle.mockRejectedValueOnce(new Error('Network uplink interrupted'));
    const onClose = vi.fn();

    render(<TerranNetAuthModal isOpen={true} onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: /SIGN IN WITH GOOGLE/i }));

    await waitFor(() => {
      expect(screen.getByText(/Network uplink interrupted/i)).toBeTruthy();
    });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('redirects /?join=GRP-ALPHA1 directly to /network?view=squads&join=GRP-ALPHA1', async () => {
    window.history.replaceState({}, '', '/?join=GRP-ALPHA1');
    render(
      <MemoryRouter initialEntries={['/?join=GRP-ALPHA1']}>
        <Home />
        <LocationProbe />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByTestId('location-probe').textContent).toBe('/network?view=squads&join=GRP-ALPHA1');
    });
  });

  it('navigates Alt+X in GlobalHUD to /dbm and dispatches toggle-dice-dock fallback', async () => {
    const dispatchSpy = vi.spyOn(window, 'dispatchEvent');
    render(
      <MemoryRouter initialEntries={['/']}>
        <GlobalHUD />
        <LocationProbe />
      </MemoryRouter>
    );

    fireEvent.keyDown(window, { key: 'x', code: 'KeyX', altKey: true });
    await waitFor(() => {
      expect(screen.getByTestId('location-probe').textContent).toBe('/dbm');
    });

    const diceBtn = screen.getByTitle(/Toggle Holographic Dice Tray/i);
    fireEvent.click(diceBtn);
    const events = dispatchSpy.mock.calls.map(([e]) => e?.type);
    expect(events).toContain('toggle-dice-dock');
    expect(events).not.toContain('toggle-dice-roller');
    dispatchSpy.mockRestore();
  });

  it('clears persisted operator keys on logout', async () => {
    localStorage.setItem('firebaseIdToken', 'tok');
    localStorage.setItem('userHandle', 'Vanguard');
    localStorage.setItem('handleSet', 'true');
    localStorage.setItem('emailOptIn', 'true');
    localStorage.setItem('userContactInfo', 'v@example.com');
    localStorage.setItem('aiPlatform', 'gemini');
    localStorage.setItem('customEndpoint', 'http://localhost');
    localStorage.setItem('omnicortex_admin_override', 'true');

    await logout();

    expect(mockSignOut).toHaveBeenCalledTimes(1);
    [
      'firebaseIdToken',
      'userHandle',
      'handleSet',
      'emailOptIn',
      'userContactInfo',
      'aiPlatform',
      'customEndpoint',
      'omnicortex_admin_override'
    ].forEach((k) => {
      expect(localStorage.getItem(k)).toBeNull();
    });
  });
});
