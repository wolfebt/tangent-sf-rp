/**
 * @file assetGraphMultiselect.test.jsx
 * @description Regression tests for WeaverGraphTab Full-Viewport Graph Studio:
 *   1. Default Active Scene scope auto-populates active scenario + 1-hop neighbor with slide-over picker & Inspector closed
 *   2. Scope pills (All Connected / Custom) + slide-over Element Picker search/category/toggle/Clear
 *   3. Clicking a card opens Asset Dossier Inspector and Add Direct Links pulls neighbors onto canvas
 *   4. 1-step direct drag-to-connect from card + port persists link immediately and opens floating Edge Quick-Bar
 *   5. Suggest Links runs discoverSmartLoreSuggestions lazily only when clicked
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  setUniverseStateMock: vi.fn(),
  suggestSpy: vi.fn(),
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

vi.mock('../Weaver/tabs/assetGraphUtils', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    discoverSmartLoreSuggestions: (...args) => {
      hoisted.suggestSpy(...args);
      return actual.discoverSmartLoreSuggestions(...args);
    }
  };
});

import WeaverGraphTab from '../Weaver/tabs/WeaverGraphTab.jsx';

describe('WeaverGraphTab — Full-Viewport Graph Studio', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    hoisted.campaignState.universeState.assetLinks = [
      { id: 'link_1', source: 'per_kira', target: 'fac_syndic', type: 'member_of', note: 'Double agent' }
    ];
    hoisted.campaignState.setUniverseState = hoisted.setUniverseStateMock;
    global.requestAnimationFrame = (cb) => {
      cb();
      return 1;
    };
  });

  afterEach(() => {
    cleanup();
  });

  it('1. Auto-populates Active Scene + 1-hop neighbors with slide-over Element Picker & Inspector closed by default', () => {
    const { container } = render(
      <WeaverGraphTab activeNode={hoisted.campaignState.universeState.scenarios[0]} />
    );

    const cards = Array.from(container.querySelectorAll('.asset-graph-card'));
    expect(cards.length).toBe(2);
    expect(cards.some((c) => c.textContent.includes('Docking Bay 9'))).toBe(true);
    expect(cards.some((c) => c.textContent.includes('Kira Vale'))).toBe(true);
    expect(cards.some((c) => c.textContent.includes('Helios Hub'))).toBe(false);

    // Slide-over Element Picker and Inspector start closed for full-viewport canvas
    expect(screen.queryByRole('complementary', { name: /Asset Graph Element Selector/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/Connection Inspector|Asset Dossier/i)).not.toBeInTheDocument();

    // Native HTML midpoint pill renders outside <foreignObject>
    const pill = container.querySelector('.asset-edge-pill');
    expect(pill).toBeInTheDocument();
    expect(container.querySelector('foreignObject')).not.toBeInTheDocument();
  });

  it('2. Supports All Connected vs Custom scope pills and slide-over Element Picker search, filtering & Clear', () => {
    const { container } = render(
      <WeaverGraphTab activeNode={hoisted.campaignState.universeState.scenarios[0]} />
    );

    // All Connected brings in Iron Syndicate (1-hop from Kira Vale), excluding unconnected Helios Hub
    fireEvent.click(screen.getByRole('button', { name: /^All Connected$/i }));
    let cards = Array.from(container.querySelectorAll('.asset-graph-card'));
    expect(cards.length).toBe(3);
    expect(cards.some((c) => c.textContent.includes('Iron Syndicate'))).toBe(true);

    // Open slide-over Element Picker and switch to Custom mode
    fireEvent.click(screen.getByRole('button', { name: /^Custom/i }));
    fireEvent.click(screen.getByRole('button', { name: /Elements/i }));

    const picker = screen.getByRole('complementary', { name: /Asset Graph Element Selector/i });
    fireEvent.click(within(picker).getByRole('button', { name: /^Clear$/i }));
    expect(container.querySelectorAll('.asset-graph-card').length).toBe(0);

    // Check Kira Vale & filter picker by Faction + Search
    fireEvent.click(within(picker).getByLabelText(/Kira Vale/i));
    expect(container.querySelectorAll('.asset-graph-card').length).toBe(1);

    fireEvent.click(within(picker).getByRole('button', { name: /^Faction$/i }));
    fireEvent.change(within(picker).getByLabelText(/Search elements to show/i), {
      target: { value: 'Iron' }
    });
    expect(within(picker).getByLabelText(/Iron Syndicate/i)).toBeInTheDocument();
    expect(within(picker).queryByText(/Helios Hub/i)).not.toBeInTheDocument();
  });

  it('3. Selecting a canvas card opens Asset Dossier and Add Direct Links pulls its connected neighbors onto the canvas', () => {
    const { container } = render(
      <WeaverGraphTab activeNode={hoisted.campaignState.universeState.scenarios[0]} />
    );

    // Initially Kira Vale + Docking Bay 9 are shown (1-hop from active scene)
    const cards = Array.from(container.querySelectorAll('.asset-graph-card'));
    const kiraCard = cards.find((c) => Boolean(c.querySelector('[title="Kira Vale"]')));
    expect(kiraCard).toBeInTheDocument();

    fireEvent.mouseDown(kiraCard, { button: 0, clientX: 100, clientY: 100 });
    fireEvent.mouseUp(kiraCard, { button: 0, clientX: 100, clientY: 100 });

    expect(screen.getByText(/Asset Dossier/i)).toBeInTheDocument();
    const addNeighborsBtn = screen.getByRole('button', { name: /Add Direct Links \(\+1\)/i });
    fireEvent.click(addNeighborsBtn);

    const expandedCards = Array.from(container.querySelectorAll('.asset-graph-card'));
    expect(expandedCards.length).toBe(3);
    expect(expandedCards.some((c) => c.textContent.includes('Iron Syndicate'))).toBe(true);
  });

  it('4. Dragging from a card + port onto another card connects in 1 step and opens the floating Edge Quick-Bar', () => {
    const { container } = render(
      <WeaverGraphTab activeNode={hoisted.campaignState.universeState.scenarios[0]} />
    );

    // Add Helios Hub so we can wire Docking Bay 9 -> Helios Hub directly on canvas
    fireEvent.click(screen.getByRole('button', { name: /Elements/i }));
    const picker = screen.getByRole('complementary', { name: /Asset Graph Element Selector/i });
    fireEvent.click(within(picker).getByLabelText(/Helios Hub/i));

    const cards = Array.from(container.querySelectorAll('.asset-graph-card'));
    const dockCard = cards.find((c) => Boolean(c.querySelector('[title="Docking Bay 9"]')));
    const hubCard = cards.find((c) => Boolean(c.querySelector('[title="Helios Hub"]')));
    expect(dockCard).toBeTruthy();
    expect(hubCard).toBeTruthy();

    const portBtn = within(dockCard).getByTitle(/Drag to another card/i);
    fireEvent.mouseDown(portBtn, { button: 0, clientX: 120, clientY: 100 });
    fireEvent.mouseUp(hubCard, { button: 0, clientX: 300, clientY: 100 });

    // Persisted immediately without opening blocking Establish Interconnection Link modal
    expect(hoisted.setUniverseStateMock).toHaveBeenCalledTimes(1);
    const updater = hoisted.setUniverseStateMock.mock.calls[0][0];
    const nextUniverse = updater(hoisted.campaignState.universeState);
    expect(nextUniverse.assetLinks.length).toBe(2);
    expect(nextUniverse.assetLinks[1]).toMatchObject({
      source: 'sc_dock',
      target: 'loc_hub',
      type: 'located_in'
    });
    expect(screen.queryByText(/Establish Interconnection Link/i)).not.toBeInTheDocument();

    // Update mocked state & confirm inline quick-bar is available when selecting an edge pill
    const pill = container.querySelector('.asset-edge-pill');
    fireEvent.click(pill);
    expect(screen.getByRole('region', { name: /Edge Quick-Bar/i })).toBeInTheDocument();
  });

  it('5. Computes Smart Lore Suggestions lazily only when Suggest Links is clicked', () => {
    render(
      <WeaverGraphTab activeNode={hoisted.campaignState.universeState.scenarios[0]} />
    );

    // Zero eager lore regex scans on mount
    expect(hoisted.suggestSpy).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: /Suggest Links/i }));
    expect(hoisted.suggestSpy).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/Discovered Lore References/i)).toBeInTheDocument();
  });

  it('6. Keeps canvas clean (0 unrelated cards) in Active Scene mode when active scenario has no links', () => {
    const originalScenarios = hoisted.campaignState.universeState.scenarios;
    hoisted.campaignState.universeState.scenarios = [
      {
        id: 'sc_isolated',
        title: 'Airlock Zero',
        type: 'Scene',
        content: '<p>Quiet docking bay with no element links yet.</p>'
      }
    ];

    try {
      const { container } = render(
        <WeaverGraphTab activeNode={hoisted.campaignState.universeState.scenarios[0]} />
      );

      // Even though per_kira <-> fac_syndic is connected in assetLinks, Active Scene must NOT dump unrelated cards
      expect(container.querySelectorAll('.asset-graph-card').length).toBe(0);
      expect(screen.getByRole('heading', { name: /No Elements Linked to Active Scene/i })).toBeInTheDocument();
      expect(screen.queryByRole('complementary', { name: /Asset Graph Element Selector/i })).not.toBeInTheDocument();
    } finally {
      hoisted.campaignState.universeState.scenarios = originalScenarios;
    }
  });

  it('7. Caps All Connected at 36 nodes by default and expands to all nodes via Show All override', () => {
    const originalCatalog = hoisted.campaignState.elementsCatalog;
    const originalLinks = hoisted.campaignState.universeState.assetLinks;

    const manyElements = Array.from({ length: 45 }, (_, i) => ({
      id: `el_many_${i}`,
      title: `Node Asset ${i}`,
      type: 'Persona',
      fields: { description: `Asset ${i}` }
    }));
    const manyLinks = manyElements.slice(1).map((el, i) => ({
      id: `lnk_${i}`,
      source: 'el_many_0',
      target: el.id,
      type: 'allied'
    }));

    hoisted.campaignState.elementsCatalog = manyElements;
    hoisted.campaignState.universeState.assetLinks = manyLinks;

    try {
      const { container } = render(
        <WeaverGraphTab activeNode={hoisted.campaignState.universeState.scenarios[0]} />
      );

      fireEvent.click(screen.getByRole('button', { name: /^All Connected$/i }));
      expect(container.querySelectorAll('.asset-graph-card').length).toBe(36);

      const showAllBtn = screen.getByRole('button', { name: /Show All \(45\)/i });
      expect(showAllBtn).toBeInTheDocument();
      fireEvent.click(showAllBtn);

      expect(container.querySelectorAll('.asset-graph-card').length).toBe(45);
    } finally {
      hoisted.campaignState.elementsCatalog = originalCatalog;
      hoisted.campaignState.universeState.assetLinks = originalLinks;
    }
  });
});
