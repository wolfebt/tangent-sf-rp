import React from 'react';
import { Bot, Tag, AlertTriangle } from 'lucide-react';

export const BastionRulesManifestoModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="BASTION Key Instructions & Rules Manifesto"
      className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
    >
      <div className="bg-[#0d1117] border border-purple-500/50 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden ring-1 ring-white/10">
        <div className="flex justify-between items-center p-4 border-b border-purple-900/60 bg-purple-950/40">
          <div className="flex items-center gap-2.5">
            <Bot size={22} className="text-purple-400" />
            <div>
              <h3 className="text-base font-black text-white uppercase tracking-wider">
                BASTION Key Instructions &amp; Rules Manifesto
              </h3>
              <p className="text-[11px] text-purple-300/80">Canonical Protocols, Setting Economatrix &amp; Resolution Rules</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close BASTION Instructions"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer text-sm"
          >
            ✕
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-xs text-slate-300 leading-relaxed font-sans">
          {/* 1. The 5 Pillars Synthesis Protocol */}
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-cyan-500/40 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-base">🏛️</span>
              <h4 className="font-bold text-sm text-cyan-300 uppercase tracking-wider">
                1. The 5 Canonical Pillars Pipeline
              </h4>
            </div>
            <p className="text-slate-300">
              Personas in Tangent SFF RPG must be canonically synthesized through the 5-pillar sequence:
            </p>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
              <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-600/60 font-bold">1. Concept &amp; Archetype</span>
              <span className="text-slate-500">→</span>
              <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-600/60 font-bold">2. Species Lineage</span>
              <span className="text-slate-500">→</span>
              <span className="px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-600/60 font-bold">3. Faction Allegiance</span>
              <span className="text-slate-500">→</span>
              <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-600/60 font-bold">4. Homeworld Origin</span>
              <span className="text-slate-500">→</span>
              <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-600/60 font-bold">5. Professional Occupation</span>
            </div>
            <p className="text-[11px] text-slate-400">
              BASTION never fabricates lore outside the Cortex database. Every option provides calibrated attribute modifiers, traits, features, and dedicated skill packages.
            </p>
          </div>

          {/* 2. Budget & Point Buy Economics */}
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-amber-500/40 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-base">⚖️</span>
              <h4 className="font-bold text-sm text-amber-300 uppercase tracking-wider">
                2. 150 CP Starting Budget &amp; 60 SP Foundation
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-[11px]">
              <div className="p-2 bg-slate-950 rounded border border-slate-800">
                <span className="text-amber-400 font-bold block">150 Creation Points (CP):</span>
                <ul className="list-disc list-inside text-slate-400 space-y-0.5 mt-1">
                  <li>Raw Core Attributes: 5 CP per point</li>
                  <li>General Traits: 1 CP each</li>
                  <li>General Features: 3 CP each</li>
                  <li>Tech/Meta Tier Upgrades: 10 CP per level</li>
                </ul>
              </div>
              <div className="p-2 bg-slate-950 rounded border border-slate-800">
                <span className="text-emerald-400 font-bold block">60 SP Foundation Packages:</span>
                <ul className="list-disc list-inside text-slate-400 space-y-0.5 mt-1">
                  <li>Origin Society Package: 20 SP</li>
                  <li>Faction Allegiance Package: 20 SP</li>
                  <li>Occupation Career Package: 20 SP</li>
                  <li>Open Skill Point Buy: 1 CP per rank</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 3. Setting Tiers & Economatrix Law */}
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-purple-500/40 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-base">🔮</span>
              <h4 className="font-bold text-sm text-purple-300 uppercase tracking-wider">
                3. Setting Tiers (TL/ML) &amp; Economatrix Law
              </h4>
            </div>
            <p className="text-slate-300">
              Technology Level (TL 0–5) and Meta Level (ML 0–5) define the operational paradigm of the campaign setting and hardware capabilities. Baseline setting for standard personas is <strong>TL3 / ML3 (0 CP)</strong>.
            </p>
            <div className="p-2.5 bg-slate-950 rounded-lg border border-purple-800/60 font-mono text-[11px] text-purple-200">
              <div className="font-bold text-cyan-300">Canonical Economatrix Pricing Formula (TSC):</div>
              <div className="text-base text-amber-300 font-black py-1">
                Value (Cr) = 10 &times; 4<sup>(Crafting DC / 5)</sup>
              </div>
              <div className="text-[10px] text-slate-400">
                Cost is determined solely by final Crafting DC (which incorporates chassis, sockets, design aspects, and TL/ML modifiers). Purchase DC = Crafting DC &le; Wealth Score.
              </div>
            </div>
          </div>

          {/* 4. Searchable Keywords (+Weight) vs. Negative Railguards */}
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-emerald-500/40 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-base">🏷️</span>
              <h4 className="font-bold text-sm text-emerald-300 uppercase tracking-wider">
                4. Keywords (+Weight) &amp; Negative Railguards
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <div className="p-2 bg-slate-950 rounded border border-emerald-800/40 space-y-1">
                <span className="text-emerald-400 font-bold block flex items-center gap-1">
                  <Tag size={12} /> Positive Keywords (+Weight)
                </span>
                <p className="text-slate-400">
                  Open descriptors entered by operators or tagged canonically. When persona concept matches positive keywords, BASTION awards synergy score boosts and operators gain situational competence.
                </p>
              </div>
              <div className="p-2 bg-slate-950 rounded border border-red-800/40 space-y-1">
                <span className="text-red-400 font-bold block flex items-center gap-1">
                  <AlertTriangle size={12} /> Negative Keywords (Railguards)
                </span>
                <p className="text-slate-400">
                  Canonical boundaries, contraindications, and forbidden interactions. BASTION alerts operators whenever selections violate negative railguards to prevent contradictory narrative builds.
                </p>
              </div>
            </div>
          </div>

          {/* 5. Dual 2d10 Combat Resolution Engine */}
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-blue-500/40 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-base">🎲</span>
              <h4 className="font-bold text-sm text-blue-300 uppercase tracking-wider">
                5. Dual 2d10 Resolution Engine &amp; Combat Economy
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[10px]">
              <div className="p-2 bg-slate-950 rounded border border-slate-800">
                <span className="text-cyan-400 font-bold block">CR 15 Benchmark:</span>
                <span className="text-slate-400 block mt-0.5">2d10 + Stat + Skill Rank vs. Critical Rating 15.</span>
              </div>
              <div className="p-2 bg-slate-950 rounded border border-slate-800">
                <span className="text-amber-400 font-bold block">Defender Wins Ties:</span>
                <span className="text-slate-400 block mt-0.5">Contested rolls favor the defending party on equal totals.</span>
              </div>
              <div className="p-2 bg-slate-950 rounded border border-slate-800">
                <span className="text-emerald-400 font-bold block">Action Economy:</span>
                <span className="text-slate-400 block mt-0.5">2 Standard Actions + 1 Reaction per tactical round.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-950 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
          >
            Understood, Return to Guided Creator
          </button>
        </div>
      </div>
    </div>
  );
};

export default BastionRulesManifestoModal;
