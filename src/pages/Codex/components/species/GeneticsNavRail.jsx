import React from 'react';
import { createPortal } from 'react-dom';
import { Dna } from 'lucide-react';
import { OmnicortexTooltip } from '../../../../components/Codex/SpeciesStudioTooltips';
import {
  GENETICS_NAV_ITEMS,
  calculateSpeciesState
} from './speciesStateEngine.js';

export const GeneticsNavRail = ({
  formData = {},
  activeTab = 'chassis',
  onTabChange,
  isNested = false,
  onHoverItem = null
}) => {
  const {
    selectedType,
    selectedSize,
    selectedTraits,
    cleanedInherentFeatures,
    cleanedRecommendedFeatures,
    selectedDisadvantages,
    selectedStigma,
    attributes,
    bonusAttributePoints,
    skillBundles,
    bonusFeatures,
    selectedModes,
    bpData
  } = useMemo(() => calculateSpeciesState(formData), [formData]);

  const navContainerClass = isNested
    ? "w-18 sm:w-20 shrink-0 bg-[#070a12]/95 backdrop-blur-md border-r border-slate-800/90 flex flex-col items-center justify-between py-2.5 px-1 select-none z-10 font-sans shadow-lg animate-fade-in"
    : "w-full md:w-20 lg:w-22 shrink-0 bg-[#070a12]/95 backdrop-blur-md border border-slate-800/90 rounded-2xl flex flex-row md:flex-col items-center justify-between md:justify-start p-2 gap-1.5 shadow-xl select-none";

  return (
    <nav aria-label="Species Genetics Sub-Navigation" className={navContainerClass}>
      {/* Top Crest on Desktop / Nested */}
      <div className={`${isNested ? 'flex' : 'hidden md:flex'} flex-col items-center justify-center py-1 mb-0.5`}>
        <div 
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-purple-500/50 bg-purple-500/15 text-purple-400 flex items-center justify-center shadow-lg transition-transform hover:scale-105"
          title="Species Genetics & Traits"
        >
          <Dna size={17} />
        </div>
        <div className="w-5 sm:w-6 h-px bg-slate-800/80 mt-1.5" />
      </div>

      {/* Rail Items */}
      <div className={`flex ${isNested ? 'flex-col' : 'flex-row md:flex-col'} items-center gap-1.5 w-full overflow-y-auto no-scrollbar min-h-0`}>
        {GENETICS_NAV_ITEMS.map(item => {
          const ItemIcon = item.icon;
          const isActive = activeTab === item.id;
          const itemCount = item.id === 'chassis'
            ? ((selectedType !== 'Humanoid' ? 1 : 0) + (selectedSize !== 'Medium' ? 1 : 0) || null)
            : item.id === 'traits' 
            ? selectedTraits.length 
            : item.id === 'attributes'
            ? (Object.values(attributes).filter(v => v !== 0).length + (bonusAttributePoints > 0 ? 1 : 0) + (skillBundles > 0 ? 1 : 0) + (formData.specific_skill_bonuses?.length || 0) || null)
            : item.id === 'features'
            ? ((cleanedInherentFeatures?.length || 0) + (bonusFeatures > 0 ? 1 : 0) + (cleanedRecommendedFeatures?.length || 0) || null)
            : item.id === 'movement' 
            ? selectedModes.length 
            : item.id === 'stigma'
            ? (selectedStigma && selectedStigma !== 'None' ? 1 : null)
            : item.id === 'disadvantages' 
            ? selectedDisadvantages.length 
            : item.id === 'modifiers'
            ? (formData.modifiers?.length || null)
            : null;

          const buttonNode = (
            <button
              type="button"
              onClick={() => {
                AudioService?.playTerminalBeep?.(1100, 0.02);
                onTabChange?.(item.id);
              }}
              onMouseEnter={(e) => {
                if (onHoverItem) {
                  const rect = e.currentTarget.getBoundingClientRect();
                  onHoverItem({
                    item: {
                      ...item,
                      label: item.name,
                      sublabel: item.desc,
                      itemCount
                    },
                    rect
                  });
                }
              }}
              onMouseLeave={() => {
                if (onHoverItem) onHoverItem(null);
              }}
              className={`group relative w-full py-1.5 sm:py-2 px-0.5 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer select-none border ${
                isActive
                  ? 'bg-purple-950/80 border-purple-400/80 shadow-[0_0_15px_rgba(168,85,247,0.3)]'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/70 border-transparent hover:border-slate-800/80'
              }`}
            >
              {/* Left Glowing Indicator Bar on Desktop */}
              {isActive && (
                <span
                  className={`${isNested ? 'block' : 'hidden md:block'} absolute -left-1 sm:-left-2 top-2 bottom-2 w-1 rounded-r-full shadow-[0_0_8px_rgba(168,85,247,0.8)]`}
                  style={{ backgroundColor: item.color }}
                />
              )}
              {/* Bottom Glowing Bar on Mobile */}
              {!isNested && isActive && (
                <span
                  className="md:hidden absolute left-2 right-2 -bottom-1 h-0.5 rounded-full shadow-[0_0_6px_rgba(168,85,247,0.8)]"
                  style={{ backgroundColor: item.color }}
                />
              )}

              {/* Icon Box */}
              <div
                className={`relative w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-all ${
                  isActive
                    ? 'border-purple-400/80 shadow-sm'
                    : 'border-slate-800 group-hover:border-slate-700 bg-slate-950/60'
                }`}
                style={isActive ? { background: `${item.color}25`, borderColor: `${item.color}80` } : {}}
              >
                <ItemIcon size={16} style={{ color: isActive ? item.color : undefined }} className={isActive ? '' : 'text-slate-400 group-hover:text-slate-200'} />
                {itemCount !== null && itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 px-1 min-w-[15px] h-[15px] rounded-full bg-purple-500 text-slate-950 font-bold font-mono text-[9px] flex items-center justify-center shadow">
                    {itemCount}
                  </span>
                )}
              </div>

              {/* Monospace Label Underneath */}
              <span
                className={`font-mono text-[8.5px] sm:text-[9px] uppercase tracking-wider text-center mt-1 truncate max-w-full px-0.5 leading-tight select-none ${
                  isActive ? 'font-extrabold' : 'text-slate-400 group-hover:text-slate-200'
                }`}
                style={isActive ? { color: item.color } : {}}
              >
                {item.shortLabel}
              </span>
            </button>
          );

          return (
            <OmnicortexTooltip
              key={item.id}
              position={isNested ? "right" : "top"}
              content={
                <div className="p-2 space-y-1 max-w-xs font-mono">
                  <div className="flex items-center gap-1.5 font-bold text-xs" style={{ color: item.color }}>
                    <ItemIcon size={14} />
                    <span>{item.name}</span>
                  </div>
                  <p className="text-[11px] text-slate-300">{item.desc}</p>
                  {itemCount !== null && (
                    <div className="text-[10px] text-purple-300 pt-1 border-t border-slate-800">
                      Active Selections: {itemCount}
                    </div>
                  )}
                </div>
              }
              color={item.color}
              className="w-full"
            >
              {buttonNode}
            </OmnicortexTooltip>
          );
        })}
      </div>

      {/* Bottom Status Slot */}
      <div className={`${isNested ? 'flex' : 'hidden md:flex'} w-full flex-col items-center gap-1 pt-2 border-t border-slate-800/80 mt-auto`}>
        <div className="text-[8px] font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          <span>PKG COST</span>
        </div>
        <div
          className="text-[8.5px] font-mono px-1 py-0.5 rounded font-bold uppercase tracking-wider text-center w-full truncate border bg-purple-950/60 text-purple-300 border-purple-500/30"
        >
          {bpData.totalBPUsed} CP
        </div>
      </div>
    </nav>
  );
};

export default GeneticsNavRail;
