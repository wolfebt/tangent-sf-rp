/**
 * @file assetGraphMultiselect.test.jsx
 * @description Regression tests for WeaverGraphTab multiselect element filtering:
 *   1. Initial render shows 0 cards on canvas (never dumps all connected catalog items) and renders the multiselect list
 *   2. Checking 2 connected assets shows strictly those 2 cards and their connecting edge, hiding unchecked connected assets
 *   3. Search & category filters narrow the multiselect list without dropping selected cards, and Clear removes all cards
 *   4. Clicking a card and clicking Add Direct Links pulls its connected neighbor(s) into the selection and onto the canvas
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  setUniverseStateMock: vi.fn(),
  campaignState: {
    universeState: {
      id: 'story_graph_ms',
      projectName: 'Sector Helios',
      scenarios: [
        {
          id: 'sc_dock',
          title: 'Docking Bay 9',
          type: 'Scene',
          content: '<p>Rendezvous with [[Kira Vale]] at dawn.</p>'
        }
      ],
      maps: [],
      assetLinks: [
        { id: 'link_1', source: 'per_kira', target: 'fac_syndic', type: 'member_of', note: 'Double agent' }
      ],
      assetGraphPositions: {}
    },
    elementsCatalog: [
      { id: 'per_kira', title: 'Kira Vale', type: 'Persona', fields: { description: 'Recon specialist' } },
      { id: 'fac_syndic', title: 'Iron Syndicate', type: 'Faction', fields: { description: 'Orbital cartel' } },
      { id: 'loc_hub', title: 'Helios Hub', type: 'Location', fields: { description: 'Freeport dock' } }
    ],
    mapsCatalog: [],
    setUniverseState: vi.fn(),
    setActiveScenarioId: vi.fn(),
    setActiveMapId: vi.fn(),
    isStoryReadOnly: false
  }
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn(),
    playCriticalChime: vi.fn()
  }
}));

vi.mock('../../../context/CampaignContext', () => ({
  useStory: () => hoisted.campaignState,
  useCampaign: () => hoisted.campaignState
}));

vi.mock('../store/adeStore', () => ({
  useAdeStore: Object.assign(() => ({}), {
    getState: () => ({ setEditingElement: vi.fn() })
  })
}));

vi.mock('../StoryModule/workspaces/VisualStoryGraph', () => ({
  default: () => <div data-testid="visual-story-graph">VisualStoryGraph</div>
}));

import WeaverGraphTab from '../Weaver/tabs/WeaverGraphTab.jsx';

describe('WeaverGraphTab — Multiselect Element Graph', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    hoisted.campaignState.setUniverseState = hoisted.setUniverseStateMock;
    global.requestAnimationFrame = (cb) => {
      cb();
      return 1;
    };
  });

  afterEach(() => {
    cleanup();
  });

  it('1. Renders 0 cards initially and shows the multiselect element selector instead of dumping all elements', () => {
    const { container } = render(
      <WeaverGraphTab activeNode={hoisted.campaignState.universeState.scenarios[0]} />
    );

    expect(screen.getByRole('heading', { name: /Select Elements to Graph/i })).toBeInTheDocument();
    expect(container.querySelectorAll('.asset-graph-card').length).toBe(0);

    const picker = screen.getByRole('complementary', { name: /Asset Graph Element Selector/i });
    expect(within(picker).getByLabelText(/Docking Bay 9/i)).not.toBeChecked();
    expect(within(picker).getByLabelText(/Kira Vale/i)).not.toBeChecked();
    expect(within(picker).getByLabelText(/Iron Syndicate/i)).not.toBeChecked();
    expect(within(picker).getByLabelText(/Helios Hub/i)).not.toBeChecked();
  });

  it('2. Displays strictly the checked elements and edges between them while keeping unchecked neighbors hidden', () => {
    const { container } = render(
      <WeaverGraphTab activeNode={hoisted.campaignState.universeState.scenarios[0]} />
    );

    const picker = screen.getByRole('complementary', { name: /Asset Graph Element Selector/i });
    fireEvent.click(within(picker).getByLabelText(/Docking Bay 9/i));
    fireEvent.click(within(picker).getByLabelText(/Kira Vale/i));

    const cards = Array.from(container.querySelectorAll('.asset-graph-card'));
    expect(cards.length).toBe(2);
    expect(cards.some((c) => c.textContent.includes('Docking Bay 9'))).toBe(true);
    expect(cards.some((c) => c.textContent.includes('Kira Vale'))).toBe(true);
    expect(cards.some((c) => c.textContent.includes('Iron Syndicate'))).toBe(false);
    expect(screen.getByText(/1 Connection/i)).toBeInTheDocument();
  });

  it('3. Filters multiselect list by search/category without dropping selected cards, and Clear removes all cards', () => {
    const { container } = render(
      <WeaverGraphTab activeNode={hoisted.campaignState.universeState.scenarios[0]} />
    );

    const picker = screen.getByRole('complementary', { name: /Asset Graph Element Selector/i });
    fireEvent.click(within(picker).getByLabelText(/Kira Vale/i));
    expect(container.querySelectorAll('.asset-graph-card').length).toBe(1);

    // Filter picker to Faction and search "Iron"
    fireEvent.click(within(picker).getByRole('button', { name: /^Faction$/i }));
    fireEvent.change(within(picker).getByLabelText(/Search elements to show/i), {
      target: { value: 'Iron' }
    });
    expect(within(picker).getByLabelText(/Iron Syndicate/i)).toBeInTheDocument();
    expect(within(picker).queryByText(/Helios Hub/i)).not.toBeInTheDocument();

    // Selected card remains on canvas while picker is filtered
    expect(container.querySelectorAll('.asset-graph-card').length).toBe(1);

    // Clear removes all cards from canvas
    fireEvent.click(within(picker).getByRole('button', { name: /^Clear$/i }));
    expect(container.querySelectorAll('.asset-graph-card').length).toBe(0);
    expect(screen.getByRole('heading', { name: /Select Elements to Graph/i })).toBeInTheDocument();
  });

  it('4. Selecting a canvas card and clicking Add Direct Links adds its connected neighbors onto the canvas', () => {
    const { container } = render(
      <WeaverGraphTab activeNode={hoisted.campaignState.universeState.scenarios[0]} />
    );

    const picker = screen.getByRole('complementary', { name: /Asset Graph Element Selector/i });
    fireEvent.click(within(picker).getByLabelText(/Kira Vale/i));

    const kiraCard = container.querySelector('.asset-graph-card');
    expect(kiraCard).toBeInTheDocument();
    fireEvent.mouseDown(kiraCard, { button: 0, clientX: 100, clientY: 100 });
    fireEvent.mouseUp(kiraCard, { button: 0, clientX: 100, clientY: 100 });

    const addNeighborsBtn = screen.getByRole('button', { name: /Add Direct Links \(\+2\)/i });
    fireEvent.click(addNeighborsBtn);

    const cards = Array.from(container.querySelectorAll('.asset-graph-card'));
    expect(cards.length).toBe(3);
    expect(cards.some((c) => c.textContent.includes('Docking Bay 9'))).toBe(true);
    expect(cards.some((c) => c.textContent.includes('Iron Syndicate'))).toBe(true);
  });
});
