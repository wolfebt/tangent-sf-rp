/**
 * @file useMapHistory.test.jsx
 * @description Vitest + React Testing Library suite for MapMaker undo/redo snapshot stack and keyboard shortcuts.
 */

import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useMapHistory } from '../../../../../components/Tactical/hooks/useMapHistory.js';

describe('useMapHistory Hook — Undo/Redo Stack & Keyboard Shortcuts', () => {
  const createProps = (overrides = {}) => ({
    currentMap: { id: 'sector-alpha', name: 'Sector Alpha' },
    lines: [{ id: 'l1' }],
    tokens: [{ id: 'tok-1', name: 'Vance' }],
    terrains: [],
    objects: [],
    texts: [],
    walls: [{ id: 'w1', p1: { x: 0, y: 0 }, p2: { x: 100, y: 0 } }],
    lights: [],
    fog: [],
    mapLayers: { grid: true },
    updateMap: vi.fn(),
    activeMapId: 'sector-alpha',
    ...overrides
  });

  it('records snapshots into undoStack, clears redoStack, and updates lastActionDescription', () => {
    const props = createProps();
    const { result } = renderHook((p) => useMapHistory(p), { initialProps: props });

    expect(result.current.undoStack).toHaveLength(0);
    expect(result.current.lastActionDescription).toBe('Initial Sector State');

    act(() => {
      result.current.recordHistory('Add Blast Door');
    });

    expect(result.current.undoStack).toHaveLength(1);
    expect(result.current.undoStack[0].description).toBe('Add Blast Door');
    expect(result.current.redoStack).toHaveLength(0);
    expect(result.current.lastActionDescription).toBe('Add Blast Door');
  });

  it('caps undoStack at 51 entries (50 retained + latest snapshot) and supports handleUndo / handleRedo', () => {
    const updateMap = vi.fn();
    const props = createProps({ updateMap });
    const { result, rerender } = renderHook((p) => useMapHistory(p), { initialProps: props });

    for (let i = 1; i <= 55; i++) {
      act(() => {
        result.current.recordHistory(`Action ${i}`);
      });
    }

    expect(result.current.undoStack.length).toBeLessThanOrEqual(51);

    // Rerender with mutated tokens before undoing
    rerender({ ...props, tokens: [{ id: 'tok-1' }, { id: 'tok-2' }] });

    act(() => {
      result.current.handleUndo();
    });

    expect(updateMap).toHaveBeenCalledTimes(1);
    expect(result.current.redoStack).toHaveLength(1);

    act(() => {
      result.current.handleRedo();
    });

    expect(updateMap).toHaveBeenCalledTimes(2);
    expect(result.current.redoStack).toHaveLength(0);
  });

  it('responds to window Ctrl+Z (Undo), Ctrl+Shift+Z (Redo), and Ctrl+Y (Redo) keyboard events', () => {
    const updateMap = vi.fn();
    const props = createProps({ updateMap });
    const { result } = renderHook((p) => useMapHistory(p), { initialProps: props });

    act(() => {
      result.current.recordHistory('Place Turret');
    });
    expect(result.current.undoStack).toHaveLength(1);

    // Dispatch Ctrl+Z -> Undo
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'z', ctrlKey: true }));
    });
    expect(result.current.undoStack).toHaveLength(0);
    expect(result.current.redoStack).toHaveLength(1);
    expect(updateMap).toHaveBeenCalledTimes(1);

    // Dispatch Ctrl+Shift+Z -> Redo
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Z', ctrlKey: true, shiftKey: true }));
    });
    expect(result.current.undoStack).toHaveLength(1);
    expect(result.current.redoStack).toHaveLength(0);
    expect(updateMap).toHaveBeenCalledTimes(2);

    // Undo again then Ctrl+Y -> Redo
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'z', ctrlKey: true }));
    });
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'y', ctrlKey: true }));
    });
    expect(result.current.redoStack).toHaveLength(0);
    expect(updateMap).toHaveBeenCalledTimes(4);
  });

  it('clears undo/redo stacks on activeMapId switch and ignores Ctrl+Z inside form inputs', () => {
    const updateMap = vi.fn();
    const props = createProps({ updateMap });
    const { result, rerender } = renderHook((p) => useMapHistory(p), { initialProps: props });

    act(() => {
      result.current.recordHistory('Place Bulkhead');
    });
    expect(result.current.undoStack).toHaveLength(1);

    // Ctrl+Z dispatched on an <input> must be ignored
    const input = document.createElement('input');
    document.body.appendChild(input);
    act(() => {
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'z', ctrlKey: true, bubbles: true }));
    });
    expect(updateMap).not.toHaveBeenCalled();
    expect(result.current.undoStack).toHaveLength(1);
    document.body.removeChild(input);

    // Switching activeMapId clears both stacks and resets description
    rerender({ ...props, activeMapId: 'sector-beta', currentMap: { id: 'sector-beta', name: 'Sector Beta' } });
    expect(result.current.undoStack).toHaveLength(0);
    expect(result.current.redoStack).toHaveLength(0);
    expect(result.current.lastActionDescription).toBe('Initial Sector State');
  });

  it('strips description & timestamp metadata from undo/redo updateMap patches and gates keyboard shortcuts on enabled', () => {
    const updateMap = vi.fn();
    const props = createProps({ updateMap, enabled: false });
    const { result, rerender } = renderHook((p) => useMapHistory(p), { initialProps: props });

    act(() => {
      result.current.recordHistory('Transient Description');
    });

    // When enabled: false, window Ctrl+Z must be ignored
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'z', ctrlKey: true }));
    });
    expect(updateMap).not.toHaveBeenCalled();

    // Direct handleUndo works and omits snapshot metadata keys
    act(() => {
      result.current.handleUndo();
    });
    expect(updateMap).toHaveBeenCalledTimes(1);
    const undoPatch = updateMap.mock.calls[0][1];
    expect(undoPatch).not.toHaveProperty('description');
    expect(undoPatch).not.toHaveProperty('timestamp');

    // Direct handleRedo also omits snapshot metadata keys
    act(() => {
      result.current.handleRedo();
    });
    expect(updateMap).toHaveBeenCalledTimes(2);
    const redoPatch = updateMap.mock.calls[1][1];
    expect(redoPatch).not.toHaveProperty('description');
    expect(redoPatch).not.toHaveProperty('timestamp');

    // Re-enabling enabled: true restores Ctrl+Z / Ctrl+Y window listeners
    rerender({ ...props, enabled: true });
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'z', ctrlKey: true }));
    });
    expect(updateMap).toHaveBeenCalledTimes(3);
  });
});
