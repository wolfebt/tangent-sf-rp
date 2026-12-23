import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { MemoryRouter, useNavigate } from 'react-router-dom';

const mockOpenAuthModal = vi.fn();
let mockCurrentUser = null;

const mockSubChannels = vi.fn(() => vi.fn());
const mockSubPresence = vi.fn(() => vi.fn());
const mockSubMessages = vi.fn(() => vi.fn());
const mockUpdatePresence = vi.fn();
const mockInitDefaultChannels = vi.fn();

vi.mock('../AuthContext', () => ({
  useAuth: () => ({
    currentUser: mockCurrentUser,
    userHandle: mockCurrentUser ? 'TestOp' : '',
    openAuthModal: mockOpenAuthModal
  })
}));

vi.mock('../folio/FolioIdentityContext', () => ({
  useFolioIdentity: () => ({
    activePersona: null,
    personaRoster: [],
    togglePersonaNetworkEngaged: vi.fn()
  })
}));

vi.mock('../folio/FolioSyncStatusContext', () => ({
  useFolioSyncStatus: () => ({ cloudSaveStatus: 'saved' })
}));

vi.mock('../SquadContext', () => ({
  useSquad: () => ({
    squads: [],
    groups: [],
    activeSquad: null,
    activeGroup: null,
    pendingInvites: [],
    reviewingInvite: null,
    openInviteConfirmation: vi.fn(),
    closeInviteConfirmation: vi.fn(),
    declineInvite: vi.fn()
  })
}));

vi.mock('../../services/chatService', () => ({
  DEFAULT_PUBLIC_CHANNELS: [
    { id: 'public_general', name: 'general-holonet', type: 'public' }
  ],
  ChatService: {
    subscribeToUserChannels: (...args) => mockSubChannels(...args),
    subscribeToUsersPresence: (...args) => mockSubPresence(...args),
    subscribeToMessages: (...args) => mockSubMessages(...args),
    updateUserPresence: (...args) => mockUpdatePresence(...args),
    initDefaultChannels: (...args) => mockInitDefaultChannels(...args),
    isUserOnline: () => false,
    resolveDmDisplayName: (c) => c?.name || 'Channel'
  }
}));

vi.mock('../../services/audioService', () => ({
  AudioService: { playTerminalBeep: vi.fn() }
}));

vi.mock('../../services/diceService', () => ({
  rollDice: vi.fn()
}));

vi.mock('../ToastContext', () => ({
  useToast: () => ({ toast: vi.fn() }),
  showToast: vi.fn()
}));

import { ChatProvider, useChat, useChatTelemetry } from '../ChatContext';
import { NetworkPage } from '../../pages/NetworkPage';

describe('Network / Commlink Alignment (Batches N1 & N2)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCurrentUser = null;
    localStorage.clear();
  });

  it('fires zero Firestore listeners in ChatProvider when unauthenticated', () => {
    render(
      <MemoryRouter initialEntries={['/network']}>
        <ChatProvider>
          <div>child</div>
        </ChatProvider>
      </MemoryRouter>
    );

    expect(mockInitDefaultChannels).not.toHaveBeenCalled();
    expect(mockSubChannels).not.toHaveBeenCalled();
    expect(mockSubPresence).not.toHaveBeenCalled();
    expect(mockSubMessages).not.toHaveBeenCalled();
  });

  it('skips subscribeToMessages on non-network routes when CommLinkDock is closed, attaches on /network', () => {
    mockCurrentUser = { uid: 'op-1', displayName: 'TestOp' };
    let goNetwork;
    const NavHelper = () => {
      const navigate = useNavigate();
      goNetwork = () => navigate('/network');
      return null;
    };

    render(
      <MemoryRouter initialEntries={['/dbm']}>
        <ChatProvider>
          <NavHelper />
        </ChatProvider>
      </MemoryRouter>
    );

    expect(mockSubChannels).toHaveBeenCalledTimes(1);
    expect(mockSubPresence).toHaveBeenCalledTimes(1);
    expect(mockSubMessages).not.toHaveBeenCalled();

    act(() => {
      goNetwork();
    });

    expect(mockSubMessages).toHaveBeenCalledTimes(1);
    expect(mockSubMessages.mock.calls[0][0]).toBe('public_general');
  });

  it('renders Terran Data Network auth gate on /network when unauthenticated and calls openAuthModal', () => {
    render(
      <MemoryRouter initialEntries={['/network']}>
        <ChatProvider>
          <NetworkPage />
        </ChatProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/AUTHENTICATION REQUIRED/i)).toBeTruthy();
    const btn = screen.getByRole('button', { name: /Sign In to Terran Data Network/i });
    fireEvent.click(btn);
    expect(mockOpenAuthModal).toHaveBeenCalledTimes(1);
  });

  it('isolates useChatTelemetry renders from speakingMode and replyingToMessage updates', () => {
    mockCurrentUser = { uid: 'op-1', displayName: 'TestOp' };
    let telemetryRenders = 0;
    let chatApi;

    const TelemetryConsumer = () => {
      telemetryRenders += 1;
      const { totalUnreadCount } = useChatTelemetry();
      return <span data-testid="unread">{totalUnreadCount}</span>;
    };

    const ChatConsumer = () => {
      chatApi = useChat();
      return <span data-testid="mode">{chatApi.speakingMode}</span>;
    };

    render(
      <MemoryRouter initialEntries={['/network']}>
        <ChatProvider>
          <TelemetryConsumer />
          <ChatConsumer />
        </ChatProvider>
      </MemoryRouter>
    );

    const baselineRenders = telemetryRenders;
    act(() => {
      chatApi.setSpeakingMode('IC');
      chatApi.setReplyingToMessage({ id: 'm1', text: 'hello' });
    });

    expect(screen.getByTestId('mode').textContent).toBe('IC');
    expect(telemetryRenders).toBe(baselineRenders);
  });
});
