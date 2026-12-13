import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useDirtyModalClose } from '../../../../hooks/useDirtyModalClose';
import {
  NARRATIVE_SCALE_TIERS,
  NARRATIVE_REALM_TYPES
} from '../../../../utils/narrativeLayerGraph.js';

export default function NewStoryModal({
  isOpen,
  onClose,
  onCreateStory,
  storyCatalog = [],
  defaultParentStoryId = ''
}) {
  const [newStoryTitle, setNewStoryTitle] = useState('New Story Module');
  const [scaleTier, setScaleTier] = useState('world');
  const [realmType, setRealmType] = useState('prime');
  const [parentStoryId, setParentStoryId] = useState(defaultParentStoryId || '');

  useEffect(() => {
    if (isOpen) {
      setNewStoryTitle('New Story Module');
      setScaleTier('world');
      setRealmType('prime');
      setParentStoryId(defaultParentStoryId || '');
    }
  }, [isOpen, defaultParentStoryId]);

  const isDirty = Boolean(newStoryTitle.trim() && newStoryTitle.trim() !== 'New Story Module');

  const { handleRequestClose, handleBackdropClick } = useDirtyModalClose({
    isOpen,
    isDirty,
    onClose,
    title: 'Discard New Story Module?',
    message: 'You have entered a custom title for this module. Discard and exit?'
  });

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (newStoryTitle.trim()) {
      const hasCustomLayers =
        scaleTier !== 'world' || realmType !== 'prime' || Boolean(parentStoryId);
      if (hasCustomLayers) {
        onCreateStory(newStoryTitle.trim(), '', {
          scaleTier,
          realmType,
          parentStoryId: parentStoryId || null
        });
      } else {
        onCreateStory(newStoryTitle.trim());
      }
      onClose();
    }
  };

  return (
    <div 
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[300] flex items-start sm:items-center justify-center bg-black/80 backdrop-blur-sm p-4 pt-10 sm:pt-16 pb-8 overflow-y-auto font-mono select-none"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 border-2 border-cyan-400/80 rounded-2xl max-w-md w-full my-auto max-h-[calc(100vh-4rem)] p-6 shadow-[0_0_40px_rgba(6,182,212,0.3)] space-y-4 animate-in fade-in zoom-in-95 duration-150"
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
            <span className="text-base">✨</span>
            <span>Create New Story Module</span>
          </h3>
          <button
            type="button"
            onClick={handleRequestClose}
            className="text-slate-400 hover:text-white cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
        <div>
          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
            Story Module Title
          </label>
          <input
            type="text"
            autoFocus
            value={newStoryTitle}
            onChange={(e) => setNewStoryTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSubmit();
              if (e.key === 'Escape') handleRequestClose();
            }}
            className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 text-slate-100 px-3 py-2 rounded-xl text-xs outline-none"
            placeholder="e.g. Operation Voidfall"
          />
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <label className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Scale Tier
            </span>
            <select
              aria-label="New Story Scale Tier"
              value={scaleTier}
              onChange={(e) => setScaleTier(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-slate-100 px-2 py-1.5 rounded-lg text-xs outline-none"
            >
              {NARRATIVE_SCALE_TIERS.map((tier) => (
                <option key={tier.id} value={tier.id}>
                  {tier.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Realm Type
            </span>
            <select
              aria-label="New Story Realm Type"
              value={realmType}
              onChange={(e) => setRealmType(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-slate-100 px-2 py-1.5 rounded-lg text-xs outline-none"
            >
              {NARRATIVE_REALM_TYPES.map((realm) => (
                <option key={realm.id} value={realm.id}>
                  {realm.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        {Array.isArray(storyCatalog) && storyCatalog.length > 0 && (
          <label className="flex flex-col gap-1 text-xs">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Nest Under Parent Collection (Optional)
            </span>
            <select
              aria-label="Nest Under Parent Collection"
              value={parentStoryId}
              onChange={(e) => setParentStoryId(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-slate-100 px-2.5 py-1.5 rounded-lg text-xs outline-none"
            >
              <option value="">None (Standalone Root Collection)</option>
              {storyCatalog.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.projectName || s.title || s.id}
                </option>
              ))}
            </select>
          </label>
        )}
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={handleRequestClose}
            className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl uppercase tracking-wider cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!newStoryTitle.trim()}
            onClick={handleSubmit}
            className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl uppercase tracking-wider cursor-pointer shadow-md disabled:opacity-50"
          >
            Create Module
          </button>
        </div>
      </div>
    </div>
  );
}
