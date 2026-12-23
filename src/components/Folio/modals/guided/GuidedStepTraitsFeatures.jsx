import React from 'react';
import { Shield, Sparkles, BookOpen, Layers, Dna, Briefcase } from 'lucide-react';
import { COMMON_OCCUPATIONAL_TRAITS } from '../../../../data/occupationsData';
import { AttributePoolPulldown, FeatureMultiselectPulldown, TraitMultiselectPulldown } from '../../shared/IdentityPoolPulldown';
import { formatSpeciesTrait, getInherentSpeciesTraits } from '../../../../utils/speciesDisplayUtils';
import { extractNameList, guidedCollator } from './guidedCreatorUtils';

export const GuidedStepTraitsFeatures = ({ allocateSpeciesAttribute, bpRemaining, dbData, draft, removePoolFeature, removePoolTrait, selectedFactionObj, selectedOccupationObj, selectedOriginObj, selectedSecondaryOccupationObj, selectedSecondaryOriginObj, selectedSpeciesObj, togglePoolFeature, togglePoolTrait }) => {
    const primaryOrigTraits = selectedOriginObj ? extractNameList(selectedOriginObj.traits || selectedOriginObj.trait) : [];
    const secondaryOrigTraits = (selectedOriginObj && selectedSecondaryOriginObj)
      ? extractNameList(selectedSecondaryOriginObj.traits || selectedSecondaryOriginObj.trait)
      : [];
    const origTraits = Array.from(new Set([...primaryOrigTraits, ...secondaryOrigTraits])).sort(guidedCollator.compare);
    const origMaxTraits = selectedOriginObj ? parseInt(selectedOriginObj.bonus_traits || selectedOriginObj.bonus_features || 2, 10) : 0;

    const facFeats = selectedFactionObj
      ? extractNameList(selectedFactionObj.features || selectedFactionObj.bonus_features || selectedFactionObj.benefits).sort(guidedCollator.compare)
      : [];
    const facTraits = selectedFactionObj
      ? extractNameList(selectedFactionObj.traits || selectedFactionObj.trait).sort(guidedCollator.compare)
      : [];
    const facMaxFeats = selectedFactionObj ? parseInt(selectedFactionObj.bonus_features || (facFeats.length > 0 ? 1 : 0), 10) : 0;
    const facMaxTraits = selectedFactionObj ? parseInt(selectedFactionObj.bonus_traits || (facTraits.length > 0 ? 1 : 0), 10) : 0;

    const commonOccTraitNames = COMMON_OCCUPATIONAL_TRAITS.map(t => t.name);
    const primaryOccTraits = selectedOccupationObj ? extractNameList(selectedOccupationObj.traits || selectedOccupationObj.trait) : [];
    const secondaryOccTraits = (selectedOccupationObj && selectedSecondaryOccupationObj)
      ? extractNameList(selectedSecondaryOccupationObj.traits || selectedSecondaryOccupationObj.trait)
      : [];
    const occTraits = selectedOccupationObj
      ? Array.from(new Set([...primaryOccTraits, ...commonOccTraitNames, ...secondaryOccTraits])).sort(guidedCollator.compare)
      : [];
    const occMaxTraits = selectedOccupationObj ? parseInt(selectedOccupationObj.bonus_traits || selectedOccupationObj.bonus_features || 2, 10) : 0;

    const specAttrs = selectedSpeciesObj?.bonus_attribute_points || selectedSpeciesObj?.bonus_attribute_choices || 0;
    const rawSpecFeatPool = (Array.isArray(selectedSpeciesObj?.bonus_feature_choices) && selectedSpeciesObj.bonus_feature_choices.length > 0)
      ? selectedSpeciesObj.bonus_feature_choices
      : selectedSpeciesObj?.recommended_features;
    const specFeats = selectedSpeciesObj ? extractNameList(rawSpecFeatPool).sort(guidedCollator.compare) : [];
    const specTraits = selectedSpeciesObj ? extractNameList(selectedSpeciesObj.bonus_trait_choices).sort(guidedCollator.compare) : [];
    const recommendedSpeciesTraits = selectedSpeciesObj ? extractNameList(selectedSpeciesObj.recommended_traits).sort(guidedCollator.compare) : [];
    const specMaxTraits = parseInt(selectedSpeciesObj?.bonus_traits || 0, 10);
    const specMaxFeats = parseInt(selectedSpeciesObj?.bonus_features || 0, 10) + parseInt(selectedSpeciesObj?.bonus_recommended_features || 0, 10);

    const inherentSpeciesTraits = [...getInherentSpeciesTraits(selectedSpeciesObj)].sort((a, b) => {
      const aLabel = formatSpeciesTrait(a, selectedSpeciesObj).label || '';
      const bLabel = formatSpeciesTrait(b, selectedSpeciesObj).label || '';
      return guidedCollator.compare(aLabel, bLabel);
    });

    return (
      <div className="space-y-6 max-w-4xl mx-auto h-full flex flex-col">
        <div>
          <div className="flex flex-wrap justify-between items-center gap-2">
            <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
              <Sparkles size={22} className="text-amber-400" />
              <span>Step 7: Traits &amp; Features Allocation</span>
            </h3>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                Budget: <strong className={bpRemaining >= 0 ? 'text-emerald-400' : 'text-red-400'}>{bpRemaining} CP</strong>
              </span>
            </div>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Establish your persona's physiological traits, homeworld adaptations, organizational benefits, and acquired perks. Free traits are granted by background pillars; additional traits cost <strong className="text-cyan-300">1 CP each</strong> and features cost <strong className="text-purple-300">3 CP each</strong>.
          </p>
        </div>

        <div className="flex-1 space-y-4">
          {/* 1. Species Traits & Features (Inherent + Optional Pools) */}
          <div className="p-4 rounded-xl border border-cyan-500/40 bg-slate-900/60 space-y-3">
            <div className="flex items-center justify-between border-b border-cyan-900/40 pb-2">
              <div className="flex items-center gap-2">
                <Dna size={18} className="text-cyan-400" />
                <h4 className="font-bold text-sm uppercase tracking-wider text-cyan-300">
                  Species Lineage Traits: {selectedSpeciesObj ? (selectedSpeciesObj.name || draft['char-species']) : (draft['char-species'] || 'No Species Selected')}
                </h4>
              </div>
              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                Physiological Baseline
              </span>
            </div>

            {!selectedSpeciesObj && (
              <p className="text-xs text-slate-400 italic">
                No species selected — select a Species in Step 2 to unlock lineage traits and pools.
              </p>
            )}

            {/* Inherent species traits summary badges */}
            {inherentSpeciesTraits.length > 0 && (
              <div className="p-2.5 rounded-lg bg-slate-950/70 border border-cyan-500/30 space-y-2">
                <div className="text-[11px] font-bold text-cyan-300 flex items-center gap-1.5">
                  <span>🧬 Inherent Biological Traits (Granted Free):</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {inherentSpeciesTraits.map((t, idx) => {
                    const info = formatSpeciesTrait(t, selectedSpeciesObj);
                    return (
                      <div
                        key={idx}
                        className="p-2 rounded-lg bg-cyan-950/50 text-cyan-100 border border-cyan-500/40 flex flex-col gap-0.5"
                      >
                        <span className="text-xs font-mono font-bold text-cyan-200">
                          {info.label || info.name || t.name || t}
                        </span>
                        {info.description && (
                          <p className="text-[11px] text-slate-300 leading-snug">
                            {info.description}
                          </p>
                        )}
                        {info.mechanic && (
                          <p className="text-[10px] font-mono text-cyan-300/90 leading-snug">
                            [{info.mechanic}]
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {specAttrs > 0 && (
              <AttributePoolPulldown
                title="Species Bonus Attribute Points"
                maxPoints={parseInt(specAttrs, 10)}
                allocatedAttrs={draft.speciesAllocations?.attributes || {}}
                onAllocate={(attrId, delta) => allocateSpeciesAttribute(attrId, delta, parseInt(specAttrs, 10))}
                allowedOptions={selectedSpeciesObj?.bonus_attribute_options}
                colorTheme="cyan"
              />
            )}

            {(specTraits.length > 0 && specMaxTraits > 0) && (
              <TraitMultiselectPulldown
                title="Species Trait Choices"
                categoryLabel="Species Trait"
                maxSelectable={specMaxTraits}
                selectedTraits={draft.speciesAllocations?.traits || []}
                recommendedTraits={specTraits}
                allTraits={dbData.traits}
                onToggleTrait={(tName, tObj) => togglePoolTrait('speciesAllocations', tName, tObj, specMaxTraits)}
                onRemoveTrait={(tName) => removePoolTrait('speciesAllocations', tName)}
                colorTheme="cyan"
                presentation="modal"
              />
            )}

            {specMaxFeats > 0 && (
              <FeatureMultiselectPulldown
                title="Species Feature Choices"
                categoryLabel="Species Feature"
                maxSelectable={specMaxFeats}
                selectedFeatures={draft.speciesAllocations?.features || []}
                recommendedFeatures={specFeats}
                allFeatures={dbData.features}
                onToggleFeature={(fName, fObj) => togglePoolFeature('speciesAllocations', fName, fObj, specMaxFeats)}
                onRemoveFeature={(fName) => removePoolFeature('speciesAllocations', fName)}
                colorTheme="cyan"
                presentation="modal"
              />
            )}

            {recommendedSpeciesTraits.length > 0 && (
              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-purple-500/30 space-y-1.5">
                <div className="text-[11px] font-bold text-purple-300 flex items-center justify-between gap-2">
                  <span>✨ Recommended Species Traits (Optional — Paid CP):</span>
                  <span className="text-[10px] font-mono text-slate-400">Available in Traits &amp; Features tab</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {recommendedSpeciesTraits.map((rt, idx) => {
                    const info = formatSpeciesTrait(rt, selectedSpeciesObj);
                    return (
                      <span key={idx} className="px-2 py-0.5 rounded bg-purple-950/60 border border-purple-500/40 text-purple-200 text-[11px] font-mono">
                        {info.name || rt}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {specMaxFeats === 0 && specFeats.length > 0 && (
              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-cyan-500/20 space-y-1.5">
                <div className="text-[11px] font-bold text-cyan-300/90 flex items-center justify-between gap-2">
                  <span>★ Recommended Features (-1 CP Species Discount):</span>
                  <span className="text-[10px] font-mono text-slate-400">2 CP (1 CP floor w/ cross-pillar overlap)</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {specFeats.map((rf, idx) => {
                    const matchedFeat = (dbData.features || []).find(f => f.id === rf || f.name?.toLowerCase() === String(rf).toLowerCase());
                    const displayLabel = matchedFeat?.name || (String(rf).startsWith('cat_') ? String(rf).replace(/^cat_/, '').replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : rf);
                    return (
                      <span key={idx} className="px-2 py-0.5 rounded bg-slate-900 border border-cyan-700/40 text-cyan-200/90 text-[11px] font-mono">
                        {displayLabel}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 2. Origin Homeworld Traits */}
          <div className="p-4 rounded-xl border border-emerald-500/40 bg-slate-900/60 space-y-3">
            <div className="flex items-center gap-2 border-b border-emerald-900/40 pb-2">
              <BookOpen size={18} className="text-emerald-400" />
              <h4 className="font-bold text-sm uppercase tracking-wider text-emerald-300">
                Origin Homeworld Traits: {selectedOriginObj ? (selectedOriginObj.name || draft['char-origin']) : (draft['char-origin'] || 'No Origin Selected')}
              </h4>
            </div>

            {!selectedOriginObj && (
              <p className="text-xs text-slate-400 italic">
                No origin selected — select an Origin in Step 3 to unlock homeworld traits.
              </p>
            )}

            {selectedOriginObj && origMaxTraits > 0 && (
              <TraitMultiselectPulldown
                title="Origin Homeworld Traits Pool"
                categoryLabel="Origin Trait"
                maxSelectable={origMaxTraits}
                selectedTraits={draft.originAllocations?.traits || []}
                recommendedTraits={origTraits}
                allTraits={[
                  ...(selectedOriginObj?.traits_detail || []),
                  ...(selectedSecondaryOriginObj?.traits_detail || []),
                  ...(dbData.traits || [])
                ]}
                onToggleTrait={(tName, tObj) => togglePoolTrait('originAllocations', tName, tObj, origMaxTraits)}
                onRemoveTrait={(tName) => removePoolTrait('originAllocations', tName)}
                colorTheme="emerald"
                allowExtraWithCpCost={true}
                extraCpCost={1}
                subtitle="2 Free Traits • +1 CP each for additional"
                presentation="modal"
              />
            )}
          </div>

          {/* 3. Faction Allegiance Benefits & Traits */}
          <div className="p-4 rounded-xl border border-purple-500/40 bg-slate-900/60 space-y-3">
            <div className="flex items-center gap-2 border-b border-purple-900/40 pb-2">
              <Shield size={18} className="text-purple-400" />
              <h4 className="font-bold text-sm uppercase tracking-wider text-purple-300">
                Faction Allegiance Benefits &amp; Traits: {selectedFactionObj ? (selectedFactionObj.name || draft['char-faction']) : (draft['char-faction'] || 'No Faction Selected')}
              </h4>
            </div>

            {!selectedFactionObj && (
              <p className="text-xs text-slate-400 italic">
                No faction selected — select a Faction in Step 3 to unlock organizational benefits and traits.
              </p>
            )}

            {(selectedFactionObj && facFeats.length > 0 && facMaxFeats > 0) && (
              <FeatureMultiselectPulldown
                title="Faction Features & Benefits Pool"
                categoryLabel="Faction Feature"
                maxSelectable={facMaxFeats}
                selectedFeatures={draft.factionAllocations?.features || []}
                recommendedFeatures={facFeats}
                allFeatures={dbData.features}
                onToggleFeature={(fName, fObj) => togglePoolFeature('factionAllocations', fName, fObj, facMaxFeats)}
                onRemoveFeature={(fName) => removePoolFeature('factionAllocations', fName)}
                colorTheme="purple"
                presentation="modal"
              />
            )}

            {facMaxTraits > 0 && (
              <TraitMultiselectPulldown
                title="Faction Traits Pool"
                categoryLabel="Faction Trait"
                maxSelectable={facMaxTraits}
                selectedTraits={draft.factionAllocations?.traits || []}
                recommendedTraits={facTraits}
                allTraits={dbData.traits}
                onToggleTrait={(tName, tObj) => togglePoolTrait('factionAllocations', tName, tObj, facMaxTraits)}
                onRemoveTrait={(tName) => removePoolTrait('factionAllocations', tName)}
                colorTheme="purple"
                presentation="modal"
              />
            )}
          </div>

          {/* 4. Occupation Career Traits */}
          <div className="p-4 rounded-xl border border-sky-500/40 bg-slate-900/60 space-y-3">
            <div className="flex items-center gap-2 border-b border-sky-900/40 pb-2">
              <Briefcase size={18} className="text-sky-400" />
              <h4 className="font-bold text-sm uppercase tracking-wider text-sky-300">
                Occupation Career Traits: {selectedOccupationObj ? (selectedOccupationObj.name || draft['char-occu']) : (draft['char-occu'] || 'No Occupation Selected')}
              </h4>
            </div>

            {!selectedOccupationObj ? (
              <p className="text-xs text-slate-400 italic">
                No occupation selected — select an Occupation in Step 4 to unlock career traits.
              </p>
            ) : (
            <TraitMultiselectPulldown
              title={`Occupation Career Traits Pool${draft['char-secondary-occu'] ? ' (Combined with Background)' : ''}`}
              categoryLabel="Occupational Trait"
              maxSelectable={occMaxTraits}
              selectedTraits={draft.occuAllocations?.traits || []}
              recommendedTraits={occTraits}
              allTraits={[
                ...(selectedOccupationObj?.traits_detail || []),
                ...(selectedSecondaryOccupationObj?.traits_detail || []),
                ...COMMON_OCCUPATIONAL_TRAITS,
                ...(dbData.traits || [])
              ]}
              onToggleTrait={(tName, tObj) => togglePoolTrait('occuAllocations', tName, tObj, occMaxTraits)}
              onRemoveTrait={(tName) => removePoolTrait('occuAllocations', tName)}
              colorTheme="sky"
              presentation="modal"
            />
            )}
          </div>

          {/* 5. General Point Buy Traits & Features */}
          <div className="p-4 rounded-xl border border-cyan-500/40 bg-slate-900/60 space-y-3">
            <div className="flex justify-between items-center border-b border-cyan-900/40 pb-2">
              <div className="flex items-center gap-2">
                <Layers size={18} className="text-cyan-400" />
                <h4 className="font-bold text-sm uppercase tracking-wider text-cyan-300">
                  General Point Buy (Open CP Budget)
                </h4>
              </div>
              <span className="text-xs font-mono font-bold text-cyan-400">
                {bpRemaining} CP Remaining
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TraitMultiselectPulldown
                title="Additional Traits (1 CP / Trait)"
                categoryLabel="General Trait"
                maxSelectable={99}
                hideCapacityCounter={true}
                selectedTraits={draft.generalAllocations?.traits || []}
                recommendedTraits={[]}
                allTraits={dbData.traits}
                onToggleTrait={(tName, tObj) => togglePoolTrait('generalAllocations', tName, tObj, 99, true)}
                onRemoveTrait={(tName) => removePoolTrait('generalAllocations', tName)}
                colorTheme="cyan"
                presentation="modal"
              />

              <FeatureMultiselectPulldown
                title="Additional Features & Perks (3 CP each)"
                categoryLabel="General Feature"
                maxSelectable={99}
                hideCapacityCounter={true}
                selectedFeatures={draft.generalAllocations?.features || []}
                recommendedFeatures={[]}
                allFeatures={dbData.features}
                onToggleFeature={(fName, fObj) => togglePoolFeature('generalAllocations', fName, fObj, 99, true)}
                onRemoveFeature={(fName) => removePoolFeature('generalAllocations', fName)}
                colorTheme="cyan"
                presentation="modal"
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

export default GuidedStepTraitsFeatures;
