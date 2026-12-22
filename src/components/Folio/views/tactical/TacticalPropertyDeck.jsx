import React from 'react';
import { Briefcase, Scale, Search, ChevronDown, ChevronRight, Dices } from 'lucide-react';

export const TacticalPropertyDeck = ({
  propertyCatalog,
  carriedWeight,
  maxCapacity,
  isOverburdened,
  isEncumbered,
  toggleAllCategories,
  propertySearchQuery,
  setPropertySearchQuery,
  openCategories,
  toggleCategory,
  handleRollCheck,
  handleRollWeaponDamage
}) => (
  <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3 sm:p-4 space-y-3 backdrop-blur-sm shadow-lg">
    {/* Property Header */}
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
      <div className="flex items-center gap-2 flex-wrap">
        <Briefcase size={15} className="text-cyan-400" />
        <h3 className="text-xs font-mono font-bold uppercase text-slate-300 tracking-wider">
          Property &amp; Equipment Catalog
        </h3>
        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-slate-400">
          {propertyCatalog.allItems.length} Items
        </span>
      </div>

      {/* Encumbrance Stat Chip (No slider bar) */}
      <div className="flex items-center gap-2 text-xs font-mono">
        <Scale size={13} className={isOverburdened ? 'text-red-400' : isEncumbered ? 'text-amber-400' : 'text-emerald-400'} />
        <span className="text-[11px] text-slate-400">Carried Load:</span>
        <span className={`font-bold ${isOverburdened ? 'text-red-400' : isEncumbered ? 'text-amber-300' : 'text-emerald-300'}`}>
          {carriedWeight} / {maxCapacity} lbs
        </span>
        <span className={`text-[9px] font-bold uppercase px-1.5 py-0.2 rounded ${
          isOverburdened
            ? 'bg-red-950 text-red-300 border border-red-800'
            : isEncumbered
              ? 'bg-amber-950 text-amber-300 border border-amber-800'
              : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
        }`}>
          {isOverburdened ? 'Overburdened (-2)' : isEncumbered ? 'Encumbered' : 'Unencumbered'}
        </span>
      </div>
    </div>

    {/* Actions & Search Bar */}
    <div className="flex items-center justify-between gap-2 flex-wrap">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => toggleAllCategories(true)}
          className="px-2 py-1 rounded bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[10.5px] font-mono font-bold text-slate-300 hover:text-white cursor-pointer transition-colors"
        >
          Expand All
        </button>
        <button
          type="button"
          onClick={() => toggleAllCategories(false)}
          className="px-2 py-1 rounded bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[10.5px] font-mono font-bold text-slate-300 hover:text-white cursor-pointer transition-colors"
        >
          Collapse All
        </button>
      </div>

      <div className="relative shrink-0 w-full sm:w-48">
        <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          placeholder="Filter property..."
          value={propertySearchQuery}
          onChange={(e) => setPropertySearchQuery(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 text-xs pl-7 pr-6 py-1 rounded text-slate-200 outline-none focus:border-cyan-500 font-mono"
        />
        {propertySearchQuery && (
          <button
            type="button"
            onClick={() => setPropertySearchQuery('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs cursor-pointer"
          >
            ×
          </button>
        )}
      </div>
    </div>

    {/* Collapsible Category Accordions */}
    <div className="space-y-2">
      {(() => {
        const visibleCategories = propertyCatalog.categories.filter(cat => {
          if (!propertySearchQuery) return true;
          const q = propertySearchQuery.toLowerCase();
          return cat.items.some(item => (
            item.name.toLowerCase().includes(q) ||
            (item.desc || '').toLowerCase().includes(q) ||
            (item.category || '').toLowerCase().includes(q) ||
            (Array.isArray(item.properties) && item.properties.some(p => String(p).toLowerCase().includes(q)))
          ));
        });

        if (propertyCatalog.categories.length === 0) {
          return (
            <div className="p-4 text-center text-xs font-mono text-slate-500 bg-slate-950/40 rounded-lg border border-slate-800/50">
              No property or equipment currently recorded on this persona folio.
            </div>
          );
        }

        if (visibleCategories.length === 0) {
          return (
            <div className="p-4 text-center text-xs font-mono text-slate-500 bg-slate-950/40 rounded-lg border border-slate-800/50">
              No property items matching &quot;{propertySearchQuery}&quot;.
            </div>
          );
        }

        return visibleCategories.map(cat => {
          const catMatchingItems = cat.items.filter(item => {
            if (!propertySearchQuery) return true;
            const q = propertySearchQuery.toLowerCase();
            return (
              item.name.toLowerCase().includes(q) ||
              (item.desc || '').toLowerCase().includes(q) ||
              (item.category || '').toLowerCase().includes(q) ||
              (Array.isArray(item.properties) && item.properties.some(p => String(p).toLowerCase().includes(q)))
            );
          });

          const catWeight = Math.round(cat.items.reduce((sum, item) => sum + (item.weight * item.qty), 0) * 10) / 10;
          const isOpen = propertySearchQuery ? catMatchingItems.length > 0 : Boolean(openCategories[cat.id]);

          return (
            <div
              key={cat.id}
              className="rounded-xl border border-slate-800/80 bg-slate-950/60 overflow-hidden shadow-sm transition-all"
            >
              <button
                type="button"
                onClick={() => toggleCategory(cat.id)}
                className="w-full p-2.5 px-3 flex items-center justify-between text-left hover:bg-slate-900/60 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-slate-400">
                    {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </span>
                  <span className="text-sm">{cat.icon}</span>
                  <span className="text-xs font-mono font-bold text-slate-200 truncate">
                    {cat.name}
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded font-bold bg-cyan-950 text-cyan-300 border border-cyan-800/60">
                    {cat.items.length}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0 text-xs font-mono text-slate-400">
                  {catWeight > 0 && (
                    <span className="text-[10.5px]">
                      {catWeight} lbs
                    </span>
                  )}
                </div>
              </button>

              {isOpen && (
                <div className="p-2.5 pt-0 border-t border-slate-800/40">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                    {catMatchingItems.map(item => (
                      <div
                        key={item.id}
                        className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800/80 hover:border-cyan-500/50 transition-all flex flex-col justify-between gap-1.5 shadow-sm"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-1.5 flex-wrap">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className="text-xs font-mono font-bold text-slate-200 truncate" title={item.name}>
                                {item.name}
                              </span>
                              {item.qty > 1 && (
                                <span className="text-[9.5px] font-mono font-bold px-1.5 py-0.2 rounded bg-slate-800 text-amber-300">
                                  ×{item.qty}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              {item.tl && (
                                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-950 border border-cyan-800/50 text-cyan-400">
                                  TL {item.tl}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400 mt-1 flex-wrap">
                            {item.weight > 0 && (
                              <span>Weight: <strong className="text-slate-300">{item.weight * item.qty} lbs</strong> {item.qty > 1 ? `(${item.weight} ea)` : ''}</span>
                            )}
                            {item.cost && (
                              <span>Val: <strong className="text-emerald-400">{item.cost}</strong></span>
                            )}
                            {item.armorDr && (
                              <span className="text-amber-300 font-bold">DR {item.armorDr}</span>
                            )}
                            {item.damage && (
                              <span className="text-rose-300 font-bold">Dmg: {item.damage}</span>
                            )}
                            {item.range && (
                              <span className="text-cyan-300">Rng: {item.range}</span>
                            )}
                          </div>

                          {item.desc && (
                            <p className="text-[10.5px] font-sans text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                              {item.desc}
                            </p>
                          )}
                        </div>

                        {(item.damage || item.attackMod !== 0) && (
                          <div className="flex items-center justify-end gap-1.5 pt-1 border-t border-slate-800/80 mt-1">
                            <button
                              type="button"
                              onClick={() => handleRollCheck(`${item.name} Attack`, item.attackMod)}
                              className="px-2 py-0.5 rounded bg-rose-950 hover:bg-rose-900 border border-rose-700/60 text-rose-300 text-[10px] font-mono font-bold cursor-pointer transition-colors flex items-center gap-1"
                              title={`Roll 2d10 + ${item.attackMod}`}
                            >
                              <Dices size={10} />
                              <span>Hit ({item.attackMod >= 0 ? `+${item.attackMod}` : item.attackMod})</span>
                            </button>
                            {item.damage && (
                              <button
                                type="button"
                                onClick={() => handleRollWeaponDamage(item)}
                                className="px-2 py-0.5 rounded bg-rose-950 hover:bg-rose-900 border border-rose-700/60 text-rose-300 text-[10px] font-mono font-bold cursor-pointer transition-colors flex items-center gap-1"
                                title={`Roll Damage: ${item.damage}`}
                              >
                                <span>💥 {item.damage}</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        });
      })()}
    </div>
  </div>
);

export default TacticalPropertyDeck;
