import React from 'react';
import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';

const hoisted = vi.hoisted(() => ({
  identity: {
    characterData: {},
    updateField: vi.fn(),
    updateFields: vi.fn(),
    isLocked: false,
    isPlayerOverride: false,
    personaRoster: []
  },
  stats: {
    economyBreakdown: { identityPools: {} },
    derivedStats: { toughness: 2, stamina: 2, isSynthetic: false },
    getAttrTotal: () => 2,
    computedModifiers: { combatMods: {}, activeSkillModifiers: [] }
  },
  inventory: {
    companions: [],
    publicCatalog: [],
    handleAddCompanion: vi.fn(),
    handleUpdateCompanion: vi.fn(),
    handleDeleteCompanion: vi.fn(),
    handleToggleDeployCompanion: vi.fn(),
    handleAddItem: vi.fn()
  },
  dbData: {}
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
vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => ({ dbData: hoisted.dbData }),
  useDBMCatalog: () => ({ dbData: hoisted.dbData }),
  useDBMSync: () => ({})
}));
vi.mock('../../../context/CampaignContext', () => ({
  useStory: () => ({ elementsCatalog: [] })
}));
vi.mock('../../../context/DiceContext', () => ({
  useDice: () => ({ openDiceRoller: vi.fn() })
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
    playCombatHit: vi.fn(),
    getMuted: () => true
  }
}));

import { UnspentPoolBanner } from '../shared/UnspentPoolBanner';
import { CombatTab } from '../tabs/CombatTab';
import { CompanionsTab } from '../tabs/CompanionsTab';
import NarrativeTab from '../tabs/NarrativeTab';
import { buildVttUnitFromPersona } from '../../../utils/personaBridge';
import CroniclePersonasTab from '../../StoryFoundry/Cronicle/tabs/CroniclePersonasTab';
import {
  findLinkedFolioPersona,
  detectCronicleFolioDrift,
  mergeFolioIntoCroniclePersona,
  buildFolioPatchFromCroniclePersona
} from '../../../utils/cronicleFolioSync';
import { GuidedStepConcept } from '../modals/guided/GuidedStepConcept';
import { IdentityArchetypeSection } from '../tabs/identity/IdentityArchetypeSection';
import { FeaturesOverviewPanel } from '../tabs/features/FeaturesOverviewPanel';
import { TacticalRestDeck } from '../views/tactical/TacticalRestDeck';

describe('Persona Folio Concept Alignment Wave 3', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    hoisted.identity.characterData = {};
    hoisted.identity.isLocked = false;
    hoisted.identity.isPlayerOverride = false;
    hoisted.stats.economyBreakdown = { identityPools: {} };
    hoisted.inventory.companions = [];
    hoisted.dbData = {};
  });

  it('UnspentPoolBanner renders unspent pillars, dispatches navigate-folio-tab, dismisses, and hides when spent', () => {
    hoisted.identity.characterData = {
      'character-doc-id': 'p1',
      'char-occu': 'Custom Test Role',
      occuAllocations: { skills: { Stealth: 5 }, traits: ['Alert'] }
    };
    hoisted.stats.economyBreakdown = {
      identityPools: {
        occupation: { skillPoolTotal: 20, skillPoolSpent: 5, traitPoolTotal: 2, traitPoolSpent: 1 }
      }
    };

    const events = [];
    const onNav = (e) => events.push(e.detail);
    window.addEventListener('navigate-folio-tab', onNav);

    const { rerender } = render(<UnspentPoolBanner />);
    expect(screen.getByTestId('unspent-pool-banner')).toBeInTheDocument();
    expect(screen.getByText(/Occupation: 15 SP \+ 1 Trait/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Occupation: 15 SP \+ 1 Trait/i }));
    expect(events).toEqual([{ tab: 'identity', pillar: 'occupation' }]);

    fireEvent.click(screen.getByLabelText('Dismiss unspent pool banner'));
    expect(screen.queryByTestId('unspent-pool-banner')).not.toBeInTheDocument();

    hoisted.stats.economyBreakdown = {
      identityPools: {
        occupation: { skillPoolTotal: 20, skillPoolSpent: 20, traitPoolTotal: 2, traitPoolSpent: 2 }
      }
    };
    rerender(<UnspentPoolBanner />);
    expect(screen.queryByTestId('unspent-pool-banner')).not.toBeInTheDocument();

    window.removeEventListener('navigate-folio-tab', onNav);
  });

  it('UnspentPoolBanner reads real FolioStatsContext pools[] arrays and catalog fallback pools', () => {
    hoisted.identity.characterData = {
      'character-doc-id': 'p_real',
      'char-species': 'TestKin',
      'char-occu': 'Field Operative',
      speciesAllocations: { attributes: {}, skills: {}, traits: [], features: [] },
      occuAllocations: { skills: { Stealth: 5 }, traits: ['Alert'], features: [] }
    };
    hoisted.dbData = {
      occupations: [
        { name: 'Field Operative', professional_skills: ['Stealth', 'Perception'], bonus_traits: 2 }
      ]
    };
    hoisted.stats.economyBreakdown = {
      identityPools: {
        species: {
          title: 'Species',
          name: 'TestKin',
          pools: [
            { name: 'Bonus Skill Points', awarded: 10, type: 'Skill Points' },
            { name: 'Bonus Trait Points', awarded: 1, type: 'Trait Points' },
            { name: 'Bonus Attribute Points', awarded: 2, type: 'Attribute Points' }
          ],
          activeModifiers: []
        },
        occupation: {
          title: 'Occupation',
          name: 'Field Operative',
          pools: [],
          activeModifiers: []
        }
      }
    };

    render(<UnspentPoolBanner />);
    expect(screen.getByTestId('unspent-pool-banner')).toBeInTheDocument();
    expect(screen.getByText(/Species: 2 Attr \+ 10 SP \+ 1 Trait/i)).toBeInTheDocument();
    expect(screen.getByText(/Occupation: 15 SP \+ 1 Trait/i)).toBeInTheDocument();
  });

  it('CombatTab auto-syncs unlocked weapons, blocks mutation when locked, and relabels restore button after dismissal', async () => {
    hoisted.identity.characterData = {
      'char-name': 'Kestrel',
      weapons: [{ id: 'w1', name: 'Arc Carbine', damage: '2d8' }],
      attacks: [],
      armoring: [],
      armor: [],
      features: [],
      traits: [],
      invocations: []
    };

    const { unmount } = render(<CombatTab />);
    expect(hoisted.identity.updateField).toHaveBeenCalledWith(
      'attacks',
      expect.arrayContaining([expect.objectContaining({ name: 'Arc Carbine' })])
    );
    unmount();

    hoisted.identity.updateField.mockClear();
    hoisted.identity.isLocked = true;
    hoisted.identity.isPlayerOverride = false;
    const lockedRender = render(<CombatTab />);
    expect(hoisted.identity.updateField).not.toHaveBeenCalled();
    lockedRender.unmount();

    // Unlocked with an already-present attack renders it and does not duplicate-sync
    hoisted.identity.isLocked = false;
    hoisted.identity.characterData = {
      'char-name': 'Kestrel',
      weapons: [{ id: 'w1', name: 'Arc Carbine', damage: '2d8' }],
      attacks: [{ id: 'atk_w1', weaponId: 'w1', name: 'Arc Carbine', damage: '2d8', score: '+5' }],
      armoring: [],
      armor: [],
      features: [],
      traits: [],
      invocations: []
    };
    const r = render(<CombatTab />);
    expect(r.getByDisplayValue('Arc Carbine')).toBeInTheDocument();
    expect(hoisted.identity.updateField).not.toHaveBeenCalled();
    r.unmount();
  });

  it('CompanionsTab cards are draggable and emit valid folio_hero_token payload with isCompanion: true', () => {
    hoisted.identity.characterData = {
      'character-doc-id': 'op_1',
      features: [{ name: 'Companion', rank: 1 }]
    };
    hoisted.inventory.companions = [
      {
        id: 'c1',
        name: 'Aegis Drone',
        chassisType: 'synthetic',
        rank: 1,
        size: 'Small',
        vitals: { current_hp: 24, max_hp: 24, vitality: 16, max_vitality: 16, structure: 40, max_structure: 40 },
        defense: 14,
        armor: 3
      }
    ];

    render(<CompanionsTab />);
    const dragHandle = screen.getByLabelText('Drag Aegis Drone to Stage VTT');
    const card = dragHandle.closest('[draggable="true"]');
    expect(card).not.toBeNull();

    const store = {};
    fireEvent.dragStart(card, {
      dataTransfer: {
        setData: (type, val) => { store[type] = val; },
        effectAllowed: ''
      }
    });

    const payload = JSON.parse(store['application/json']);
    expect(payload.type).toBe('folio_hero_token');
    expect(payload.isCompanion).toBe(true);
    expect(payload.is_synthetic).toBe(true);
    expect(payload.name).toBe('Aegis Drone');
    expect(payload.ownerPersonaId).toBe('op_1');

    const vttUnit = buildVttUnitFromPersona(payload, { uniqueInstance: false });
    expect(vttUnit.is_synthetic).toBe(true);
    expect(vttUnit.base_health).toBe(0);
    expect(vttUnit.base_vitality).toBe(0);
    expect(vttUnit.base_structure).toBe(40);
    expect(vttUnit.current_structure).toBe(40);
    expect(vttUnit.armor_dr).toBe(3);
    expect(vttUnit.defense_dc).toBe(14);
  });

  it('NarrativeTab renders Chronicle Sync Status card only when Chronicle data exists', () => {
    hoisted.identity.characterData = { 'char-name': 'Kestrel' };
    const first = render(<NarrativeTab />);
    expect(screen.queryByTestId('cronicle-sync-status-card')).not.toBeInTheDocument();
    first.unmount();

    hoisted.identity.characterData = {
      'char-name': 'Kestrel',
      cronicle_status: 'injured',
      cronicle_sync_updated_at: '2026-12-22T18:00:00Z',
      cronicle_notes: {
        physical_traits: ['Scarred Cheek'],
        psychological_traits: ['Hypervigilant']
      }
    };
    render(<NarrativeTab />);
    expect(screen.getByTestId('cronicle-sync-status-card')).toBeInTheDocument();
    expect(screen.getByText('injured')).toBeInTheDocument();
    expect(screen.getByText('Scarred Cheek')).toBeInTheDocument();
    expect(screen.getByText('Hypervigilant')).toBeInTheDocument();
  });

  it('cronicleFolioSync detects drift, merges Folio stats preserving narrative state, and CroniclePersonasTab triggers Sync/Push', () => {
    const folioPersona = {
      'character-doc-id': 'p_kestrel',
      'char-name': 'Kestrel Prime',
      'char-occu': 'Vanguard',
      health: 40,
      vitality: 35,
      current_health: 40,
      'attr-strength': 3,
      'attr-agility': 4,
      'attr-intellect': 2,
      updatedAt: '2026-12-22T12:00:00Z',
      weapons: [{ name: 'Rail Pistol' }]
    };

    const croniclePersona = {
      id: 'story_kestrel_1',
      sourcePersonaId: 'folio_p_kestrel',
      name: 'Kestrel',
      role: 'Scout',
      current_status: 'injured',
      lastFolioSyncAt: '2026-12-20T00:00:00Z',
      base_physical_stats: { str: 2, dex: 3, int: 2, hp: 30, maxHp: 30, vitality: 30, defenseDC: 12, attackBonus: 3 },
      active_inventory: ['Encrypted Datapad'],
      relationship_matrix: { npc_1: 65 },
      acquired_physical_traits: ['Scarred Cheek'],
      dynamic_psychological_traits: ['Hypervigilant']
    };

    const linked = findLinkedFolioPersona(croniclePersona, [folioPersona]);
    expect(linked).toBe(folioPersona);

    const drift = detectCronicleFolioDrift(croniclePersona, folioPersona);
    expect(drift.hasDrift).toBe(true);
    expect(drift.changedFields).toEqual(expect.arrayContaining(['name', 'role', 'attributes', 'updatedAt']));

    const merged = mergeFolioIntoCroniclePersona(croniclePersona, folioPersona);
    expect(merged.name).toBe('Kestrel Prime');
    expect(merged.role).toBe('Vanguard');
    expect(merged.current_status).toBe('injured');
    expect(merged.relationship_matrix).toEqual({ npc_1: 65 });
    expect(merged.acquired_physical_traits).toEqual(['Scarred Cheek']);
    expect(merged.dynamic_psychological_traits).toEqual(['Hypervigilant']);
    expect(merged.active_inventory).toEqual(expect.arrayContaining(['Encrypted Datapad', 'Rail Pistol']));

    const patch = buildFolioPatchFromCroniclePersona(croniclePersona, folioPersona);
    expect(patch.cronicle_status).toBe('injured');
    expect(patch.current_health).toBe(20);
    expect(patch.cronicle_notes.physical_traits).toEqual(['Scarred Cheek']);

    const onSyncFromFolio = vi.fn();
    const onPushToFolio = vi.fn();
    render(
      <CroniclePersonasTab
        personas={{ [croniclePersona.id]: croniclePersona }}
        linkedFolioMap={{ [croniclePersona.id]: { folioPersona, hasDrift: true, changedFields: drift.changedFields } }}
        onSyncFromFolio={onSyncFromFolio}
        onPushToFolio={onPushToFolio}
        traitInputs={{}}
        setTraitInputs={vi.fn()}
        inventoryInputs={{}}
        setInventoryInputs={vi.fn()}
        newPersonaName=""
        setNewPersonaName={vi.fn()}
        newPersonaRole=""
        setNewPersonaRole={vi.fn()}
        handleCreatePersona={vi.fn()}
        handleDeletePersona={vi.fn()}
        applyCronicleDelta={vi.fn()}
        handleAddPersonaTrait={vi.fn()}
        handleRemovePersonaTrait={vi.fn()}
        handleAddInventoryItem={vi.fn()}
        handleRemoveInventoryItem={vi.fn()}
        handleUpdateRelationship={vi.fn()}
      />
    );

    expect(screen.getByText('FOLIO UPDATED')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Sync' }));
    expect(onSyncFromFolio).toHaveBeenCalledWith('story_kestrel_1');
    fireEvent.click(screen.getByRole('button', { name: 'Push' }));
    expect(onPushToFolio).toHaveBeenCalledWith('story_kestrel_1');
  });

  it('smoke-renders extracted Wave 3 subcomponents cleanly', () => {
    const r1 = render(
      <GuidedStepConcept
        applyArchetypeChassis={vi.fn()}
        archetypeSearchQuery=""
        archetypeSphereFilter="All"
        bastionPrompt=""
        bastionSynthesisReport={null}
        chassisApplied={false}
        dbData={{ archetypes: [] }}
        draft={{ 'char-name': 'Nova', 'char-concept': 'Pilot' }}
        handleBastionAutoBuild={vi.fn()}
        isSynthesizing={false}
        selectedArchetypeObj={null}
        setArchetypeSearchQuery={vi.fn()}
        setArchetypeSphereFilter={vi.fn()}
        setBastionPrompt={vi.fn()}
        setChassisApplied={vi.fn()}
        setCurrentStep={vi.fn()}
        stagedArchetypeRecs={[]}
        updateDraft={vi.fn()}
      />
    );
    expect(r1.container.firstChild).toBeTruthy();
    r1.unmount();

    const r2 = render(
      <IdentityArchetypeSection
        applyArchetypeChassis={vi.fn()}
        archetypesCatalog={[]}
        characterData={{ 'char-archetype': '' }}
        getActiveSubTab={() => 'browse'}
        handleArchetypeChange={vi.fn()}
        handleInspectItem={vi.fn()}
        handleRemovePillarChoice={vi.fn()}
        isSheetLocked={false}
        renderConsolidatedDossier={() => null}
        renderPillarCatalogPicker={() => <div>Picker</div>}
        renderPillarSubTabBar={() => <div>SubBar</div>}
        selectedArchetype={null}
        setSubTab={vi.fn()}
      />
    );
    expect(r2.container.firstChild).toBeTruthy();
    r2.unmount();

    const r3 = render(
      <FeaturesOverviewPanel
        augmentationsList={[]}
        awakenedList={[]}
        characterData={{ features: [], traits: [], disadvantages: [] }}
        characterPowers={[]}
        characterTraits={[]}
        getAcquisitionBadgeConfig={() => ({ label: 'Core', className: '' })}
        getTypeBadgeStyle={() => ''}
        handleNavigateToSubsystem={vi.fn()}
        handleOpenFeatureDataset={vi.fn()}
        handleOpenTraitDataset={vi.fn()}
        handleRemoveAugmentation={vi.fn()}
        handleRemoveFeature={vi.fn()}
        handleRemoveHindrance={vi.fn()}
        handleRemoveMetaItem={vi.fn()}
        handleRemoveTrait={vi.fn()}
        hindrancesList={[]}
        isAdmin={false}
        isDupMechText={() => false}
        overviewManifestFilter="all"
        overviewSearchQuery=""
        pillarFeatureSets={{}}
        setOverviewManifestFilter={vi.fn()}
        setOverviewSearchQuery={vi.fn()}
        standardFeatures={[]}
        totalAugmentationsCP={0}
        totalHindrancesRefund={0}
        totalMetaphysicsCP={0}
        totalStandardFeaturesCP={0}
        totalTraitsCP={0}
      />
    );
    expect(r3.container.firstChild).toBeTruthy();
    r3.unmount();

    const r4 = render(
      <TacticalRestDeck
        curKarma={2}
        handleExecuteRest={vi.fn()}
        handleSecondWind={vi.fn()}
        isMinimalRestSpecies={false}
        isSynthetic={false}
        keyAbilityMod={2}
        lightRestsToday={0}
        maxLightRests={4}
        speciesRestProfile={{ label: 'Standard', fullRestHours: 8, lightRestLabel: 'Light Rest' }}
      />
    );
    expect(r4.container.firstChild).toBeTruthy();
    r4.unmount();
  });
});
