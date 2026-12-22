import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { calculateAugmentationV6Ledger } from '../../src/engines/tangentComplexEngines.js';
import { computeEconomyBreakdown } from '../../src/engines/tangentEntityEngines.js';
import {
  formatDualHeight,
  formatDualWeight,
  exportFolioToOperatorSchema,
  importOperatorSchemaToFolio,
  isCanonicalOperatorSchema
} from '../../src/utils/operatorSchemaBridge.js';

const schemaPath = path.resolve(process.cwd(), 'src/schemas/operatorCharacter.schema.json');
const operatorSchema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

test('Augmentations v6.310 Ledger: Straight CP pricing, 200-Node chassis, Stigma thresholds & EUFT', () => {
  const charNone = { 'tech-level': 3, augmentations: [] };
  const lNone = calculateAugmentationV6Ledger(charNone);
  assert.equal(lNone.totalCP, 0);
  assert.equal(lNone.stigma.level, 'None');
  assert.equal(lNone.stigma.penalty, 0);
  assert.equal(lNone.maxNodes, 200);

  const charMinor = {
    'tech-level': 3,
    augmentations: [
      { id: 'id-chip', name: 'ID Chip', category: 'fashionware', location: 'Head', cost: 250, craft_cr: 10 },
      { name: 'Cyber Optic Array', category: 'sensory', location: 'Head', nodes: 2, cost: 2500, craft_cr: 20 },
      { name: 'Blade Fist', category: 'hand_foot', location: 'LeftArm', nodes: 2, cost: 1000, craft_cr: 15 },
      { name: 'Phase Stealth Cloak', category: 'tl5_nanotech', tech_level: 5, location: 'Torso', nodes: 3, cost: 25000, craft_cr: 30 }
    ]
  };
  const lMinor = calculateAugmentationV6Ledger(charMinor);
  // 0 (civilian) + 2 (sensory) + 1 (hand_foot) + 2 (TL5 high-tier active floor) = 5 CP
  assert.equal(lMinor.totalCP, 5);
  assert.equal(lMinor.civilianCount, 1);
  assert.equal(lMinor.invasiveCount, 3);
  assert.equal(lMinor.totalNodes, 7);
  assert.equal(lMinor.stigma.level, 'Minor');
  assert.equal(lMinor.stigma.penalty, -2);
  assert.equal(lMinor.totalCredits, 28750);
  assert.equal(lMinor.highestItemCR, 30);

  // 4 invasive -> Moderate (-4)
  const lModerate = calculateAugmentationV6Ledger({
    'tech-level': 3,
    augmentations: [
      { name: 'Mod 1', category: 'body_mod', location: 'Torso', nodes: 5 },
      { name: 'Mod 2', category: 'body_mod', location: 'Torso', nodes: 5 },
      { name: 'Mod 3', category: 'sensory', location: 'Head', nodes: 2 },
      { name: 'Mod 4', category: 'brain', location: 'Head', nodes: 2 }
    ]
  });
  assert.equal(lModerate.totalCP, 8);
  assert.equal(lModerate.invasiveCount, 4);
  assert.equal(lModerate.stigma.level, 'Moderate');
  assert.equal(lModerate.stigma.penalty, -4);

  // FBC TL3 = 10 CP, Severe (-6); FBC TL5 = 5 CP, Severe (-6)
  const lFbc3 = calculateAugmentationV6Ledger({
    'tech-level': 3,
    augmentations: [{ name: 'Full Body Conversion Shell', category: 'fbc', tech_level: 3 }]
  });
  assert.equal(lFbc3.totalCP, 10);
  assert.equal(lFbc3.hasFBC, true);
  assert.equal(lFbc3.stigma.level, 'Severe');
  assert.equal(lFbc3.stigma.penalty, -6);

  const lFbc5 = calculateAugmentationV6Ledger({
    'tech-level': 5,
    augmentations: [{ name: 'Mekan Apex FBC', category: 'fbc', tech_level: 5 }]
  });
  assert.equal(lFbc5.totalCP, 5);
  assert.equal(lFbc5.stigma.level, 'Severe');
});

test('computeEconomyBreakdown applies v6.310 straight-CP augmentation defaults', () => {
  const char = {
    'starting-cp': 150,
    'tech-level': 3,
    augmentations: [
      { id: 'skinwatch', name: 'Skinwatch', category: 'fashionware' },
      { name: 'Dermal Plating', category: 'body_mod' },
      { name: 'Shock Knuckles', category: 'hand_foot' }
    ]
  };
  const ledger = computeEconomyBreakdown(char, {});
  assert.equal(ledger.augmentationsCost, 3); // 0 + 2 + 1
});

test('LAW-25 Dual Units helpers convert height and weight accurately', () => {
  assert.equal(formatDualHeight(`5'10"`), '5 ft 10 in / 1.78 m');
  assert.equal(formatDualHeight('178 cm'), '5 ft 10 in / 1.78 m');
  assert.equal(formatDualHeight('5 ft 10 in / 1.78 m'), '5 ft 10 in / 1.78 m');
  assert.equal(formatDualWeight('145 lbs'), '145 lb / 66 kg');
  assert.equal(formatDualWeight('66 kg'), '146 lb / 66 kg');
});

test('operatorSchemaBridge exports compliant v6.310 schema payload and round-trips cleanly', () => {
  const hero = {
    'char-name': 'Kaelen Voss',
    'char-concept': 'Void Recon Specialist',
    'char-species': 'Human',
    'char-archetype': '',
    'char-faction': 'Terran Coalition',
    'char-origin': 'Orbital Station',
    'char-occu': 'Scout',
    'char-height': `5'10"`,
    'char-weight': '165 lbs',
    'tech-level': 4,
    'meta-level': 3,
    'attr-strength': 1,
    'attr-agility': 3,
    'attr-stamina': 2,
    'attr-intellect': 2,
    'attr-wisdom': 1,
    'attr-charisma': 0,
    'skill-mental-alertness-rank': 6,
    'skill-meta-attune-rank': 2,
    'skill-meta-elemental-rank': 4,
    health: 35,
    vitality: 35,
    features: [{ name: 'Awakened' }],
    traits: [{ name: 'Zero-G Adapted' }],
    disadvantages: [{ name: 'Haunted' }],
    augmentations: [{ name: 'Neural Link', category: 'brain', nodes: 2, location: 'Head' }],
    specializations: [{ name: 'Sensors', baseSkillId: 'mental-alertness', rank: 2 }]
  };

  const exported = exportFolioToOperatorSchema(hero, {
    derivedStats: { maxEssence: 11, wealthScore: 12, effectiveArmorRating: 4, stamina: 2 }
  });

  // Validate all required top-level keys from operatorCharacter.schema.json
  for (const reqKey of operatorSchema.required) {
    assert.ok(reqKey in exported, `Missing required schema key: ${reqKey}`);
  }
  assert.equal(isCanonicalOperatorSchema(exported), true);
  assert.equal(exported.identity.archetype, null); // LAW-58 Free-Build
  assert.equal(exported.identity.biometrics.height_dual, '5 ft 10 in / 1.78 m');
  assert.equal(exported.identity.biometrics.weight_dual, '165 lb / 75 kg');
  assert.equal(exported.pools.stability_points_max, 7); // STA 2 + 5
  assert.equal(exported.pools.essence_max, 11); // 1+3+2+2+1+0+2 (Attune only)
  assert.equal(exported.cp_budget.free_background_traits_count, 6);
  assert.equal(exported.cp_budget.net_cp_balanced, true);
  assert.equal(exported.hi_fi_visuals.visual_mode, 'HI-FI INK');
  assert.ok(operatorSchema.properties.power_tier.enum.includes(exported.power_tier));
  assert.ok(operatorSchema.properties.pools.properties.chassis_biology.enum.includes(exported.pools.chassis_biology));

  const reimported = importOperatorSchemaToFolio(exported);
  assert.equal(reimported['char-name'], 'Kaelen Voss');
  assert.equal(reimported['attr-agility'], 3);
  assert.equal(reimported['attr-stamina'], 2);
  assert.equal(reimported['skill-mental-alertness-rank'], 6);
  assert.equal(reimported['tech-level'], 4);
  assert.equal(reimported.health, 35);
  assert.equal(reimported.vitality, 35);
  assert.equal(reimported.stability_points, 7);
});
