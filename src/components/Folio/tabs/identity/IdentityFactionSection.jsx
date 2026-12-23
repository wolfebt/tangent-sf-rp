import React from 'react';
import { DEFAULT_FEATURES } from '../../../../data/featuresData';
import { ALL_CANONICAL_SKILLS, resolveCanonicalOrCortexSkill } from '../../../../data/skillsData';
import { FeatureMultiselectPulldown, TraitMultiselectPulldown, SkillPoolRankPulldown } from '../../shared/IdentityPoolPulldown';
import { Eye, X, BookOpen, Check, Sparkles, AlertTriangle } from 'lucide-react';
import { extractNameList, getDisadvantageActiveStatus } from '../../utils/identityStatusHelpers';

export const IdentityFactionSection = ({ allCanonicalAndDbTraits, allocatePoolSkillRank, characterData, dbOptions, factionAllocationMetrics, factionBenefits, factionHindrances, factionsCatalog, getActiveSubTab, handleFactionChange, handleInspectItem, handleRemovePillarChoice, isSheetLocked, manualMode, onOpenSelectorModal, removePoolFeature, removePoolTrait, renderConsolidatedDossier, renderPillarCatalogPicker, renderPillarSubTabBar, selectedFaction, setSubTab, toggleManualMode, togglePoolFeature, togglePoolTrait, updateField }) => {
    const fieldId = 'char-faction';
    const label = 'Faction';
    const browsePath = 'factions';
    const val = characterData[fieldId] || '';
    const isManual = Boolean(manualMode[fieldId]);
    const activeSubTab = getActiveSubTab('faction');
    const pkgSkills = extractNameList(selectedFaction?.skill_package || selectedFaction?.skills);
    const factionTraits = extractNameList(selectedFaction?.traits || selectedFaction?.trait);
    const maxTraits = typeof selectedFaction?.bonus_traits === 'number'
      ? selectedFaction.bonus_traits
      : (parseInt(selectedFaction?.bonus_traits || 0, 10) || 0);
    const facSP = parseInt(selectedFaction?.skill_points || (pkgSkills.length > 0 ? 20 : 0), 10) || 0;
    const facMaxFeats = typeof selectedFaction?.bonus_features === 'number'
      ? selectedFaction.bonus_features
      : (parseInt(selectedFaction?.bonus_feature_choices || 0, 10) || 0);

    const autoApplyFactionSkillPackage = () => {
      if (!selectedFaction || !allocatePoolSkillRank) return;
      const skillsRaw = selectedFaction.skill_package || selectedFaction.skills || [];
      if (!Array.isArray(skillsRaw) || skillsRaw.length === 0) return;

      skillsRaw.forEach(rawStr => {
        let str = String(rawStr).trim();
        let rank = 0;
        const parenRank = str.match(/\(\s*\+?(\d+)\s*\)/);
        if (parenRank) {
          rank = parseInt(parenRank[1], 10);
          str = str.replace(/\(\s*\+?\d+\s*\).*/, '').trim();
        } else {
          const colonRank = str.match(/:\s*\+?(\d+)/);
          if (colonRank) {
            rank = parseInt(colonRank[1], 10);
            str = str.replace(/:\s*\+?\d+.*/, '').trim();
          } else {
            const remainMatch = str.match(/Remaining\s+(\d+)\s+allocated\s+to\s+(.+)/i);
            if (remainMatch) {
              rank = parseInt(remainMatch[1], 10);
              str = 'Combat';
            }
          }
        }
        str = str.replace(/\s*\(\s*\d+\s+or\s+\d+\s+skills?\s*\)/i, '').trim();
        const resolved = resolveCanonicalOrCortexSkill(str, dbOptions.skills, { allowOrSplit: true });
        if (resolved && rank > 0) {
          allocatePoolSkillRank('factionAllocations', resolved.name, rank, rank, facSP);
        }
      });
    };

    return (
      <div className={`bg-slate-950/90 rounded-xl overflow-hidden transition-all space-y-3 p-3 ${
        !val
          ? 'border border-cyan-500/60 shadow-[0_0_16px_rgba(34,211,238,0.22)] ring-1 ring-cyan-500/30'
          : 'border border-purple-500/40 shadow-[0_0_10px_rgba(168,85,247,0.08)]'
      }`}>
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between p-3 select-none transition-colors bg-slate-900/60 rounded-xl border border-slate-800 gap-2">
          <div className="flex items-center gap-2 min-w-0 pr-2">
            <span className="text-lg shrink-0">🏛️</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-purple-950/80 border border-purple-500/50 text-purple-300 shrink-0">
              {label}
            </span>
            {val ? (
              <span className="text-sm font-bold font-mono uppercase text-purple-400 truncate">
                {val}
              </span>
            ) : (
              <span className="text-xs font-mono text-slate-400/80 italic truncate">
                None Selected <span className="text-purple-400 font-semibold hidden sm:inline">(Optional)</span>
              </span>
            )}
            {val && (
              factionAllocationMetrics?.isComplete ? (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-950 border border-emerald-500/60 text-emerald-300 flex items-center gap-1 shrink-0">
                  <Check className="w-3 h-3" /> Ready
                </span>
              ) : (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-amber-950 border border-amber-500/60 text-amber-300 shrink-0">
                  Pending
                </span>
              )
            )}
            {val && (
              <span className="text-xs font-mono text-slate-400 truncate hidden md:inline">
                • {selectedFaction?.archetype || selectedFaction?.faction_type || 'Allegiance'}
                {selectedFaction?.tech_level !== undefined ? ` (TL ${selectedFaction.tech_level})` : ''}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 ml-auto" onClick={e => e.stopPropagation()}>
            {/* Inline Quick Selector Dropdown */}
            {!isSheetLocked && !isManual && (
              <div className="relative">
                <select
                  value={selectedFaction?.name || selectedFaction?.id || val}
                  onChange={(e) => {
                    handleFactionChange(e.target.value);
                    if (e.target.value) setSubTab('faction', 'allocations');
                  }}
                  className="bg-slate-900 hover:bg-slate-800 border border-purple-500/40 text-purple-200 text-xs rounded px-2.5 py-1 font-mono outline-none cursor-pointer focus:border-purple-400"
                  title="Quick select faction from list"
                >
                  <option value="">-- Quick Select Faction --</option>
                  {(() => {
                    const groups = {};
                    factionsCatalog.forEach(f => {
                      const c = f.faction_classification || f.faction_type || 'Factions & Organizations';
                      if (!groups[c]) groups[c] = [];
                      groups[c].push(f);
                    });
                    return Object.entries(groups).map(([grp, list]) => (
                      <optgroup key={grp} label={grp} className="bg-slate-950 text-slate-200">
                        {list.map(item => (
                          <option key={item.name || item.id} value={item.name || item.id}>
                            {item.name || item.id} {item.tech_level !== undefined ? `(TL ${item.tech_level})` : ''}
                          </option>
                        ))}
                      </optgroup>
                    ));
                  })()}
                </select>
              </div>
            )}

            {!isSheetLocked && onOpenSelectorModal && (
              <button
                type="button"
                onClick={() => onOpenSelectorModal(fieldId, label, browsePath)}
                className="px-2 py-1 rounded text-[10px] font-mono font-bold uppercase border bg-slate-900 hover:bg-slate-800 border-slate-700 text-purple-300 hover:text-purple-100 hover:border-purple-400 transition-all flex items-center gap-1 cursor-pointer"
                title="Browse Full Database Modal Window"
              >
                <Sparkles className="w-3 h-3 text-purple-400" />
                <span className="hidden sm:inline">DB Modal</span>
              </button>
            )}

            {!isSheetLocked && val && (
              <button
                type="button"
                onClick={() => handleRemovePillarChoice('faction')}
                className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-800/60 transition-colors cursor-pointer"
                title="Remove Faction"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {!isSheetLocked && (
              <button
                type="button"
                onClick={() => toggleManualMode(fieldId, val)}
                className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border transition-colors cursor-pointer ${
                  isManual ? 'bg-slate-800 border-purple-500 text-purple-300' : 'bg-transparent border-slate-800 text-slate-500 hover:text-slate-400'
                }`}
                title="Toggle custom text input"
              >
                {isManual ? 'Custom' : 'Text'}
              </button>
            )}

            {selectedFaction && (
              <button
                type="button"
                onClick={() => handleInspectItem(selectedFaction, browsePath, `Faction: ${selectedFaction.name || selectedFaction.title}`)}
                className="p-1 rounded text-slate-400 hover:text-purple-300 transition-colors cursor-pointer"
                title="View entire faction database entry"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Manual Text Edit Field */}
        {!isSheetLocked && isManual && (
          <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-400 uppercase shrink-0">Custom Faction:</span>
            <input
              type="text"
              value={val}
              onChange={(e) => updateField(fieldId, e.target.value)}
              placeholder="Enter custom faction allegiance name..."
              className="flex-1 bg-slate-950 border border-slate-700 focus:border-purple-400 rounded px-2.5 py-1 text-xs text-slate-100 outline-none font-mono"
            />
          </div>
        )}

        {/* Sub-Tab Navigation Bar */}
        {renderPillarSubTabBar({
          pillarKey: 'faction',
          themeColor: 'purple',
          allocationsLabel: 'Mandate & Allegiance',
          allocationsIcon: '🏛️',
          catalogCount: factionsCatalog.length,
          isComplete: Boolean(factionAllocationMetrics?.isComplete)
        })}

        {/* Body Content by Sub-Tab */}
        <div className="space-y-4">
          {/* Sub-Tab 1: Visual Faction Catalog Cards Picker */}
          {activeSubTab === 'catalog' && (
            renderPillarCatalogPicker({
              pillarKey: 'faction',
              title: 'Faction',
              catalog: factionsCatalog,
              selectedValue: val,
              browsePath,
              colorTheme: 'purple',
              categoryExtractor: (item) => item.faction_classification || item.faction_type || 'Factions & Organizations',
              renderCardBadges: (item) => (
                <>
                  {item.tech_level !== undefined && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-950/60 border border-purple-800/40 text-purple-300">
                      TL {item.tech_level}
                    </span>
                  )}
                  {item.skill_points && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                      {item.skill_points} SP
                    </span>
                  )}
                  {item.archetype && (
                    <span className="text-[10px] font-mono text-slate-400 italic">
                      {item.archetype}
                    </span>
                  )}
                </>
              ),
              onSelect: (item) => {
                handleFactionChange(item.name || item.id);
                setSubTab('faction', 'allocations');
              }
            })
          )}

          {/* Sub-Tab 2: Point Allocations Suite Workbench */}
          {activeSubTab === 'allocations' && (
            selectedFaction ? (
              <div className="space-y-4">
                {/* Driving Mandate Banner */}
                {(selectedFaction.driving_mandate || selectedFaction.mandate) && (
                  <div className="text-xs text-slate-200 italic font-serif bg-purple-950/30 p-3 rounded-lg border border-purple-500/40">
                    <span className="text-purple-400 not-italic font-bold font-mono text-[10px] uppercase block mb-1">
                      Driving Mandate:
                    </span>
                    "{selectedFaction.driving_mandate || selectedFaction.mandate}"
                  </div>
                )}

                {/* Skill Package Pool */}
                {pkgSkills.length > 0 && facSP > 0 && (
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-purple-500/30 space-y-2">
                    {/* Quick-Apply Faction Package Button */}
                    {factionAllocationMetrics?.allocatedSPCount < facSP && (
                      <div className="flex items-center justify-between p-2 rounded-lg bg-purple-950/40 border border-purple-500/30 text-xs">
                        <span className="text-slate-300 font-mono text-[11px]">
                          Canonical Skill Package ({facSP} SP):
                        </span>
                        <button
                          type="button"
                          onClick={autoApplyFactionSkillPackage}
                          className="px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase bg-purple-600 hover:bg-purple-500 text-slate-950 flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                          title="Instantly distribute canonical skill ranks for this faction"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Quick-Apply Package</span>
                        </button>
                      </div>
                    )}
                    <SkillPoolRankPulldown
                      title="Faction Skill Package Pool"
                      categoryLabel="Faction Skill"
                      maxSP={facSP}
                      allocatedSkills={characterData.factionAllocations?.skills || {}}
                      recommendedSkills={pkgSkills}
                      allSkills={dbOptions.skills?.length > 0 ? dbOptions.skills : ALL_CANONICAL_SKILLS}
                      onUpdateRank={(sName, newRank, delta) => allocatePoolSkillRank && allocatePoolSkillRank('factionAllocations', sName, newRank, delta, facSP)}
                      onRemoveSkill={(sName) => allocatePoolSkillRank && allocatePoolSkillRank('factionAllocations', sName, 0, 0, facSP)}
                      colorTheme="purple"
                    />
                  </div>
                )}

                {/* Features & Benefits Pool */}
                {factionBenefits.length > 0 && facMaxFeats > 0 && (
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-purple-500/30">
                    <FeatureMultiselectPulldown
                      title="Faction Features & Benefits Pool"
                      categoryLabel="Faction Feature"
                      maxSelectable={facMaxFeats}
                      selectedFeatures={characterData.factionAllocations?.features || []}
                      recommendedFeatures={factionBenefits.length > 0 ? factionBenefits : (selectedFaction.features || selectedFaction.bonus_features || selectedFaction.benefits || [])}
                      allFeatures={dbOptions.features?.length > 0 ? dbOptions.features : DEFAULT_FEATURES}
                      onToggleFeature={(fName, fObj) => togglePoolFeature && togglePoolFeature('factionAllocations', fName, fObj, facMaxFeats)}
                      onRemoveFeature={(fName) => removePoolFeature && removePoolFeature('factionAllocations', fName)}
                      colorTheme="purple"
                    />
                  </div>
                )}

                {/* Traits Pool */}
                {maxTraits > 0 && (
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-purple-500/30">
                    <TraitMultiselectPulldown
                      title="Faction Traits Pool"
                      categoryLabel="Faction Trait"
                      maxSelectable={maxTraits}
                      selectedTraits={characterData.factionAllocations?.traits || []}
                      recommendedTraits={factionTraits}
                      allTraits={allCanonicalAndDbTraits}
                      onToggleTrait={(tName, tObj) => togglePoolTrait && togglePoolTrait('factionAllocations', tName, tObj, maxTraits)}
                      onRemoveTrait={(tName) => removePoolTrait && removePoolTrait('factionAllocations', tName)}
                      colorTheme="purple"
                    />
                  </div>
                )}

                {/* Hindrances & Restrictions Banner */}
                {factionHindrances.length > 0 && (
                  <div className="text-xs font-mono space-y-1.5 bg-rose-950/20 p-3 rounded-lg border border-rose-900/40">
                    <span className="text-rose-400 font-bold uppercase block text-[10px] flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Hindrances & Restrictions:</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {factionHindrances.map((hind, idx) => {
                        const active = hind.startsWith('[Gained]') || getDisadvantageActiveStatus(hind, characterData);
                        return (
                          <span
                            key={idx}
                            className={`px-2.5 py-1 rounded text-xs font-mono border ${
                              active
                                ? 'bg-rose-950/90 border-rose-400 text-rose-100 font-bold shadow-[0_0_8px_rgba(244,63,94,0.2)]'
                                : 'bg-slate-900/80 border-slate-800 text-slate-400'
                            }`}
                          >
                            {hind} {active ? '⚠' : ''}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 border border-dashed border-purple-500/30 rounded-xl bg-slate-900/30 text-center space-y-3">
                <span className="text-3xl block">🏛️</span>
                <h4 className="text-sm font-mono font-bold uppercase text-purple-300">No Faction Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Choose a faction allegiance or organization to configure your mandate, specialized skill package, and corporate/military perks.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('faction', 'catalog')}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Browse Factions Catalog</span>
                </button>
              </div>
            )
          )}

          {/* Sub-Tab 3: Consolidated Reference Dossier */}
          {activeSubTab === 'dossier' && (
            selectedFaction ? (() => {
              const recSpecies = Array.isArray(selectedFaction.recommended_species) ? selectedFaction.recommended_species : [];
              const recOrigins = Array.isArray(selectedFaction.recommended_origins) ? selectedFaction.recommended_origins : [];
              const recOccs = Array.isArray(selectedFaction.recommended_occupations) ? selectedFaction.recommended_occupations : [];
              const keywordsList = selectedFaction.keywords ? String(selectedFaction.keywords).split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : [];
              const negKeywordsList = selectedFaction.negative_keywords ? String(selectedFaction.negative_keywords).split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : [];

              return renderConsolidatedDossier('faction', 'Faction Allegiance & Strategic Folio', (
                <div className="space-y-3">
                  {/* Faction Recommended Cultural Pathways & Guidance Directives */}
                  {(recSpecies.length > 0 || recOrigins.length > 0 || recOccs.length > 0 || keywordsList.length > 0 || negKeywordsList.length > 0) && (
                    <div className="p-3 rounded-lg bg-purple-950/20 border border-purple-500/30 space-y-2.5">
                      <div className="flex items-center justify-between gap-1.5 text-xs font-mono font-bold uppercase text-purple-400 tracking-wider">
                        <span className="flex items-center gap-1.5">
                          <span>★</span> Recommended Cultural Pathways & Guidance Directives
                        </span>
                        <span className="text-[10px] text-purple-400/70 font-normal hidden sm:inline">
                          Operator & AI Reference
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
                        {recSpecies.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-purple-900/40 space-y-1.5">
                            <span className="text-cyan-400 font-bold uppercase block text-[10px]">Species:</span>
                            <div className="flex flex-wrap gap-1">
                              {recSpecies.map(spName => {
                                const rawSp = characterData['char-species'];
                                const spVal = typeof rawSp === 'object' ? (rawSp?.name || rawSp?.title || '') : String(rawSp || '');
                                const isCurrent = spVal.toLowerCase().includes(spName.toLowerCase()) || spName.toLowerCase().includes(spVal.toLowerCase());
                                return (
                                  <span
                                    key={spName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-cyan-950 border-cyan-500 text-cyan-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {spName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {recOrigins.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-purple-900/40 space-y-1.5">
                            <span className="text-emerald-400 font-bold uppercase block text-[10px]">Origins:</span>
                            <div className="flex flex-wrap gap-1">
                              {recOrigins.map(origName => {
                                const rawOrig = characterData['char-origin'];
                                const origVal = typeof rawOrig === 'object' ? (rawOrig?.name || rawOrig?.title || '') : String(rawOrig || '');
                                const isCurrent = origVal.toLowerCase().includes(origName.toLowerCase());
                                return (
                                  <span
                                    key={origName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-emerald-950 border-emerald-500 text-emerald-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {origName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {recOccs.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-purple-900/40 space-y-1.5">
                            <span className="text-sky-400 font-bold uppercase block text-[10px]">Occupations:</span>
                            <div className="flex flex-wrap gap-1">
                              {recOccs.map(occName => {
                                const rawOcc = characterData['char-occu'];
                                const occVal = typeof rawOcc === 'object' ? (rawOcc?.name || rawOcc?.title || '') : String(rawOcc || '');
                                const isCurrent = occVal.toLowerCase().includes(occName.toLowerCase());
                                return (
                                  <span
                                    key={occName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-sky-950 border-sky-500 text-sky-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {occName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Directives & Guardrails */}
                      {(keywordsList.length > 0 || negKeywordsList.length > 0) && (
                        <div className="pt-2 border-t border-purple-900/40 space-y-1.5 text-xs font-mono">
                          {keywordsList.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[10px] font-bold uppercase text-purple-400 shrink-0">Guidance Directives:</span>
                              {keywordsList.map((kw, idx) => (
                                <span key={idx} className="px-2 py-0.5 rounded-full bg-purple-950/80 border border-purple-600/50 text-purple-200 text-[10px]">
                                  #{kw}
                                </span>
                              ))}
                            </div>
                          )}
                          {negKeywordsList.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 pt-1">
                              <span className="text-[10px] font-bold uppercase text-rose-400 shrink-0">Lore Guardrails:</span>
                              {negKeywordsList.map((nkw, idx) => (
                                <span key={idx} className="px-2 py-0.5 rounded-full bg-rose-950/60 border border-rose-800/40 text-rose-300 text-[10px]">
                                  🚫 #{nkw}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Sociological profile */}
                  {(selectedFaction.core_beliefs || selectedFaction.social_structure) && (
                    <div className="space-y-2 bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                      {selectedFaction.core_beliefs && (
                        <div>
                          <span className="text-slate-400 text-[10px] font-mono uppercase block">Core Beliefs:</span>
                          <p className="text-slate-300">{selectedFaction.core_beliefs}</p>
                        </div>
                      )}
                      {selectedFaction.social_structure && (
                        <div className="pt-2 border-t border-slate-800/60">
                          <span className="text-slate-400 text-[10px] font-mono uppercase block">Social Structure:</span>
                          <p className="text-slate-300">{selectedFaction.social_structure}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Hindrances & Restrictions */}
                  {factionHindrances.length > 0 && (
                    <div className="text-xs font-mono space-y-1.5 bg-rose-950/20 p-3 rounded-lg border border-rose-900/40">
                      <span className="text-rose-400 font-bold uppercase block text-[10px] flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Hindrances & Restrictions:</span>
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {factionHindrances.map((hind, idx) => {
                          const active = hind.startsWith('[Gained]') || getDisadvantageActiveStatus(hind, characterData);
                          return (
                            <span
                              key={idx}
                              className={`px-2.5 py-1 rounded text-xs font-mono border ${
                                active
                                  ? 'bg-rose-950/90 border-rose-400 text-rose-100 font-bold shadow-[0_0_8px_rgba(244,63,94,0.2)]'
                                  : 'bg-slate-900/80 border-slate-800 text-slate-400'
                              }`}
                            >
                              {hind} {active ? '⚠' : ''}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {selectedFaction.description && (
                    <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/60 font-sans">
                      {selectedFaction.description}
                    </p>
                  )}
                </div>
              ), selectedFaction, browsePath, true);
            })() : (
              <div className="p-8 border border-dashed border-slate-800 rounded-xl bg-slate-900/30 text-center space-y-3">
                <BookOpen className="w-8 h-8 text-slate-500 mx-auto" />
                <h4 className="text-sm font-mono font-bold uppercase text-slate-300">No Faction Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Select a faction to view ideological mandates, sociological profile, and strategic doctrine.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('faction', 'catalog')}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-purple-300 border border-slate-700 rounded-lg text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span>Open Faction Catalog</span>
                </button>
              </div>
            )
          )}
        </div>
      </div>
    );
  };

export default IdentityFactionSection;
