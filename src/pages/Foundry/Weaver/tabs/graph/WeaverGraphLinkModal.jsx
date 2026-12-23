import React from 'react';
import { Link2, X, ArrowUpDown, Plus } from 'lucide-react';
import { MANUAL_RELATIONSHIP_OPTIONS } from '../assetGraphUtils';

export function WeaverGraphLinkModal({
  isCreateLinkOpen,
  setIsCreateLinkOpen,
  handleCreateLink,
  SearchableAssetSelect,
  catalogAssets,
  newLinkSource,
  setNewLinkSource,
  newLinkTarget,
  setNewLinkTarget,
  newLinkType,
  setNewLinkType,
  newLinkNote,
  setNewLinkNote
}) {
  return (
    <>
      {isCreateLinkOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0a0f1d] border border-slate-700 rounded-2xl shadow-2xl overflow-visible font-mono text-slate-100">
            <div className="p-3 px-4 bg-[#070b13] border-b border-slate-800 rounded-t-2xl flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <Link2 size={14} />
                <span>Establish Interconnection Link</span>
              </span>
              <button
                type="button"
                onClick={() => setIsCreateLinkOpen(false)}
                className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            <form onSubmit={handleCreateLink} className="p-4 space-y-3.5">
              <SearchableAssetSelect
                label="Origin Asset (Source)"
                assets={catalogAssets}
                value={newLinkSource}
                onChange={setNewLinkSource}
              />

              <div className="flex justify-center -my-1">
                <button
                  type="button"
                  onClick={() => {
                    const prevSrc = newLinkSource;
                    setNewLinkSource(newLinkTarget);
                    setNewLinkTarget(prevSrc);
                  }}
                  className="px-2.5 py-0.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                  title="Swap Origin and Target"
                >
                  <ArrowUpDown size={11} />
                  <span>Swap Direction</span>
                </button>
              </div>

              <SearchableAssetSelect
                label="Target Asset"
                assets={catalogAssets}
                value={newLinkTarget}
                onChange={setNewLinkTarget}
                excludeId={newLinkSource}
              />

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Relationship Type
                </label>
                <select
                  value={newLinkType}
                  onChange={(e) => setNewLinkType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-xs text-slate-100 outline-none cursor-pointer"
                >
                  {MANUAL_RELATIONSHIP_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                  <span>Optional Explanatory Note / Secret Context</span>
                  <span className="text-amber-400 text-[9px]">Optional</span>
                </label>
                <textarea
                  value={newLinkNote}
                  onChange={(e) => setNewLinkNote(e.target.value)}
                  placeholder="e.g., Hidden blood feud; holds the encryption cipher to Sector 7..."
                  className="w-full h-20 bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-slate-100 placeholder-slate-500 font-sans outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsCreateLinkOpen(false)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold uppercase text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newLinkSource || !newLinkTarget || newLinkSource === newLinkTarget}
                  className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-bold text-xs uppercase tracking-wide flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Plus size={13} />
                  <span>Establish Link</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default WeaverGraphLinkModal;
