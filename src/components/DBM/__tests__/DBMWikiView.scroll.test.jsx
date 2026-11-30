/**
 * @file DBMWikiView.scroll.test.jsx
 * @description Verifies that switching or re-selecting Rules Compendium articles
 * immediately resets the reading pane scroll offset to the top (scrollTop = 0).
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react';
import { DBMWikiView } from '../DBMWikiView.jsx';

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
    id: 'doc-operator-1-00-intro',
    name: '1.00 Core Introduction',
    title: 'Core Introduction',
    parent: '1.00 OPERATOR CORE RULES (SOURCE OF TRUTH)',
    perspective: 'operator',
    isMasterDoc: true,
    description: 'First operator article body.\n\nLots of rules text here.'
  },
  {
    id: 'doc-operator-1-01-creation',
    name: '1.01 Character Creation',
    title: 'Character Creation',
    parent: '1.00 OPERATOR CORE RULES (SOURCE OF TRUTH)',
    perspective: 'operator',
    isMasterDoc: true,
    description: 'Second operator article body.\n\nStep-by-step creation guide.'
  }
];

describe('DBMWikiView — Article Scroll Reset', () => {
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

  const renderWiki = () => {
    const utils = render(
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
    const mainPane = utils.container.querySelector('main');
    expect(mainPane).toBeTruthy();
    const scrollToSpy = vi.fn();
    mainPane.scrollTo = scrollToSpy;
    return { ...utils, mainPane, scrollToSpy };
  };

  it('resets scrollTop to 0 when switching articles via sidebar click', () => {
    const { container, mainPane, scrollToSpy } = renderWiki();
    const asides = container.querySelectorAll('aside');
    const drawer = asides[asides.length - 1];
    expect(drawer).toBeTruthy();

    // Simulate user scrolling down in the first article
    mainPane.scrollTop = 640;
    scrollToSpy.mockClear();

    const secondBtn = within(drawer).getByText('1.01 Character Creation');
    fireEvent.click(secondBtn);

    expect(mainPane.scrollTop).toBe(0);
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' });
    expect(within(mainPane).getByRole('heading', { level: 1 }).textContent).toContain('1.01 Character Creation');
  });

  it('resets scrollTop to 0 when navigating via Next and Prev footer buttons', () => {
    const { mainPane, scrollToSpy } = renderWiki();

    mainPane.scrollTop = 480;
    scrollToSpy.mockClear();

    const nextBtn = screen.getByRole('button', { name: /Next:/i });
    fireEvent.click(nextBtn);

    expect(mainPane.scrollTop).toBe(0);
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' });
    expect(within(mainPane).getByRole('heading', { level: 1 }).textContent).toContain('1.01 Character Creation');

    // Scroll down on second article, then click Prev
    mainPane.scrollTop = 480;
    scrollToSpy.mockClear();

    const prevBtn = screen.getByRole('button', { name: /Prev:/i });
    fireEvent.click(prevBtn);

    expect(mainPane.scrollTop).toBe(0);
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' });
    expect(within(mainPane).getByRole('heading', { level: 1 }).textContent).toContain('1.00 Core Introduction');
  });

  it('resets scrollTop to 0 when re-clicking the currently active article in the sidebar', () => {
    const { container, mainPane, scrollToSpy } = renderWiki();
    const asides = container.querySelectorAll('aside');
    const drawer = asides[asides.length - 1];
    expect(drawer).toBeTruthy();

    mainPane.scrollTop = 320;
    scrollToSpy.mockClear();

    const activeBtn = within(drawer).getByText('1.00 Core Introduction');
    fireEvent.click(activeBtn);

    expect(mainPane.scrollTop).toBe(0);
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' });
  });
});
