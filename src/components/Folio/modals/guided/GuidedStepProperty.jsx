import React from 'react';
import { Search, Plus, Zap, Briefcase, Package, Scale, Trash2, Minus, Tag, AlertTriangle, Sliders } from 'lucide-react';
import { scaleCarryingCapacity } from '../../../../engines/tangentScalingEngine';
import { calculateCreditValue, calculateDCFromCredits, resolveItemCostDC } from '../../../../engines/tangentEconEngine';
import { normalizeChipList, getResonantKeywords, getRailguardConflicts } from './guidedCreatorUtils';

export const GuidedStepProperty = ({ customPropertyForm, dbData, draft, handleAddCustomPropertyItem, handleAddPropertyItem, handleAddStarterKit, handleRemovePropertyItem, handleUpdatePropertyQty, isAddingCustomProperty, propertyCategoryFilter, propertySearchQuery, selectedSpeciesObj, setCustomPropertyForm, setIsAddingCustomProperty, setPropertyCategoryFilter, setPropertySearchQuery, sumPropertyWeight }) => {
    const weaponsList = Array.isArray(draft.weapons) ? draft.weapons : [];
    const armorList = Array.isArray(draft.armor) ? draft.armor : [];
    const gearList = Array.isArray(draft.gear) ? draft.gear : [];
    const mechaList = Array.isArray(draft.mecha) ? draft.mecha : [];
    const architectureList = Array.isArray(draft.architecture) ? draft.architecture : [];
    const otherList = Array.isArray(draft.other) ? draft.other : [];

    // Calculate Carried Weight (Weapons, Armor, Gear, Other)
    const carriedWeight = Math.round((sumPropertyWeight(weaponsList) + sumPropertyWeight(armorList) + sumPropertyWeight(gearList) + sumPropertyWeight(otherList)) * 10) / 10;
    const strScore = parseInt(draft.strength || 0, 10);
    const sizeKey = selectedSpeciesObj?.size || selectedSpeciesObj?.size_category || 'Medium';
    const baseMaxCapacity = (Math.max(0, strScore) + 2) * 50; // 100 lbs base at STR 0
    const maxCapacity = scaleCarryingCapacity(baseMaxCapacity, sizeKey);
    const lightCapacity = Math.round(maxCapacity * 0.5);
    const loadPercent = Math.min(100, Math.round((carriedWeight / Math.max(1, maxCapacity)) * 100));
    const isOverburdened = carriedWeight > maxCapacity;
    const isEncumbered = carriedWeight > lightCapacity && !isOverburdened;

    // Total Inventory Value in Credits
    const calculateTotalCost = (list) => (list || []).reduce((acc, item) => acc + ((parseInt(item.cost || item.price || 0, 10)) * (parseInt(item.qty || item.quantity || 1, 10))), 0);
    const totalInventoryValue = calculateTotalCost(weaponsList) + calculateTotalCost(armorList) + calculateTotalCost(gearList) + calculateTotalCost(mechaList) + calculateTotalCost(architectureList) + calculateTotalCost(otherList);
    const totalItemCount = weaponsList.length + armorList.length + gearList.length + mechaList.length + architectureList.length + otherList.length;

    // All property items unified for directive & railguard filtering
    const allCatalogPropertyItems = [
      ...(dbData.weapons || []).map(w => ({ ...w, propertyCategory: 'weapons' })),
      ...(dbData.armor || []).map(a => ({ ...a, propertyCategory: 'armor' })),
      ...(dbData.gear || []).map(g => ({ ...g, propertyCategory: 'gear' })),
      ...(dbData.mecha || []).map(m => ({ ...m, propertyCategory: 'mecha' })),
      ...(dbData.architecture || []).map(arc => ({ ...arc, propertyCategory: 'architecture' })),
      ...(dbData.other || []).map(o => ({ ...o, propertyCategory: 'other' }))
    ];

    // Catalog items based on active category
    let catalogItems = [];
    if (propertyCategoryFilter === 'all') {
      catalogItems = allCatalogPropertyItems;
    } else {
      catalogItems = allCatalogPropertyItems.filter(i => i.propertyCategory === propertyCategoryFilter);
    }

    if (propertySearchQuery.trim()) {
      const q = propertySearchQuery.toLowerCase().trim();
      catalogItems = catalogItems.filter(item => {
        const name = (item.name || item.id || '').toLowerCase();
        const desc = (item.description || item.notes || item.mechanics || '').toLowerCase();
        const type = (item.type || item.category || '').toLowerCase();
        const kw = (item.keywords || '').toLowerCase();
        const negKw = (item.negative_keywords || '').toLowerCase();
        const recTl = String(item.recommended_tl || item.tl || '').toLowerCase();
        const recMl = String(item.recommended_ml || item.ml || '').toLowerCase();
        return (
          name.includes(q) ||
          desc.includes(q) ||
          type.includes(q) ||
          kw.includes(q) ||
          negKw.includes(q) ||
          recTl.includes(q) ||
          recMl.includes(q)
        );
      });
    }

    // Category Tabs Configuration
    const categoryTabs = [
      { id: 'all', label: 'All Items', count: totalItemCount },
      { id: 'weapons', label: 'Weaponry', icon: '⚔️', count: weaponsList.length },
      { id: 'armor', label: 'Armoring', icon: '🛡️', count: armorList.length },
      { id: 'gear', label: 'Gear', icon: '🎒', count: gearList.length },
      { id: 'mecha', label: 'Mech', icon: '🤖', count: mechaList.length },
      { id: 'architecture', label: 'Architecture', icon: '🏛️', count: architectureList.length },
      { id: 'other', label: 'Other', icon: '📦', count: otherList.length }
    ];

    // Manifest categories to show in the right column
    const manifestCategoriesToShow = propertyCategoryFilter === 'all'
      ? [
          { key: 'weapons', label: 'Weaponry', icon: '⚔️', list: weaponsList, color: 'text-amber-400' },
          { key: 'armor', label: 'Armoring', icon: '🛡️', list: armorList, color: 'text-emerald-400' },
          { key: 'gear', label: 'Gear', icon: '🎒', list: gearList, color: 'text-cyan-400' },
          { key: 'mecha', label: 'Mech & Vehicles', icon: '🤖', list: mechaList, color: 'text-purple-400' },
          { key: 'architecture', label: 'Architecture & Bases', icon: '🏛️', list: architectureList, color: 'text-blue-400' },
          { key: 'other', label: 'Other Assets', icon: '📦', list: otherList, color: 'text-slate-400' }
        ]
      : [
          {
            key: propertyCategoryFilter,
            label: categoryTabs.find(t => t.id === propertyCategoryFilter)?.label || 'Items',
            icon: categoryTabs.find(t => t.id === propertyCategoryFilter)?.icon || '📦',
            list: Array.isArray(draft[propertyCategoryFilter]) ? draft[propertyCategoryFilter] : [],
            color: 'text-cyan-400'
          }
        ];

    return (
      <div className="space-y-5 max-w-5xl mx-auto h-full flex flex-col">
        <div>
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
              <Package size={22} className="text-amber-400" />
              <span>Step 9: Property &amp; Equipment Manifest</span>
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleAddStarterKit}
                className="px-3 py-1.5 bg-gradient-to-r from-amber-600 to-emerald-600 hover:from-amber-500 hover:to-emerald-500 text-white rounded-lg text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                title="Add a standard survival kit: Laser Pistol, Mesh Vest, Commlink, Medkit, Omni-Tool, Rations"
              >
                <Zap size={13} />
                <span>Equip Standard Field Kit</span>
              </button>
              <button
                type="button"
                onClick={() => setIsAddingCustomProperty(prev => !prev)}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Plus size={13} />
                <span>{isAddingCustomProperty ? 'Close Custom Form' : '+ Custom Item'}</span>
              </button>
            </div>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Outfit your persona with weaponry, personal armoring, tactical field gear, mecha, architecture, and other assets. Monitor carrying capacity to avoid encumbrance penalties.
          </p>

          {/* Carrying Capacity & Encumbrance Meter */}
          <div className="mt-3 p-3.5 bg-slate-900/90 border border-slate-800 rounded-xl space-y-2 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 font-mono">
                <Scale size={16} className={isOverburdened ? 'text-red-400' : isEncumbered ? 'text-amber-400' : 'text-emerald-400'} />
                <span className="text-slate-300 font-bold">Carried Load:</span>
                <span className="font-bold text-white">{carriedWeight} lbs</span>
                <span className="text-slate-500">/</span>
                <span className="text-slate-400">{maxCapacity} lbs Max</span>
                <span className="text-[11px] text-slate-500 hidden sm:inline">(Light Load &le; {lightCapacity} lbs)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded border font-mono ${
                  isOverburdened
                    ? 'bg-red-950/80 border-red-500 text-red-300'
                    : isEncumbered
                      ? 'bg-amber-950/80 border-amber-500 text-amber-300'
                      : 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                }`}>
                  {isOverburdened ? '⚠️ OVERBURDENED' : isEncumbered ? '⚡ ENCUMBERED' : '✅ LIGHT LOAD'}
                </span>
                <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                  Value: {totalInventoryValue.toLocaleString()} Cr
                </span>
              </div>
            </div>

            {/* Load bar */}
            <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800 relative">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  isOverburdened ? 'bg-red-500' : isEncumbered ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${Math.min(100, loadPercent)}%` }}
              />
            </div>
            <div className="text-[10px] text-slate-400">
              {isOverburdened
                ? 'Overburdened: Persona cannot run; combat speed halved; disadvantage on Agility checks.'
                : isEncumbered
                  ? 'Encumbered: Movement speed reduced by 5 ft/rnd; mild athletic penalties.'
                  : 'Unimpeded: Persona carries gear with maximum agility and normal tactical movement speed.'}
            </div>
          </div>
        </div>

        {/* Custom Item Form Modal / Drawer */}
        {isAddingCustomProperty && (
          <div className="p-4 bg-slate-900 border border-cyan-500/50 rounded-xl space-y-3 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-cyan-300 uppercase tracking-wide flex items-center gap-1.5">
                <Plus size={14} /> Create Custom Property Item
              </span>
              <button
                type="button"
                onClick={() => setIsAddingCustomProperty(false)}
                className="text-slate-400 hover:text-white text-xs"
              >✕</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Item Name</label>
                <input
                  type="text"
                  value={customPropertyForm.name}
                  onChange={e => setCustomPropertyForm(p => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Heavy Gauss Rifle, Grav Skiff"
                  className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-white outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Category</label>
                <select
                  value={customPropertyForm.category}
                  onChange={e => setCustomPropertyForm(p => ({ ...p, category: e.target.value }))}
                  className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-white outline-none focus:border-cyan-500 font-mono"
                >
                  <option value="weapons">Weaponry (weapons)</option>
                  <option value="armor">Armoring (armor)</option>
                  <option value="gear">Field Gear (gear)</option>
                  <option value="mecha">Mech / Vehicle (mecha)</option>
                  <option value="architecture">Architecture (architecture)</option>
                  <option value="other">Other Property (other)</option>
                </select>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Qty</label>
                  <input
                    type="number"
                    min="1"
                    value={customPropertyForm.qty}
                    onChange={e => setCustomPropertyForm(p => ({ ...p, qty: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-white outline-none focus:border-cyan-500 text-center font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Wt (lbs)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={customPropertyForm.weight}
                    onChange={e => setCustomPropertyForm(p => ({ ...p, weight: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-white outline-none focus:border-cyan-500 text-center font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-cyan-400 font-bold block mb-1" title="Crafting DC = Purchase DC = Cost DC">Craft/Buy DC</label>
                  <input
                    type="number"
                    min="0"
                    value={customPropertyForm.craft_dc !== undefined ? customPropertyForm.craft_dc : ''}
                    onChange={e => {
                      const val = e.target.value;
                      if (val === '') {
                        setCustomPropertyForm(p => ({ ...p, craft_dc: '', purchase_dc: '' }));
                      } else {
                        const dcNum = parseInt(val, 10);
                        const crVal = !isNaN(dcNum) ? calculateCreditValue(dcNum) : 0;
                        setCustomPropertyForm(p => ({
                          ...p,
                          craft_dc: dcNum,
                          purchase_dc: dcNum,
                          cost: crVal,
                          credit_value: crVal
                        }));
                      }
                    }}
                    className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-cyan-300 outline-none focus:border-cyan-500 text-center font-mono text-xs"
                    title="Crafting DC = Purchase DC = Cost DC"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-amber-400 font-bold block mb-1" title="Tangent Standard Curve Credit Value">Cost (Cr)</label>
                  <input
                    type="number"
                    min="0"
                    value={customPropertyForm.cost !== undefined ? customPropertyForm.cost : ''}
                    onChange={e => {
                      const val = e.target.value;
                      if (val === '') {
                        setCustomPropertyForm(p => ({ ...p, cost: '', credit_value: '' }));
                      } else {
                        const crNum = parseInt(val, 10);
                        const dcVal = !isNaN(crNum) ? calculateDCFromCredits(crNum) : 0;
                        setCustomPropertyForm(p => ({
                          ...p,
                          cost: crNum,
                          credit_value: crNum,
                          craft_dc: dcVal,
                          purchase_dc: dcVal
                        }));
                      }
                    }}
                    className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-amber-300 outline-none focus:border-cyan-500 text-center font-mono text-xs"
                    title="Cost in Credits (Cr)"
                  />
                </div>
              </div>
            </div>

            {/* Recommended TL & ML + Searchable Keywords & Railguards */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
              <div>
                <label className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider block mb-1 flex items-center gap-1">
                  <Sliders size={11} /> Recommended TL
                </label>
                <input
                  type="text"
                  value={customPropertyForm.recommended_tl}
                  onChange={e => setCustomPropertyForm(p => ({ ...p, recommended_tl: e.target.value }))}
                  placeholder="e.g. 2, 3"
                  className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-white font-mono text-xs outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="text-[10px] text-purple-400 font-bold uppercase tracking-wider block mb-1 flex items-center gap-1">
                  <Sliders size={11} /> Recommended ML
                </label>
                <input
                  type="text"
                  value={customPropertyForm.recommended_ml}
                  onChange={e => setCustomPropertyForm(p => ({ ...p, recommended_ml: e.target.value }))}
                  placeholder="e.g. 0, 1"
                  className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-white font-mono text-xs outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block mb-1 flex items-center gap-1">
                  <Tag size={11} /> Keywords (+Weight)
                </label>
                <input
                  type="text"
                  value={customPropertyForm.keywords}
                  onChange={e => setCustomPropertyForm(p => ({ ...p, keywords: e.target.value }))}
                  placeholder="e.g. Tactical, Kinetic, Mil-Spec"
                  className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-white text-xs outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="text-[10px] text-red-400 font-bold uppercase tracking-wider block mb-1 flex items-center gap-1">
                  <AlertTriangle size={11} /> Railguards (Negative)
                </label>
                <input
                  type="text"
                  value={customPropertyForm.negative_keywords}
                  onChange={e => setCustomPropertyForm(p => ({ ...p, negative_keywords: e.target.value }))}
                  placeholder="e.g. Fragile, Bulky, Civilian"
                  className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-white text-xs outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Notes / Description / Damage / AV</label>
              <input
                type="text"
                value={customPropertyForm.notes}
                onChange={e => setCustomPropertyForm(p => ({ ...p, notes: e.target.value }))}
                placeholder="e.g. Damage 3d6 Kinetic, AV 4, Thermal optic, Range 200 ft"
                className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-white outline-none focus:border-cyan-500 text-xs"
              />
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsAddingCustomProperty(false)}
                className="px-3 py-1 bg-slate-800 text-slate-300 rounded text-xs hover:bg-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddCustomPropertyItem}
                className="px-4 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded text-xs font-bold transition-all cursor-pointer shadow"
              >
                Add Custom Item to Manifest
              </button>
            </div>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-slate-950/80 p-2 rounded-xl border border-slate-800">
          {categoryTabs.map(tab => {
            const isActive = propertyCategoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPropertyCategoryFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800/80'
                }`}
              >
                {tab.icon && <span>{tab.icon}</span>}
                <span>{tab.label}</span>
                {tab.count > 0 && (
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded font-bold ${
                    isActive ? 'bg-slate-950 text-cyan-300' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Two-Column Browser & Manifest View */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
          {/* Left Column: Catalog Browser */}
          <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 flex flex-col">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2.5 mb-2.5">
              <span className="text-xs font-bold text-cyan-300 uppercase tracking-wide flex items-center gap-1.5">
                <Search size={14} /> Catalog Browser ({catalogItems.length})
              </span>
              <div className="relative w-48">
                <input
                  type="text"
                  value={propertySearchQuery}
                  onChange={e => setPropertySearchQuery(e.target.value)}
                  placeholder="Search catalog, TL, directives, railguards..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-7 pr-2 py-1 text-xs text-white placeholder-slate-500 focus:border-cyan-500 outline-none"
                />
                <Search size={12} className="absolute left-2 top-2 text-slate-500" />
                {propertySearchQuery && (
                  <button
                    onClick={() => setPropertySearchQuery('')}
                    className="absolute right-2 top-1.5 text-slate-500 hover:text-white text-xs"
                  >✕</button>
                )}
              </div>
            </div>

            <div className="flex-1 space-y-2">
              {catalogItems.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500 italic">
                  No catalog items found matching "{propertySearchQuery}". Try another category or add a custom item.
                </div>
              ) : (
                catalogItems.map((item, idx) => {
                  const cat = item.propertyCategory || 'gear';
                  const catKey = cat === 'weaponry' ? 'weapons' : cat === 'armoring' ? 'armor' : cat === 'mech' ? 'mecha' : cat;
                  const equippedList = Array.isArray(draft[catKey]) ? draft[catKey] : [];
                  const existingItem = equippedList.find(e => {
                    const eName = typeof e === 'object' ? (e.name || e.id) : String(e);
                    const iName = typeof item === 'object' ? (item.name || item.id) : String(item);
                    return eName.toLowerCase() === iName.toLowerCase();
                  });
                  const isEquipped = Boolean(existingItem);
                  const equippedQty = existingItem ? (parseInt(existingItem.qty || existingItem.quantity || 1, 10)) : 0;

                  const itemTL = parseInt(item.tl || item.tech_level || 3, 10);
                  const itemML = parseInt(item.ml || item.meta_level || 0, 10);
                  const itemDC = resolveItemCostDC(item);
                  const itemCr = parseInt(item.cost || item.price || item.credit_value || 0, 10) || calculateCreditValue(itemDC);
                  const recTL = item.recommended_tl || item.tl || '2, 3';
                  const recML = item.recommended_ml || item.ml || '0';
                  const exceedsTL = itemTL > (draft.technologyLevel ?? 3);
                  const exceedsML = itemML > (draft.metaLevel ?? 3);

                  const posChips = normalizeChipList(item.keywords);
                  const negChips = normalizeChipList(item.negative_keywords);
                  const resonantKw = getResonantKeywords(item.keywords, draft);
                  const railguardClashes = getRailguardConflicts(item.negative_keywords, draft);

                  return (
                    <div
                      key={item.id || `${item.name}-${idx}`}
                      className={`p-2.5 rounded-lg border flex flex-col justify-between gap-1.5 transition-all text-xs ${
                        railguardClashes.length > 0
                          ? 'border-red-500/40 bg-red-950/20'
                          : resonantKw.length > 0
                          ? 'border-cyan-500/40 bg-cyan-950/20'
                          : 'border-slate-800 bg-slate-950/70 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="font-bold text-slate-200 flex items-center gap-1.5 flex-wrap">
                            <span>{item.name || item.id}</span>
                            <span className="text-[9px] font-mono text-cyan-300 bg-cyan-950/80 px-1.5 py-0.5 rounded border border-cyan-800" title={`Crafting/Purchase DC: ${itemDC}`}>
                              DC {itemDC}
                            </span>
                            <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/80 px-1.5 py-0.5 rounded border border-cyan-800">
                              TL{itemTL}
                            </span>
                            {itemML > 0 && (
                              <span className="text-[9px] font-mono text-purple-400 bg-purple-950/80 px-1.5 py-0.5 rounded border border-purple-800">
                                ML{itemML}
                              </span>
                            )}
                            {exceedsTL ? (
                              <span className="text-[9px] font-mono text-amber-300 bg-amber-950/80 px-1.5 py-0.2 rounded border border-amber-600/50">
                                ⚠️ Exceeds TL{draft.technologyLevel ?? 3}
                              </span>
                            ) : exceedsML ? (
                              <span className="text-[9px] font-mono text-purple-300 bg-purple-950/80 px-1.5 py-0.2 rounded border border-purple-600/50">
                                ⚠️ Exceeds ML{draft.metaLevel ?? 3}
                              </span>
                            ) : (
                              <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/60 px-1.5 py-0.2 rounded border border-emerald-700/40">
                                ✅ TL/ML OK
                              </span>
                            )}
                          </div>
                          {item.description && (
                            <p className="text-[10px] text-slate-400 line-clamp-2 mt-0.5">{item.description}</p>
                          )}

                          {/* Recommended TL & ML info */}
                          <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-400 font-mono">
                            <span>Rec TL: <strong className="text-cyan-300">{recTL}</strong></span>
                            <span>•</span>
                            <span>Rec ML: <strong className="text-purple-300">{recML}</strong></span>
                          </div>

                          {/* Positive Keywords with Resonance */}
                          {posChips.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-1">
                              {posChips.map((chip, cIdx) => {
                                const isResonant = resonantKw.some(r => r.toLowerCase() === chip.toLowerCase());
                                return (
                                  <span
                                    key={cIdx}
                                    className={`px-1.5 py-0.2 rounded text-[9px] font-mono flex items-center gap-0.5 ${
                                      isResonant
                                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold shadow-sm'
                                        : 'bg-slate-900 text-slate-400 border border-slate-800'
                                    }`}
                                  >
                                    <Tag size={8} className={isResonant ? 'text-emerald-400' : 'text-slate-500'} />
                                    <span>{chip}</span>
                                    {isResonant && <span className="text-[8px] text-emerald-400 font-bold ml-0.5">(+Resonance)</span>}
                                  </span>
                                );
                              })}
                            </div>
                          )}

                          {/* Negative Keywords / Railguards */}
                          {negChips.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-1">
                              {negChips.map((chip, cIdx) => {
                                const isClash = railguardClashes.some(r => r.toLowerCase() === chip.toLowerCase());
                                return (
                                  <span
                                    key={cIdx}
                                    className={`px-1.5 py-0.2 rounded text-[9px] font-mono flex items-center gap-0.5 ${
                                      isClash
                                        ? 'bg-red-950 text-red-300 border border-red-500 font-bold animate-pulse'
                                        : 'bg-slate-900/60 text-slate-500 border border-slate-800'
                                    }`}
                                  >
                                    <AlertTriangle size={8} className={isClash ? 'text-red-400' : 'text-slate-600'} />
                                    <span>{chip}</span>
                                    {isClash && <span className="text-[8px] text-red-300 font-bold ml-0.5">(⚠️ Conflict)</span>}
                                  </span>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        <div className="text-right shrink-0">
                          <span className="font-mono font-bold text-cyan-400 text-[11px] block" title="Crafting & Purchase DC">
                            DC {itemDC}
                          </span>
                          <span className="font-mono font-bold text-amber-300 text-xs block">
                            {itemCr.toLocaleString()} Cr
                          </span>
                          <span className="font-mono text-[10px] text-slate-400 block">
                            {parseFloat(item.weight || item.wt || 0) || 0} lbs
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1 border-t border-slate-900 text-[10px]">
                        <div className="flex items-center gap-2 text-slate-400">
                          {item.damage && (
                            <span className="text-red-400 font-mono font-semibold">⚔️ {item.damage}</span>
                          )}
                          {(item.armor || item.armor_value) && (
                            <span className="text-emerald-400 font-mono font-semibold">🛡️ {item.armor || item.armor_value}</span>
                          )}
                          {item.type && (
                            <span className="text-slate-500 uppercase">{item.type}</span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAddPropertyItem(cat, item)}
                          className={`px-2.5 py-1 rounded text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                            isEquipped
                              ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/50 hover:bg-cyan-900'
                              : 'bg-slate-800 hover:bg-cyan-600 text-white'
                          }`}
                        >
                          <Plus size={11} />
                          <span>{isEquipped ? `Add Another (${equippedQty})` : 'Equip'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column: Persona Manifest */}
          <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-2.5">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wide flex items-center gap-1.5">
                <Briefcase size={14} /> Persona Manifest ({totalItemCount} Assets)
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                Total Mass: <strong className="text-white">{carriedWeight} lbs</strong>
              </span>
            </div>

            <div className="flex-1 space-y-3">
              {totalItemCount === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500 flex flex-col items-center justify-center h-full space-y-2">
                  <Package size={28} className="text-slate-600" />
                  <p>Your property manifest is currently empty.</p>
                  <p className="text-[11px] text-slate-600">Select items from the catalog or click "Equip Standard Field Kit" above.</p>
                </div>
              ) : (
                manifestCategoriesToShow.map(catGroup => {
                  if (catGroup.list.length === 0) return null;
                  return (
                    <div key={catGroup.key} className="space-y-1.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 border-b border-slate-800/80 pb-1">
                        <span>{catGroup.icon}</span>
                        <span>{catGroup.label}</span>
                        <span className="text-[10px] text-slate-500 font-mono">({catGroup.list.length})</span>
                      </div>
                      <div className="space-y-1.5">
                        {catGroup.list.map((item, idx) => {
                          const itemName = typeof item === 'object' ? (item.name || item.id || 'Item') : String(item);
                          const qty = parseInt(item.qty || item.quantity || 1, 10) || 1;
                          const wt = parseFloat(item.weight || item.wt || 0) || 0;
                          const itemDC = resolveItemCostDC(item);
                          const cost = parseInt(item.cost || item.price || item.credit_value || 0, 10) || calculateCreditValue(itemDC);
                          const totalWt = Math.round(wt * qty * 10) / 10;
                          const totalCost = cost * qty;

                          return (
                            <div
                              key={item.id || `${catGroup.key}-${idx}`}
                              className="p-2 rounded-lg bg-slate-950/80 border border-slate-800/90 flex items-center justify-between gap-2 text-xs"
                            >
                              <div className="flex-1 min-w-0">
                                <div className="font-bold text-slate-200 truncate flex items-center gap-1.5">
                                  <span>{itemName}</span>
                                  <span className="text-[9px] font-mono text-cyan-300 bg-cyan-950/80 px-1 rounded border border-cyan-800" title={`Crafting/Purchase DC: ${itemDC}`}>
                                    DC {itemDC}
                                  </span>
                                  {item.tl !== undefined && (
                                    <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/60 px-1 rounded">
                                      TL{item.tl}
                                    </span>
                                  )}
                                </div>
                                <div className="text-[10px] text-slate-400 font-mono flex items-center gap-2 mt-0.5">
                                  <span>{totalWt} lbs</span>
                                  {qty > 1 && <span className="text-slate-500">({wt} ea)</span>}
                                  <span>•</span>
                                  <span className="text-cyan-300 font-semibold">DC {itemDC}</span>
                                  <span>•</span>
                                  <span className="text-amber-300 font-semibold">{totalCost.toLocaleString()} Cr</span>
                                  {item.damage && <span className="text-red-400">⚔️ {item.damage}</span>}
                                  {(item.armor || item.armor_value) && <span className="text-emerald-400">🛡️ {item.armor || item.armor_value}</span>}
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                {/* Quantity controls */}
                                <div className="flex items-center bg-slate-900 rounded border border-slate-800">
                                  <button
                                    type="button"
                                    onClick={() => handleUpdatePropertyQty(catGroup.key, idx, -1)}
                                    className="px-1.5 py-0.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                                    title="Decrease Quantity"
                                  >
                                    <Minus size={11} />
                                  </button>
                                  <span className="px-1 text-[11px] font-mono font-bold text-cyan-300 min-w-5 text-center">
                                    {qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleUpdatePropertyQty(catGroup.key, idx, 1)}
                                    className="px-1.5 py-0.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                                    title="Increase Quantity"
                                  >
                                    <Plus size={11} />
                                  </button>
                                </div>

                                {/* Delete item */}
                                <button
                                  type="button"
                                  onClick={() => handleRemovePropertyItem(catGroup.key, idx)}
                                  className="p-1 text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                                  title="Remove Item"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

export default GuidedStepProperty;
