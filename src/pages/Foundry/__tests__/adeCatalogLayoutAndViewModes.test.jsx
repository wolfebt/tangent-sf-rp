/**
 * @file adeCatalogLayoutAndViewModes.test.jsx
 * @description UI regression suite for ADE Section Catalogs:
 *   1. ElementForge: card top row is ONLY the wrapping title (no truncate/line-clamp-1 or sibling pills),
 *      labels sit directly below the title, Source & Subcategory filter blocks live INSIDE the scrollable
 *      catalog container and collapse/expand via disclosure buttons, and Table/List view wraps full names.
 *   2. StoryGallery: Tactical Maps & Situational Modifiers expose Card/List view toggles, full wrapping
 *      card titles on top row with badges beneath, and collapsible Modifier filter inside scroll container.
 *   3. Weaver ElementsTab: Card/List view toggle, full wrapping card titles on top row, badges underneath,
 *      and category filter bar inside scroll container & collapsible.
 *   4. DashboardCatalogPanel: Card/List view toggle across catalog tabs and full wrapping card titles on
 *      top row with badges underneath.
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  navigateMock: vi.fn(),
  toastMock: vi.fn(),
  confirmMock: vi.fn(async () => true),
  campaignState: {
    universeState: {
      id: 'story_amara',
      projectName: 'Void Crash: Amara Orbital Crisis Telemetry Project',
      scenarios: [{ id: 'sc_1', title: 'Docking Bay Breach', content: '<p>[[Superconducting Void Capacitor Matrix Mk. IV]] online.</p>' }],
      maps: [
        {
          id: 'map_sector_alpha',
          title: 'Amara High-Orbit Relay Platform Deck Seven (Outer Ring)',
          gridType: 'Hex',
          gridSize: 50,
          width: 2400,
          height: 1800,
          tokens: [],
          walls: [],
          objects: []
        }
      ],
      galleryModifiers: [
        {
          id: 'mod_1',
          name: 'Coronal Mass Ejection Sensor Interference Field (Tier 3)',
          category: 'environmental',
          sourceType: 'location',
          sourceName: 'Amara Corona',
          description: 'Applies -2 to sensor sweeps across outer hull decks.',
          isTemporary: true,
          remainingRounds: 4,
          targetScope: 'all',
          isActive: true,
          effects: { attackMod: 0, defenseMod: 0, metaphysicMod: 0, techMod: -2, damageMod: 0, customRuleText: '' }
        }
      ],
      stageManifests: [],
      creativeState: { gems: [] },
      customTemplates: []
    },
    storyCatalog: [
      {
        id: 'story_amara',
        projectName: 'Void Crash: Amara Orbital Crisis Telemetry Project',
        scenarios: [{ id: 'sc_1' }],
        maps: [{ id: 'map_sector_alpha' }]
      }
    ],
    elementsCatalog: [
      {
        id: 'prop_long_1',
        title: 'Superconducting Void Capacitor Matrix Mk. IV',
        type: 'Property',
        fields: {
          propertySubcategory: 'augmentations',
          oneLinePitch: 'High-output void capacitor array.'
        },
        updatedAt: '2026-12-01T00:00:00.000Z'
      }
    ],
    mapsCatalog: [
      {
        id: 'map_sector_alpha',
        title: 'Amara High-Orbit Relay Platform Deck Seven (Outer Ring)',
        gridType: 'Hex',
        gridSize: 50,
        width: 2400,
        height: 1800,
        tokens: [],
        walls: [],
        objects: []
      }
    ],
    galleryModifiers: [
      {
        id: 'mod_1',
        name: 'Coronal Mass Ejection Sensor Interference Field (Tier 3)',
        category: 'environmental',
        sourceType: 'location',
        sourceName: 'Amara Corona',
        description: 'Applies -2 to sensor sweeps across outer hull decks.',
        isTemporary: true,
        remainingRounds: 4,
        targetScope: 'all',
        isActive: true,
        effects: { attackMod: 0, defenseMod: 0, metaphysicMod: 0, techMod: -2, damageMod: 0, customRuleText: '' }
      }
    ],
    publicElementsCatalog: [],
    loadPublicElements: vi.fn(async () => []),
    updateSavedElement: vi.fn(),
    batchUpdateSavedElements: vi.fn(),
    deleteSavedElement: vi.fn(),
    toggleElementVisibility: vi.fn(),
    openStory: vi.fn(),
    createNewStory: vi.fn(),
    deleteStoryProject: vi.fn(),
    addGalleryModifier: vi.fn(),
    updateGalleryModifier: vi.fn(),
    deleteGalleryModifier: vi.fn(),
    toggleGalleryModifier: vi.fn(),
    setActiveMapId: vi.fn(),
    deleteMap: vi.fn(),
    deleteSavedMap: vi.fn(),
    isStoryReadOnly: false
  },
  dbmState: {
    dbData: {
      augmentations: [
        {
          id: 'aug_long_cortex',
          name: 'Adaptive Cortex Relay Interface Implant (MK-IX Experimental)',
          summary: '+4 Initiative (stacks with Improved Init).'
        }
      ]
    },
    saveEntry: vi.fn(),
    deleteEntry: vi.fn()
  },
  folioState: {
    roster: [
      {
        id: 'folio_1',
        'character-doc-id': 'folio_1',
        'char-name': 'Cipher-Vanguard Commander Kaelen Vance-Thorne',
        'char-species': 'Human',
        'char-archetype': 'Vanguard'
      }
    ],
    personaRoster: [
      {
        id: 'folio_1',
        'character-doc-id': 'folio_1',
        'char-name': 'Cipher-Vanguard Commander Kaelen Vance-Thorne',
        'char-species': 'Human',
        'char-archetype': 'Vanguard'
      }
    ],
    publicPersonas: [],
    publicCatalog: [],
    saveCurrentToRoster: vi.fn(),
    switchRosterCharacter: vi.fn()
  }
}));

vi.mock('react-router-dom', () => ({
  useNavigate: () => hoisted.navigateMock
}));

vi.mock('react-quill-new', () => ({
  default: ({ value, onChange }) => (
    <textarea value={value || ''} onChange={(e) => onChange?.(e.target.value)} />
  )
}));

vi.mock('../../../services/audioService', () => ({
  default: { playTerminalBeep: vi.fn(), playCriticalChime: vi.fn(), playCombatHit: vi.fn() },
  AudioService: { playTerminalBeep: vi.fn(), playCriticalChime: vi.fn(), playCombatHit: vi.fn() }
}));

vi.mock('../../../context/ToastContext', () => ({
  showToast: hoisted.toastMock,
  useToast: () => ({ toast: hoisted.toastMock })
}));

vi.mock('../../../context/ConfirmContext', () => ({
  useConfirm: () => hoisted.confirmMock,
  showConfirm: hoisted.confirmMock
}));

vi.mock('../../../utils/confirmationUtils', () => ({
  confirmTypedDeletion: vi.fn(async () => true)
}));

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({ currentUser: { uid: 'uid_amara' }, isAdmin: false, userHandle: 'Lanaran' })
}));

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => hoisted.dbmState
}));

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => hoisted.folioState
}));

vi.mock('../../../context/CampaignContext', () => ({
  useStory: () => hoisted.campaignState,
  useCampaign: () => hoisted.campaignState,
  formatExportFilename: (t) => `${t || 'export'}.md`
}));

vi.mock('../../../components/StoryFoundry/ArtistHubModal', () => ({
  ArtistHubModal: () => null
}));
vi.mock('../../../components/StoryFoundry/AimeGuidanceFlyout', () => ({
  AimeGuidanceFlyout: () => null
}));
vi.mock('../../../components/StoryFoundry/FolderOrganizerModal', () => ({
  default: () => null
}));
vi.mock('../../../services/customFolderService', () => ({
  getFolders: () => [],
  getItemFolderAssignments: () => ({}),
  assignItemToFolder: vi.fn(),
  moveItemInFolder: vi.fn(),
  sortContentItems: (items) => items || [],
  FOLDERS_UPDATE_EVENT: 'tangent-folders-updated'
}));

import { ElementForge } from '../ElementForge/ElementForge';
import StoryGallery from '../StoryModule/workspaces/StoryGallery';
import ElementsTab from '../Weaver/tabs/ElementsTab';
import DashboardCatalogPanel from '../Dashboard/DashboardCatalogPanel';
import { useADEStore } from '../store/adeStore';

describe('ADE Section Catalogs — Card Name Wrapping, Scrollable Collapsible Filters & List View Toggles', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    useADEStore.getState().setActiveElementType('Property');
    useADEStore.getState().setActivePropertySubcategory('all');
  });

  afterEach(() => {
    cleanup();
  });

  it('1. ElementForge renders ONLY the wrapping asset name on card top row, puts filters inside scroll area with collapse controls, and wraps names in List/Table view', () => {
    render(<ElementForge activeType="Property" onBackToStory={vi.fn()} />);

    // Card title has its full name alone on the top row with break-words and NO line-clamp-1 or truncate
    const heading = screen.getByRole('heading', { level: 3, name: /Adaptive Cortex Relay Interface Implant/i });
    expect(heading).toHaveClass('break-words');
    expect(heading).not.toHaveClass('line-clamp-1');
    expect(heading).not.toHaveClass('truncate');

    // Sibling right beneath the heading holds labels/badges, NOT inside heading's row
    const labelsRow = heading.nextElementSibling;
    expect(labelsRow).not.toBeNull();
    expect(labelsRow).toHaveTextContent(/AUGMENTATIONS/i);
    expect(labelsRow).toHaveTextContent(/Cortex/i);

    // Source and Subcategory filter blocks are INSIDE the scrollable catalog container
    const scrollContainer = screen.getByTestId('forge-catalog-scroll');
    const sourceToggleBtn = within(scrollContainer).getByRole('button', { name: /^Source:/i });
    const subcatToggleBtn = within(scrollContainer).getByRole('button', { name: /^Property Subcategory:/i });

    expect(sourceToggleBtn).toHaveAttribute('aria-expanded', 'true');
    expect(subcatToggleBtn).toHaveAttribute('aria-expanded', 'true');
    expect(within(scrollContainer).getByRole('button', { name: /Public \/ Shared/i })).toBeInTheDocument();

    // Collapsing Source hides its pill panel and surfaces the active summary badge
    fireEvent.click(sourceToggleBtn);
    expect(sourceToggleBtn).toHaveAttribute('aria-expanded', 'false');
    expect(within(scrollContainer).queryByRole('button', { name: /Public \/ Shared/i })).not.toBeInTheDocument();
    expect(sourceToggleBtn).toHaveTextContent(/All Property/i);

    // Collapsing Property Subcategory hides its pill panel
    fireEvent.click(subcatToggleBtn);
    expect(subcatToggleBtn).toHaveAttribute('aria-expanded', 'false');
    expect(within(scrollContainer).queryByRole('button', { name: /Weaponry/i })).not.toBeInTheDocument();

    // Switching to Table/List view renders full wrapping name without max-w-[240px] truncate
    fireEvent.click(screen.getByRole('button', { name: /Table Directory View/i }));
    const nameSpan = screen.getByText('Adaptive Cortex Relay Interface Implant (MK-IX Experimental)');
    expect(nameSpan).toHaveClass('break-words');
    expect(nameSpan).not.toHaveClass('truncate');
    expect(nameSpan).not.toHaveClass('max-w-[240px]');
  });

  it('2. StoryGallery Tactical Maps & Situational Modifiers provide Card/List toggles, full wrapping card names on top row, and collapsible Modifier filter inside scroll', () => {
    render(<StoryGallery />);

    // Tactical Maps tab
    fireEvent.click(screen.getByRole('button', { name: /Tactical Maps/i }));
    const mapHeading = screen.getByRole('heading', { level: 4, name: /Amara High-Orbit Relay Platform Deck Seven/i });
    expect(mapHeading).toHaveClass('break-words');
    expect(mapHeading).not.toHaveClass('truncate');
    expect(mapHeading.nextElementSibling).toHaveTextContent(/Hex/i);

    // Toggle Maps to List view
    fireEvent.click(screen.getByRole('button', { name: /List View/i }));
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText('Amara High-Orbit Relay Platform Deck Seven (Outer Ring)')).toHaveClass('break-words');

    // Situational Modifiers tab
    fireEvent.click(screen.getByRole('button', { name: /Situational Modifiers/i }));
    const modHeading = screen.getByRole('heading', { level: 4, name: /Coronal Mass Ejection Sensor Interference Field/i });
    expect(modHeading).toHaveClass('break-words');
    expect(modHeading.nextElementSibling).toHaveTextContent(/environmental/i);
    expect(modHeading.nextElementSibling).toHaveTextContent(/Active/i);

    // Modifier category filter is inside scroll container & collapsible
    const modScroll = screen.getByTestId('gallery-modifiers-scroll');
    const modFilterBtn = within(modScroll).getByRole('button', { name: /Category Filter:/i });
    expect(modFilterBtn).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(modFilterBtn);
    expect(modFilterBtn).toHaveAttribute('aria-expanded', 'false');

    // Toggle Modifiers to List view
    fireEvent.click(screen.getByRole('button', { name: /List View/i }));
    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  it('3. Weaver ElementsTab provides Card/List toggle, collapsible scrollable category filter, Link/Unlink switch, and full wrapping card names on top row', () => {
    render(
      <ElementsTab
        activeNode={hoisted.campaignState.universeState.scenarios[0]}
        onToggleElementLink={vi.fn()}
      />
    );

    const elemHeading = screen.getByRole('heading', { level: 4, name: /Superconducting Void Capacitor Matrix Mk\. IV/i });
    expect(elemHeading).toHaveClass('break-words');
    expect(elemHeading).not.toHaveClass('truncate');
    expect(elemHeading.nextElementSibling).toHaveTextContent(/Property/i);
    expect(elemHeading.nextElementSibling).toHaveTextContent(/Linked/i);
    expect(screen.getByRole('button', { name: /^Unlink$/i })).toHaveAttribute('aria-pressed', 'true');

    const scrollArea = screen.getByTestId('weaver-elements-scroll');
    const catToggle = within(scrollArea).getByRole('button', { name: /Category Filter:/i });
    expect(catToggle).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(catToggle);
    expect(catToggle).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(screen.getByRole('button', { name: /List View/i }));
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Unlink$/i })).toHaveAttribute('aria-pressed', 'true');
  });

  it('4. DashboardCatalogPanel exposes Card/List view toggle and puts full wrapping titles on card top rows across Stories, Elements, Maps, and Folio', () => {
    render(<DashboardCatalogPanel />);

    // Stories card top row
    const storyHeading = screen.getByRole('heading', { level: 4, name: /Void Crash: Amara Orbital Crisis Telemetry Project/i });
    expect(storyHeading).toHaveClass('break-words');
    expect(storyHeading).not.toHaveClass('truncate');
    expect(storyHeading.nextElementSibling).toHaveTextContent(/Active/i);

    // Elements tab card top row + List view toggle
    fireEvent.click(screen.getByRole('button', { name: /^Elements$/i }));
    const elHeading = screen.getByRole('heading', { level: 4, name: /Superconducting Void Capacitor Matrix Mk\. IV/i });
    expect(elHeading).toHaveClass('break-words');
    expect(elHeading).not.toHaveClass('truncate');
    expect(elHeading.nextElementSibling).toHaveTextContent(/Property/i);

    // Switch DashboardCatalogPanel to List View
    const listBtn = screen.getByRole('button', { name: /List View/i });
    fireEvent.click(listBtn);
    expect(listBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Superconducting Void Capacitor Matrix Mk. IV')).toHaveClass('break-words');
  });
});
