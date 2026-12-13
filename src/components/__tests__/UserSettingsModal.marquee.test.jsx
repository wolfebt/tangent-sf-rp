/**
 * @file UserSettingsModal.marquee.test.jsx
 * @description Vitest + React Testing Library suite covering UserSettingsModal Admin Marquee gating
 *   and independent Top/Bottom broadcast configuration controls.
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  authState: {
    currentUser: { uid: 'admin-1', email: 'architect@tangent.rpg', emailVerified: true },
    refreshUserHandle: vi.fn(),
    userRole: 'Architect',
    isAdmin: true,
    isGM: true,
    hasAdminClaim: true,
    hasCloudAdminAccess: true,
    isAuthorizedEmail: true,
    triggerBootSplash: vi.fn(),
    confirmLogout: vi.fn()
  },
  saveHomeBannerMock: vi.fn(async (payload, _user, position) => ({
    success: true,
    position,
    payload
  }))
}));

vi.mock('react-router-dom', () => ({
  useNavigate: () => vi.fn()
}));

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => hoisted.authState
}));

vi.mock('../../context/ConfirmContext', () => ({
  useConfirm: () => vi.fn(async () => true)
}));

vi.mock('../../context/ToastContext', () => ({
  useToast: () => ({
    showSuccessToast: vi.fn(),
    showWarningToast: vi.fn(),
    showErrorToast: vi.fn()
  })
}));

vi.mock('../../firebase', () => ({
  db: {}
}));

vi.mock('firebase/firestore', () => ({
  doc: vi.fn(() => ({})),
  getDoc: vi.fn(async () => ({ exists: () => false })),
  setDoc: vi.fn(async () => {}),
  deleteField: vi.fn()
}));

vi.mock('../UI/AiConfigDrawer', () => ({
  AiConfigDrawer: () => null
}));

vi.mock('../Hub/BannerMessageDisplay', () => ({
  BannerMessageDisplay: ({ lines = [] }) => (
    <div data-testid="banner-preview-display">{lines.join(' | ')}</div>
  )
}));

vi.mock('../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn(),
    getMuted: () => true,
    setMuted: vi.fn(),
    getVolume: () => 0.5,
    setVolume: vi.fn()
  }
}));

vi.mock('../../services/bannerService', async () => {
  const actual = await vi.importActual('../../services/bannerService');
  return {
    ...actual,
    subscribeToHomeBanner: (cb, position = 'top') => {
      cb(position === 'bottom' ? { ...actual.DEFAULT_BOTTOM_BANNER_CONFIG } : { ...actual.DEFAULT_BANNER_CONFIG });
      return () => {};
    },
    saveHomeBanner: hoisted.saveHomeBannerMock
  };
});

import { UserSettingsModal } from '../UserSettingsModal.jsx';

describe('UserSettingsModal — Admin Marquee Access & Configuration Controls', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    hoisted.authState.currentUser = { uid: 'admin-1', email: 'architect@tangent.rpg', emailVerified: true };
    hoisted.authState.userRole = 'Architect';
    hoisted.authState.isAdmin = true;
    hoisted.authState.isGM = true;
    hoisted.authState.hasAdminClaim = true;
    hoisted.authState.hasCloudAdminAccess = true;
    hoisted.authState.isAuthorizedEmail = true;
  });

  afterEach(() => {
    cleanup();
  });

  it('hides the Marquees tab for standard Operators and renders it for authorized Admins/Architects', () => {
    hoisted.authState.currentUser = null;
    hoisted.authState.userRole = 'Operator';
    hoisted.authState.isAdmin = false;
    hoisted.authState.isGM = false;
    hoisted.authState.hasAdminClaim = false;
    hoisted.authState.hasCloudAdminAccess = false;
    hoisted.authState.isAuthorizedEmail = false;

    const { rerender } = render(<UserSettingsModal isOpen={true} onClose={vi.fn()} />);
    expect(screen.queryByRole('tab', { name: /Marquees/i })).not.toBeInTheDocument();

    hoisted.authState.isAdmin = true;
    hoisted.authState.userRole = 'Architect';
    rerender(<UserSettingsModal isOpen={true} onClose={vi.fn()} />);
    expect(screen.getByRole('tab', { name: /Marquees/i })).toBeInTheDocument();
  });

  it('omits removed Quick Presets and redundant APPLY & PUBLISH MARQUEE button', () => {
    render(<UserSettingsModal isOpen={true} onClose={vi.fn()} />);
    fireEvent.click(screen.getByRole('tab', { name: /Marquees/i }));

    expect(screen.getByText('Tactical Broadcast Marquee')).toBeInTheDocument();
    expect(screen.queryByText('Quick Presets / Templates')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Standard Welcome/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /APPLY & PUBLISH MARQUEE/i })).not.toBeInTheDocument();
  });

  it('configures independent Top and Bottom Marquees (mode, dynamics, silver theme, no icon, clean text) and saves both via save-user-settings-btn', async () => {
    render(<UserSettingsModal isOpen={true} onClose={vi.fn()} />);
    fireEvent.click(screen.getByRole('tab', { name: /Marquees/i }));

    // 1. Configure Top Marquee
    const topTabBtn = screen.getByRole('button', { name: /Top Marquee/i });
    fireEvent.click(topTabBtn);
    expect(screen.getByText(/LIVE PREVIEW \(TOP MARQUEE/i)).toBeInTheDocument();

    const multilineInput = screen.getByTestId('marquee-multiline-input');
    fireEvent.change(multilineInput, {
      target: {
        value: 'TOP LINE 1 ANCHOR\nTOP LINE 2 EXPANDING\nTOP LINE 3 EXPANDING\nTOP LINE 4 EXPANDING'
      }
    });
    expect(screen.getByText('4 Active Lines')).toBeInTheDocument();

    // Switch Top mode to Ticker -> Right Justified
    fireEvent.click(screen.getByRole('button', { name: /^Ticker$/i }));
    fireEvent.click(screen.getByRole('button', { name: /Right Justified/i }));
    fireEvent.click(screen.getByRole('button', { name: /Amethyst/i }));
    fireEvent.click(screen.getByTitle('None (No Icon)'));
    expect(screen.getByText('No Icon')).toBeInTheDocument();

    // 2. Switch to Bottom Marquee and configure Static + Silver + Clean Text Only + Disabled
    const bottomTabBtn = screen.getByRole('button', { name: /Bottom Marquee/i });
    fireEvent.click(bottomTabBtn);
    expect(screen.getByText(/LIVE PREVIEW \(BOTTOM MARQUEE/i)).toBeInTheDocument();

    const bottomMultiline = screen.getByTestId('marquee-multiline-input');
    fireEvent.change(bottomMultiline, {
      target: { value: 'BOTTOM TELEMETRY // SUB-SURFACE CONDUIT MATRIX' }
    });

    fireEvent.click(screen.getByRole('button', { name: /^Static$/i }));
    expect(screen.getByText(/Static Display Dynamics/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^Breathing$/i }));
    fireEvent.click(screen.getByRole('button', { name: /^Intense$/i }));
    fireEvent.click(screen.getByRole('button', { name: /Silver/i }));
    fireEvent.click(screen.getByRole('button', { name: /Clean Text Only/i }));
    expect(screen.getByText(/TEXT-ONLY/i)).toBeInTheDocument();

    const visibilityBtn = screen.getByRole('button', { name: /ACTIVE & VISIBLE/i });
    fireEvent.click(visibilityBtn);
    expect(within(bottomTabBtn).getByText('OFFLINE')).toBeInTheDocument();

    // 3. Save settings via modal footer button and verify both positions persisted cleanly
    fireEvent.click(screen.getByTestId('save-user-settings-btn'));

    await waitFor(() => {
      expect(hoisted.saveHomeBannerMock).toHaveBeenCalledTimes(2);
    });

    const topCall = hoisted.saveHomeBannerMock.mock.calls.find((c) => c[2] === 'top');
    const bottomCall = hoisted.saveHomeBannerMock.mock.calls.find((c) => c[2] === 'bottom');

    expect(topCall).toBeTruthy();
    expect(topCall[0].enabled).toBe(true);
    expect(topCall[0].mode).toBe('ticker');
    expect(topCall[0].tickerAlignment).toBe('right');
    expect(topCall[0].colorTheme).toBe('amethyst');
    expect(topCall[0].icon).toBe('none');
    expect(topCall[0].lines).toHaveLength(4);

    expect(bottomCall).toBeTruthy();
    expect(bottomCall[0].enabled).toBe(false);
    expect(bottomCall[0].mode).toBe('static');
    expect(bottomCall[0].staticFade).toBe('pulse');
    expect(bottomCall[0].staticGlow).toBe('bloom');
    expect(bottomCall[0].colorTheme).toBe('silver');
    expect(bottomCall[0].showBackground).toBe(false);
    expect(bottomCall[0].lines).toEqual(['BOTTOM TELEMETRY // SUB-SURFACE CONDUIT MATRIX']);
  });
});
