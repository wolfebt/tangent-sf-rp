import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { SPECIES_SIZES } from '../../src/constants/species.js';
import { TOOL_TIERS, COMPLEXITY_TIERS, REGIONAL_ENGINEERING_PACKAGES } from '../../src/constants/equipment.js';
import {
  calculateCreditValue,
  calculateCrossForgeValuation,
  getOperationalComplexityGate,
  getComplexityTier
} from '../../src/engines/tangentEconEngine.js';
import {
  calculatePersonalShieldMP,
  calculateEquipmentDC
} from '../../src/engines/tangentItemEngines.js';
import {
  calculateAugmentationBP,
  calculateAutomataCommandBandwidth,
  calculateMetaTechScaleCR,
  calculateArchitectureModules
} from '../../src/engines/tangentComplexEngines.js';
import {
  calculateCompanionBP,
  calculateCompanionStats,
  getCompanionStageMaxSize
} from '../../src/engines/tangentEntityEngines.js';
import {
  TANGENT_AXIOMS_FULL,
  TANGENT_AXIOMS_COMPACT,
  TANGENT_LEXICON_MAP
} from '../../src/constants/tangentCanonicalAxioms.ts';
import { lintCanonContent } from '../../src/services/canonRulesLinterService.ts';
import { FORM_PACKAGES, FUNCTION_PACKAGES, COMPANION_SUB_FEATURES } from '../../src/data/companionModularMatrix.js';
import { DEFAULT_FEATURES } from '../../src/data/featuresData.js';
import { BASTION_MECHANICS_DATASET } from '../../src/data/mechanicsData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../..');

describe('LAW-59 / RIP-101 & LAW-60 / RIP-102 Canonical Engine & Dataset Parity', () => {
  it('1. 14-tier Species Size scaling uses +2 CP/step from Medium and Diminutive -12 Stability', () => {
    const names = Object.keys(SPECIES_SIZES);
    assert.equal(names.length, 14);
    assert.ok(!names.includes('Super Colossal'));
    assert.equal(SPECIES_SIZES.Diminutive.stabilityMod, -12);
    assert.equal(SPECIES_SIZES.Diminutive.cp, 6);
    assert.equal(SPECIES_SIZES.Tiny.cp, 4);
    assert.equal(SPECIES_SIZES.Small.cp, 2);
    assert.equal(SPECIES_SIZES.Medium.cp, 0);
    assert.equal(SPECIES_SIZES.Large.cp, 2);
    assert.equal(SPECIES_SIZES.Huge.cp, 4);
    assert.equal(SPECIES_SIZES['Super Gargantuan'].cp, 14);
    assert.equal(SPECIES_SIZES['Mega Colossal'].cp, 16);
  });

  it('2. LAW-59 Companion Capacity = 40 CP x Stage + Bonds, Staged Size Gate & Non-Stacking Tier Sync DR', () => {
    assert.equal(getCompanionStageMaxSize(1), 'Large');
    assert.equal(getCompanionStageMaxSize(2), 'Large');
    assert.equal(getCompanionStageMaxSize(3), 'Huge');
    assert.equal(getCompanionStageMaxSize(4), 'Gargantuan');
    assert.equal(getCompanionStageMaxSize(5), 'Colossal');

    const stage1 = calculateCompanionBP({
      companionStage: 1,
      baseCreatureCp: 16,
      unionSurplusCp: 24,
      size: 'Medium',
      bonds: ['familiar', 'mind_link']
    });
    assert.equal(stage1.baseBudget, 40);
    assert.equal(stage1.bondBonusCP, 30);
    assert.equal(stage1.maxBudget, 70);
    assert.equal(stage1.totalCPUsed, 40);
    assert.equal(stage1.unionSurplusCp, 30);
    assert.equal(stage1.isSizeGateValid, true);

    const gatedFail = calculateCompanionBP({
      companionStage: 1,
      baseCreatureCp: 20,
      size: 'Huge'
    });
    assert.equal(gatedFail.stagedMaxSize, 'Large');
    assert.equal(gatedFail.isSizeGateValid, false);

    const stats = calculateCompanionStats({ ownerTier: 1, type: 'Biological', form: 'canine', companionRank: 1 });
    assert.equal(typeof stats.dr, 'number');
    assert.equal(typeof stats.vitality, 'number');
    assert.ok(stats.vitality >= 30);
  });

  it('3. LAW-56 CR 55 Ascendant (41,943,040) & LAW-60 Cross-Forge Valuation + Operational Complexity Gates', () => {
    assert.equal(calculateCreditValue(55), 41943040);
    assert.ok(getComplexityTier(55).includes('Ascendant'));
    assert.ok(COMPLEXITY_TIERS.some((t) => t.label.includes('Ascendant') && t.cr === 55));

    const crossForge = calculateCrossForgeValuation({
      hostBaseCr: 20,
      integratedComponentCrs: [25, 18],
      disconnectedComponents: [{ cr: 15, count: 1 }],
      zeroSocketComponents: [{ cr: 10, count: 1 }]
    });
    assert.equal(crossForge.hostComplexityCr, 25);
    assert.equal(crossForge.hostCreditValue, 10240);
    assert.equal(crossForge.disconnectedCreditValue, 640);
    assert.equal(crossForge.zeroSocketCreditValue, 200);
    assert.equal(crossForge.totalCreditValue, 11080);

    assert.equal(getOperationalComplexityGate(15).requiredSkillRank, 6);
    assert.equal(getOperationalComplexityGate(20).requiredSkillRank, 11);
    assert.equal(getOperationalComplexityGate(25).requiredSkillRank, 16);
  });

  it('4. LAW-60 Shield MP (5x), Cultural Skins (+0 CR), TL 5 2 CP Floor, Automata Bandwidth, Meta-Tech CR & Nanoforge Solo+', () => {
    assert.equal(calculatePersonalShieldMP(10), 50);
    assert.equal(calculatePersonalShieldMP(15, 5), 375);

    const cultural = calculateEquipmentDC({ baseDC: 20, skin: 'Coalition', pureCulturalSkin: true });
    assert.equal(cultural, 20);
    const regional = calculateEquipmentDC({ baseDC: 20, regionalEngineering: 'Coalition' });
    assert.equal(regional, 20 + REGIONAL_ENGINEERING_PACKAGES.Coalition.crMod);

    assert.equal(calculateAugmentationBP({ category: 'tl5_nanotech', isHighTierActiveTl5: true }), 2);
    assert.equal(calculateAugmentationBP({ category: 'body_mod', customCP: 1, isHighTierActiveTl5: true }), 2);

    const bw = calculateAutomataCommandBandwidth({ operatorInt: 2, hasDroneCommandConsole: false });
    assert.equal(bw.maxUnits, 3);
    const bwConsole = calculateAutomataCommandBandwidth({ operatorInt: 0, hasDroneCommandConsole: true });
    assert.equal(bwConsole.unlimited, true);

    assert.equal(calculateMetaTechScaleCR({ invocationRank: 1, tlMod: 0, hostChassisBaseCr: 15, tier: 'mount' }), 21);
    assert.equal(calculateMetaTechScaleCR({ invocationRank: 1, tlMod: 0, hostChassisBaseCr: 30, tier: 'module' }), 30);
    assert.equal(calculateMetaTechScaleCR({ invocationRank: 1, tlMod: 0, hostChassisBaseCr: 20, tier: 'module' }), 26);

    const tierById = (id) => TOOL_TIERS.find((t) => t.id === id);
    assert.equal(tierById('nanoforge').minCrew, 1);
    assert.equal(tierById('bioCultivation').minCrew, 1);
    assert.equal(tierById('industrial').minCrew, 10);
    assert.equal(tierById('genesis').minCrew, 100);

    const archIntegral = calculateArchitectureModules({ footprint: 'Gargantuan', isMobile: true, mobileTaxMode: 'integral' });
    const archRetrofit = calculateArchitectureModules({ footprint: 'Gargantuan', isMobile: true, mobileTaxMode: 'retrofit' });
    assert.ok(archIntegral.rawModules >= 1);
    assert.equal(archIntegral.mobileTax, Math.max(1, Math.ceil(archIntegral.rawModules * 0.20)));
    assert.equal(archRetrofit.mobileTax, 0);
    assert.equal(archRetrofit.totalModules, archRetrofit.rawModules);
  });

  it('5. Prompts, Canon Linter, Companion Matrix, Features & Mechanics Datasets Enforce LAW-59/60', () => {
    assert.ok(TANGENT_AXIOMS_FULL.includes('LAW-01 THROUGH LAW-62'));
    assert.ok(TANGENT_AXIOMS_FULL.includes('CR 55 Ascendant'));
    assert.ok(TANGENT_AXIOMS_COMPACT.includes('LAW-01..LAW-62'));
    assert.ok(TANGENT_AXIOMS_COMPACT.length < 3000, `Compact axioms too long: ${TANGENT_AXIOMS_COMPACT.length}`);
    assert.ok(TANGENT_LEXICON_MAP.bannedLegacyTerms.includes('15 CP Form + 25 CP Function'));
    assert.ok(TANGENT_LEXICON_MAP.bannedLegacyTerms.includes('Super Colossal'));
    assert.ok(TANGENT_LEXICON_MAP.bannedLegacyTerms.includes('TL X'));

    const lintLaw59 = lintCanonContent({ text: 'Use 15 CP Form + 25 CP Function on a Super Colossal frame.' });
    assert.ok(lintLaw59.some((d) => d.ruleCode === 'NO_LEGACY_COMPANION_SPLIT'));
    const lintLaw60 = lintCanonContent({ text: 'Shield capacity is 2x Field DR at TL X.' });
    assert.ok(lintLaw60.some((d) => d.ruleCode === 'NO_LEGACY_FORGE_MATH'));

    assert.equal(FORM_PACKAGES.length, 12);
    assert.equal(FUNCTION_PACKAGES.length, 5);
    assert.equal(COMPANION_SUB_FEATURES.length, 4);

    const companionFeat = DEFAULT_FEATURES.find((f) => f.id === 'special-companion');
    assert.ok(companionFeat);
    assert.ok(companionFeat.benefit.includes('40 Character Points (40 CP) of Companion Capacity'));
    assert.ok(!companionFeat.benefit.includes('15 CP Form Package'));
    assert.equal(companionFeat.max_rank, 5);
    assert.deepEqual(companionFeat.modifiers, []);

    const charRule = BASTION_MECHANICS_DATASET.find((m) => m.id === 'mech-character-150cp-creation');
    const compRule = BASTION_MECHANICS_DATASET.find((m) => m.id === 'mech-companion-40cp-formula');
    const law60Rule = BASTION_MECHANICS_DATASET.find((m) => m.id === 'mech-law60-cross-forge-guardrails');
    assert.ok(charRule.rules_text.includes('60 Free Skill Ranks'));
    assert.ok(!charRule.mechanic_formula.includes('60 SP'));
    assert.ok(compRule.rules_text.includes('LAW-59'));
    assert.ok(law60Rule && law60Rule.rules_text.includes('41,943,040'));
  });

  it('6. scripts/bastion_validator.py --self-test passes 22/22 LAW-59..LAW-62 assertions', () => {
    const out = execFileSync('python', [path.join(PROJECT_ROOT, 'scripts', 'bastion_validator.py'), '--self-test'], {
      cwd: PROJECT_ROOT,
      encoding: 'utf8',
      windowsHide: true
    });
    assert.ok(out.includes('22/22 deterministic LAW-59..LAW-62 assertions verified'));
  });
});
