import React from 'react';
import { SPECIES_LINEAGES, resolveSpeciesLineageName } from '../../../../data/speciesData';
import { DEFAULT_FEATURES } from '../../../../data/featuresData';
import { ALL_CANONICAL_SKILLS } from '../../../../data/skillsData';
import { AttributePoolPulldown, FeatureMultiselectPulldown, TraitMultiselectPulldown, SkillPoolRankPulldown } from '../../shared/IdentityPoolPulldown';
import FolioTooltip from '../../shared/FolioTooltip';
import SkillChoiceSelector from '../../shared/SkillChoiceSelector';
import { formatSpeciesType, formatSpeciesSize, formatSpeciesMovement, formatSpeciesTrait, getInherentSpeciesTraits } from '../../../../utils/speciesDisplayUtils';
import { Eye, X, BookOpen, Check, Sparkles } from 'lucide-react';
import { extractNameList } from '../../utils/identityStatusHelpers';

export const IdentitySpeciesSection = ({ allCanonicalAndDbTraits, allocatePoolAttribute, allocatePoolSkillRank, calculateFullSpeciesCost, characterData, dbData, dbOptions, economyBreakdown, getActiveSubTab, handleInspectItem, handleRemovePillarChoice, handleSpeciesChange, isSheetLocked, manualMode, removePoolFeature, removePoolTrait, renderConsolidatedDossier, renderPillarCatalogPicker, renderPillarSubTabBar, selectedSpecies, setSubTab, speciesAllocationMetrics, speciesCatalog, toggleManualMode, togglePoolFeature, togglePoolTrait }) => {
    const fieldId = 'char-species';
    const label = 'Species';
    const browsePath = 'species';
    const val = characterData[fieldId] || '';
    const isManual = Boolean(manualMode[fieldId]);
    const activeSubTab = getActiveSubTab('species');
    const inherentTraitsList = getInherentSpeciesTraits(selectedSpecies);
    const inherentFeatures = extractNameList(selectedSpecies?.inherent_features);
    const bonusFeatureChoices = extractNameList(selectedSpecies?.bonus_feature_choices || selectedSpecies?.recommended_features);
    const bonusTraitChoices = extractNameList(selectedSpecies?.bonus_trait_choices || selectedSpecies?.recommended_traits);
    const bonusSkillChoices = extractNameList(selectedSpecies?.bonus_skill_choices);
    const maxTraits = parseInt(selectedSpecies?.bonus_traits || (Array.isArray(selectedSpecies?.bonus_trait_choices) && selectedSpecies?.bonus_trait_choices.length > 0 ? 1 : 0), 10);
    const maxFeats = parseInt(selectedSpecies?.bonus_features || (Array.isArray(selectedSpecies?.bonus_feature_choices) && selectedSpecies?.bonus_feature_choices.length > 0 ? 1 : 0), 10);
    const attrMods = Array.isArray(selectedSpecies?.inherent_attribute_modifiers) ? selectedSpecies.inherent_attribute_modifiers : [];
    const skillBonuses = Array.isArray(selectedSpecies?.specific_skill_bonuses) ? selectedSpecies.specific_skill_bonuses : [];
    const speciesCost = economyBreakdown?.speciesCostBreakdown || (selectedSpecies ? calculateFullSpeciesCost?.(selectedSpecies, dbOptions) : null);
    const speciesSkillSP = parseInt(selectedSpecies?.bonus_skills || selectedSpecies?.bonus_skill_points || 0, 10);
    const recFactions = extractNameList(selectedSpecies?.recommended_factions);
    const recOrigins = extractNameList(selectedSpecies?.recommended_origins);
    const recOccs = extractNameList(selectedSpecies?.recommended_occupations);
    const keywordsList = selectedSpecies?.keywords ? String(selectedSpecies.keywords).split(/[,;\n]+/).map(k => k.trim()).filter(Boolean) : [];
    const negKeywordsList = selectedSpecies?.negative_keywords ? String(selectedSpecies.negative_keywords).split(/[,;\n]+/).map(k => k.trim()).filter(Boolean) : [];

    return (
      <div className={`bg-slate-950/90 rounded-xl overflow-hidden transition-all space-y-3 p-3 ${
        !val
          ? 'border border-cyan-500/60 shadow-[0_0_16px_rgba(34,211,238,0.22)] ring-1 ring-cyan-500/30'
          : 'border border-cyan-500/40 shadow-[0_0_10px_rgba(34,211,238,0.08)]'
      }`}>
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between p-3 select-none transition-colors bg-slate-900/60 rounded-xl border border-slate-800 gap-2">
          <div className="flex items-center gap-2 min-w-0 pr-2">
            <span className="text-lg shrink-0">🧬</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 shrink-0">
              {label}
            </span>
            {val ? (
              <span className="text-sm font-bold font-mono uppercase text-cyan-400 truncate">
                {val}
              </span>
            ) : (
              <span className="text-xs font-mono text-slate-400/80 italic truncate">
                None Selected <span className="text-cyan-400 font-semibold hidden sm:inline">(Required)</span>
              </span>
            )}
            {speciesCost && speciesCost.totalCost > 0 && (
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-purple-950/80 border border-purple-500/50 text-purple-300 shrink-0">
                {speciesCost.totalCost} CP
              </span>
            )}
            {val && (
              speciesAllocationMetrics?.isComplete ? (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-950 border border-emerald-500/60 text-emerald-300 flex items-center gap-1 shrink-0">
                  <Check className="w-3 h-3" /> Ready
                </span>
              ) : (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-amber-950 border border-amber-500/60 text-amber-300 shrink-0">
                  Pending
                </span>
              )
            )}
            {selectedSpecies?.parent_species && val && (
              <span className="text-xs font-mono text-slate-400 truncate hidden md:inline">
                • Lineage: {resolveSpeciesLineageName(selectedSpecies, dbData?.species_lineage || SPECIES_LINEAGES) || selectedSpecies.parent_species}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 ml-auto" onClick={e => e.stopPropagation()}>
            {/* Inline Quick Selector Dropdown */}
            {!isSheetLocked && !isManual && (
              <div className="relative">
                <select
                  value={selectedSpecies?.name || selectedSpecies?.id || val}
                  onChange={(e) => {
                    handleSpeciesChange(e.target.value);
                    if (e.target.value) setSubTab('species', 'allocations');
                  }}
                  className="bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-cyan-200 text-xs rounded px-2.5 py-1 font-mono outline-none cursor-pointer focus:border-cyan-400"
                  title="Quick select species from list"
                >
                  <option value="">-- Quick Select Species --</option>
                  {(() => {
                    const groups = {};
                    speciesCatalog.forEach(s => {
                      const lin = resolveSpeciesLineageName(s, dbData?.species_lineage || SPECIES_LINEAGES) || s.parent_species || s.lineage || 'Independent Xenotypes';
                      if (!groups[lin]) groups[lin] = [];
                      groups[lin].push(s);
                    });
                    return Object.entries(groups).map(([lin, list]) => (
                      <optgroup key={lin} label={lin} className="bg-slate-950 text-slate-200">
                        {list.map(item => (
                          <option key={item.name || item.id} value={item.name || item.id}>
                            {item.name || item.id} {item.type ? `(${formatSpeciesType(item.type).label})` : ''}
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
                onClick={() => handleRemovePillarChoice('species')}
                className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-800/60 transition-colors cursor-pointer"
                title="Remove Species"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {!isSheetLocked && (
              <button
                type="button"
                onClick={() => toggleManualMode(fieldId, val)}
                className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border transition-colors cursor-pointer ${
                  isManual ? 'bg-slate-800 border-cyan-500 text-cyan-300' : 'bg-transparent border-slate-800 text-slate-500 hover:text-slate-400'
                }`}
                title="Toggle custom text input"
              >
                {isManual ? 'Custom' : 'Text'}
              </button>
            )}

            {selectedSpecies && (
              <button
                type="button"
                onClick={() => handleInspectItem(selectedSpecies, browsePath, `Species: ${selectedSpecies.name || selectedSpecies.title}`)}
                className="p-1 rounded text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                title="View entire species database entry"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Manual Text Edit Field */}
        {!isSheetLocked && isManual && (
          <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-400 uppercase shrink-0">Custom Species:</span>
            <input
              type="text"
              value={val}
              onChange={(e) => handleSpeciesChange(e.target.value)}
              placeholder="Enter custom species name..."
              className="flex-1 bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded px-2.5 py-1 text-xs text-slate-100 outline-none font-mono"
            />
          </div>
        )}

        {/* Sub-Tab Navigation Bar */}
        {renderPillarSubTabBar({
          pillarKey: 'species',
          themeColor: 'cyan',
          allocationsLabel: 'Point Allocations',
          allocationsIcon: '⚡',
          catalogCount: speciesCatalog.length,
          isComplete: Boolean(speciesAllocationMetrics?.isComplete)
        })}

        {/* Body Content by Sub-Tab */}
        <div className="space-y-4">
          {/* Sub-Tab 1: Visual Species Catalog Cards Picker */}
          {activeSubTab === 'catalog' && (
            renderPillarCatalogPicker({
              pillarKey: 'species',
              title: 'Species',
              catalog: speciesCatalog,
              selectedValue: val,
              browsePath,
              colorTheme: 'cyan',
              categoryExtractor: (item) => resolveSpeciesLineageName(item, dbData?.species_lineage || SPECIES_LINEAGES) || item.parent_species || item.lineage || 'Independent Xenotypes',
              renderCardBadges: (item) => (
                <>
                  {item.parent_species && (
                    <span className="px-1.5 py-0.5 rounded bg-cyan-950 border border-cyan-600/40 text-cyan-300 font-bold">
                      {resolveSpeciesLineageName(item, dbData?.species_lineage || SPECIES_LINEAGES) || item.parent_species}
                    </span>
                  )}
                  {item.type && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                      {formatSpeciesType(item.type).label}
                    </span>
                  )}
                  {item.size && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-400">
                      Size {formatSpeciesSize(item.size).label}
                    </span>
                  )}
                </>
              ),
              onSelect: (item) => {
                handleSpeciesChange(item.name || item.id);
                setSubTab('species', 'allocations');
              }
            })
          )}

          {/* Sub-Tab 2: Point Allocations Suite Workbench */}
          {activeSubTab === 'allocations' && (
            selectedSpecies ? (
              <div className="space-y-4">
                {/* Real-time Allocation Overview Bar */}
                {speciesAllocationMetrics?.hasAllocations && (
                  <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-900/90 border border-cyan-500/30 font-mono text-xs">
                    <div className="flex items-center gap-1.5 text-cyan-300 font-bold uppercase">
                      <span>🧬</span>
                      <span>Species Allocations:</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      {speciesAllocationMetrics.bonusAttrPoints > 0 && (
                        <span className={`px-2 py-0.5 rounded border ${
                          speciesAllocationMetrics.allocatedAttrsCount >= speciesAllocationMetrics.bonusAttrPoints
                            ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                            : 'bg-amber-950/80 border-amber-500 text-amber-300'
                        }`}>
                          Attributes: {speciesAllocationMetrics.allocatedAttrsCount}/{speciesAllocationMetrics.bonusAttrPoints}
                        </span>
                      )}
                      {speciesAllocationMetrics.maxTraits > 0 && (
                        <span className={`px-2 py-0.5 rounded border ${
                          speciesAllocationMetrics.allocatedTraitsCount >= speciesAllocationMetrics.maxTraits
                            ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                            : 'bg-amber-950/80 border-amber-500 text-amber-300'
                        }`}>
                          Traits: {speciesAllocationMetrics.allocatedTraitsCount}/{speciesAllocationMetrics.maxTraits}
                        </span>
                      )}
                      {speciesAllocationMetrics.maxFeats > 0 && (
                        <span className={`px-2 py-0.5 rounded border ${
                          speciesAllocationMetrics.allocatedFeaturesCount >= speciesAllocationMetrics.maxFeats
                            ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                            : 'bg-amber-950/80 border-amber-500 text-amber-300'
                        }`}>
                          Features: {speciesAllocationMetrics.allocatedFeaturesCount}/{speciesAllocationMetrics.maxFeats}
                        </span>
                      )}
                      {speciesAllocationMetrics.speciesSkillSP > 0 && (
                        <span className={`px-2 py-0.5 rounded border ${
                          speciesAllocationMetrics.allocatedSPCount >= speciesAllocationMetrics.speciesSkillSP
                            ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                            : 'bg-amber-950/80 border-amber-500 text-amber-300'
                        }`}>
                          Skills: {speciesAllocationMetrics.allocatedSPCount}/{speciesAllocationMetrics.speciesSkillSP} SP
                        </span>
                      )}
                      {speciesAllocationMetrics.isComplete && (
                        <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500 text-emerald-200 font-bold flex items-center gap-1">
                          <Check className="w-3 h-3 text-emerald-400" /> Complete
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Interactive Species Allocation Suite Workbench */}
                {speciesAllocationMetrics?.hasAllocations ? (
                  <div className="space-y-4">
                    {/* Interactive Species Skill Choices Rank Pulldown */}
                    {speciesSkillSP > 0 && (
                      <div className="bg-slate-900/60 p-3 rounded-xl border border-cyan-500/30">
                        <SkillPoolRankPulldown
                          title="Species Skill Point Pool"
                          categoryLabel="Species Skill"
                          maxSP={speciesSkillSP}
                          allocatedSkills={characterData.speciesAllocations?.skills || {}}
                          recommendedSkills={bonusSkillChoices}
                          allSkills={dbOptions.skills?.length > 0 ? dbOptions.skills : ALL_CANONICAL_SKILLS}
                          onUpdateRank={(sName, newRank, delta) => allocatePoolSkillRank && allocatePoolSkillRank('speciesAllocations', sName, newRank, delta, speciesSkillSP)}
                          onRemoveSkill={(sName) => allocatePoolSkillRank && allocatePoolSkillRank('speciesAllocations', sName, 0, 0, speciesSkillSP)}
                          colorTheme="cyan"
                        />
                      </div>
                    )}

                    {/* Interactive Species Bonus Attribute Pool */}
                    {(selectedSpecies.bonus_attribute_points > 0 || selectedSpecies.bonus_attribute_choices > 0 || (Array.isArray(selectedSpecies.bonus_attribute_options) && selectedSpecies.bonus_attribute_options.length > 0)) && (
                      <div className="bg-slate-900/60 p-3 rounded-xl border border-cyan-500/30">
                        <AttributePoolPulldown
                          title="Species Bonus Attribute Pool"
                          maxPoints={parseInt(selectedSpecies.bonus_attribute_points || selectedSpecies.bonus_attribute_choices || 1, 10)}
                          allocatedAttrs={characterData.speciesAllocations?.attributes || {}}
                          onAllocate={(attrId, delta) => allocatePoolAttribute && allocatePoolAttribute('speciesAllocations', attrId, delta, parseInt(selectedSpecies.bonus_attribute_points || selectedSpecies.bonus_attribute_choices || 1, 10))}
                          allowedOptions={selectedSpecies.bonus_attribute_options}
                          colorTheme="cyan"
                        />
                      </div>
                    )}

                    {/* Interactive Species Trait Choices Multiselect Pulldown */}
                    {maxTraits > 0 && (
                      <div className="bg-slate-900/60 p-3 rounded-xl border border-cyan-500/30">
                        <TraitMultiselectPulldown
                          title="Species Trait Choices Pool"
                          categoryLabel="Species Trait"
                          maxSelectable={maxTraits}
                          selectedTraits={characterData.speciesAllocations?.traits || []}
                          recommendedTraits={bonusTraitChoices}
                          allTraits={allCanonicalAndDbTraits}
                          onToggleTrait={(tName, tObj) => togglePoolTrait && togglePoolTrait('speciesAllocations', tName, tObj, maxTraits)}
                          onRemoveTrait={(tName) => removePoolTrait && removePoolTrait('speciesAllocations', tName)}
                          colorTheme="cyan"
                        />
                      </div>
                    )}

                    {/* Interactive Species Feature Choices Multiselect Pulldown */}
                    {maxFeats > 0 && (
                      <div className="bg-slate-900/60 p-3 rounded-xl border border-cyan-500/30">
                        <FeatureMultiselectPulldown
                          title="Species Feature Choices Pool"
                          categoryLabel="Species Feature"
                          maxSelectable={maxFeats}
                          selectedFeatures={characterData.speciesAllocations?.features || []}
                          recommendedFeatures={bonusFeatureChoices}
                          allFeatures={dbOptions.features?.length > 0 ? dbOptions.features : DEFAULT_FEATURES}
                          onToggleFeature={(fName, fObj) => togglePoolFeature && togglePoolFeature('speciesAllocations', fName, fObj, maxFeats)}
                          onRemoveFeature={(fName) => removePoolFeature && removePoolFeature('speciesAllocations', fName)}
                          colorTheme="cyan"
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-slate-900/60 border border-cyan-500/30 text-xs font-mono text-slate-300 space-y-2">
                    <div className="flex items-center gap-2 text-cyan-300 font-bold uppercase">
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>All traits and features for {val} are inherent</span>
                    </div>
                    <p className="text-slate-400 font-sans">
                      This species profile does not require supplemental point allocation. All racial traits, size, movement modes, and attribute adjustments apply automatically.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubTab('species', 'dossier')}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded text-xs font-mono inline-flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>View Species Folio & Specs</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 border border-dashed border-cyan-500/30 rounded-xl bg-slate-900/30 text-center space-y-3">
                <span className="text-3xl block">🧬</span>
                <h4 className="text-sm font-mono font-bold uppercase text-cyan-300">No Species Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  A biological or synthetic species xenotype is required to establish your physical chassis, attribute baselines, and inherent abilities.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('species', 'catalog')}
                  className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Browse Species Catalog</span>
                </button>
              </div>
            )
          )}

          {/* Sub-Tab 3: Consolidated Reference Dossier */}
          {activeSubTab === 'dossier' && (
            selectedSpecies ? (
              renderConsolidatedDossier('species', 'Species', (
                <div className="space-y-3">
                  {/* Cost Breakdown */}
                  {speciesCost && (
                    <div className="bg-slate-900/80 p-3 rounded-lg border border-purple-500/30 text-[11px] font-mono space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-purple-300 font-bold uppercase flex items-center gap-1">
                          <span>🧬</span> Component Breakdown:
                        </span>
                        <span className="text-purple-200 font-bold px-2 py-0.5 rounded bg-purple-950/90 border border-purple-500/60">
                          Total: {speciesCost.totalCost} CP
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 text-slate-300">
                        <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                          Type: <strong className="text-purple-300">{speciesCost.breakdown.typeBP} CP</strong>
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                          Size: <strong className="text-purple-300">{speciesCost.breakdown.sizeBP} CP</strong>
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                          Movement: <strong className="text-purple-300">{speciesCost.breakdown.movementBP} CP</strong>
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                          Attributes: <strong className="text-purple-300">{speciesCost.breakdown.attributeBP >= 0 ? `+${speciesCost.breakdown.attributeBP}` : speciesCost.breakdown.attributeBP} CP</strong>
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                          Skills: <strong className="text-purple-300">{speciesCost.breakdown.skillsBP} CP</strong>
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                          Traits: <strong className="text-purple-300">{speciesCost.breakdown.traitsBP} CP</strong>
                        </span>
                        {speciesCost.breakdown.featuresBP > 0 && (
                          <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                            Features: <strong className="text-purple-300">+{speciesCost.breakdown.featuresBP} CP</strong>
                          </span>
                        )}
                        {speciesCost.breakdown.disadvantagesRefund > 0 && (
                          <span className="px-2 py-0.5 rounded bg-red-950/40 border border-red-800/60 text-red-300">
                            Disadvantages: <strong>-{speciesCost.breakdown.disadvantagesRefund} CP</strong>
                          </span>
                        )}
                        {speciesCost.breakdown.stigmaRefund > 0 && (
                          <span className="px-2 py-0.5 rounded bg-red-950/40 border border-red-800/60 text-red-300">
                            Stigma: <strong>-{speciesCost.breakdown.stigmaRefund} CP</strong>
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Physiology Specs */}
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-900/60 p-3 rounded-lg border border-slate-800/80">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Lineage</span>
                      <strong className="text-cyan-300">{resolveSpeciesLineageName(selectedSpecies, dbData?.species_lineage || SPECIES_LINEAGES) || selectedSpecies.parent_species || 'Species'}</strong>
                    </div>
                    {selectedSpecies.type && (() => {
                      const info = formatSpeciesType(selectedSpecies.type);
                      return (
                        <div>
                          <span className="text-slate-500 block text-[10px]">Type</span>
                          <FolioTooltip
                            title={info.tooltip.title}
                            badge={info.tooltip.badge}
                            badgeColor="cyan"
                            description={info.tooltip.description}
                            rules={info.tooltip.rules}
                            cost={info.tooltip.cost}
                          >
                            <strong className="text-cyan-300 cursor-help hover:text-cyan-100 transition-colors">
                              {info.label}
                            </strong>
                          </FolioTooltip>
                        </div>
                      );
                    })()}
                    {selectedSpecies.size && (() => {
                      const info = formatSpeciesSize(selectedSpecies.size);
                      return (
                        <div>
                          <span className="text-slate-500 block text-[10px]">Size</span>
                          <FolioTooltip
                            title={info.tooltip.title}
                            badge={info.tooltip.badge}
                            badgeColor="purple"
                            description={info.tooltip.description}
                            rules={info.tooltip.rules}
                          >
                            <strong className="text-cyan-300 cursor-help hover:text-cyan-100 transition-colors">
                              {info.label}
                            </strong>
                          </FolioTooltip>
                        </div>
                      );
                    })()}
                    {selectedSpecies.movement && (() => {
                      const info = formatSpeciesMovement(selectedSpecies.movement);
                      return (
                        <div>
                          <span className="text-slate-500 block text-[10px]">Movement</span>
                          <FolioTooltip
                            title={info.tooltip.title}
                            badge={info.tooltip.badge}
                            badgeColor="amber"
                            description={info.tooltip.description}
                            rules={info.tooltip.rules}
                          >
                            <strong className="text-cyan-300 cursor-help hover:text-cyan-100 transition-colors">
                              {info.label}
                            </strong>
                          </FolioTooltip>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Inherent Attributes */}
                  {attrMods.length > 0 && (
                    <div className="text-xs font-mono space-y-1 bg-slate-900/40 p-3 rounded-lg border border-slate-800/60">
                      <span className="text-cyan-400 font-bold uppercase block text-[10px]">Inherent Attribute Adjustments:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {attrMods.map((m, idx) => (
                          <span key={idx} className="px-2.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/50 text-cyan-200 font-bold">
                            {m.attribute}: {Number(m.bonus) > 0 ? `+${m.bonus}` : m.bonus}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Guaranteed Inherent Traits */}
                  {inherentTraitsList.length > 0 && (
                    <div className="text-xs font-mono space-y-1.5 bg-slate-900/40 p-3 rounded-lg border border-slate-800/60">
                      <span className="text-cyan-400 font-bold uppercase block text-[10px]">Inherent Guaranteed Traits:</span>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {inherentTraitsList.map((traitItem, idx) => {
                          const info = formatSpeciesTrait(traitItem, selectedSpecies);
                          const badgeColor = info.category === 'Humanoid Special Ability'
                            ? 'purple'
                            : info.category === 'Special Ability'
                            ? 'amber'
                            : 'cyan';
                          return (
                            <FolioTooltip
                              key={idx}
                              title={info.tooltip.title}
                              badge={info.tooltip.badge}
                              badgeColor={badgeColor}
                              description={info.tooltip.description}
                              formula={info.tooltip.formula}
                              rules={info.tooltip.rules}
                              cost={info.tooltip.cost}
                            >
                              <div className="p-2.5 rounded-lg bg-cyan-950/50 border border-cyan-500/50 text-cyan-100 flex flex-col gap-0.5 cursor-help hover:border-cyan-300 hover:bg-cyan-900/40 transition-all select-none">
                                <div className="flex items-center gap-1.5 font-semibold">
                                  <span>🧬</span>
                                  <span>{info.label} ✓</span>
                                </div>
                                {info.description && (
                                  <p className="text-[11px] text-slate-300 font-sans leading-snug pl-5">
                                    {info.description}
                                  </p>
                                )}
                                {info.mechanic && (
                                  <p className="text-[10px] font-mono text-cyan-300/90 leading-snug pl-5">
                                    [{info.mechanic}]
                                  </p>
                                )}
                                <div className="pl-5">
                                  <SkillChoiceSelector
                                    item={info.canonical || { name: info.name || info.label, mechanic: info.mechanic }}
                                    itemType="trait"
                                    compact
                                  />
                                </div>
                              </div>
                            </FolioTooltip>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Skill Bonuses */}
                  {skillBonuses.length > 0 && (
                    <div className="text-xs font-mono space-y-1 bg-slate-900/40 p-3 rounded-lg border border-slate-800/60">
                      <span className="text-cyan-400 font-bold uppercase block text-[10px]">Specific Skill Bonuses:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {skillBonuses.map((sb, idx) => (
                          <span key={idx} className="px-2.5 py-0.5 rounded bg-slate-900 border border-cyan-900/60 text-cyan-300">
                            {sb.skill}: +{sb.bonus}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Species Recommended Cultural Pathways & Guidance Directives */}
                  {(recFactions.length > 0 || recOrigins.length > 0 || recOccs.length > 0 || keywordsList.length > 0 || negKeywordsList.length > 0) && (
                    <div className="p-3 rounded-lg bg-cyan-950/20 border border-cyan-500/30 space-y-2.5">
                      <div className="flex items-center justify-between gap-1.5 text-xs font-mono font-bold uppercase text-cyan-400 tracking-wider">
                        <span className="flex items-center gap-1.5">
                          <span>★</span> Recommended Cultural Pathways & Guidance Directives
                        </span>
                        <span className="text-[10px] text-cyan-400/70 font-normal hidden sm:inline">
                          Operator & AI Reference
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
                        {recFactions.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-purple-900/40 space-y-1.5">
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
                          <div className="bg-slate-950/80 p-2.5 rounded border border-emerald-900/40 space-y-1.5">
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
                          <div className="bg-slate-950/80 p-2.5 rounded border border-sky-900/40 space-y-1.5">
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

                      {/* Keywords & Railguards */}
                      {(keywordsList.length > 0 || negKeywordsList.length > 0) && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1.5 border-t border-slate-800/60 text-[10px] font-mono">
                          {keywordsList.length > 0 && (
                            <div className="space-y-1">
                              <span className="text-purple-400 font-bold uppercase block">Guidance Directives:</span>
                              <div className="flex flex-wrap gap-1">
                                {keywordsList.map(kw => (
                                  <span key={kw} className="px-1.5 py-0.5 rounded bg-purple-950/60 border border-purple-500/30 text-purple-200">
                                    #{kw}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          {negKeywordsList.length > 0 && (
                            <div className="space-y-1">
                              <span className="text-rose-400 font-bold uppercase block">Negative Railguards:</span>
                              <div className="flex flex-wrap gap-1">
                                {negKeywordsList.map(kw => (
                                  <span key={kw} className="px-1.5 py-0.5 rounded bg-rose-950/60 border border-rose-500/30 text-rose-200">
                                    🚫 #{kw}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {selectedSpecies.description && (
                    <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/60 font-sans">
                      {selectedSpecies.description}
                    </p>
                  )}
                </div>
              ), selectedSpecies, browsePath, true)
            ) : (
              <div className="p-8 border border-dashed border-slate-800 rounded-xl bg-slate-900/30 text-center space-y-3">
                <BookOpen className="w-8 h-8 text-slate-500 mx-auto" />
                <h4 className="text-sm font-mono font-bold uppercase text-slate-300">No Species Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Select a species to view its physiological folio, inherent traits, and component cost breakdown.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('species', 'catalog')}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 rounded-lg text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Open Species Catalog</span>
                </button>
              </div>
            )
          )}
        </div>
      </div>
    );
  };

export default IdentitySpeciesSection;
