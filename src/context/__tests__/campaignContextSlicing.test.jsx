import React, { useEffect } from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, act } from '@testing-library/react';
import {
  StoryProvider,
  useStoryActions,
  useCampaignScenarios,
  useCampaignMaps,
  useCampaignElements
} from '../CampaignContext';

vi.mock('../../firebase', () => ({
  db: {},
  auth: { currentUser: { uid: 'test_architect', displayName: 'Architect' } }
}));

vi.mock('firebase/firestore', () => ({
  doc: vi.fn(),
  setDoc: vi.fn(() => Promise.resolve()),
  getDoc: vi.fn(() => Promise.resolve({ exists: () => false })),
  getDocs: vi.fn(() => Promise.resolve({ docs: [] })),
  deleteDoc: vi.fn(() => Promise.resolve()),
  onSnapshot: vi.fn(() => () => {}),
  collection: vi.fn(),
  query: vi.fn(),
  where: vi.fn(),
  writeBatch: vi.fn(() => ({ set: vi.fn(), commit: vi.fn(() => Promise.resolve()) }))
}));

vi.mock('firebase/auth', () => ({
  onAuthStateChanged: vi.fn((_auth, cb) => {
    cb({ uid: 'test_architect', displayName: 'Architect' });
    return () => {};
  })
}));

vi.mock('../../services/storageService', () => ({
  StorageService: {
    getItem: vi.fn(() => Promise.resolve(null)),
    setItem: vi.fn(() => Promise.resolve()),
    removeItem: vi.fn(() => Promise.resolve())
  }
}));

vi.mock('../../services/adeMediaStorageService', () => ({
  offloadMapBinaryFields: vi.fn((m) => Promise.resolve(m)),
  offloadElementBinaryFields: vi.fn((e) => Promise.resolve(e))
}));

describe('CampaignContext domain slicing render isolation', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('isolates useStoryActions, useCampaignMaps, useCampaignScenarios, and useCampaignElements re-renders', () => {
    const counts = { actions: 0, scenarios: 0, maps: 0, elements: 0 };
    let capturedActions = null;
    let capturedElements = null;
    let capturedScenarios = null;
    let capturedMaps = null;

    function ActionsProbe() {
      counts.actions += 1;
      const actions = useStoryActions();
      useEffect(() => {
        capturedActions = actions;
      }, [actions]);
      return null;
    }

    function ScenariosProbe() {
      counts.scenarios += 1;
      capturedScenarios = useCampaignScenarios();
      return null;
    }

    function MapsProbe() {
      counts.maps += 1;
      capturedMaps = useCampaignMaps();
      return null;
    }

    function ElementsProbe() {
      counts.elements += 1;
      capturedElements = useCampaignElements();
      return null;
    }

    render(
      <StoryProvider>
        <ActionsProbe />
        <ScenariosProbe />
        <MapsProbe />
        <ElementsProbe />
      </StoryProvider>
    );

    const baseline = { ...counts };
    expect(capturedActions).toBeTruthy();

    // 1. addStory / updateStory should NOT re-render useStoryActions or useCampaignMaps
    act(() => {
      capturedActions.addStory({ id: 'scen_iso_1', title: 'Test Scene', type: 'Scene', children: [] });
    });
    expect(counts.scenarios).toBeGreaterThan(baseline.scenarios);
    expect(counts.actions).toBe(baseline.actions);
    expect(counts.maps).toBe(baseline.maps);
    expect(capturedScenarios.scenarios.some((s) => s.id === 'scen_iso_1')).toBe(true);

    const afterAddStory = { ...counts };
    act(() => {
      capturedActions.updateStory('scen_iso_1', { title: 'Test Scene Updated' });
    });
    expect(counts.scenarios).toBeGreaterThan(afterAddStory.scenarios);
    expect(counts.actions).toBe(baseline.actions);
    expect(counts.maps).toBe(baseline.maps);

    // 2. addMap / updateMap should NOT re-render useStoryActions or useCampaignScenarios
    const beforeMap = { ...counts };
    act(() => {
      capturedActions.addMap({ id: 'map_iso_1', title: 'Test Map', width: 800, height: 600 });
    });
    expect(counts.maps).toBeGreaterThan(beforeMap.maps);
    expect(counts.actions).toBe(baseline.actions);
    expect(counts.scenarios).toBe(beforeMap.scenarios);
    expect(capturedMaps.maps.some((m) => m.id === 'map_iso_1')).toBe(true);

    const afterAddMap = { ...counts };
    act(() => {
      capturedActions.updateMap('map_iso_1', { title: 'Test Map Updated' });
    });
    expect(counts.maps).toBeGreaterThan(afterAddMap.maps);
    expect(counts.actions).toBe(baseline.actions);
    expect(counts.scenarios).toBe(beforeMap.scenarios);

    // 3. addGalleryModifier updates useCampaignElements WITHOUT re-rendering useCampaignMaps
    const beforeMod = { ...counts };
    act(() => {
      capturedActions.addGalleryModifier({ id: 'mod_iso_1', name: 'Low Visibility', isActive: true });
    });
    expect(counts.elements).toBeGreaterThan(beforeMod.elements);
    expect(counts.maps).toBe(beforeMod.maps);
    expect(counts.actions).toBe(baseline.actions);
    expect(capturedElements.galleryModifiers.some((m) => m.id === 'mod_iso_1')).toBe(true);
  });
});
