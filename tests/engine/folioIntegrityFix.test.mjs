/**
 * @file folioIntegrityFix.test.mjs
 * @description Automated Unit Test Suite verifying Folio fixes:
 * 1. Skill Deduplication in computeEconomyBreakdown (prevents double-billing CP for prefixed and clean keys).
 * 2. Attribute Extraction in extractHeroStats (prevents falsy 0 attribute coercion to 10).
 * 3. Vitals Key Harmonization in sharedSchemas.js (bidirectional preservation of current_health/vitality/structure).
 * 4. Persona Lifecycle Locking Contract (verifies locked phase, is_locked, is_ready_for_vtt).
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { computeEconomyBreakdown } from '../../src/engines/tangentEntityEngines.js';
import { 
  folioCharacterToFoundryPersona, 
  foundryPersonaToFolioCharacter, 
  tokenToFolioCharacter,
  extractHeroStats
} from '../../src/schemas/sharedSchemas.js';
import { characterSchema } from '../../src/components/Folio/schema.js';

test('Economy Engine: Skill CP double-billing deduplication', () => {
  // Case 1: Both prefixed (canonical) and clean (legacy) keys exist with identical rank 3
  const characterWithDuplicates = {
    'starting-cp': 150,
    'skill-physical-acrobatics-rank': 3,
    'skill-acrobatics-rank': 3,
    'skill-combat-marksmanship-rank': 2,
    'skill-marksmanship-rank': 2
  };

  const breakdown = computeEconomyBreakdown(characterWithDuplicates);

  // In Tangent SFF RP, skills cost 1 CP per rank.
  // Acrobatics rank 3 = 3 CP, Marksmanship rank 2 = 2 CP.
  // Total skills CP should be 5 CP, NOT 10 CP.
  assert.equal(breakdown.skillsCP, 5, `Expected 5 CP for deduplicated skills, but received ${breakdown.skillsCP} CP`);
  assert.equal(breakdown.spentCP, 5, `Total spent CP should reflect deduplicated skills total`);
});

test('Economy Engine: Skill CP handles clean keys only and canonical keys only correctly', () => {
  const charCanonicalOnly = {
    'starting-cp': 150,
    'skill-physical-athletics-rank': 4
  };
  const breakdownCanonical = computeEconomyBreakdown(charCanonicalOnly);
  assert.equal(breakdownCanonical.skillsCP, 4);

  const charCleanOnly = {
    'starting-cp': 150,
    'skill-athletics-rank': 4
  };
  const breakdownClean = computeEconomyBreakdown(charCleanOnly);
  assert.equal(breakdownClean.skillsCP, 4);
});

test('Economy Engine: Feature CP discounts recommended features by 1 CP (min 1 CP)', () => {
  const charWithFeatures = {
    'starting-cp': 150,
    'char-species': 'Celestine', // bonus features include "Acute Senses", "Agile Maneuvers", "Combat Expertise"
    'char-origin': 'Aquatic',    // origin recommended features include "Acute Sense"
    'char-occu': 'Adept',        // occupation recommendations include "Discipline Features" and "Centering"
    features: [
      { name: 'Acute Senses', category: 'General' }, // recommended by species & origin -> stacked down to 1 CP
      { name: 'Centering', category: 'Discipline' }, // recommended by Adept -> 2 CP
      { name: 'Unrelated Feat', category: 'Social' }  // standard -> 3 CP
    ]
  };

  const breakdown = computeEconomyBreakdown(charWithFeatures);
  // Acute Senses: 1 CP (multi-source stacking discount down to 1 CP floor)
  // Centering: 2 CP (Discipline category recommendation discount from Adept)
  // Unrelated Feat: 3 CP (standard feature)
  // Total features CP: 6 CP (instead of 3 * 3 = 9 CP)
  assert.equal(breakdown.featuresCost, 6, `Expected 6 CP for features with multi-source recommendations, got ${breakdown.featuresCost}`);
});


test('Hero Token Drawer: Attribute extraction does NOT coerce 0 to 10', () => {
  // Tangent SFF RP human attributes baseline at 0 (range -2 to +4)
  const standardHumanOperative = {
    'character-doc-id': 'hero-001',
    'char-name': 'Agent Jax',
    'attr-agility': 0,
    'attr-stamina': 0,
    'attr-charisma': 0,
    'attr-strength': 2,
    'attr-intellect': -1,
    health: 30,
    vitality: 30
  };

  const extracted = extractHeroStats(standardHumanOperative);

  // Agility 0 must be 0, NOT 10
  assert.equal(extracted.agility, 0, `Agility score of 0 must not be coerced to 10`);
  // Stamina 0 must be 0
  assert.equal(extracted.stamina, 0, `Stamina score of 0 must not be coerced to 10`);
  assert.equal(extracted.toughness, 0);
  assert.equal(extracted.name, 'Agent Jax');
  assert.equal(extracted.maxHealth, 30);
  assert.equal(extracted.maxVitality, 30);
});

test('Shared Schemas: Vitals harmonization respects biological vs synthetic mutual exclusivity', () => {
  // 1. Biological Operative (health & vitality only, NO structure)
  const biologicalFolio = {
    id: 'char-operative-007',
    'char-name': 'Vesper Lyra',
    'char-species': 'Human',
    health: 35,
    vitality: 40,
    current_health: 28,
    current_vitality: 32
  };

  const bioPersona = folioCharacterToFoundryPersona(biologicalFolio);
  assert.equal(bioPersona.stats.health, 35);
  assert.equal(bioPersona.stats.vitality, 40);
  assert.equal(bioPersona.stats.current_health, 28);
  assert.equal(bioPersona.stats.current_vitality, 32);
  assert.equal(bioPersona.stats.structure, null, 'Biological operative must have null structure');
  assert.equal(bioPersona.stats.current_structure, null, 'Biological operative must have null current_structure');

  const convertedBio = foundryPersonaToFolioCharacter(bioPersona);
  assert.equal(convertedBio.current_health, 28);
  assert.equal(convertedBio.current_vitality, 32);
  assert.equal(convertedBio.health, 35);
  assert.equal(convertedBio.vitality, 40);
  assert.equal(convertedBio.structure, null);
  assert.equal(convertedBio.current_structure, null);

  // 2. Synthetic Operative (structure only, NO health or vitality)
  const syntheticFolio = {
    id: 'char-mecha-001',
    'char-name': 'Unit Aegis-9',
    'char-species': 'Synthetic Mecha',
    isSynthetic: true,
    structure: 75,
    current_structure: 60
  };

  const synthPersona = folioCharacterToFoundryPersona(syntheticFolio);
  assert.equal(synthPersona.stats.structure, 75);
  assert.equal(synthPersona.stats.current_structure, 60);
  assert.equal(synthPersona.stats.health, null, 'Synthetic operative must have null health');
  assert.equal(synthPersona.stats.vitality, null, 'Synthetic operative must have null vitality');
  assert.equal(synthPersona.stats.current_health, null);
  assert.equal(synthPersona.stats.current_vitality, null);

  const convertedSynth = foundryPersonaToFolioCharacter(synthPersona);
  assert.equal(convertedSynth.current_structure, 60);
  assert.equal(convertedSynth.structure, 75);
  assert.equal(convertedSynth.current_health, null);
  assert.equal(convertedSynth.current_vitality, null);
  assert.equal(convertedSynth.health, null);
  assert.equal(convertedSynth.vitality, null);

  // 3. Tokens to Folio Character
  const bioToken = {
    id: 'tok-bio',
    name: 'Operative Bio',
    stats: {
      health: 30,
      vitality: 25,
      current_hp: 19,
      current_vitality: 15
    }
  };
  const tokenBioChar = tokenToFolioCharacter(bioToken);
  assert.equal(tokenBioChar.current_health, 19);
  assert.equal(tokenBioChar.current_vitality, 15);
  assert.equal(tokenBioChar.structure, null);
  assert.equal(tokenBioChar.current_structure, null);

  const synthToken = {
    id: 'tok-synth',
    name: 'Mecha Drone',
    isSynthetic: true,
    stats: {
      structure: 60,
      current_structure: 45
    }
  };
  const tokenSynthChar = tokenToFolioCharacter(synthToken);
  assert.equal(tokenSynthChar.current_structure, 45);
  assert.equal(tokenSynthChar.structure, 60);
  assert.equal(tokenSynthChar.current_health, null);
  assert.equal(tokenSynthChar.current_vitality, null);
});

test('Shared Schemas: extractHeroStats strictly enforces synthetic structure vs biological health/vitality', () => {
  const bioHero = {
    id: 'hero-bio',
    'char-name': 'Dr. Aris',
    'char-species': 'Cyborg / Enhanced Human', // not pure synthetic
    health: 32,
    vitality: 28,
    current_health: 30,
    current_vitality: 20
  };
  const bioStats = extractHeroStats(bioHero);
  assert.equal(bioStats.isSynthetic, false);
  assert.equal(bioStats.maxHealth, 32);
  assert.equal(bioStats.currentHealth, 30);
  assert.equal(bioStats.maxVitality, 28);
  assert.equal(bioStats.currentVitality, 20);
  assert.equal(bioStats.maxStructure, null);
  assert.equal(bioStats.currentStructure, null);
  assert.equal(bioStats.structure, null);

  const synthHero = {
    id: 'hero-synth',
    'char-name': 'Apex Construct',
    'char-species': 'Mekan',
    structure: 80,
    current_structure: 65
  };
  const synthStats = extractHeroStats(synthHero);
  assert.equal(synthStats.isSynthetic, true);
  assert.equal(synthStats.maxStructure, 80);
  assert.equal(synthStats.currentStructure, 65);
  assert.equal(synthStats.maxHealth, null);
  assert.equal(synthStats.currentHealth, null);
  assert.equal(synthStats.maxVitality, null);
  assert.equal(synthStats.currentVitality, null);
  assert.equal(synthStats.health, null);
  assert.equal(synthStats.vitality, null);
});

test('Persona Lifecycle: Setting / Locking for VTT sets tactical play flags', () => {
  const initial = characterSchema.parse({
    'char-name': 'Spectre One',
    folio_phase: 'development',
    is_locked: false,
    is_ready_for_vtt: false
  });

  assert.equal(initial.folio_phase, 'development');
  assert.equal(initial.is_locked, false);
  assert.equal(initial.is_ready_for_vtt, false);

  // Lock Persona into Tactical Play mode
  const locked = characterSchema.parse({
    ...initial,
    folio_phase: 'locked',
    is_locked: true,
    is_ready_for_vtt: true,
    locked_at: new Date().toISOString()
  });

  assert.equal(locked.folio_phase, 'locked');
  assert.equal(locked.is_locked, true);
  assert.equal(locked.is_ready_for_vtt, true);
  assert.ok(locked.locked_at !== null);

  // Unlock back to Builder Mode
  const unlocked = characterSchema.parse({
    ...locked,
    folio_phase: 'development',
    is_locked: false,
    is_ready_for_vtt: false,
    locked_at: null
  });

  assert.equal(unlocked.folio_phase, 'development');
  assert.equal(unlocked.is_locked, false);
  assert.equal(unlocked.is_ready_for_vtt, false);
});

test('Skill & Granted Feature Modifiers: Integration, breakdown, and equipment association', async () => {
  const {
    enrichItemWithModifiers,
    getSkillCheckBreakdown,
    extractEquipmentSkillModifiers,
    isSkillTargetMatch
  } = await import('../../src/engines/tangentModifierEngine.js');
  const { applySpeciesTransition } = await import('../../src/engines/tangentEntityEngines.js');

  // 1. Enriches granted feature with canonical catalog definitions and attaches modifiers
  const enrichedInsight = enrichItemWithModifiers('Insightful Reason');
  assert.ok(enrichedInsight);
  assert.equal(enrichedInsight.name, 'Insightful Reason');
  assert.ok(Array.isArray(enrichedInsight.modifiers));
  const logicMod = enrichedInsight.modifiers.find(m => 
    m.target && m.target.toLowerCase().includes('logic')
  );
  assert.ok(logicMod, 'Insightful Reason feature should have a Logic modifier');
  assert.equal(logicMod.value, 2);

  // 2. Skill target matching with aliases and categories
  const alertnessSkill = { id: 'skill-alertness', name: 'Alertness', group: 'mental' };
  assert.equal(isSkillTargetMatch(alertnessSkill, 'Alertness'), true);
  assert.equal(isSkillTargetMatch(alertnessSkill, 'Perception'), true);
  assert.equal(isSkillTargetMatch(alertnessSkill, 'Notice'), true);
  assert.equal(isSkillTargetMatch(alertnessSkill, 'All Mental Skills'), true);
  assert.equal(isSkillTargetMatch(alertnessSkill, 'All Skills'), true);
  assert.equal(isSkillTargetMatch(alertnessSkill, 'Athletics'), false);

  // 3. Equipment skill modifier extraction from skill_modifiers and mechanic text
  const visor = {
    name: 'Tactical Recon Visor',
    category: 'Sensory Gear',
    skill_modifiers: [
      { target: 'Alertness', value: 3, description: '+3 to Alertness checks' }
    ]
  };
  const visorMods = extractEquipmentSkillModifiers(visor);
  assert.equal(visorMods.length, 1);
  assert.equal(visorMods[0].target, 'Alertness');
  assert.equal(visorMods[0].value, 3);

  const multiTool = {
    name: 'Omni-Hacker Deck',
    category: 'Electronics',
    mechanic: 'Grants +2 bonus to Computers checks when cracking security nodes.'
  };
  const toolMods = extractEquipmentSkillModifiers(multiTool);
  assert.ok(toolMods.length > 0);
  const compMod = toolMods.find(m => m.target.toLowerCase().includes('computer'));
  assert.ok(compMod);
  assert.equal(compMod.value, 2);

  // 4. Complete skill check breakdown (rank, attribute used, modifiers list, possessed equipment)
  const character = {
    'attr-agility': 4,
    'attr-agility-mod': 1, // Attr total = 5
    'skill-stealth-rank': 6,
    features: [
      {
        name: 'Shadow Cloaked',
        modifiers: [{ type: 'skill', target: 'Stealth', value: 2, description: '+2 to Stealth checks' }]
      }
    ],
    traits: [
      {
        name: 'Silent Step',
        modifiers: [{ type: 'skill', target: 'Stealth', value: 1, description: '+1 to Stealth checks' }]
      }
    ],
    hindrances: [
      {
        name: 'Heavy Footed',
        modifiers: [{ type: 'skill', target: 'Stealth', value: -2, description: '-2 to Stealth checks' }]
      }
    ],
    gear: [
      {
        id: 'camo-mesh-1',
        name: 'Chameleon Camo Suit',
        category: 'Surveillance / Concealment',
        skill_modifiers: [
          { target: 'Stealth', value: 3, description: '+3 to Stealth checks' }
        ]
      }
    ]
  };

  const stealthSkill = {
    id: 'skill-stealth',
    name: 'Stealth',
    group: 'physical',
    baseAttr: 'attr-agility'
  };

  const breakdown = getSkillCheckBreakdown(stealthSkill, character);
  assert.ok(breakdown);
  assert.equal(breakdown.rank, 6);
  assert.equal(breakdown.attrTotal, 5);
  // Modifiers: Shadow Cloaked (+2), Silent Step (+1), Heavy Footed (-2), Chameleon Suit (+3) = +4
  assert.equal(breakdown.totalModifier, 4);
  // Score = rank (6) + attr (5) + mod (4) = 15
  assert.equal(breakdown.score, 15);
  assert.equal(breakdown.modifiers.length, 4);
  assert.equal(breakdown.equipment.length, 1);
  assert.equal(breakdown.equipment[0].name, 'Chameleon Camo Suit');
  assert.equal(breakdown.equipment[0].value, 3);
  assert.equal(breakdown.rollExpression, '2d10+15');

  // 5. Granted features transition test
  let char = {
    'attr-intellect': 3,
    'skill-logic-rank': 2
  };
  const fakeSageSpecies = {
    id: 'species-sage',
    name: 'Sage-Kin',
    inherent_features: ['Insightful Reason']
  };
  char = applySpeciesTransition(char, fakeSageSpecies, {});
  assert.ok(Array.isArray(char.features));
  const feat = char.features.find(f => (typeof f === 'object' ? f.name : f) === 'Insightful Reason');
  assert.ok(feat, 'Species transition should grant Insightful Reason feature');
  assert.ok(feat.modifiers && feat.modifiers.length > 0);

  const logicBreakdown = getSkillCheckBreakdown({ id: 'skill-logic', name: 'Logic', group: 'mental', baseAttr: 'attr-intellect' }, char);
  assert.ok(logicBreakdown.modifiers.some(m => m.source === 'Insightful Reason' && m.value === 2));
});

test('Origin Trait Pricing Rule (1.05 Origins): Initial 2 Traits Free (0 CP) and Additional Traits 1 CP each', () => {
  // Case 1: Exactly 2 Origin Traits selected -> 0 CP total
  const charWith2OriginTraits = {
    'starting-cp': 150,
    'char-origin': 'Agricultural',
    'originAllocations': {
      skills: { 'Agriculture': 6, 'Survival': 4, 'Animal Handling': 4, 'Athletics': 3, 'First Aid': 3 },
      traits: ['Hardy Constitution', 'Beast Whisperer']
    },
    'traits': [
      { name: 'Hardy Constitution', category: 'Origin Trait', source: 'origin', isGranted: true, cp: 0 },
      { name: 'Beast Whisperer', category: 'Origin Trait', source: 'origin', isGranted: true, cp: 0 }
    ],
    'features': []
  };

  const breakdown2 = computeEconomyBreakdown(charWith2OriginTraits);
  assert.equal(breakdown2.traitsCP, 0, `Expected 0 CP for 2 granted origin traits, received ${breakdown2.traitsCP}`);
  const originItems2 = breakdown2.itemizedList.filter(i => i.category.includes('Origin Trait'));
  assert.equal(originItems2.length, 2, 'Should have 2 itemized origin traits');
  assert.ok(originItems2.every(i => i.costVal === 0), 'Both origin traits should be 0 CP');

  // Case 2: 4 Origin Traits selected -> First 2 are 0 CP, 3rd and 4th are 1 CP each (Total 2 CP)
  const charWith4OriginTraits = {
    'starting-cp': 150,
    'char-origin': 'Colony',
    'originAllocations': {
      skills: { 'Engineering': 6, 'Piloting': 6, 'Survival': 4, 'Science': 4 },
      traits: ['Frontier Grit', 'Makeshift Technician', 'Scavenger Intuition', 'Radiation Hardened']
    },
    'traits': [
      { name: 'Frontier Grit', category: 'Origin Trait', source: 'origin', isGranted: true, cp: 0 },
      { name: 'Makeshift Technician', category: 'Origin Trait', source: 'origin', isGranted: true, cp: 0 },
      { name: 'Scavenger Intuition', category: 'Origin Trait', source: 'origin', isGranted: false, cp: 1, isPaidOriginTrait: true },
      { name: 'Radiation Hardened', category: 'Origin Trait', source: 'origin', isGranted: false, cp: 1, isPaidOriginTrait: true }
    ],
    // Also include them in features as FolioContext does, verifying they do not get double-counted or granted for 0 CP
    'features': [
      { name: 'Frontier Grit', category: 'Origin Trait', source: 'origin', isGranted: true, cp: 0 },
      { name: 'Makeshift Technician', category: 'Origin Trait', source: 'origin', isGranted: true, cp: 0 },
      { name: 'Scavenger Intuition', category: 'Origin Trait', source: 'origin', isGranted: false, cp: 1, isPaidOriginTrait: true },
      { name: 'Radiation Hardened', category: 'Origin Trait', source: 'origin', isGranted: false, cp: 1, isPaidOriginTrait: true }
    ]
  };

  const breakdown4 = computeEconomyBreakdown(charWith4OriginTraits);
  assert.equal(breakdown4.traitsCP, 2, `Expected 2 CP for 4 origin traits (2 free + 2 purchased at 1 CP each), received ${breakdown4.traitsCP}`);
  
  const freeItems = breakdown4.itemizedList.filter(i => i.category === 'Origin Trait');
  const paidItems = breakdown4.itemizedList.filter(i => i.category === 'Origin Trait (Additional)');
  
  assert.equal(freeItems.length, 2, 'Should have exactly 2 free origin traits');
  assert.equal(paidItems.length, 2, 'Should have exactly 2 paid origin traits');
  assert.ok(freeItems.every(i => i.costVal === 0), 'First 2 origin traits must cost 0 CP');
  assert.ok(paidItems.every(i => i.costVal === 1), 'Additional origin traits must cost 1 CP each');

  // Verify features list did not double count origin traits
  const featureOriginItems = breakdown4.itemizedList.filter(i => i.category.includes('Feature') && (i.item.includes('Frontier Grit') || i.item.includes('Scavenger Intuition')));
  assert.equal(featureOriginItems.length, 0, 'Origin traits should not be double-counted under features');
});

