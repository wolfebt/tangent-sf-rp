import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup, act, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  authUser: null,
  authListeners: [],
  setDocMock: vi.fn(async () => {}),
  getDocMock: vi.fn(async () => ({ exists: () => false })),
  getDocsMock: vi.fn(async () => ({ docs: [] })),
  deleteDocMock: vi.fn(async () => {}),
  onSnapshotMock: vi.fn(() => () => {}),
  showToastMock: vi.fn(),
  showConfirmMock: vi.fn(async () => true),
  storageSetMock: vi.fn(),
  storageRemoveMock: vi.fn()
}));

vi.mock('../../firebase', () => ({
  db: { mocked: true },
  auth: {
    get currentUser() {
      return hoisted.authUser;
    }
  }
}));

vi.mock('firebase/auth', () => ({
  onAuthStateChanged: vi.fn((_auth, cb) => {
    hoisted.authListeners.push(cb);
    cb(hoisted.authUser);
    return () => {
      hoisted.authListeners = hoisted.authListeners.filter((l) => l !== cb);
    };
  })
}));

vi.mock('firebase/firestore', () => ({
  doc: vi.fn((_db, ...segments) => ({ path: segments.join('/'), id: segments[segments.length - 1] })),
  collection: vi.fn((_db, ...segments) => ({ path: segments.join('/'), type: 'collection' })),
  query: vi.fn((...args) => ({ args })),
  where: vi.fn((field, op, val) => ({ field, op, val })),
  setDoc: (...args) => hoisted.setDocMock(...args),
  getDoc: (...args) => hoisted.getDocMock(...args),
  getDocs: (...args) => hoisted.getDocsMock(...args),
  deleteDoc: (...args) => hoisted.deleteDocMock(...args),
  onSnapshot: (...args) => hoisted.onSnapshotMock(...args),
  writeBatch: vi.fn(() => ({ set: vi.fn(), commit: vi.fn(async () => {}) }))
}));

vi.mock('../ToastContext', () => ({
  useToast: () => ({ toast: hoisted.showToastMock }),
  showToast: (...args) => hoisted.showToastMock(...args)
}));

vi.mock('../ConfirmContext', () => ({
  useConfirm: () => hoisted.showConfirmMock,
  showConfirm: (...args) => hoisted.showConfirmMock(...args)
}));

vi.mock('../../services/storageService', () => ({
  StorageService: {
    getItem: vi.fn(async () => null),
    setItem: (...args) => hoisted.storageSetMock(...args),
    removeItem: (...args) => hoisted.storageRemoveMock(...args)
  }
}));

vi.mock('../../services/adeMediaStorageService', () => ({
  offloadMapBinaryFields: vi.fn(async (m) => m),
  offloadElementBinaryFields: vi.fn(async (e) => e)
}));

import { StoryProvider, useStory } from '../CampaignContext';

describe('Story Foundry Guest Public-Only Mode & Logout Cache Wipe', () => {
  let latestStory = null;

  const Probe = () => {
    latestStory = useStory();
    return (
      <div>
        <span data-testid="is-guest">{String(Boolean(latestStory.isGuest))}</span>
        <span data-testid="is-ro">{String(Boolean(latestStory.isStoryReadOnly))}</span>
        <span data-testid="can-mod">{String(Boolean(latestStory.canModifyStory))}</span>
        <span data-testid="project-name">{latestStory.universeState?.projectName || ''}</span>
        <span data-testid="story-count">{latestStory.storyCatalog?.length || 0}</span>
        <span data-testid="elem-count">{latestStory.allElementsCatalog?.length || 0}</span>
        <span data-testid="map-count">{latestStory.mapsCatalog?.length || 0}</span>
      </div>
    );
  };

  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    hoisted.authUser = null;
    hoisted.authListeners = [];
    hoisted.getDocsMock.mockResolvedValue({ docs: [] });
    hoisted.getDocMock.mockResolvedValue({ exists: () => false });
    window.history.replaceState({}, '', '/foundry');
    latestStory = null;
  });

  afterEach(() => {
    cleanup();
  });

  it('guest has empty private catalogs and all mutators/import/clone are blocked with zero localStorage writes', async () => {
    hoisted.authUser = null;
    const stalePrivate = { id: 'priv_story_1', projectName: 'Secret Campaign', ownerId: 'other_user', scenarios: [] };
    localStorage.setItem('tangent_universe_state', JSON.stringify(stalePrivate));
    localStorage.setItem('tangent_story_catalog', JSON.stringify([stalePrivate]));
    localStorage.setItem('tangent_elements_catalog', JSON.stringify([{ id: 'el_priv', title: 'Private NPC', type: 'Persona' }]));
    localStorage.setItem('tangent_maps_catalog', JSON.stringify([{ id: 'map_priv', title: 'Private Map' }]));

    render(
      <StoryProvider>
        <Probe />
      </StoryProvider>
    );

    expect(screen.getByTestId('is-guest')).toHaveTextContent('true');
    expect(screen.getByTestId('is-ro')).toHaveTextContent('true');
    expect(screen.getByTestId('can-mod')).toHaveTextContent('false');
    expect(screen.getByTestId('story-count')).toHaveTextContent('0');
    expect(screen.getByTestId('elem-count')).toHaveTextContent('0');
    expect(screen.getByTestId('map-count')).toHaveTextContent('0');

    const beforeName = latestStory.universeState.projectName;
    const beforeScenarios = (latestStory.universeState.scenarios || []).length;
    const beforeMaps = (latestStory.universeState.maps || []).length;

    await act(async () => {
      latestStory.updateProjectName('Guest Tamper');
      latestStory.addScenario({ id: 'sc_bad', title: 'Injected', type: 'Scene' });
      latestStory.addMap({ id: 'map_bad', title: 'Injected Map' });
      expect(latestStory.createNewStory('Guest Story')).toBeNull();
      expect(latestStory.clonePublicStory({ id: 'pub_1', projectName: 'Public', isPublic: true })).toBeNull();
      latestStory.handleLoadLocal(new File(['{}'], 'bad.json', { type: 'application/json' }));
      await latestStory.updateSavedElement('el_priv', { title: 'Tampered' });
    });

    expect(latestStory.universeState.projectName).toBe(beforeName);
    expect((latestStory.universeState.scenarios || []).length).toBe(beforeScenarios);
    expect((latestStory.universeState.maps || []).length).toBe(beforeMaps);
    expect(hoisted.storageSetMock).not.toHaveBeenCalled();
    expect(hoisted.setDocMock).not.toHaveBeenCalled();
  });

  it('guest can inspect a public ?storyId= read-only even when ownerId is missing/local without persisting', async () => {
    hoisted.authUser = null;
    window.history.replaceState({}, '', '/foundry?storyId=pub_story_7');
    hoisted.getDocMock.mockResolvedValueOnce({
      exists: () => true,
      id: 'pub_story_7',
      data: () => ({
        id: 'pub_story_7',
        projectName: 'Public Frontier',
        ownerId: 'local',
        isPublic: true,
        scenarios: [{ id: 'sc_pub', title: 'Intro', type: 'Scene', children: [] }],
        maps: []
      })
    });

    render(
      <StoryProvider>
        <Probe />
      </StoryProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('project-name')).toHaveTextContent('Public Frontier');
    });

    expect(screen.getByTestId('is-ro')).toHaveTextContent('true');
    expect(screen.getByTestId('is-guest')).toHaveTextContent('true');
    expect(hoisted.storageSetMock).not.toHaveBeenCalled();
  });

  it('logout clears in-memory state and wipes tangent_* keys from localStorage and StorageService', async () => {
    hoisted.authUser = { uid: 'arch_1', displayName: 'Architect One' };
    const privStory = { id: 'arch_story_1', projectName: 'Alpha Private Campaign', ownerId: 'arch_1', scenarios: [] };
    localStorage.setItem('tangent_universe_state', JSON.stringify(privStory));
    localStorage.setItem('tangent_story_catalog', JSON.stringify([privStory]));
    localStorage.setItem('tangent_elements_catalog', JSON.stringify([{ id: 'el_1', title: 'NPC', type: 'Persona' }]));
    localStorage.setItem('tangent_maps_catalog', JSON.stringify([{ id: 'map_1', title: 'Vault' }]));

    render(
      <StoryProvider>
        <Probe />
      </StoryProvider>
    );

    expect(screen.getByTestId('project-name')).toHaveTextContent('Alpha Private Campaign');
    expect(screen.getByTestId('story-count')).toHaveTextContent('1');

    await act(async () => {
      hoisted.authUser = null;
      hoisted.authListeners.forEach((cb) => cb(null));
    });

    expect(screen.getByTestId('is-guest')).toHaveTextContent('true');
    expect(screen.getByTestId('is-ro')).toHaveTextContent('true');
    expect(screen.getByTestId('story-count')).toHaveTextContent('0');
    expect(screen.getByTestId('elem-count')).toHaveTextContent('0');
    expect(screen.getByTestId('map-count')).toHaveTextContent('0');
    expect(localStorage.getItem('tangent_universe_state')).toBeNull();
    expect(localStorage.getItem('tangent_story_catalog')).toBeNull();
    expect(localStorage.getItem('tangent_elements_catalog')).toBeNull();
    expect(localStorage.getItem('tangent_maps_catalog')).toBeNull();
    expect(hoisted.storageRemoveMock).toHaveBeenCalledWith('tangent_universe_state');
  });

  it('authenticated Architect can create and modify stories normally', async () => {
    hoisted.authUser = { uid: 'arch_2', displayName: 'Architect Two' };
    render(
      <StoryProvider>
        <Probe />
      </StoryProvider>
    );

    expect(screen.getByTestId('can-mod')).toHaveTextContent('true');
    expect(screen.getByTestId('is-ro')).toHaveTextContent('false');

    let created = null;
    await act(async () => {
      created = latestStory.createNewStory('New Campaign', 'Test');
    });

    expect(created).toBeTruthy();
    expect(created.projectName).toBe('New Campaign');
    expect(screen.getByTestId('project-name')).toHaveTextContent('New Campaign');
  });
});
