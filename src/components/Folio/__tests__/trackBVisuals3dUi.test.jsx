import React, { useState } from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import UniversalVisualsPanel from '../../Visuals/UniversalVisualsPanel';
import Universal3dTurntable from '../../Visuals/Universal3dTurntable';
import Folio3dPreviewCard from '../Folio3dPreviewCard';

vi.mock('../../../context/ToastContext', () => ({
  showToast: vi.fn(),
  useToast: () => ({ toast: vi.fn() })
}));

vi.mock('../../../services/adeMediaStorageService', () => ({
  uploadAdeImageAsset: vi.fn()
}));

beforeEach(() => {
  globalThis.fetch = vi.fn(() => Promise.resolve({ ok: false }));
});

describe('Track B Visual Concept Sheet & 3D Pipeline UI', () => {
  it('UniversalVisualsPanel renders Tri-Modal HI-FI presets, 5 character turnaround slots, and manages close-ups', () => {
    const onChange = vi.fn();

    function Wrapper() {
      const [visuals, setVisuals] = useState({
        stylePreset: 'hifi_ink',
        conceptImages: {},
        closeups: [],
        model3d: {}
      });
      return (
        <UniversalVisualsPanel
          sourceSystem="PersonaFolio"
          categoryKey="Persona"
          record={{ 'char-name': 'Kestrel', 'char-species': 'Human' }}
          visuals={visuals}
          onChangeVisuals={(next) => {
            setVisuals(next);
            onChange(next);
          }}
        />
      );
    }

    render(<Wrapper />);

    expect(screen.getByRole('button', { name: 'HI-FI INK' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'HI-FI SKETCH' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'HI-FI CHROMA' })).toBeTruthy();

    expect(screen.getByText('Front View')).toBeTruthy();
    expect(screen.getByText('Back View')).toBeTruthy();
    expect(screen.getByText('Left Side Profile')).toBeTruthy();
    expect(screen.getByText('Right Side Profile')).toBeTruthy();
    expect(screen.getByText('Face / Primary Close-Up')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Face & Optics/i }));
    expect(screen.getByDisplayValue('Face & Optics')).toBeTruthy();
    expect(onChange.mock.calls.at(-1)[0].closeups.length).toBe(1);

    fireEvent.change(screen.getByDisplayValue('Face & Optics'), { target: { value: 'Cybernetic Optic' } });
    expect(screen.getByDisplayValue('Cybernetic Optic')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Remove Cybernetic Optic/i }));
    expect(screen.queryByDisplayValue('Cybernetic Optic')).toBeNull();
  });

  it('Universal3dTurntable shows readiness placeholder and saves structured 3D pipeline links', () => {
    const onChangeModel3d = vi.fn();

    render(
      <Universal3dTurntable
        sourceSystem="PersonaFolio"
        categoryKey="Persona"
        record={{
          'char-name': 'Kestrel',
          media: {
            visuals: {
              conceptImages: {
                front: { url: 'https://cdn.example.com/front.webp' }
              },
              closeups: [
                { id: 'c1', label: 'Optic', url: 'https://cdn.example.com/optic.webp' }
              ]
            }
          }
        }}
        onChangeModel3d={onChangeModel3d}
      />
    );

    expect(screen.getByText(/3D Preview Placeholder/i)).toBeTruthy();
    expect(screen.getByText('Close-Ups: 1')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Test Local \.glb/i })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Link 3D Assets/i }));
    fireEvent.change(screen.getByLabelText(/Pipeline Status/i), { target: { value: 'in_modeling' } });
    fireEvent.change(screen.getByLabelText(/Source Blender/i), { target: { value: 'assets/3d/op_kestrel.blend' } });
    fireEvent.change(screen.getByLabelText(/Unity FBX Path/i), { target: { value: 'Assets/_Tangent/Art/Characters/op_kestrel.fbx' } });
    fireEvent.change(screen.getByLabelText(/Unity Prefab Path/i), { target: { value: 'Assets/_Tangent/Prefabs/op_kestrel.prefab' } });
    fireEvent.click(screen.getByRole('button', { name: /Save 3D Link/i }));

    expect(onChangeModel3d).toHaveBeenCalledTimes(1);
    const saved = onChangeModel3d.mock.calls[0][0];
    expect(saved.pipelineStatus).toBe('in_modeling');
    expect(saved.sourceBlendPath).toBe('assets/3d/op_kestrel.blend');
    expect(saved.unityFbxPath).toBe('Assets/_Tangent/Art/Characters/op_kestrel.fbx');
    expect(saved.unityPrefabPath).toBe('Assets/_Tangent/Prefabs/op_kestrel.prefab');
  });

  it('Folio3dPreviewCard renders turnaround/close-up counts, pipeline status, and navigates to Media Studio', () => {
    const onOpenMediaStudio = vi.fn();

    render(
      <Folio3dPreviewCard
        characterData={{
          'char-name': 'Kestrel',
          media: {
            visuals: {
              conceptImages: {
                front: { url: 'https://cdn.example.com/front.webp' },
                back: { url: 'https://cdn.example.com/back.webp' }
              },
              closeups: [
                { id: 'c1', label: 'Optic', url: 'https://cdn.example.com/optic.webp' }
              ],
              model3d: {
                pipelineStatus: 'concept_ready',
                assetId: 'op_kestrel'
              }
            }
          }
        }}
        onOpenMediaStudio={onOpenMediaStudio}
      />
    );

    expect(screen.getByText(/2\/5 Turnaround/i)).toBeTruthy();
    expect(screen.getByText(/1 Close-Ups/i)).toBeTruthy();
    expect(screen.getByText('Concept Ready')).toBeTruthy();
    expect(screen.getByText('op_kestrel')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Concept & 3D Studio/i }));
    expect(onOpenMediaStudio).toHaveBeenCalledTimes(1);
  });
});
