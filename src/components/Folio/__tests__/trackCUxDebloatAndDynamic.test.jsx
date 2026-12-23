import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import EconomyModal from '../modals/EconomyModal';
import DiscreetFateOverrideModal from '../modals/DiscreetFateOverrideModal';
import CombatTab from '../tabs/CombatTab';

const mockUpdateField = vi.fn();
const mockOpenDiceRoller = vi.fn();

const hoistedMockFolio = {
  characterData: {
    'char-name': 'Kestrel',
    'char-species': 'Human',
    'attr-strength': 2,
    'attr-agility': 3,
    'attr-stamina': 2,
    'attr-reflex': 8,
    attacks: [{ name: 'Pulse Pistol', score: '+5', damage: '2d6', type: 'Energy' }],
    armor: [{ name: 'Aramid Jacket', resistance: '4', type: 'Wearable' }],
    weapons: [],
    armoring: [],
    features: [],
    traits: [],
    invocations: [],
    karma: 3,
    'plot-points': 1
  },
  updateField: (...args) => mockUpdateField(...args),
  getAttrTotal: (id) => {
    if (id === 'attr-reflex') return 8;
    if (id === 'attr-agility') return 3;
    if (id === 'attr-strength') return 2;
    if (id === 'attr-stamina') return 2;
    return 0;
  },
  derivedStats: { toughness: 2, stamina: 2, maxKarma: 4, isSynthetic: false, mitigationProfile: {} },
  computedModifiers: { combatMods: {}, activeSkillModifiers: [] },
  isLocked: false,
  isPlayerOverride: false,
  awardExperience: vi.fn(),
  payExperienceDebt: vi.fn(),
  allocatePoolSkillRank: vi.fn(),
  togglePoolTrait: vi.fn(),
  removePoolTrait: vi.fn(),
  togglePoolFeature: vi.fn(),
  removePoolFeature: vi.fn(),
  updateCharacterKarma: vi.fn(),
  awardCharacterKarma: vi.fn(),
  resetCharacterKarma: vi.fn(),
  spendKarma: vi.fn(),
  gainKarma: vi.fn(),
  resetKarmaToMax: vi.fn(),
  spendPlotPoint: vi.fn(),
  gainPlotPoint: vi.fn()
};

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => hoistedMockFolio
}));

vi.mock('../../../context/folio/FolioIdentityContext', () => ({
  useFolioIdentity: () => hoistedMockFolio
}));

vi.mock('../../../context/folio/FolioStatsContext', () => ({
  useFolioStats: () => hoistedMockFolio
}));

vi.mock('../../../context/DiceContext', () => ({
  useDice: () => ({ openDiceRoller: mockOpenDiceRoller })
}));

vi.mock('../../../context/ToastContext', () => ({
  showToast: vi.fn(),
  useToast: () => ({ toast: vi.fn() })
}));

vi.mock('../../../context/ConfirmContext', () => ({
  useConfirm: () => vi.fn(async () => true)
}));

vi.mock('../modals/PerceptionEssenceMovementModal', () => ({
  default: ({ isOpen, initialTab }) =>
    isOpen ? <div data-testid="unified-codex-modal">Codex Tab: {initialTab}</div> : null
}));

beforeEach(() => {
  mockUpdateField.mockClear();
  mockOpenDiceRoller.mockClear();
});

describe('Track C — UX Debloat & Intelligent Dynamic Platform', () => {
  it('EconomyModal renders read-only Identity Pool audit cards and dispatches navigate-folio-tab deep link', () => {
    const dispatched = [];
    const listener = (e) => dispatched.push(e.detail);
    window.addEventListener('navigate-folio-tab', listener);
    const onClose = vi.fn();

    render(
      <EconomyModal
        isOpen={true}
        onClose={onClose}
        characterData={{
          'char-name': 'Kestrel',
          'char-species': 'Human',
          'char-occu': 'Operative',
          'char-origin': 'Frontier',
          'char-faction': 'Independent',
          occuAllocations: { skills: { Stealth: 3 }, traits: ['Sharp Eyes'], features: [] },
          originAllocations: { skills: {}, traits: [], features: [] },
          factionAllocations: { skills: {}, traits: [], features: [] },
          speciesAllocations: { skills: {}, attributes: {}, traits: [], features: [] },
          generalAllocations: { skills: {}, traits: [], features: [] }
        }}
        updateField={mockUpdateField}
        economyBreakdown={{
          startingCP: 150,
          earnedAP: 0,
          totalBudget: 150,
          spentCP: 20,
          remainingCP: 130,
          availableAP: 0,
          experienceDebt: 0,
          identityPools: { occupation: {}, origin: {}, faction: {}, species: {} },
          itemizedList: [],
          experienceAwards: [],
          dbData: {
            occupations: [{ name: 'Operative', skill_points: 20, professional_skills: ['Stealth'] }],
            origins: [{ name: 'Frontier', skill_points: 10, society_skills: ['Survival'] }],
            factions: [{ name: 'Independent', skill_points: 0 }],
            species: [{ name: 'Human', bonus_skills: 0 }],
            traits: [],
            features: [],
            skills: []
          }
        }}
      />
    );

    expect(screen.getByText(/Audit Ledger \(Read-Only\)/i)).toBeTruthy();
    expect(screen.getByText('Stealth +3')).toBeTruthy();
    expect(screen.getByText('Sharp Eyes')).toBeTruthy();

    const editButtons = screen.getAllByRole('button', { name: /Edit in Identity/i });
    expect(editButtons.length).toBe(4);
    fireEvent.click(editButtons[0]);

    window.removeEventListener('navigate-folio-tab', listener);
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(dispatched).toEqual([{ tab: 'identity', pillar: 'occupation' }]);
  });

  it('DiscreetFateOverrideModal opens the unified PerceptionEssenceMovementModal for Karma & Experience codices', () => {
    render(
      <DiscreetFateOverrideModal
        isOpen={true}
        onClose={vi.fn()}
        characterData={{ 'char-name': 'Kestrel', karma: 3, 'plot-points': 1, earned_ap: 4 }}
        updateField={mockUpdateField}
        economyBreakdown={{ availableAP: 4 }}
        derivedStats={{ maxKarma: 4 }}
        charismaScore={3}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Karma Codex/i }));
    expect(screen.getByTestId('unified-codex-modal').textContent).toContain('karma');
  });

  it('CombatTab dispatches set-folio-view-mode and toggles Equipped / Stowed on attacks and armor', () => {
    const viewModes = [];
    const listener = (e) => viewModes.push(e.detail);
    window.addEventListener('set-folio-view-mode', listener);

    render(<CombatTab />);

    fireEvent.click(screen.getByRole('button', { name: /Tactical View/i }));
    expect(viewModes).toEqual(['play']);

    const equippedButtons = screen.getAllByRole('button', { name: 'Equipped' });
    expect(equippedButtons.length).toBe(2);

    fireEvent.click(equippedButtons[0]);
    expect(mockUpdateField).toHaveBeenCalledWith('attacks', [
      expect.objectContaining({ name: 'Pulse Pistol', stowed: true })
    ]);

    fireEvent.click(equippedButtons[1]);
    expect(mockUpdateField).toHaveBeenCalledWith('armor', [
      expect.objectContaining({ name: 'Aramid Jacket', stowed: true })
    ]);

    window.removeEventListener('set-folio-view-mode', listener);
  });
});
