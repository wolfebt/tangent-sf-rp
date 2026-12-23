import React from 'react';
import FolioTooltip from '../../shared/FolioTooltip';
import SkillChoiceSelector from '../../shared/SkillChoiceSelector';
import { formatSpeciesTrait } from '../../../../utils/speciesDisplayUtils';
import { Eye, X, BookOpen, Sparkles } from 'lucide-react';
import { extractNameList, getSkillTrainingStatus, getFeatureAcquiredStatus } from '../../utils/identityStatusHelpers';

export const IdentityArchetypeSection = ({ applyArchetypeChassis, archetypesCatalog, characterData, getActiveSubTab, handleArchetypeChange, handleInspectItem, handleRemovePillarChoice, isSheetLocked, renderConsolidatedDossier, renderPillarCatalogPicker, renderPillarSubTabBar, selectedArchetype, setSubTab }) => {
    const fieldId = 'char-archetype';
    const label = 'Archetype';
    const browsePath = 'archetypes';
    const val = characterData[fieldId] || '';
    const activeSubTab = getActiveSubTab('archetype');
    const essentialSkills = extractNameList(selectedArchetype?.essential_skills);
    const signatureTraits = extractNameList(selectedArchetype?.signature_traits || selectedArchetype?.traits || selectedArchetype?.signature_features);
    const recOccs = extractNameList(selectedArchetype?.recommended_occupations);
    const recOrigins = extractNameList(selectedArchetype?.recommended_origins);
    const recFactions = extractNameList(selectedArchetype?.recommended_factions);

    return (
      <div className="bg-slate-950/90 border border-amber-500/40 rounded-xl overflow-hidden transition-all shadow-none space-y-3 p-3">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between p-3 select-none transition-colors bg-slate-900/60 rounded-xl border border-slate-800 gap-2">
          <div className="flex items-center gap-2 min-w-0 pr-2">
            <span className="text-lg shrink-0">🛡️</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-950/80 border border-amber-500/50 text-amber-300 shrink-0">
              {label}
            </span>
            {val ? (
              <span className="text-sm font-bold font-mono uppercase text-amber-400 truncate">
                {val}
              </span>
            ) : (
              <span className="text-xs font-mono text-slate-400 italic truncate">
                None Selected <span className="text-slate-600 hidden sm:inline">(Optional)</span>
              </span>
            )}
            {selectedArchetype?.sphere && val && (
              <span className="text-xs font-mono text-slate-400 truncate hidden md:inline">
                • 80 CP Blueprint ({selectedArchetype.sphere})
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 ml-auto" onClick={e => e.stopPropagation()}>
            {/* Inline Quick Selector Dropdown */}
            {!isSheetLocked && (
              <div className="relative">
                <select
                  value={val}
                  onChange={(e) => {
                    handleArchetypeChange(e.target.value);
                    if (e.target.value) setSubTab('archetype', 'allocations');
                  }}
                  className="bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-200 text-xs rounded px-2.5 py-1 font-mono outline-none cursor-pointer focus:border-amber-400"
                  title="Quick select archetype from list"
                >
                  <option value="">-- Quick Select Archetype --</option>
                  {(() => {
                    const groups = {};
                    archetypesCatalog.forEach(a => {
                      const sphere = a.sphere || a.category || 'General';
                      if (!groups[sphere]) groups[sphere] = [];
                      groups[sphere].push(a);
                    });
                    return Object.entries(groups).map(([sphere, list]) => (
                      <optgroup key={sphere} label={sphere} className="bg-slate-950 text-slate-200">
                        {list.map(item => (
                          <option key={item.name || item.id} value={item.name || item.id}>
                            {item.name || item.id}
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
                onClick={() => handleRemovePillarChoice('archetype')}
                className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-800/60 transition-colors cursor-pointer"
                title="Remove Archetype"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {selectedArchetype && (
              <button
                type="button"
                onClick={() => handleInspectItem(selectedArchetype, browsePath, `Archetype: ${selectedArchetype.name || selectedArchetype.title}`)}
                className="p-1 rounded text-slate-400 hover:text-amber-300 transition-colors cursor-pointer"
                title="View entire archetype database entry"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Sub-Tab Navigation Bar */}
        {renderPillarSubTabBar({
          pillarKey: 'archetype',
          themeColor: 'amber',
          allocationsLabel: 'Blueprint & Pre-build',
          allocationsIcon: '🛡️',
          catalogCount: archetypesCatalog.length,
          isComplete: Boolean(val)
        })}

        {/* Body Content by Sub-Tab */}
        <div className="space-y-4">
          {/* Sub-Tab 1: Catalog Browser */}
          {activeSubTab === 'catalog' && (
            renderPillarCatalogPicker({
              pillarKey: 'archetype',
              title: 'Archetype',
              catalog: archetypesCatalog,
              selectedValue: val,
              browsePath,
              colorTheme: 'amber',
              categoryExtractor: (item) => item.sphere || item.category || 'General',
              renderCardBadges: (item) => (
                <>
                  {item.sphere && (
                    <span className="px-1.5 py-0.5 rounded bg-amber-950 border border-amber-600/40 text-amber-300 font-bold">
                      {item.sphere}
                    </span>
                  )}
                  {item.primary_attribute && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                      {item.primary_attribute} (+3) / {item.secondary_attribute} (+2)
                    </span>
                  )}
                </>
              ),
              onSelect: (item) => {
                handleArchetypeChange(item.name || item.id);
                setSubTab('archetype', 'allocations');
              }
            })
          )}

          {/* Sub-Tab 2: Allocations / Blueprint Workbench */}
          {activeSubTab === 'allocations' && (
            selectedArchetype ? (
              <div className="space-y-3">
                {/* Top Blueprint Banner & 80 CP Pre-build Button */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-gradient-to-r from-amber-950/30 to-slate-900/60 border border-amber-500/30 rounded-lg">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono uppercase text-amber-400/90 font-bold block">
                      Core Concept Blueprint
                    </span>
                    <p className="text-xs font-mono text-slate-300">
                      {selectedArchetype.core_concept || selectedArchetype.summary || selectedArchetype.tactical_role || 'Chassis Blueprint'}
                    </p>
                  </div>

                  {!isSheetLocked && applyArchetypeChassis && (
                    <button
                      type="button"
                      onClick={() => applyArchetypeChassis(selectedArchetype)}
                      className="px-3 py-1.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-all shadow cursor-pointer active:scale-95 flex items-center gap-1.5 shrink-0"
                      title="Apply 80 CP Archetype Pre-build: +3 Primary Attr, +2 Secondary Attr, Essential Skills & Signature Traits (1 CP)"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Apply 80 CP Pre-build</span>
                    </button>
                  )}
                </div>

                {/* Attributes Specification */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-slate-300 bg-slate-900/60 p-3 rounded-lg border border-slate-800/80">
                  <div className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-slate-400">Primary Attribute:</span>
                    <strong className="text-amber-300 text-sm">{selectedArchetype.primary_attribute || 'Strength'} (+3)</strong>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-slate-400">Secondary Attribute:</span>
                    <strong className="text-amber-300 text-sm">{selectedArchetype.secondary_attribute || 'Agility'} (+2)</strong>
                  </div>
                </div>

                {/* Essential Skills */}
                {essentialSkills.length > 0 && (
                  <div className="p-3 bg-slate-900/60 rounded-xl border border-amber-500/30 space-y-2">
                    <span className="text-[10px] font-mono font-bold uppercase text-amber-400 block">
                      Essential Skills (Rank 6 Blueprint Options & Selections):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {essentialSkills.map(skName => {
                        const status = getSkillTrainingStatus(skName, characterData);
                        return (
                          <span
                            key={skName}
                            className={`px-2.5 py-1 rounded text-xs font-mono border ${
                              status.isTrained
                                ? 'bg-amber-950/80 border-amber-500/70 text-amber-200 font-bold'
                                : 'bg-slate-900/80 border-slate-800 text-slate-400'
                            }`}
                          >
                            {skName} {status.isTrained ? `[Rank ${status.rank}] ✓` : ''}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Signature Traits (1 CP) */}
                {signatureTraits.length > 0 && (
                  <div className="p-3 bg-slate-900/60 rounded-xl border border-amber-500/30 space-y-2">
                    <span className="text-[10px] font-mono font-bold uppercase text-amber-400 block">
                      Signature Traits (1 CP Each • Options & Selections):
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {signatureTraits.map(tName => {
                        const acquired = getFeatureAcquiredStatus(tName, characterData);
                        const info = formatSpeciesTrait(tName, selectedArchetype);
                        return (
                          <FolioTooltip
                            key={tName}
                            title={info.tooltip.title || tName}
                            badge="Signature Trait (1 CP)"
                            badgeColor="amber"
                            description={info.description || info.tooltip.description}
                            formula={info.mechanic ? `[${info.mechanic}]` : info.tooltip.formula}
                            rules={info.tooltip.rules}
                            showInfoIcon={false}
                          >
                            <div
                              className={`p-2.5 rounded-lg text-xs border flex flex-col gap-0.5 cursor-help transition-all ${
                                acquired
                                  ? 'bg-amber-950/60 border-amber-500/70 text-amber-100'
                                  : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 font-mono font-bold">
                                <span className={acquired ? 'text-amber-200' : 'text-slate-200'}>
                                  {info.name || tName}
                                </span>
                                <span className="text-[10px] text-amber-400 shrink-0">
                                  [1 CP] {acquired ? '✓' : ''}
                                </span>
                              </div>
                              {info.description && (
                                <p className="text-[11px] text-slate-300 font-sans leading-snug">
                                  {info.description}
                                </p>
                              )}
                              {info.mechanic && (
                                <p className="text-[10px] font-mono text-amber-300/90 leading-snug">
                                  [{info.mechanic}]
                                </p>
                              )}
                              {acquired && (
                                <SkillChoiceSelector
                                  item={info.canonical || { name: info.name || info.label, mechanic: info.mechanic }}
                                  itemType="trait"
                                  compact
                                />
                              )}
                            </div>
                          </FolioTooltip>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 border border-dashed border-amber-500/30 rounded-xl bg-slate-900/30 text-center space-y-3">
                <span className="text-3xl block">🛡️</span>
                <h4 className="text-sm font-mono font-bold uppercase text-amber-300">No Archetype Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Archetypes provide an optional 80 CP core chassis blueprint, primary and secondary attribute allocations, essential skills, and 1 CP signature traits.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('archetype', 'catalog')}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Browse Archetypes Catalog</span>
                </button>
              </div>
            )
          )}

          {/* Sub-Tab 3: Dossier & Specifications */}
          {activeSubTab === 'dossier' && (
            selectedArchetype ? (
              renderConsolidatedDossier('archetype', 'Archetype', (
                <div className="space-y-3">
                  {/* Archetype Recommended Pathways Dossier */}
                  {(recOccs.length > 0 || recOrigins.length > 0 || recFactions.length > 0) && (
                    <div className="p-3 rounded-lg bg-amber-950/20 border border-amber-500/30 space-y-2.5">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-amber-400 tracking-wider">
                        <span>★</span> Recommended Pathways & Synergies
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
                        {recOccs.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-amber-900/40 space-y-1.5">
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
                        {recOrigins.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-amber-900/40 space-y-1.5">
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
                        {recFactions.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-amber-900/40 space-y-1.5">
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
                      </div>
                    </div>
                  )}

                  {selectedArchetype.description && (
                    <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/60 font-sans">
                      {selectedArchetype.description}
                    </p>
                  )}
                </div>
              ), selectedArchetype, browsePath, true)
            ) : (
              <div className="p-8 border border-dashed border-slate-800 rounded-xl bg-slate-900/30 text-center space-y-3">
                <BookOpen className="w-8 h-8 text-slate-500 mx-auto" />
                <h4 className="text-sm font-mono font-bold uppercase text-slate-300">No Archetype Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Select an archetype to view recommended synergies, essential skills options, and tactical lore.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('archetype', 'catalog')}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 rounded-lg text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Open Archetype Catalog</span>
                </button>
              </div>
            )
          )}
        </div>
      </div>
    );
  };

export default IdentityArchetypeSection;
