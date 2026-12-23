import React from 'react';
import { MAP_TYPES } from '../../../../components/Tactical/constants/MapConstants';

export function MapMakerShortcutsModal({
  isShortcutsModalOpen,
  setIsShortcutsModalOpen,
  isModalOpen,
  setIsModalOpen,
  createNewMap,
  newMapType,
  setNewMapType,
  newMapTitle,
  setNewMapTitle
}) {
  return (
    <>
      {isShortcutsModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsShortcutsModalOpen(false);
          }}
          className="fixed inset-0 z-[200] flex items-start justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 pt-10 sm:pt-14 pb-12 overflow-y-auto select-none font-sans"
        >
          <div className="bg-slate-900 border border-cyan-500/50 rounded-xl w-full max-w-md p-5 text-slate-100 shadow-[0_0_30px_rgba(6,182,212,0.3)] animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800 mb-4">
              <h3 className="text-base font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2 font-mono">
                <span>⌨️</span> Canvas Hotkeys & Shortcuts
              </h3>
              <button onClick={() => setIsShortcutsModalOpen(false)} className="text-slate-400 hover:text-white font-bold p-1 rounded-lg hover:bg-slate-800 transition-colors">
                ✕
              </button>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-800">
                <span className="text-slate-300 font-medium">Toggle Grid Mode (Hex / Square / Off)</span>
                <kbd className="px-2 py-0.5 bg-slate-800 text-amber-400 font-bold rounded border border-slate-700">G</kbd>
              </div>
              <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-800">
                <span className="text-slate-300 font-medium">Deploy Tactical Laser Rangefinder</span>
                <kbd className="px-2 py-0.5 bg-slate-800 text-amber-400 font-bold rounded border border-slate-700">M</kbd>
              </div>
              <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-800">
                <span className="text-slate-300 font-medium">Toggle Fog of War Tool</span>
                <kbd className="px-2 py-0.5 bg-slate-800 text-amber-400 font-bold rounded border border-slate-700">F</kbd>
              </div>
              <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-800">
                <span className="text-slate-300 font-medium">Select Tool Mode</span>
                <kbd className="px-2 py-0.5 bg-slate-800 text-amber-400 font-bold rounded border border-slate-700">V</kbd>
              </div>
              <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-800">
                <span className="text-slate-300 font-medium">Pan Tool / Temporary Pan</span>
                <kbd className="px-2 py-0.5 bg-slate-800 text-amber-400 font-bold rounded border border-slate-700">H / Space + Drag</kbd>
              </div>
              <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-800">
                <span className="text-slate-300 font-medium">Cancel Action / Clear Ruler / Deselect</span>
                <kbd className="px-2 py-0.5 bg-slate-800 text-cyan-400 font-bold rounded border border-slate-700">Esc</kbd>
              </div>
              <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-800">
                <span className="text-slate-300 font-medium">Delete Selected Canvas Node</span>
                <kbd className="px-2 py-0.5 bg-slate-800 text-red-400 font-bold rounded border border-slate-700">Del / Backspace</kbd>
              </div>
              <div className="flex justify-between items-center bg-slate-950 p-2 rounded border border-slate-800">
                <span className="text-slate-300 font-medium">Toggle Hotkeys Legend</span>
                <kbd className="px-2 py-0.5 bg-slate-800 text-amber-400 font-bold rounded border border-slate-700">?</kbd>
              </div>
            </div>

            <div className="mt-5 text-right">
              <button
                onClick={() => setIsShortcutsModalOpen(false)}
                className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-black font-bold rounded text-xs uppercase font-mono shadow-md"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
          className="fixed inset-0 z-[200] flex items-start justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 pt-10 sm:pt-14 pb-12 overflow-y-auto select-none font-sans"
        >
          <div className="bg-slate-900 border border-cyan-500/50 rounded-xl p-6 w-full max-w-md shadow-[0_0_30px_rgba(6,182,212,0.3)] text-white animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <h3 className="text-base font-bold uppercase tracking-wider text-cyan-400 font-mono flex items-center gap-2">
                <span>🗺️</span> Create New Map
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
              >
                ✕
              </button>
            </div>
            <form onSubmit={createNewMap} className="flex flex-col gap-4 font-mono">
              <div>
                <label className="block text-xs text-slate-400 uppercase mb-1">Scale / Type</label>
                <select
                  value={newMapType}
                  onChange={e => setNewMapType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 text-white p-2.5 rounded-lg focus:border-cyan-400 outline-none text-xs"
                >
                  {MAP_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-400 uppercase mb-1">Map Title</label>
                <input
                  type="text"
                  value={newMapTitle}
                  onChange={e => setNewMapTitle(e.target.value)}
                  placeholder="E.g. Sol Sector"
                  autoFocus
                  className="w-full bg-slate-950 border border-slate-700 text-white p-2.5 rounded-lg focus:border-cyan-400 outline-none text-xs font-sans"
                  required
                />
              </div>
              <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs uppercase font-bold text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-black font-bold text-xs uppercase rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all"
                >
                  Create Map
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default MapMakerShortcutsModal;
