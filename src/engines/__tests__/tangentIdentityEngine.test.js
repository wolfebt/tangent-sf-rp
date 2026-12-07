import { describe, it } from 'node:test';
import assert from 'node:assert';
import {
  applySpeciesTransition,
  applyArchetypeTransition,
  applyOccupationTransition,
  applyOriginTransition,
  applyFactionTransition,
  applyIdentityFieldTransition,
  applyGuidedDraftPillarChange,
  applyGuidedArchetypeChassis,
  removeOrDecrementSkill,
  resolveCatalogItem,
  parseSettingLevel,
  resolveIdentityPillarsSettingLevels,
  syncIdentitySettingLevels
} from '../tangentIdentityEngine.js';
import { sanitizeSubAttributes } from '../../utils/attributeUtils.js';
import { formatSpeciesTrait } from '../../utils/speciesDisplayUtils.js';
import { getEnrichedTraitData } from '../../data/speciesTraitsData.js';

describe('Tangent SF RP — Identity Transition & Trait Synchronization Engine', () => {

  const sampleBaseCharacter = {
    'char-name': 'Test Operative',
    'char-archetype': '',
    'char-species': '',
    'char-occu': '',
    'char-origin': '',
    'char-faction': '',
    'attr-strength': 0,
    'attr-agility': 0,
    'attr-stamina': 0,
    'attr-intellect': 0,
    'attr-wisdom': 0,
    'attr-charisma': 0,
    'move-walk': 30,
    'move-climb': 0,
    'move-swim': 0,
    'move-fly': 0,
    'move-burrow': 0,
    'move-flicker': 0,
    features: [
      { id: 'custom-feat-1', name: 'Custom Luck', category: 'General', cp: 3 }
    ],
    disadvantages: [
      { id: 'custom-dis-1', name: 'Phobia (Spiders)', category: 'General', bp: 3 }
    ]
  };

  it('resolves species, archetype, occupation, origin, and faction from canonical catalogs', () => {
    const sp = resolveCatalogItem('species', 'Human (Base)');
    assert.ok(sp, 'Human (Base) species should resolve');
    assert.strictEqual(sp.name, 'Human (Base)');

    const arch = resolveCatalogItem('archetypes', 'The Armorer');
    assert.ok(arch, 'The Armorer archetype should resolve');
    assert.strictEqual(arch.name, 'The Armorer');

    const occu = resolveCatalogItem('occupations', 'Agent');
    assert.ok(occu, 'Agent occupation should resolve');

    const origin = resolveCatalogItem('origins', 'Aquatic');
    assert.ok(origin, 'Aquatic origin should resolve');

    const fac = resolveCatalogItem('factions', 'Alien Enclave');
    assert.ok(fac, 'Alien Enclave faction should resolve');
  });

  it('correctly transitions Species: removes old species traits and attaches new species traits/movement', () => {
    // 1. Apply Alterian
    const afterFirst = applySpeciesTransition(sampleBaseCharacter, 'Alterian');
    assert.strictEqual(afterFirst['char-species'], 'Alterian');
    assert.ok(afterFirst.features.some(f => f.category === 'Species Inherent' && f.source === 'species'));
    // Custom feature preserved
    assert.ok(afterFirst.features.some(f => f.name === 'Custom Luck'));

    // 2. Switch species to Human (Base)
    const afterSecond = applySpeciesTransition(afterFirst, 'Human (Base)');
    assert.strictEqual(afterSecond['char-species'], 'Human (Base)');
    // Previous Alterian traits should be gone
    const alterianTraits = afterSecond.features.filter(f => f.name.includes('Arcane') && f.category === 'Species Inherent');
    assert.strictEqual(alterianTraits.length, 0, 'Alterian inherent traits must be cleanly removed');
    // Human adaptability should be present
    assert.ok(afterSecond.features.some(f => f.name.includes('Adaptability') || f.source === 'species'));
    // Custom feature still preserved
    assert.ok(afterSecond.features.some(f => f.name === 'Custom Luck'));

    // 3. Clear species
    const afterClear = applySpeciesTransition(afterSecond, '');
    assert.strictEqual(afterClear['char-species'], '');
    const speciesFeats = afterClear.features.filter(f => f.category === 'Species Inherent' || f.source === 'species');
    assert.strictEqual(speciesFeats.length, 0, 'No species traits remaining after clearing');
    assert.strictEqual(afterClear['move-swim'], 0);
  });

  it('correctly transitions Archetype: removes old signature traits and applies new chassis & signature traits (1 CP)', () => {
    // 1. Apply Armorer with 80 CP Pre-build
    const withArmorer = applyArchetypeTransition(sampleBaseCharacter, 'The Armorer', {}, { applyPreBuild: true });
    assert.strictEqual(withArmorer['char-archetype'], 'The Armorer');
    assert.strictEqual(withArmorer['attr-intellect'], 3, 'Armorer Primary Attribute (Intellect) should be 3');
    assert.strictEqual(withArmorer['attr-strength'], 2, 'Armorer Secondary Attribute (Strength) should be 2');
    assert.ok(withArmorer.traits.some(t => t.trait_type === 'Archetype Trait' && t.cp === 1));

    // 2. Switch Archetype to The Ace with 80 CP Pre-build
    const withAce = applyArchetypeTransition(withArmorer, 'The Ace', {}, { applyPreBuild: true });
    assert.strictEqual(withAce['char-archetype'], 'The Ace');
    assert.strictEqual(withAce['attr-agility'], 3, 'Ace Primary Attribute (Agility) should be 3');
    // Armorer signature traits should be removed
    const armorerTraits = withAce.traits.filter(t => t.sourceName === 'The Armorer' || (t.source === 'archetype' && t.name.includes('Armorer')));
    assert.strictEqual(armorerTraits.length, 0, 'Old archetype signature traits must be removed');
    assert.ok(withAce.traits.some(t => t.trait_type === 'Archetype Trait' && t.sourceName === 'The Ace' && t.cp === 1));
    assert.ok(withAce.features.some(f => f.name === 'Custom Luck'), 'Custom features preserved');

    // 3. Clear Archetype
    const cleared = applyArchetypeTransition(withAce, '');
    assert.strictEqual(cleared['char-archetype'], '');
    const archTraits = cleared.traits.filter(t => t.trait_type === 'Archetype Trait' || t.trait_type === 'Signature Trait' || t.source === 'archetype');
    assert.strictEqual(archTraits.length, 0, 'All archetype signature traits removed upon clearing');
  });

  it('correctly transitions Occupation: cleans old traits and updates allocations', () => {
    const withAgent = applyOccupationTransition(sampleBaseCharacter, 'Agent');
    assert.strictEqual(withAgent['char-occu'], 'Agent');
    assert.deepStrictEqual(withAgent.occuAllocations, { skills: {}, traits: [], features: [] });

    // Switch to Adept
    const withAdept = applyOccupationTransition(withAgent, 'Adept');
    assert.strictEqual(withAdept['char-occu'], 'Adept');

    // Clear occupation
    const cleared = applyOccupationTransition(withAdept, '');
    assert.strictEqual(cleared['char-occu'], '');
  });

  it('correctly transitions Origin: cleans old homeworld traits and updates allocations', () => {
    const withAquatic = applyOriginTransition(sampleBaseCharacter, 'Aquatic');
    assert.strictEqual(withAquatic['char-origin'], 'Aquatic');
    assert.deepStrictEqual(withAquatic.originAllocations, { skills: {}, traits: [], features: [] });

    // Switch to Agricultural
    const withAgri = applyOriginTransition(withAquatic, 'Agricultural');
    assert.strictEqual(withAgri['char-origin'], 'Agricultural');

    // Clear origin
    const cleared = applyOriginTransition(withAgri, '');
    assert.strictEqual(cleared['char-origin'], '');
  });

  it('correctly transitions Faction: cleans old benefits & hindrances and applies new ones', () => {
    const withAlien = applyFactionTransition(sampleBaseCharacter, 'Alien Enclave');
    assert.strictEqual(withAlien['char-faction'], 'Alien Enclave');

    // Switch to Corporate Subsidiary
    const withCorp = applyFactionTransition(withAlien, 'Corporate Subsidiary');
    assert.strictEqual(withCorp['char-faction'], 'Corporate Subsidiary');
    // Ensure no orphan alien faction traits
    const alienFeats = withCorp.features.filter(f => f.sourceName === 'Alien Enclave');
    assert.strictEqual(alienFeats.length, 0);

    // Clear faction
    const cleared = applyFactionTransition(withCorp, '');
    assert.strictEqual(cleared['char-faction'], '');
    const facFeats = cleared.features.filter(f => f.source === 'faction' || f.category === 'Faction Feature');
    const facDis = cleared.disadvantages.filter(d => d.source === 'faction' || d.category === 'Faction Hindrance');
    assert.strictEqual(facFeats.length, 0);
    assert.strictEqual(facDis.length, 0);
  });

  it('universal applyIdentityFieldTransition handles all 5 fields identically', () => {
    let char = sampleBaseCharacter;
    char = applyIdentityFieldTransition(char, 'char-species', 'Human (Base)');
    assert.strictEqual(char['char-species'], 'Human (Base)');

    char = applyIdentityFieldTransition(char, 'char-archetype', 'The Armorer', {}, { applyPreBuild: true });
    assert.strictEqual(char['char-archetype'], 'The Armorer');

    char = applyIdentityFieldTransition(char, 'char-occu', 'Agent');
    assert.strictEqual(char['char-occu'], 'Agent');

    char = applyIdentityFieldTransition(char, 'char-origin', 'Agricultural');
    assert.strictEqual(char['char-origin'], 'Agricultural');

    char = applyIdentityFieldTransition(char, 'char-faction', 'Alien Enclave');
    assert.strictEqual(char['char-faction'], 'Alien Enclave');

    assert.ok(char.features.some(f => f.source === 'species'));
    assert.ok(char.traits.some(t => t.source === 'archetype'));
  });

  it('reverts essential skills, primary/secondary attributes, and sub-attributes when Archetype is switched or removed without lingering residual keys', () => {
    // 1. Start with blank base character (all attributes 0, sub-attributes 2)
    const baseChar = {
      ...sampleBaseCharacter,
      'attr-might': 2,
      'attr-reflex': 2,
      'attr-fortitude': 2,
      'attr-logic': 2,
      'attr-reason': 2,
      'attr-will': 2,
      'attr-willpower': 2,
      'attr-etiquette': 2,
      archetypeAllocations: { attributes: {}, skills: {}, traits: [], features: [] }
    };

    // 2. Apply The Armorer (+3 Intellect, +2 Strength, 4 essential skills at rank 6)
    const withArmorer = applyArchetypeTransition(baseChar, 'The Armorer', {}, { applyPreBuild: true });
    assert.strictEqual(withArmorer['char-archetype'], 'The Armorer');
    assert.strictEqual(withArmorer['attr-intellect'], 3);
    assert.strictEqual(withArmorer['attr-strength'], 2);
    assert.strictEqual(withArmorer['attr-logic'], 8, 'Intellect 3 should produce Logic base 8');
    assert.strictEqual(withArmorer['attr-reason'], 8, 'Reason alias should synchronize to 8');
    assert.strictEqual(withArmorer['attr-might'], 6, 'Strength 2 should produce Might base 6');

    // Verify Armorer essential skills were assigned
    const armorerSkills = Object.keys(withArmorer).filter(k => k.startsWith('skill-') && k.endsWith('-rank'));
    assert.ok(armorerSkills.length > 0, 'Essential skills should be assigned for Armorer');
    assert.ok(withArmorer.traits.some(t => t.trait_type === 'Archetype Trait' && t.cp === 1));

    // 3. Switch to The Bailiff (+3 Strength, +2 Wisdom, Bailiff essential skills)
    const withBailiff = applyArchetypeTransition(withArmorer, 'The Bailiff', {}, { applyPreBuild: true });
    assert.strictEqual(withBailiff['char-archetype'], 'The Bailiff');
    // Armorer's Intellect (+3) reverted to 0, Bailiff's Strength is 3, Wisdom is 2
    assert.strictEqual(withBailiff['attr-intellect'], 0, 'Armorer Intellect must be reverted to 0');
    assert.strictEqual(withBailiff['attr-strength'], 3, 'Bailiff Strength must be 3');
    assert.strictEqual(withBailiff['attr-wisdom'], 2, 'Bailiff Wisdom must be 2');
    assert.strictEqual(withBailiff['attr-logic'], 2, 'Logic must be restored to 2');
    assert.strictEqual(withBailiff['attr-reason'], 2, 'Reason must be restored to 2');
    assert.strictEqual(withBailiff['attr-might'], 8, 'Might must be 8 for Strength 3');
    assert.strictEqual(withBailiff['attr-will'], 6, 'Will must be 6 for Wisdom 2');
    assert.strictEqual(withBailiff['attr-willpower'], 6, 'Willpower must be 6 for Wisdom 2');

    // Armorer essential skills (e.g. Vocation Armorer, Technology) must be cleanly removed without residual 0 ranks
    assert.strictEqual(withBailiff['skill-mental-armorer-rank'], undefined);
    assert.strictEqual(withBailiff['skill-armorer-rank'], undefined);
    assert.strictEqual(withBailiff['skill-vocation-armorer-rank'], undefined);

    // Bailiff signature traits should replace Armorer signature traits
    assert.ok(withBailiff.traits.some(t => t.sourceName === 'The Bailiff' || t.name === 'Law Enforcement Training' || t.name === 'Authority Figure'));
    assert.ok(!withBailiff.traits.some(t => t.sourceName === 'The Armorer'));

    // 4. Remove Archetype completely ('')
    const cleared = applyArchetypeTransition(withBailiff, '', {}, {});
    assert.strictEqual(cleared['char-archetype'], '');
    assert.strictEqual(cleared['attr-strength'], 0, 'Strength should revert to 0');
    assert.strictEqual(cleared['attr-wisdom'], 0, 'Wisdom should revert to 0');
    assert.strictEqual(cleared['attr-intellect'], 0, 'Intellect should remain 0');
    assert.strictEqual(cleared['attr-might'], 2, 'Might should revert to base 2');
    assert.strictEqual(cleared['attr-will'], 2, 'Will should revert to base 2');
    assert.strictEqual(cleared['attr-willpower'], 2, 'Willpower should revert to base 2');
    assert.strictEqual(cleared['attr-logic'], 2, 'Logic should remain 2');
    assert.strictEqual(cleared['attr-reason'], 2, 'Reason should remain 2');

    // No lingering residual skills
    const lingeringSkills = Object.keys(cleared).filter(k => k.startsWith('skill-') && k.endsWith('-rank'));
    assert.strictEqual(lingeringSkills.length, 0, `No lingering residual skills allowed, found: ${lingeringSkills.join(', ')}`);

    // No lingering archetype signature traits
    const lingeringArchTraits = cleared.traits.filter(t => t.source === 'archetype' || t.trait_type === 'Archetype Trait' || t.trait_type === 'Signature Trait');
    assert.strictEqual(lingeringArchTraits.length, 0, 'No lingering archetype signature traits');
    assert.deepStrictEqual(cleared.archetypeAllocations, { attributes: {}, skills: {}, traits: [], features: [] });
  });

  it('reverts species pool allocations, inherent attributes, movement modes, and inherent traits when Species is cleared or changed', () => {
    const charWithSpecies = {
      ...sampleBaseCharacter,
      'char-species': 'Human (Base)',
      'attr-agility': 1,
      'attr-reflex': 4,
      'skill-combat-unarmed-rank': 2,
      'skill-unarmed-rank': 2,
      'move-swim': 15,
      speciesAllocations: {
        attributes: { 'attr-agility': 1 },
        skills: { 'combat-unarmed': 2 },
        traits: ['Bonus Feat'],
        features: []
      },
      features: [
        { id: 'custom-feat-1', name: 'Custom Luck', category: 'General', cp: 3 },
        { id: 'sp-feat-1', name: 'Human Adaptability', category: 'Species Inherent', source: 'species' }
      ],
      traits: [
        { id: 'sp-trait-1', name: 'Bonus Feat', source: 'species' }
      ]
    };

    // Clear species
    const cleared = applySpeciesTransition(charWithSpecies, '');
    assert.strictEqual(cleared['char-species'], '');
    assert.strictEqual(cleared['attr-agility'], 0, 'Species allocated Agility must be reverted');
    assert.strictEqual(cleared['attr-reflex'], 2, 'Reflex must be restored to canonical base 2');
    assert.strictEqual(cleared['skill-combat-unarmed-rank'], undefined, 'Combat Unarmed rank must be deleted');
    assert.strictEqual(cleared['skill-unarmed-rank'], undefined, 'Unarmed rank alias must be deleted');
    assert.strictEqual(cleared['move-swim'], 0, 'Swim speed must revert to 0');
    assert.strictEqual(cleared['move-walk'], 30, 'Walk speed remains 30 default');

    // Species features & traits removed, custom preserved
    assert.strictEqual(cleared.features.length, 1);
    assert.strictEqual(cleared.features[0].name, 'Custom Luck');
    assert.strictEqual(cleared.traits.length, 0);
    assert.deepStrictEqual(cleared.speciesAllocations, { attributes: {}, skills: {}, traits: [], features: [] });
  });

  it('reverts occupation professional skill allocations and traits when Occupation is cleared or switched', () => {
    const charWithOccu = {
      ...sampleBaseCharacter,
      'char-occu': 'Agent',
      'skill-mental-investigation-rank': 3,
      'skill-investigation-rank': 3,
      occuAllocations: {
        skills: { 'mental-investigation': 3 },
        traits: ['Undercover Contact'],
        features: []
      },
      traits: [
        { id: 'occ-trait-1', name: 'Undercover Contact', source: 'occupation', category: 'Career Trait' }
      ],
      features: [
        { id: 'custom-feat-1', name: 'Custom Luck', category: 'General', cp: 3 }
      ]
    };

    const cleared = applyOccupationTransition(charWithOccu, '');
    assert.strictEqual(cleared['char-occu'], '');
    assert.strictEqual(cleared['skill-mental-investigation-rank'], undefined, 'Occupation skill must be deleted');
    assert.strictEqual(cleared['skill-investigation-rank'], undefined, 'Occupation skill alias must be deleted');
    assert.strictEqual(cleared.traits.length, 0, 'Occupation traits must be removed');
    assert.strictEqual(cleared.features.length, 1, 'Custom features preserved');
    assert.deepStrictEqual(cleared.occuAllocations, { skills: {}, traits: [], features: [] });

    // Also verify secondary occupation transition and automatic removal when primary is removed
    const charWithBothOccu = {
      ...charWithOccu,
      'char-secondary-occu': 'Bounty Hunter'
    };
    const clearedPrimaryOccu = applyOccupationTransition(charWithBothOccu, '');
    assert.strictEqual(clearedPrimaryOccu['char-occu'], '');
    assert.strictEqual(clearedPrimaryOccu['char-secondary-occu'], '', 'Removing primary occupation must automatically remove secondary occupation');

    const withSecOccu = applyIdentityFieldTransition(charWithOccu, 'char-secondary-occu', '');
    assert.strictEqual(withSecOccu['char-secondary-occu'], '');
  });

  it('reverts origin society skill allocations and homeworld traits when Origin is cleared or switched', () => {
    const charWithOrigin = {
      ...sampleBaseCharacter,
      'char-origin': 'Aquatic',
      'skill-physical-swimming-rank': 2,
      'skill-swimming-rank': 2,
      originAllocations: {
        skills: { 'physical-swimming': 2 },
        traits: ['Aquatic Born'],
        features: []
      },
      traits: [
        { id: 'orig-trait-1', name: 'Aquatic Born', source: 'origin', category: 'Homeworld Trait' }
      ]
    };

    const cleared = applyOriginTransition(charWithOrigin, '');
    assert.strictEqual(cleared['char-origin'], '');
    assert.strictEqual(cleared['skill-physical-swimming-rank'], undefined, 'Origin skill rank must be deleted');
    assert.strictEqual(cleared['skill-swimming-rank'], undefined, 'Origin skill alias must be deleted');
    assert.strictEqual(cleared.traits.length, 0, 'Origin homeworld traits must be removed');
    assert.deepStrictEqual(cleared.originAllocations, { skills: {}, traits: [], features: [] });

    // Also verify secondary origin transition and automatic removal when primary is removed
    const charWithBothOrigins = {
      ...charWithOrigin,
      'char-secondary-origin': 'Frontier Colony'
    };
    const clearedPrimaryOrigin = applyOriginTransition(charWithBothOrigins, '');
    assert.strictEqual(clearedPrimaryOrigin['char-origin'], '');
    assert.strictEqual(clearedPrimaryOrigin['char-secondary-origin'], '', 'Removing primary origin must automatically remove secondary origin');

    const withSecOrigin = applyIdentityFieldTransition(charWithOrigin, 'char-secondary-origin', '');
    assert.strictEqual(withSecOrigin['char-secondary-origin'], '');
  });

  it('reverts faction skill allocations, benefits, and hindrances when Faction is cleared or switched', () => {
    const charWithFaction = {
      ...sampleBaseCharacter,
      'char-faction': 'Alien Enclave',
      'skill-social-diplomacy-rank': 2,
      'skill-diplomacy-rank': 2,
      factionAllocations: {
        skills: { 'social-diplomacy': 2 },
        traits: [],
        features: []
      },
      features: [
        { id: 'fac-feat-1', name: 'Enclave Ally', source: 'faction', category: 'Faction Feature' }
      ],
      disadvantages: [
        { id: 'custom-dis-1', name: 'Phobia (Spiders)', category: 'General', bp: 3 },
        { id: 'fac-dis-1', name: 'Alien Stigma', source: 'faction', category: 'Faction Hindrance' }
      ]
    };

    const cleared = applyFactionTransition(charWithFaction, '');
    assert.strictEqual(cleared['char-faction'], '');
    assert.strictEqual(cleared['skill-social-diplomacy-rank'], undefined, 'Faction skill rank must be deleted');
    assert.strictEqual(cleared['skill-diplomacy-rank'], undefined, 'Faction skill alias must be deleted');
    assert.strictEqual(cleared.features.filter(f => f.source === 'faction').length, 0, 'Faction features must be removed');
    assert.strictEqual(cleared.disadvantages.length, 1, 'Only custom disadvantages remain');
    assert.strictEqual(cleared.disadvantages[0].name, 'Phobia (Spiders)');
    assert.deepStrictEqual(cleared.factionAllocations, { skills: {}, traits: [], features: [] });
  });

  it('resets tech-level to 3 and magic-level to 3 when Species is cleared without an active Faction', () => {
    const charWithSpecies = {
      ...sampleBaseCharacter,
      'char-species': 'Alterian',
      'char-faction': '',
      'tech-level': 4,
      'magic-level': 4
    };

    const cleared = applySpeciesTransition(charWithSpecies, '');
    assert.strictEqual(cleared['char-species'], '');
    assert.strictEqual(cleared['tech-level'], 3, 'Tech level should revert to default 3');
    assert.strictEqual(cleared['magic-level'], 3, 'Magic level should revert to default 3');
  });

  it('cleans species disadvantages matching catalog names when species is cleared', () => {
    const charWithSpeciesDis = {
      ...sampleBaseCharacter,
      'char-species': 'Human (Base)',
      disadvantages: [
        { id: 'custom-dis-1', name: 'Phobia (Spiders)', category: 'General', bp: 3 },
        { id: 'sp-dis-1', name: 'Alien Vulnerability', category: 'General', bp: 3 }
      ]
    };
    const mockDb = {
      species: [
        {
          name: 'Human (Base)',
          disadvantages: ['Alien Vulnerability']
        }
      ]
    };

    const cleared = applySpeciesTransition(charWithSpeciesDis, '', mockDb);
    assert.strictEqual(cleared.disadvantages.length, 1);
    assert.strictEqual(cleared.disadvantages[0].name, 'Phobia (Spiders)');
  });

  it('fallback archetype attribute and essential skill deduction works even when archetypeAllocations has empty objects', () => {
    const charWithEmptyAllocations = {
      ...sampleBaseCharacter,
      'char-archetype': 'The Armorer',
      'attr-intellect': 3,
      'attr-strength': 2,
      'skill-vocation-armorer-rank': 6,
      archetypeAllocations: {
        skills: {},
        attributes: {},
        features: []
      }
    };

    const cleared = applyArchetypeTransition(charWithEmptyAllocations, '');
    assert.strictEqual(cleared['char-archetype'], '');
    assert.strictEqual(cleared['attr-intellect'], 0, 'Intellect should be reverted via catalog fallback');
    assert.strictEqual(cleared['attr-strength'], 0, 'Strength should be reverted via catalog fallback');
    assert.strictEqual(cleared['skill-vocation-armorer-rank'], undefined, 'Armorer essential skill should be removed');
  });

  it('independently clearing secondary occupation removes traits granted by that secondary occupation', () => {
    const charWithSecOccu = {
      ...sampleBaseCharacter,
      'char-occu': 'Agent',
      'char-secondary-occu': 'Bounty Hunter',
      traits: [
        { id: 'cust-1', name: 'Keen Eye', category: 'General' },
        { id: 'sec-1', name: 'Tracker Instincts', category: 'Career Trait' }
      ]
    };
    const mockDb = {
      occupations: [
        { name: 'Agent', traits: ['Undercover'] },
        { name: 'Bounty Hunter', traits: ['Tracker Instincts'] }
      ]
    };

    const cleared = applyIdentityFieldTransition(charWithSecOccu, 'char-secondary-occu', '', mockDb);
    assert.strictEqual(cleared['char-secondary-occu'], '');
    assert.strictEqual(cleared.traits.length, 1);
    assert.strictEqual(cleared.traits[0].name, 'Keen Eye');
  });

  it('independently clearing secondary origin removes traits granted by that secondary origin', () => {
    const charWithSecOrigin = {
      ...sampleBaseCharacter,
      'char-origin': 'Aquatic',
      'char-secondary-origin': 'Frontier Colony',
      traits: [
        { id: 'cust-1', name: 'Iron Will', category: 'General' },
        { id: 'sec-1', name: 'Frontier Hardened', category: 'Homeworld Trait' }
      ]
    };
    const mockDb = {
      origins: [
        { name: 'Aquatic', traits: ['Swimmer'] },
        { name: 'Frontier Colony', traits: ['Frontier Hardened'] }
      ]
    };

    const cleared = applyIdentityFieldTransition(charWithSecOrigin, 'char-secondary-origin', '', mockDb);
    assert.strictEqual(cleared['char-secondary-origin'], '');
    assert.strictEqual(cleared.traits.length, 1);
    assert.strictEqual(cleared.traits[0].name, 'Iron Will');
  });

  describe('Identity Pillars Setting Tiers (Tech Level & Meta Level)', () => {
    it('parses setting levels flexibly from numbers, strings, or object fields', () => {
      assert.strictEqual(parseSettingLevel(3), 3);
      assert.strictEqual(parseSettingLevel('4'), 4);
      assert.strictEqual(parseSettingLevel('TL2'), 2);
      assert.strictEqual(parseSettingLevel('ML5'), 5);
      assert.strictEqual(parseSettingLevel({ tech_level: 4 }), 4);
      assert.strictEqual(parseSettingLevel({ ml: 2 }), 2);
      assert.strictEqual(parseSettingLevel(undefined), null);
    });

    it('defaults to standard baseline TL3 and ML3 when no pillar specifies setting levels', () => {
      const char = {
        'char-species': 'Custom Unknown',
        'char-faction': 'Independent'
      };
      const res = resolveIdentityPillarsSettingLevels(char, {});
      assert.strictEqual(res.baseTechLevel, 3, 'Default base TL must be 3');
      assert.strictEqual(res.baseMetaLevel, 3, 'Default base ML must be 3');
      assert.strictEqual(res.techSources.length, 0);
      assert.strictEqual(res.metaSources.length, 0);
    });

    it('resolves base TL and ML from a single pillar source (e.g. species)', () => {
      const char = { 'char-species': 'Archaic Beastfolk' };
      const mockDb = {
        species: [
          { name: 'Archaic Beastfolk', tech_level: 1, meta_level: 0 }
        ]
      };
      const res = resolveIdentityPillarsSettingLevels(char, mockDb);
      assert.strictEqual(res.baseTechLevel, 1);
      assert.strictEqual(res.baseMetaLevel, 0);
      assert.strictEqual(res.techSources.length, 1);
      assert.strictEqual(res.techSources[0].source, 'Species');
      assert.strictEqual(res.techSources[0].value, 1);
    });

    it('resolves conflicting pillars by selecting the HIGHEST value', () => {
      // Species establishes TL1, Faction establishes TL4 -> TL4 wins
      // Species establishes ML4, Faction establishes ML2 -> ML4 wins
      const char = {
        'char-species': 'Archaic Shaman',
        'char-faction': 'Cybernetic Consortium'
      };
      const mockDb = {
        species: [
          { name: 'Archaic Shaman', tech_level: 1, meta_level: 4 }
        ],
        factions: [
          { name: 'Cybernetic Consortium', tech_level: 4, meta_level: 2 }
        ]
      };
      const res = resolveIdentityPillarsSettingLevels(char, mockDb);
      assert.strictEqual(res.baseTechLevel, 4, 'Highest TL must win (TL4 vs TL1)');
      assert.strictEqual(res.baseMetaLevel, 4, 'Highest ML must win (ML4 vs ML2)');
      assert.strictEqual(res.techSources.length, 2);
      assert.strictEqual(res.metaSources.length, 2);
    });

    it('syncIdentitySettingLevels synchronizes character base and current levels', () => {
      const char = {
        'char-species': 'LowTech Tribe',
        'char-faction': 'Standard Guild'
      };
      const mockDb = {
        species: [{ name: 'LowTech Tribe', tech_level: 1, meta_level: 2 }],
        factions: [{ name: 'Standard Guild', tech_level: 2, meta_level: 1 }]
      };
      const synced = syncIdentitySettingLevels(char, mockDb);
      // Highest TL is 2, highest ML is 2
      assert.strictEqual(synced['base-tech-level'], 2);
      assert.strictEqual(synced['base-meta-level'], 2);
      assert.strictEqual(synced['tech-level'], 2);
      assert.strictEqual(synced['meta-level'], 2);
      assert.strictEqual(synced['magic-level'], 2);
    });

    it('preserves manual upgrade deltas when pillar base levels change', () => {
      // Player initially has base TL1, and purchased +2 upgrade to reach TL3
      const char = {
        'char-species': 'LowTech Tribe',
        'base-tech-level': 1,
        'tech-level': 3, // purchasedDelta = 3 - 1 = 2
        'base-meta-level': 3,
        'meta-level': 3
      };
      const mockDb = {
        species: [
          { name: 'LowTech Tribe', tech_level: 1, meta_level: 3 },
          { name: 'Advanced Android', tech_level: 4, meta_level: 3 }
        ]
      };

      // Player switches species to Advanced Android (base TL4)
      const switchedChar = {
        ...char,
        'char-species': 'Advanced Android'
      };
      const synced = syncIdentitySettingLevels(switchedChar, mockDb);
      assert.strictEqual(synced['base-tech-level'], 4);
      // The 2 purchased levels are preserved on top of the new base (4 + 2 = 6, clamped to 5)
      assert.strictEqual(synced['tech-level'], 5, 'Clamped to max 5 with preserved delta');
    });

    it('applySpeciesTransition automatically updates Setting Tiers', () => {
      const initialChar = {
        ...sampleBaseCharacter,
        'base-tech-level': 3,
        'tech-level': 3
      };
      const mockDb = {
        species: [
          { name: 'HighTech Alien', tech_level: 4, meta_level: 5 }
        ]
      };
      const updated = applySpeciesTransition(initialChar, 'HighTech Alien', mockDb);
      assert.strictEqual(updated['base-tech-level'], 4);
      assert.strictEqual(updated['tech-level'], 4);
      assert.strictEqual(updated['base-meta-level'], 5);
      assert.strictEqual(updated['meta-level'], 5);
    });

    it('applyFactionTransition updates Setting Tiers and respects highest conflict resolution', () => {
      const initialChar = {
        ...sampleBaseCharacter,
        'char-species': 'HighTech Alien',
        'base-tech-level': 4,
        'tech-level': 4,
        'base-meta-level': 5,
        'meta-level': 5
      };
      const mockDb = {
        species: [
          { name: 'HighTech Alien', tech_level: 4, meta_level: 5 }
        ],
        factions: [
          { name: 'Singularity Cult', tech_level: 5, meta_level: 2 }
        ]
      };
      const updated = applyFactionTransition(initialChar, 'Singularity Cult', mockDb);
      // Faction TL5 is higher than Species TL4 -> TL5 wins
      assert.strictEqual(updated['base-tech-level'], 5);
      assert.strictEqual(updated['tech-level'], 5);
      // Species ML5 is higher than Faction ML2 -> ML5 remains highest
      assert.strictEqual(updated['base-meta-level'], 5);
      assert.strictEqual(updated['meta-level'], 5);
    });

    it('applySpeciesTransition does not bake species inherent_attribute_modifiers into purchased base attributes', () => {
      const legionnaireBase = {
        ...sampleBaseCharacter,
        'char-archetype': 'The Legionnaire',
        'attr-strength': 2,
        'attr-agility': 0,
        'attr-stamina': 3,
        'attr-intellect': 0,
        'attr-wisdom': 0,
        'attr-charisma': 0
      };
      const updated = applySpeciesTransition(legionnaireBase, 'Digon (Gen-E)');
      assert.strictEqual(updated['char-species'], 'Digon (Gen-E)');
      assert.strictEqual(updated['attr-strength'], 2, 'Purchased Strength base must remain 2 (+1 Digon mod is applied dynamically)');
      assert.strictEqual(updated['attr-agility'], 0, 'Purchased Agility base must remain 0 (+1 Digon mod is applied dynamically)');
      assert.strictEqual(updated['attr-stamina'], 3, 'Purchased Stamina base must remain 3 (+1 Digon mod is applied dynamically)');
      assert.strictEqual(updated['attr-intellect'], 0, 'Purchased Intellect base must remain 0 (-1 Digon mod is applied dynamically)');
      assert.strictEqual(updated['attr-wisdom'], 0, 'Purchased Wisdom base must remain 0');
      assert.strictEqual(updated['attr-charisma'], 0, 'Purchased Charisma base must remain 0 (-1 Digon mod is applied dynamically)');
    });

    it('sanitizeSubAttributes heals legacy baked species modifiers and residual archetype attributes (Baratar regression)', () => {
      const legacyBaratar = {
        ...sampleBaseCharacter,
        'char-name': 'Baratar',
        'char-archetype': 'The Legionnaire',
        'char-species': 'Digon (Gen-E)',
        'attr-strength': 3,
        'attr-agility': 1,
        'attr-stamina': 4,
        'attr-intellect': 2,
        'attr-wisdom': 0,
        'attr-charisma': 0,
        'attr-might': 8,
        'attr-reflex': 4,
        'attr-fortitude': 10,
        'attr-logic': 6,
        'attr-reason': 6,
        'attr-will': 2,
        'attr-willpower': 2,
        'attr-etiquette': 2,
        archetypeAllocations: { attributes: {}, skills: {}, features: [] }
      };

      const healed = sanitizeSubAttributes(legacyBaratar);
      assert.strictEqual(healed['attr-strength'], 2, 'Strength base healed to Legionnaire +2');
      assert.strictEqual(healed['attr-agility'], 0, 'Agility base healed to 0');
      assert.strictEqual(healed['attr-stamina'], 3, 'Stamina base healed to Legionnaire +3');
      assert.strictEqual(healed['attr-intellect'], 0, 'Residual Armorer Intellect healed to 0');
      assert.strictEqual(healed['attr-wisdom'], 0, 'Wisdom base remains 0');
      assert.strictEqual(healed['attr-charisma'], 0, 'Charisma base remains 0');
      assert.strictEqual(healed['attr-might'], 6, 'Might base updated to (2*2)+2 = 6');
      assert.strictEqual(healed['attr-reflex'], 2, 'Reflex base updated to (0*2)+2 = 2');
      assert.strictEqual(healed['attr-fortitude'], 8, 'Fortitude base updated to (3*2)+2 = 8');
      assert.strictEqual(healed['attr-logic'], 2, 'Logic base updated to (0*2)+2 = 2');
      assert.strictEqual(healed['attr-will'], 2, 'Will base remains 2');
      assert.strictEqual(healed['attr-etiquette'], 2, 'Etiquette base remains 2');
      assert.deepStrictEqual(healed.archetypeAllocations.attributes, {
        'attr-stamina': 3,
        'attr-strength': 2
      });

      // Calling sanitizeSubAttributes again on an already-valid character must return the identical object reference
      const secondPass = sanitizeSubAttributes(healed);
      assert.strictEqual(secondPass, healed, 'Must return identical reference when no changes are required');
    });

    it('resolves generated timestamp trait IDs, raw species slugs, unhyphenated names, and inline markdown descriptions cleanly', () => {
      const nonCombat = formatSpeciesTrait({
        id: 'trait_1792223406019_9e80',
        name: 'Non Combat Focus',
        description: '1792223406019 9e80 is an innate trait granted by this species lineage.'
      });
      assert.strictEqual(nonCombat.name, 'Non-Combat Focus');
      assert.ok(!nonCombat.description.includes('1792223406019'), 'Generated timestamp must not leak into description');
      assert.strictEqual(nonCombat.mechanic, '+2 to a Vocation Skill of choice');

      const travel = formatSpeciesTrait({
        id: 'trait_1792223406019_trvl',
        name: 'Travel',
        description: 'Piloting spacecraft, driving ground vehicles, and navigating through unfamiliar terrain *+2 Piloting and Navigation* #'
      });
      assert.strictEqual(travel.name, 'Travel');
      assert.strictEqual(travel.description, 'Piloting spacecraft, driving ground vehicles, and navigating through unfamiliar terrain');
      assert.strictEqual(travel.mechanic, '+2 Piloting and Navigation');

      const aeldLineage = formatSpeciesTrait({
        id: 'trait_species_1792223406019_1qrv',
        name: 'trait-aeld-lineage-traits',
        description: 'Species 1792223406019 1qrv is an innate trait granted by this species lineage.'
      });
      assert.strictEqual(aeldLineage.name, 'Aeld Lineage');
      assert.ok(!aeldLineage.description.includes('1792223406019'));

      const alterForm = formatSpeciesTrait({
        id: 'trait_species_1792223406019_3g97',
        name: 'trait-alter-form-humanoid-special-ability',
        description: 'Species 1792223406019 3g97 is an innate trait granted by this species lineage.'
      });
      assert.strictEqual(alterForm.name, 'Alter Form');
      assert.ok(alterForm.description.includes('Disguise'));

      const senseAlignment = formatSpeciesTrait({
        id: 'trait_species_1792223406019_1ai4',
        name: 'trait-sense-alignment-intent',
        description: 'Species 1792223406019 1ai4 is an innate trait granted by this species lineage.'
      });
      assert.strictEqual(senseAlignment.name, 'Sense Alignment / Intent');
      assert.ok(senseAlignment.description.includes('60 ft radius'));

      const enriched = getEnrichedTraitData({
        id: 'trait_1792223406019_9e80',
        name: 'Non Combat Focus',
        description: '1792223406019 9e80 is an innate trait granted by this species lineage.'
      });
      assert.strictEqual(enriched.name, 'Non-Combat Focus');
      assert.strictEqual(enriched.id, 'trait-non-combat-focus');
      assert.ok(!enriched.description.includes('1792223406019'));
    });
  });

  describe('Pillar Change Residual Content Prevention (Species, Origin, Occupation, Faction, Archetype & Guided Creator)', () => {
    it('removes species formatted traits, columnSource items, species_traits, and skills array entries while preserving General Tough', () => {
      const customDb = {
        species: [
          {
            id: 'species-chitinoid',
            name: 'Chitinoid',
            species_traits: ['trait-exoskeleton-light'],
            stigma: ['Insectoid Visage'],
            recommended_features: ['Tough']
          },
          {
            id: 'species-human',
            name: 'Human (Base)',
            inherent_traits: []
          }
        ]
      };

      const char = {
        ...sampleBaseCharacter,
        'char-species': 'Chitinoid',
        skills: [
          { id: 'skill-mental-academics', name: 'Academics', rank: 4 },
          { id: 'skill-physical-stealth', name: 'Stealth', rank: 5 }
        ],
        'skill-mental-academics-rank': 4,
        'skill-physical-stealth-rank': 5,
        'char-species-traits': ['Exoskeleton (Light)'],
        species_traits: ['Exoskeleton (Light)'],
        speciesAllocations: {
          attributes: {},
          skills: { Academics: 4 },
          traits: ['Exoskeleton (Light)'],
          features: []
        },
        traits: [
          { id: 't-exo', name: 'Exoskeleton (Light)', category: 'Species Inherent' },
          { id: 't-col', name: 'Chitin Claws', columnSource: 'Species', category: 'Species Recommended Trait' },
          { id: 't-gen', name: 'Acute Hearing', source: 'general', category: 'General Trait' }
        ],
        features: [
          { id: 'f-sp', name: 'Compound Eyes', columnSource: 'Species', category: 'Species Feature' },
          { id: 'f-tough', name: 'Tough', source: 'general', category: 'General' }
        ],
        disadvantages: [
          { id: 'd-stigma', name: 'Insectoid Visage', category: 'Species Stigma' },
          { id: 'custom-dis-1', name: 'Phobia (Spiders)', category: 'General', bp: 3 }
        ]
      };

      const switched = applySpeciesTransition(char, 'Human (Base)', customDb);
      assert.strictEqual(switched['char-species'], 'Human (Base)');
      assert.strictEqual(switched['skill-mental-academics-rank'], undefined, 'Species allocated skill flat key must be deleted');
      assert.strictEqual(switched.skills.some(s => s.name === 'Academics'), false, 'Species skill must also be removed from skills array');
      assert.strictEqual(switched.skills.some(s => s.name === 'Stealth' && s.rank === 5), true, 'Unrelated Stealth skill preserved in skills array');
      assert.strictEqual(switched.traits.some(t => t.name === 'Exoskeleton (Light)'), false, 'Formatted Exoskeleton (Light) must be removed');
      assert.strictEqual(switched.traits.some(t => t.name === 'Chitin Claws'), false, 'columnSource Species trait must be removed');
      assert.strictEqual(switched.traits.some(t => t.name === 'Acute Hearing'), true, 'General trait must be preserved');
      assert.strictEqual(switched.features.some(f => f.name === 'Compound Eyes'), false, 'Species feature must be removed');
      assert.strictEqual(switched.features.some(f => f.name === 'Tough'), true, 'User General Tough must NOT be deleted even though recommended by species');
      assert.strictEqual(switched.disadvantages.some(d => d.name === 'Insectoid Visage'), false, 'Species stigma disadvantage must be removed');
      assert.strictEqual(switched.disadvantages.some(d => d.name === 'Phobia (Spiders)'), true, 'General disadvantage preserved');
      assert.deepStrictEqual(switched['char-species-traits'], []);
      assert.deepStrictEqual(switched.species_traits, []);
    });

    it('synchronizes skills array and auto-filled concept/motive on Archetype switch while preserving custom user text', () => {
      const start = {
        ...sampleBaseCharacter,
        skills: [{ id: 'skill-physical-stealth', name: 'Stealth', rank: 4 }],
        'skill-physical-stealth-rank': 4
      };

      // Switch 1: Apply The Armorer chassis (auto-fills concept & motive)
      const withArmorer = applyArchetypeTransition(start, 'The Armorer', {}, { applyPreBuild: true });
      assert.ok(withArmorer['char-concept'], 'Armorer should populate char-concept when empty');
      assert.ok(withArmorer.skills.some(s => s.name !== 'Stealth'), 'skills array should receive Armorer essential skills');

      // Switch 2: Switch to The Ace chassis — Armorer skills & auto concept/motive must be replaced cleanly
      const withAce = applyArchetypeTransition(withArmorer, 'The Ace', {}, { applyPreBuild: true });
      assert.strictEqual(withAce['char-archetype'], 'The Ace');
      const aceObj = resolveCatalogItem('archetypes', 'The Ace');
      assert.strictEqual(withAce['char-concept'], aceObj.core_concept || 'The Ace', 'Auto-filled concept should update to new archetype');
      assert.strictEqual(withAce.skills.some(s => s.name === 'Vocation (Armorer)' || s.name === 'Armorer'), false, 'Old Armorer skill must be gone from skills array');
      assert.strictEqual(withAce.skills.find(s => s.name === 'Stealth')?.rank, 4, 'User Stealth skill preserved');

      // Custom concept/motive preservation check
      const withCustomConcept = {
        ...withAce,
        'char-concept': 'Rogue Starfighter Smuggler',
        'char-motive': 'Pay off Syndicate debt'
      };
      const clearedCustom = applyArchetypeTransition(withCustomConcept, '', {}, {});
      assert.strictEqual(clearedCustom['char-concept'], 'Rogue Starfighter Smuggler', 'Custom user concept must be preserved on clear');
      assert.strictEqual(clearedCustom['char-motive'], 'Pay off Syndicate debt', 'Custom user motive must be preserved on clear');
      assert.deepStrictEqual(clearedCustom.skills, [{ id: 'skill-physical-stealth', name: 'Stealth', rank: 4 }]);
    });

    it('cleans secondary-only traits, features, and skills when changing OR clearing Secondary Occupation while keeping Primary Occupation', () => {
      const customDb = {
        occupations: [
          {
            id: 'occ-primary',
            name: 'Agent',
            professional_skills: ['Stealth', 'Investigation'],
            traits: ['Cover Identity', 'Resourcefulness']
          },
          {
            id: 'occ-sec-a',
            name: 'Medic',
            professional_skills: ['Medicine', 'Stealth'],
            traits: ['Field Surgeon', 'Resourcefulness']
          },
          {
            id: 'occ-sec-b',
            name: 'Pilot',
            professional_skills: ['Piloting'],
            traits: ['Ace Flyer']
          }
        ]
      };

      const char = {
        ...sampleBaseCharacter,
        'char-occu': 'Agent',
        'char-secondary-occu': 'Medic',
        'char-occu-secondary': 'Medic',
        'char-occu-traits': ['Cover Identity', 'Resourcefulness', 'Field Surgeon'],
        occu_traits: ['Cover Identity', 'Resourcefulness', 'Field Surgeon'],
        'skill-physical-stealth-rank': 4,
        'skill-mental-investigation-rank': 3,
        'skill-mental-medicine-rank': 5,
        skills: [
          { id: 'skill-physical-stealth', name: 'Stealth', rank: 4 },
          { id: 'skill-mental-investigation', name: 'Investigation', rank: 3 },
          { id: 'skill-mental-medicine', name: 'Medicine', rank: 5 }
        ],
        occuAllocations: {
          skills: { Stealth: 4, Investigation: 3, Medicine: 5 },
          traits: ['Cover Identity', 'Resourcefulness', 'Field Surgeon'],
          features: ['Field Surgeon']
        },
        traits: [
          { id: 't-1', name: 'Cover Identity', source: 'occupation', category: 'Occupation Trait' },
          { id: 't-2', name: 'Resourcefulness', source: 'occupation', category: 'Occupation Trait' },
          { id: 't-3', name: 'Field Surgeon', source: 'occupation', category: 'Occupation Trait' },
          { id: 't-gen', name: 'Lucky', source: 'general', category: 'General Trait' }
        ],
        features: [
          { id: 'f-sec', name: 'Field Surgeon', source: 'occupation', category: 'Occupation Feature' },
          { id: 'custom-feat-1', name: 'Custom Luck', category: 'General', cp: 3 }
        ]
      };

      // Switch secondary occupation Medic -> Pilot (non-empty -> non-empty)
      const switched = applyIdentityFieldTransition(char, 'char-secondary-occu', 'Pilot', customDb);
      assert.strictEqual(switched['char-secondary-occu'], 'Pilot');
      assert.strictEqual(switched['char-occu-secondary'], 'Pilot');
      assert.strictEqual(switched['skill-mental-medicine-rank'], undefined, 'Medic-only skill Medicine must be removed');
      assert.strictEqual(switched.skills.some(s => s.name === 'Medicine'), false, 'Medicine must be removed from skills array');
      assert.strictEqual(switched['skill-physical-stealth-rank'], 4, 'Shared Stealth skill from primary Agent preserved');
      assert.strictEqual(switched['skill-mental-investigation-rank'], 3, 'Primary Agent Investigation preserved');
      assert.strictEqual(switched.traits.some(t => t.name === 'Field Surgeon'), false, 'Medic-only trait Field Surgeon removed');
      assert.strictEqual(switched.features.some(f => f.name === 'Field Surgeon'), false, 'Medic-only feature Field Surgeon removed');
      assert.strictEqual(switched.traits.some(t => t.name === 'Cover Identity'), true, 'Primary Agent Cover Identity preserved');
      assert.strictEqual(switched.traits.some(t => t.name === 'Resourcefulness'), true, 'Shared Resourcefulness preserved');
      assert.strictEqual(switched.traits.some(t => t.name === 'Lucky'), true, 'General trait preserved');
      assert.strictEqual(switched.occuAllocations.traits.includes('Field Surgeon'), false);
      assert.strictEqual(switched['char-occu-traits'].includes('Field Surgeon'), false);
    });

    it('cleans secondary-only traits, features, and skills when changing OR clearing Secondary Origin while keeping Primary Origin', () => {
      const customDb = {
        origins: [
          {
            id: 'orig-urban',
            name: 'Urban',
            society_skills: ['Streetwise', 'Diplomacy'],
            traits: ['Street Savvy']
          },
          {
            id: 'orig-agri',
            name: 'Agricultural',
            society_skills: ['Nature', 'Piloting'],
            traits: ['Green Thumb'],
            features: ['Harvest Resilience']
          },
          {
            id: 'orig-void',
            name: 'Voidborn',
            society_skills: ['Astrogation'],
            traits: ['Zero-G Grace']
          }
        ]
      };

      const char = {
        ...sampleBaseCharacter,
        'char-origin': 'Urban',
        'char-secondary-origin': 'Agricultural',
        'char-origin-secondary': 'Agricultural',
        'char-origin-traits': ['Street Savvy', 'Green Thumb'],
        origin_traits: ['Street Savvy', 'Green Thumb'],
        'skill-social-streetwise-rank': 4,
        'skill-knowledge-nature-rank': 5,
        skills: [
          { id: 'skill-social-streetwise', name: 'Streetwise', rank: 4 },
          { id: 'skill-knowledge-nature', name: 'Nature', rank: 5 }
        ],
        originAllocations: {
          skills: { Streetwise: 4, Nature: 5 },
          traits: ['Street Savvy', 'Green Thumb'],
          features: ['Harvest Resilience']
        },
        traits: [
          { id: 'o-1', name: 'Street Savvy', source: 'origin', category: 'Origin Trait' },
          { id: 'o-2', name: 'Green Thumb', source: 'origin', category: 'Origin Trait' }
        ],
        features: [
          { id: 'of-2', name: 'Harvest Resilience', source: 'origin', category: 'Origin Feature' },
          { id: 'custom-feat-1', name: 'Custom Luck', category: 'General', cp: 3 }
        ]
      };

      const switched = applyIdentityFieldTransition(char, 'char-secondary-origin', 'Voidborn', customDb);
      assert.strictEqual(switched['char-secondary-origin'], 'Voidborn');
      assert.strictEqual(switched['char-origin-secondary'], 'Voidborn');
      assert.strictEqual(switched['skill-knowledge-nature-rank'], undefined, 'Agricultural-only Nature skill must be deleted');
      assert.strictEqual(switched.skills.some(s => s.name === 'Nature'), false, 'Nature removed from skills array');
      assert.strictEqual(switched['skill-social-streetwise-rank'], 4, 'Primary Urban Streetwise preserved');
      assert.strictEqual(switched.traits.some(t => t.name === 'Green Thumb'), false, 'Agricultural Green Thumb removed');
      assert.strictEqual(switched.features.some(f => f.name === 'Harvest Resilience'), false, 'Agricultural Harvest Resilience removed');
      assert.strictEqual(switched.traits.some(t => t.name === 'Street Savvy'), true, 'Primary Urban Street Savvy preserved');
      assert.strictEqual(switched.features.some(f => f.name === 'Custom Luck'), true, 'Custom feature preserved');
    });

    it('cleans faction_traits, columnSource Faction items, char-faction-traits, and faction hindrances on Faction switch/clear', () => {
      const customDb = {
        factions: [
          {
            id: 'fac-aeld',
            name: 'Aeld Providence',
            faction_traits: ['Long-View Heritage', 'Schism-Forged Sovereign Identity'],
            bonus_features: ['Diplomatic Immunity'],
            hindrances: ['Ancient Vow']
          },
          {
            id: 'fac-corp',
            name: 'Corporate Subsidiary',
            faction_traits: ['Corporate Stipend'],
            bonus_features: ['Expense Account'],
            hindrances: ['NDA Obligation']
          }
        ]
      };

      const char = {
        ...sampleBaseCharacter,
        'char-faction': 'Aeld Providence',
        'char-faction-traits': ['Long-View Heritage'],
        faction_traits: ['Long-View Heritage'],
        'skill-mental-academics-rank': 4,
        skills: [{ id: 'skill-mental-academics', name: 'Academics', rank: 4 }],
        factionAllocations: {
          skills: { Academics: 4 },
          traits: ['Long-View Heritage'],
          features: ['Diplomatic Immunity']
        },
        traits: [
          { id: 'ft-1', name: 'Long-View Heritage', category: 'Faction Trait' },
          { id: 'ft-2', name: 'Schism-Forged Sovereign Identity', columnSource: 'Faction' },
          { id: 'gen-t', name: 'Eidetic Memory', source: 'general' }
        ],
        features: [
          { id: 'ff-1', name: 'Diplomatic Immunity', columnSource: 'Faction' },
          { id: 'custom-feat-1', name: 'Custom Luck', category: 'General', cp: 3 }
        ],
        disadvantages: [
          { id: 'fd-1', name: 'Ancient Vow', category: 'Faction Hindrance' }
        ],
        hindrances: [
          { id: 'fh-1', name: 'Ancient Vow', columnSource: 'Faction' }
        ]
      };

      const switched = applyFactionTransition(char, 'Corporate Subsidiary', customDb);
      assert.strictEqual(switched['char-faction'], 'Corporate Subsidiary');
      assert.strictEqual(switched['skill-mental-academics-rank'], undefined, 'Faction skill reverted');
      assert.strictEqual(switched.skills.length, 0, 'Faction skill removed from skills array');
      assert.strictEqual(switched.traits.some(t => t.name === 'Long-View Heritage'), false, 'faction_traits must be removed');
      assert.strictEqual(switched.traits.some(t => t.name === 'Schism-Forged Sovereign Identity'), false, 'columnSource Faction trait removed');
      assert.strictEqual(switched.traits.some(t => t.name === 'Eidetic Memory'), true, 'General trait preserved');
      assert.strictEqual(switched.hindrances.some(h => h.name === 'Ancient Vow'), false, 'Faction hindrance removed');
      assert.deepStrictEqual(switched['char-faction-traits'], []);
      assert.deepStrictEqual(switched.faction_traits, []);
    });

    it('cleans Guided Creator draft allocations across all pillars and avoids Archetype skill/trait accumulation', () => {
      const customDb = {
        archetypes: [
          {
            id: 'arch-a',
            name: 'The Armorer',
            primary_attribute: 'Intellect',
            secondary_attribute: 'Strength',
            core_concept: 'Master Forgewright',
            tactical_role: 'Frontline Support',
            essential_skills: ['Technology', 'Engineering', 'Craft', 'Mechanics', 'Perception'],
            signature_traits: ['Jury-Rig']
          },
          {
            id: 'arch-b',
            name: 'The Ace',
            primary_attribute: 'Agility',
            secondary_attribute: 'Intellect',
            core_concept: 'Hotshot Starfighter Pilot',
            tactical_role: 'Vehicle Strike',
            essential_skills: ['Piloting', 'Gunnery', 'Astrogation', 'Awareness', 'Reactions'],
            signature_traits: ['Born in the Cockpit']
          }
        ],
        origins: [
          { id: 'o-a', name: 'Urban', society_skills: ['Streetwise'], traits: ['Street Savvy'] },
          { id: 'o-b', name: 'Agricultural', society_skills: ['Nature'], traits: ['Green Thumb'] }
        ],
        occupations: [
          { id: 'oc-a', name: 'Agent', professional_skills: ['Stealth'], traits: ['Cover Identity'] },
          { id: 'oc-b', name: 'Medic', professional_skills: ['Medicine'], traits: ['Field Surgeon'] }
        ]
      };

      let draft = {
        'char-name': 'Pilot Test',
        'char-concept': '',
        'char-motive': '',
        'char-archetype': '',
        'char-species': 'Alterian',
        'char-origin': 'Urban',
        'char-secondary-origin': 'Agricultural',
        'char-faction': 'Alien Enclave',
        'char-occu': 'Agent',
        'char-secondary-occu': 'Medic',
        strength: 0,
        agility: 0,
        stamina: 0,
        intellect: 0,
        wisdom: 0,
        charisma: 0,
        archetypeAllocations: { attributes: {}, skills: {}, traits: [], features: [] },
        speciesAllocations: { attributes: { 'attr-wisdom': 1 }, skills: { Attune: 3 }, traits: ['Arcane Affinity'], features: ['Mana Well'] },
        originAllocations: { skills: { Streetwise: 4, Nature: 3 }, traits: ['Street Savvy', 'Green Thumb'], features: [] },
        factionAllocations: { skills: { Diplomacy: 4 }, traits: ['Enclave Sanctuary'], features: ['Xenotech Access'] },
        occuAllocations: { skills: { Stealth: 5, Medicine: 4 }, traits: ['Cover Identity', 'Field Surgeon'], features: [] },
        generalAllocations: { skills: { Athletics: 2 }, traits: ['Tough As Nails'], features: ['Custom Feature'] }
      };

      // 1. Apply Armorer chassis, then switch to Ace chassis (no accumulation!)
      draft = applyGuidedArchetypeChassis(draft, customDb.archetypes[0], customDb);
      assert.strictEqual(draft.intellect, 3);
      assert.strictEqual(draft.strength, 2);
      assert.strictEqual(draft.generalAllocations.skills.Technology, 6);
      assert.strictEqual(draft.generalAllocations.skills.Athletics, 2, 'User general skill preserved');
      assert.ok(draft.generalAllocations.traits.includes('Jury-Rig'));
      assert.ok(draft.generalAllocations.traits.includes('Tough As Nails'));

      draft = applyGuidedArchetypeChassis(draft, customDb.archetypes[1], customDb);
      assert.strictEqual(draft['char-archetype'], 'The Ace');
      assert.strictEqual(draft.agility, 3);
      assert.strictEqual(draft.intellect, 2);
      assert.strictEqual(draft.strength, 0, 'Armorer strength reverted');
      assert.strictEqual(draft.generalAllocations.skills.Technology, undefined, 'Armorer Technology removed when switching to Ace');
      assert.strictEqual(draft.generalAllocations.skills.Piloting, 6, 'Ace Piloting applied');
      assert.strictEqual(draft.generalAllocations.skills.Athletics, 2, 'User general skill still preserved');
      assert.strictEqual(draft.generalAllocations.traits.includes('Jury-Rig'), false, 'Armorer Jury-Rig removed');
      assert.strictEqual(draft.generalAllocations.traits.includes('Born in the Cockpit'), true, 'Ace Born in the Cockpit applied');
      assert.strictEqual(draft.generalAllocations.traits.includes('Tough As Nails'), true, 'User general trait preserved');
      assert.strictEqual(draft['char-concept'], 'Hotshot Starfighter Pilot');

      // 2. Clear Archetype via updateDraft
      draft = applyGuidedDraftPillarChange(draft, 'char-archetype', '', customDb);
      assert.strictEqual(draft['char-archetype'], '');
      assert.strictEqual(draft.agility, 0);
      assert.strictEqual(draft.intellect, 0);
      assert.strictEqual(draft.generalAllocations.skills.Piloting, undefined);
      assert.strictEqual(draft.generalAllocations.skills.Athletics, 2);
      assert.strictEqual(draft.generalAllocations.traits.includes('Born in the Cockpit'), false);
      assert.strictEqual(draft.generalAllocations.traits.includes('Tough As Nails'), true);
      assert.strictEqual(draft['char-concept'], '', 'Auto-filled concept cleared when archetype cleared');

      // 3. Switch Species, Secondary Origin, Origin, Faction, Secondary Occupation, Occupation
      draft = applyGuidedDraftPillarChange(draft, 'char-species', 'Human (Base)', customDb);
      assert.deepStrictEqual(draft.speciesAllocations, { skills: {}, traits: [], features: [], attributes: {} });

      draft = applyGuidedDraftPillarChange(draft, 'char-secondary-origin', '', customDb);
      assert.strictEqual(draft.originAllocations.skills.Nature, undefined, 'Secondary origin skill Nature removed');
      assert.strictEqual(draft.originAllocations.skills.Streetwise, 4, 'Primary origin Streetwise preserved');
      assert.strictEqual(draft.originAllocations.traits.includes('Green Thumb'), false, 'Secondary origin Green Thumb removed');
      assert.strictEqual(draft.originAllocations.traits.includes('Street Savvy'), true, 'Primary origin Street Savvy preserved');

      draft = applyGuidedDraftPillarChange(draft, 'char-origin', 'Agricultural', customDb);
      assert.deepStrictEqual(draft.originAllocations, { skills: {}, traits: [], features: [] });

      draft = applyGuidedDraftPillarChange(draft, 'char-faction', 'Corporate Subsidiary', customDb);
      assert.deepStrictEqual(draft.factionAllocations, { skills: {}, traits: [], features: [] });

      draft = applyGuidedDraftPillarChange(draft, 'char-secondary-occu', '', customDb);
      assert.strictEqual(draft.occuAllocations.skills.Medicine, undefined, 'Secondary occupation Medicine removed');
      assert.strictEqual(draft.occuAllocations.skills.Stealth, 5, 'Primary occupation Stealth preserved');
      assert.strictEqual(draft.occuAllocations.traits.includes('Field Surgeon'), false);
      assert.strictEqual(draft.occuAllocations.traits.includes('Cover Identity'), true);

      draft = applyGuidedDraftPillarChange(draft, 'char-occu', 'Medic', customDb);
      assert.deepStrictEqual(draft.occuAllocations, { skills: {}, traits: [], features: [] });
    });

    it('removeOrDecrementSkill decrements and removes entries from character.skills array alongside flat keys', () => {
      const char = {
        'skill-physical-stealth-rank': 5,
        'skill-physical-stealth-name': 'Stealth',
        skills: [
          { id: 'skill-physical-stealth', name: 'Stealth', rank: 5 },
          { id: 'skill-mental-academics', name: 'Academics', rank: 3 }
        ]
      };
      const partial = removeOrDecrementSkill(char, 'Stealth', 2);
      assert.strictEqual(partial['skill-physical-stealth-rank'], 3);
      assert.strictEqual(partial.skills.find(s => s.name === 'Stealth')?.rank, 3);

      const full = removeOrDecrementSkill(partial, 'Stealth', 3);
      assert.strictEqual(full['skill-physical-stealth-rank'], undefined);
      assert.strictEqual(full.skills.some(s => s.name === 'Stealth'), false);
      assert.strictEqual(full.skills.length, 1);
    });
  });
});
