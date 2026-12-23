import React from 'react';
import { DEFAULT_FEATURES } from '../../../../data/featuresData';
import { ALL_CANONICAL_SKILLS } from '../../../../data/skillsData';
import { FeatureMultiselectPulldown, TraitMultiselectPulldown, SkillPoolRankPulldown } from '../../shared/IdentityPoolPulldown';
import { Eye, X, BookOpen, Check, Sparkles } from 'lucide-react';
import { extractNameList } from '../../utils/identityStatusHelpers';

export const IdentityOriginSection = ({ allCanonicalAndDbTraits, allocatePoolSkillRank, characterData, dbOptions, getActiveSubTab, handleInspectItem, handleOriginChange, handleRemovePillarChoice, isSheetLocked, manualMode, onOpenSelectorModal, originAllocationMetrics, originsCatalog, removePoolFeature, removePoolTrait, renderConsolidatedDossier, renderPillarCatalogPicker, renderPillarSubTabBar, selectedOrigin, selectedSecondaryOrigin, setSubTab, toggleManualMode, togglePoolFeature, togglePoolTrait, updateField }) => {
    const fieldId = 'char-origin';
    const label = 'Origin';
    const browsePath = 'origins';
    const val = characterData[fieldId] || '';
    const secVal = characterData['char-secondary-origin'] || '';
    const isManual = Boolean(manualMode[fieldId]);
    const activeSubTab = getActiveSubTab('origin');

    const socSkills = Array.from(new Set([
      ...extractNameList(selectedOrigin?.society_skills),
      ...extractNameList(selectedSecondaryOrigin?.society_skills)
    ]));

    const origTraits = Array.from(new Set([
      ...extractNameList(selectedOrigin?.traits || selectedOrigin?.trait),
      ...extractNameList(selectedSecondaryOrigin?.traits || selectedSecondaryOrigin?.trait)
    ]));

    const origFeatures = Array.from(new Set([
      ...extractNameList(selectedOrigin?.features || selectedOrigin?.bonus_features),
      ...extractNameList(selectedSecondaryOrigin?.features || selectedSecondaryOrigin?.bonus_features)
    ]));

    const origSP = parseInt(selectedOrigin?.skill_points ?? (socSkills.length > 0 ? 20 : 0), 10);
    const maxOrigTraits = parseInt(selectedOrigin?.bonus_traits || selectedOrigin?.bonus_features || 2, 10);
    const origMaxFeats = parseInt(selectedOrigin?.bonus_features || 0, 10);

    return (
      <div className={`bg-slate-950/90 rounded-xl overflow-hidden transition-all space-y-3 p-3 ${
        !val
          ? 'border border-cyan-500/60 shadow-[0_0_16px_rgba(34,211,238,0.22)] ring-1 ring-cyan-500/30'
          : 'border border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.08)]'
      }`}>
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between p-3 select-none transition-colors bg-slate-900/60 rounded-xl border border-slate-800 gap-2">
          <div className="flex items-center gap-2 min-w-0 pr-2">
            <span className="text-lg shrink-0">🌍</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 shrink-0">
              {label}
            </span>
            {val ? (
              <div className="flex items-center gap-1.5 truncate">
                <span className="text-sm font-bold font-mono uppercase text-emerald-400 truncate">
                  {val}
                </span>
                {secVal && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400/80 bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-800/40">
                    <span>(+ {secVal})</span>
                    {!isSheetLocked && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemovePillarChoice('secondary-origin');
                        }}
                        className="hover:text-red-400 p-0.5 rounded transition-colors cursor-pointer"
                        title="Remove Secondary Origin"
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
              originAllocationMetrics?.isComplete ? (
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
                • {selectedOrigin?.skill_points ? `${selectedOrigin.skill_points} SP Society Pool` : 'Homeworld'}
                {selectedOrigin?.environment_type ? ` (${selectedOrigin.environment_type})` : ''}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 ml-auto" onClick={e => e.stopPropagation()}>
            {/* Inline Quick Selector Dropdown */}
            {!isSheetLocked && !isManual && (
              <div className="relative">
                <select
                  value={selectedOrigin?.name || selectedOrigin?.id || val}
                  onChange={(e) => {
                    handleOriginChange(e.target.value);
                    if (e.target.value) setSubTab('origin', 'allocations');
                  }}
                  className="bg-slate-900 hover:bg-slate-800 border border-emerald-500/40 text-emerald-200 text-xs rounded px-2.5 py-1 font-mono outline-none cursor-pointer focus:border-emerald-400"
                  title="Quick select origin from list"
                >
                  <option value="">-- Quick Select Origin --</option>
                  {(() => {
                    const groups = {};
                    originsCatalog.forEach(o => {
                      const hab = o.habitat || o.origin_type || o.environment_type || 'Homeworlds';
                      if (!groups[hab]) groups[hab] = [];
                      groups[hab].push(o);
                    });
                    return Object.entries(groups).map(([grp, list]) => (
                      <optgroup key={grp} label={grp} className="bg-slate-950 text-slate-200">
                        {list.map(item => (
                          <option key={item.name || item.id} value={item.name || item.id}>
                            {item.name || item.id} {item.habitat ? `(${item.habitat})` : ''}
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
                onClick={() => handleRemovePillarChoice('origin')}
                className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-800/60 transition-colors cursor-pointer"
                title="Remove Origin"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {!isSheetLocked && (
              <button
                type="button"
                onClick={() => toggleManualMode(fieldId, val)}
                className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border transition-colors cursor-pointer ${
                  isManual ? 'bg-slate-800 border-emerald-500 text-emerald-300' : 'bg-transparent border-slate-800 text-slate-500 hover:text-slate-400'
                }`}
                title="Toggle custom text input"
              >
                {isManual ? 'Custom' : 'Text'}
              </button>
            )}

            {selectedOrigin && (
              <button
                type="button"
                onClick={() => handleInspectItem(selectedOrigin, browsePath, `Origin: ${selectedOrigin.name || selectedOrigin.title}`)}
                className="p-1 rounded text-slate-400 hover:text-emerald-300 transition-colors cursor-pointer"
                title="View entire origin database entry"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Manual Text Edit Field */}
        {!isSheetLocked && isManual && (
          <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-400 uppercase shrink-0">Custom Origin:</span>
            <input
              type="text"
              value={val}
              onChange={(e) => updateField(fieldId, e.target.value)}
              placeholder="Enter custom origin homeworld name..."
              className="flex-1 bg-slate-950 border border-slate-700 focus:border-emerald-400 rounded px-2.5 py-1 text-xs text-slate-100 outline-none font-mono"
            />
          </div>
        )}

        {/* Sub-Tab Navigation Bar */}
        {renderPillarSubTabBar({
          pillarKey: 'origin',
          themeColor: 'emerald',
          allocationsLabel: 'Homeworld & Society',
          allocationsIcon: '🌍',
          catalogCount: originsCatalog.length,
          isComplete: Boolean(originAllocationMetrics?.isComplete)
        })}

        {/* Body Content by Sub-Tab */}
        <div className="space-y-4">
          {/* Sub-Tab 1: Visual Origin Catalog Cards Picker */}
          {activeSubTab === 'catalog' && (
            renderPillarCatalogPicker({
              pillarKey: 'origin',
              title: 'Origin',
              catalog: originsCatalog,
              selectedValue: val,
              browsePath,
              colorTheme: 'emerald',
              categoryExtractor: (item) => item.environment_type || item.habitat || item.origin_type || 'Homeworlds',
              renderCardBadges: (item) => (
                <>
                  {(item.environment_type || item.habitat) && (
                    <span className="px-1.5 py-0.5 rounded bg-emerald-950 border border-emerald-600/40 text-emerald-300 font-bold">
                      {item.environment_type || item.habitat}
                    </span>
                  )}
                  {item.gravity_baseline && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                      {item.gravity_baseline}
                    </span>
                  )}
                  {item.skill_points && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-emerald-300">
                      {item.skill_points} SP
                    </span>
                  )}
                </>
              ),
              onSelect: (item) => {
                handleOriginChange(item.name || item.id);
                setSubTab('origin', 'allocations');
              }
            })
          )}

          {/* Sub-Tab 2: Point Allocations Suite Workbench */}
          {activeSubTab === 'allocations' && (
            selectedOrigin ? (
              <div className="space-y-4">
                {/* Secondary Origin Sub-Bar */}
                <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[10px] font-mono font-bold uppercase text-emerald-300 shrink-0">
                      Secondary Origin / Diaspora:
                    </span>
                    {secVal ? (
                      <span className="text-xs font-bold text-white truncate">
                        {secVal}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400 italic truncate">
                        None (Optional: expands society skill & trait choices without extra points)
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-auto">
                    {!isSheetLocked && onOpenSelectorModal && (
                      <button
                        type="button"
                        onClick={() => onOpenSelectorModal('char-secondary-origin', 'Secondary Origin', 'origins')}
                        className="px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase border bg-slate-900 hover:bg-slate-800 border-slate-700 text-emerald-300 hover:text-emerald-100 cursor-pointer"
                      >
                        {secVal ? 'Change Secondary' : '+ Add Secondary'}
                      </button>
                    )}
                    {!isSheetLocked && secVal && (
                      <button
                        type="button"
                        onClick={() => handleRemovePillarChoice('secondary-origin')}
                        className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-800/60 transition-colors cursor-pointer"
                        title="Remove Secondary Origin"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Society Skills Pool */}
                {socSkills.length > 0 && origSP > 0 && (
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-emerald-500/30">
                    <SkillPoolRankPulldown
                      title={`Society Skill Point Pool${secVal ? ' (Combined)' : ''}`}
                      categoryLabel="Society Skill"
                      maxSP={origSP}
                      allocatedSkills={characterData.originAllocations?.skills || {}}
                      recommendedSkills={socSkills}
                      allSkills={dbOptions.skills?.length > 0 ? dbOptions.skills : ALL_CANONICAL_SKILLS}
                      onUpdateRank={(sName, newRank, delta) => allocatePoolSkillRank && allocatePoolSkillRank('originAllocations', sName, newRank, delta, origSP)}
                      onRemoveSkill={(sName) => allocatePoolSkillRank && allocatePoolSkillRank('originAllocations', sName, 0, 0, origSP)}
                      colorTheme="emerald"
                    />
                  </div>
                )}

                {/* Homeworld Traits Pool */}
                <div className="bg-slate-900/60 p-3 rounded-xl border border-emerald-500/30">
                  <TraitMultiselectPulldown
                    title={`Origin Homeworld Traits Pool${secVal ? ' (Combined)' : ''}`}
                    categoryLabel="Origin Trait"
                    maxSelectable={maxOrigTraits}
                    selectedTraits={characterData.originAllocations?.traits || []}
                    recommendedTraits={origTraits}
                    allTraits={[
                      ...(selectedOrigin?.traits_detail || []),
                      ...(selectedSecondaryOrigin?.traits_detail || []),
                      ...allCanonicalAndDbTraits
                    ]}
                    onToggleTrait={(tName, tObj) => togglePoolTrait && togglePoolTrait('originAllocations', tName, tObj, maxOrigTraits)}
                    onRemoveTrait={(tName) => removePoolTrait && removePoolTrait('originAllocations', tName)}
                    colorTheme="emerald"
                    allowExtraWithCpCost={true}
                    extraCpCost={1}
                    subtitle="2 Free Traits • +1 CP each for additional"
                  />
                </div>

                {/* Bonus Features Pool */}
                {origFeatures.length > 0 && origMaxFeats > 0 && (
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-emerald-500/30">
                    <FeatureMultiselectPulldown
                      title="Origin Bonus Features"
                      categoryLabel="Origin Feature"
                      maxSelectable={origMaxFeats}
                      selectedFeatures={characterData.originAllocations?.features || []}
                      recommendedFeatures={origFeatures}
                      allFeatures={dbOptions.features?.length > 0 ? dbOptions.features : DEFAULT_FEATURES}
                      onToggleFeature={(fName, fObj) => togglePoolFeature && togglePoolFeature('originAllocations', fName, fObj, origMaxFeats)}
                      onRemoveFeature={(fName) => removePoolFeature && removePoolFeature('originAllocations', fName)}
                      colorTheme="emerald"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 border border-dashed border-emerald-500/30 rounded-xl bg-slate-900/30 text-center space-y-3">
                <span className="text-3xl block">🌍</span>
                <h4 className="text-sm font-mono font-bold uppercase text-emerald-300">No Origin Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Select your persona's homeworld or environment to configure society skills, cultural traits, and gravity adaptation.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('origin', 'catalog')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Browse Origins Catalog</span>
                </button>
              </div>
            )
          )}

          {/* Sub-Tab 3: Consolidated Reference Dossier */}
          {activeSubTab === 'dossier' && (
            selectedOrigin ? (() => {
              const recSpecies = Array.isArray(selectedOrigin.recommended_species) ? selectedOrigin.recommended_species : [];
              const recFactions = Array.isArray(selectedOrigin.recommended_factions) ? selectedOrigin.recommended_factions : [];
              const recOccs = Array.isArray(selectedOrigin.recommended_occupations) ? selectedOrigin.recommended_occupations : [];
              const keywordsList = selectedOrigin.keywords ? String(selectedOrigin.keywords).split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : [];
              const negKeywordsList = selectedOrigin.negative_keywords ? String(selectedOrigin.negative_keywords).split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : [];

              return renderConsolidatedDossier('origin', 'Origin', (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-900/60 p-3 rounded-lg border border-slate-800/80">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Society Skill Points</span>
                      <strong className="text-emerald-300">{selectedOrigin.skill_points || 20} SP</strong>
                    </div>
                    {selectedOrigin.habitat && (
                      <div>
                        <span className="text-slate-500 block text-[10px]">Habitat</span>
                        <strong className="text-emerald-300">{selectedOrigin.habitat}</strong>
                      </div>
                    )}
                    {selectedOrigin.environment_type && (
                      <div>
                        <span className="text-slate-500 block text-[10px]">Environment</span>
                        <strong className="text-slate-200">{selectedOrigin.environment_type}</strong>
                      </div>
                    )}
                    {selectedOrigin.gravity_baseline && (
                      <div>
                        <span className="text-slate-500 block text-[10px]">Gravity Baseline</span>
                        <strong className="text-slate-200">{selectedOrigin.gravity_baseline}</strong>
                      </div>
                    )}
                  </div>

                  {selectedOrigin.description && (
                    <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/60 font-sans">
                      {selectedOrigin.description}
                    </p>
                  )}

                  {/* Origin Recommended Cultural Pathways & Guidance Directives */}
                  {(recSpecies.length > 0 || recFactions.length > 0 || recOccs.length > 0 || keywordsList.length > 0 || negKeywordsList.length > 0) && (
                    <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/30 space-y-2.5">
                      <div className="flex items-center justify-between gap-1.5 text-xs font-mono font-bold uppercase text-emerald-400 tracking-wider">
                        <span className="flex items-center gap-1.5">
                          <span>★</span> Recommended Cultural Pathways & Guidance Directives
                        </span>
                        <span className="text-[10px] text-emerald-400/70 font-normal hidden sm:inline">
                          Operator & AI Reference
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
                        {recSpecies.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-emerald-900/40 space-y-1.5">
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
                          <div className="bg-slate-950/80 p-2.5 rounded border border-emerald-900/40 space-y-1.5">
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
                        {recOccs.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-emerald-900/40 space-y-1.5">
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

                      {/* Keywords / Directives */}
                      {keywordsList.length > 0 && (
                        <div className="bg-slate-950/70 p-2.5 rounded border border-emerald-900/40 space-y-1.5">
                          <span className="text-emerald-400 font-bold uppercase block text-[10px] flex items-center gap-1">
                            <span>✦</span> Guidance Directives (Atmosphere & Aesthetic Prompt Cues):
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {keywordsList.map((tag, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950/60 border border-emerald-800/40 text-emerald-300"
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
              ), selectedOrigin, browsePath, true);
            })() : (
              <div className="p-8 border border-dashed border-slate-800 rounded-xl bg-slate-900/30 text-center space-y-3">
                <BookOpen className="w-8 h-8 text-slate-500 mx-auto" />
                <h4 className="text-sm font-mono font-bold uppercase text-slate-300">No Origin Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Select an origin to view environmental parameters, cultural lore, and society skill details.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('origin', 'catalog')}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 rounded-lg text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Open Origin Catalog</span>
                </button>
              </div>
            )
          )}
        </div>
      </div>
    );
  };

export default IdentityOriginSection;
