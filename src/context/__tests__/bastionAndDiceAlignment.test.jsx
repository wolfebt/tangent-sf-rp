import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const mockAuthState = { currentUser: null };

vi.mock('react-router-dom', () => ({
  useLocation: () => ({ pathname: '/foundry', search: '' }),
}));

vi.mock('../AuthContext', () => ({
  useAuth: () => mockAuthState,
}));

vi.mock('../CampaignContext', () => ({
  useCampaign: () => ({ universeState: { id: 'camp-1', projectName: 'Test Campaign' }, currentUser: mockAuthState.currentUser }),
}));

vi.mock('../folio/FolioIdentityContext', () => ({
  useFolioIdentity: () => ({
    characterData: { 'char-name': 'Vance', 'tech-level': 3 },
    activePersona: null,
    personaRoster: [],
    updateField: vi.fn(),
    applyGuidedCharacter: vi.fn(),
  }),
}));

vi.mock('../SquadContext', () => ({
  useSquad: () => ({ groups: [], activeGroup: null }),
}));

vi.mock('../DBMContext', () => ({
  useDBM: () => ({}),
  useDBMNav: () => ({ activeCategory: 'species' }),
  useDBMCatalog: () => ({}),
}));

const mockSendDiceRoll = vi.fn();
vi.mock('../ChatContext', () => ({
  useChat: () => ({
    sendDiceRoll: mockSendDiceRoll,
    activeChannel: { id: 'public_general', name: 'general-holonet' },
    activeChannelId: 'public_general',
    groupChannels: [],
    publicChannels: [{ id: 'public_general', displayName: 'general-holonet' }],
    customChannels: [],
    directChannels: [],
    channels: [{ id: 'public_general', displayName: 'general-holonet' }],
  }),
}));

vi.mock('../DiceContext', () => ({
  useDice: () => ({
    isDiceOpen: true,
    closeDiceRoller: vi.fn(),
    diceConfig: { expression: '2d10', label: 'Action Check' },
  }),
}));

vi.mock('../../components/Bastion/BastionRoleAndGroupBar', () => ({
  BastionRoleAndGroupBar: () => <div data-testid="mock-role-bar" />,
}));
vi.mock('../../components/Bastion/BastionWorkspaceFieldGenerator', () => ({
  BastionWorkspaceFieldGenerator: () => <div data-testid="mock-workspace-gen" />,
}));
vi.mock('../../components/Bastion/BastionFollowUpAndGems', () => ({
  BastionFollowUpAndGems: () => <div data-testid="mock-followup-gems" />,
}));

import { BASTION_ROLES, resolveBastionSessionState } from '../../services/bastionSessionService';
import { BastionProvider, useBastion } from '../BastionContext';
import BastionDrawer from '../../components/Folio/BastionDrawer';
import { DiceRollerDock } from '../../components/UI/DiceRollerDock';

function BastionProbe() {
  const ctx = useBastion();
  return (
    <div>
      <span data-testid="role">{ctx.sessionState?.effectiveRole}</span>
      <span data-testid="arch">{String(Boolean(ctx.sessionState?.isArchitect))}</span>
      <span data-testid="thread-count">{Object.keys(ctx.threadsByKey || {}).length}</span>
      <span data-testid="directives">{ctx.customDirectives || ''}</span>
      <button
        type="button"
        onClick={() => ctx.setThreadMessages([{ sender: 'user', text: 'hello' }])}
      >
        Add Msg
      </button>
      <button type="button" onClick={() => ctx.setCustomDirectives('No spoilers')}>
        Set Dir
      </button>
    </div>
  );
}

describe('BASTION & Dice Roller Guest Operator-Only Alignment', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    mockAuthState.currentUser = null;
    mockSendDiceRoll.mockClear();
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
    sessionStorage.clear();
  });

  it('resolveBastionSessionState forces guests to operator even on /foundry, /stage, /dbm', () => {
    for (const routePath of ['/foundry', '/stage', '/dbm', '/folio']) {
      const guestState = resolveBastionSessionState({
        currentUser: null,
        authState: { isGM: true, isAdmin: true, hasCloudAdminAccess: false },
        routePath,
      });
      expect(guestState.effectiveRole).toBe(BASTION_ROLES.OPERATOR);
      expect(guestState.isArchitect).toBe(false);
      expect(guestState.isOperator).toBe(true);
      expect(guestState.isOperatorPreview).toBe(false);
      expect(guestState.canToggleOperatorPreview).toBe(false);
    }

    const signedInArch = resolveBastionSessionState({
      currentUser: { uid: 'arch-1' },
      authState: { isAdmin: true },
      routePath: '/foundry',
    });
    expect(signedInArch.effectiveRole).toBe(BASTION_ROLES.ARCHITECT);
    expect(signedInArch.isArchitect).toBe(true);
  });

  it('BastionContext skips localStorage persistence for guests and wipes private state on logout', () => {
    // Guest session
    const { rerender } = render(
      <BastionProvider>
        <BastionProbe />
      </BastionProvider>
    );
    expect(screen.getByTestId('role')).toHaveTextContent('operator');
    fireEvent.click(screen.getByRole('button', { name: 'Add Msg' }));
    fireEvent.click(screen.getByRole('button', { name: 'Set Dir' }));
    expect(localStorage.getItem('tangent_bastion_threads_v2')).toBeNull();
    expect(localStorage.getItem('tangent_bastion_custom_directives_v1')).toBeNull();

    // Sign in and write state
    mockAuthState.currentUser = { uid: 'user-123' };
    rerender(
      <BastionProvider>
        <BastionProbe />
      </BastionProvider>
    );
    fireEvent.click(screen.getByRole('button', { name: 'Add Msg' }));
    fireEvent.click(screen.getByRole('button', { name: 'Set Dir' }));
    expect(localStorage.getItem('tangent_bastion_threads_v2')).not.toBeNull();
    expect(localStorage.getItem('tangent_bastion_custom_directives_v1')).toBe('No spoilers');

    // Sign out -> wipes memory and storage
    mockAuthState.currentUser = null;
    rerender(
      <BastionProvider>
        <BastionProbe />
      </BastionProvider>
    );
    expect(screen.getByTestId('thread-count')).toHaveTextContent('0');
    expect(screen.getByTestId('directives')).toHaveTextContent('');
    expect(localStorage.getItem('tangent_bastion_threads_v2')).toBeNull();
    expect(localStorage.getItem('tangent_bastion_custom_directives_v1')).toBeNull();
  });

  it('BastionDrawer hides Generator tab for guests and shows it for signed-in users', () => {
    const { rerender } = render(
      <BastionProvider isDrawerOpen={true} onDrawerOpenChange={vi.fn()}>
        <BastionDrawer isOpen={true} onClose={vi.fn()} />
      </BastionProvider>
    );
    expect(screen.queryByRole('button', { name: /Generator/i })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Chatbot/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Directives/i })).toBeInTheDocument();

    mockAuthState.currentUser = { uid: 'user-123' };
    rerender(
      <BastionProvider isDrawerOpen={true} onDrawerOpenChange={vi.fn()}>
        <BastionDrawer isOpen={true} onClose={vi.fn()} />
      </BastionProvider>
    );
    expect(screen.getByRole('button', { name: /Generator/i })).toBeInTheDocument();
  });

  it('DiceRollerDock allows local silent rolls for guests, disables broadcast, avoids localStorage, and clears on logout', async () => {
    const { rerender } = render(<DiceRollerDock isOpen={true} onClose={vi.fn()} />);

    // Open Options popover -> BROADCAST disabled for guests
    fireEvent.click(screen.getByRole('button', { name: /Options/i }));
    const broadcastBtn = screen.getByRole('button', { name: /^BROADCAST$/i });
    expect(broadcastBtn).toBeDisabled();
    expect(screen.getByText(/Guest Mode: local silent rolls only/i)).toBeInTheDocument();

    // Perform a local roll -> succeeds in memory, zero localStorage writes, zero Network calls
    await act(async () => {
      fireEvent.click(screen.getAllByRole('button', { name: /^CHECK$/i })[0]);
    });
    expect(screen.getByText(/All Rolls \(1\)/i)).toBeInTheDocument();
    expect(localStorage.getItem('tangent_dice_roller_history')).toBeNull();
    expect(localStorage.getItem('tangent_dice_roller_latest')).toBeNull();
    expect(mockSendDiceRoll).not.toHaveBeenCalled();

    // Sign in -> roll persists to localStorage
    mockAuthState.currentUser = { uid: 'user-123' };
    rerender(<DiceRollerDock isOpen={true} onClose={vi.fn()} />);
    await act(async () => {
      fireEvent.click(screen.getAllByRole('button', { name: /^CHECK$/i })[0]);
    });
    expect(localStorage.getItem('tangent_dice_roller_history')).not.toBeNull();

    // Sign out -> history and storage cleared
    mockAuthState.currentUser = null;
    rerender(<DiceRollerDock isOpen={true} onClose={vi.fn()} />);
    expect(localStorage.getItem('tangent_dice_roller_history')).toBeNull();
    expect(localStorage.getItem('tangent_dice_roller_latest')).toBeNull();
  });
});
