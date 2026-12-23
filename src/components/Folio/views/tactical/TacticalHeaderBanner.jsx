import React from 'react';
import { AudioService } from '../../../../services/audioService';
import FolioTooltip from '../../shared/FolioTooltip';
import { ShieldCheck, Heart, Crosshair, Lock, Unlock, AlertTriangle, Skull, CheckCircle2, Cpu, X, BookOpen } from 'lucide-react';

export const TacticalHeaderBanner = ({ atDeathsDoor, characterData, folio, isDead, isIncapacitated, isLocked, isModal, isPreview, isStabilized, isSynthetic, lockPersona, onClose, onLockSheet, onSwitchToBuilder, stabilityCurrent, stabilityMax, unlockPersona }) => (
  <div className="bg-slate-900/90 border border-cyan-500/50 rounded-xl p-3 sm:p-4 backdrop-blur-md shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/60 flex items-center justify-center text-cyan-300 shadow-md shrink-0">
            {isSynthetic ? <Cpu size={22} className="text-amber-400 animate-pulse" /> : <Crosshair size={22} className="text-cyan-400 animate-pulse" />}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  AudioService.playTerminalBeep(1150, 0.02);
                  if (folio?.triggerSave) folio.triggerSave();
                  folio?.setActiveTab?.('catalog');
                }}
                className="text-base sm:text-lg font-bold font-mono uppercase text-white hover:text-cyan-300 tracking-wide truncate transition-colors cursor-pointer group flex items-center gap-1.5 text-left"
                title="Active Persona — Click to Open Persona Catalog"
              >
                <span>{characterData['char-name'] || 'UNNAMED PERSONA'}</span>
                <span className="text-[10px] text-slate-500 group-hover:text-cyan-400 font-normal hidden sm:inline">(&rarr; Catalog)</span>
              </button>
              {isSynthetic ? (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-950/80 border border-amber-500/60 text-amber-300 flex items-center gap-1">
                  <Cpu size={10} /> SYNTHETIC CHASSIS
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 flex items-center gap-1">
                  <Heart size={10} /> BIOLOGICAL
                </span>
              )}
              {isDead ? (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-red-950 border border-red-500 text-red-300 flex items-center gap-1 animate-pulse">
                  <Skull size={11} /> {isSynthetic ? 'DESTROYED' : 'DECEASED'}
                </span>
              ) : atDeathsDoor ? (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-950 border border-amber-500 text-amber-300 flex items-center gap-1 animate-pulse">
                  <AlertTriangle size={11} /> {isSynthetic ? 'CHASSIS FAILING' : `DEATH'S DOOR (${stabilityCurrent}/${stabilityMax} STAB)`}
                </span>
              ) : isStabilized ? (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-emerald-950 border border-emerald-500 text-emerald-300 flex items-center gap-1">
                  <ShieldCheck size={11} /> {isSynthetic ? 'CHASSIS STABILIZED' : 'STABILIZED (UNCONSCIOUS)'}
                </span>
              ) : isIncapacitated ? (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-rose-950 border border-rose-500 text-rose-300 flex items-center gap-1">
                  <AlertTriangle size={11} /> INCAPACITATED
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-950 border border-cyan-500/80 text-cyan-300 flex items-center gap-1">
                  <CheckCircle2 size={11} /> COMBAT ACTIVE
                </span>
              )}
              {isPreview && (
                <span 
                  className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-950/80 border border-cyan-500/60 text-cyan-300 flex items-center gap-1 shadow-sm"
                  title="Live tactical folio for VTT engagement and action checks."
                >
                  <Crosshair size={10} className="text-cyan-400" /> LIVE TACTICAL
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 flex-wrap mt-0.5">
              <p className="text-xs text-slate-400 font-mono truncate">
                {characterData['char-species'] || 'Human'} • {characterData['char-archetype'] || 'Persona'} • {characterData['char-occu'] || 'Freelancer'}
              </p>
              {isPreview && (
                <span className="hidden sm:inline text-[10.5px] font-mono text-cyan-400/80">
                  &bull; Live Tactical Folio (VTT Ready)
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Builder Switcher / Close / Lock Buttons */}
        <div className="flex items-center gap-2 self-end md:self-auto shrink-0 flex-wrap">
          <FolioTooltip
            title="Tangent SF RP Combat Rules"
            badge="Core 2d10 Mechanics"
            badgeColor="cyan"
            maxWidth={380}
            formula="Check / Attack = 2d10 + Ability Mod + Skill vs Target Defense Score"
            rules={[
              "Critical Hit: Adds +10 to the rolled 2d10 value (e.g., 20 becomes 30, 19 becomes 29 on expanded threat).",
              "Critical Failure (Fumble): Replaces the rolled 2d10 value with a flat -10 (regardless of fumble threshold).",
              "Advantage / Disadvantage: Roll two pairs of 2d10, take higher (Adv) or lower (Disadv). Cancels if both apply.",
              "Defender Wins Ties: In all active opposed defense checks, defender wins all ties!",
              "Biological Vitals: Damage depletes Vitality (stamina/shields) first, then Health (fatal flesh wounds).",
              "Synthetic Vitals: Synthetic chassis uses Structure Points (SP) exclusively. Immune to non-lethal damage."
            ]}
            tags={['2d10 Base', 'Crits = Roll + 10', 'Fumbles = -10', 'Defender Wins Ties', 'Dynamic Triage']}
            notes="Base Defense Score = 10 + Agility + Defense Rank + Modifiers. Reaction slots include Dodge (Evasion), Parry (Weapon Block), and Block (Shield). Physical Armor and Energy Shields mitigate damage before vitals attrition."
          >
            <button
              type="button"
              className="px-2.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700/90 text-cyan-300 hover:text-cyan-200 border border-cyan-500/40 hover:border-cyan-400 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all shadow-sm"
              title="View Core 2d10 Rules Reference"
            >
              <BookOpen size={12} className="text-cyan-400" />
              <span>Rules Ref</span>
            </button>
          </FolioTooltip>

          <div className="hidden md:flex items-center gap-2">
            {isPreview && (
              <button
                type="button"
                onClick={() => {
                  if (onLockSheet) onLockSheet();
                  else if (lockPersona) lockPersona();
                }}
                className="px-3 py-1.5 rounded-lg bg-cyan-950 hover:bg-cyan-800 text-cyan-300 border border-cyan-500/60 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all shadow-md hover:shadow-cyan-500/30 active:scale-95"
                title="Lock & Set this Persona for VTT Play"
              >
                <Lock size={12} className="text-cyan-400" />
                <span>Lock for VTT</span>
              </button>
            )}

            {onSwitchToBuilder && (
              <button
                type="button"
                onClick={onSwitchToBuilder}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-500 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all shadow-sm"
                title="Switch to Builder Mode"
              >
                <span>🛠️ Builder</span>
              </button>
            )}

            {!isPreview && isLocked && unlockPersona && (
              <button
                type="button"
                onClick={() => {
                  AudioService.playTerminalBeep(1100, 0.03);
                  if (unlockPersona) unlockPersona();
                  if (onSwitchToBuilder) onSwitchToBuilder();
                }}
                className="px-3 py-1.5 rounded-lg bg-amber-950/80 hover:bg-amber-900 border border-amber-500/60 text-amber-300 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all shadow-sm"
                title="Unlock persona back to development phase"
              >
                <Unlock size={12} className="text-amber-400" />
                <span>Unlock</span>
              </button>
            )}
          </div>

          {isModal && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title="Close Tactical Play Cockpit (ESC)"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
);

export default TacticalHeaderBanner;
