/**
 * @file DBMWikiView.authorityBlock.test.jsx
 * @description Verifies that repeated Overview & Mechanical Authority blocks are stripped
 * from all Rule Compendium articles except 1.00 INTRODUCTION while preserving unique
 * chapter metadata, nested subheadings, and chapter-specific prose.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, fireEvent, cleanup, within } from '@testing-library/react';
import {
  DBMWikiView,
  stripMechanicalAuthorityBlock,
  formatCompendiumArticleBody
} from '../DBMWikiView.jsx';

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

describe('stripMechanicalAuthorityBlock & formatCompendiumArticleBody', () => {
  it('keeps Overview & Mechanical Authority Block intact for 1.00 INTRODUCTION regardless of match field', () => {
    const sample = [
      '# **1.00 INTRODUCTION**',
      '',
      '# **Overview & Mechanical Authority Block**',
      '',
      'Role-Playing Games (RPGs) provide a unique experience.',
      '* **Core Resolution Roll & Combat Ties:** 2d10 + Skill Rank.',
      '',
      '# **Part I — Alignment & Summary Matrix Table**',
      '| Col | Val |'
    ].join('\n');

    expect(stripMechanicalAuthorityBlock(sample, { id: 'doc-operator-1-00-introduction' })).toBe(sample);
    expect(stripMechanicalAuthorityBlock(sample, { fileName: '1.00 INTRODUCTION.md' })).toBe(sample);
    expect(stripMechanicalAuthorityBlock(sample, { name: '1.00 INTRODUCTION' })).toBe(sample);
  });

  it('strips Overview & Mechanical Authority Block from 1.00.Glossary and preserves Part I and terms', () => {
    const glossarySample = [
      '# **1.00.01 CORE SYSTEM GLOSSARY (1.00.Glossary)**',
      '',
      '* **Queue ID & Roster Tag:** Q-003',
      '',
      '# **Overview & Mechanical Authority Block**',
      '',
      'Every term defined in this glossary governs **Volume I: The Operator\'s Manual**.',
      '',
      '* **Core Resolution Roll & Combat Ties:** 2d10 vs CR.',
      '* **Personal Hindrance Cap:** +10 CP limit.',
      '',
      '# **Part I — Alignment & Summary Matrix Table (50 Canonical Terms)**',
      '',
      '| Glossary Section | Domain Scope |',
      '| Section I | Core Metrics |'
    ].join('\n');

    const stripped = formatCompendiumArticleBody(glossarySample, {
      id: 'doc-operator-1-00-glossary',
      fileName: '1.00.Glossary.md',
      name: '1.00.01 CORE SYSTEM GLOSSARY'
    });

    expect(stripped).not.toContain('Overview & Mechanical Authority Block');
    expect(stripped).not.toContain('Every term defined in this glossary');
    expect(stripped).not.toContain('Core Resolution Roll & Combat Ties');
    expect(stripped).toContain('# **1.00.01 CORE SYSTEM GLOSSARY (1.00.Glossary)**');
    expect(stripped).toContain('# **Part I — Alignment & Summary Matrix Table (50 Canonical Terms)**');
    expect(stripped).toContain('| Section I | Core Metrics |');
  });

  it('preserves Queue ID, Compendium Path, Primary Authorities Integrated (with sub-bullets), and Focus Statement in 1.04-1.07 hubs', () => {
    const originsHubSample = [
      '# **1.05 ORIGINS — MASTER PLANETARY UPBRINGING & HABITAT COMPENDIUM HUB**',
      '',
      '## **Overview & Mechanical Authority Block**',
      '',
      '* **Queue ID & Roster Classification:** Q-160 — CHAPTER HUB',
      '* **Compendium Path:** TANGENT_RP_CONSOLIDATED_COMPENDIUM/operator/1.05 ORIGINS',
      '* **Primary Authorities Integrated:**',
      '  * **Pinned Formula, Aesthetic & Creation Authorities:** [00.02](https://docs.google.com)',
      '  * **Upstream Archive Provenance:** Source A & Source B',
      '* **Focus Statement:** Master planetary environment reference.',
      '',
      '# **Canonical Mechanical Authority (Volume I: The Operator\'s Manual — LAW-01 through LAW-43):**',
      '',
      '* **Core Resolution, Combat Ties & Perception Governance:** 2d10 + Skill.',
      '  * **Critical Hit & Fumble:** Natural 20.',
      '',
      '# **Part I — Alignment & Summary Matrix Table**'
    ].join('\n');

    const stripped = stripMechanicalAuthorityBlock(originsHubSample, { id: 'doc-operator-1-05-origins' });
    expect(stripped).not.toContain('Overview & Mechanical Authority Block');
    expect(stripped).not.toContain('Canonical Mechanical Authority');
    expect(stripped).not.toContain('Core Resolution, Combat Ties');
    expect(stripped).toContain('* **Queue ID & Roster Classification:** Q-160');
    expect(stripped).toContain('* **Compendium Path:** TANGENT_RP_CONSOLIDATED_COMPENDIUM/operator/1.05 ORIGINS');
    expect(stripped).toContain('  * **Pinned Formula, Aesthetic & Creation Authorities:**');
    expect(stripped).toContain('  * **Upstream Archive Provenance:** Source A & Source B');
    expect(stripped).toContain('* **Focus Statement:** Master planetary environment reference.');
    expect(stripped).toContain('# **Part I — Alignment & Summary Matrix Table**');
  });

  it('preserves nested subheadings and unique narrative overview paragraphs', () => {
    const speciesSample = [
      '# **1.03 SPECIES**',
      '',
      '# **Overview & Mechanical Authority Block**',
      '',
      '* Every species profile is governed by these laws:',
      '  * **Core Resolution:** 2d10.',
      '',
      '## **1.03 Species Catalog Overview & Straight-CP Package Valuation Rules**',
      '',
      'Player Operators can choose from 83 playable species.'
    ].join('\n');

    const strippedSpecies = stripMechanicalAuthorityBlock(speciesSample, { id: 'doc-operator-1-03-species' });
    expect(strippedSpecies).not.toContain('Overview & Mechanical Authority Block');
    expect(strippedSpecies).toContain('## **1.03 Species Catalog Overview & Straight-CP Package Valuation Rules**');
    expect(strippedSpecies).toContain('Player Operators can choose from 83 playable species.');

    const combatSample = [
      '# **3.00 COMBAT**',
      '',
      '## **Overview & Mechanical Authority Block**',
      '',
      '* **Core 2d10 Resolution:** 2d10.',
      '',
      'The Tangent combat system employs a deterministic, bell-curved **2d10 resolution engine**.',
      '',
      '# **1. Core Combat Mechanics**'
    ].join('\n');

    const strippedCombat = stripMechanicalAuthorityBlock(combatSample, { id: 'doc-operator-3-00-combat' });
    expect(strippedCombat).not.toContain('Overview & Mechanical Authority Block');
    expect(strippedCombat).not.toContain('Core 2d10 Resolution');
    expect(strippedCombat).toContain('The Tangent combat system employs a deterministic, bell-curved **2d10 resolution engine**.');
    expect(strippedCombat).toContain('# **1. Core Combat Mechanics**');
  });

  it('strips Architect matrix variants and non-bullet bold law lines while returning unaffected docs byte-for-byte unchanged', () => {
    const archCharSample = [
      '# **99. MODULAR CHARACTER MATRIX**',
      '',
      '## **Overview & Mechanical Authority Block**',
      '',
      '**Core Resolution Engine, Combat Ties, Criticals & Fumbles (LAW-02 & LAW-06):** All skill checks resolve via 2d10.',
      '**Character Point (CP) Economy & 80-CP Archetype Chassis:** 150 CP budget.',
      '',
      '# **PHASE I: COMPREHENSIVE CONSTRUCTION PROTOCOL**'
    ].join('\n');

    const strippedArch = stripMechanicalAuthorityBlock(archCharSample, { id: 'doc-architect-99-modular-character-matrix' });
    expect(strippedArch).not.toContain('Overview & Mechanical Authority Block');
    expect(strippedArch).not.toContain('Core Resolution Engine, Combat Ties');
    expect(strippedArch).toContain('# **PHASE I: COMPREHENSIVE CONSTRUCTION PROTOCOL**');

    const readmeSample = [
      '# **00.00 README**',
      '',
      '## **II. Core System Axioms & Mechanical Authority Block (LAW-01 Through LAW-58)**',
      '',
      'Every document across operator/ enforces these laws:',
      '* **Core Resolution Roll:** 2d10.',
      '',
      '### **The Six Primary Attributes & Saving Throws**',
      '| Attribute | Save |'
    ].join('\n');

    const strippedReadme = stripMechanicalAuthorityBlock(readmeSample, { id: 'doc-architect-00-00-readme' });
    expect(strippedReadme).not.toContain('Core System Axioms & Mechanical Authority Block');
    expect(strippedReadme).toContain('### **The Six Primary Attributes & Saving Throws**');

    const untouched = '# **1.02.01 Vanguard**\n\n\nCustom spacing preserved.  \n';
    expect(stripMechanicalAuthorityBlock(untouched, { id: 'doc-operator-1-02-vanguard' })).toBe(untouched);
  });
});

describe('compendiumSeed.json — Real-Dataset Authority Block Audit', () => {
  const seed = JSON.parse(fs.readFileSync(SEED_PATH, 'utf8'));

  it('keeps 1.00 INTRODUCTION unchanged and strips Mechanical Authority blocks from all other 309 articles (37 changed)', () => {
    const intro = seed.find((a) => a.id === 'doc-operator-1-00-introduction');
    expect(intro).toBeTruthy();
    expect(intro.description).toContain('# ***OVERVIEW & MECHANICAL AUTHORITY BLOCK***');
    expect(stripMechanicalAuthorityBlock(intro.description, intro)).toBe(intro.description);

    let changedCount = 0;
    const remainingHeadings = [];

    for (const article of seed) {
      const before = article.description || '';
      const after = stripMechanicalAuthorityBlock(before, article);
      if (before !== after) {
        changedCount++;
      }
      if (article.id !== 'doc-operator-1-00-introduction') {
        const leftover = after
          .split(/\r?\n/)
          .filter((l) => /^#{1,6}\s+.*(?:overview\s*(?:&|and)\s*mechanical authority|mechanical authority\s*(?:&|and)\s*canonical rules|core system axioms\s*(?:&|and)\s*mechanical authority|canonical mechanical authority)/i.test(l));
        if (leftover.length > 0) {
          remainingHeadings.push({ id: article.id, leftover });
        }
      }
    }

    expect(remainingHeadings).toEqual([]);
    expect(changedCount).toBe(37);
  });

  it('preserves unique chapter metadata, subheadings, and intro prose across all key Operator and Architect hubs', () => {
    const expectations = [
      { id: 'doc-operator-1-00-glossary', mustContain: ['# ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE (50 CANONICAL TERMS)***', '| Core Roll | Resolution |'] },
      { id: 'doc-operator-1-03-species', mustContain: ['## ***1.03 SPECIES CATALOG OVERVIEW & STRAIGHT-CP PACKAGE VALUATION RULES***', 'Player Operators can choose from 83 playable species'] },
      { id: 'doc-operator-1-04-factions', mustContain: ['* **Queue ID & Roster Classification:**', '* **Primary Authorities Integrated:**', '* **Focus Statement:**', '## ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE***'] },
      { id: 'doc-operator-1-05-origins', mustContain: ['* **Queue ID & Roster Classification:**', '* **Primary Authorities Integrated:**', '* **Focus Statement:**', '# ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE***'] },
      { id: 'doc-operator-1-06-occupations', mustContain: ['Queue ID & Roster Classification:', '* **Primary Authorities Integrated:**', '* **Focus Statement:**', '# ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE***'] },
      { id: 'doc-operator-1-07-skills', mustContain: ['* **Queue ID & Roster Classification:**', '* **Primary Authorities Integrated:**', '* **Focus Statement:**', '# ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE***'] },
      { id: 'doc-operator-3-00-combat', mustContain: ['The Tangent combat system employs a deterministic, bell-curved **2d10 resolution engine**', 'Character skills stand at the center of Tangent\'s combat architecture'] },
      { id: 'doc-architect-00-00-gm-guidelines', mustContain: ['The **Architect** (Game Master) arbitrates the physical, economic, and metaphysical laws of the Tangent universe'] },
      { id: 'doc-architect-00-00-master-codex-index', mustContain: ['**Tangent SF RP** is a deterministic, modular science-fantasy tabletop role-playing system', '## ***THE SIX PRIMARY ATTRIBUTES & SAVING THROWS***'] },
      { id: 'doc-architect-00-00-readme', mustContain: ['## ***THE SIX PRIMARY ATTRIBUTES & SAVING THROWS***', '# ***III. COMPLETE SYNCHRONIZED COMPENDIUM DIRECTORY & REPOSITORY ARCHITECTURE'] },
      { id: 'doc-architect-00-01-bastion-system-prompt-routing-manifest', mustContain: ['**BASTION** serves as the deterministic rules arbiter', '# ***PART I — DUAL-ARCHIVE ALIGNMENT & SUMMARY ROUTING MATRIX'] },
      { id: 'doc-architect-99-modular-companion-matrix', mustContain: ['In the Tangent universe, a **Companion** is far more than a mascot or cosmetic pet'] }
    ];

    for (const { id, mustContain } of expectations) {
      const article = seed.find((a) => a.id === id);
      expect(article, `Missing seed article ${id}`).toBeTruthy();
      const formatted = formatCompendiumArticleBody(article.description, article);
      for (const snippet of mustContain) {
        expect(formatted, `${id} missing expected snippet: ${snippet}`).toContain(snippet);
      }
    }
  });
});

describe('DBMWikiView — Component Rendering & Search Filtering', () => {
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

  const MOCK_ARTICLES = [
    {
      id: 'doc-operator-1-00-introduction',
      name: '1.00 INTRODUCTION',
      fileName: '1.00 INTRODUCTION.md',
      parent: '1.00 OPERATOR CORE RULES (SOURCE OF TRUTH)',
      perspective: 'operator',
      isMasterDoc: true,
      order: 1,
      description: [
        '# **1.00 INTRODUCTION**',
        '',
        '# **Overview & Mechanical Authority Block**',
        '',
        'UNIQUE_AUTHORITY_PHRASE_ALPHA governs all modules.',
        '',
        '# **Part I — Alignment & Summary Matrix Table**',
        '',
        'Intro summary matrix content.'
      ].join('\n')
    },
    {
      id: 'doc-operator-1-00-glossary',
      name: '1.00.01 CORE SYSTEM GLOSSARY',
      fileName: '1.00.Glossary.md',
      parent: 'doc-operator-1-00-introduction',
      perspective: 'operator',
      isMasterDoc: false,
      order: 2,
      description: [
        '# **1.00.01 CORE SYSTEM GLOSSARY**',
        '',
        '# **Overview & Mechanical Authority Block**',
        '',
        '* **Core Resolution Roll:** UNIQUE_AUTHORITY_PHRASE_ALPHA applies here too.',
        '',
        '# **Part I — Alignment & Summary Matrix Table (50 Canonical Terms)**',
        '',
        'Glossary canonical terms table.'
      ].join('\n')
    }
  ];

  it('shows Overview & Mechanical Authority Block in 1.00 INTRODUCTION, hides it in 1.00.Glossary, and excludes stripped text from search', () => {
    const { container } = render(
      <DBMWikiView
        currentConfig={{ label: 'Rules Compendium' }}
        handleCreateNew={vi.fn()}
        currentItems={MOCK_ARTICLES}
        handleOpenItem={vi.fn()}
        isAdmin={false}
        handleDeleteEntry={vi.fn()}
        handleDuplicateEntry={vi.fn()}
      />
    );

    const mainPane = container.querySelector('main');
    expect(mainPane).toBeTruthy();

    // Default active article is 1.00 INTRODUCTION -> block is visible
    expect(mainPane.textContent).toContain('Overview & Mechanical Authority Block');
    expect(mainPane.textContent).toContain('UNIQUE_AUTHORITY_PHRASE_ALPHA');

    // Expand 1.00 INTRODUCTION sub-articles and switch to 1.00.Glossary via sidebar -> block is removed, Part I remains
    const asides = container.querySelectorAll('aside');
    const drawer = asides[asides.length - 1];
    fireEvent.click(within(drawer).getByRole('button', { name: 'Expand Sub-Articles' }));
    fireEvent.click(within(drawer).getByText('1.00.01 CORE SYSTEM GLOSSARY'));

    expect(mainPane.textContent).not.toContain('Overview & Mechanical Authority Block');
    expect(mainPane.textContent).not.toContain('UNIQUE_AUTHORITY_PHRASE_ALPHA');
    expect(mainPane.textContent).toContain('Part I — Alignment & Summary Matrix Table (50 Canonical Terms)');
    expect(mainPane.textContent).toContain('Glossary canonical terms table.');

    // Searching for text only present inside the authority block matches 1.00 INTRODUCTION only
    const searchInput = within(drawer).getByPlaceholderText(/Search \d+ Operator articles/i);
    fireEvent.change(searchInput, { target: { value: 'UNIQUE_AUTHORITY_PHRASE_ALPHA' } });

    expect(within(drawer).queryByText('1.00 INTRODUCTION')).toBeTruthy();
    expect(within(drawer).queryByText('1.00.01 CORE SYSTEM GLOSSARY')).toBeNull();
  });
});
