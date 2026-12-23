import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, Plus, Minus, X, Sparkles, Lock } from 'lucide-react';
import FolioTooltip from '../FolioTooltip';
import { PRIMARY_ATTRIBUTES, SUB_ATTRIBUTES, THEME_STYLES } from './poolExpansionHelpers';

export const AttributePoolPulldown = ({
  title = 'Bonus Attribute Points',
  maxPoints = 1,
  allocatedAttrs = {},
  onAllocate,
  allowedOptions = null, // e.g. ['Physical', 'Mental'] or specific attribute IDs
  colorTheme = 'cyan',
  subtitle = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const theme = THEME_STYLES[colorTheme] || THEME_STYLES.cyan;
  const dropdownRef = useRef(null);

  // Calculate total spent
  const spentPoints = useMemo(() => {
    return Object.values(allocatedAttrs).reduce((acc, val) => acc + (parseInt(val, 10) || 0), 0);
  }, [allocatedAttrs]);

  const pointsRemaining = Math.max(0, maxPoints - spentPoints);

  // Filter available attributes
  const availableAttrs = useMemo(() => {
    let list = PRIMARY_ATTRIBUTES;
    if (allowedOptions) {
      const lowerAllowed = (Array.isArray(allowedOptions) ? allowedOptions : [allowedOptions]).map(o => String(o).toLowerCase());
      if (lowerAllowed.includes('physical') && !lowerAllowed.includes('mental')) {
        list = list.filter(a => a.category === 'Physical');
      } else if (lowerAllowed.includes('mental') && !lowerAllowed.includes('physical')) {
        list = list.filter(a => a.category === 'Mental');
      } else if (lowerAllowed.length > 0) {
        list = list.filter(a => {
          const aName = a.name.toLowerCase();
          const aId = a.id.toLowerCase();
          return lowerAllowed.some(opt => opt.includes(aName) || opt.includes(aId) || aName.includes(opt));
        });
      }
    }
    return list;
  }, [allowedOptions]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div className="space-y-1.5" ref={dropdownRef}>
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Sparkles size={12} className={theme.text} />
          <span>{title}</span>
          {subtitle && <span className="text-slate-500 font-normal">({subtitle})</span>}
        </span>
        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
            pointsRemaining === 0
              ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
              : 'bg-slate-900 border-slate-700 text-amber-300'
          }`}>
            {spentPoints} / {maxPoints} Spent ({pointsRemaining} Left)
          </span>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold border transition-all flex items-center gap-1 cursor-pointer ${
              isOpen ? 'bg-slate-800 border-slate-600 text-white' : `${theme.bg} ${theme.border} ${theme.text} hover:text-white`
            }`}
          >
            <span>{isOpen ? 'Close' : 'Allocate'}</span>
            {isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
        </div>
      </div>

      {/* Selected Attributes Chips */}
      <div className="flex flex-wrap gap-1.5 min-h-[26px]">
        {Object.entries(allocatedAttrs).filter(([_, pts]) => pts > 0).length === 0 ? (
          <span className="text-[10px] text-slate-500 italic py-0.5">
            No bonus attribute points assigned yet ({maxPoints} available).
          </span>
        ) : (
          Object.entries(allocatedAttrs).filter(([_, pts]) => pts > 0).map(([attrKey, pts]) => {
            const attrObj = PRIMARY_ATTRIBUTES.find(a => a.id === attrKey || a.name.toLowerCase() === attrKey.toLowerCase());
            const attrLabel = attrObj?.name || attrKey.replace('attr-', '').toUpperCase();
            return (
              <span
                key={attrKey}
                className={`px-2 py-0.5 rounded text-[10px] font-mono border font-bold flex items-center gap-1.5 ${theme.tag}`}
              >
                <span>{attrLabel} +{pts}</span>
                <button
                  type="button"
                  onClick={() => onAllocate && onAllocate(attrKey, -1)}
                  className="text-slate-400 hover:text-red-400 font-bold ml-0.5"
                  title="Remove point"
                >
                  <X size={10} />
                </button>
              </span>
            );
          })
        )}
      </div>

      {/* Pulldown Allocation Tray */}
      {isOpen && (
        <div className="p-2.5 bg-slate-950 border border-slate-700 rounded-lg space-y-2 shadow-2xl animate-in fade-in-50 duration-100 mt-1">
          <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 border-b border-slate-800 pb-1.5">
            <span>Select Attribute to Increase:</span>
            <span className={pointsRemaining > 0 ? theme.text : 'text-slate-500'}>
              {pointsRemaining > 0 ? `${pointsRemaining} Points Available` : 'Pool Fully Allocated'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {availableAttrs.map(attr => {
              const currentPts = allocatedAttrs[attr.id] || allocatedAttrs[attr.name] || 0;
              const canAdd = pointsRemaining > 0;
              const canSub = currentPts > 0;

              return (
                <div
                  key={attr.id}
                  className={`p-1.5 rounded border flex items-center justify-between text-xs transition-colors ${
                    currentPts > 0
                      ? `${theme.bgActive} ${theme.border} text-white font-bold`
                      : 'bg-slate-900/60 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="truncate mr-1">
                    <span className="font-mono text-[11px] block truncate">{attr.name}</span>
                    <span className="text-[9px] font-mono text-slate-500">{attr.category}</span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={!canSub}
                      onClick={() => onAllocate && onAllocate(attr.id, -1)}
                      className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 hover:text-white flex items-center justify-center font-bold text-xs cursor-pointer"
                      title="Decrease point"
                    >
                      <Minus size={10} />
                    </button>
                    <span className="w-4 text-center font-mono font-bold text-xs text-cyan-300">
                      {currentPts}
                    </span>
                    <button
                      type="button"
                      disabled={!canAdd}
                      onClick={() => onAllocate && onAllocate(attr.id, 1)}
                      className={`w-5 h-5 rounded disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center font-bold text-xs cursor-pointer ${
                        canAdd ? theme.btn : 'bg-slate-800 text-slate-500'
                      }`}
                      title="Add point"
                    >
                      <Plus size={10} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};


export default AttributePoolPulldown;
