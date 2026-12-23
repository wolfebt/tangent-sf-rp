import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  Save,
  Eye,
  Lock,
  Unlock,
  Copy,
  ChevronDown,
  BookOpen,
  UserPlus,
  Trash2,
  RotateCcw,
  Download,
  Upload,
  FileText,
  Zap,
  Radio
} from 'lucide-react';
import { AudioService } from '../../services/audioService';

export const FolioFilesMenu = ({
  characterData,
  cloudSaveStatus,
  isLocked,
  isPlayerOverride,
  isInActiveGame,
  allowPlayerOverride,
  lockPersona,
  unlockPersona,
  clonePersonaVariant,
  handleSaveLocal,
  handleExportAsStoryElement,
  togglePersonaNetworkEngaged,
  handleOpenGuide,
  confirm,
  isReadOnly = false,
  isGuest = false
}) => {
  const isReadOnlyMode = Boolean(isReadOnly || isGuest);
  const [isOpen, setIsOpen] = useState(false);
  const [menuPos, setMenuPos] = useState({ top: 0, right: 8 });
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  const updateMenuPosition = useCallback(() => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    setMenuPos({
      top: rect.bottom + 8,
      right: Math.max(8, window.innerWidth - rect.right)
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    updateMenuPosition();

    const handlePointerDown = (event) => {
      const target = event.target;
      if (
        (buttonRef.current && buttonRef.current.contains(target)) ||
        (menuRef.current && menuRef.current.contains(target))
      ) {
        return;
      }
      setIsOpen(false);
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handleReposition = () => {
      updateMenuPosition();
    };

    window.addEventListener('pointerdown', handlePointerDown, true);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown, true);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [isOpen, updateMenuPosition]);

  const isEngaged = Boolean(
    characterData?.networkEngaged !== undefined || characterData?.isNetworkEngaged !== undefined
      ? (characterData?.networkEngaged || characterData?.isNetworkEngaged)
      : true
  );

  const closeAndRun = (fn) => () => {
    setIsOpen(false);
    fn();
  };

  const handleToggle = () => {
    AudioService.playTerminalBeep(1100, 0.02);
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        updateMenuPosition();
      }
      return next;
    });
  };

  const dropdown = isOpen && typeof document !== 'undefined'
    ? createPortal(
      <div
        ref={menuRef}
        role="menu"
        data-testid="folio-files-menu-dropdown"
        style={{
          position: 'fixed',
          top: `${menuPos.top}px`,
          right: `${menuPos.right}px`,
          zIndex: 9999
        }}
        className="w-60 max-h-[80vh] overflow-y-auto bg-[#161b22] border border-cyan-500/50 rounded-xl shadow-2xl p-1.5 text-xs flex flex-col gap-0.5 backdrop-blur-md"
      >
        {/* Sync & Lifecycle */}
        {!isReadOnlyMode && (
        <>
        <button
          type="button"
          role="menuitem"
          onClick={closeAndRun(() => {
            AudioService.playTerminalBeep(1200, 0.03);
            window.dispatchEvent(new CustomEvent('trigger-folio-save'));
          })}
          className="w-full text-left px-3 py-1.5 hover:bg-emerald-950/80 text-emerald-300 uppercase font-bold rounded-lg flex items-center justify-between cursor-pointer"
          title="All edits auto-save automatically. Click to force immediate cloud sync."
        >
          <span className="flex items-center gap-1.5">
            <Save size={13} className="text-emerald-400 shrink-0" />
            <span>Cloud Auto-Sync</span>
          </span>
          <span className="text-[10px] text-emerald-400 font-mono">
            {cloudSaveStatus === 'saving' ? 'Syncing...' : cloudSaveStatus === 'error' ? 'Retry' : 'Synced'}
          </span>
        </button>

        <button
          type="button"
          role="menuitem"
          onClick={closeAndRun(() => {
            const docId = characterData?.['character-doc-id'] || characterData?.id;
            if (docId && togglePersonaNetworkEngaged) {
              togglePersonaNetworkEngaged(docId);
            }
          })}
          className={`w-full text-left px-3 py-1.5 uppercase font-bold rounded-lg flex items-center justify-between cursor-pointer ${
            isEngaged
              ? 'hover:bg-emerald-950/80 text-emerald-300'
              : 'hover:bg-slate-800 text-slate-300'
          }`}
          title="Toggle broadcasting this operator to the Terran Data Network"
        >
          <span className="flex items-center gap-1.5">
            <Radio size={13} className={isEngaged ? 'text-emerald-400 shrink-0' : 'text-slate-400 shrink-0'} />
            <span>{isEngaged ? 'Network: Engaged' : 'Network: Standby'}</span>
          </span>
          <span className={`text-[9px] font-mono ${isEngaged ? 'text-emerald-400 font-bold' : 'text-slate-500'}`}>
            {isEngaged ? 'BROADCAST' : 'PRIVATE'}
          </span>
        </button>

        {!isLocked ? (
          <button
            type="button"
            role="menuitem"
            onClick={closeAndRun(() => {
              AudioService.playTerminalBeep(1100, 0.03);
              if (lockPersona) {
                const ok = lockPersona();
                if (ok) window.dispatchEvent(new CustomEvent('set-folio-view-mode', { detail: 'play' }));
              }
            })}
            className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/80 text-cyan-300 uppercase font-bold rounded-lg flex items-center justify-between cursor-pointer"
            title="Lock and set persona into Tactical Play Mode ready for VTT deployment"
          >
            <span className="flex items-center gap-1.5">
              <Lock size={13} className="text-cyan-400 shrink-0" />
              <span>Lock for VTT (Play Mode)</span>
            </span>
            <span className="text-[9px] text-cyan-400 font-mono">PLAY</span>
          </button>
        ) : !isPlayerOverride ? (
          !isInActiveGame ? (
            <button
              type="button"
              role="menuitem"
              onClick={closeAndRun(() => {
                AudioService.playTerminalBeep(1100, 0.03);
                if (unlockPersona) {
                  unlockPersona();
                  window.dispatchEvent(new CustomEvent('set-folio-view-mode', { detail: 'builder' }));
                }
              })}
              className="w-full text-left px-3 py-1.5 hover:bg-amber-950/80 text-amber-300 uppercase font-bold rounded-lg flex items-center justify-between cursor-pointer"
              title="Unlock folio to return to Builder Mode"
            >
              <span className="flex items-center gap-1.5">
                <Unlock size={13} className="text-amber-400 shrink-0" />
                <span>Unlock Folio (Builder Mode)</span>
              </span>
              <span className="text-[9px] text-amber-400 font-mono">EDIT</span>
            </button>
          ) : allowPlayerOverride ? (
            <button
              type="button"
              role="menuitem"
              onClick={closeAndRun(async () => {
                AudioService.playTerminalBeep(1100, 0.03);
                const res = await confirm?.({
                  title: 'Operator Override Request',
                  message: 'Enter note or reason for modifying this persona folio during active VTT session (optional, logged for Architect review):',
                  inputLabel: 'Reason / Justification',
                  placeholder: 'e.g. Architect authorized modification...',
                  confirmLabel: 'Unlock Folio'
                });
                if (res?.confirmed && unlockPersona) {
                  unlockPersona(res.value || '');
                  window.dispatchEvent(new CustomEvent('set-folio-view-mode', { detail: 'builder' }));
                }
              })}
              className="w-full text-left px-3 py-1.5 hover:bg-amber-950/80 text-amber-300 uppercase font-bold rounded-lg flex items-center justify-between cursor-pointer"
              title="Unlock folio via operator override to make changes during active VTT session"
            >
              <span className="flex items-center gap-1.5">
                <Unlock size={13} className="text-amber-400 shrink-0" />
                <span>Operator Override (Unlock)</span>
              </span>
              <span className="text-[9px] text-amber-400 font-mono">OVERRIDE</span>
            </button>
          ) : (
            <div
              role="menuitem"
              aria-disabled="true"
              className="w-full text-left px-3 py-1.5 text-slate-500 uppercase font-bold rounded-lg flex items-center gap-1.5 opacity-60 cursor-not-allowed"
              title="Operator Override is disabled by the Architect for this session. Direct folio modifications are locked."
            >
              <Lock size={13} className="text-slate-500 shrink-0" />
              <span>Locked (Override Disallowed)</span>
            </div>
          )
        ) : (
          <button
            type="button"
            role="menuitem"
            onClick={closeAndRun(() => {
              AudioService.playTerminalBeep(1100, 0.03);
              if (lockPersona) {
                const ok = lockPersona();
                if (ok) window.dispatchEvent(new CustomEvent('set-folio-view-mode', { detail: 'play' }));
              }
            })}
            className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/80 text-cyan-200 uppercase font-bold rounded-lg flex items-center justify-between cursor-pointer"
            title="Lock folio again and return to Tactical Play Mode"
          >
            <span className="flex items-center gap-1.5">
              <Lock size={13} className="text-cyan-400 shrink-0" />
              <span>Relock for VTT (Play Mode)</span>
            </span>
            <span className="text-[9px] text-cyan-400 font-mono">PLAY</span>
          </button>
        )}

        <button
          type="button"
          role="menuitem"
          onClick={closeAndRun(() => {
            AudioService.playTerminalBeep(1100, 0.03);
            clonePersonaVariant?.();
          })}
          className="w-full text-left px-3 py-1.5 hover:bg-slate-800 text-slate-200 uppercase font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
          title="Branch an unlocked development variant of this persona without modifying the set version"
        >
          <Copy size={13} className="text-cyan-400 shrink-0" />
          <span>Clone Variant</span>
        </button>

        {/* Export, Print & Import */}
        <div className="border-t border-slate-800 my-0.5" />
        </>
        )}

        <button
          type="button"
          role="menuitem"
          onClick={closeAndRun(() => {
            window.dispatchEvent(new CustomEvent('open-folio-preview'));
          })}
          className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/80 text-slate-200 uppercase font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
        >
          <Eye size={13} className="text-cyan-400 shrink-0" />
          <span>Preview / Print Folio</span>
        </button>

        {!isReadOnlyMode && (
        <>
        <button
          type="button"
          role="menuitem"
          onClick={closeAndRun(() => {
            handleSaveLocal?.();
          })}
          className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/80 text-amber-300 uppercase font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
        >
          <Download size={13} className="text-amber-400 shrink-0" />
          <span>Save to File (.json)</span>
        </button>

        <button
          type="button"
          role="menuitem"
          onClick={closeAndRun(() => {
            window.dispatchEvent(new CustomEvent('trigger-folio-export-schema'));
          })}
          className="w-full text-left px-3 py-1.5 hover:bg-emerald-950/80 text-emerald-300 uppercase font-bold rounded-lg flex items-center justify-between cursor-pointer"
          title="Export canonical v6.310 operatorCharacter.schema.json with LAW-25 Dual Units"
        >
          <span className="flex items-center gap-1.5">
            <Download size={13} className="text-emerald-400 shrink-0" />
            <span>Export Canonical Schema</span>
          </span>
          <span className="text-[9px] text-emerald-400 font-mono">v6.310</span>
        </button>

        <button
          type="button"
          role="menuitem"
          onClick={closeAndRun(() => {
            window.dispatchEvent(new CustomEvent('trigger-folio-load-local'));
          })}
          className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/80 text-amber-300 uppercase font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
        >
          <Upload size={13} className="text-amber-400 shrink-0" />
          <span>Load File / Story Element</span>
        </button>

        <button
          type="button"
          role="menuitem"
          onClick={closeAndRun(() => {
            handleExportAsStoryElement?.();
          })}
          className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/80 text-cyan-300 uppercase font-bold rounded-lg flex items-center justify-between cursor-pointer"
        >
          <span className="flex items-center gap-1.5">
            <FileText size={13} className="text-cyan-400 shrink-0" />
            <span>Export Story Element</span>
          </span>
          <span className="text-[10px] text-cyan-400 font-mono">ADE Studio</span>
        </button>

        {/* Creation, Help & Reset */}
        <div className="border-t border-slate-800 my-0.5" />

        <button
          type="button"
          role="menuitem"
          onClick={closeAndRun(() => {
            window.dispatchEvent(new CustomEvent('open-folio-guided-creator'));
          })}
          className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/80 text-cyan-300 uppercase font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
        >
          <Zap size={13} className="text-amber-400 shrink-0" />
          <span>New Operator (Guided)</span>
        </button>

        <button
          type="button"
          role="menuitem"
          onClick={closeAndRun(() => {
            window.dispatchEvent(new CustomEvent('open-folio-new-character'));
          })}
          className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/80 text-slate-200 uppercase font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
        >
          <UserPlus size={13} className="text-cyan-400 shrink-0" />
          <span>New Operator (Manual)</span>
        </button>

        <button
          type="button"
          role="menuitem"
          onClick={closeAndRun(() => {
            window.dispatchEvent(new CustomEvent('open-folio-pull-mcm'));
          })}
          className="w-full text-left px-3 py-1.5 hover:bg-purple-950/80 text-purple-300 uppercase font-bold rounded-lg flex items-center justify-between cursor-pointer"
          title="Pull an NPC or Persona from the Modular Character Matrix (MCM) into Persona Folio"
        >
          <span className="flex items-center gap-1.5">
            <span>🧬</span>
            <span>Pull from MCM</span>
          </span>
          <span className="text-[9px] text-purple-400 font-mono">MATRIX</span>
        </button>
        </>
        )}

        <button
          type="button"
          role="menuitem"
          onClick={closeAndRun(() => {
            if (handleOpenGuide) {
              handleOpenGuide('folio');
            } else {
              window.dispatchEvent(new CustomEvent('open-folio-guide'));
            }
          })}
          className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/80 text-slate-200 uppercase font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
        >
          <BookOpen size={13} className="text-cyan-400 shrink-0" />
          <span>User Guide &amp; Manual</span>
        </button>

        {!isReadOnlyMode && (
        <>
        <div className="border-t border-slate-800 my-0.5" />

        <button
          type="button"
          role="menuitem"
          onClick={closeAndRun(() => {
            window.dispatchEvent(new CustomEvent('open-folio-clear-character'));
          })}
          className="w-full text-left px-3 py-1.5 hover:bg-slate-800 text-slate-400 uppercase font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw size={13} className="text-slate-400 shrink-0" />
          <span>Clear Folio Data</span>
        </button>

        <button
          type="button"
          role="menuitem"
          onClick={closeAndRun(() => {
            window.dispatchEvent(new CustomEvent('open-folio-delete-character'));
          })}
          className="w-full text-left px-3 py-1.5 hover:bg-red-950/80 text-red-400 uppercase font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
        >
          <Trash2 size={13} className="text-red-400 shrink-0" />
          <span>Delete Operator</span>
        </button>
        </>
        )}
      </div>,
      document.body
    )
    : null;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        data-testid="folio-files-menu-btn"
        onClick={handleToggle}
        className="px-2 sm:px-2.5 py-1 bg-[#161b22] hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 rounded-lg text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer shrink-0 transition-colors active:scale-95"
        title="Folio System Tools & File Actions Menu"
      >
        <span className="hidden sm:inline">Files</span>
        <span className="sm:hidden">☰</span>
        <ChevronDown size={11} className="text-cyan-400" />
      </button>
      {dropdown}
    </>
  );
};

export default FolioFilesMenu;
