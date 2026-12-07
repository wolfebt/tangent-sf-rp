/**
 * @file IdentityPoolPulldown.test.jsx
 * @description Verifies TraitMultiselectPulldown, FeatureMultiselectPulldown, and SkillPoolRankPulldown
 * render cleanly without ReferenceErrors and initialize viewMode properly for recommended vs empty pools.
 */

import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, cleanup, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => ({ characterData: {}, updateTraitSkillSelection: vi.fn(), updateFeatureSkillSelection: vi.fn() }),
  normalizeTraitName: (t) => (typeof t === 'object' ? (t.name || t.title || t.id || '') : String(t || '')),
}));

vi.mock('../../../context/ToastContext', () => ({
  showToast: vi.fn(),
}));

import {
  TraitMultiselectPulldown,
  FeatureMultiselectPulldown,
  SkillPoolRankPulldown,
} from '../shared/IdentityPoolPulldown.jsx';

describe('IdentityPoolPulldown components', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders TraitMultiselectPulldown with recommendedTraits without ReferenceError and defaults to recommended viewMode', () => {
    render(
      <TraitMultiselectPulldown
        title="Species Traits"
        maxSelectable={1}
        selectedTraits={[]}
        recommendedTraits={['Night Vision']}
        allTraits={[{ id: 'trait-night-vision', name: 'Night Vision', description: 'See in low light.', bp: 1 }]}
        onToggleTrait={vi.fn()}
        onRemoveTrait={vi.fn()}
      />
    );

    expect(screen.getByText('Species Traits')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /choose/i }));
    const recBtn = screen.getByRole('button', { name: /recommended \(1\)/i });
    expect(recBtn.className).toContain('font-bold');
  });

  it('renders TraitMultiselectPulldown with empty recommendedTraits when selectedTraits are present and defaults to all viewMode', () => {
    render(
      <TraitMultiselectPulldown
        title="Origin Traits"
        maxSelectable={1}
        selectedTraits={['Night Vision']}
        recommendedTraits={[]}
        allTraits={[{ id: 'trait-night-vision', name: 'Night Vision', description: 'See in low light.', bp: 1 }]}
        onToggleTrait={vi.fn()}
        onRemoveTrait={vi.fn()}
      />
    );

    expect(screen.getByText('Origin Traits')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /choose/i }));
    const allBtn = screen.getByRole('button', { name: /all catalog/i });
    expect(allBtn.className).toContain('font-bold');
  });

  it('renders FeatureMultiselectPulldown with recommended and empty pools cleanly', () => {
    const { rerender } = render(
      <FeatureMultiselectPulldown
        title="Species Features"
        maxSelectable={1}
        selectedFeatures={[]}
        recommendedFeatures={['Quick Draw']}
        allFeatures={[{ id: 'feature-quick-draw', name: 'Quick Draw', description: 'Draw weapon fast.', cp: 3 }]}
        onToggleFeature={vi.fn()}
        onRemoveFeature={vi.fn()}
      />
    );

    expect(screen.getByText('Species Features')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /choose/i }));
    expect(screen.getByRole('button', { name: /recommended \(1\)/i }).className).toContain('font-bold');

    rerender(
      <FeatureMultiselectPulldown
        title="Open Features"
        maxSelectable={60}
        selectedFeatures={[]}
        recommendedFeatures={[]}
        allFeatures={[{ id: 'feature-quick-draw', name: 'Quick Draw', description: 'Draw weapon fast.', cp: 3 }]}
        onToggleFeature={vi.fn()}
        onRemoveFeature={vi.fn()}
      />
    );
    expect(screen.getByText('Open Features')).toBeInTheDocument();
  });

  it('renders SkillPoolRankPulldown with recommended and empty skill pools cleanly', () => {
    const { rerender } = render(
      <SkillPoolRankPulldown
        title="Species Skills"
        maxSP={4}
        allocatedSkills={{}}
        recommendedSkills={['Stealth']}
        allSkills={[{ id: 'physical-stealth', name: 'Stealth', group: 'physical', baseAttr: 'attr-agility' }]}
        onUpdateRank={vi.fn()}
        onRemoveSkill={vi.fn()}
      />
    );

    expect(screen.getByText('Species Skills')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /recommended \(1\)/i }).className).toContain('font-bold');

    rerender(
      <SkillPoolRankPulldown
        title="Open Skills"
        maxSP={4}
        allocatedSkills={{}}
        recommendedSkills={[]}
        allSkills={[{ id: 'physical-stealth', name: 'Stealth', group: 'physical', baseAttr: 'attr-agility' }]}
        onUpdateRank={vi.fn()}
        onRemoveSkill={vi.fn()}
      />
    );
    expect(screen.getByText('Open Skills')).toBeInTheDocument();
  });
});
