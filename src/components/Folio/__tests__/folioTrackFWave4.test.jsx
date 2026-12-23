import React from 'react';
import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';

const hoisted = vi.hoisted(() => ({
  identity: {
    characterData: {
      'character-doc-id': 'op_w4',
      'char-name': 'Cipher',
      'char-species': 'Human',
      'char-occu': 'Scout',
      'attr-strength': 2,
      'attr-agility': 3,
      'attr-stamina': 2,
      'attr-intellect': 3,
      'attr-wisdom': 2,
      'attr-charisma': 1,
      health: 30,
      vitality: 30,
      current_health: 30,
      current_vitality: 30,
      'skill-physical-stealth-rank': 2,
      features: [{ name: 'Awakened: Kinetics', rank: 1 }],
      invocations: []
    },
    updateField: vi.fn(),
    isLocked: false,
    isPlayerOverride: false
  },
  stats: {
    economyBreakdown: { identityPools: {}, availableAP: 5 },
    derivedStats: {
      toughness: 2,
      stamina: 2,
      isSynthetic: false,
      maxKarma: 3,
      maxEssence: 13
    },
    getAttrTotal: (k) => ({
      'attr-strength': 2,
      'attr-agility': 3,
      'attr-stamina': 2,
      'attr-intellect': 3,
      'attr-wisdom': 2,
      'attr-charisma': 1,
      'check-reflex': 8
    }[k] ?? 2),
    getAttrMod: () => 0,
    getSkillBreakdown: () => ({ total: 5, base: 3, rank: 2, mod: 0, sources: [] }),
    computedModifiers: { combatMods: {}, skillMods: {}, activeSkillModifiers: [], identityPools: {} }
  },
  inventory: {
    handleAddItem: vi.fn()
  },
  vitals: {
    takeCharacterRest: vi.fn(async () => ({ success: true, vitalityRecovered: 5, newLightRestsToday: 1 })),
    resetDailyCharacterRests: vi.fn(),
    stabilizeCharacter: vi.fn(),
    advanceCharacterDeathTurn: vi.fn(),
    revivifyCharacter: vi.fn(),
    payExperienceDebt: vi.fn(),
    isReadOnly: false
  }
}));

vi.mock('../../../context/folio/FolioIdentityContext', () => ({
  useFolioIdentity: () => hoisted.identity
}));
vi.mock('../../../context/folio/FolioStatsContext', () => ({
  useFolioStats: () => hoisted.stats
}));
vi.mock('../../../context/folio/FolioInventoryContext', () => ({
  useFolioInventory: () => hoisted.inventory
}));
vi.mock('../../../context/folio/FolioVitalsContext', () => ({
  useFolioVitals: () => hoisted.vitals
}));
vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => ({ dbData: {} }),
  useDBMCatalog: () => ({ dbData: {} }),
  useDBMSync: () => ({})
}));
vi.mock('../../../context/DiceContext', () => ({
  useDice: () => ({ openDiceRoller: vi.fn() })
}));
vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({ isAdmin: false })
}));
vi.mock('../../../context/ConfirmContext', () => ({
  useConfirm: () => vi.fn(async () => true)
}));
vi.mock('../../../context/ToastContext', () => ({
  showToast: vi.fn(),
  useToast: () => ({ toast: vi.fn() })
}));
vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn(),
    playDiceRollSound: vi.fn(),
    playCriticalChime: vi.fn(),
    getMuted: () => true
  }
}));

import * as PulldownBarrel from '../shared/IdentityPoolPulldown';
import PerceptionEssenceMovementModal, { CoreStatsRulesModal } from '../modals/PerceptionEssenceMovementModal';
import { MetaphysicsModal } from '../modals/MetaphysicsModal';
import SkillsTab from '../tabs/SkillsTab';

describe('Track F Wave 4 — Decomposition & 100% Slice Adoption', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('IdentityPoolPulldown barrel preserves all named component and helper exports', () => {
    expect(typeof PulldownBarrel.expandSkillGroupPatterns).toBe('function');
    expect(typeof PulldownBarrel.expandFeatureGroupPatterns).toBe('function');
    expect(typeof PulldownBarrel.expandTraitGroupPatterns).toBe('function');
    expect(typeof PulldownBarrel.normalizeSkillRecord).toBe('function');
    expect(typeof PulldownBarrel.normalizeTraitName).toBe('function');
    expect(PulldownBarrel.PoolMultiSelectDialog).toBeDefined();
    expect(PulldownBarrel.AttributePoolPulldown).toBeDefined();
    expect(PulldownBarrel.FeatureMultiselectPulldown).toBeDefined();
    expect(PulldownBarrel.TraitMultiselectPulldown).toBeDefined();
    expect(PulldownBarrel.SkillPoolRankPulldown).toBeDefined();
  });

  it('PerceptionEssenceMovementModal (CoreStatsRulesModal) renders across extracted rules panels', () => {
    expect(CoreStatsRulesModal).toBeDefined();
    expect(PerceptionEssenceMovementModal).toBeDefined();
    const { container } = render(
      <PerceptionEssenceMovementModal isOpen={true} onClose={vi.fn()} initialTab="attributes" />
    );
    expect(container.firstChild).toBeTruthy();

    for (const label of [/Vitals/i, /Perception/i, /Essence/i, /Movement/i, /Wealth/i]) {
      const btn = screen.getAllByRole('button', { name: label })[0];
      expect(btn).toBeTruthy();
      fireEvent.click(btn);
    }
    expect(screen.getByText(/Financial Status Hierarchy/i)).toBeInTheDocument();
  });

  it('MetaphysicsModal renders Disciplines, Character Catalog, and Omnicortex tabs cleanly', () => {
    render(<MetaphysicsModal isOpen={true} onClose={vi.fn()} />);
    expect(screen.getByRole('button', { name: /Disciplines/i })).toBeInTheDocument();

    const charTab = screen.getByRole('button', { name: /Persona's Catalog/i });
    fireEvent.click(charTab);

    const omniTab = screen.getAllByRole('button', { name: /Omnicortex Catalog/i })[0];
    fireEvent.click(omniTab);
    expect(omniTab).toBeInTheDocument();
  });

  it('SkillsTab renders SkillRowCard, Granted Skills pane, and Modifiers pane cleanly', () => {
    render(
      <SkillsTab
        onOpenAddSkillModal={vi.fn()}
        onOpenSelectorModal={vi.fn()}
        onOpenAssetModal={vi.fn()}
      />
    );
    const allSkillsBtn = screen.getAllByRole('button', { name: /All Skills/i })[0];
    fireEvent.click(allSkillsBtn);
    const searchInput = screen.queryByPlaceholderText(/Search/i);
    if (searchInput) fireEvent.change(searchInput, { target: { value: 'Stealth' } });
    expect(screen.getAllByText(/Stealth/i).length).toBeGreaterThan(0);

    const grantedBtn = screen.getAllByRole('button', { name: /Granted/i })[0];
    fireEvent.click(grantedBtn);

    const modBtn = screen.getAllByRole('button', { name: /Modifiers/i })[0];
    fireEvent.click(modBtn);
    expect(modBtn).toBeInTheDocument();
  });
});
