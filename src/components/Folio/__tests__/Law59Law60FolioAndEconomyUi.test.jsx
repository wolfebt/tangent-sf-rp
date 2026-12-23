/**
 * @file Law59Law60FolioAndEconomyUi.test.jsx
 * @description Vitest regression suite covering recent LAW-44, LAW-59, and LAW-60 UI & sheet revisions:
 *   1. PassivePerceptionRadarModal: LAW-44 Meta Sense = 10 + WIS + Attune (strictly excluding INT).
 *   2. CostEconomyWidget: Canonical Ꞓ Credits symbol (never legacy Cr) and CP/BP dual sync.
 *   3. PrintFolio: LAW-44 Meta Perception printed as WIS + Attune (excluding INT).
 *   4. CompanionsTab: LAW-59 Companion Capacity scaling = 40 CP * Stage.
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  folioState: {
    personaRoster: [],
    characterData: {},
    companions: [],
    computedModifiers: { skillMods: {}, combatMods: {} },
    derivedStats: { health: 34, vitality: 32, toughness: 2 },
    getAttrTotal: vi.fn((id) => 0),
    getSkillBreakdown: null,
    handleAddCompanion: vi.fn(),
    handleUpdateCompanion: vi.fn(),
    handleDeleteCompanion: vi.fn(),
    handleToggleDeployCompanion: vi.fn(),
    handleAddItem: vi.fn()
  }
}));

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => hoisted.folioState
}));

vi.mock('../../../context/folio/FolioIdentityContext', () => ({
  useFolioIdentity: () => hoisted.folioState
}));

vi.mock('../../../context/folio/FolioStatsContext', () => ({
  useFolioStats: () => hoisted.folioState
}));

vi.mock('../../../context/folio/FolioInventoryContext', () => ({
  useFolioInventory: () => hoisted.folioState
}));

vi.mock('../../../context/ConfirmContext', () => ({
  useConfirm: () => vi.fn(async () => true)
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn(),
    getMuted: () => true
  }
}));

import PassivePerceptionRadarModal from '../../RulesAssistant/PassivePerceptionRadarModal.jsx';
import { CostEconomyWidget } from '../../DBM/widgets/CostEconomyWidget.jsx';
import PrintFolio from '../print/PrintFolio.jsx';
import { CompanionsTab } from '../tabs/CompanionsTab.jsx';

describe('LAW-44 / LAW-59 / LAW-60 Folio, Radar & Economy UI Revisions', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    hoisted.folioState.personaRoster = [];
    hoisted.folioState.characterData = {};
    hoisted.folioState.companions = [];
    hoisted.folioState.getSkillBreakdown = null;
  });

  afterEach(() => {
    cleanup();
  });

  it('1. PassivePerceptionRadarModal enforces LAW-44 Meta Sense (10 + WIS + Attune, excluding INT) and hazard evaluation', () => {
    hoisted.folioState.personaRoster = [
      {
        id: 'op-1',
        'char-name': 'Kaelen Voss',
        species: 'Human',
        'attr-wisdom-total': 3,
        'attr-intellect-total': 5,
        'skill-mental-alertness-rank': 4,
        'skill-meta-attune-rank': 2,
        'skill-mental-technology-rank': 3,
        'skill-social-insight-rank': 1
      }
    ];

    const onBroadcastToChat = vi.fn();
    render(
      <PassivePerceptionRadarModal
        isOpen={true}
        onClose={vi.fn()}
        onBroadcastToChat={onBroadcastToChat}
      />
    );

    // Physical Alertness = 10 + WIS(3) + INT(5) + Alert(4) = 22
    const alertnessLabel = screen.getByText('Alertness');
    expect(alertnessLabel.nextElementSibling).toHaveTextContent('22');

    // Meta Sense (LAW-44) = 10 + WIS(3) + Attune(2) = 15 (INT +5 excluded!)
    const metaLabel = screen.getByText('Meta Sense');
    expect(metaLabel.nextElementSibling).toHaveTextContent('15');
    expect(metaLabel.nextElementSibling).not.toHaveTextContent('20');

    // Tech Scan = 10 + WIS(3) + INT(5) + Tech(3) = 21
    const techLabel = screen.getByText('Tech Scan');
    expect(techLabel.nextElementSibling).toHaveTextContent('21');

    // Social Insight = 10 + WIS(3) + INT(5) + Insight(1) = 19
    const insightLabel = screen.getByText('Insight');
    expect(insightLabel.nextElementSibling).toHaveTextContent('19');

    // Default testDC is 15 -> Detected (+7 margin for trap/physical Alertness 22)
    expect(screen.getByText('Detected (+7)')).toBeInTheDocument();

    // Switch hazard selector to tech_signal -> Tech Scan (21) - 15 = +6 margin
    const hazardSelect = screen.getByRole('combobox');
    fireEvent.change(hazardSelect, { target: { value: 'tech_signal' } });
    expect(screen.getByText('Detected (+6)')).toBeInTheDocument();

    // Broadcast detection whispers secret detail
    fireEvent.click(screen.getByTitle('Whisper secret detail to CommLink chat'));
    expect(onBroadcastToChat).toHaveBeenCalledTimes(1);
    expect(onBroadcastToChat.mock.calls[0][0]).toContain('Kaelen Voss');
    expect(onBroadcastToChat.mock.calls[0][0]).toContain('Score 21');
  });

  it('2. CostEconomyWidget displays canonical Credits symbol (Ꞓ) instead of Cr and syncs CP/BP', () => {
    const { rerender } = render(
      <CostEconomyWidget
        isEditMode={false}
        costs={{ credits: 1500, cp: 4, ap: 2, sockets: 1, nodes: 10 }}
      />
    );

    expect(screen.getByText('1,500 Ꞓ')).toBeInTheDocument();
    expect(screen.queryByText(/1,500 Cr/i)).not.toBeInTheDocument();
    expect(screen.getByText('4 CP')).toBeInTheDocument();

    rerender(<CostEconomyWidget isEditMode={false} costs={{}} />);
    expect(screen.getByText(/No resource expenditures or costs defined/i)).toBeInTheDocument();

    const onChange = vi.fn();
    rerender(
      <CostEconomyWidget
        isEditMode={true}
        costs={{ credits: 250, cp: 3, bp: 3 }}
        onChange={onChange}
      />
    );
    expect(screen.getByText('Credits (Ꞓ)')).toBeInTheDocument();

    const numberInputs = screen.getAllByRole('spinbutton');
    // Second numeric input is Character Points (CP)
    fireEvent.change(numberInputs[1], { target: { value: '6' } });
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ cp: 6, bp: 6 }));
  });

  it('3. PrintFolio computes LAW-44 Meta Perception as WIS + Attune (excluding INT)', () => {
    hoisted.folioState.getAttrTotal = vi.fn((id) => {
      if (id === 'attr-intellect') return 5;
      if (id === 'attr-wisdom') return 2;
      return 0;
    });

    const charData = {
      'char-name': 'Lyra Trace',
      'attr-intellect': 5,
      'attr-wisdom': 2,
      'skill-mental-alertness-rank': 3,
      'skill-meta-attune-rank': 4,
      'skill-social-insight-rank': 1,
      'skill-mental-technology-rank': 2
    };

    render(<PrintFolio characterData={charData} isScreenPreview={true} />);

    // Base Perception = INT(5) + WIS(2) = 7
    expect(screen.getByText('Base (INT+WIS): 7')).toBeInTheDocument();
    // Alertness = Base(7) + 3 = 10
    expect(screen.getByText('Alert: 10')).toBeInTheDocument();
    // Meta (LAW-44) = WIS(2) + Attune(4) = 6 (INT +5 excluded!)
    expect(screen.getByText('Meta: 6')).toBeInTheDocument();
    expect(screen.queryByText('Meta: 11')).not.toBeInTheDocument();
    // Social = Base(7) + 1 = 8; Tech = Base(7) + 2 = 9
    expect(screen.getByText('Social: 8')).toBeInTheDocument();
    expect(screen.getByText('Tech: 9')).toBeInTheDocument();
  });

  it('4. CompanionsTab enforces LAW-59 Companion Capacity = 40 CP x Stage across Rank changes', () => {
    hoisted.folioState.characterData = {
      features: [{ name: 'Companion', rank: 2 }]
    };

    render(<CompanionsTab />);
    expect(screen.getByText(/Companion Feature Active:/i)).toBeInTheDocument();

    // Open Modular Companion Assembly modal
    fireEvent.click(screen.getByRole('button', { name: /ASSEMBLE COMPANION/i }));
    expect(screen.getByText('MODULAR COMPANION ASSEMBLY')).toBeInTheDocument();
    expect(screen.getByText(/\/\s*40 CP$/i)).toBeInTheDocument();

    // Escalate Stage / Rank from 1 -> 2 -> LAW-59 capacity becomes 40 * 2 = 80 CP
    const comboboxes = screen.getAllByRole('combobox');
    fireEvent.change(comboboxes[0], { target: { value: '2' } });
    expect(screen.getByText(/\/\s*80 CP$/i)).toBeInTheDocument();
  });
});
