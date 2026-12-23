/**
 * @file cortexCatalogFullNames.test.jsx
 * @description Regression suite verifying Cortex catalog list/table and card views
 * display complete, untruncated asset and category names without ellipsis clipping.
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  dbmState: {
    dbData: {},
    saveEntry: vi.fn(),
    deleteEntry: vi.fn()
  }
}));

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => hoisted.dbmState,
  useDBMCatalog: () => hoisted.dbmState,
  useDBMSync: () => hoisted.dbmState
}));

vi.mock('../../../context/ConfirmContext', () => ({
  useConfirm: () => vi.fn(async () => true)
}));

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({ isAdmin: true })
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn(),
    playCriticalChime: vi.fn()
  }
}));

vi.mock('../../../firebase', () => ({
  db: {},
  auth: {}
}));

vi.mock('firebase/firestore', () => ({
  collection: vi.fn(),
  getDocs: vi.fn(async () => ({ empty: true, docs: [] })),
  setDoc: vi.fn(),
  doc: vi.fn(),
  onSnapshot: vi.fn(() => () => {})
}));

vi.mock('../../../pages/Codex/CodexAiSynthesizerModal', () => ({
  CodexAiSynthesizerModal: () => null
}));

vi.mock('../../../pages/Codex/CodexIngestionModal', () => ({
  CodexIngestionModal: () => null
}));

vi.mock('../DBMItemModal', () => ({
  DBMItemModal: () => null
}));

vi.mock('../../Folio/shared/FolioTooltip', () => ({
  default: ({ children }) => <>{children}</>
}));

import { DBMLandingView } from '../DBMLandingView';
import { DBMTableView } from '../DBMTableView';
import { UnifiedRelationalSelectorModal } from '../UnifiedRelationalSelectorModal';
import { UniversalCatalogModal } from '../../UI/UniversalCatalogModal';
import { CodexDatasetDashboard } from '../../../pages/Codex/CodexDatasetDashboard';
import { categoryConfig } from '../categoryConfig';

const assertFullWrappingName = (el) => {
  expect(el).toBeInTheDocument();
  expect(el).not.toHaveClass('truncate');
  expect(el).not.toHaveClass('line-clamp-1');
  expect(el).not.toHaveClass('whitespace-nowrap');
  expect(el.className).toMatch(/whitespace-normal|break-words/);
};

describe('Cortex catalogs display full untruncated names in list and card views', () => {
  beforeEach(() => {
    try {
      localStorage.clear();
    } catch {}
    vi.stubGlobal('requestAnimationFrame', (cb) => {
      cb(0);
      return 1;
    });
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
    vi.stubGlobal('ResizeObserver', class {
      observe() {}
      unobserve() {}
      disconnect() {}
    });
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('DBMLandingView displays full category titles without truncation for metaphysics and personal_property', () => {
    const { rerender } = render(
      <DBMLandingView
        parentKey="metaphysics"
        onNavigateToSubItem={vi.fn()}
        dbData={{
          invocations: new Array(133).fill({ id: 'inv' }),
          special_abilities: [{ id: 'sa_1' }]
        }}
      />
    );

    ['INVOCATIONS', 'SPECIAL ABILITIES'].forEach((label) => {
      const heading = screen.getByRole('heading', { name: label });
      assertFullWrappingName(heading);
    });

    rerender(
      <DBMLandingView
        parentKey="personal_property"
        onNavigateToSubItem={vi.fn()}
        dbData={{
          weaponry: new Array(106).fill({ id: 'w' }),
          armoring: new Array(52).fill({ id: 'a' }),
          augmentations: new Array(208).fill({ id: 'aug' }),
          architecture: new Array(20).fill({ id: 'arch' })
        }}
      />
    );

    ['Weaponry', 'Armoring', 'AUGMENTATIONS', 'Architecture'].forEach((label) => {
      const heading = screen.getByRole('heading', { name: label });
      assertFullWrappingName(heading);
    });
  });

  it('DBMTableView displays full names in standard table rows (<= 50 items) with default and hidden build_cost columns', () => {
    const longFactionName = 'Aeld Providence: Overview of the Five Factional Schisms';
    const items = [
      {
        id: 'fac_aeld',
        name: longFactionName,
        classification: 'Macro-Polity',
        description: 'Canonical faction overview.'
      }
    ];

    const { rerender } = render(
      <DBMTableView
        currentConfig={categoryConfig.factions}
        currentKey="factions"
        filteredItems={items}
        currentItems={items}
        dbData={{ factions: items }}
      />
    );

    let nameSpan = screen.getByText(longFactionName);
    assertFullWrappingName(nameSpan);
    expect(nameSpan.closest('td')).not.toHaveClass('truncate');
    expect(nameSpan.closest('tr')).not.toHaveClass('h-[44px]');

    // Also verify when build_cost column is removed from localStorage so inline badge renders beneath name
    localStorage.setItem('dbm_cols_factions', JSON.stringify(['name', 'classification']));
    rerender(
      <DBMTableView
        currentConfig={categoryConfig.factions}
        currentKey="factions"
        filteredItems={items}
        currentItems={items}
        dbData={{ factions: items }}
      />
    );

    nameSpan = screen.getByText(longFactionName);
    assertFullWrappingName(nameSpan);
    expect(nameSpan.parentElement).not.toHaveClass('truncate');
  });

  it('DBMTableView displays full names in virtualized list rows (> 50 items)', () => {
    const longAugName = 'Full Body Conversion: Industrial / Combat (Heavy)';
    const items = Array.from({ length: 60 }, (_, idx) => ({
      id: `aug_${idx}`,
      name: idx === 0 ? longAugName : `Standard Augmentation Unit ${idx}`,
      type: 'Cyberware',
      tech_level: 4,
      description: 'Augmentation unit.'
    }));

    render(
      <DBMTableView
        currentConfig={categoryConfig.augmentations}
        currentKey="augmentations"
        filteredItems={items}
        currentItems={items}
        dbData={{ augmentations: items }}
      />
    );

    const nameSpan = screen.getByText(longAugName);
    assertFullWrappingName(nameSpan);
    expect(nameSpan.parentElement).not.toHaveClass('truncate');
    expect(nameSpan.parentElement.parentElement).not.toHaveClass('h-[44px]');
  });

  it('UnifiedRelationalSelectorModal displays full names in both cards and table views', () => {
    const longName = 'Mekan Living-Machine, Mech Link & Repair Trance Suite';
    const dbData = {
      gear: [
        {
          id: 'gear_long_1',
          name: longName,
          type: 'Field Gear',
          description: 'Integrated diagnostic suite.'
        }
      ]
    };

    localStorage.setItem('tangent_catalog_view_mode', 'cards');
    render(
      <UnifiedRelationalSelectorModal
        isOpen={true}
        onClose={vi.fn()}
        sourceCollection="gear"
        fieldKey="gear"
        dbData={dbData}
        onSelect={vi.fn()}
      />
    );

    const cardTitleText = screen.getByText(longName);
    assertFullWrappingName(cardTitleText.parentElement);

    fireEvent.click(screen.getByTitle('Clean Table Listing View'));
    const tableCell = screen.getByText(longName).closest('td');
    assertFullWrappingName(tableCell);
  });

  it('UniversalCatalogModal displays full names in both cards and table views', () => {
    const longItemName = 'Special Payload Ammunition Clip (AP / Incendiary / Cryo / EMP)';
    const propItems = [
      {
        id: 'ammo_long_1',
        name: longItemName,
        category: 'Ordnance',
        tech_level: 3,
        cost: 250,
        description: 'Multi-spectrum payload magazine.'
      }
    ];

    localStorage.setItem('tangent_catalog_view_mode', 'cards');
    render(
      <UniversalCatalogModal
        isOpen={true}
        onClose={vi.fn()}
        title="Equipment"
        collectionKey="gear"
        propItems={propItems}
        items={propItems}
        onSelectItem={vi.fn()}
      />
    );

    const cardHeading = screen.getByRole('heading', { name: longItemName });
    assertFullWrappingName(cardHeading);

    fireEvent.click(screen.getByTitle('Clean Table Listing View'));
    const tableNameSpan = screen.getByText(longItemName);
    assertFullWrappingName(tableNameSpan);
  });

  it('CodexDatasetDashboard displays full names in both cards and table views', () => {
    const longBlueprintName = 'Composite Combat Shell (Entari/Syndicate) Heavy Carapace Mk-IV';
    const matrix = {
      id: 'armoring',
      name: 'Armoring',
      code: 'ARM'
    };
    const records = [
      {
        id: 'arm_long_1',
        name: longBlueprintName,
        tl: 4,
        type: 'Power Armor',
        cost: 12000,
        craft_dc: 22,
        description: 'Heavy carapace system.'
      }
    ];

    render(
      <CodexDatasetDashboard
        matrix={matrix}
        records={records}
        onOpenBuilder={vi.fn()}
        onEditItem={vi.fn()}
        onDuplicateItem={vi.fn()}
        onDeleteItem={vi.fn()}
      />
    );

    const cardHeading = screen.getByRole('heading', { name: longBlueprintName });
    assertFullWrappingName(cardHeading);

    fireEvent.click(screen.getByTitle('Clean Data Table View'));
    const tableCell = screen.getByText(longBlueprintName).closest('td');
    assertFullWrappingName(tableCell);
  });
});
