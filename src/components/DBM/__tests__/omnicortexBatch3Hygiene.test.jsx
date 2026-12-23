/**
 * @file omnicortexBatch3Hygiene.test.jsx
 * @description Batch 3 hygiene & decomposition tests verifying:
 *  - mergeSeedsWithDocs ambiguousSeedNames guard prevents cross-contamination between duplicate-named records
 *  - AttributeModifiersSelector & SkillBonusesSelector preserve multi-word modifier names
 *  - UniversalModifiersWidget defaults target to 'Wealth Score' when switching to wealth
 *  - DBMTableView renders rows with data-context-entity-id matching record IDs
 *  - All re-exported public symbols from the 4 decomposed UI monoliths remain defined
 */

import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';

vi.mock('../../../firebase', () => ({
  db: null,
  auth: { currentUser: null },
  isFirestoreQuotaExhausted: () => false,
  handleFirestoreQuotaError: vi.fn()
}));

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => ({ dbData: {} }),
  useDBMCatalog: () => ({ dbData: {} }),
  useDBMSync: () => ({})
}));

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => ({})
}));

vi.mock('../../../context/CampaignContext', () => ({
  useStory: () => ({})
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
    playTerminalBeep: vi.fn()
  }
}));

import { mergeSeedsWithDocs } from '../../../utils/omnicortexPersistence.js';
import { AttributeModifiersSelector, SkillBonusesSelector } from '../widgets/OmnicortexFieldSelector.jsx';
import { UniversalModifiersWidget } from '../widgets/UniversalModifiersWidget.jsx';
import { DBMTableView, CATEGORY_TO_CODEX_MATRIX } from '../DBMTableView.jsx';
import {
  stripDiscrepancyLedger,
  isIntroductionArticle,
  stripMechanicalAuthorityBlock,
  formatCompendiumArticleBody,
  resolveCompendiumHref,
  resolveArticleSection
} from '../DBMWikiView.jsx';
import { StudioTransferBar, GENERAL_SPECS_FIELDS, omnicortexMarkdownComponents } from '../../Codex/AssetStudio.jsx';
import {
  getBasicMovementDescription,
  getMovementPaces,
  GENETICS_NAV_ITEMS,
  normalizeSpeciesSize,
  normalizeSpeciesType,
  normalizeSpeciesBudget,
  isSpeciesTraitIdentifier,
  isCanonicalFeatureIdentifier,
  calculateSpeciesState,
  GeneticsNavRail
} from '../../../pages/Codex/components/SpeciesTraitSelector.jsx';

describe('OmniCortex Batch 3 — Hygiene & Monolith Decomposition', () => {
  afterEach(() => {
    cleanup();
  });

  it('prevents duplicate-named seed records from overwriting or cross-contaminating each other', () => {
    // Use real duplicate-named trait pair if present, or verify ambiguous names resolve only by exact ID
    const docs = [
      { id: 'trait-adaptability', name: 'Adaptability', body: 'Origin body text' },
      { id: 'custom-adaptability-copy', name: 'Adaptability', body: 'Custom copy body text' }
    ];
    const merged = mergeSeedsWithDocs(docs, 'traits', new Set());
    const customCopy = merged.find(i => i.id === 'custom-adaptability-copy');
    expect(customCopy).toBeTruthy();
    expect(customCopy.body).toBe('Custom copy body text');
  });

  it('parses multi-word attribute and skill modifier strings without space truncation', () => {
    render(
      <div>
        <AttributeModifiersSelector
          value={['Strength -1', 'Mental Focus +2']}
          isEditMode={false}
        />
        <SkillBonusesSelector
          value={['Sense Motive +2', 'Animal Handling (+3)']}
          isEditMode={false}
        />
      </div>
    );

    expect(screen.getByText('Strength')).toBeTruthy();
    expect(screen.getByText('-1')).toBeTruthy();
    expect(screen.getByText('Mental Focus')).toBeTruthy();
    expect(screen.getByText('Sense Motive')).toBeTruthy();
    expect(screen.getByText('Animal Handling')).toBeTruthy();
    expect(screen.getByText('+3')).toBeTruthy();
  });

  it('defaults UniversalModifiersWidget wealth target to Wealth Score and adds valid entry', () => {
    const onChange = vi.fn();
    render(<UniversalModifiersWidget value={[]} onChange={onChange} isEditMode={true} />);

    const typeSelect = screen.getByDisplayValue('⚡ Attribute');
    fireEvent.change(typeSelect, { target: { value: 'wealth' } });

    const addBtn = screen.getByRole('button', { name: /Add/i });
    fireEvent.click(addBtn);

    expect(onChange).toHaveBeenCalledTimes(1);
    const added = onChange.mock.calls[0][0];
    expect(added[0].type).toBe('wealth');
    expect(added[0].target).toBe('Wealth Score');
  });

  it('renders data-context-entity-id on DBMTableView rows', () => {
    if (typeof globalThis.ResizeObserver === 'undefined') {
      globalThis.ResizeObserver = class {
        observe() {}
        unobserve() {}
        disconnect() {}
      };
    }

    const { container } = render(
      <DBMTableView
        currentConfig={{ label: 'WEAPONRY', directory_columns: ['name', 'damage'] }}
        currentKey="weaponry"
        filteredItems={[{ id: 'wpn-rail-1', name: 'Arc Railgun', damage: '3d8' }]}
        currentItems={[{ id: 'wpn-rail-1', name: 'Arc Railgun', damage: '3d8' }]}
        isAdmin={false}
      />
    );

    const row = container.querySelector('[data-context-entity-id="wpn-rail-1"]');
    expect(row).toBeTruthy();
    expect(row.getAttribute('data-context-entity-type')).toBe('cortex-entry');
  });

  it('preserves all re-exported public symbols from decomposed monoliths', () => {
    expect(typeof stripDiscrepancyLedger).toBe('function');
    expect(typeof isIntroductionArticle).toBe('function');
    expect(typeof stripMechanicalAuthorityBlock).toBe('function');
    expect(typeof formatCompendiumArticleBody).toBe('function');
    expect(typeof resolveCompendiumHref).toBe('function');
    expect(typeof resolveArticleSection).toBe('function');
    expect(CATEGORY_TO_CODEX_MATRIX.weaponry).toBe('weaponry');
    expect(typeof StudioTransferBar).toBe('function');
    expect(Array.isArray(GENERAL_SPECS_FIELDS)).toBe(true);
    expect(typeof omnicortexMarkdownComponents).toBe('object');
    expect(typeof getBasicMovementDescription).toBe('function');
    expect(typeof getMovementPaces).toBe('function');
    expect(Array.isArray(GENETICS_NAV_ITEMS)).toBe(true);
    expect(typeof normalizeSpeciesSize).toBe('function');
    expect(typeof normalizeSpeciesType).toBe('function');
    expect(typeof normalizeSpeciesBudget).toBe('function');
    expect(typeof isSpeciesTraitIdentifier).toBe('function');
    expect(typeof isCanonicalFeatureIdentifier).toBe('function');
    expect(typeof calculateSpeciesState).toBe('function');
    expect(typeof GeneticsNavRail).toBe('function');
  });
});
