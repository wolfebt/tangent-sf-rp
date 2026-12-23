import React from 'react';
import { COMMON_OCCUPATIONAL_TRAITS } from '../../../../data/occupationsData';
import { DEFAULT_FEATURES } from '../../../../data/featuresData';
import { ALL_CANONICAL_SKILLS } from '../../../../data/skillsData';
import { FeatureMultiselectPulldown, TraitMultiselectPulldown, SkillPoolRankPulldown } from '../../shared/IdentityPoolPulldown';
import { Eye, X, BookOpen, Check, Sparkles } from 'lucide-react';
import { extractNameList } from '../../utils/identityStatusHelpers';

export const IdentityOccupationSection = ({ allCanonicalAndDbTraits, allocatePoolSkillRank, characterData, dbOptions, getActiveSubTab, handleInspectItem, handleOccupationChange, handleRemovePillarChoice, isSheetLocked, manualMode, occuAllocationMetrics, occupationsCatalog, onOpenSelectorModal, removePoolFeature, removePoolTrait, renderConsolidatedDossier, renderPillarCatalogPicker, renderPillarSubTabBar, selectedOccupation, selectedSecondaryOccupation, setSubTab, toggleManualMode, togglePoolFeature, togglePoolTrait, updateField }) => {
    const fieldId = 'char-occu';
    const label = 'Occupation';
    const browsePath = 'occupations';
    const val = characterData[fieldId] || '';
    const secOccVal = characterData['char-secondary-occu'] || '';
    const isManual = Boolean(manualMode[fieldId]);
    const activeSubTab = getActiveSubTab('occupation');
    const profSkills = extractNameList(selectedOccupation?.professional_skills || selectedOccupation?.skills);

    const commonTraitNames = COMMON_OCCUPATIONAL_TRAITS.map(t => t.name);
    const primaryOccTraits = extractNameList(selectedOccupation?.traits || selectedOccupation?.trait);
    const secondaryOccTraits = extractNameList(selectedSecondaryOccupation?.traits || selectedSecondaryOccupation?.trait);
    const occTraits = Array.from(new Set([...primaryOccTraits, ...commonTraitNames, ...secondaryOccTraits]));
    const occFeatures = extractNameList(selectedOccupation?.features || selectedOccupation?.bonus_features);
    const occMaxFeats = parseInt(selectedOccupation?.bonus_features || (occFeatures.length > 0 ? 1 : 0), 10);
    const occuSP = parseInt(selectedOccupation?.skill_points ?? (profSkills.length > 0 ? 20 : 0), 10);
    const occMaxTraits = parseInt(selectedOccupation?.bonus_traits || selectedOccupation?.bonus_features || 2, 10);

    return (
      <div className={`bg-slate-950/90 rounded-xl overflow-hidden transition-all space-y-3 p-3 ${
        !val
          ? 'border border-cyan-500/60 shadow-[0_0_16px_rgba(34,211,238,0.22)] ring-1 ring-cyan-500/30'
          : 'border border-sky-500/40 shadow-[0_0_10px_rgba(14,165,233,0.08)]'
      }`}>
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between p-3 select-none transition-colors bg-slate-900/60 rounded-xl border border-slate-800 gap-2">
          <div className="flex items-center gap-2 min-w-0 pr-2">
            <span className="text-lg shrink-0">🛠️</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-sky-950/80 border border-sky-500/50 text-sky-300 shrink-0">
              {label}
            </span>
            {val ? (
              <div className="flex items-center gap-1.5 truncate">
                <span className="text-sm font-bold font-mono uppercase text-sky-400 truncate">
                  {val}
                </span>
                {secOccVal && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-sky-400/80 bg-sky-950/40 px-1.5 py-0.5 rounded border border-sky-800/40">
                    <span>(+ {secOccVal})</span>
                    {!isSheetLocked && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemovePillarChoice('secondary-occupation');
                        }}
                        className="hover:text-red-400 p-0.5 rounded transition-colors cursor-pointer"
                        title="Remove Background Occupation"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-xs font-mono text-slate-400/80 italic truncate">
                None Selected <span className="text-cyan-400 font-semibold hidden sm:inline">(Required)</span>
              </span>
            )}
            {val && (
              occuAllocationMetrics?.isComplete ? (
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
                • {selectedOccupation?.skill_points ? `${selectedOccupation.skill_points} SP Pool` : 'Career'}
                {selectedOccupation?.tech_level !== undefined ? ` (TL ${selectedOccupation.tech_level})` : ''}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 ml-auto" onClick={e => e.stopPropagation()}>
            {/* Inline Quick Selector Dropdown */}
            {!isSheetLocked && !isManual && (
              <div className="relative">
                <select
                  value={selectedOccupation?.name || selectedOccupation?.id || val}
                  onChange={(e) => {
                    handleOccupationChange(e.target.value);
                    if (e.target.value) setSubTab('occupation', 'allocations');
                  }}
                  className="bg-slate-900 hover:bg-slate-800 border border-sky-500/40 text-sky-200 text-xs rounded px-2.5 py-1 font-mono outline-none cursor-pointer focus:border-sky-400"
                  title="Quick select occupation from list"
                >
                  <option value="">-- Quick Select Occupation --</option>
                  {(() => {
                    const groups = {};
                    occupationsCatalog.forEach(o => {
                      const f = o.field || o.category_type || (o.tech_level !== undefined ? `Tech Level ${o.tech_level}` : 'General Careers');
                      if (!groups[f]) groups[f] = [];
                      groups[f].push(o);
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

            {!isSheetLocked && val && (
              <button
                type="button"
                onClick={() => handleRemovePillarChoice('occupation')}
                className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-800/60 transition-colors cursor-pointer"
                title="Remove Occupation"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {!isSheetLocked && (
              <button
                type="button"
                onClick={() => toggleManualMode(fieldId, val)}
                className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border transition-colors cursor-pointer ${
                  isManual ? 'bg-slate-800 border-sky-500 text-sky-300' : 'bg-transparent border-slate-800 text-slate-500 hover:text-slate-400'
                }`}
                title="Toggle custom text input"
              >
                {isManual ? 'Custom' : 'Text'}
              </button>
            )}

            {selectedOccupation && (
              <button
                type="button"
                onClick={() => handleInspectItem(selectedOccupation, browsePath, `Occupation: ${selectedOccupation.name || selectedOccupation.title}`)}
                className="p-1 rounded text-slate-400 hover:text-sky-300 transition-colors cursor-pointer"
                title="View entire occupation database entry"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Manual Text Edit Field */}
        {!isSheetLocked && isManual && (
          <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-400 uppercase shrink-0">Custom Occupation:</span>
            <input
              type="text"
              value={val}
              onChange={(e) => updateField(fieldId, e.target.value)}
              placeholder="Enter custom occupation name..."
              className="flex-1 bg-slate-950 border border-slate-700 focus:border-sky-400 rounded px-2.5 py-1 text-xs text-slate-100 outline-none font-mono"
            />
          </div>
        )}

        {/* Sub-Tab Navigation Bar */}
        {renderPillarSubTabBar({
          pillarKey: 'occupation',
          themeColor: 'sky',
          allocationsLabel: 'Career & Skills',
          allocationsIcon: '🛠️',
          catalogCount: occupationsCatalog.length,
          isComplete: Boolean(occuAllocationMetrics?.isComplete)
        })}

        {/* Body Content by Sub-Tab */}
        <div className="space-y-4">
          {/* Sub-Tab 1: Visual Occupation Catalog Cards Picker */}
          {activeSubTab === 'catalog' && (
            renderPillarCatalogPicker({
              pillarKey: 'occupation',
              title: 'Occupation',
              catalog: occupationsCatalog,
              selectedValue: val,
              browsePath,
              colorTheme: 'sky',
              categoryExtractor: (item) => item.field || item.category_type || (item.tech_level !== undefined ? `Tech Level ${item.tech_level}` : 'General Careers'),
              renderCardBadges: (item) => (
                <>
                  {item.field && (
                    <span className="px-1.5 py-0.5 rounded bg-sky-950 border border-sky-600/40 text-sky-300 font-bold">
                      {item.field}
                    </span>
                  )}
                  {item.tech_level !== undefined && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                      TL {item.tech_level}
                    </span>
                  )}
                  {item.skill_points && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-sky-300">
                      {item.skill_points} SP
                    </span>
                  )}
                </>
              ),
              onSelect: (item) => {
                handleOccupationChange(item.name || item.id);
                setSubTab('occupation', 'allocations');
              }
            })
          )}

          {/* Sub-Tab 2: Point Allocations Suite Workbench */}
          {activeSubTab === 'allocations' && (
            selectedOccupation ? (
              <div className="space-y-4">
                {/* Background Occupation Sub-Bar */}
                <div className="p-3 rounded-lg bg-sky-950/30 border border-sky-500/30 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[10px] font-mono font-bold uppercase text-sky-300 shrink-0">
                      Background Career / Dual Training:
                    </span>
                    {secOccVal ? (
                      <span className="text-xs font-bold text-white truncate">
                        {secOccVal}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400 italic truncate">
                        None (Optional: grants additional career training via Background Trait)
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-auto">
                    {!isSheetLocked && onOpenSelectorModal && (
                      <button
                        type="button"
                        onClick={() => onOpenSelectorModal('char-secondary-occu', 'Background Occupation', 'occupations')}
                        className="px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase border bg-slate-900 hover:bg-slate-800 border-slate-700 text-sky-300 hover:text-sky-100 cursor-pointer"
                      >
                        {secOccVal ? 'Change Background' : '+ Add Background'}
                      </button>
                    )}
                    {!isSheetLocked && secOccVal && (
                      <button
                        type="button"
                        onClick={() => handleRemovePillarChoice('secondary-occupation')}
                        className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-800/60 transition-colors cursor-pointer"
                        title="Remove Background Occupation"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Professional Skill Package Pool */}
                {profSkills.length > 0 && occuSP > 0 && (
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-500/30">
                    <SkillPoolRankPulldown
                      title="Professional Skill Package Pool"
                      subtitle="Max Rank 11 • Recommended: Rank 6"
                      categoryLabel="Professional Skill"
                      maxSP={occuSP}
                      allocatedSkills={characterData.occuAllocations?.skills || {}}
                      recommendedSkills={profSkills}
                      allSkills={dbOptions.skills?.length > 0 ? dbOptions.skills : ALL_CANONICAL_SKILLS}
                      onUpdateRank={(sName, newRank, delta) => allocatePoolSkillRank && allocatePoolSkillRank('occuAllocations', sName, newRank, delta, occuSP)}
                      onRemoveSkill={(sName) => allocatePoolSkillRank && allocatePoolSkillRank('occuAllocations', sName, 0, 0, occuSP)}
                      colorTheme="sky"
                    />
                  </div>
                )}

                {/* Career Traits Pool */}
                <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-500/30">
                  <TraitMultiselectPulldown
                    title={`Occupation Career Traits Pool${secOccVal ? ' (Combined with Background)' : ''}`}
                    categoryLabel="Occupational Trait"
                    maxSelectable={occMaxTraits}
                    selectedTraits={characterData.occuAllocations?.traits || []}
                    recommendedTraits={occTraits}
                    allTraits={[
                      ...(selectedOccupation?.traits_detail || []),
                      ...(selectedSecondaryOccupation?.traits_detail || []),
                      ...COMMON_OCCUPATIONAL_TRAITS,
                      ...allCanonicalAndDbTraits
                    ]}
                    onToggleTrait={(tName, tObj) => togglePoolTrait && togglePoolTrait('occuAllocations', tName, tObj, occMaxTraits)}
                    onRemoveTrait={(tName) => removePoolTrait && removePoolTrait('occuAllocations', tName)}
                    colorTheme="sky"
                  />
                </div>

                {/* Feature Choices Pool */}
                {occFeatures.length > 0 && occMaxFeats > 0 && (
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-500/30">
                    <FeatureMultiselectPulldown
                      title="Occupation Feature Choices Pool (0 CP Supplemental)"
                      categoryLabel="Occupation Feature"
                      maxSelectable={occMaxFeats}
                      selectedFeatures={characterData.occuAllocations?.features || []}
                      recommendedFeatures={occFeatures}
                      allFeatures={dbOptions.features?.length > 0 ? dbOptions.features : DEFAULT_FEATURES}
                      onToggleFeature={(fName, fObj) => togglePoolFeature && togglePoolFeature('occuAllocations', fName, fObj, occMaxFeats)}
                      onRemoveFeature={(fName) => removePoolFeature && removePoolFeature('occuAllocations', fName)}
                      colorTheme="sky"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 border border-dashed border-sky-500/30 rounded-xl bg-slate-900/30 text-center space-y-3">
                <span className="text-3xl block">🛠️</span>
                <h4 className="text-sm font-mono font-bold uppercase text-sky-300">No Occupation Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Choose a primary career to establish your professional skills package, specialized training, and career traits.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('occupation', 'catalog')}
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Browse Occupations Catalog</span>
                </button>
              </div>
            )
          )}

          {/* Sub-Tab 3: Consolidated Reference Dossier */}
          {activeSubTab === 'dossier' && (
            selectedOccupation ? (() => {
              const recSpecies = Array.isArray(selectedOccupation.recommended_species) ? selectedOccupation.recommended_species : [];
              const recFactions = Array.isArray(selectedOccupation.recommended_factions) ? selectedOccupation.recommended_factions : [];
              const recOrigins = Array.isArray(selectedOccupation.recommended_origins) ? selectedOccupation.recommended_origins : [];
              const keywordsList = selectedOccupation.keywords ? String(selectedOccupation.keywords).split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : [];
              const negKeywordsList = selectedOccupation.negative_keywords ? String(selectedOccupation.negative_keywords).split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : [];

              return renderConsolidatedDossier('occupation', 'Occupation', (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-900/60 p-3 rounded-lg border border-slate-800/80">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Skill Points Pool</span>
                      <strong className="text-sky-300">{selectedOccupation.skill_points || 20} SP</strong>
                    </div>
                    {selectedOccupation.tech_level !== undefined && (
                      <div>
                        <span className="text-slate-500 block text-[10px]">Tech Level</span>
                        <strong className="text-sky-300">TL {selectedOccupation.tech_level}</strong>
                      </div>
                    )}
                    {selectedOccupation.field && (
                      <div className="col-span-2">
                        <span className="text-slate-500 block text-[10px]">Professional Field</span>
                        <strong className="text-slate-200">{selectedOccupation.field}</strong>
                      </div>
                    )}
                  </div>

                  {selectedOccupation.description && (
                    <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/60 font-sans">
                      {selectedOccupation.description}
                    </p>
                  )}

                  {/* Occupation Recommended Cultural Pathways & Guidance Directives */}
                  {(recSpecies.length > 0 || recFactions.length > 0 || recOrigins.length > 0 || keywordsList.length > 0 || negKeywordsList.length > 0) && (
                    <div className="p-3 rounded-lg bg-sky-950/20 border border-sky-500/30 space-y-2.5">
                      <div className="flex items-center justify-between gap-1.5 text-xs font-mono font-bold uppercase text-sky-400 tracking-wider">
                        <span className="flex items-center gap-1.5">
                          <span>★</span> Recommended Cultural Pathways & Guidance Directives
                        </span>
                        <span className="text-[10px] text-sky-400/70 font-normal hidden sm:inline">
                          Operator & AI Reference
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
                        {recSpecies.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-sky-900/40 space-y-1.5">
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
                        {recFactions.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-sky-900/40 space-y-1.5">
                            <span className="text-purple-400 font-bold uppercase block text-[10px]">Factions:</span>
                            <div className="flex flex-wrap gap-1">
                              {recFactions.map(facName => {
                                const rawFac = characterData['char-faction'];
                                const facVal = typeof rawFac === 'object' ? (rawFac?.name || rawFac?.title || '') : String(rawFac || '');
                                const isCurrent = facVal.toLowerCase().includes(facName.toLowerCase());
                                return (
                                  <span
                                    key={facName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-purple-950 border-purple-500 text-purple-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {facName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {recOrigins.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-sky-900/40 space-y-1.5">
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
                      </div>

                      {/* Keywords / Directives */}
                      {keywordsList.length > 0 && (
                        <div className="bg-slate-950/70 p-2.5 rounded border border-sky-900/40 space-y-1.5">
                          <span className="text-sky-400 font-bold uppercase block text-[10px] flex items-center gap-1">
                            <span>✦</span> Guidance Directives (Vocational & Aesthetic Prompt Cues):
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {keywordsList.map((tag, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 rounded text-[10px] font-mono bg-sky-950/60 border border-sky-800/40 text-sky-300"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Negative Keywords / Railguards */}
                      {negKeywordsList.length > 0 && (
                        <div className="bg-slate-950/70 p-2.5 rounded border border-rose-900/40 space-y-1.5">
                          <span className="text-rose-400 font-bold uppercase block text-[10px] flex items-center gap-1">
                            <span>🚫</span> Lore Guardrails (Avoid Incongruous Tropes):
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {negKeywordsList.map((tag, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-950/40 border border-rose-900/40 text-rose-300"
                              >
                                🚫 #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ), selectedOccupation, browsePath, true);
            })() : (
              <div className="p-8 border border-dashed border-slate-800 rounded-xl bg-slate-900/30 text-center space-y-3">
                <BookOpen className="w-8 h-8 text-slate-500 mx-auto" />
                <h4 className="text-sm font-mono font-bold uppercase text-slate-300">No Occupation Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Select an occupation to view professional specs, duties, and skill package details.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('occupation', 'catalog')}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 rounded-lg text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                  <span>Open Occupation Catalog</span>
                </button>
              </div>
            )
          )}
        </div>
      </div>
    );
  };

export default IdentityOccupationSection;
