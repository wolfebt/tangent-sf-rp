import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

const { mockUploadAdeModel3dAsset, mockDeleteAdeModel3dAsset, mockShowToast } = vi.hoisted(() => ({
  mockUploadAdeModel3dAsset: vi.fn(),
  mockDeleteAdeModel3dAsset: vi.fn(),
  mockShowToast: vi.fn()
}));

vi.mock('../../../services/adeMediaStorageService', () => ({
  uploadAdeModel3dAsset: mockUploadAdeModel3dAsset,
  deleteAdeModel3dAsset: mockDeleteAdeModel3dAsset
}));

vi.mock('../../../context/ToastContext', () => ({
  showToast: mockShowToast
}));

import Universal3dTurntable, {
  __resetManifestCacheForTests,
  countGltfTriangles
} from '../../Visuals/Universal3dTurntable';

describe('Stage 4: Universal3dTurntable direct .glb cloud upload UI', () => {
  beforeEach(() => {
    __resetManifestCacheForTests();
    mockUploadAdeModel3dAsset.mockReset();
    mockDeleteAdeModel3dAsset.mockReset();
    mockShowToast.mockReset();
    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ version: '2.0', entries: [] })
      })
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('countGltfTriangles sums indexed and non-indexed mesh geometries safely', () => {
    const mockRoot = {
      traverse(fn) {
        fn({ isMesh: false, geometry: { index: { count: 99 } } });
        fn({ isMesh: true, geometry: { index: { count: 300 } } });
        fn({ isMesh: true, geometry: { attributes: { position: { count: 90 } } } });
        fn({ isMesh: true, geometry: null });
      }
    };
    expect(countGltfTriangles(mockRoot)).toBe(130);
    expect(countGltfTriangles(null)).toBe(0);
  });

  it('uploads a .glb directly and persists glbUrl, storagePath, byteSize, and glb_linked status', async () => {
    const onChangeModel3d = vi.fn();
    mockUploadAdeModel3dAsset.mockResolvedValue({
      url: 'https://firebasestorage.example.com/kestrel.glb',
      storagePath: 'users/u1/ade/models_3d/op_kestrel_abc.glb',
      contentType: 'model/gltf-binary',
      byteLength: 204800,
      offloaded: true
    });

    render(
      <Universal3dTurntable
        sourceSystem="PersonaFolio"
        categoryKey="character_species"
        record={{ 'char-name': 'Kestrel' }}
        model3d={{ pipelineStatus: 'not_started', assetId: 'op_kestrel', glbUrl: '', storagePath: '', byteSize: 0 }}
        onChangeModel3d={onChangeModel3d}
      />
    );

    const fileInput = screen.getByTestId('cloud-glb-file-input');
    const fakeGlb = new File([new Uint8Array(32)], 'kestrel.glb', { type: 'model/gltf-binary' });
    fireEvent.change(fileInput, { target: { files: [fakeGlb] } });

    await waitFor(() => {
      expect(mockUploadAdeModel3dAsset).toHaveBeenCalledTimes(1);
      expect(onChangeModel3d).toHaveBeenCalledWith(
        expect.objectContaining({
          glbUrl: 'https://firebasestorage.example.com/kestrel.glb',
          storagePath: 'users/u1/ade/models_3d/op_kestrel_abc.glb',
          byteSize: 204800,
          pipelineStatus: 'glb_linked'
        })
      );
    });
    expect(mockDeleteAdeModel3dAsset).not.toHaveBeenCalled();
  });

  it('deletes the previous cloud storagePath when replacing a cloud-hosted .glb', async () => {
    const onChangeModel3d = vi.fn();
    const prevPath = 'users/u1/ade/models_3d/op_kestrel_old.glb';
    mockUploadAdeModel3dAsset.mockResolvedValue({
      url: 'https://firebasestorage.example.com/kestrel_new.glb',
      storagePath: 'users/u1/ade/models_3d/op_kestrel_new.glb',
      contentType: 'model/gltf-binary',
      byteLength: 512000,
      offloaded: true
    });
    mockDeleteAdeModel3dAsset.mockResolvedValue({ ok: true });

    render(
      <Universal3dTurntable
        sourceSystem="PersonaFolio"
        categoryKey="character_species"
        record={{ 'char-name': 'Kestrel' }}
        model3d={{
          pipelineStatus: 'glb_linked',
          assetId: 'op_kestrel',
          glbUrl: 'https://firebasestorage.example.com/kestrel_old.glb',
          storagePath: prevPath,
          byteSize: 102400
        }}
        onChangeModel3d={onChangeModel3d}
      />
    );

    const fileInput = screen.getByTestId('cloud-glb-file-input');
    const fakeGlb = new File([new Uint8Array(32)], 'kestrel_new.glb', { type: '' });
    fireEvent.change(fileInput, { target: { files: [fakeGlb] } });

    await waitFor(() => {
      expect(mockDeleteAdeModel3dAsset).toHaveBeenCalledWith(prevPath);
    });
  });

  it('removes a cloud-hosted .glb and clears glbUrl, storagePath, and byteSize', async () => {
    const onChangeModel3d = vi.fn();
    const cloudPath = 'users/u1/ade/models_3d/op_kestrel_live.glb';
    mockDeleteAdeModel3dAsset.mockResolvedValue({ ok: true });

    render(
      <Universal3dTurntable
        sourceSystem="PersonaFolio"
        categoryKey="character_species"
        record={{ 'char-name': 'Kestrel' }}
        model3d={{
          pipelineStatus: 'glb_linked',
          assetId: 'op_kestrel',
          glbUrl: 'https://firebasestorage.example.com/kestrel_live.glb',
          storagePath: cloudPath,
          byteSize: 153600
        }}
        onChangeModel3d={onChangeModel3d}
      />
    );

    expect(screen.getByText(/Cloud GLB/i)).toBeTruthy();
    const removeBtn = screen.getByRole('button', { name: /Remove Cloud \.glb/i });
    fireEvent.click(removeBtn);

    await waitFor(() => {
      expect(mockDeleteAdeModel3dAsset).toHaveBeenCalledWith(cloudPath);
      expect(onChangeModel3d).toHaveBeenCalledWith(
        expect.objectContaining({
          glbUrl: '',
          storagePath: '',
          byteSize: 0,
          pipelineStatus: 'not_started'
        })
      );
    });
  });

  it('shows inline auth message when unauthenticated upload returns requiresAuth without mutating model3d', async () => {
    const onChangeModel3d = vi.fn();
    mockUploadAdeModel3dAsset.mockResolvedValue({
      url: '',
      storagePath: null,
      contentType: 'model/gltf-binary',
      byteLength: 32,
      offloaded: false,
      requiresAuth: true,
      error: 'Sign in required to host .glb 3D models in Cloud Storage.'
    });

    render(
      <Universal3dTurntable
        sourceSystem="PersonaFolio"
        categoryKey="character_species"
        record={{ 'char-name': 'Kestrel' }}
        model3d={{ pipelineStatus: 'not_started', assetId: 'op_kestrel', glbUrl: '', storagePath: '', byteSize: 0 }}
        onChangeModel3d={onChangeModel3d}
      />
    );

    const fileInput = screen.getByTestId('cloud-glb-file-input');
    const fakeGlb = new File([new Uint8Array(32)], 'kestrel.glb', { type: '' });
    fireEvent.change(fileInput, { target: { files: [fakeGlb] } });

    await waitFor(() => {
      expect(screen.getByTestId('cloud-glb-error').textContent).toMatch(/Sign in required/i);
    });
    expect(onChangeModel3d).not.toHaveBeenCalled();
  });
});
