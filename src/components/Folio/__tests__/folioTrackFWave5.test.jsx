import React from 'react';
import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';

const hoisted = vi.hoisted(() => ({
  identity: {
    characterData: {
      'character-doc-id': 'op_w5',
      'char-name': 'Valkyrie',
      'char-species': 'Human',
      'char-occu': 'Scout',
      'attr-strength': 2,
      'attr-agility': 3,
      'attr-stamina': 2,
      'attr-intellect': 2,
      'attr-wisdom': 3,
      'attr-charisma': 1,
      health: 30,
      vitality: 30,
      current_health: 30,
      current_vitality: 30,
      'skill-meta-attune-rank': 2,
      credits: 500,
      features: [],
      traits: [],
      attacks: [],
      armor: [],
      weapons: [],
      armoring: [],
      gear: []
    },
    updateField: vi.fn(),
    setCharacterData: vi.fn(),
    isLocked: false,
    isPlayerOverride: false,
    triggerSave: vi.fn(),
    setActiveTab: vi.fn()
  },
  stats: {
    economyBreakdown: { identityPools: {}, availableAP: 4, wealthScore: 12 },
    derivedStats: {
      health: 30,
      vitality: 30,
      structure: 60,
      toughness: 2,
      stamina: 2,
      isSynthetic: false,
      maxKarma: 3,
      maxKarmaDebt: 2,
      maxEssence: 15,
      stabilityMax: 7,
      wealthScore: 12,
      wealthBreakdown: { baseScore: 10, traitFeatureMod: 0, customMod: 0 },
      mitigationProfile: {
        auraDR: 0,
        forceFieldDR: 0,
        forceFieldMaxMP: 0,
        barrierDR: 0,
        armorDomains: { bioDR: 0, cyberDR: 0, metaDR: 0, wearableDR: 0, stackedCrossDomainDR: 0 },
        effectiveArmorDR: 0,
        corpusDR: 0,
        baseToughness: 2
      }
    },
    getAttrTotal: (k) => ({
      'attr-strength': 2,
      'attr-agility': 3,
      'attr-stamina': 2,
      'attr-intellect': 2,
      'attr-wisdom': 3,
      'attr-charisma': 1,
      'check-reflex': 8,
      'check-fortitude': 6
    }[k] ?? 2),
    getAttrMod: () => 0,
    getSubAttrBase: () => 6,
    getGrantedPoolAttrPts: () => 0,
    getSkillBreakdown: () => ({ total: 5, base: 3, rank: 2, mod: 0, sources: [] }),
    computedModifiers: { combatMods: {}, skillMods: {}, attrMods: {}, saveMods: {}, activeSkillModifiers: [], identityPools: {} }
  },
  vitals: {
    updateCharacterHealth: vi.fn(),
    updateCharacterVitality: vi.fn(),
    updateCharacterStructure: vi.fn(),
    applyCharacterDamage: vi.fn(),
    takeCharacterRest: vi.fn(async () => ({ success: true, vitalityRecovered: 5, newLightRestsToday: 1 })),
    stabilizeCharacter: vi.fn(),
    advanceCharacterDeathTurn: vi.fn(),
    revivifyCharacter: vi.fn(),
    spendKarma: vi.fn(),
    gainKarma: vi.fn(),
    spendPlotPoint: vi.fn(),
    gainPlotPoint: vi.fn(),
    updateCharacterKarma: vi.fn(),
    payExperienceDebt: vi.fn(),
    isReadOnly: false
  }
}));

vi.mock('../../../context/folio/FolioIdentityContext', () => ({
  useFolioIdentity: () => hoisted.identity,
  DEFAULT_CHARACTER: { 'char-name': '' },
  sanitizeCharacterSkills: (c) => c
}));
vi.mock('../../../context/folio/FolioStatsContext', () => ({
  useFolioStats: () => hoisted.stats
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

import { computeFolioModifiers } from '../../../context/folio/folioModifiersEngine';
import { computeFolioDerivedStats } from '../../../context/folio/folioDerivedStatsEngine';
import { DEFAULT_CHARACTER as SAN_DEFAULT, sanitizeCharacterSkills as sanSkills } from '../../../context/folio/folioSanitizers';
import { ATTR_NAME_TO_ID, PRIMARY_TO_SUB_ATTR, SUB_TO_PRIMARY_ATTR, normalizeTraitName } from '../../../context/folio/folioStatsConstants';
import { buildTrainedSkillsByGroup, buildTacticalPropertyCatalog } from '../views/tactical/tacticalDataSelectors';
import CoreStatsTab from '../tabs/CoreStatsTab';
import TacticalPlayView from '../views/TacticalPlayView';

describe('Track F Wave 5 — Final Monolith Elimination', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('pure folioModifiersEngine, folioDerivedStatsEngine, folioStatsConstants & folioSanitizers work standalone', () => {
    expect(ATTR_NAME_TO_ID.strength).toBe('attr-strength');
    expect(PRIMARY_TO_SUB_ATTR['attr-agility']).toBe('attr-reflex');
    expect(SUB_TO_PRIMARY_ATTR['attr-fortitude']).toBe('attr-stamina');
    expect(normalizeTraitName('trait-night_vision')).toBe('Night Vision');
    expect(SAN_DEFAULT['starting-cp']).toBe(150);
    expect(typeof sanSkills).toBe('function');

    const bioChar = {
      'char-species': 'Human',
      'attr-strength': 2,
      'attr-agility': 2,
      'attr-stamina': 3,
      'attr-intellect': 2,
      'attr-wisdom': 3,
      'attr-charisma': 1,
      'skill-meta-attune-rank': 2,
      features: [],
      traits: [],
      armor: [],
      gear: []
    };
    const mods = computeFolioModifiers({ characterData: bioChar, dbData: {} });
    expect(mods).toHaveProperty('attributeMods');
    expect(mods).toHaveProperty('identityPools');

    const drvBio = computeFolioDerivedStats({
      characterData: bioChar,
      dbData: {},
      computedModifiers: mods,
      getAttrTotal: (id) => Number(bioChar[id] || 0),
      getAttrMod: () => 0,
      getSubAttrBase: () => 6,
      getGrantedPoolAttrPts: () => 0
    });
    expect(drvBio.isSynthetic).toBe(false);
    // LAW-44 Essence = 6 Primary Attrs (13) + Attune (2) = 15
    expect(drvBio.maxEssence).toBe(15);

    const synthChar = { ...bioChar, 'char-species': 'Synthetic', isSynthetic: true };
    const drvSynth = computeFolioDerivedStats({
      characterData: synthChar,
      dbData: {},
      computedModifiers: computeFolioModifiers({ characterData: synthChar, dbData: {} }),
      getAttrTotal: (id) => Number(synthChar[id] || 0),
      getAttrMod: () => 0,
      getSubAttrBase: () => 6,
      getGrantedPoolAttrPts: () => 0
    });
    expect(drvSynth.isSynthetic).toBe(true);
    expect(drvSynth.structure).toBeGreaterThan(0);
  });

  it('tacticalDataSelectors compute grouped skills and property catalog cleanly', () => {
    const grouped = buildTrainedSkillsByGroup({
      characterData: { 'skill-physical-stealth-rank': 3 },
      computedModifiers: { skillMods: {} },
      getAttrTotal: () => 2,
      getSkillBreakdown: () => ({ total: 5, base: 2, rank: 3, mod: 0, sources: [] })
    });
    expect(grouped).toBeDefined();

    const catalog = buildTacticalPropertyCatalog({ getArray: () => [] });
    expect(catalog).toBeDefined();
    expect(typeof catalog).toBe('object');
  });

  it('CoreStatsTab renders all 3 extracted column blocks cleanly', () => {
    const { container } = render(<CoreStatsTab />);
    expect(container.firstChild).toBeTruthy();
    expect(screen.getByText(/Attributes & Checks/i)).toBeInTheDocument();
  });

  it('TacticalPlayView renders cleanly with extracted selectors and banners', () => {
    render(<TacticalPlayView />);
    expect(screen.getByText(/Valkyrie/i)).toBeInTheDocument();
  });
});
