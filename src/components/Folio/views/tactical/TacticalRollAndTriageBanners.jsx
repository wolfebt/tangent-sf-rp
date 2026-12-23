import React from 'react';
import { Dices, Shield, ShieldCheck, Skull, Sparkles } from 'lucide-react';
export const TacticalRollAndTriageBanners = ({ LAW45_ACTION_STEPS, atDeathsDoor, burnEssenceAmount, curEssenceTactical, currentForceFieldMP, forceFieldDR, forceFieldMaxMP, handleAdjustForceFieldMP, handleAdvanceDeathTurn, handleOverchannelBurn, handleQuickHeal, handleRevivifyPersona, handleStabilizePersona, isAwakenedTactical, isDead, isStabilized, isSynthetic, latestTacticalRoll, maxEssenceTactical, setBurnEssenceAmount, setLatestTacticalRoll, setShowFieldControls, setSuccessiveActionStep, showFieldControls, stabilityCurrent, stabilityMax, successiveActionStep }) => (
  <>
      {/* 2. Live Tactical Roll HUD Result Banner */}
      {latestTacticalRoll && (
        <div className={`p-2.5 px-4 rounded-xl border flex items-center justify-between gap-2 backdrop-blur-md shadow-lg transition-all animate-in fade-in duration-200 ${
          latestTacticalRoll.isCrit 
            ? 'bg-amber-950/80 border-amber-400/80 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.25)]' 
            : latestTacticalRoll.isFumble 
            ? 'bg-red-950/80 border-red-500 text-red-200 shadow-[0_0_15px_rgba(239,68,68,0.25)]' 
            : 'bg-cyan-950/70 border-cyan-500/60 text-cyan-200'
        }`}>
          <div className="flex items-center gap-2 text-xs font-mono min-w-0">
            <Dices size={16} className={latestTacticalRoll.isCrit ? 'text-amber-400 animate-spin shrink-0' : 'text-cyan-400 shrink-0'} />
            <div className="truncate">
              <span className="font-bold text-slate-100">{latestTacticalRoll.label}:</span>{' '}
              <span className="text-white font-bold text-sm bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700 ml-1">
                {latestTacticalRoll.total}
              </span>{' '}
              <span className="text-slate-400 text-[11px] ml-1">
                ({latestTacticalRoll.expression} &bull; Rolls: [{latestTacticalRoll.rolls?.map(r => r.value ?? r).join(', ')}])
              </span>
            </div>
            {latestTacticalRoll.isCrit && (
              <span className="px-2 py-0.5 rounded bg-amber-400 text-black text-[9.5px] font-bold uppercase tracking-wider shrink-0 shadow">
                CRITICAL SUCCESS!
              </span>
            )}
            {latestTacticalRoll.isFumble && (
              <span className="px-2 py-0.5 rounded bg-red-600 text-white text-[9.5px] font-bold uppercase tracking-wider shrink-0 shadow">
                FUMBLE!
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setLatestTacticalRoll(null)}
            className="text-slate-400 hover:text-white text-xs font-bold leading-none p-1 shrink-0 cursor-pointer"
            title="Dismiss Roll Banner"
          >
            ×
          </button>
        </div>
      )}

      {/* 2B. v6.310 Tactical Action & Mitigation Bar (LAW-45 7-Action Line • LAW-51 Force Field MP • LAW-54 Overchannel Burn) */}
      <div className="bg-slate-900/85 border border-slate-800 rounded-xl p-2.5 sm:p-3 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 text-[10px] font-mono">
        {/* LAW-45 7-Action Successive Line Stepper */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-cyan-400 font-bold uppercase tracking-wider mr-1">LAW-45 Actions:</span>
          {LAW45_ACTION_STEPS.map(item => (
            <button
              key={item.step}
              type="button"
              onClick={() => setSuccessiveActionStep(item.step)}
              title={`Action #${item.step} (${item.pen}): Requires Effective Rank ${item.gate}`}
              className={`px-2 py-0.5 rounded border font-bold cursor-pointer transition-colors ${
                successiveActionStep === item.step
                  ? 'bg-cyan-950 border-cyan-400 text-cyan-200 ring-1 ring-cyan-400/60'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.label}{item.step >= 3 ? ` [${item.gate}]` : ''}
            </button>
          ))}
          {successiveActionStep > 1 && (
            <button
              type="button"
              onClick={() => setSuccessiveActionStep(1)}
              className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 font-bold cursor-pointer"
            >
              Reset Round
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* LAW-51 Force Field MP Tracker */}
          {(forceFieldDR > 0 || showFieldControls) ? (
            <div className="flex items-center gap-1.5 bg-slate-950 border border-cyan-900/70 px-2 py-1 rounded-lg">
              <Shield size={11} className="text-cyan-400" />
              <span className="text-cyan-300 font-bold">Field DR {forceFieldDR}:</span>
              <span className="text-slate-200 font-bold">{currentForceFieldMP}/{forceFieldMaxMP} MP</span>
              <button
                type="button"
                onClick={() => handleAdjustForceFieldMP(-5)}
                className="px-1.5 py-0.5 rounded bg-slate-900 hover:bg-rose-950 border border-slate-700 text-rose-300 cursor-pointer"
                title="Spend 5 Matrix Points"
              >
                -5
              </button>
              <button
                type="button"
                onClick={() => handleAdjustForceFieldMP(5)}
                className="px-1.5 py-0.5 rounded bg-slate-900 hover:bg-emerald-950 border border-slate-700 text-emerald-300 cursor-pointer"
                title="Regenerate 5 Matrix Points (LAW-51)"
              >
                +5 MP
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowFieldControls(true)}
              className="px-2 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-cyan-300 cursor-pointer"
            >
              + Force Field MP
            </button>
          )}

          {/* LAW-54 Essence Overchannel Burn */}
          {isAwakenedTactical && (
            <div className="flex items-center gap-1.5 bg-purple-950/50 border border-purple-700/60 px-2 py-1 rounded-lg" title="LAW-20: 0 KP may ever be spent on Metaphysics. Overchannel Burn inflicts 2 unmitigated Vitality (or SP) per 1 Essence past 0.">
              <Sparkles size={11} className="text-purple-400" />
              <span className="text-purple-200 font-bold">ESS {curEssenceTactical}/{maxEssenceTactical}</span>
              <input
                type="number"
                min="1"
                value={burnEssenceAmount}
                onChange={(e) => setBurnEssenceAmount(e.target.value)}
                aria-label="Overchannel Essence amount"
                className="w-10 px-1 py-0.5 bg-slate-950 border border-purple-700/60 rounded text-center text-purple-200"
              />
              <button
                type="button"
                onClick={handleOverchannelBurn}
                className="px-2 py-0.5 rounded bg-purple-800 hover:bg-purple-700 text-white font-bold cursor-pointer"
              >
                LAW-54 Burn
              </button>
              <span className="text-[9px] text-purple-300/80 hidden xl:inline">0 KP</span>
            </div>
          )}
        </div>
      </div>

      {/* 3. Emergency Triage Banner (When at Death's Door, Dead, or Stabilized at 0 HP) */}
      {(atDeathsDoor || isDead || isStabilized) && (
        isStabilized && !isDead ? (
          <div className="bg-emerald-950/90 border-2 border-emerald-500/80 rounded-xl p-3 sm:p-4 backdrop-blur-md shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-emerald-200">
            <div className="flex items-center gap-3">
              <ShieldCheck size={28} className="text-emerald-400 shrink-0" />
              <div>
                <div className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-emerald-300">
                  LIFE STATUS: {isSynthetic ? 'CHASSIS STABILIZED (SHUTDOWN)' : 'PERSONA STABILIZED (COMATOSE)'}
                </div>
                <p className="text-xs text-emerald-300/80">
                  {isSynthetic 
                    ? 'Emergency repairs secured chassis integrity. Death clock halted. Apply repairs to restore online operations.' 
                    : 'Death clock has been halted. Persona remains unconscious at 0 HP. Apply medical healing or Rest to restore consciousness.'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleQuickHeal(5, isSynthetic ? 'structure' : 'health')}
                className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white font-mono text-xs font-bold rounded uppercase cursor-pointer transition-colors shadow"
              >
                {isSynthetic ? '⚡ Emergency Repair (+5 SP)' : '💉 Administer Med (+5 HP)'}
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-red-950/90 border-2 border-red-500 rounded-xl p-3 sm:p-4 backdrop-blur-md shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-red-200 animate-pulse">
            <div className="flex items-center gap-3">
              <Skull size={28} className="text-red-400 shrink-0" />
              <div>
                <div className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-red-300">
                  CRITICAL LIFE STATUS: {isDead ? (isSynthetic ? 'CHASSIS DESTROYED' : 'PERSONA PERISHED') : (isSynthetic ? 'CATASTROPHIC STRUCTURAL FAILURE' : `MORTALITY STATE: ${stabilityCurrent} / ${stabilityMax} STABILITY (STA + 5)`)}
                </div>
                <p className="text-xs text-red-300/80">
                  {isDead 
                    ? (isSynthetic ? 'Chassis suffered total mechanical failure. Requires shipyard reconstruction.' : 'Persona has succumbed to trauma. Requires high-tier medical resuscitation.')
                    : (isSynthetic ? 'Structural Integrity at 0. Unit requires immediate emergency repairs.' : 'Health and Vitality are both at 0. Persona must be stabilized before death clock expires.')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {!isDead ? (
                <>
                  <button
                    type="button"
                    onClick={handleStabilizePersona}
                    className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white font-mono text-xs font-bold rounded uppercase cursor-pointer transition-colors shadow flex items-center gap-1.5"
                  >
                    <span>{isSynthetic ? '🔧 Emergency Stabilize' : '🩹 Stabilize Persona'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleAdvanceDeathTurn}
                    className="px-3 py-1.5 bg-red-800 hover:bg-red-700 text-white font-mono text-xs font-bold rounded uppercase cursor-pointer transition-colors shadow flex items-center gap-1.5"
                  >
                    <span>⏳ Advance Turn (-1)</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleRevivifyPersona}
                  className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold rounded uppercase cursor-pointer transition-colors shadow flex items-center gap-1.5"
                >
                  <span>⚡ {isSynthetic ? 'Reconstruct Unit' : 'Revivify Persona'}</span>
                </button>
              )}
            </div>
          </div>
        )
      )}

  </>
);
export default React.memo(TacticalRollAndTriageBanners);