import { DEFAULT_INVOCATIONS } from '../../../../data/invocationsData';
import { resolveMetaSkillForInvocation, isSpecialAbility } from '../../../../utils/metaphysicsUtils';

export const CANONICAL_INVOCATIONS = [
  // Entropy
  { id: 'inv-decay', name: 'Accelerate Decay', discipline: 'Entropy', subSkill: 'Chaos', baseDC: 15, time: '1 Action', range: 'Touch', area: 'Single Target', duration: 'Instantaneous', resistance: 'Fortitude', damage: '2d6 Necrotic', description: 'Accelerates entropy and cellular degradation in living or inanimate matter, causing immediate breakdown of molecular bonds.', scaling: '+1d6 damage per Invocation level beyond 1.' },
  { id: 'inv-curse', name: 'Entropic Curse', discipline: 'Entropy', subSkill: 'Chaos', baseDC: 16, time: '1 Action', range: '60 ft', area: '1 Creature', duration: '1 Minute', resistance: 'Willpower', damage: 'Disadvantage', description: 'Weaves destabilizing entropic probability around a foe, imposing Disadvantage on all ability checks and attack rolls.', scaling: 'Affects +1 target per 3 Invocation levels.' },
  { id: 'inv-regeneration', name: 'Cellular Restoration', discipline: 'Entropy', subSkill: 'Order', baseDC: 14, time: '1 Action', range: 'Touch', area: '1 Creature', duration: 'Instantaneous', resistance: 'None (Harmless)', damage: 'Heals 2d8 Health', description: 'Restores biological integrity and accelerates rapid natural cellular repair, mending severe lacerations and trauma.', scaling: 'Heals an additional +1d8 Health per Invocation level.' },
  { id: 'inv-stabilize-entropy', name: 'Harmonic Stasis', discipline: 'Entropy', subSkill: 'Order', baseDC: 12, time: 'Bonus Action', range: '30 ft', area: '1 Creature', duration: 'Concentration (1 min)', resistance: 'None', damage: 'Neutralize Hazard', description: 'Arrests advancing biological decay, halting hemorrhages, stabilizing dying personas, or pausing advancing toxins.', scaling: 'Expands range by +15 ft per Invocation level.' },

  // Dimension
  { id: 'inv-teleport', name: 'Dimensional Teleport', discipline: 'Dimension', subSkill: 'Teleport', baseDC: 18, time: 'Standard Action', range: 'Self + Touch', area: 'Personal + Passengers', duration: 'Instantaneous', resistance: 'Will (if unwilling)', damage: 'Relocation', description: 'Instantaneous spatial relocation without traveling through intervening space. Requires familiarity with destination coordinates.', scaling: 'Carries +1 passenger per Invocation level; reduces familiarity DC by 2 per level.' },
  { id: 'inv-blink', name: 'Spatial Blink', discipline: 'Dimension', subSkill: 'Teleport', baseDC: 14, time: 'Bonus Action', range: '30 ft', area: 'Self', duration: 'Instantaneous', resistance: 'None', damage: 'Tactical Shift', description: 'Flickers out of phase to reappear at an unoccupied location within tactical line-of-sight.', scaling: 'Increases teleport distance by +10 ft per Invocation level.' },
  { id: 'inv-rift-gate', name: 'Planar Rift Gate', discipline: 'Dimension', subSkill: 'Summoning', baseDC: 24, time: '1 Minute', range: '10 ft', area: '10 ft Ring', duration: '10 Minutes', resistance: 'None', damage: 'Interstellar Transit', description: 'Opens a stable trans-dimensional gateway connecting two known spatial anchors across planetary or interstellar distances.', scaling: 'Duration extended to 1 hour per 2 Invocation levels.' },
  { id: 'inv-summon-construct', name: 'Dimensional Construct', discipline: 'Dimension', subSkill: 'Summoning', baseDC: 16, time: '1 Full Round', range: '30 ft', area: 'Construct', duration: 'Concentration (10 min)', resistance: 'None', damage: 'Guardian Unit', description: 'Draws energetic matter and alien lattice code across planar boundaries to materialize an obedient dimensional entity.', scaling: 'Construct gains +5 Vitality and +1 Strike per Invocation level.' },

  // Energy
  { id: 'inv-plasma-burst', name: 'Plasma Blast', discipline: 'Energy', subSkill: 'Elemental', baseDC: 15, time: '1 Action', range: '120 ft', area: '20 ft Radius', duration: 'Instantaneous', resistance: 'Reflex (Half)', damage: '4d6 Plasma', description: 'Ignites superheated plasma and radiant thermal energy in a devastating concussive detonation.', scaling: '+1d6 Plasma damage per Invocation level.' },
  { id: 'inv-lightning-arc', name: 'Arc Discharge', discipline: 'Energy', subSkill: 'Elemental', baseDC: 14, time: '1 Action', range: '60 ft', area: 'Chain (3 Targets)', duration: 'Instantaneous', resistance: 'Reflex (Half)', damage: '3d8 Electrical', description: 'Channels high-voltage ionized lightning that arcs through conductive armors, shorting out electrical shields and cyberware.', scaling: 'Arcs to +1 additional target per Invocation level.' },
  { id: 'inv-force-barrier', name: 'Kinetic Aegis', discipline: 'Energy', subSkill: 'Force', baseDC: 13, time: 'Reaction', range: 'Self / 10 ft', area: 'Spherical Screen', duration: 'Concentration (1 min)', resistance: 'None', damage: '20 SP Barrier', description: 'Erects an immovable translucent repulsor barrier that absorbs incoming ballistic rounds, laser beams, and melee impacts.', scaling: 'Barrier SP increases by +10 per Invocation level.' },
  { id: 'inv-force-pulse', name: 'Gravimetric Repulsor', discipline: 'Energy', subSkill: 'Force', baseDC: 15, time: '1 Action', range: 'Self', area: '15 ft Cone', duration: 'Instantaneous', resistance: 'Might (Save)', damage: '2d6 Concussive + Knockback', description: 'Releases a high-pressure kinetic gravity wave that knocks targets Prone and shatters structural bulkheads.', scaling: 'Knockback distance increases by 5 ft per Invocation level.' },

  // Illusion
  { id: 'inv-phantasm-hologram', name: 'Tactical Holo-Weave', discipline: 'Illusion', subSkill: 'Phantasm', baseDC: 14, time: '1 Action', range: '60 ft', area: '20 ft Cube', duration: 'Concentration (10 min)', resistance: 'Reason (Inspect)', damage: 'Sensory Deception', description: 'Creates an intricately detailed multi-sensory illusion complete with sight, sound, thermal signature, and radar returns.', scaling: 'Illusion volume doubles per 2 Invocation levels.' },
  { id: 'inv-invisibility', name: 'Refractive Camouflage', discipline: 'Illusion', subSkill: 'Phantasm', baseDC: 16, time: '1 Action', range: 'Touch', area: '1 Creature', duration: 'Concentration (10 min)', resistance: 'Perception opposed', damage: 'Invisibility', description: 'Bends light waves and thermal emissions around the target, rendering them entirely invisible to optical and infrared observation.', scaling: 'Allows making attacks without breaking camouflage at Invocation level 7+.' },
  { id: 'inv-shadow-weapon', name: 'Umbral Blade', discipline: 'Illusion', subSkill: 'Shadow', baseDC: 13, time: 'Bonus Action', range: 'Self', area: 'Melee Weapon', duration: '10 Minutes', resistance: 'Reflex', damage: '2d8 Shadow Damage', description: 'Condenses ambient shadows into a razor-sharp spectral blade that bypasses physical armor and strikes at vitality directly.', scaling: '+1d8 damage per 2 Invocation levels.' },
  { id: 'inv-shadow-cloak', name: 'Umbral Shroud', discipline: 'Illusion', subSkill: 'Shadow', baseDC: 15, time: 'Reaction', range: 'Self', area: 'Personal', duration: '1 Round', resistance: 'None', damage: '+4 Evasion', description: 'Disperses the persona into living darkness, causing incoming attacks to pass harmlessly through empty space.', scaling: 'Can be used 1 additional time per rest per Invocation level.' },

  // Matter
  { id: 'inv-reinforce-bulkhead', name: 'Molecular Hardening', discipline: 'Matter', subSkill: 'Enhancement', baseDC: 14, time: '1 Action', range: 'Touch', area: 'Object / Armor', duration: '1 Hour', resistance: 'None', damage: '+3 Armor DR', description: 'Re-aligns atomic crystal bonds in armor, shields, or bulkheads, increasing hardness and damage reduction significantly.', scaling: '+1 DR per 2 Invocation levels.' },
  { id: 'inv-weapon-sharpness', name: 'Resonant Edge', discipline: 'Matter', subSkill: 'Enhancement', baseDC: 13, time: 'Bonus Action', range: 'Touch', area: '1 Weapon', duration: '10 Minutes', resistance: 'None', damage: '+2 Strike, +3 Damage', description: 'Infuses a weapon with microscopic vibration harmonics, cleanly shearing through steel bulkheads and armored carapaces.', scaling: '+1 Strike and +1 Damage per Invocation level.' },
  { id: 'inv-transmute-matter', name: 'Elemental Transmutation', discipline: 'Matter', subSkill: 'Transmutation', baseDC: 18, time: '1 Full Round', range: 'Touch', area: '5 ft Cube', duration: 'Permanent', resistance: 'Fortitude (if living)', damage: 'Material Conversion', description: 'Alters atomic structures, transmuting stone to clay, steel to lead, or gas to liquid through molecular reorganization.', scaling: 'Volume converted increases by 5 ft cube per Invocation level.' },
  { id: 'inv-matter-reshape', name: 'Physical Sculpting', discipline: 'Matter', subSkill: 'Transmutation', baseDC: 15, time: '1 Action', range: '30 ft', area: 'Terrain', duration: 'Instantaneous', resistance: 'Reflex (Negates)', damage: 'Difficult Terrain / Spikes', description: 'Commands physical stone or earth to surge into protective breastworks, jagged puncturing spikes, or pits.', scaling: 'Covers an additional 10 ft radius per Invocation level.' },

  // Mental
  { id: 'inv-telepathy', name: 'Neural Telepathy', discipline: 'Mental', subSkill: 'Projection', baseDC: 12, time: 'Bonus Action', range: '1 Mile', area: 'Mental Link', duration: '1 Hour', resistance: 'Will (if unwilling)', damage: 'Direct Communication', description: 'Establishes an encrypted, two-way telepathic comms bridge with one or more conscious minds across extreme distances.', scaling: 'Range expands to planetary scale at Invocation level 5+.' },
  { id: 'inv-psionic-thrust', name: 'Mind Blast', discipline: 'Mental', subSkill: 'Projection', baseDC: 16, time: '1 Action', range: '60 ft', area: '1 Creature', duration: 'Instantaneous', resistance: 'Willpower (Half)', damage: '3d8 Psionic + Stun', description: 'Fires a concentrated spike of cognitive energy directly into a foe\'s synapses, overwhelming their consciousness.', scaling: '+1d8 Psionic damage per Invocation level.' },
  { id: 'inv-remote-viewing', name: 'Clairvoyant Eye', discipline: 'Mental', subSkill: 'Sense', baseDC: 15, time: '1 Minute', range: '10 Miles', area: 'Sensory Sensor', duration: 'Concentration (10 min)', resistance: 'Willpower (Negates)', damage: 'Reconnaissance', description: 'Projects consciousness into a remote spatial coordinate to see and hear events in real time without being physically present.', scaling: 'Range increases to 50 miles per Invocation level.' },
  { id: 'inv-empathy-probe', name: 'Synaptic Probe', discipline: 'Mental', subSkill: 'Sense', baseDC: 14, time: '1 Action', range: '30 ft', area: '1 Creature', duration: 'Concentration (1 min)', resistance: 'Willpower', damage: 'Read Memories', description: 'Surreptitiously probes surface thoughts, immediate emotional state, hidden motives, and recent memories.', scaling: 'Bypasses mental shields of CR + 2 per Invocation level.' }
];

// Canonical Inherent Special Abilities for Omnicortex Catalog
export const CANONICAL_SPECIAL_ABILITIES = [
  {
    id: 'spec-breath-weapon',
    name: 'Draconic Thermal Breath',
    discipline: 'Energy',
    subSkill: 'Elemental',
    time: '1 Action',
    range: 'Self',
    area: '30 ft Cone',
    duration: 'Instantaneous',
    resistance: 'Reflex (Half)',
    damage: '3d8 Fire Damage',
    description: 'Exhales a devastating torrent of superheated dragon-fire or plasma directly from biological glandular chambers or cybernetic thermocores.',
    scaling: '+1d8 Fire damage per 2 CP allocated.',
    cp: 5,
    isInherent: true
  },
  {
    id: 'spec-sonic-cannon',
    name: 'Cybernetic Sonic Scream',
    discipline: 'Energy',
    subSkill: 'Force',
    time: '1 Action',
    range: '60 ft Line',
    area: '5 ft Wide Beam',
    duration: 'Instantaneous',
    resistance: 'Fortitude (Save)',
    damage: '2d10 Concussive + Deafened',
    description: 'Fires high-amplitude sonic resonance through throat implants, pulverizing armor bulkheads and disorienting synaptic targets.',
    scaling: 'Stuns targets for 1 round on critical hits.',
    cp: 5,
    isInherent: true
  },
  {
    id: 'spec-phase-shift',
    name: 'Spatial Phase Shift',
    discipline: 'Dimension',
    subSkill: 'Teleport',
    time: 'Bonus Action',
    range: '40 ft',
    area: 'Self',
    duration: 'Instantaneous',
    resistance: 'None',
    damage: 'Tactical Reposition',
    description: 'Inherent dimensional anomaly allowing instantaneous micro-teleportation across tactical lines without traversing physical obstacle planes.',
    scaling: 'Increases shift distance by +10 ft per 2 CP allocated.',
    cp: 5,
    isInherent: true
  },
  {
    id: 'spec-synaptic-emp',
    name: 'Synaptic EMP Surge',
    discipline: 'Mental',
    subSkill: 'Projection',
    time: '1 Action',
    range: 'Self',
    area: '20 ft Radius',
    duration: '1 Round',
    resistance: 'Will / Tech Save',
    damage: '2d6 Ion + Cyber Shutdown',
    description: 'Emits a localized electromagnetic and neural shockwave that disables unshielded electronics, drones, and enemy neural cyberware.',
    scaling: '+10 ft blast radius per 2 CP allocated.',
    cp: 5,
    isInherent: true
  },
  {
    id: 'spec-biomorphic-claws',
    name: 'Biomorphic Monomolecular Claws',
    discipline: 'Matter',
    subSkill: 'Enhancement',
    time: 'Bonus Action (Stance)',
    range: 'Melee',
    area: 'Personal',
    duration: 'Sustained',
    resistance: 'None',
    damage: '2d8 Slashing (AP 4)',
    description: 'Extends carbon-nanotube reinforced talons or biomechanical blades capable of cleanly piercing standard ballistic plating.',
    scaling: '+1 Strike and +2 Armor Piercing per 2 CP allocated.',
    cp: 5,
    isInherent: true
  },
  {
    id: 'spec-regenerative-surge',
    name: 'Rapid Cellular Regeneration',
    discipline: 'Entropy',
    subSkill: 'Order',
    time: 'Reaction',
    range: 'Self',
    area: 'Personal',
    duration: 'Instantaneous',
    resistance: 'None',
    damage: 'Heals 2d8+Sta Vitality',
    description: 'Triggered metabolic acceleration that rapidly knits severed flesh, closes bleed wounds, and purges toxic contaminants.',
    scaling: 'Can be triggered 1 additional time per encounter per 2 CP allocated.',
    cp: 5,
    isInherent: true
  },
  {
    id: 'spec-chameleon-shroud',
    name: 'Adaptive Optical Camouflage',
    discipline: 'Illusion',
    subSkill: 'Phantasm',
    time: '1 Action',
    range: 'Self',
    area: 'Personal',
    duration: '10 Minutes',
    resistance: 'Perception opposed',
    damage: '+6 Stealth / Concealment',
    description: 'Dynamic chromatophore skin or light-bending thermoptic skin weave that renders the persona nearly indistinguishable from their surroundings.',
    scaling: 'Grants full Invisibility while stationary.',
    cp: 5,
    isInherent: true
  },
  {
    id: 'spec-gravimetric-anchor',
    name: 'Gravimetric Density Anchor',
    discipline: 'Matter',
    subSkill: 'Transmutation',
    time: 'Reaction',
    range: 'Self',
    area: 'Personal',
    duration: '1 Minute',
    resistance: 'None',
    damage: 'Knockback Immunity + 4 DR',
    description: 'Locks molecular mass to the planetary gravity matrix, completely preventing knockback, forced movement, and trip maneuvers.',
    scaling: 'Grants +2 additional DR against explosive concussive damage.',
    cp: 5,
    isInherent: true
  }
];

// Unified catalog combining rich seed stats and the full 137 Omnicortex database
export const ALL_CATALOG_INVOCATIONS = (() => {
  const map = new Map();
  CANONICAL_INVOCATIONS.forEach(inv => {
    const resolved = resolveMetaSkillForInvocation(inv);
    map.set(inv.name.toLowerCase(), {
      ...inv,
      baseSkillId: inv.baseSkillId || resolved.baseSkillId,
      subSkill: inv.subSkill || resolved.subSkill,
      discipline: inv.discipline || resolved.discipline,
      cp: 1,
      powerType: 'invocation'
    });
  });

  DEFAULT_INVOCATIONS.forEach(inv => {
    const key = (inv.name || inv.title || '').toLowerCase();
    if (!map.has(key)) {
      const resolved = resolveMetaSkillForInvocation(inv);
      map.set(key, {
        id: inv.id,
        name: inv.name,
        discipline: inv.discipline || resolved.discipline,
        subSkill: inv.subSkill || resolved.subSkill,
        baseSkillId: inv.baseSkillId || resolved.baseSkillId,
        baseDC: inv.baseDC || 15,
        time: inv.time || inv.castingTime || '1 Action',
        range: inv.range || 'Touch',
        area: inv.area || 'Single Target',
        duration: inv.duration || 'Instantaneous',
        resistance: inv.resistance || inv.save || 'None',
        damage: inv.damage || 'Effect',
        description: inv.description || (inv.body ? (inv.body.split('\n\n')[1] || inv.body.slice(0, 140)) : 'Omnicortex reality manipulation formula.'),
        scaling: inv.scaling || '+1d6 per Invocation level.',
        cp: 1,
        powerType: 'invocation',
        recommended_species: Array.isArray(inv.recommended_species) ? inv.recommended_species : [],
        recommended_factions: Array.isArray(inv.recommended_factions) ? inv.recommended_factions : [],
        recommended_origins: Array.isArray(inv.recommended_origins) ? inv.recommended_origins : [],
        recommended_occupations: Array.isArray(inv.recommended_occupations) ? inv.recommended_occupations : [],
        keywords: inv.keywords || '',
        negative_keywords: inv.negative_keywords || ''
      });
    }
  });

  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
})();
