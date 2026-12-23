import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { FolioFilesMenu } from '../FolioFilesMenu';
import Universal3dTurntable, { __resetManifestCacheForTests } from '../../Visuals/Universal3dTurntable';
import { resolveAllTacticalAttacks } from '../../../utils/combatUtils';
import { resolve3dAssetForAnyEntity } from '../../../services/assetVisualsSchema';

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn()
  }
}));

const MOCK_MANIFEST = {
  version: '2.0',
  entries: [
    {
      assetId: 'env_armory_module',
      displayName: 'Armory Module',
      unityCategory: 'Environment',
      assetQualityTier: 'hero_sculpted',
      primaryFbxPath: 'Assets/_Tangent/Art/Environment/env_armory_module_LOD0.fbx',
      webGlbUrl: '/models-3d/env_armory_module.glb',
      lod0Triangles: 14200
    },
    {
      assetId: 'char_human_base',
      displayName: 'Human Base',
      unityCategory: 'Characters',
      assetQualityTier: 'hero_sculpted',
      artPass: 'hero_authored',
      primaryFbxPath: 'Assets/_Tangent/Art/Characters/char_human_base_LOD0.fbx',
      webGlbUrl: '/models-3d/char_human_base.glb',
      lod0Triangles: 22450
    }
  ]
};

describe('Track E: FolioFilesMenu & hero_sculpted 3D Manifest Parity', () => {
  beforeEach(() => {
    __resetManifestCacheForTests();
    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(MOCK_MANIFEST)
      })
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('FolioFilesMenu renders portal dropdown, dispatches custom events, calls handlers, and closes on Escape', () => {
    const dispatched = [];
    const trackedEvents = [
      'trigger-folio-export-schema',
      'open-folio-preview',
      'trigger-folio-load-local',
      'set-folio-view-mode'
    ];
    const listeners = trackedEvents.map((evtName) => {
      const fn = (e) => dispatched.push({ name: evtName, detail: e.detail });
      window.addEventListener(evtName, fn);
      return [evtName, fn];
    });

    const handleSaveLocal = vi.fn();
    const togglePersonaNetworkEngaged = vi.fn();
    const lockPersona = vi.fn(() => true);

    try {
      render(
        <FolioFilesMenu
          characterData={{ 'character-doc-id': 'op_kestrel_01', 'char-name': 'Kestrel', networkEngaged: true }}
          cloudSaveStatus="saved"
          isLocked={false}
          isPlayerOverride={false}
          isInActiveGame={false}
          allowPlayerOverride={true}
          lockPersona={lockPersona}
          unlockPersona={vi.fn()}
          clonePersonaVariant={vi.fn()}
          handleSaveLocal={handleSaveLocal}
          handleExportAsStoryElement={vi.fn()}
          togglePersonaNetworkEngaged={togglePersonaNetworkEngaged}
          handleOpenGuide={vi.fn()}
          confirm={vi.fn()}
        />
      );

      const trigger = screen.getByTestId('folio-files-menu-btn');
      fireEvent.click(trigger);

      const dropdown = screen.getByTestId('folio-files-menu-dropdown');
      expect(dropdown.parentElement).toBe(document.body);

      fireEvent.click(screen.getByRole('menuitem', { name: /Export Canonical Schema/i }));
      expect(dispatched.some((d) => d.name === 'trigger-folio-export-schema')).toBe(true);
      expect(screen.queryByTestId('folio-files-menu-dropdown')).toBeNull();

      fireEvent.click(trigger);
      fireEvent.click(screen.getByRole('menuitem', { name: /Preview \/ Print Folio/i }));
      expect(dispatched.some((d) => d.name === 'open-folio-preview')).toBe(true);

      fireEvent.click(trigger);
      fireEvent.click(screen.getByRole('menuitem', { name: /Load File \/ Story Element/i }));
      expect(dispatched.some((d) => d.name === 'trigger-folio-load-local')).toBe(true);

      fireEvent.click(trigger);
      fireEvent.click(screen.getByRole('menuitem', { name: /Save to File/i }));
      expect(handleSaveLocal).toHaveBeenCalledTimes(1);

      fireEvent.click(trigger);
      fireEvent.click(screen.getByRole('menuitem', { name: /Network: Engaged/i }));
      expect(togglePersonaNetworkEngaged).toHaveBeenCalledWith('op_kestrel_01');

      fireEvent.click(trigger);
      fireEvent.click(screen.getByRole('menuitem', { name: /Lock for VTT/i }));
      expect(lockPersona).toHaveBeenCalledTimes(1);
      expect(dispatched.some((d) => d.name === 'set-folio-view-mode' && d.detail === 'play')).toBe(true);

      fireEvent.click(trigger);
      expect(screen.getByTestId('folio-files-menu-dropdown')).toBeTruthy();
      fireEvent.keyDown(window, { key: 'Escape' });
      expect(screen.queryByTestId('folio-files-menu-dropdown')).toBeNull();
    } finally {
      for (const [evtName, fn] of listeners) {
        window.removeEventListener(evtName, fn);
      }
    }
  });

  it('Universal3dTurntable shows Hero Sculpted badge, prioritizes Characters optgroup, and autofills primaryFbxPath', async () => {
    const onChangeModel3d = vi.fn();

    render(
      <Universal3dTurntable
        sourceSystem="PersonaFolio"
        categoryKey="character_species"
        record={{
          'char-name': 'Kestrel',
          media: {
            visuals: {
              model3d: {
                pipelineStatus: 'not_started',
                assetId: 'char_human_base'
              }
            }
          }
        }}
        onChangeModel3d={onChangeModel3d}
      />
    );

    const badge = await screen.findByTestId('turntable-quality-badge');
    expect(badge.textContent).toMatch(/Hero Sculpted/i);

    const artPassBadge = await screen.findByTestId('turntable-artpass-badge');
    expect(artPassBadge.textContent).toMatch(/Hero Authored/i);

    fireEvent.click(screen.getByRole('button', { name: /Link 3D Assets/i }));

    const select = await screen.findByLabelText(/Pick From Manifest/i);
    await waitFor(() => {
      const optgroups = Array.from(select.querySelectorAll('optgroup'));
      expect(optgroups.length).toBe(2);
      expect(optgroups[0].getAttribute('label')).toBe('Characters');
      expect(optgroups[1].getAttribute('label')).toBe('Environment');
    });

    const charOption = screen.getByRole('option', { name: /Human Base.*\[hero_sculpted\].*\[hero_authored\].*22450 tris/i });
    expect(charOption).toBeTruthy();

    fireEvent.change(select, { target: { value: 'char_human_base' } });
    fireEvent.click(screen.getByRole('button', { name: /Save 3D Link/i }));

    expect(onChangeModel3d).toHaveBeenCalledTimes(1);
    const saved = onChangeModel3d.mock.calls[0][0];
    expect(saved.assetId).toBe('char_human_base');
    expect(saved.glbUrl).toBe('/models-3d/char_human_base.glb');
    expect(saved.unityFbxPath).toBe('Assets/_Tangent/Art/Characters/char_human_base_LOD0.fbx');
    expect(saved.lod0Triangles).toBe(22450);
    expect(saved.pipelineStatus).toBe('glb_linked');
  });

  it('resolveAllTacticalAttacks handles blank Quick Scratch Rows without throwing', () => {
    const result = resolveAllTacticalAttacks({
      attacks: [{ name: '', score: '+0', damage: '', type: '', notes: '' }]
    });
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThanOrEqual(1);
    expect(result[0].name).toMatch(/Unarmed Strike/i);
  });

  it('resolve3dAssetForAnyEntity matches plural species "Humans (Base)" to sp_species_human_base', () => {
    const resolved = resolve3dAssetForAnyEntity({
      sourceSystem: 'PersonaFolio',
      record: { 'char-species': 'Humans (Base)' },
      manifest: {
        entries: [
          {
            canonicalId: 'omnicortex:species:species_human_base',
            assetId: 'sp_species_human_base',
            displayName: 'Human (Base)',
            webGlbUrl: '/models-3d/sp_species_human_base.glb',
            assetQualityTier: 'hero_sculpted'
          }
        ]
      }
    });
    expect(resolved.matched).toBe(true);
    expect(resolved.matchType).toBe('species');
    expect(resolved.glbUrl).toBe('/models-3d/sp_species_human_base.glb');
  });

  it('FolioFilesMenu renders "Files" label with sm:inline breakpoint', () => {
    render(
      <FolioFilesMenu
        characterData={{ 'character-doc-id': 'op_kestrel_01', 'char-name': 'Kestrel' }}
        cloudSaveStatus="saved"
        isLocked={false}
        isPlayerOverride={false}
        isInActiveGame={false}
        allowPlayerOverride={true}
        lockPersona={vi.fn()}
        unlockPersona={vi.fn()}
        clonePersonaVariant={vi.fn()}
        handleSaveLocal={vi.fn()}
        handleExportAsStoryElement={vi.fn()}
        togglePersonaNetworkEngaged={vi.fn()}
        handleOpenGuide={vi.fn()}
        confirm={vi.fn()}
      />
    );
    const filesSpan = screen.getByText('Files');
    expect(filesSpan.className).toContain('sm:inline');
    expect(filesSpan.className).not.toContain('xs:inline');
  });
});
