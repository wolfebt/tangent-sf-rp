/**
 * @file narrativeLayersIntegration.test.jsx
 * @description Integration tests for Multi-Layered Narrative Asset Collections (Up / Side / Down):
 *   1. persistAdeElement non-destructive local_override fork for inherited elements
 *   2. elementsCatalogFilters layer_up / layer_side / layer_down facets vs module
 *   3. NarrativeLayersModal up/side/down interactions and sub-story creation
 *   4. ToolbarBreadcrumb clickable ancestor chain & parallel realm pill
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom/vitest';

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn(),
    playCriticalChime: vi.fn()
  }
}));

import { persistAdeElement } from '../../../utils/adeElementPersistence.js';
import {
  getElementSources,
  extractElementsCatalogFacets,
  filterAndSortElements
} from '../Weaver/tabs/elementsCatalogFilters.js';
import NarrativeLayersModal from '../StoryModule/NarrativeLayersModal.jsx';
import ToolbarBreadcrumb from '../StoryModule/toolbar/ToolbarBreadcrumb.jsx';
import { resolveNarrativeLayerStack } from '../../../utils/narrativeLayerGraph.js';

describe('Multi-Layered Narrative Asset Collections — Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it('1. persistAdeElement creates a non-destructive local_override fork when editing an inherited layer element', async () => {
    const updateSavedElement = vi.fn(async (_id, payload) => payload);
    const showToast = vi.fn();

    const inheritedElem = {
      id: 'el_world_spire',
      title: 'Aethelgard Spire',
      type: 'Setting',
      storyId: 'story_world',
      isInheritedReadOnly: true,
      layerDirection: 'up',
      sourceLayerId: 'story_world',
      sourceLayerTitle: 'Kyber Prime',
      content: 'Original spire lore',
      fields: { scale: 'Megacity' }
    };

    const result = await persistAdeElement({
      element: { ...inheritedElem, content: 'Local city override notes' },
      elementsCatalog: [],
      updateSavedElement,
      showToast,
      activeStoryId: 'story_city'
    });

    expect(result).not.toBeNull();
    expect(result.id).toBe('elem_override_story_city_el_world_spire');
    expect(result.storyId).toBe('story_city');
    expect(result.overridesElementId).toBe('el_world_spire');
    expect(result.inheritedFromStoryId).toBe('story_world');
    expect(result.layerSyncStatus).toBe('local_override');
    expect(result.layerDirection).toBeUndefined();
    expect(result.isInheritedReadOnly).toBeUndefined();
    expect(updateSavedElement).toHaveBeenCalledWith(
      'elem_override_story_city_el_world_spire',
      expect.objectContaining({
        storyId: 'story_city',
        overridesElementId: 'el_world_spire',
        layerSyncStatus: 'local_override'
      })
    );
    expect(showToast).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'info' })
    );
  });

  it('2. elementsCatalogFilters classifies layer_up / layer_side / layer_down separately from self module elements', () => {
    const selfElem = { id: 'el_self', title: 'Local Broker', type: 'Persona', layerDirection: 'self', isPinnedToModule: true };
    const upElem = { id: 'el_up', title: 'Star Empire', type: 'Faction', layerDirection: 'up', isInheritedReadOnly: true };
    const sideElem = { id: 'el_side', title: 'Dream Gate', type: 'Setting', layerDirection: 'side', isInheritedReadOnly: true };
    const downElem = { id: 'el_down', title: 'Reactor Key', type: 'Property', layerDirection: 'down', isInheritedReadOnly: true };

    expect(getElementSources(selfElem)).toEqual(['module']);
    expect(getElementSources(upElem)).toEqual(['layer_up']);
    expect(getElementSources(sideElem)).toEqual(['layer_side']);
    expect(getElementSources(downElem)).toEqual(['layer_down']);

    const items = [selfElem, upElem, sideElem, downElem];
    const facets = extractElementsCatalogFacets(items);
    expect(facets.sources.map((s) => s.id).sort()).toEqual(['layer_down', 'layer_side', 'layer_up', 'module']);

    const onlySide = filterAndSortElements(items, { filterSources: ['layer_side'] });
    expect(onlySide.map((e) => e.id)).toEqual(['el_side']);
  });

  it('3. NarrativeLayersModal renders Up/Side/Down stacks, toggles parallel layers, and creates nested sub-stories', () => {
    const sUniv = { id: 's_univ', projectName: 'Tangent Universe', narrativeLayers: { scaleTier: 'universe', realmType: 'prime' } };
    const sDream = { id: 's_dream', projectName: 'Somnium Veil', narrativeLayers: { scaleTier: 'dimension', realmType: 'dream' } };
    const sCity = {
      id: 's_city',
      projectName: 'Helios Spire',
      narrativeLayers: {
        scaleTier: 'city',
        realmType: 'prime',
        parentStoryId: 's_univ',
        parallelLayers: [{ storyId: 's_dream', relation: 'dimension', realmType: 'dream', active: true }]
      }
    };
    const sVault = { id: 's_vault', projectName: 'Vault 7', narrativeLayers: { scaleTier: 'building', realmType: 'prime', parentStoryId: 's_city' } };
    const allStories = [sUniv, sDream, sCity, sVault];
    const layerStack = resolveNarrativeLayerStack(sCity, allStories);

    const onUpdateStoryLayers = vi.fn();
    const onToggleParallelLayerActive = vi.fn();
    const onCreateChildStory = vi.fn(() => ({ id: 's_sub', projectName: 'Underworks' }));

    render(
      <NarrativeLayersModal
        isOpen={true}
        onClose={vi.fn()}
        universeState={sCity}
        layerStack={layerStack}
        storyCatalog={allStories}
        allElementsCatalog={[
          { id: 'e1', storyId: 's_univ' },
          { id: 'e2', storyId: 's_city' }
        ]}
        onUpdateStoryLayers={onUpdateStoryLayers}
        onSetParentStory={vi.fn()}
        onMountParallelLayer={vi.fn()}
        onUnmountParallelLayer={vi.fn()}
        onToggleParallelLayerActive={onToggleParallelLayerActive}
        onMountChildLayer={vi.fn()}
        onUnmountChildLayer={vi.fn()}
        onCreateChildStory={onCreateChildStory}
        onOpenStory={vi.fn()}
      />
    );

    expect(screen.getByText('Tangent Universe')).toBeInTheDocument();
    expect(screen.getByText('Somnium Veil')).toBeInTheDocument();
    expect(screen.getByText('Vault 7')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Active Story Scale Tier'), { target: { value: 'region' } });
    expect(onUpdateStoryLayers).toHaveBeenCalledWith({ scaleTier: 'region' });

    fireEvent.click(screen.getByRole('button', { name: 'Active' }));
    expect(onToggleParallelLayerActive).toHaveBeenCalledWith('s_dream', false);

    fireEvent.change(screen.getByLabelText('New Sub-Story Title'), { target: { value: 'Underworks' } });
    fireEvent.click(screen.getByRole('button', { name: /Create Sub-Story/i }));
    expect(onCreateChildStory).toHaveBeenCalledWith(
      'Underworks',
      expect.objectContaining({ scaleTier: 'building', openImmediately: false })
    );
  });

  it('4. ToolbarBreadcrumb renders clickable ancestor layer chain and active parallel realm pill', () => {
    const sUniv = { id: 's_univ', projectName: 'Tangent Universe', narrativeLayers: { scaleTier: 'universe', realmType: 'prime' } };
    const sDream = { id: 's_dream', projectName: 'Somnium Veil', narrativeLayers: { scaleTier: 'dimension', realmType: 'dream' } };
    const sCity = {
      id: 's_city',
      projectName: 'Helios Spire',
      narrativeLayers: {
        scaleTier: 'city',
        realmType: 'prime',
        parentStoryId: 's_univ',
        parallelLayers: [{ storyId: 's_dream', relation: 'dimension', realmType: 'dream', active: true }]
      }
    };
    const layerStack = resolveNarrativeLayerStack(sCity, [sUniv, sDream, sCity]);
    const onOpenStory = vi.fn();
    const onOpenLayersModal = vi.fn();

    render(
      <MemoryRouter>
        <ToolbarBreadcrumb
          activeView="scenarios"
          storyTitle="Helios Spire"
          layerStack={layerStack}
          onOpenStory={onOpenStory}
          onOpenLayersModal={onOpenLayersModal}
        />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText('Tangent Universe'));
    expect(onOpenStory).toHaveBeenCalledWith('s_univ');

    fireEvent.click(screen.getByRole('button', { name: 'dream' }));
    expect(onOpenLayersModal).toHaveBeenCalledTimes(1);
  });
});
