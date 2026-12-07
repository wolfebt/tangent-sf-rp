/**
 * @file DBMWikiView.sections.test.jsx
 * @description Verifies the 4-section Rules Compendium rail & drawer architecture:
 *   Operator (bold silver), Architect (bold gold), Gazetteer (bold blue, Atlas & Bestiary),
 *   and Gear (bold green, premade equipment/tech catalogs), plus bottom User Guide.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react';
import { DBMWikiView } from '../DBMWikiView.jsx';

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => ({})
}));

vi.mock('../../../context/ConfirmContext', () => ({
  useConfirm: () => vi.fn(async () => true)
}));

vi.mock('../../../context/ToastContext', () => ({
  showToast: vi.fn()
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn()
  }
}));

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SEED_PATH = path.resolve(__dirname, '../../../data/compendiumSeed.json');
const REAL_SEED = JSON.parse(fs.readFileSync(SEED_PATH, 'utf8'));

describe('DBMWikiView — 4-Section Compendium (Operator, Architect, Gazetteer, Gear)', () => {
  beforeEach(() => {
    try {
      localStorage.clear();
      localStorage.setItem('compendium_active_tab', 'operator');
      localStorage.setItem('compendium_rail_drawer_open', 'true');
    } catch {}
    vi.stubGlobal('requestAnimationFrame', (cb) => {
      cb(0);
      return 1;
    });
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  const renderRealCompendium = () => {
    const utils = render(
      <DBMWikiView
        currentConfig={{ label: 'Rules Compendium' }}
        handleCreateNew={vi.fn()}
        currentItems={REAL_SEED}
        handleOpenItem={vi.fn()}
        isAdmin={false}
        handleDeleteEntry={vi.fn()}
        handleDuplicateEntry={vi.fn()}
      />
    );
    const asides = utils.container.querySelectorAll('aside');
    const rail = asides[0];
    const drawer = asides[asides.length - 1];
    const mainPane = utils.container.querySelector('main');
    return { ...utils, rail, drawer, mainPane };
  };

  it('renders all 4 section rail buttons + User Guide and applies bold silver, gold, blue, and green titles', () => {
    const { rail, drawer } = renderRealCompendium();

    const operBtn = within(rail).getByRole('button', { name: 'Operator Rules' });
    const archBtn = within(rail).getByRole('button', { name: 'Architect Matrices' });
    const gazBtn = within(rail).getByRole('button', { name: 'Gazetteer (Atlas & Bestiary)' });
    const gearBtn = within(rail).getByRole('button', { name: 'Gear Catalogs' });
    const guideBtn = within(rail).getByRole('button', { name: 'Comprehensive User Guide' });

    expect(operBtn).toBeTruthy();
    expect(archBtn).toBeTruthy();
    expect(gazBtn).toBeTruthy();
    expect(gearBtn).toBeTruthy();
    expect(guideBtn).toBeTruthy();

    // Operator active: bold silver header
    const operHeader = within(drawer).getAllByText('OPERATOR')[0];
    expect(operHeader.className).toContain('text-slate-200');
    expect(operHeader.className).toContain('font-extrabold');

    // Architect active: bold gold header
    fireEvent.click(archBtn);
    const archHeader = within(drawer).getAllByText('ARCHITECT')[0];
    expect(archHeader.className).toContain('text-amber-300');
    expect(archHeader.className).toContain('font-extrabold');

    // Gazetteer active: bold blue header
    fireEvent.click(gazBtn);
    const gazHeader = within(drawer).getAllByText('GAZETTEER')[0];
    expect(gazHeader.className).toContain('text-blue-400');
    expect(gazHeader.className).toContain('font-extrabold');

    // Gear active: bold green header
    fireEvent.click(gearBtn);
    const gearHeader = within(drawer).getAllByText('GEAR')[0];
    expect(gearHeader.className).toContain('text-emerald-400');
    expect(gearHeader.className).toContain('font-extrabold');
  });

  it('displays collapsible Atlas and Bestiary subsections under Gazetteer with all premade world & creature catalogs', () => {
    const { rail, drawer, mainPane } = renderRealCompendium();
    fireEvent.click(within(rail).getByRole('button', { name: 'Gazetteer (Atlas & Bestiary)' }));

    expect(within(drawer).getByText('Atlas')).toBeTruthy();
    expect(within(drawer).getByText('Bestiary')).toBeTruthy();

    expect(within(drawer).getByText('Star Atlas & Gazetteer')).toBeTruthy();
    expect(within(drawer).getByText('Bestiary & Xenofauna')).toBeTruthy();
    expect(within(drawer).getByText('Dragons Codex')).toBeTruthy();
    expect(within(drawer).getByText('Cosmic Entities')).toBeTruthy();

    // Clicking a Gazetteer item displays it in main pane with Gazetteer / Bestiary breadcrumb
    fireEvent.click(within(drawer).getByText('Bestiary & Xenofauna'));
    expect(within(mainPane).getAllByRole('heading', { level: 1 })[0].textContent).toContain('Bestiary & Xenofauna');
    expect(screen.getByText(/Article \d+ of 4 \(Gazetteer\)/i)).toBeTruthy();

    // Collapse Bestiary subsection
    const bestiaryToggle = within(drawer).getByText('Bestiary').closest('button');
    fireEvent.click(bestiaryToggle);
    expect(within(drawer).queryByText('Dragons Codex')).toBeNull();
    // Re-expand
    fireEvent.click(bestiaryToggle);
    expect(within(drawer).getByText('Dragons Codex')).toBeTruthy();
  });

  it('displays collapsible Gear subsections with all 14 premade asset catalogs and keeps design Forge Protocols in Architect', () => {
    const { rail, drawer } = renderRealCompendium();
    fireEvent.click(within(rail).getByRole('button', { name: 'Gear Catalogs' }));

    for (const subTitle of ['Augmentations', 'Equipment', 'Weapons', 'Armor', 'Mecha & Vehicles', 'Architecture']) {
      expect(within(drawer).getByText(subTitle)).toBeTruthy();
    }

    // Premade catalogs present (including Biotech & Meta-Tech)
    expect(within(drawer).getByText('Augmentations: Biological (Biotech)')).toBeTruthy();
    expect(within(drawer).getByText('Augmentations: Metaphysical (Meta-Tech)')).toBeTruthy();
    expect(within(drawer).getByText('Master Weapons & Ammunition Catalog')).toBeTruthy();
    expect(within(drawer).getByText('Personal Armor, Field Generators & Shields')).toBeTruthy();
    expect(within(drawer).getByText('Mecha & Vehicles I: Personal Mobility, Civilian & Utility')).toBeTruthy();
    expect(within(drawer).getByText('Architecture: Building Exemplars & Cultural Skins')).toBeTruthy();

    // Design/Forge rules are NOT moved into Gear
    expect(within(drawer).queryByText(/Forge Protocol/i)).toBeNull();
    expect(within(drawer).queryByText(/Weaponry: Forge Protocol/i)).toBeNull();
  });

  it('supports cross-tab search switch buttons and cross-link auto-switching into Gazetteer and Gear', () => {
    const { drawer, mainPane } = renderRealCompendium();

    // Search for "Dragons Codex" while on Operator tab -> offers Switch to Gazetteer
    const searchInput = within(drawer).getByPlaceholderText(/Search \d+ Operator articles/i);
    fireEvent.change(searchInput, { target: { value: 'Dragons Codex' } });
    const switchGaz = within(drawer).getByRole('button', { name: /Switch to Gazetteer/i });
    fireEvent.click(switchGaz);

    expect(within(drawer).getAllByText('GAZETTEER').length).toBeGreaterThanOrEqual(1);
    fireEvent.click(within(drawer).getByText('Dragons Codex'));
    expect(within(mainPane).getAllByRole('heading', { level: 1 })[0].textContent).toContain('Dragons Codex');

    // Clear search and test cross-link from 2.00 ECONOMATRIX -> Armor (Gear)
    fireEvent.change(within(drawer).getByPlaceholderText(/Search \d+ Gazetteer articles/i), { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: 'Operator Rules' }));
    fireEvent.click(within(drawer).getByText('2.00 ECONOMATRIX'));
    const armorCrossLink = within(mainPane).getAllByRole('button', { name: /2\.00\.Armor/i })[0];
    fireEvent.click(armorCrossLink);

    expect(within(drawer).getAllByText('GEAR').length).toBeGreaterThanOrEqual(1);
    expect(within(mainPane).getAllByRole('heading', { level: 1 })[0].textContent).toContain('Personal Armor, Field Generators & Shields');
  });
});
