import React from 'react';
import { applyAutoFix } from '../../../../../services/canonRulesLinterService';

export function WeaverCanonLinterDrawer({
  isCanonPanelOpen,
  canonDiagnostics,
  setIsCanonPanelOpen,
  isStoryReadOnly,
  content,
  handleContentChange
}) {
  return (
    <>
      {isCanonPanelOpen && (
        <div className="px-4 py-2 bg-slate-950/95 border-b border-amber-500/40 text-xs font-mono space-y-1.5 max-h-40 overflow-y-auto shrink-0">
          <div className="flex items-center justify-between text-[10px] uppercase font-bold text-amber-300">
            <span>Tangent v6 Canon Linter ({canonDiagnostics.length} diagnostic{canonDiagnostics.length === 1 ? '' : 's'})</span>
            <button type="button" onClick={() => setIsCanonPanelOpen(false)} className="text-slate-400 hover:text-white cursor-pointer">
              ✕
            </button>
          </div>
          {canonDiagnostics.length === 0 ? (
            <div className="text-emerald-300 text-[11px]">✓ All checks conform to Tangent SF RP v6 Canon!</div>
          ) : (
            canonDiagnostics.map((diag) => (
              <div key={diag.id} className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-amber-200">{diag.message}</div>
                  <div className="text-[10px] text-slate-400">{diag.suggestion}</div>
                </div>
                {diag.autoFixReplacement && (
                  <button
                    type="button"
                    disabled={isStoryReadOnly}
                    onClick={() => {
                      if (isStoryReadOnly) return;
                      const fixed = applyAutoFix(content, diag);
                      handleContentChange(fixed, null, 'user');
                    }}
                    className="px-2 py-1 rounded bg-amber-600 hover:bg-amber-500 text-black font-bold text-[10px] shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    Auto-Fix
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </>
  );
}

export default WeaverCanonLinterDrawer;
