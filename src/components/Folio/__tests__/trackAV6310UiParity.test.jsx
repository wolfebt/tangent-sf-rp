import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  folioState: {
    characterData: {},
    companions: [],
    dbData: { bestiary: [], species: [] },
    computedModifiers: { skillMods: {}, combatMods: {}, attrMods: {}, saveMods: {} },
    derivedStats: {
      health: 30,
      vitality: 30,
      maxHealth: 30,
      maxVitality: 30,
      stamina: 2,
      toughness: 2,
      wealthScore: 15,
      stabilityMax: 7,
      maxEssence: 11,
      mitigationProfile: {
        auraDR: 0,
        forceFieldDR: 4,
        forceFieldMaxMP: 20,
        barrierDR: 0,
        armorDomains: { bioDR: 0, cyberDR: 5, metaDR: 0, wearableDR: 10, stackedCrossDomainDR: 11 },
        effectiveArmorDR: 11,
        corpusDR: 0,
        baseToughness: 2
      }
    },
    getAttrTotal: vi.fn(() => 0),
    getAttrMod: vi.fn(() => 0),
    getSubAttrBase: vi.fn((id) => {
      const bases = { 'attr-might': 4, 'attr-reflex': 8, 'attr-fortitude': 6, 'attr-logic': 6, 'attr-will': 4, 'attr-etiquette': 2 };
      return bases[id] ?? 2;
    }),
    getSkillBreakdown: null,
    updateField: vi.fn(),
    handleAddCompanion: vi.fn(),
    handleUpdateCompanion: vi.fn(),
    handleDeleteCompanion: vi.fn(),
    handleToggleDeployCompanion: vi.fn(),
    handleAddItem: vi.fn(),
    updateCharacterHealth: vi.fn(),
    updateCharacterVitality: vi.fn(),
    updateCharacterStructure: vi.fn(),
    applyCharacterDamage: vi.fn(),
    takeCharacterRest: vi.fn(),
    stabilizeCharacter: vi.fn(),
    advanceCharacterDeathTurn: vi.fn(),
    revivifyCharacter: vi.fn(),
    spendKarma: vi.fn(),
    updateCharacterKarma: vi.fn(),
    unlockPersona: vi.fn(),
    lockPersona: vi.fn(),
    isLocked: false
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

vi.mock('../../../context/folio/FolioVitalsContext', () => ({
  useFolioVitals: () => hoisted.folioState
}));

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => ({ dbData: hoisted.folioState.dbData || {} }),
  useDBMCatalog: () => ({ dbData: hoisted.folioState.dbData || {} }),
  useDBMSync: () => ({})
}));

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({ isAdmin: false, currentUser: null })
}));

vi.mock('../../../context/ConfirmContext', () => ({
  useConfirm: () => vi.fn(async () => true)
}));

vi.mock('../../../context/DiceContext', () => ({
  useDice: () => ({ openDiceRoller: vi.fn() })
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn(),
    playDiceRollSound: vi.fn(),
    playCriticalChime: vi.fn(),
    getMuted: () => true
  }
}));

import { AugmentationsManager } from '../augmentations/AugmentationsManager.jsx';
import { CompanionsTab } from '../tabs/CompanionsTab.jsx';
import CoreStatsTab from '../tabs/CoreStatsTab.jsx';
import TacticalPlayView from '../views/TacticalPlayView.jsx';

describe('Track A v6.310 Folio UI Parity', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    hoisted.folioState.characterData = {};
    hoisted.folioState.companions = [];
    hoisted.folioState.dbData = { bestiary: [], species: [] };
    hoisted.folioState.getAttrTotal = vi.fn((id) => {
      const map = {
        'attr-strength': 1,
        'attr-agility': 3,
        'attr-stamina': 2,
        'attr-intellect': 2,
        'attr-wisdom': 1,
        'attr-charisma': 0,
        'attr-might': 4,
        'attr-reflex': 8,
        'attr-fortitude': 6,
        'attr-logic': 6,
        'attr-will': 4,
        'attr-etiquette': 2
      };
      return map[id] ?? 0;
    });
  });

  afterEach(() => {
    cleanup();
  });

  it('AugmentationsManager renders v6.310 Straight CP, 200-Node chassis, Stigma & EUFT hardware cost', () => {
    hoisted.folioState.characterData = {
      'tech-level': 3,
      augmentations: [
        { id: 'id-chip', name: 'ID Chip', category: 'fashionware', location: 'Head', cost: 200, craft_cr: 10 },
        { name: 'Cyber Optic', category: 'sensory', location: 'Head', nodes: 2, cost: 2500, craft_cr: 20 },
        { name: 'Dermal Plating', category: 'body_mod', location: 'Torso', nodes: 5, cost: 1500, craft_cr: 18 }
      ]
    };

    render(<AugmentationsManager />);

    expect(screen.getByText('4 CP')).toBeInTheDocument();
    expect(screen.getByText('Zero Bundle Credits')).toBeInTheDocument();
    expect(screen.getByText('Minor (-2)')).toBeInTheDocument();
    expect(screen.getByText('4,200 Ꞓ')).toBeInTheDocument();
    expect(screen.getByText('/ 200 Nodes')).toBeInTheDocument();
    expect(screen.queryByText(/Resolve Stage Feature/i)).not.toBeInTheDocument();
  });

  it('CompanionsTab supports LAW-59 Bond Sub-Features, Bestiary Pull & Staged Size Gate', () => {
    hoisted.folioState.characterData = { features: [{ name: 'Companion', rank: 1 }] };
    hoisted.folioState.dbData = {
      bestiary: [{ id: 'wyrm', name: 'Sand Wyrm', cp_cost: 28, size: 'Huge', dr: 4, speed: 30 }],
      species: []
    };

    render(<CompanionsTab />);
    fireEvent.click(screen.getByRole('button', { name: /ASSEMBLE COMPANION/i }));

    // Familiar adds +20 CP capacity (40 -> 60 CP)
    fireEvent.click(screen.getByRole('button', { name: /^Familiar\s*\+20 CP$/i }));
    expect(screen.getByText(/\/\s*60 CP$/i)).toBeInTheDocument();

    // Switch to Bestiary / Custom Pull and select Huge creature at Stage 1
    fireEvent.click(screen.getByRole('button', { name: /Bestiary \/ Custom Pull/i }));
    const bestiarySelect = screen.getByLabelText('Bestiary Creature');
    fireEvent.change(bestiarySelect, { target: { value: 'Bestiary:wyrm' } });

    expect(screen.getByText(/exceeds the Stage 1 gate/i)).toBeInTheDocument();
  });

  it('CoreStatsTab displays Essence = 6 Attrs + Attune (excluding Discipline ranks)', () => {
    hoisted.folioState.characterData = {
      'char-name': 'Nova',
      awakened: [{ name: 'Elemental' }],
      'skill-meta-attune-rank': 2,
      'skill-meta-elemental-rank': 6
    };
    hoisted.folioState.derivedStats.maxEssence = 11;

    render(<CoreStatsTab />);
    // 11 (Attrs 9 + Attune 2), NOT 17 (which would include Elemental 6)
    expect(screen.getAllByText('11').length).toBeGreaterThan(0);
    expect(screen.getByText('Disciplines (Info)')).toBeInTheDocument();
    expect(screen.getByText('Not in Pool')).toBeInTheDocument();
  });

  it('TacticalPlayView exposes LAW-45 actions, LAW-51 Force Field MP, LAW-54 Burn & Stability Points', () => {
    hoisted.folioState.characterData = {
      'char-name': 'Nova',
      health: 30,
      vitality: 30,
      current_health: 0,
      current_vitality: 0,
      is_at_deaths_door: true,
      awakened: [{ name: 'Elemental' }],
      'skill-meta-attune-rank': 2,
      force_field_dr: 4,
      current_force_field_mp: 15,
      current_essence: 0
    };

    render(<TacticalPlayView />);

    expect(screen.getByText(/LAW-45 Actions:/i)).toBeInTheDocument();
    expect(screen.getByText(/Field DR 4:/i)).toBeInTheDocument();
    expect(screen.getByText('15/20 MP')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /LAW-54 Burn/i })).toBeInTheDocument();
    expect(screen.getByText(/7 \/ 7 STABILITY \(STA \+ 5\)/i)).toBeInTheDocument();

    // Trigger LAW-54 Overchannel Burn (1 Essence -> 2 unmitigated Vitality)
    fireEvent.click(screen.getByRole('button', { name: /LAW-54 Burn/i }));
    expect(hoisted.folioState.updateCharacterVitality).toHaveBeenCalled();
  });
});
