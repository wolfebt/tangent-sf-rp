import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import {
  normalizeTraitName,
  extractNameList,
  formatList,
  formatTraitsList,
  getSkillTrainingStatus,
  getFeatureAcquiredStatus,
  getDisadvantageActiveStatus
} from '../utils/identityStatusHelpers';
import PrintFolio from '../print/PrintFolio';
import { FolioSidebar } from '../FolioSidebar';

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => ({
    computedModifiers: { skillMods: {} },
    getAttrTotal: (key) => (key === 'attr-agility' ? 3 : key === 'attr-stamina' ? 2 : 0),
    getSkillBreakdown: null
  })
}));

vi.mock('../../../context/folio/FolioStatsContext', () => ({
  useFolioStats: () => ({
    computedModifiers: { skillMods: {} },
    getAttrTotal: (key) => (key === 'attr-agility' ? 3 : key === 'attr-stamina' ? 2 : 0),
    getSkillBreakdown: null
  })
}));

vi.mock('../../../context/folio/FolioIdentityContext', () => ({
  useFolioIdentity: () => ({
    isLocked: false,
    isPlayerOverride: false
  })
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: { playTerminalBeep: vi.fn() }
}));

describe('Track D — Parity, Context Stability & Monolith Decomposition', () => {
  it('identityStatusHelpers normalize, extract, and match character records cleanly', () => {
    expect(normalizeTraitName('trait-night_vision')).toBe('Night Vision');
    expect(extractNameList([{ name: 'Stealth' }, 'Alertness', { title: 'Tactics' }])).toEqual([
      'Stealth',
      'Alertness',
      'Tactics'
    ]);
    expect(formatList([])).toBe('—');
    expect(formatTraitsList(['trait-low_light'])).toBe('Low Light');

    const char = {
      'skill-physical-stealth-rank': 4,
      traits: [{ name: 'Darkvision' }],
      disadvantages: [{ name: 'Wanted' }]
    };
    expect(getSkillTrainingStatus('Stealth', char)).toEqual({ isTrained: true, rank: 4 });
    expect(getSkillTrainingStatus('Alchemy', char)).toEqual({ isTrained: false, rank: 0 });
    expect(getFeatureAcquiredStatus('trait-darkvision', char)).toBe(true);
    expect(getDisadvantageActiveStatus('Wanted', char)).toBe(true);
    expect(getDisadvantageActiveStatus('Curse', char)).toBe(false);
  });

  it('PrintFolio computes fallback attr+rank+mod scores, prints species/origin/occu traits, augmentations, and narrative', () => {
    const { container } = render(
      <PrintFolio
        characterData={{
          'char-name': 'Kestrel',
          'char-species': 'Human',
          'char-origin': 'Frontier Colony',
          'char-occu': 'Operative',
          'skill-physical-stealth-rank': 4,
          'skill-physical-stealth-base': 'attr-agility',
          'skill-physical-stealth-mod': 1,
          traits: [
            { name: 'Adaptive Heritage', category: 'Species Trait', description: '+1 Flexibility' },
            { name: 'Zero-G Instinct', source: 'Origin' },
            { name: 'Cold Read', columnSource: 'Occupation' }
          ],
          augmentations: [{ name: 'Optic HUD Mk II', qty: 1, weight: 0.5 }],
          summary: 'Orbital infiltration specialist.',
          goals: 'Recover the missing black box.',
          notes: [{ title: 'Session 1', text: 'Docked at Amara Station.' }]
        }}
      />
    );

    // 4 (rank) + 3 (AGI via getAttrTotal) + 1 (mod) = 8
    expect(container.textContent).toContain('8');
    expect(screen.getByText('Adaptive Heritage')).toBeTruthy();
    expect(screen.getByText(/Zero-G Instinct/)).toBeTruthy();
    expect(screen.getByText(/Cold Read/)).toBeTruthy();
    expect(screen.getAllByText('Optic HUD Mk II').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('Executive Summary')).toBeTruthy();
    expect(screen.getByText('Orbital infiltration specialist.')).toBeTruthy();
    expect(screen.getByText('Goals & Ambitions')).toBeTruthy();
    expect(screen.getByText('Recover the missing black box.')).toBeTruthy();
    expect(screen.getByText('Session 1')).toBeTruthy();
    expect(screen.getByText('Docked at Amara Station.')).toBeTruthy();
  });

  it('FolioSidebar reads lock state from granular useFolioIdentity() hook', () => {
    render(
      <FolioSidebar
        activeTab="identity"
        setActiveTab={vi.fn()}
        charName="Kestrel"
      />
    );
    expect(screen.getByLabelText('Folio Navigation Rail')).toBeTruthy();
  });
});
