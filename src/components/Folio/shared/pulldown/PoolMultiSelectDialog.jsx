import React, { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

export const PoolMultiSelectDialog = ({
  isOpen,
  onClose,
  title,
  subtitle = '',
  badgeContent = null,
  theme = {},
  children
}) => {
  const titleId = useId();
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (isOpen) {
      if (typeof el.showModal === 'function') {
        if (!el.open) el.showModal();
      } else {
        el.setAttribute('open', '');
      }
    } else if (typeof el.close === 'function') {
      if (el.open) el.close();
    } else {
      el.removeAttribute('open');
    }
  }, [isOpen]);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    const handleNativeClose = () => {
      if (isOpen && onClose) onClose();
    };
    const isOutsideDialog = (e) => {
      const r = el.getBoundingClientRect();
      if (!r || (r.width === 0 && r.height === 0)) return false;
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const handlePointerDown = (e) => {
      pressedOutsideRef.current = isOutsideDialog(e);
    };
    const handlePointerUp = (e) => {
      if (pressedOutsideRef.current && isOutsideDialog(e)) {
        if (onClose) onClose();
      }
      pressedOutsideRef.current = false;
    };
    el.addEventListener('close', handleNativeClose);
    el.addEventListener('pointerdown', handlePointerDown);
    el.addEventListener('pointerup', handlePointerUp);
    return () => {
      el.removeEventListener('close', handleNativeClose);
      el.removeEventListener('pointerdown', handlePointerDown);
      el.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="m-auto w-[95vw] max-w-3xl max-h-[85dvh] rounded-xl border border-slate-700 bg-slate-950 text-slate-100 shadow-2xl p-0 open:flex open:flex-col overflow-hidden"
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-800 bg-slate-900/95 shrink-0">
        <div className="min-w-0">
          <h1 id={titleId} className={`text-sm font-bold uppercase tracking-wider truncate ${theme.text || 'text-cyan-300'}`}>
            {title}
          </h1>
          {subtitle && (
            <p className="text-[11px] text-slate-400 truncate mt-0.5">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {badgeContent}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3">
        {children}
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-t border-slate-800 bg-slate-900/95 shrink-0">
        <span className="text-[11px] font-mono text-slate-400">
          Click rows to multi-select, then click Done.
        </span>
        <button
          type="button"
          onClick={onClose}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${theme.btn || 'bg-cyan-600 hover:bg-cyan-500 text-white border-cyan-500'}`}
        >
          Done
        </button>
      </div>
    </dialog>
  );
};


export default PoolMultiSelectDialog;
