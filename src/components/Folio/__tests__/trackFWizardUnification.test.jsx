import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const mockBastionCtx = {
  sessionState: { isArchitect: true, effectiveRole: 'architect', sessionGroups: [] },
  activeThreadKey: 'default',
  getThreadMessages: () => [],
  setThreadMessages: vi.fn(),
  clearThreadMessages: vi.fn(),
  activeDrawerTab: 'generator',
  setActiveDrawerTab: vi.fn()
};

vi.mock('react-router-dom', () => ({
  useLocation: () => ({ pathname: '/folio', search: '' })
}));
vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => ({
    characterData: { 'char-name': 'Kestrel', 'tech-level': 3 },
    updateField: vi.fn(),
    applyGuidedCharacter: vi.fn()
  })
}));
vi.mock('../../../context/folio/FolioIdentityContext', () => ({
  useFolioIdentity: () => ({
    characterData: { 'char-name': 'Kestrel', 'tech-level': 3 },
    updateField: vi.fn(),
    applyGuidedCharacter: vi.fn()
  })
}));
vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({
    currentUser: { uid: 'test-user' },
    userHandle: 'tester',
    loginWithGoogle: vi.fn()
  })
}));
vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => ({}),
  useDBMNav: () => ({}),
  useDBMCatalog: () => ({})
}));
vi.mock('../../../context/CampaignContext', () => ({
  useCampaign: () => ({})
}));
vi.mock('../../../context/BastionContext', () => ({
  useBastion: () => mockBastionCtx
}));
vi.mock('../../../context/ToastContext', () => ({
  showToast: vi.fn()
}));
vi.mock('../../Bastion/BastionRoleAndGroupBar', () => ({
  BastionRoleAndGroupBar: () => <div data-testid="mock-role-bar" />
}));
vi.mock('../../Bastion/BastionWorkspaceFieldGenerator', () => ({
  BastionWorkspaceFieldGenerator: () => <div data-testid="mock-workspace-gen" />
}));
vi.mock('../../Bastion/BastionFollowUpAndGems', () => ({
  BastionFollowUpAndGems: () => <div data-testid="mock-followup-gems" />
}));

import BastionDrawer from '../BastionDrawer';
import GuidedCreatorModal, { mergeAndDeduplicateCatalog } from '../modals/GuidedCreatorModal';

describe('Track F Wave 1: Creation Wizard Unification & GuidedCreator Modularization', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('BastionDrawer Generator defaults to synthesis (no Staged Persona rail) and launches Guided Wizard with conceptPrompt', () => {
    const receivedEvents = [];
    const listener = (e) => receivedEvents.push(e.detail);
    window.addEventListener('open-folio-guided-creator', listener);

    try {
      render(<BastionDrawer isOpen={true} onClose={vi.fn()} />);

      // No duplicate 6-step Staged Persona tab or guide rail
      expect(screen.queryByText(/Staged Persona/i)).not.toBeInTheDocument();
      expect(screen.queryByLabelText(/Staged Persona Guide Rail/i)).not.toBeInTheDocument();

      // Synthesis prompt defaults to active
      const promptInput = screen.getByPlaceholderText(/Describe your persona|concept/i);
      fireEvent.change(promptInput, { target: { value: 'Stealth cyber-recon operative from orbital station' } });

      fireEvent.click(screen.getByRole('button', { name: /Guided Wizard/i }));
      expect(receivedEvents.length).toBe(1);
      expect(receivedEvents[0]).toEqual({ conceptPrompt: 'Stealth cyber-recon operative from orbital station' });
    } finally {
      window.removeEventListener('open-folio-guided-creator', listener);
    }
  });

  it('mergeAndDeduplicateCatalog remains exported from GuidedCreatorModal and deduplicates cleanly', () => {
    const merged = mergeAndDeduplicateCatalog(
      [{ id: 'sp-human', name: 'Human', description: 'Baseline human.' }],
      [{ id: 'sp-human', name: 'Human', description: '' }, { id: 'sp-aelar', name: 'Aelar', description: 'Void-adapted.' }]
    );
    expect(merged.length).toBe(2);
    expect(merged[0].name).toBe('Aelar');
    expect(merged[1].name).toBe('Human');
    expect(merged[1].description).toBe('Baseline human.');
  });

  it('GuidedCreatorModal opens and closes extracted BastionRulesManifestoModal', () => {
    render(<GuidedCreatorModal isOpen={true} onClose={vi.fn()} onCharacterCreated={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: /BASTION Instructions/i }));
    const dialog = screen.getByRole('dialog', { name: /BASTION Key Instructions/i });
    expect(dialog).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Close BASTION Instructions/i }));
    expect(screen.queryByRole('dialog', { name: /BASTION Key Instructions/i })).not.toBeInTheDocument();
  });
});
