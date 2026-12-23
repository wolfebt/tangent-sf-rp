/**
 * @file BastionDrawer.greeting.test.jsx
 * @description Verifies that BASTION's default UI introductions are concise,
 * helpful-oriented, role-accurate, and free of unparsed markdown asterisks.
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, cleanup, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const mockBastionState = {
  getThreadMessages: () => null,
  setThreadMessages: vi.fn(),
  clearThreadMessages: vi.fn(),
};

vi.mock('react-router-dom', () => ({
  useLocation: () => ({ pathname: '/folio', search: '' }),
}));
vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({ currentUser: { uid: 'test-user' } }),
}));
vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => ({ characterData: null, updateField: vi.fn(), applyGuidedCharacter: vi.fn() }),
}));
vi.mock('../../../context/folio/FolioIdentityContext', () => ({
  useFolioIdentity: () => ({ characterData: null, updateField: vi.fn(), applyGuidedCharacter: vi.fn() }),
}));
vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => ({}),
  useDBMNav: () => ({}),
  useDBMCatalog: () => ({}),
  useDBMSync: () => ({}),
}));
vi.mock('../../../context/CampaignContext', () => ({
  useCampaign: () => ({}),
}));
vi.mock('../../../context/BastionContext', () => ({
  useBastion: () => ({
    sessionState: { isArchitect: true, effectiveRole: 'architect', sessionGroups: [] },
    activeThreadKey: 'default',
    getThreadMessages: (...args) => mockBastionState.getThreadMessages(...args),
    setThreadMessages: (...args) => mockBastionState.setThreadMessages(...args),
    clearThreadMessages: (...args) => mockBastionState.clearThreadMessages(...args),
    activeDrawerTab: 'chat',
    setActiveDrawerTab: vi.fn(),
  }),
}));
vi.mock('../../Bastion/BastionRoleAndGroupBar', () => ({
  BastionRoleAndGroupBar: () => <div data-testid="mock-role-bar" />,
}));
vi.mock('../../Bastion/BastionWorkspaceFieldGenerator', () => ({
  BastionWorkspaceFieldGenerator: () => <div data-testid="mock-workspace-gen" />,
}));
vi.mock('../../Bastion/BastionFollowUpAndGems', () => ({
  BastionFollowUpAndGems: () => <div data-testid="mock-followup-gems" />,
}));
vi.mock('../../UI/UniversalCatalogModal', () => ({
  UniversalCatalogModal: () => null,
}));

import BastionDrawer, { buildDefaultBastionGreeting } from '../BastionDrawer.jsx';

describe('BastionDrawer — Helpful & Concise Introductions', () => {
  it('builds a concise, helpful Operator greeting with direct "you" framing and canonical starter gems', () => {
    const [greeting] = buildDefaultBastionGreeting({
      isArchitect: false,
      isOperatorPreview: false,
      sessionGroups: [],
    });

    expect(greeting.sender).toBe('bastion');
    expect(greeting.isGreeting).toBe(true);
    expect(greeting.text.length).toBeLessThan(220);
    expect(greeting.text).not.toContain('**');
    expect(greeting.text).toMatch(/\byour\b/i);
    expect(greeting.gems.some((g) => /HI-FI INK/i.test(g.label))).toBe(true);
    expect(greeting.gems.some((g) => /6 free Background Traits/i.test(g.prompt))).toBe(true);
  });

  it('builds a concise, partnered Architect greeting with "we" framing and group count note', () => {
    const [greeting] = buildDefaultBastionGreeting({
      isArchitect: true,
      sessionGroups: [{ id: 'g1' }, { id: 'g2' }],
    });

    expect(greeting.sender).toBe('bastion');
    expect(greeting.isGreeting).toBe(true);
    expect(greeting.text.length).toBeLessThan(240);
    expect(greeting.text).not.toContain('**');
    expect(greeting.text).toMatch(/\bwe\b/i);
    expect(greeting.text).toContain('2 active groups');
    expect(greeting.gems.some((g) => /HI-FI INK/i.test(g.label))).toBe(true);
  });
});

describe('BastionDrawer — Floating Modal Viewport & Z-Index Layering', () => {
  let rectSpy;

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.style.setProperty('--header-height', '68px');
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    if (rectSpy) rectSpy.mockRestore();
    cleanup();
    localStorage.clear();
  });

  it('anchors floating BASTION modal to top-0 left-0, elevates zIndex above GlobalHUD (100), and clamps negative/top-edge y below --header-height', () => {
    localStorage.setItem('bastion_folio_dock_mode', 'false');
    localStorage.setItem(
      'draggable_panel_bastion-folio-floating-frame',
      JSON.stringify({ x: 120, y: -30 })
    );

    rectSpy = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function () {
      if (this.className && String(this.className).includes('top-0 left-0')) {
        const match = String(this.style.transform || '').match(/translate\(([-\d.]+)px,\s*([-\d.]+)px\)/);
        const tx = match ? Number(match[1]) : 0;
        const ty = match ? Number(match[2]) : 0;
        return {
          x: tx,
          y: ty,
          left: tx,
          top: ty,
          width: 560,
          height: 520,
          right: tx + 560,
          bottom: ty + 520,
          toJSON: () => ({}),
        };
      }
      return { x: 0, y: 0, left: 0, top: 0, width: 0, height: 0, right: 0, bottom: 0, toJSON: () => ({}) };
    });

    const { container } = render(<BastionDrawer isOpen={true} onClose={vi.fn()} />);
    const floatingPanel = container.querySelector('.top-0.left-0');
    expect(floatingPanel).toBeTruthy();
    expect(Number(floatingPanel.style.zIndex)).toBeGreaterThan(100);

    const persisted = JSON.parse(localStorage.getItem('draggable_panel_bastion-folio-floating-frame'));
    expect(persisted.y).toBeGreaterThanOrEqual(76);
    expect(floatingPanel.style.transform).toContain(`${persisted.y}px`);
  });
});

describe('BastionDrawer — Repeated Clear, Greeting Retry Guard & Markdown Rendering', () => {
  beforeEach(() => {
    localStorage.clear();
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
    mockBastionState.getThreadMessages = () => null;
    mockBastionState.setThreadMessages = vi.fn();
    mockBastionState.clearThreadMessages = vi.fn();
  });

  it('keeps Clear usable across repeated send -> clear -> send -> clear cycles, hides Retry on greeting, and renders Markdown', () => {
    let threadStore = [];
    mockBastionState.getThreadMessages = () => threadStore;
    mockBastionState.setThreadMessages = (updater) => {
      threadStore = typeof updater === 'function' ? updater(threadStore) : updater;
    };
    mockBastionState.clearThreadMessages = () => {
      threadStore = [];
    };

    const { rerender } = render(<BastionDrawer isOpen={true} onClose={vi.fn()} />);

    // Untouched default greeting: Clear disabled, Retry hidden
    const clearBtn = screen.getByRole('button', { name: /Clear/i });
    expect(clearBtn).toBeDisabled();
    expect(screen.queryByRole('button', { name: /Retry/i })).not.toBeInTheDocument();

    // Send a /roll command (cycle 1)
    const input = screen.getByPlaceholderText(/Ask a rule/i);
    fireEvent.change(input, { target: { value: '/roll 2d10+4 vs 15' } });
    fireEvent.submit(input.closest('form'));
    rerender(<BastionDrawer isOpen={true} onClose={vi.fn()} />);

    expect(screen.getByRole('button', { name: /Clear/i })).not.toBeDisabled();
    expect(screen.getByRole('button', { name: /Retry/i })).toBeInTheDocument();

    // Clear cycle 1
    fireEvent.click(screen.getByRole('button', { name: /Clear/i }));
    rerender(<BastionDrawer isOpen={true} onClose={vi.fn()} />);
    expect(threadStore.length).toBe(0);
    expect(screen.getByRole('button', { name: /Clear/i })).toBeDisabled();

    // Single stored assistant Markdown message (cycle 2): Clear MUST still be enabled even when length === 1!
    threadStore = [
      {
        sender: 'bastion',
        text: '**Karma Rules**\n\n- Spend **1 Karma** for Advantage\n\n> **Notice:** Proxy online',
      },
    ];
    rerender(<BastionDrawer isOpen={true} onClose={vi.fn()} />);

    expect(screen.getByRole('button', { name: /Clear/i })).not.toBeDisabled();
    const strongEl = screen.getByText('Karma Rules');
    expect(strongEl.tagName.toLowerCase()).toBe('strong');
    expect(screen.getByText(/Spend/i).closest('li')).toBeTruthy();
    expect(screen.getByText(/Proxy online/i).closest('blockquote')).toBeTruthy();

    // Clear cycle 2
    fireEvent.click(screen.getByRole('button', { name: /Clear/i }));
    rerender(<BastionDrawer isOpen={true} onClose={vi.fn()} />);
    expect(threadStore.length).toBe(0);
    expect(screen.getByRole('button', { name: /Clear/i })).toBeDisabled();
  });
});
