/**
 * @file DBMWikiView.links.test.jsx
 * @description Verifies in-app resolution of Google Docs SSOT cross-references,
 * legacy Drive title aliases, and preservation of external/governance links.
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react';
import { DBMWikiView, resolveCompendiumHref } from '../DBMWikiView.jsx';

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => ({})
}));

vi.mock('../../../context/ConfirmContext', () => ({
  useConfirm: () => vi.fn(async () => true)
}));

vi.mock('../../../context/ToastContext', () => ({
  showToast: vi.fn()
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn()
  }
}));

const MOCK_ARTICLES = [
  {
    id: 'doc-operator-1-00-introduction',
    name: '1.00 INTRODUCTION',
    fileName: '1.00 INTRODUCTION.md',
    parent: '1.00 OPERATOR CORE RULES (SOURCE OF TRUTH)',
    perspective: 'operator',
    isMasterDoc: true,
    driveDocId: '1xlMcxhyrf1KL8R5ruEvQA2V6roc72k73GakMYqYluuM',
    description: [
      '# Introduction',
      'See [Core Formulas](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) for formulas.',
      'See [Codex 1.07 SKILLS](https://docs.google.com/document/d/1mjixv5rlRqd68R0LWOG806G_b3kWx-ofhkxDNhk-ZCE/edit) for skills.',
      'See [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) for ledger.',
      'See [External Reference](https://example.com/guide) for web.'
    ].join('\n\n')
  },
  {
    id: 'doc-operator-1-07-skills',
    name: '1.07 SKILLS',
    fileName: '1.07 SKILLS.md',
    parent: '1.00 OPERATOR CORE RULES (SOURCE OF TRUTH)',
    perspective: 'operator',
    isMasterDoc: true,
    driveDocId: '1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw',
    description: '# Skills\n\n88 canonical skills.'
  },
  {
    id: 'doc-architect-00-02-bastion-core-formulas-errata-engine',
    name: 'BASTION CORE FORMULAS & ERRATA ENGINE',
    fileName: '00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md',
    parent: '5.00 ARCHITECT & MODULAR MATRICES (SOURCE OF TRUTH)',
    perspective: 'architect',
    category: 'architect_matrix',
    isMasterDoc: true,
    driveDocId: '1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM',
    description: '# Core Formulas\n\nAuthoritative 2d10 formulas.'
  }
];

describe('DBMWikiView — Internal Google Docs Cross-Link Resolution', () => {
  beforeEach(() => {
    try {
      localStorage.clear();
      localStorage.setItem('compendium_active_tab', 'operator');
      localStorage.setItem('compendium_rail_drawer_open', 'true');
    } catch {}
    vi.stubGlobal('requestAnimationFrame', (cb) => {
      cb(0);
      return 1;
    });
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('resolves driveDocId and safe legacy Drive titles in-app while preserving non-Compendium external URLs', () => {
    const byDriveId = resolveCompendiumHref({
      href: 'https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit#heading=h.123',
      linkText: 'Core Formulas',
      articles: MOCK_ARTICLES
    });
    expect(byDriveId?.id).toBe('doc-architect-00-02-bastion-core-formulas-errata-engine');

    const byLegacyAlias = resolveCompendiumHref({
      href: 'https://docs.google.com/document/d/1mjixv5rlRqd68R0LWOG806G_b3kWx-ofhkxDNhk-ZCE/edit',
      linkText: 'Codex 1.07 SKILLS',
      articles: MOCK_ARTICLES
    });
    expect(byLegacyAlias?.id).toBe('doc-operator-1-07-skills');

    const errataExternal = resolveCompendiumHref({
      href: 'https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit',
      linkText: '00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER',
      articles: MOCK_ARTICLES
    });
    expect(errataExternal).toBeNull();

    const regularWeb = resolveCompendiumHref({
      href: 'https://example.com/guide',
      linkText: 'External Reference',
      articles: MOCK_ARTICLES
    });
    expect(regularWeb).toBeNull();
  });

  it('renders resolved Google Docs links as in-app navigation buttons and navigates on click', () => {
    const { container } = render(
      <DBMWikiView
        currentConfig={{ label: 'Rules Compendium' }}
        handleCreateNew={vi.fn()}
        currentItems={MOCK_ARTICLES}
        handleOpenItem={vi.fn()}
        isAdmin={false}
        handleDeleteEntry={vi.fn()}
        handleDuplicateEntry={vi.fn()}
      />
    );

    const mainPane = container.querySelector('main');
    expect(mainPane).toBeTruthy();

    // Unmapped Drive governance ledger & regular web URL stay <a target="_blank">
    const errataLink = within(mainPane).getByRole('link', { name: '00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER' });
    expect(errataLink.getAttribute('target')).toBe('_blank');
    const webLink = within(mainPane).getByRole('link', { name: 'External Reference' });
    expect(webLink.getAttribute('target')).toBe('_blank');

    // Legacy alias renders as in-app button and navigates to 1.07 SKILLS
    const skillsBtn = within(mainPane).getByRole('button', { name: /Codex 1\.07 SKILLS/i });
    fireEvent.click(skillsBtn);
    expect(within(mainPane).getAllByRole('heading', { level: 1 })[0].textContent).toContain('1.07 SKILLS');

    // Navigate back to 1.00 Introduction via sidebar, then test cross-tab driveDocId navigation to Architect doc
    const asides = container.querySelectorAll('aside');
    const drawer = asides[asides.length - 1];
    fireEvent.click(within(drawer).getByText('1.00 INTRODUCTION'));

    const formulasBtn = within(mainPane).getByRole('button', { name: /Core Formulas/i });
    fireEvent.click(formulasBtn);
    expect(within(mainPane).getAllByRole('heading', { level: 1 })[0].textContent).toContain('BASTION CORE FORMULAS & ERRATA ENGINE');
  });
});
