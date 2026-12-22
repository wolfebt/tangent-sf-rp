import React from 'react';
import { ChevronDown, Check, X } from 'lucide-react';

const PILLAR_ITEMS = [
  { id: 'archetype', label: 'Archetype', icon: '🛡️' },
  { id: 'species', label: 'Species', icon: '🧬' },
  { id: 'occupation', label: 'Occupation', icon: '🛠️' },
  { id: 'origin', label: 'Origin', icon: '🌍' },
  { id: 'faction', label: 'Faction', icon: '🏛️' }
];

export const IdentityPillarModalShell = ({
  activePillarModal,
  pillarDropdownRef,
  isPillarDropdownOpen,
  setIsPillarDropdownOpen,
  getPillarStatus,
  openPillarModal,
  handleBackdropMouseDown,
  handleBackdropClick,
  backdropMouseDownRef,
  handleRequestCloseModal,
  handleConfirmAndClose,
  children
}) => {
  if (!activePillarModal) return null;

  const activeMeta = PILLAR_ITEMS.find(p => p.id === activePillarModal);
  const activeIcon = activeMeta?.icon || '🛡️';
  const curSt = getPillarStatus(activePillarModal);

  return (
    <div
      className="fixed inset-0 z-[220] flex items-start justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 pt-8 sm:pt-12 md:pt-14 pb-12 overflow-y-auto select-none"
      onMouseDown={handleBackdropMouseDown}
      onClick={handleBackdropClick}
    >
      <div
        className="bg-slate-900 border border-cyan-500/50 rounded-2xl max-w-4xl w-full p-4 sm:p-6 shadow-2xl flex flex-col max-h-[88vh] text-slate-100 animate-in fade-in zoom-in-95 duration-150"
        onMouseDown={e => {
          if (backdropMouseDownRef) backdropMouseDownRef.current = false;
          e.stopPropagation();
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4 shrink-0 gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xl shrink-0">{activeIcon}</span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-950 text-cyan-400 border border-cyan-500/40 shrink-0">
                  Pillar Configurator
                </span>
                <span className="text-xs font-mono font-bold uppercase text-slate-300 truncate">
                  {activePillarModal}
                </span>
              </div>
            </div>
          </div>

          {/* Pillar Switcher Pull Down & Header Close */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="relative" ref={pillarDropdownRef}>
              <button
                type="button"
                onClick={() => setIsPillarDropdownOpen(prev => !prev)}
                className="px-2.5 sm:px-3 py-1.5 bg-slate-950/90 hover:bg-slate-800 text-slate-200 border border-cyan-500/40 hover:border-cyan-400 rounded-xl text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-sm"
                title="Switch Identity Pillar Configurator"
                aria-expanded={isPillarDropdownOpen}
                aria-haspopup="true"
              >
                <span className="text-[10px] text-slate-400 font-normal uppercase hidden sm:inline">Pillar:</span>
                <span className="flex items-center gap-1.5">
                  <span>{activeIcon}</span>
                  <span className="text-white capitalize">{activePillarModal}</span>
                </span>
                {curSt?.label && (
                  <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono border ${curSt.badgeClass}`}>
                    {curSt.isReady ? '✓' : curSt.label}
                  </span>
                )}
                <ChevronDown
                  size={13}
                  className={`text-cyan-400 transition-transform duration-200 ${isPillarDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {isPillarDropdownOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-60 sm:w-64 bg-slate-950/98 border border-cyan-500/50 rounded-xl shadow-2xl p-1.5 z-50 backdrop-blur-md flex flex-col gap-1 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 flex items-center justify-between">
                    <span>Identity Pillars</span>
                    <span className="text-slate-500 font-normal">5 Pillars</span>
                  </div>
                  <div className="flex flex-col gap-0.5 pt-1">
                    {PILLAR_ITEMS.map(p => {
                      const st = getPillarStatus(p.id);
                      const isActive = activePillarModal === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            openPillarModal(p.id);
                            setIsPillarDropdownOpen(false);
                          }}
                          className={`w-full px-2.5 py-2 rounded-lg text-xs font-mono flex items-center justify-between transition-all cursor-pointer ${
                            isActive
                              ? 'bg-slate-800 text-white border border-cyan-400/80 shadow-sm ring-1 ring-cyan-500/30'
                              : 'text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className="text-sm">{p.icon}</span>
                            <span className={`font-bold ${isActive ? 'text-cyan-300' : 'text-slate-200'}`}>
                              {p.label}
                            </span>
                          </span>
                          <div className="flex items-center gap-1.5">
                            {st?.label && (
                              <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono border ${st.badgeClass}`}>
                                {st.isReady ? '✓' : st.label}
                              </span>
                            )}
                            {isActive && <Check className="w-3.5 h-3.5 text-cyan-400" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Close Button in Header */}
            <button
              type="button"
              onClick={handleRequestCloseModal}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer border border-transparent hover:border-slate-700"
              title="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body: Scrollable Section */}
        <div className="overflow-y-auto pr-1 flex-1 custom-scrollbar">
          {children}
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between shrink-0">
          <span className="text-[11px] font-mono text-slate-400">
            All allocations save automatically to persona folio
          </span>
          <button
            type="button"
            onClick={handleConfirmAndClose}
            className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer shadow-sm"
          >
            Confirm &amp; Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default IdentityPillarModalShell;
