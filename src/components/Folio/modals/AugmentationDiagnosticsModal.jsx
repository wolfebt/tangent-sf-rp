import React from 'react';
import {
  X,
  Activity,
  Shield,
  Zap,
  Layers,
  AlertTriangle,
  Cpu,
  Coins
} from 'lucide-react';
import { calculateAugmentationV6Ledger } from '../../../engines/tangentComplexEngines';

const BODY_SLOT_KEYS = [
  { id: 'Head', label: 'Head', max: 10, icon: Zap },
  { id: 'Torso', label: 'Torso', max: 50, icon: Shield },
  { id: 'LeftArm', label: 'Left Arm', max: 30, icon: Activity },
  { id: 'RightArm', label: 'Right Arm', max: 30, icon: Activity },
  { id: 'LeftLeg', label: 'Left Leg', max: 40, icon: Layers },
  { id: 'RightLeg', label: 'Right Leg', max: 40, icon: Layers }
];

export const AugmentationDiagnosticsModal = ({
  isOpen,
  onClose,
  characterData,
  ledger: propLedger = null,
  bodyBreakdown: propBodyBreakdown = null,
  campaignTL = 3,
  wealthScore = 0
}) => {
  if (!isOpen) return null;

  const ledger = propLedger || calculateAugmentationV6Ledger(characterData || {});
  const bodyBreakdown = propBodyBreakdown || ledger.bodyBreakdown;
  const totalUsed = bodyBreakdown.totalUsedNodes ?? bodyBreakdown.totalNodes ?? 0;
  const totalMax = bodyBreakdown.totalMaxCapacity ?? bodyBreakdown.maxNodes ?? 200;
  const stigma = ledger.stigma || { level: 'None', penalty: 0, description: '' };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 pt-10 sm:pt-16 pb-8 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200" onClick={onClose}>
      <div
        className="bg-slate-950 border-2 border-cyan-400/80 rounded-2xl w-full max-w-5xl my-auto max-h-[calc(100vh-4rem)] sm:max-h-[92vh] flex flex-col shadow-[0_0_40px_rgba(6,182,212,0.3)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-cyan-900/60 bg-slate-900/80 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-cyan-950/80 border border-cyan-500/50 text-cyan-400">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold uppercase tracking-wider text-slate-100 flex items-center gap-2 font-mono">
                <span>Anatomical Diagnostics &amp; v6.310 Ledger</span>
              </h2>
              <p className="text-xs text-slate-400">
                Straight CP pricing (0/1/2/5/10, zero bundle credits), 200-Node anatomical chassis, Stigma thresholds &amp; LAW-13 EUFT hardware costs.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Close diagnostics window"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 custom-scrollbar text-xs">
          {/* Straight CP, Stigma & EUFT Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-slate-900/90 border border-amber-900/60 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-amber-400 font-bold">
                <Cpu className="w-3.5 h-3.5" /> Straight CP Pricing (Zero Bundles)
              </div>
              <div className="text-2xl font-bold font-mono text-amber-300">{ledger.totalCP} CP</div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Civilian utility (TL 3+): <strong>0 CP</strong> &bull; Sub-options / TL 5: <strong>1 CP</strong> (2 CP floor for active apex) &bull; Standard invasive: <strong>2 CP</strong> &bull; FBC: <strong>10 CP</strong> (5 CP at TL 5).
              </p>
            </div>

            <div className="bg-slate-900/90 border border-rose-900/60 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-rose-400 font-bold">
                <AlertTriangle className="w-3.5 h-3.5" /> Augmentation Stigma
              </div>
              <div className="text-2xl font-bold font-mono text-rose-300">
                {stigma.level} ({stigma.penalty})
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {ledger.invasiveCount} invasive implant{ledger.invasiveCount === 1 ? '' : 's'}{ledger.hasFBC ? ' + Full Body Conversion' : ''}. Thresholds: 1-3 Minor (-2), 4-6 Moderate (-4), 7+/FBC Severe (-6).
              </p>
            </div>

            <div className="bg-slate-900/90 border border-emerald-900/60 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-emerald-400 font-bold">
                <Coins className="w-3.5 h-3.5" /> EUFT Hardware Cost (LAW-13)
              </div>
              <div className="text-2xl font-bold font-mono text-emerald-300">
                {ledger.totalCredits.toLocaleString()} Ꞓ
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Peak Item CR: <strong>{ledger.highestItemCR || 0}</strong> &bull; Operator WS: <strong>{wealthScore}</strong> &bull; Personal TL: <strong>{campaignTL}</strong>.
              </p>
            </div>
          </div>

          {/* Anatomical Body Chart (200-Node Chassis) */}
          <div className="bg-slate-900/90 border border-cyan-900/50 rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-cyan-950/80 pb-3">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  <span>Anatomical Body Chart &amp; 200-Node Limits</span>
                </h3>
                <p className="text-[11px] text-slate-400">
                  Each anatomical sector has strict node displacement caps. Exceeding limits induces structural overload.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-slate-400">Total Body Nodes:</span>
                <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded border ${
                  totalUsed > totalMax
                    ? 'bg-rose-950 border-rose-500 text-rose-300'
                    : 'bg-cyan-950 border-cyan-500/50 text-cyan-300'
                }`}>
                  {totalUsed} / {totalMax} Nodes
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {BODY_SLOT_KEYS.map((slot) => {
                const IconComponent = slot.icon;
                const slotData = bodyBreakdown.slots[slot.id] || { usedNodes: 0, items: [] };
                const used = slotData.usedNodes ?? slotData.nodes ?? 0;
                const isOver = used > slot.max;
                const pct = Math.min(100, Math.round((used / slot.max) * 100));

                return (
                  <div
                    key={slot.id}
                    className={`rounded-xl p-3.5 border transition-all ${
                      isOver
                        ? 'bg-rose-950/30 border-rose-600/80 shadow-[0_0_12px_rgba(244,63,94,0.15)]'
                        : 'bg-slate-950/60 border-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <IconComponent className={`w-4 h-4 ${isOver ? 'text-rose-400' : 'text-cyan-400'}`} />
                        <h4 className="font-bold text-slate-200 text-xs">{slot.label}</h4>
                      </div>
                      <span className={`font-mono text-[11px] font-bold ${isOver ? 'text-rose-400' : 'text-slate-300'}`}>
                        {used} / {slot.max} Nodes
                      </span>
                    </div>

                    <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden border border-slate-800 mb-2">
                      <div
                        className={`h-full transition-all duration-300 ${isOver ? 'bg-rose-500' : 'bg-cyan-400'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div className="space-y-1">
                      {slotData.items.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {slotData.items.map((item, i) => (
                            <span
                              key={i}
                              className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300"
                            >
                              {item.name || 'Aug'} ({item.calculatedNodes ?? item.nodes ?? 0}N)
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-500 italic font-mono">No hardware installed</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/60 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-200 text-xs font-mono font-bold uppercase transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default AugmentationDiagnosticsModal;
