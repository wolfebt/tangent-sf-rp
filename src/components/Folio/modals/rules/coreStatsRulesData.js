export const CHALLENGE_RATINGS = [
  { dc: 10, label: 'Easy', desc: 'Routine professional tasks with minor pressure or mild distraction.', perceptionExample: 'Spotting prominent tracks in mud; hearing loud conversation in the next room' },
  { dc: 15, label: 'Moderate', desc: 'Standard professional challenge; demanding for untrained operators.', perceptionExample: 'Noticing a concealed tripwire; detecting nervous body language in a civilian' },
  { dc: 18, label: 'Challenging', desc: 'Complex problem or stressful combat situation requiring skill.', perceptionExample: 'Discerning residual arcane thermal signature; spotting a camouflaged sentry' },
  { dc: 20, label: 'Hard', desc: 'Significant hazard, masterwork obstacle, or high-tier opposition.', perceptionExample: 'Detecting an encrypted radio blip in static; reading an alien micro-expression' },
  { dc: 25, label: 'Extreme', desc: 'Legendary difficulty; nearly impossible without specialized training or traits.', perceptionExample: 'Spotting an active optical-camo cloaked assassin; finding a microscopic wiretap' },
  { dc: 30, label: 'Heroic', desc: 'Feats bordering on miracle; world-class or cinematic actions.', perceptionExample: 'Detecting a planar displacement microsecond before rift opens; sensing air pressure shift' },
  { dc: 35, label: 'Mythic', desc: 'Godlike or cosmic-scale endeavors pushing the boundaries of reality.', perceptionExample: 'Perceiving Progenitor hyper-spatial code strings interwoven with reality' }
];

export const SKILL_SYNERGIES = [
  { check: 'Might (STR)', skills: 'Athletics, Combat Maneuvers, Brawling', bonusDesc: 'Circumstance bonuses for high-leverage lifts, grappling large beasts, or breaching bulkheads.' },
  { check: 'Reflex (AGI)', skills: 'Acrobatics, Stealth, Piloting / Evasion', bonusDesc: 'Applies circumstance modifiers when diving clear of explosions, ship debris, or catching projectiles.' },
  { check: 'Fortitude (STA)', skills: 'Medicine, Survival, Biochemistry', bonusDesc: 'Allows physiological knowledge to bolster biological saves against toxins, radiation, and harsh weather.' },
  { check: 'Reason (INT)', skills: 'Language, Cryptography, Science, Technology', bonusDesc: 'Provides direct competence bonuses when decrypting alien ciphers, xeno-tech, or solving mechanisms.' },
  { check: 'Willpower (WIS)', skills: 'Attune, Mental Alertness, Insight', bonusDesc: 'Strengthens psychic mental defense screens against psionic intrusion, terror, panic, and mind control.' },
  { check: 'Etiquette (CHA)', skills: 'Diplomacy, Bluff, Streetwise, Subterfuge', bonusDesc: 'Enables nuanced reading of social etiquette, underworld codes, or high protocol to avert bloodshed.' }
];

export const LOCAL_DAMAGE_ROUTING_TIERS = [
  {
    type: 'Non-Lethal Damage',
    target: 'Vitality First',
    icon: '🥊',
    color: 'amber',
    summary: 'Pummeling, fatigue, exhaustion, stun attacks',
    description: 'Vitality acts as a buffer absorbing non-lethal harm. Only when Vitality is completely depleted (0) does excess non-lethal damage spill over into Health.'
  },
  {
    type: 'Lethal Damage',
    target: 'Health Direct',
    icon: '🗡️',
    color: 'rose',
    summary: 'Blades, ballistic fire, energy weapons, plasma, acid',
    description: 'Lethal damage reduces Health directly. If lethal damage exceeds current Health (reducing it to 0), any excess damage is applied to remaining Vitality.'
  },
  {
    type: 'Critical Hits',
    target: 'Direct Health Bypass',
    icon: '⚡',
    color: 'purple',
    summary: 'Natural 20s, critical exploits, pinpoint strikes',
    description: 'Critical strikes bypass the target\'s Vitality buffer entirely, inflicting direct lethal damage straight to Health. If the attack was non-lethal, it remains non-lethal, absorbing through Vitality first before overflowing into Health as lethal. Excess damage beyond 0 Health goes to Vitality.'
  },
  {
    type: 'Concussive Damage',
    target: '50/50 Split (Trauma)',
    icon: '💥',
    color: 'cyan',
    summary: 'Falls, shockwaves, vehicle collisions, explosions',
    description: 'Concussive trauma is dispersed across the entire body. If the persona attempts to reduce the damage, it is split 50/50 between Vitality and Health.'
  }
];

export const LOCAL_MORTALITY_STAGES = [
  {
    stage: '1. Buffered / Active',
    trigger: 'Health > 0 & Vitality > 0',
    status: 'Combat Effective',
    color: 'emerald',
    icon: '🛡️',
    details: 'The persona is fully conscious, functioning, and protected by their dual-track vitality buffer and stamina toughness.'
  },
  {
    stage: '2. Incapacitated',
    trigger: '0 Health (Vitality > 0)',
    status: 'Unconscious & Prone',
    color: 'amber',
    icon: '🛌',
    details: 'The persona falls unconscious immediately, drops anything held, and falls Prone. Crucially, they are NOT on the death clock because Vitality buffer still cushions them.'
  },
  {
    stage: '3. Death\'s Door',
    trigger: '0 Health AND 0 Vitality',
    status: 'Comatose (Death Clock Active)',
    color: 'rose',
    icon: '💀',
    details: 'Both tracks are zero. The persona enters a coma. The Death Clock starts with rounds equal to Stamina score (minimum 1 round). Medical aid or healing is urgently required.'
  },
  {
    stage: '4. Deceased',
    trigger: 'Death Clock Reaches 0 / Massive Damage',
    status: 'Permanently Dead',
    color: 'red',
    icon: '⚰️',
    details: 'The biological life or artificial core has expired. Return requires high-tier Metaphysics or TL5 tech, incurring "The High Cost of Dying" (-All Karma, -5 AP Debt).'
  }
];

export const KARMA_ACTIONS = [
  {
    id: 'i-got-this',
    name: '"I Got This"',
    cost: '1 Karma',
    timing: 'Declare BEFORE making the roll',
    scope: 'Any single dice roll (Ability, Skill, Attack, Save, Damage)',
    summary: 'Gain Advantage on the roll (roll twice, take the higher result).',
    description: 'Allows players to gain an advantage on any single roll. Must declare before making the roll. Can be used on ability checks, skill checks, attack rolls, saving throws, and damage rolls.',
    tag: 'Roll Advantage',
    color: 'emerald'
  },
  {
    id: 'not-what-i-meant',
    name: '"Not What I Meant"',
    cost: '1 Karma',
    timing: 'Declare IMMEDIATELY AFTER initial roll',
    scope: 'Ability Checks and non-combat Skill Checks only',
    summary: 'Reroll the failed check. Must accept 2nd result even if worse.',
    description: 'Allows a player to reroll an Ability Check or non-combat Skill Check. Excludes attack rolls, damage rolls, and combat-specific rolls. The second roll\'s result must be accepted.',
    tag: 'Reroll Check',
    color: 'amber'
  },
  {
    id: 'shake-it-off',
    name: '"Shake it Off"',
    cost: '1 Karma',
    timing: 'Anytime while afflicted with a temporary condition',
    scope: 'Temporary conditions with severity stages (Poisoned, Stunned, Blinded)',
    summary: 'Reduce condition severity by one stage (e.g., Major to Minor).',
    description: 'Allows personas to reduce the severity of temporary conditions affecting them by one stage (e.g., Major Poisoning to Minor Poisoning).',
    tag: 'Condition Relief',
    color: 'cyan'
  },
  {
    id: 'second-wind',
    name: '"Second Wind"',
    cost: '1 Karma + 1 Full Minute of Focus',
    timing: '1 minute out of immediate combat / quiet focus',
    scope: 'Refreshes limited-use daily abilities or features without taking a Light Rest',
    summary: 'Bypasses the need for a Light Rest; instantly refreshes spent daily powers.',
    description: 'Allows a persona to quickly refresh their abilities and resources, bypassing the need for a Light Rest downtime period through sheer focus.',
    tag: 'Instant Recovery',
    color: 'blue'
  },
  {
    id: 'so-mote-it-be',
    name: '"So Mote it Be"',
    cost: '1 Karma',
    timing: 'Declare SIMULTANEOUSLY with metaphysical skill or feature',
    scope: 'Metaphysics users (Arcane, Psi, Supernatural forces)',
    summary: 'Boosts metaphysical check potency (range, duration, damage) or activates a Karma Feature.',
    description: 'Interacts with metaphysical abilities, enhancing their power, expanding range or duration, or triggering special discipline Karma Features.',
    tag: 'Metaphysics Boost',
    color: 'purple'
  },
  {
    id: 'by-will-alone',
    name: '"By Will Alone"',
    cost: '1 Karma',
    timing: 'When facing an insurmountable mental or physical obstacle',
    scope: 'Narrative exertion or resisting fatal catastrophic effects',
    summary: 'Push physical/mental limits beyond mortal capacity or auto-succeed DC ≤ 15 check.',
    description: 'Allows a persona to push their physiological or psychic boundaries to survive impossible odds or automatically succeed at an essential routine check under extreme pressure.',
    tag: 'Heroic Resolve',
    color: 'rose'
  }
];

export const ADVANCEMENT_COSTS = [
  {
    category: 'Skills & Proficiencies',
    items: [
      { name: 'Skill Rank (+1)', cost: '1 AP', increment: 'Max +1 per award', desc: 'Increases the skill score by +1. Must adhere to the Increment Rule.' },
      { name: 'Skill Specialization (+1)', cost: '1 AP', increment: 'Max +1 per award', desc: 'Specialized focus in a specific weapon, craft, tool, or lore domain.' },
      { name: 'Attribute Check / Save (+1)', cost: '1 AP', increment: 'Max +1 per award', desc: 'Increases saving throw or passive attribute check modifier.' }
    ]
  },
  {
    category: 'Vitals & Survivability',
    items: [
      { name: 'Bonus Vitality (+5 Pool)', cost: '1 AP', increment: 'Max +5 per award', desc: 'Adds +5 points to the kinetic / energy Vitality shield buffer.' },
      { name: 'Bonus Health (+5 Pool)', cost: '1 AP', increment: 'Max +5 per award', desc: 'Adds +5 points to the biological / lethal Health life-force pool.' }
    ]
  },
  {
    category: 'Attributes & Features',
    items: [
      { name: 'Primary Attribute (+1)', cost: '5 AP', increment: 'Max +1 per award', desc: 'Permanently increases Strength, Agility, Intellect, etc. Represents intense conditioning.' },
      { name: 'Feature', cost: '2 – 3 AP', increment: '1 Feature per award', desc: 'Acquires a new combat trait, scientific specialty, or racial/background feature.' }
    ]
  },
  {
    category: 'Powers & Metaphysics',
    items: [
      { name: 'Special Ability', cost: '5 AP', increment: '1 Ability per award', desc: 'Unlocks a specialized biological, cybernetic, or racial special ability.' },
      { name: 'Awakened Discipline', cost: '5 AP', increment: '1 Discipline per award', desc: 'Awakens a new psychic or metaphysical school of discipline.' },
      { name: 'Invocation / Power', cost: '1 – 3 AP', increment: '1 Invocation per award', desc: 'Acquires an individual psychic or metaphysical invocation within an awakened school.' }
    ]
  }
];

export const ESSENCE_COST_SCALE = [
  { difficulty: 'Very Easy', dc: 5, essenceCost: 0, context: 'Safe sanctuaries, laboratory cleanrooms, sanctums, quiet meditation' },
  { difficulty: 'Easy', dc: 10, essenceCost: 0, context: 'Casual travel, non-hostile wilderness, relaxed routine operations' },
  { difficulty: 'Average', dc: 15, essenceCost: 1, context: 'Active firefights, vigorous movement, hostile tactical combat (The Combat Tax)' },
  { difficulty: 'Difficult', dc: 20, essenceCost: 2, context: 'Uncontrolled freefalls, burning vehicle crashes, severe disorientation' },
  { difficulty: 'Very Difficult', dc: 25, essenceCost: 3, context: 'Planetary seismic rifts, high-intensity plasma storms, psychic shockwaves' },
  { difficulty: 'Nearly Impossible', dc: 30, essenceCost: 4, context: 'Global atmospheric warping, dimensional reality restructuring' },
  { difficulty: 'Miraculous', dc: 35, essenceCost: 5, context: 'Progenitor cosmic interactions and mythic timeline alteration' }
];

export const SITUATIONAL_PERCEPTION_MODIFIERS = [
  { condition: 'Dim Light / Partial Concealment', mod: '-2', type: 'Penalty', desc: 'Shadows, fog, heavy rain, or foliage obscuring vision' },
  { condition: 'Pitch Darkness / Thick Smoke', mod: '-5', type: 'Severe Penalty', desc: 'Zero ambient light; requires thermal, night vision, or attune senses' },
  { condition: 'Target in Active Stealth', mod: 'Opposed', type: 'Contest', desc: 'Perception check opposed by target\'s Agility + Stealth roll' },
  { condition: 'Extreme Range (>100m)', mod: '-2 / bracket', type: 'Distance', desc: 'Each additional 100 meters imposes cumulative -2 without optical magnification' },
  { condition: 'Sensory Overload / Flashbang', mod: '-4', type: 'Disorientation', desc: 'Sudden high-decibel or blinding flash disorients for 1d4 rounds' },
  { condition: 'Elevated Vantage / Macro-Sensors', mod: '+2 to +4', type: 'Circumstance Bonus', desc: 'High ground, sensor telemetry drone feed, or high-ground optical array' }
];

// ═══════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
