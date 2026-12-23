import React from 'react';
import { categoryConfig } from './categoryConfig';
import { AudioService } from '../../services/audioService';

/**
 * Standardized metadata mapping for Property and World sub-directories.
 * Provides custom iconography, color accents, badges, and crisp high-tech descriptions.
 */
const SUBITEM_METADATA = {
  // --- Property & Armory Subcategories ---
  weaponry: {
    icon: '⚔️',
    color: 'amber',
    pill: 'Combat',
    tagline: 'Offensive armaments, firearms, blades, and heavy ordnance.'
  },
  armoring: {
    icon: '🛡️',
    color: 'emerald',
    pill: 'Defense',
    tagline: 'Body armor, tactical shields, power suits, and carapaces.'
  },
  gear: {
    icon: '🎒',
    color: 'cyan',
    pill: 'Field Gear',
    tagline: 'Field kits, surveillance gadgets, sensors, and persona tools.'
  },
  augmentations: {
    icon: '🦾',
    color: 'rose',
    pill: 'Bionics',
    tagline: 'Cyberware, biomechanical organs, and neural implants.'
  },
  mecha: {
    icon: '🤖',
    color: 'purple',
    pill: 'Vehicles',
    tagline: 'Piloted combat walkers, starcraft, atmospheric hovers, and rigs.'
  },
  architecture: {
    icon: '🏛️',
    color: 'blue',
    pill: 'Facilities',
    tagline: 'Fortifications, safehouses, research laboratories, and orbital bases.'
  },
  other: {
    icon: '📦',
    color: 'slate',
    pill: 'Property',
    tagline: 'Commodities, trade goods, precious relics, and currency stores.'
  },

  // --- Metaphysics Subcategories ---
  invocations: {
    icon: '🔥',
    color: 'amber',
    pill: 'Metaphysics',
    tagline: 'Channeled metaphysical invocations, disciplines, ranges, strain, and effects.'
  },
  special_abilities: {
    icon: '⚡',
    color: 'yellow',
    pill: 'Abilities',
    tagline: 'Innate supernatural powers, exotic actions, and metaphysical phenomena.'
  },

  // --- World Design & Cosmology Subcategories ---
  planetary_design: {
    icon: '🪐',
    color: 'amber',
    pill: 'Cosmology',
    tagline: 'Planetary specs, UWP ratings, atmosphere, and biosystem data.'
  },
  universe: {
    icon: '🌌',
    color: 'indigo',
    pill: 'Macrocosm',
    tagline: 'Multiverse coordinates, reality frameworks, and cosmic scale.'
  },
  philosophy: {
    icon: '⚖️',
    color: 'purple',
    pill: 'Worldview',
    tagline: 'Secular civic creeds, Resonance methodologies, cultural ethos, and interstellar faiths.'
  },
  factions: {
    icon: '🚩',
    color: 'emerald',
    pill: 'Societies',
    tagline: 'Megacorporations, syndicates, military polities, and factions.'
  },
  technology: {
    icon: '💡',
    color: 'cyan',
    pill: 'Tech Matrix',
    tagline: 'Technological profiles, energy matrices, and scientific paradigms.'
  },
  setting: {
    icon: '📍',
    color: 'blue',
    pill: 'Locales',
    tagline: 'Strategic locations, spaceports, districts, and environmental hubs.'
  },
  scene: {
    icon: '🎬',
    color: 'rose',
    pill: 'Narrative',
    tagline: 'AIME narrative beats, dramatic hooks, clues, and encounter scenes.'
  },
  world: {
    icon: '🌍',
    color: 'indigo',
    pill: 'Worlds',
    tagline: 'Complete planetary world dossiers, geography, societies, and local hazards.'
  },

  // --- Matrix Tools & Calculators ---
  tool_economatrix: {
    icon: '🪙',
    color: 'emerald',
    pill: 'Calculator',
    tagline: 'TSC credit valuation, starting wealth, liquidity gaps, fabrication timelines, and interstellar trade.'
  },
  tool_technology: {
    icon: '🔬',
    color: 'cyan',
    pill: 'Calculator',
    tagline: '17-domain civilization profiler, adaptive matter, technologist bonuses, and TL operator penalties.'
  },
  tool_scaling: {
    icon: '📐',
    color: 'amber',
    pill: 'Calculator',
    tagline: 'Volumetric scaling matrix, die-step ladder, fluid combat, meta-tech amplification, and starship overblast.'
  }
};

const DEFAULT_ICONS = {
  invocations: '🔥',
  special_abilities: '⚡',
  armoring: '🛡️',
  weaponry: '⚔️',
  gear: '🎒',
  augmentations: '🦾',
  mecha: '🤖',
  architecture: '🏛️',
  other: '📦',
  planetary_design: '🪐',
  world: '🌍',
  universe: '🌌',
  philosophy: '⚖️',
  factions: '🚩',
  technology: '💡',
  setting: '📍',
  scene: '🎬',
  tool_economatrix: '🪙',
  tool_technology: '🔬',
  tool_scaling: '📐'
};

export const DBMLandingView = ({ parentKey, onNavigateToSubItem, dbData = {} }) => {
  const config = categoryConfig[parentKey] || {};
  const subItems = config.subItems || [];
  const isProperty = parentKey === 'personal_property';
  const isMetaphysics = parentKey === 'metaphysics';
  const isTools = parentKey === 'tools';

  // Compute total entries count across all sub-items
  const totalAssetsCount = subItems.reduce((acc, subKey) => {
    return acc + (Array.isArray(dbData[subKey]) ? dbData[subKey].length : 0);
  }, 0);

  const handleCardClick = (subKey) => {
    AudioService.playTerminalBeep(1150, 0.02);
    if (onNavigateToSubItem) {
      onNavigateToSubItem(subKey);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-900/60 border border-slate-800 rounded-xl p-3.5 sm:p-5 overflow-y-auto w-full no-scrollbar">
      {/* Compact Parent Category Header */}
      <div className="border-b border-slate-800/80 pb-3 mb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-lg border flex items-center justify-center text-lg ${
            isProperty || isMetaphysics
              ? 'bg-amber-500/15 border-amber-500/30 text-amber-400' 
              : isTools
                ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-400'
                : 'bg-indigo-500/15 border-indigo-500/30 text-indigo-400'
          }`}>
            {isProperty ? '📦' : isMetaphysics ? '🔥' : isTools ? '🧰' : '🌌'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-mono font-bold text-white uppercase tracking-wider">
                {config.label || (isProperty ? 'PROPERTY & ARMORY' : isMetaphysics ? 'METAPHYSICS' : isTools ? 'MATRIX TOOLS & CALCULATORS' : 'WORLD DESIGN & COSMOLOGY')}
              </h2>
              <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold uppercase border ${
                isProperty || isMetaphysics
                  ? 'bg-amber-950/80 text-amber-300 border-amber-500/40' 
                  : isTools
                    ? 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40'
                    : 'bg-indigo-950/80 text-indigo-300 border-indigo-500/40'
              }`}>
                {isTools ? `${subItems.length} CALCULATOR SUITES` : `${subItems.length} SUB-DIRECTORIES`}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono">
              {isProperty 
                ? 'Unified database index for offensive ordnance, armoring, field gear, bionics, and assets.' 
                : isMetaphysics
                  ? 'Unified database index for metaphysical invocations, disciplines, and special abilities.'
                  : isTools
                    ? 'Interactive standalone suites for Economatrix TSC math, Technology TL0-TL5 profiling, and 14-Tier Volumetric Scaling.'
                    : 'Planetary specifications, macroscopic cosmology, philosophies, polities, and setting profiles.'}
            </p>
          </div>
        </div>

        {totalAssetsCount > 0 && (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-400 shrink-0 self-start sm:self-auto">
            <span className="text-slate-500 uppercase font-semibold">Total Records:</span>
            <span className="text-cyan-300 font-bold">{totalAssetsCount}</span>
          </div>
        )}
      </div>

      {/* Compact Responsive Sub-Category Cards Grid */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(250px,100%),1fr))] gap-2.5 sm:gap-3">
        {subItems.map(subKey => {
          const subConfig = categoryConfig[subKey];
          if (!subConfig) return null;

          const meta = SUBITEM_METADATA[subKey] || {};
          const count = Array.isArray(dbData[subKey]) ? dbData[subKey].length : null;

          return (
            <div
              key={subKey}
              onClick={() => handleCardClick(subKey)}
              className="bg-slate-950/90 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/70 p-3 sm:p-3.5 rounded-xl cursor-pointer transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(34,211,238,0.15)] flex flex-col justify-between group text-left shadow-sm select-none"
            >
              <div>
                {/* Card Top Row: Icon + Full Wrapping Title */}
                <div className="flex items-start gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700/80 flex items-center justify-center text-base shrink-0 group-hover:scale-105 group-hover:border-cyan-500/50 transition-all shadow-inner">
                    {meta.icon || DEFAULT_ICONS[subKey] || '📂'}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300 transition-colors uppercase tracking-wide whitespace-normal break-words leading-snug">
                      {subConfig.label}
                    </h3>
                  </div>
                </div>

                {/* Metadata Pill + Count Badge Row */}
                {(meta.pill || count !== null) && (
                  <div className="flex flex-wrap items-center justify-between gap-1.5 mt-1.5">
                    {meta.pill ? (
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-tight">
                        {meta.pill}
                      </span>
                    ) : <span />}

                    {count !== null && (
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded font-bold bg-slate-900 text-slate-300 border border-slate-700/80 shrink-0 group-hover:border-cyan-500/40 group-hover:text-cyan-300 transition-colors">
                        {count} {count === 1 ? 'entry' : 'entries'}
                      </span>
                    )}
                  </div>
                )}

                {/* Description Excerpt */}
                <p className="text-[11px] text-slate-400 leading-snug line-clamp-2 mt-2 font-sans">
                  {meta.tagline || subConfig.description || `Manage ${subConfig.label.toLowerCase()} entries, TL/ML requirements, and mechanics.`}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DBMLandingView;
