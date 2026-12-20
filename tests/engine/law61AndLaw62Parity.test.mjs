import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  MECHA_WEAPONS,
  ARCHITECTURE_MATERIALS,
  ARCHITECTURE_HARDPOINTS_WEAPONS,
  CANONICAL_STRUCTURAL_MATERIALS_59,
  CANONICAL_WEAPON_SUBSTRATES_32,
  RHA_CALIBRATION_CONSTANTS,
} from '../../src/constants/index.js';
import {
  calculateScaledHullDR,
  calculateScaledShieldProfile,
  calculateScaledWeaponPenetration,
  computeMechaStats,
  calculateArchitectureCombatMetrics,
  computeArchitectureStats,
} from '../../src/engines/tangentComplexEngines.js';
import {
  calculateRhaMaterial,
  calculateWeaponMaterialSP,
  lookupStructuralMaterial,
  lookupWeaponSubstrate,
} from '../../src/engines/tangentMaterialsEngine.js';
import { DBMFunctionRegistry } from '../../src/engine/ai/DBMFunctionRegistry.ts';
import { lintCanonContent } from '../../src/services/canonRulesLinterService.ts';
import { CANONICAL_RULES_COMPENDIUM } from '../../src/services/omnicortexVectorRag.ts';
import { DEFAULT_MATERIALS } from '../../src/data/supportingCatalogsData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../..');

describe('LAW-61 / RIP-103 & LAW-62 / RIP-104 Canonical Engine, Material & Validator Parity', () => {
  it('1. LAW-61 linear scaling helpers (Hull DR, Field DR, Shield MP x Stories, Regen, Weapon Pen)', () => {
    assert.equal(calculateScaledHullDR(0, 5), 0);
    assert.equal(calculateScaledHullDR(15, 1), 15);
    assert.equal(calculateScaledHullDR(15, 5), 75);
    assert.equal(calculateScaledHullDR(1, 0.25), 1, 'Sub-Medium rounds min 1 if Base DR > 0');

    const mechaShield = calculateScaledShieldProfile({
      baseFieldDr: 10,
      scaleMultiplier: 5,
      stories: 1,
      baseRegen: 5,
    });
    assert.equal(mechaShield.scaledFieldDr, 50);
    assert.equal(mechaShield.shieldMp, 250);
    assert.equal(mechaShield.shieldRegen, 25);
    assert.equal(mechaShield.envelopeScale, 5);

    const archShieldMulti = calculateScaledShieldProfile({
      baseFieldDr: 10,
      scaleMultiplier: 10,
      stories: 3,
      baseRegen: 5,
    });
    assert.equal(archShieldMulti.scaledFieldDr, 100);
    assert.equal(archShieldMulti.shieldMp, 1500);
    assert.equal(archShieldMulti.shieldRegen, 150);
    assert.equal(archShieldMulti.envelopeScale, 30);

    assert.equal(calculateScaledWeaponPenetration(10, 5), 50);
    assert.equal(calculateScaledWeaponPenetration(0, 10), 0);
  });

  it('2. LAW-61 Thermal Lance unified Base Pen 10 & Rotary Autocannon (Light) naming across Mecha and Architecture', () => {
    const mechaLance = MECHA_WEAPONS.find((w) => w.id === 'thermal_lance');
    const archLance = ARCHITECTURE_HARDPOINTS_WEAPONS.find((w) => w.id === 'thermal_lance');
    assert.ok(mechaLance, 'Mecha thermal_lance must exist');
    assert.ok(archLance, 'Architecture thermal_lance must exist');
    assert.equal(mechaLance.basePenetration, 10);
    assert.equal(archLance.basePenetration, 10);

    const mechaRotary = MECHA_WEAPONS.find((w) => w.id === 'vulcan_minigun');
    const archRotary = ARCHITECTURE_HARDPOINTS_WEAPONS.find((w) => w.id === 'vulcan_minigun');
    assert.equal(mechaRotary.name, 'Rotary Autocannon (Light)');
    assert.equal(archRotary.name, 'Rotary Autocannon (Light)');
  });

  it('3. LAW-61 computeMechaStats emits scaled_hull_dr, scaled_field_dr, shield_mp, shield_regen', () => {
    const huge = computeMechaStats({
      name: 'LAW-61 Huge Test Walker',
      size: 'Huge',
      frame: 'Humanoid',
      tl: 4,
      armor_plating: ['nanocarbon_weave', 'omnishield'],
      pilot_agility: 2,
    });
    assert.equal(typeof huge.scaled_hull_dr, 'number');
    assert.equal(typeof huge.scaled_field_dr, 'number');
    assert.equal(huge.shield_mp, 5 * huge.scaled_field_dr);
    assert.ok(huge.scaled_hull_dr >= 15);
    assert.ok(huge.scaled_field_dr > 0);
  });

  it('4. LAW-61 Bare Civil Walls (2/6/8/12/18/25), Bulwark (+5 x Footprint Scale), and Multi-Story Envelope Scale', () => {
    assert.deepEqual(
      [0, 1, 2, 3, 4, 5].map((tl) => ARCHITECTURE_MATERIALS[tl].bareCivilDr),
      [2, 6, 8, 12, 18, 25]
    );

    const civilTL3 = calculateArchitectureCombatMetrics({
      totalSP: 800,
      baseSP: 800,
      tl: 3,
      footprint: 'Gargantuan',
      stories: 1,
      useBareCivilWalls: true,
    });
    assert.equal(civilTL3.bare_civil_dr, 12);
    assert.equal(civilTL3.scaled_hull_dr, 12);

    const bulwarkGarg = calculateArchitectureCombatMetrics({
      totalSP: 1600,
      baseSP: 800,
      tl: 3,
      footprint: 'Gargantuan',
      stories: 2,
      useBareCivilWalls: true,
      hasBulwark: true,
    });
    // Gargantuan Footprint Scale 10 -> Bulwark adds +5 * 10 = +50 DR
    assert.equal(bulwarkGarg.scaled_hull_dr, 62);

    const multi = computeArchitectureStats({
      name: 'Multi-Story Envelope Bastion',
      footprint: 'Gargantuan',
      height_class: 'Duplex',
      stories: 2,
      tl: 4,
    });
    assert.equal(multi.envelope_scale, 20);
    assert.equal(typeof multi.scaled_hull_dr, 'number');
    assert.equal(typeof multi.shield_mp, 'number');
    assert.equal(multi.shield_mp, 5 * multi.scaled_field_dr * 2);
  });

  it('5. LAW-62 RHA Material Physics (1 in RHA, 12 in Concrete, Superdense, Bonded Superdense, Edge Cap)', () => {
    assert.equal(RHA_CALIBRATION_CONSTANTS.DR_RHA, 20);
    assert.equal(RHA_CALIBRATION_CONSTANTS.S_RHA, 20);
    assert.equal(RHA_CALIBRATION_CONSTANTS.HYPER_DENSE_THRESHOLD_RHA, 1.9);

    const rha = calculateRhaMaterial({ iDr: 1.0, iS: 1.0, thicknessIn: 1.0, areaSqft: 10.0, densityRatioRha: 1.0 });
    assert.equal(rha.dr_tangent, 20);
    assert.equal(rha.arch_base_plating_dr, 5);
    assert.equal(rha.sp_homogeneous, 20);
    assert.equal(rha.sp_unliving, 10);
    assert.equal(rha.broken_threshold_sp, 10);
    assert.equal(rha.cover_dr_penetration, 25);
    assert.equal(rha.total_mat_pen, 0);

    // 12 in concrete (I_DR = 0.17, I_S = 0.68) -> DR 22, SP 31
    const concrete12 = calculateRhaMaterial({ iDr: 0.17, iS: 0.68, thicknessIn: 12.0, areaSqft: 10.0, densityRatioRha: 0.31 });
    assert.equal(concrete12.dr_tangent, 22);
    assert.equal(concrete12.sp_homogeneous, 31);

    // Superdense (I_DR = 7.0, density = 2.0) -> +8 Base + +2 Hyper-Dense = +10 Mat Pen
    const superdense = calculateRhaMaterial({
      iDr: 7.0,
      iS: 2.0,
      densityRatioRha: 2.0,
      edgeUpgradePen: 4,
      innateTypePen: 1,
      ammoPen: 0,
    });
    assert.equal(superdense.base_mat_pen, 8);
    assert.equal(superdense.density_pen_bonus, 2);
    assert.equal(superdense.total_mat_pen, 10);
    assert.equal(superdense.total_pen, 11, 'max(10, 4) + 1 innate = 11');

    // Bonded Superdense (I_DR = 14.0, density = 2.25) -> +11 Base + +2 Hyper-Dense = +13 Mat Pen
    const bonded = calculateRhaMaterial({ iDr: 14.0, iS: 3.0, densityRatioRha: 2.25, edgeUpgradePen: 6 });
    assert.equal(bonded.base_mat_pen, 11);
    assert.equal(bonded.density_pen_bonus, 2);
    assert.equal(bonded.total_mat_pen, 13);
    assert.equal(bonded.total_pen, 13);

    // Edge Upgrade exceeds Material Pen -> takes Edge Upgrade
    const edgeWins = calculateRhaMaterial({ iDr: 1.0, densityRatioRha: 1.0, edgeUpgradePen: 6, innateTypePen: 1, ammoPen: 2 });
    assert.equal(edgeWins.total_pen, 9, '1 + max(0, 6) + 2 = 9');

    assert.equal(calculateWeaponMaterialSP(20, 2.0), 40);
  });

  it('6. LAW-62 Material Catalogs contain exact 59 structural materials & 32 weapon substrates', () => {
    assert.equal(CANONICAL_STRUCTURAL_MATERIALS_59.length, 59);
    assert.equal(CANONICAL_WEAPON_SUBSTRATES_32.length, 32);
    assert.ok(lookupStructuralMaterial('RHA') !== null);
    assert.ok(lookupWeaponSubstrate('Superdense') !== null);
  });

  it('7. DBMFunctionRegistry exposes calculate_rha_material & canonRulesLinter catches LAW-61/62 drift', async () => {
    const toolRes = await DBMFunctionRegistry.executeToolCall({
      name: 'calculate_rha_material',
      args: { iDr: 7.0, iS: 2.0, densityRatioRha: 2.0, edgeUpgradePen: 4, innateTypePen: 1 },
    });
    assert.equal(toolRes.dr_tangent, 140);
    assert.equal(toolRes.total_mat_pen, 10);
    assert.equal(toolRes.total_pen, 11);

    const drift = lintCanonContent({
      text: 'Equip Kevlar armor against a Vulcan Minigun and Thermal Lance with Pen 8.',
    });
    assert.ok(drift.some((d) => d.ruleCode === 'NO_LEGACY_LAW61_SCALING'));
    assert.ok(drift.some((d) => d.ruleCode === 'NO_LEGACY_LAW62_MATERIALS'));
  });

  it('8. bastion_validator.py --self-test, --calc-material, and canonical_exemplars.json all pass', () => {
    const selfTest = execFileSync('python', [path.join(PROJECT_ROOT, 'scripts', 'bastion_validator.py'), '--self-test'], {
      cwd: PROJECT_ROOT,
      encoding: 'utf8',
      windowsHide: true,
    });
    assert.ok(selfTest.includes('22/22 deterministic LAW-59..LAW-62 assertions verified'));

    const calcOut = JSON.parse(
      execFileSync(
        'python',
        [
          path.join(PROJECT_ROOT, 'scripts', 'bastion_validator.py'),
          '--calc-material', '7.0',
          '--i-s', '2.0',
          '--density', '2.0',
          '--edge-pen', '4',
          '--innate-pen', '1',
        ],
        { cwd: PROJECT_ROOT, encoding: 'utf8', windowsHide: true }
      )
    );
    assert.equal(calcOut.total_mat_pen, 10);
    assert.equal(calcOut.total_pen, 11);

    const exOut = execFileSync(
      'python',
      [
        path.join(PROJECT_ROOT, 'scripts', 'bastion_validator.py'),
        path.join(PROJECT_ROOT, 'bastion-arbiter', 'assets', 'canonical_exemplars.json'),
      ],
      { cwd: PROJECT_ROOT, encoding: 'utf8', windowsHide: true }
    );
    assert.ok(exOut.includes('0 violations found'));
  });

  it('9. DBMFunctionRegistry exposes calculate_scaled_vehicle_architecture for Mecha & Multi-Story Architecture', async () => {
    const mecha = await DBMFunctionRegistry.executeToolCall({
      name: 'calculate_scaled_vehicle_architecture',
      args: { basePlatingDr: 15, baseFieldDr: 10, scaleMultiplier: 5, stories: 1, baseRegen: 5, baseWeaponPen: 10 },
    });
    assert.equal(mecha.scaledHullDr, 75);
    assert.equal(mecha.scaledFieldDr, 50);
    assert.equal(mecha.shieldMp, 250);
    assert.equal(mecha.shieldRegen, 25);
    assert.equal(mecha.envelopeScale, 5);
    assert.equal(mecha.scaledWeaponPen, 50);

    const arch = await DBMFunctionRegistry.executeToolCall({
      name: 'calculate_scaled_vehicle_architecture',
      args: { basePlatingDr: 10, baseFieldDr: 10, scaleMultiplier: 10, stories: 3, baseRegen: 5, baseWeaponPen: 10 },
    });
    assert.equal(arch.scaledHullDr, 100);
    assert.equal(arch.scaledFieldDr, 100);
    assert.equal(arch.shieldMp, 1500);
    assert.equal(arch.shieldRegen, 150);
    assert.equal(arch.envelopeScale, 30);
    assert.equal(arch.scaledWeaponPen, 100);
  });

  it('10. Omnicortex RAG, Specialized Rules, Catalog Chunks, Materials & Compendium Seed carry SSOT v6.310 LAW-59..62 parity', () => {
    assert.ok(CANONICAL_RULES_COMPENDIUM.some((c) => c.id === 'mech-law61-linear-scale-envelopes'));
    assert.ok(CANONICAL_RULES_COMPENDIUM.some((c) => c.id === 'mech-law62-special-materials-rha'));

    const specRules = JSON.parse(
      fs.readFileSync(path.join(PROJECT_ROOT, 'src', 'data', 'omnicortexSpecializedRules.json'), 'utf8')
    );
    const specIds = new Set(specRules.map((r) => r.id));
    for (const id of [
      'rule-law59-unified-companions',
      'rule-law60-cross-forge-guardrails',
      'rule-law61-linear-scale-envelopes',
      'rule-law62-special-materials-rha',
    ]) {
      assert.ok(specIds.has(id), `Missing ${id} in omnicortexSpecializedRules.json`);
    }

    const catalogChunksRaw = fs.readFileSync(
      path.join(PROJECT_ROOT, 'src', 'data', 'bastionCatalogChunks.json'),
      'utf8'
    );
    assert.ok(!/\bkevlar\b/i.test(catalogChunksRaw), 'bastionCatalogChunks.json must contain zero Kevlar references');
    const catalogChunks = JSON.parse(catalogChunksRaw);
    assert.ok(catalogChunks.some((c) => c.id === 'rule-law61-01'));
    assert.ok(catalogChunks.some((c) => c.id === 'rule-law62-01'));

    assert.equal(DEFAULT_MATERIALS.length, 10);
    for (const mat of DEFAULT_MATERIALS) {
      assert.equal(typeof mat.i_dr, 'number', `Material ${mat.id} missing numeric i_dr`);
      assert.equal(typeof mat.i_s, 'number', `Material ${mat.id} missing numeric i_s`);
    }

    const seed = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'src', 'data', 'compendiumSeed.json'), 'utf8'));
    assert.ok(seed.length === 311);
    assert.ok(seed.every((a) => a.ssot_version === '6.310'), 'Every compendiumSeed.json article must carry ssot_version 6.310');
  });
});
