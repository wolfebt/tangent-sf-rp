/**
 * Canonical 100 Archetypes for Tangent Science Fantasy Roleplaying Game (SFF RPG)
 * Auto-generated from src/data/omnicortex/archetypes/ (1.02 ARCHETYPES.md)
 * Chassis Allocation Formula: 80 CP (+3 Primary, +2 Secondary, 4 Trained + 6 Novice skills, Signature Traits @ 1 CP)
 */

export const ARCHETYPE_SPHERES = [
  {
    "id": "sentinels",
    "name": "Sentinels (The Stabilizers)",
    "focus": "Logistics, Protection, Tradition, and Economy",
    "description": "Sentinels are the foundation. They ensure the group survives, supplies are managed, and the line is held. They are the defenders, the providers, and the heavy infantry."
  },
  {
    "id": "operatives",
    "name": "Operatives (The Artisans)",
    "focus": "Action, Adaptability, Performance, and Risk",
    "description": "Operatives are the doers. They thrive on adrenaline, skill mastery, and manipulating the physical world. They are the rogues, pilots, and entertainers."
  },
  {
    "id": "visionaries",
    "name": "Visionaries (The Idealists)",
    "focus": "Identity, Meaning, Connection, and Influence",
    "description": "Visionaries are the soul of the party. They focus on the big picture, social harmony, and the metaphysical connection between beings. They are the leaders, the diplomats, and the mystics."
  },
  {
    "id": "savants",
    "name": "Savants (The Rationals)",
    "focus": "Competence, Knowledge, Systems, and Strategy",
    "description": "Savants are the brains of the operation. They solve puzzles, build tech, plan heists, and wield magic as a science."
  }
];

export const ARCHETYPE_SCALING_RULES = {
  "tier1": {
    "title": "NPC Tier 1 (Novice / Minion)",
    "health": 25,
    "vitality": 25,
    "attackRoll": "2d10 + 3 (Primary Attribute)",
    "defense": "11 + Secondary Attribute",
    "derivedSaves": "+2",
    "signatureFeatures": "1 basic Signature Trait passive effect only.",
    "signatureTraits": "1 basic Signature Trait passive effect only."
  },
  "tier2": {
    "title": "NPC Tier 2 (Veteran / Professional)",
    "health": 50,
    "vitality": 50,
    "attackRoll": "2d10 + 5 (Primary Attribute + 2)",
    "defense": "13 + Secondary Attribute",
    "derivedSaves": "+4",
    "signatureFeatures": "1 active Signature Trait, used once per combat.",
    "signatureTraits": "1 active Signature Trait, used once per combat."
  },
  "tier3": {
    "title": "NPC Tier 3 (Master / Boss)",
    "health": 100,
    "vitality": 100,
    "attackRoll": "2d10 + 8 (Primary Attribute + 5)",
    "defense": "15 + Secondary Attribute",
    "derivedSaves": "+7",
    "signatureFeatures": "2 Signature Traits, fully active.",
    "signatureTraits": "2 Signature Traits, fully active."
  },
  "tier4": {
    "title": "NPC Tier 4 (Pinnacle / Legendary)",
    "health": 200,
    "vitality": 200,
    "attackRoll": "2d10 + 12 (Primary Attribute + 8)",
    "defense": "18 + Secondary Attribute",
    "derivedSaves": "+10",
    "signatureFeatures": "3 Signature Traits, fully active, can spend 1 action to recharge.",
    "signatureTraits": "3 Signature Traits, fully active, can spend 1 action to recharge."
  }
};

export const DEFAULT_ARCHETYPES = [
  {
    "id": "archetype-armorer",
    "name": "The Armorer",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "The specialist who crafts and maintains the protective shells that preserve life in high-threat zones.",
    "flavor": "You provide the safety that makes heroism possible. You know every weak point in a chest plate and every bypass in a shield generator. Without your craft, the team is just target practice.",
    "quote": "\"Flesh is soft. Let me give you something harder.\"",
    "core_concept": "Crafter / Support / Defense",
    "recommended_occupations": [
      "Builder",
      "Soldier"
    ],
    "recommended_origins": [
      "Industrial",
      "Urban",
      "Militaristic"
    ],
    "recommended_factions": [
      "Impyrium Dominion",
      "Dracon Dynasty",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Strength",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Vocation (Armorer)",
      "Vocation (Engineer)",
      "Knowledge (Technology)",
      "Knowledge (Appraisal)"
    ],
    "signature_features": [
      "Master Craftsman",
      "Crafter's Insight"
    ],
    "tactical_role": "Repairing armor in the field, identifying equipment vulnerabilities, maximizing party DR",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The specialist who crafts and maintains the protective shells that preserve life in high-threat zones.\n\n*You provide the safety that makes heroism possible. You know every weak point in a chest plate and every bypass in a shield generator. Without your craft, the team is just target practice.*\n\n_\"Flesh is soft. Let me give you something harder.\"_",
    "keywords": "armorer, sentinel, defender, stability, order, crafter, support",
    "negative_keywords": "fragile, unarmored, timid, evasive-sniper, mindless-brute",
    "signature_traits": [
      "Master Craftsman",
      "Crafter's Insight"
    ],
    "traits": [
      "Master Craftsman",
      "Crafter's Insight"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Armorer [Archetype 21 of 100]\n\nThe specialist who crafts and maintains the protective shells that preserve life in high-threat zones.\n\n*You provide the safety that makes heroism possible. You know every weak point in a chest plate and every bypass in a shield generator. Without your craft, the team is just target practice.*\n\n> *\"Flesh is soft. Let me give you something harder.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Crafter / Support / Defense\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Vocation (Armorer), Vocation (Engineer), Knowledge (Technology), Knowledge (Appraisal)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Weaponsmith), Athletics, Knowledge (Physics), Vocation (Mechanic), Knowledge (Trade), Defense\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Master Craftsman, Crafter's Insight\n- **Recommended Occupations:** Builder, Soldier\n- **Recommended Origins:** Industrial, Urban, Militaristic\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Repairing armor in the field, identifying equipment vulnerabilities, maximizing party DR\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Master Craftsman (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Chosen Crafting Vocation 6\n- **Classification:** Skill\n- **Benefit / Effect:** Roll crafting and masterwork fabrication checks with Advantage (+2 Mastercrafting CR ceiling).\n\n### Crafter's Insight (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Identify structural armor seams; attacks ignore 5 points of target Armor DR (+5 Weapon Penetration).",
    "full_text": "# The Armorer [Archetype 21 of 100]\n\nThe specialist who crafts and maintains the protective shells that preserve life in high-threat zones.\n\n*You provide the safety that makes heroism possible. You know every weak point in a chest plate and every bypass in a shield generator. Without your craft, the team is just target practice.*\n\n> *\"Flesh is soft. Let me give you something harder.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Crafter / Support / Defense\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Vocation (Armorer), Vocation (Engineer), Knowledge (Technology), Knowledge (Appraisal)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Weaponsmith), Athletics, Knowledge (Physics), Vocation (Mechanic), Knowledge (Trade), Defense\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Master Craftsman, Crafter's Insight\n- **Recommended Occupations:** Builder, Soldier\n- **Recommended Origins:** Industrial, Urban, Militaristic\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Repairing armor in the field, identifying equipment vulnerabilities, maximizing party DR\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Master Craftsman (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Chosen Crafting Vocation 6\n- **Classification:** Skill\n- **Benefit / Effect:** Roll crafting and masterwork fabrication checks with Advantage (+2 Mastercrafting CR ceiling).\n\n### Crafter's Insight (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Identify structural armor seams; attacks ignore 5 points of target Armor DR (+5 Weapon Penetration).",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Draconian (Scaled Aeld)",
      "Draconic Human"
    ],
    "recommended_skills": [
      "Armorer",
      "Engineer",
      "Technology",
      "Appraisal"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Impyrium (Forge Masters)",
      "Dynasty (Smiths)"
    ],
    "v6_id": "archetype_the_armorer",
    "archetype_number": 21,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Weaponsmith)",
      "Athletics",
      "Knowledge (Physics)",
      "Vocation (Mechanic)",
      "Knowledge (Trade)",
      "Defense"
    ],
    "signature_features_detail": [
      {
        "name": "Master Craftsman",
        "prerequisite": "Chosen Crafting Vocation 6",
        "benefit": "Roll crafting and masterwork fabrication checks with Advantage (+2 Mastercrafting CR ceiling).",
        "notes": "Skill"
      },
      {
        "name": "Crafter's Insight",
        "prerequisite": "Intellect 1",
        "benefit": "Identify structural armor seams; attacks ignore 5 points of target Armor DR (+5 Weapon Penetration).",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-bailiff",
    "name": "The Bailiff",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "The officer of the court and enforcer of civil law, ensuring that order is maintained within the halls of justice.",
    "flavor": "You are the shadow of the judge. You maintain the dignity of the law through physical presence and unwavering authority. You ensure that even the most chaotic elements respect the proceedings.",
    "quote": "\"The Court will have order. One way or another.\"",
    "core_concept": "Law Enforcement / Control / Tank",
    "recommended_occupations": [
      "Agent",
      "Citizen"
    ],
    "recommended_origins": [
      "Urban",
      "Militaristic",
      "Colony"
    ],
    "recommended_factions": [
      "The Ascendancy",
      "Impyrium Dominion",
      "The Entari Combine"
    ],
    "primary_attribute": "Strength",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Strength (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Investigation)",
      "Vocation (Constable)",
      "Intimidate",
      "Melee"
    ],
    "signature_features": [
      "Law Enforcement Training",
      "Authority Figure"
    ],
    "tactical_role": "Grappling and subduing targets, protecting VIPs, enforcing social order",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The officer of the court and enforcer of civil law, ensuring that order is maintained within the halls of justice.\n\n*You are the shadow of the judge. You maintain the dignity of the law through physical presence and unwavering authority. You ensure that even the most chaotic elements respect the proceedings.*\n\n_\"The Court will have order. One way or another.\"_",
    "keywords": "bailiff, sentinel, defender, stability, order, law enforcement, control",
    "negative_keywords": "fragile, unarmored, timid, evasive-sniper, chaotic-anarchist",
    "signature_traits": [
      "Law Enforcement Training",
      "Authority Figure"
    ],
    "traits": [
      "Law Enforcement Training",
      "Authority Figure"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Bailiff [Archetype 23 of 100]\n\nThe officer of the court and enforcer of civil law, ensuring that order is maintained within the halls of justice.\n\n*You are the shadow of the judge. You maintain the dignity of the law through physical presence and unwavering authority. You ensure that even the most chaotic elements respect the proceedings.*\n\n> *\"The Court will have order. One way or another.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Law Enforcement / Control / Tank\n- **Key Attributes (25 CP):** Strength (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Investigation), Vocation (Constable), Intimidate, Melee\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Culture — Law Specialty), Insight, Athletics, Streetwise, Alertness, Unarmed\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Law Enforcement Training, Authority Figure\n- **Recommended Occupations:** Agent, Citizen\n- **Recommended Origins:** Urban, Militaristic, Colony\n- **Recommended Factions:** The Ascendancy, Impyrium Dominion, The Entari Combine\n- **Tactical Role:** Grappling and subduing targets, protecting VIPs, enforcing social order\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Law Enforcement Training (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Roll Streetwise and Knowledge (Investigation) canvassing checks with Advantage in civilized settlements.\n\n### Authority Figure (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** +2 on Intimidate and Diplomacy checks against lower-Tier NPCs.",
    "full_text": "# The Bailiff [Archetype 23 of 100]\n\nThe officer of the court and enforcer of civil law, ensuring that order is maintained within the halls of justice.\n\n*You are the shadow of the judge. You maintain the dignity of the law through physical presence and unwavering authority. You ensure that even the most chaotic elements respect the proceedings.*\n\n> *\"The Court will have order. One way or another.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Law Enforcement / Control / Tank\n- **Key Attributes (25 CP):** Strength (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Investigation), Vocation (Constable), Intimidate, Melee\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Culture — Law Specialty), Insight, Athletics, Streetwise, Alertness, Unarmed\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Law Enforcement Training, Authority Figure\n- **Recommended Occupations:** Agent, Citizen\n- **Recommended Origins:** Urban, Militaristic, Colony\n- **Recommended Factions:** The Ascendancy, Impyrium Dominion, The Entari Combine\n- **Tactical Role:** Grappling and subduing targets, protecting VIPs, enforcing social order\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Law Enforcement Training (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Roll Streetwise and Knowledge (Investigation) canvassing checks with Advantage in civilized settlements.\n\n### Authority Figure (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** +2 on Intimidate and Diplomacy checks against lower-Tier NPCs.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Investigation",
      "Constable",
      "Intimidate",
      "Melee"
    ],
    "recommended_features": [
      "skill-silver-tongue",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Ascendancy (Judiciaries)",
      "Impyrium (Legalists)"
    ],
    "v6_id": "archetype_the_bailiff",
    "archetype_number": 23,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Culture — Law Specialty)",
      "Insight",
      "Athletics",
      "Streetwise",
      "Alertness",
      "Unarmed"
    ],
    "signature_features_detail": [
      {
        "name": "Law Enforcement Training",
        "prerequisite": "Intellect 1",
        "benefit": "Roll Streetwise and Knowledge (Investigation) canvassing checks with Advantage in civilized settlements.",
        "notes": "Skill"
      },
      {
        "name": "Authority Figure",
        "prerequisite": "Charisma 1",
        "benefit": "+2 on Intimidate and Diplomacy checks against lower-Tier NPCs.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-beast-handler",
    "name": "The Beast-handler",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "The rugged specialist who trains and directs animals and xeno-fauna for work and war.",
    "flavor": "You understand the wild mind. You forge bonds with creatures that others view as monsters, turning their primal instincts into tactical assets. Your pack is your family and your weapon.",
    "quote": "\"They aren't pets. They're partners.\"",
    "core_concept": "Pet Master / Utility / Scout",
    "recommended_occupations": [
      "Scout",
      "Drifter"
    ],
    "recommended_origins": [
      "Agricultural",
      "Hostile",
      "Colony"
    ],
    "recommended_factions": [
      "Auluran Clans",
      "The Outworlds",
      "Coalition of Independent Worlds"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Vocation (Handler)",
      "Knowledge (Survival)",
      "Athletics",
      "Insight"
    ],
    "signature_features": [
      "Animal Affinity",
      "Spirit Walker"
    ],
    "tactical_role": "Directing animal allies in combat, tracking with biological aids, navigating wilderness",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The rugged specialist who trains and directs animals and xeno-fauna for work and war.\n\n*You understand the wild mind. You forge bonds with creatures that others view as monsters, turning their primal instincts into tactical assets. Your pack is your family and your weapon.*\n\n_\"They aren't pets. They're partners.\"_",
    "keywords": "beast-handler, sentinel, defender, stability, order, pet master, utility",
    "negative_keywords": "chaotic-anarchist, unreliable, reckless-gambler",
    "signature_traits": [
      "Animal Affinity",
      "Spirit Walker"
    ],
    "traits": [
      "Animal Affinity",
      "Spirit Walker"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Beast-handler [Archetype 25 of 100]\n\nThe rugged specialist who trains and directs animals and xeno-fauna for work and war.\n\n*You understand the wild mind. You forge bonds with creatures that others view as monsters, turning their primal instincts into tactical assets. Your pack is your family and your weapon.*\n\n> *\"They aren't pets. They're partners.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Pet Master / Utility / Scout\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Vocation (Handler), Knowledge (Survival), Athletics, Insight\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Alertness, Knowledge (Medicine), Knowledge (Nature), Stealth, Intimidate, Ranged or Melee\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Animal Affinity, Spirit Walker\n- **Recommended Occupations:** Scout, Drifter\n- **Recommended Origins:** Agricultural, Hostile, Colony\n- **Recommended Factions:** Auluran Clans, The Outworlds, Coalition of Independent Worlds\n- **Tactical Role:** Directing animal allies in combat, tracking with biological aids, navigating wilderness\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Animal Affinity (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** +4 to Vocation (Handler) and Knowledge (Survival) checks to calm, handle, or direct beasts.\n\n### Spirit Walker (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** 1 Minor Action (1 Essence, 0 KP per LAW-20): attune senses to perceive ethereal, dimensional, and psionic resonance signatures within 60 ft (20 m) for 1 scene.",
    "full_text": "# The Beast-handler [Archetype 25 of 100]\n\nThe rugged specialist who trains and directs animals and xeno-fauna for work and war.\n\n*You understand the wild mind. You forge bonds with creatures that others view as monsters, turning their primal instincts into tactical assets. Your pack is your family and your weapon.*\n\n> *\"They aren't pets. They're partners.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Pet Master / Utility / Scout\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Vocation (Handler), Knowledge (Survival), Athletics, Insight\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Alertness, Knowledge (Medicine), Knowledge (Nature), Stealth, Intimidate, Ranged or Melee\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Animal Affinity, Spirit Walker\n- **Recommended Occupations:** Scout, Drifter\n- **Recommended Origins:** Agricultural, Hostile, Colony\n- **Recommended Factions:** Auluran Clans, The Outworlds, Coalition of Independent Worlds\n- **Tactical Role:** Directing animal allies in combat, tracking with biological aids, navigating wilderness\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Animal Affinity (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** +4 to Vocation (Handler) and Knowledge (Survival) checks to calm, handle, or direct beasts.\n\n### Spirit Walker (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** 1 Minor Action (1 Essence, 0 KP per LAW-20): attune senses to perceive ethereal, dimensional, and psionic resonance signatures within 60 ft (20 m) for 1 scene.",
    "recommended_species": [
      "Human (Base)",
      "Dar (Auluran Hunter)",
      "Vajar (Wilder)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Handler",
      "Survival",
      "Athletics",
      "Insight"
    ],
    "recommended_features": [
      "skill-animal-affinity",
      "combat-combat-expertise",
      "general-tough",
      "combat-weapon-focus"
    ],
    "faction_subdivisions": [
      "Auluran (Graa Handlers)",
      "Outworlds (Wranglers)"
    ],
    "v6_id": "archetype_the_beast_handler",
    "archetype_number": 25,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Alertness",
      "Knowledge (Medicine)",
      "Knowledge (Nature)",
      "Stealth",
      "Intimidate",
      "Ranged or Melee"
    ],
    "signature_features_detail": [
      {
        "name": "Animal Affinity",
        "prerequisite": "Charisma 1",
        "benefit": "+4 to Vocation (Handler) and Knowledge (Survival) checks to calm, handle, or direct beasts.",
        "notes": "General"
      },
      {
        "name": "Spirit Walker",
        "prerequisite": "Wisdom 2, Awakened",
        "benefit": "1 Minor Action (1 Essence, 0 KP per LAW-20): attune senses to perceive ethereal, dimensional, and psionic resonance signatures within 60 ft (20 m) for 1 scene.",
        "notes": "Special"
      }
    ]
  },
  {
    "id": "archetype-broker",
    "name": "The Broker",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "Travels space lanes buying and selling. Keen eye for value and negotiation.",
    "flavor": "You keep the galaxy moving. You know the value of everything, from a crate of ore to a secret. You turn risks into rewards, navigating trade routes and social circles to ensure your crew always turns a profit.",
    "quote": "\"Everything is negotiable. Even loyalty.\"",
    "core_concept": "Economy / Logistics / Face",
    "recommended_occupations": [
      "Merchant",
      "Drifter"
    ],
    "recommended_origins": [
      "Urban",
      "Spacer",
      "Colony"
    ],
    "recommended_factions": [
      "The Entari Combine",
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Alterian Enclave"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Intellect",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Diplomacy",
      "Insight",
      "Vocation (Broker)",
      "Barter"
    ],
    "signature_features": [
      "Market Savvy",
      "Resourceful"
    ],
    "tactical_role": "Funding the party, acquiring rare gear, transport logistics",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Travels space lanes buying and selling. Keen eye for value and negotiation.\n\n*You keep the galaxy moving. You know the value of everything, from a crate of ore to a secret. You turn risks into rewards, navigating trade routes and social circles to ensure your crew always turns a profit.*\n\n_\"Everything is negotiable. Even loyalty.\"_",
    "keywords": "broker, sentinel, defender, stability, order, economy, logistics",
    "negative_keywords": "mindless-brute, reckless, illiterate, chaotic-anarchist, unreliable",
    "signature_traits": [
      "Market Savvy",
      "Resourceful"
    ],
    "traits": [
      "Market Savvy",
      "Resourceful"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Broker [Archetype 09 of 100]\n\nTravels space lanes buying and selling. Keen eye for value and negotiation.\n\n*You keep the galaxy moving. You know the value of everything, from a crate of ore to a secret. You turn risks into rewards, navigating trade routes and social circles to ensure your crew always turns a profit.*\n\n> *\"Everything is negotiable. Even loyalty.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Economy / Logistics / Face\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Insight, Vocation (Broker), Barter\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Bluff, Knowledge (Appraisal), Knowledge (Trade), Vocation (Administrator), Knowledge (Culture), Knowledge (Navigation)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Market Savvy, Resourceful\n- **Recommended Occupations:** Merchant, Drifter\n- **Recommended Origins:** Urban, Spacer, Colony\n- **Recommended Factions:** The Entari Combine, Incorporated Planetary Syndication (The Syndicate), The Alterian Enclave\n- **Tactical Role:** Funding the party, acquiring rare gear, transport logistics\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Market Savvy (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Reduce purchase Wealth CR by 2 when acquiring general civilian and trade goods.\n\n### Resourceful (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** General\n- **Benefit / Effect:** Spend 10 minutes scavenging destroyed constructs, vehicles, or mecha to recover 1 + Vocation (Salvager or Mechanic) Skill Stage (minimum 2) usable component units or power cells.",
    "full_text": "# The Broker [Archetype 09 of 100]\n\nTravels space lanes buying and selling. Keen eye for value and negotiation.\n\n*You keep the galaxy moving. You know the value of everything, from a crate of ore to a secret. You turn risks into rewards, navigating trade routes and social circles to ensure your crew always turns a profit.*\n\n> *\"Everything is negotiable. Even loyalty.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Economy / Logistics / Face\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Insight, Vocation (Broker), Barter\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Bluff, Knowledge (Appraisal), Knowledge (Trade), Vocation (Administrator), Knowledge (Culture), Knowledge (Navigation)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Market Savvy, Resourceful\n- **Recommended Occupations:** Merchant, Drifter\n- **Recommended Origins:** Urban, Spacer, Colony\n- **Recommended Factions:** The Entari Combine, Incorporated Planetary Syndication (The Syndicate), The Alterian Enclave\n- **Tactical Role:** Funding the party, acquiring rare gear, transport logistics\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Market Savvy (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Reduce purchase Wealth CR by 2 when acquiring general civilian and trade goods.\n\n### Resourceful (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** General\n- **Benefit / Effect:** Spend 10 minutes scavenging destroyed constructs, vehicles, or mecha to recover 1 + Vocation (Salvager or Mechanic) Skill Stage (minimum 2) usable component units or power cells.",
    "recommended_species": [
      "Human (Base)",
      "Alterian",
      "Sigal",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Diplomacy",
      "Insight",
      "Broker",
      "Barter"
    ],
    "recommended_features": [
      "skill-silver-tongue",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Entari Combine (Merchants)",
      "Syndicate (Traders)"
    ],
    "v6_id": "archetype_the_broker",
    "archetype_number": 9,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Bluff",
      "Knowledge (Appraisal)",
      "Knowledge (Trade)",
      "Vocation (Administrator)",
      "Knowledge (Culture)",
      "Knowledge (Navigation)"
    ],
    "signature_features_detail": [
      {
        "name": "Market Savvy",
        "prerequisite": "Charisma 1",
        "benefit": "Reduce purchase Wealth CR by 2 when acquiring general civilian and trade goods.",
        "notes": "General"
      },
      {
        "name": "Resourceful",
        "prerequisite": "Intellect 1",
        "benefit": "Spend 10 minutes scavenging destroyed constructs, vehicles, or mecha to recover 1 + Vocation (Salvager or Mechanic) Skill Stage (minimum 2) usable component units or power cells.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-bureaucrat",
    "name": "The Bureaucrat",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "The skilled administrator who ensures the smooth operation of departments or territories. They navigate red tape like a labyrinth runner.",
    "flavor": "You are the grease in the gears of civilization. While others fight with guns or magic, you fight with logistics, ensuring the team has funding, permits, and a safe harbor. Without you, they are just vagrants; with you, they are an organization.",
    "quote": "\"Amateurs talk strategy. Professionals talk logistics. Now sign here.\"",
    "core_concept": "Logistics / Support / Social Tank",
    "recommended_occupations": [
      "Citizen",
      "Representative"
    ],
    "recommended_origins": [
      "Urban",
      "Colony",
      "Industrial"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "Impyrium Dominion",
      "The Entari Combine"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Charisma",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Diplomacy",
      "Knowledge (History)",
      "Insight",
      "Vocation (Administrator)"
    ],
    "signature_features": [
      "Bureaucratic Efficiency",
      "Master Negotiator"
    ],
    "tactical_role": "Secure resources, bypass legal hurdles, manage team logistics",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The skilled administrator who ensures the smooth operation of departments or territories. They navigate red tape like a labyrinth runner.\n\n*You are the grease in the gears of civilization. While others fight with guns or magic, you fight with logistics, ensuring the team has funding, permits, and a safe harbor. Without you, they are just vagrants; with you, they are an organization.*\n\n_\"Amateurs talk strategy. Professionals talk logistics. Now sign here.\"_",
    "keywords": "bureaucrat, sentinel, defender, stability, order, logistics, support",
    "negative_keywords": "mindless-brute, reckless, illiterate, chaotic-anarchist, unreliable",
    "signature_traits": [
      "Bureaucratic Efficiency",
      "Master Negotiator"
    ],
    "traits": [
      "Bureaucratic Efficiency",
      "Master Negotiator"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Bureaucrat [Archetype 01 of 100]\n\nThe skilled administrator who ensures the smooth operation of departments or territories. They navigate red tape like a labyrinth runner.\n\n*You are the grease in the gears of civilization. While others fight with guns or magic, you fight with logistics, ensuring the team has funding, permits, and a safe harbor. Without you, they are just vagrants; with you, they are an organization.*\n\n> *\"Amateurs talk strategy. Professionals talk logistics. Now sign here.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Logistics / Support / Social Tank\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Knowledge (History), Insight, Vocation (Administrator)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Culture), Knowledge (Investigation), Streetwise, Knowledge (Computers), Knowledge (Business), Knowledge (Logistics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Bureaucratic Efficiency, Master Negotiator\n- **Recommended Occupations:** Citizen, Representative\n- **Recommended Origins:** Urban, Colony, Industrial\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), Impyrium Dominion, The Entari Combine\n- **Tactical Role:** Secure resources, bypass legal hurdles, manage team logistics\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Bureaucratic Efficiency (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Vocation (Administrator) 1\n- **Classification:** General\n- **Benefit / Effect:** Reduce requisition/permit Wealth CR by 5 and recover 15% of liquid Credits spent on mission gear or repairs at mission end. (See Section III.1.)\n\n### Master Negotiator (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Spend 1 KP (mundane social Karma) on a successful Diplomacy or Barter check to shift an NPC's attitude by 2 steps instead of 1.",
    "full_text": "# The Bureaucrat [Archetype 01 of 100]\n\nThe skilled administrator who ensures the smooth operation of departments or territories. They navigate red tape like a labyrinth runner.\n\n*You are the grease in the gears of civilization. While others fight with guns or magic, you fight with logistics, ensuring the team has funding, permits, and a safe harbor. Without you, they are just vagrants; with you, they are an organization.*\n\n> *\"Amateurs talk strategy. Professionals talk logistics. Now sign here.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Logistics / Support / Social Tank\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Knowledge (History), Insight, Vocation (Administrator)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Culture), Knowledge (Investigation), Streetwise, Knowledge (Computers), Knowledge (Business), Knowledge (Logistics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Bureaucratic Efficiency, Master Negotiator\n- **Recommended Occupations:** Citizen, Representative\n- **Recommended Origins:** Urban, Colony, Industrial\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), Impyrium Dominion, The Entari Combine\n- **Tactical Role:** Secure resources, bypass legal hurdles, manage team logistics\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Bureaucratic Efficiency (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Vocation (Administrator) 1\n- **Classification:** General\n- **Benefit / Effect:** Reduce requisition/permit Wealth CR by 5 and recover 15% of liquid Credits spent on mission gear or repairs at mission end. (See Section III.1.)\n\n### Master Negotiator (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Spend 1 KP (mundane social Karma) on a successful Diplomacy or Barter check to shift an NPC's attitude by 2 steps instead of 1.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Diplomacy",
      "History",
      "Insight",
      "Administrator"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Middle Management)",
      "Impyrium (Administration)"
    ],
    "v6_id": "archetype_the_bureaucrat",
    "archetype_number": 1,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Culture)",
      "Knowledge (Investigation)",
      "Streetwise",
      "Knowledge (Computers)",
      "Knowledge (Business)",
      "Knowledge (Logistics)"
    ],
    "signature_features_detail": [
      {
        "name": "Bureaucratic Efficiency",
        "prerequisite": "Vocation (Administrator) 1",
        "benefit": "Reduce requisition/permit Wealth CR by 5 and recover 15% of liquid Credits spent on mission gear or repairs at mission end. (See Section III.1.)",
        "notes": "General"
      },
      {
        "name": "Master Negotiator",
        "prerequisite": "Charisma 1",
        "benefit": "Spend 1 KP (mundane social Karma) on a successful Diplomacy or Barter check to shift an NPC's attitude by 2 steps instead of 1.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-company-man",
    "name": "The Company Man",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "Represents the company's interests, securing deals and resolving disputes. Backed by corporate resources.",
    "flavor": "You are the avatar of the megacorp. You walk into rooms and buy the building. You wield wealth and legal precedent like a cudgel, ensuring that no matter who wins the fight, your side wins the profit.",
    "quote": "\"My client is willing to offer a generous settlement. I suggest you take it before my security team settles it for you.\"",
    "core_concept": "Resource Access / Face / Fixer",
    "recommended_occupations": [
      "Agent",
      "Citizen"
    ],
    "recommended_origins": [
      "Urban",
      "Industrial",
      "Leisure"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Entari Combine",
      "The Ascendancy"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Intellect",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Diplomacy",
      "Insight",
      "Bluff",
      "Knowledge (Business)"
    ],
    "signature_features": [
      "Corporate Backing",
      "Business Acumen"
    ],
    "tactical_role": "Funding the mission, legal defense, accessing corporate restricted zones",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Represents the company's interests, securing deals and resolving disputes. Backed by corporate resources.\n\n*You are the avatar of the megacorp. You walk into rooms and buy the building. You wield wealth and legal precedent like a cudgel, ensuring that no matter who wins the fight, your side wins the profit.*\n\n_\"My client is willing to offer a generous settlement. I suggest you take it before my security team settles it for you.\"_",
    "keywords": "company man, sentinel, defender, stability, order, resource access, face",
    "negative_keywords": "mindless-brute, reckless, illiterate, chaotic-anarchist, unreliable",
    "signature_traits": [
      "Corporate Backing",
      "Business Acumen"
    ],
    "traits": [
      "Corporate Backing",
      "Business Acumen"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Company Man [Archetype 06 of 100]\n\nRepresents the company's interests, securing deals and resolving disputes. Backed by corporate resources.\n\n*You are the avatar of the megacorp. You walk into rooms and buy the building. You wield wealth and legal precedent like a cudgel, ensuring that no matter who wins the fight, your side wins the profit.*\n\n> *\"My client is willing to offer a generous settlement. I suggest you take it before my security team settles it for you.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Resource Access / Face / Fixer\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Insight, Bluff, Knowledge (Business)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Administrator), Knowledge (Computers), Knowledge (Culture), Intimidate, Barter, Streetwise\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Corporate Backing, Business Acumen\n- **Recommended Occupations:** Agent, Citizen\n- **Recommended Origins:** Urban, Industrial, Leisure\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Entari Combine, The Ascendancy\n- **Tactical Role:** Funding the mission, legal defense, accessing corporate restricted zones\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Corporate Backing (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Special (Corporate Faction/Occupation)\n- **Classification:** General\n- **Benefit / Effect:** Requisition 1 piece of mission-appropriate TL 4 organizational gear once per mission at 0 Cr upfront cost.\n\n### Business Acumen (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** General\n- **Benefit / Effect:** +2 to Knowledge (Business) Wealth checks and +10% net Credit return on legal trade sales.",
    "full_text": "# The Company Man [Archetype 06 of 100]\n\nRepresents the company's interests, securing deals and resolving disputes. Backed by corporate resources.\n\n*You are the avatar of the megacorp. You walk into rooms and buy the building. You wield wealth and legal precedent like a cudgel, ensuring that no matter who wins the fight, your side wins the profit.*\n\n> *\"My client is willing to offer a generous settlement. I suggest you take it before my security team settles it for you.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Resource Access / Face / Fixer\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Insight, Bluff, Knowledge (Business)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Administrator), Knowledge (Computers), Knowledge (Culture), Intimidate, Barter, Streetwise\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Corporate Backing, Business Acumen\n- **Recommended Occupations:** Agent, Citizen\n- **Recommended Origins:** Urban, Industrial, Leisure\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Entari Combine, The Ascendancy\n- **Tactical Role:** Funding the mission, legal defense, accessing corporate restricted zones\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Corporate Backing (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Special (Corporate Faction/Occupation)\n- **Classification:** General\n- **Benefit / Effect:** Requisition 1 piece of mission-appropriate TL 4 organizational gear once per mission at 0 Cr upfront cost.\n\n### Business Acumen (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** General\n- **Benefit / Effect:** +2 to Knowledge (Business) Wealth checks and +10% net Credit return on legal trade sales.",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Diplomacy",
      "Insight",
      "Bluff",
      "Business"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Executives)",
      "Entari Combine (Trade Reps)"
    ],
    "v6_id": "archetype_the_company_man",
    "archetype_number": 6,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Administrator)",
      "Knowledge (Computers)",
      "Knowledge (Culture)",
      "Intimidate",
      "Barter",
      "Streetwise"
    ],
    "signature_features_detail": [
      {
        "name": "Corporate Backing",
        "prerequisite": "Special (Corporate Faction/Occupation)",
        "benefit": "Requisition 1 piece of mission-appropriate TL 4 organizational gear once per mission at 0 Cr upfront cost.",
        "notes": "General"
      },
      {
        "name": "Business Acumen",
        "prerequisite": "Intellect 1",
        "benefit": "+2 to Knowledge (Business) Wealth checks and +10% net Credit return on legal trade sales.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-culinarian",
    "name": "The Culinarian",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "The essential provider of nutrition and morale, transforming scarce resources into sustaining banquets.",
    "flavor": "You are the heart of the camp. You understand that a soldier fights on their stomach and a diplomat speaks with their palate. You can find sustenance on a dead moon and hope in a warm meal.",
    "quote": "\"A good meal can stop a war. A bad one can start it.\"",
    "core_concept": "Support / Morale / Survival",
    "recommended_occupations": [
      "Citizen",
      "Drifter"
    ],
    "recommended_origins": [
      "Agricultural",
      "Leisure",
      "Colony"
    ],
    "recommended_factions": [
      "The Entari Combine",
      "Auluran Clans",
      "The Outworlds"
    ],
    "primary_attribute": "Wisdom",
    "secondary_attribute": "Charisma",
    "key_attributes": "Wisdom (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Vocation (Culinarian)",
      "Knowledge (Nature)",
      "Knowledge (Medicine)",
      "Insight"
    ],
    "signature_features": [
      "Self-Sufficiency",
      "Resourceful"
    ],
    "tactical_role": "Buffing party recovery during rest, identifying safe/toxic flora, boosting team morale",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The essential provider of nutrition and morale, transforming scarce resources into sustaining banquets.\n\n*You are the heart of the camp. You understand that a soldier fights on their stomach and a diplomat speaks with their palate. You can find sustenance on a dead moon and hope in a warm meal.*\n\n_\"A good meal can stop a war. A bad one can start it.\"_",
    "keywords": "culinarian, sentinel, defender, stability, order, support, morale",
    "negative_keywords": "chaotic-anarchist, unreliable, reckless-gambler",
    "signature_traits": [
      "Self-Sufficiency",
      "Resourceful"
    ],
    "traits": [
      "Self-Sufficiency",
      "Resourceful"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Culinarian [Archetype 22 of 100]\n\nThe essential provider of nutrition and morale, transforming scarce resources into sustaining banquets.\n\n*You are the heart of the camp. You understand that a soldier fights on their stomach and a diplomat speaks with their palate. You can find sustenance on a dead moon and hope in a warm meal.*\n\n> *\"A good meal can stop a war. A bad one can start it.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Support / Morale / Survival\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Vocation (Culinarian), Knowledge (Nature), Knowledge (Medicine), Insight\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Diplomacy, Knowledge (Culture), Knowledge (Survival), Barter, Knowledge (Science), Vocation (Alchemist)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Self-Sufficiency, Resourceful\n- **Recommended Occupations:** Citizen, Drifter\n- **Recommended Origins:** Agricultural, Leisure, Colony\n- **Recommended Factions:** The Entari Combine, Auluran Clans, The Outworlds\n- **Tactical Role:** Buffing party recovery during rest, identifying safe/toxic flora, boosting team morale\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Self-Sufficiency (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Survival) 1\n- **Classification:** General\n- **Benefit / Effect:** Forage and purify water automatically in habitable biomes without consuming standard field rations.\n\n### Resourceful (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** General\n- **Benefit / Effect:** Spend 10 minutes scavenging destroyed constructs, vehicles, or mecha to recover 1 + Vocation (Salvager or Mechanic) Skill Stage (minimum 2) usable component units or power cells.",
    "full_text": "# The Culinarian [Archetype 22 of 100]\n\nThe essential provider of nutrition and morale, transforming scarce resources into sustaining banquets.\n\n*You are the heart of the camp. You understand that a soldier fights on their stomach and a diplomat speaks with their palate. You can find sustenance on a dead moon and hope in a warm meal.*\n\n> *\"A good meal can stop a war. A bad one can start it.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Support / Morale / Survival\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Vocation (Culinarian), Knowledge (Nature), Knowledge (Medicine), Insight\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Diplomacy, Knowledge (Culture), Knowledge (Survival), Barter, Knowledge (Science), Vocation (Alchemist)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Self-Sufficiency, Resourceful\n- **Recommended Occupations:** Citizen, Drifter\n- **Recommended Origins:** Agricultural, Leisure, Colony\n- **Recommended Factions:** The Entari Combine, Auluran Clans, The Outworlds\n- **Tactical Role:** Buffing party recovery during rest, identifying safe/toxic flora, boosting team morale\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Self-Sufficiency (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Survival) 1\n- **Classification:** General\n- **Benefit / Effect:** Forage and purify water automatically in habitable biomes without consuming standard field rations.\n\n### Resourceful (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** General\n- **Benefit / Effect:** Spend 10 minutes scavenging destroyed constructs, vehicles, or mecha to recover 1 + Vocation (Salvager or Mechanic) Skill Stage (minimum 2) usable component units or power cells.",
    "recommended_species": [
      "Human (Base)",
      "Dar (Auluran Hunter)",
      "Vajar (Wilder)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Culinarian",
      "Nature",
      "Medicine",
      "Insight"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Entari Combine (Hospitality)",
      "Auluran (Nurturers)"
    ],
    "v6_id": "archetype_the_culinarian",
    "archetype_number": 22,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Diplomacy",
      "Knowledge (Culture)",
      "Knowledge (Survival)",
      "Barter",
      "Knowledge (Science)",
      "Vocation (Alchemist)"
    ],
    "signature_features_detail": [
      {
        "name": "Self-Sufficiency",
        "prerequisite": "Knowledge (Survival) 1",
        "benefit": "Forage and purify water automatically in habitable biomes without consuming standard field rations.",
        "notes": "General"
      },
      {
        "name": "Resourceful",
        "prerequisite": "Intellect 1",
        "benefit": "Spend 10 minutes scavenging destroyed constructs, vehicles, or mecha to recover 1 + Vocation (Salvager or Mechanic) Skill Stage (minimum 2) usable component units or power cells.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-demolisher",
    "name": "The Demolisher",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "Expert in operating heavy weaponry like machine guns and rocket launchers. Provides overwhelming firepower.",
    "flavor": "You believe there is no problem that cannot be solved by the proper application of high explosives. You control the battlefield through sheer volume of fire, turning cover into concealment and enemies into memories.",
    "quote": "\"Suppressive fire? No, I'm just clearing the room.\"",
    "core_concept": "DPS / Area Denial",
    "recommended_occupations": [
      "Soldier"
    ],
    "recommended_origins": [
      "Militaristic",
      "Hostile",
      "Industrial"
    ],
    "recommended_factions": [
      "Coalition of Independent Worlds",
      "Impyrium Dominion",
      "The Mekan Collective"
    ],
    "primary_attribute": "Strength",
    "secondary_attribute": "Agility",
    "key_attributes": "Strength (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Technology)",
      "Vocation (Demolitionist)",
      "Athletics",
      "Heavy Weapons or Heavy Energy"
    ],
    "signature_features": [
      "Heavy Weapon Mastery",
      "Explosive Expertise"
    ],
    "tactical_role": "Suppressive fire, destroying vehicles, crowd control",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Expert in operating heavy weaponry like machine guns and rocket launchers. Provides overwhelming firepower.\n\n*You believe there is no problem that cannot be solved by the proper application of high explosives. You control the battlefield through sheer volume of fire, turning cover into concealment and enemies into memories.*\n\n_\"Suppressive fire? No, I'm just clearing the room.\"_",
    "keywords": "demolisher, sentinel, defender, stability, order, dps, area denial",
    "negative_keywords": "chaotic-anarchist, unreliable, reckless-gambler",
    "signature_traits": [
      "Heavy Weapon Mastery",
      "Explosive Expertise"
    ],
    "traits": [
      "Heavy Weapon Mastery",
      "Explosive Expertise"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Demolisher [Archetype 07 of 100]\n\nExpert in operating heavy weaponry like machine guns and rocket launchers. Provides overwhelming firepower.\n\n*You believe there is no problem that cannot be solved by the proper application of high explosives. You control the battlefield through sheer volume of fire, turning cover into concealment and enemies into memories.*\n\n> *\"Suppressive fire? No, I'm just clearing the room.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** DPS / Area Denial\n- **Key Attributes (25 CP):** Strength (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Vocation (Demolitionist), Athletics, Heavy Weapons or Heavy Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Engineer), Intimidate, Knowledge (Survival), Alertness, Ballistic, Knowledge (Tactics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Heavy Weapon Mastery, Explosive Expertise\n- **Recommended Occupations:** Soldier\n- **Recommended Origins:** Militaristic, Hostile, Industrial\n- **Recommended Factions:** Coalition of Independent Worlds, Impyrium Dominion, The Mekan Collective\n- **Tactical Role:** Suppressive fire, destroying vehicles, crowd control\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Heavy Weapon Mastery (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Strength 1\n- **Classification:** Combat\n- **Benefit / Effect:** Negate -2 Mobility and -10 ft Movement Speed penalties when wielding Heavy Weapons or Heavy Energy platforms.\n\n### Explosive Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1 or Vocation (Demolitionist) 1\n- **Classification:** Combat\n- **Benefit / Effect:** +5 ft (1.5 m) radius to Blast weapons and +2 flat demolition/explosive damage.",
    "full_text": "# The Demolisher [Archetype 07 of 100]\n\nExpert in operating heavy weaponry like machine guns and rocket launchers. Provides overwhelming firepower.\n\n*You believe there is no problem that cannot be solved by the proper application of high explosives. You control the battlefield through sheer volume of fire, turning cover into concealment and enemies into memories.*\n\n> *\"Suppressive fire? No, I'm just clearing the room.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** DPS / Area Denial\n- **Key Attributes (25 CP):** Strength (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Vocation (Demolitionist), Athletics, Heavy Weapons or Heavy Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Engineer), Intimidate, Knowledge (Survival), Alertness, Ballistic, Knowledge (Tactics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Heavy Weapon Mastery, Explosive Expertise\n- **Recommended Occupations:** Soldier\n- **Recommended Origins:** Militaristic, Hostile, Industrial\n- **Recommended Factions:** Coalition of Independent Worlds, Impyrium Dominion, The Mekan Collective\n- **Tactical Role:** Suppressive fire, destroying vehicles, crowd control\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Heavy Weapon Mastery (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Strength 1\n- **Classification:** Combat\n- **Benefit / Effect:** Negate -2 Mobility and -10 ft Movement Speed penalties when wielding Heavy Weapons or Heavy Energy platforms.\n\n### Explosive Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1 or Vocation (Demolitionist) 1\n- **Classification:** Combat\n- **Benefit / Effect:** +5 ft (1.5 m) radius to Blast weapons and +2 flat demolition/explosive damage.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Android",
      "Cyberform Human"
    ],
    "recommended_skills": [
      "Technology",
      "Demolitionist",
      "Athletics",
      "Heavy Weapons",
      "Heavy Energy"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Coalition (Heavy Support)",
      "Impyrium (Legionnaires)",
      "Mekan (Siege Units)"
    ],
    "v6_id": "archetype_the_demolisher",
    "archetype_number": 7,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Engineer)",
      "Intimidate",
      "Knowledge (Survival)",
      "Alertness",
      "Ballistic",
      "Knowledge (Tactics)"
    ],
    "signature_features_detail": [
      {
        "name": "Heavy Weapon Mastery",
        "prerequisite": "Strength 1",
        "benefit": "Negate -2 Mobility and -10 ft Movement Speed penalties when wielding Heavy Weapons or Heavy Energy platforms.",
        "notes": "Combat"
      },
      {
        "name": "Explosive Expertise",
        "prerequisite": "Knowledge (Technology) 1 or Vocation (Demolitionist) 1",
        "benefit": "+5 ft (1.5 m) radius to Blast weapons and +2 flat demolition/explosive damage.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-field-medic",
    "name": "The Field Medic",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "Provides emergency medical care under fire. Proficient in both combat and medicine.",
    "flavor": "You hold the line between life and death. When the armor fails and the screaming starts, you are the calm in the chaos. You possess the steady hands to stitch a wound while dodging plasma fire.",
    "quote": "\"I decide who walks away from this. Don't make me regret choosing you.\"",
    "core_concept": "Healer / Light Infantry",
    "recommended_occupations": [
      "Soldier",
      "Specialist"
    ],
    "recommended_origins": [
      "Militaristic",
      "Colony",
      "Spacer"
    ],
    "recommended_factions": [
      "Coalition of Independent Worlds",
      "Auluran Clans",
      "The Outworlds"
    ],
    "primary_attribute": "Wisdom",
    "secondary_attribute": "Agility",
    "key_attributes": "Wisdom (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Medicine)",
      "Athletics",
      "Alertness",
      "Ballistic or Energy"
    ],
    "signature_features": [
      "Field Triage",
      "Combat Medic"
    ],
    "tactical_role": "Keep the tank alive, revive downed allies, provide light fire support",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Provides emergency medical care under fire. Proficient in both combat and medicine.\n\n*You hold the line between life and death. When the armor fails and the screaming starts, you are the calm in the chaos. You possess the steady hands to stitch a wound while dodging plasma fire.*\n\n_\"I decide who walks away from this. Don't make me regret choosing you.\"_",
    "keywords": "field medic, sentinel, defender, stability, order, healer, light infantry",
    "negative_keywords": "fragile, unarmored, timid, evasive-sniper, chaotic-anarchist",
    "signature_traits": [
      "Field Triage",
      "Combat Medic"
    ],
    "traits": [
      "Field Triage",
      "Combat Medic"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Field Medic [Archetype 05 of 100]\n\nProvides emergency medical care under fire. Proficient in both combat and medicine.\n\n*You hold the line between life and death. When the armor fails and the screaming starts, you are the calm in the chaos. You possess the steady hands to stitch a wound while dodging plasma fire.*\n\n> *\"I decide who walks away from this. Don't make me regret choosing you.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Healer / Light Infantry\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Medicine), Athletics, Alertness, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Science), Knowledge (Survival), Insight, Defense, Acrobatics, Stealth\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Field Triage, Combat Medic\n- **Recommended Occupations:** Soldier, Specialist\n- **Recommended Origins:** Militaristic, Colony, Spacer\n- **Recommended Factions:** Coalition of Independent Worlds, Auluran Clans, The Outworlds\n- **Tactical Role:** Keep the tank alive, revive downed allies, provide light fire support\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Field Triage (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Medicine) 1\n- **Classification:** Skill\n- **Benefit / Effect:** 1 Major Action (CR 15 Knowledge [Medicine]): stabilize adjacent ally, restore 1 Health if at 0 Health, and restore 5 x Wisdom Vitality (min 5) without provoking Opportunity Attacks. (See Section III.5.)\n\n### Combat Medic (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Medicine) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Perform field stabilization or non-lethal Vitality treatment as 1 Minor Action.",
    "full_text": "# The Field Medic [Archetype 05 of 100]\n\nProvides emergency medical care under fire. Proficient in both combat and medicine.\n\n*You hold the line between life and death. When the armor fails and the screaming starts, you are the calm in the chaos. You possess the steady hands to stitch a wound while dodging plasma fire.*\n\n> *\"I decide who walks away from this. Don't make me regret choosing you.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Healer / Light Infantry\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Medicine), Athletics, Alertness, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Science), Knowledge (Survival), Insight, Defense, Acrobatics, Stealth\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Field Triage, Combat Medic\n- **Recommended Occupations:** Soldier, Specialist\n- **Recommended Origins:** Militaristic, Colony, Spacer\n- **Recommended Factions:** Coalition of Independent Worlds, Auluran Clans, The Outworlds\n- **Tactical Role:** Keep the tank alive, revive downed allies, provide light fire support\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Field Triage (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Medicine) 1\n- **Classification:** Skill\n- **Benefit / Effect:** 1 Major Action (CR 15 Knowledge [Medicine]): stabilize adjacent ally, restore 1 Health if at 0 Health, and restore 5 x Wisdom Vitality (min 5) without provoking Opportunity Attacks. (See Section III.5.)\n\n### Combat Medic (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Medicine) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Perform field stabilization or non-lethal Vitality treatment as 1 Minor Action.",
    "recommended_species": [
      "Human (Base)",
      "Dar (Auluran Hunter)",
      "Vajar (Wilder)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Medicine",
      "Athletics",
      "Alertness",
      "Ballistic",
      "Energy"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Coalition (Combat Medics)",
      "Auluran (Healer Caste)",
      "Outworlds (Sawbones)"
    ],
    "v6_id": "archetype_the_field_medic",
    "archetype_number": 5,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Science)",
      "Knowledge (Survival)",
      "Insight",
      "Defense",
      "Acrobatics",
      "Stealth"
    ],
    "signature_features_detail": [
      {
        "name": "Field Triage",
        "prerequisite": "Knowledge (Medicine) 1",
        "benefit": "1 Major Action (CR 15 Knowledge [Medicine]): stabilize adjacent ally, restore 1 Health if at 0 Health, and restore 5 x Wisdom Vitality (min 5) without provoking Opportunity Attacks. (See Section III.5.)",
        "notes": "Skill"
      },
      {
        "name": "Combat Medic",
        "prerequisite": "Knowledge (Medicine) 6",
        "benefit": "Perform field stabilization or non-lethal Vitality treatment as 1 Minor Action.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-foreman",
    "name": "The Foreman",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "A stern and authoritative leader who oversees the workforce and ensures that production targets are met.",
    "flavor": "You are the iron fist of industry. You manage personnel and resources with ruthless efficiency, ensuring the job gets done regardless of the obstacles. Your word is law on the factory floor.",
    "quote": "\"The schedule is not a suggestion. Get back to work.\"",
    "core_concept": "Leadership / Logistics / Intimidation",
    "recommended_occupations": [
      "Citizen",
      "Builder"
    ],
    "recommended_origins": [
      "Industrial",
      "Colony",
      "Urban"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Outworlds",
      "Impyrium Dominion"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Stamina",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Intimidate",
      "Leadership",
      "Diplomacy",
      "Vocation (Administrator)"
    ],
    "signature_features": [
      "Commanding Presence",
      "Efficient Manager"
    ],
    "tactical_role": "Organizing NPC labor, intimidating local workers, managing base construction",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A stern and authoritative leader who oversees the workforce and ensures that production targets are met.\n\n*You are the iron fist of industry. You manage personnel and resources with ruthless efficiency, ensuring the job gets done regardless of the obstacles. Your word is law on the factory floor.*\n\n_\"The schedule is not a suggestion. Get back to work.\"_",
    "keywords": "foreman, sentinel, defender, stability, order, leadership, logistics",
    "negative_keywords": "chaotic-anarchist, unreliable, reckless-gambler, anti-social, mute",
    "signature_traits": [
      "Commanding Presence",
      "Efficient Manager"
    ],
    "traits": [
      "Commanding Presence",
      "Efficient Manager"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Foreman [Archetype 11 of 100]\n\nA stern and authoritative leader who oversees the workforce and ensures that production targets are met.\n\n*You are the iron fist of industry. You manage personnel and resources with ruthless efficiency, ensuring the job gets done regardless of the obstacles. Your word is law on the factory floor.*\n\n> *\"The schedule is not a suggestion. Get back to work.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Leadership / Logistics / Intimidation\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Intimidate, Leadership, Diplomacy, Vocation (Administrator)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Engineer), Vocation (Laborer), Athletics, Knowledge (Culture), Insight, Knowledge (Logistics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Commanding Presence, Efficient Manager\n- **Recommended Occupations:** Citizen, Builder\n- **Recommended Origins:** Industrial, Colony, Urban\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Outworlds, Impyrium Dominion\n- **Tactical Role:** Organizing NPC labor, intimidating local workers, managing base construction\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Commanding Presence (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Allies within 30 ft (10 m) who can see or hear you gain +1 to Will Saves.\n\n### Efficient Manager (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Vocation (Administrator) 1\n- **Classification:** General\n- **Benefit / Effect:** Halve the downtime hours or days required for coordinated party maintenance, logistics, or administrative tasks.",
    "full_text": "# The Foreman [Archetype 11 of 100]\n\nA stern and authoritative leader who oversees the workforce and ensures that production targets are met.\n\n*You are the iron fist of industry. You manage personnel and resources with ruthless efficiency, ensuring the job gets done regardless of the obstacles. Your word is law on the factory floor.*\n\n> *\"The schedule is not a suggestion. Get back to work.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Leadership / Logistics / Intimidation\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Intimidate, Leadership, Diplomacy, Vocation (Administrator)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Engineer), Vocation (Laborer), Athletics, Knowledge (Culture), Insight, Knowledge (Logistics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Commanding Presence, Efficient Manager\n- **Recommended Occupations:** Citizen, Builder\n- **Recommended Origins:** Industrial, Colony, Urban\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Outworlds, Impyrium Dominion\n- **Tactical Role:** Organizing NPC labor, intimidating local workers, managing base construction\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Commanding Presence (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Allies within 30 ft (10 m) who can see or hear you gain +1 to Will Saves.\n\n### Efficient Manager (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Vocation (Administrator) 1\n- **Classification:** General\n- **Benefit / Effect:** Halve the downtime hours or days required for coordinated party maintenance, logistics, or administrative tasks.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Intimidate",
      "Leadership",
      "Diplomacy",
      "Administrator"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Labor Oversight)",
      "Outworlds (Mine Bosses)"
    ],
    "v6_id": "archetype_the_foreman",
    "archetype_number": 11,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Engineer)",
      "Vocation (Laborer)",
      "Athletics",
      "Knowledge (Culture)",
      "Insight",
      "Knowledge (Logistics)"
    ],
    "signature_features_detail": [
      {
        "name": "Commanding Presence",
        "prerequisite": "Charisma 2",
        "benefit": "Allies within 30 ft (10 m) who can see or hear you gain +1 to Will Saves.",
        "notes": "General"
      },
      {
        "name": "Efficient Manager",
        "prerequisite": "Vocation (Administrator) 1",
        "benefit": "Halve the downtime hours or days required for coordinated party maintenance, logistics, or administrative tasks.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-high-commander",
    "name": "The High Commander",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "A high-ranking military commander who leads legions into battle.",
    "flavor": "You are the architect of victory. You see the battlefield as a chessboard, moving units with precision and foresight. Your presence inspires discipline and courage in the face of overwhelming odds.",
    "quote": "\"Victory is not an accident. It is engineered.\"",
    "core_concept": "Leadership / Strategy / Buff",
    "recommended_occupations": [
      "Soldier",
      "Representative"
    ],
    "recommended_origins": [
      "Militaristic",
      "Urban"
    ],
    "recommended_factions": [
      "Impyrium Dominion",
      "Dracon Dynasty"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Charisma",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Leadership",
      "Knowledge (Tactics)",
      "Athletics",
      "Melee or Energy"
    ],
    "signature_features": [
      "Tactical Mastery",
      "Inspiring Strategist"
    ],
    "tactical_role": "Mass buffing allies, coordinating large-scale battles, strategic planning",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A high-ranking military commander who leads legions into battle.\n\n*You are the architect of victory. You see the battlefield as a chessboard, moving units with precision and foresight. Your presence inspires discipline and courage in the face of overwhelming odds.*\n\n_\"Victory is not an accident. It is engineered.\"_",
    "keywords": "high commander, sentinel, defender, stability, order, leadership, strategy",
    "negative_keywords": "mindless-brute, reckless, illiterate, chaotic-anarchist, unreliable",
    "signature_traits": [
      "Tactical Mastery",
      "Inspiring Strategist"
    ],
    "traits": [
      "Tactical Mastery",
      "Inspiring Strategist"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The High Commander [Archetype 20 of 100]\n\nA high-ranking military commander who leads legions into battle.\n\n*You are the architect of victory. You see the battlefield as a chessboard, moving units with precision and foresight. Your presence inspires discipline and courage in the face of overwhelming odds.*\n\n> *\"Victory is not an accident. It is engineered.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Leadership / Strategy / Buff\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Leadership, Knowledge (Tactics), Athletics, Melee or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Diplomacy, Intimidate, Knowledge (Culture), Vocation (Administrator), Knowledge (Logistics), Oratory\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Tactical Mastery, Inspiring Strategist\n- **Recommended Occupations:** Soldier, Representative\n- **Recommended Origins:** Militaristic, Urban\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty\n- **Tactical Role:** Mass buffing allies, coordinating large-scale battles, strategic planning\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Tactical Mastery (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** Combat\n- **Benefit / Effect:** Grant +2 Initiative to all allies linked on active squad comms.\n\n### Inspiring Strategist (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** Combat\n- **Benefit / Effect:** Allies within line of sight and comms may reroll natural 1s on weapon damage dice.",
    "full_text": "# The High Commander [Archetype 20 of 100]\n\nA high-ranking military commander who leads legions into battle.\n\n*You are the architect of victory. You see the battlefield as a chessboard, moving units with precision and foresight. Your presence inspires discipline and courage in the face of overwhelming odds.*\n\n> *\"Victory is not an accident. It is engineered.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Leadership / Strategy / Buff\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Leadership, Knowledge (Tactics), Athletics, Melee or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Diplomacy, Intimidate, Knowledge (Culture), Vocation (Administrator), Knowledge (Logistics), Oratory\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Tactical Mastery, Inspiring Strategist\n- **Recommended Occupations:** Soldier, Representative\n- **Recommended Origins:** Militaristic, Urban\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty\n- **Tactical Role:** Mass buffing allies, coordinating large-scale battles, strategic planning\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Tactical Mastery (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** Combat\n- **Benefit / Effect:** Grant +2 Initiative to all allies linked on active squad comms.\n\n### Inspiring Strategist (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** Combat\n- **Benefit / Effect:** Allies within line of sight and comms may reroll natural 1s on weapon damage dice.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Draconian (Scaled Aeld)",
      "Draconic Human"
    ],
    "recommended_skills": [
      "Leadership",
      "Tactics",
      "Athletics",
      "Melee",
      "Energy"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Impyrium (High Command)",
      "Dynasty (High Lord)"
    ],
    "v6_id": "archetype_the_high_commander",
    "archetype_number": 20,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Diplomacy",
      "Intimidate",
      "Knowledge (Culture)",
      "Vocation (Administrator)",
      "Knowledge (Logistics)",
      "Oratory"
    ],
    "signature_features_detail": [
      {
        "name": "Tactical Mastery",
        "prerequisite": "Intellect 2",
        "benefit": "Grant +2 Initiative to all allies linked on active squad comms.",
        "notes": "Combat"
      },
      {
        "name": "Inspiring Strategist",
        "prerequisite": "Charisma 2",
        "benefit": "Allies within line of sight and comms may reroll natural 1s on weapon damage dice.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-homesteader",
    "name": "The Homesteader",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "A hardworking and resourceful individual determined to build a life on the frontier.",
    "flavor": "You tame the land. You don't need a replicator or a supermarket; you build what you need from the dirt up. You are the foundation upon which colonies are built, enduring where others would starve.",
    "quote": "\"This land is hard, but I am harder.\"",
    "core_concept": "Survival / Crafter / Base Builder",
    "recommended_occupations": [
      "Citizen",
      "Scout"
    ],
    "recommended_origins": [
      "Agricultural",
      "Colony",
      "Hostile"
    ],
    "recommended_factions": [
      "The Outworlds",
      "Coalition of Independent Worlds",
      "Dracon Dynasty"
    ],
    "primary_attribute": "Stamina",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Stamina (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Survival)",
      "Vocation (Farmer)",
      "Vocation (Handler)",
      "Knowledge (Nature)"
    ],
    "signature_features": [
      "Self-Sufficiency",
      "Resourceful"
    ],
    "tactical_role": "Generating food/water, building fortifications, animal taming",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A hardworking and resourceful individual determined to build a life on the frontier.\n\n*You tame the land. You don't need a replicator or a supermarket; you build what you need from the dirt up. You are the foundation upon which colonies are built, enduring where others would starve.*\n\n_\"This land is hard, but I am harder.\"_",
    "keywords": "homesteader, sentinel, defender, stability, order, survival, crafter",
    "negative_keywords": "chaotic-anarchist, unreliable, reckless-gambler",
    "signature_traits": [
      "Self-Sufficiency",
      "Resourceful"
    ],
    "traits": [
      "Self-Sufficiency",
      "Resourceful"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Homesteader [Archetype 12 of 100]\n\nA hardworking and resourceful individual determined to build a life on the frontier.\n\n*You tame the land. You don't need a replicator or a supermarket; you build what you need from the dirt up. You are the foundation upon which colonies are built, enduring where others would starve.*\n\n> *\"This land is hard, but I am harder.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Survival / Crafter / Base Builder\n- **Key Attributes (25 CP):** Stamina (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Survival), Vocation (Farmer), Vocation (Handler), Knowledge (Nature)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Laborer), Athletics, Knowledge (Medicine), Alertness, Vocation (Mechanic), Ranged or Ballistic\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Self-Sufficiency, Resourceful\n- **Recommended Occupations:** Citizen, Scout\n- **Recommended Origins:** Agricultural, Colony, Hostile\n- **Recommended Factions:** The Outworlds, Coalition of Independent Worlds, Dracon Dynasty\n- **Tactical Role:** Generating food/water, building fortifications, animal taming\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Self-Sufficiency (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Survival) 1\n- **Classification:** General\n- **Benefit / Effect:** Forage and purify water automatically in habitable biomes without consuming standard field rations.\n\n### Resourceful (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** General\n- **Benefit / Effect:** Spend 10 minutes scavenging destroyed constructs, vehicles, or mecha to recover 1 + Vocation (Salvager or Mechanic) Skill Stage (minimum 2) usable component units or power cells.",
    "full_text": "# The Homesteader [Archetype 12 of 100]\n\nA hardworking and resourceful individual determined to build a life on the frontier.\n\n*You tame the land. You don't need a replicator or a supermarket; you build what you need from the dirt up. You are the foundation upon which colonies are built, enduring where others would starve.*\n\n> *\"This land is hard, but I am harder.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Survival / Crafter / Base Builder\n- **Key Attributes (25 CP):** Stamina (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Survival), Vocation (Farmer), Vocation (Handler), Knowledge (Nature)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Laborer), Athletics, Knowledge (Medicine), Alertness, Vocation (Mechanic), Ranged or Ballistic\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Self-Sufficiency, Resourceful\n- **Recommended Occupations:** Citizen, Scout\n- **Recommended Origins:** Agricultural, Colony, Hostile\n- **Recommended Factions:** The Outworlds, Coalition of Independent Worlds, Dracon Dynasty\n- **Tactical Role:** Generating food/water, building fortifications, animal taming\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Self-Sufficiency (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Survival) 1\n- **Classification:** General\n- **Benefit / Effect:** Forage and purify water automatically in habitable biomes without consuming standard field rations.\n\n### Resourceful (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** General\n- **Benefit / Effect:** Spend 10 minutes scavenging destroyed constructs, vehicles, or mecha to recover 1 + Vocation (Salvager or Mechanic) Skill Stage (minimum 2) usable component units or power cells.",
    "recommended_species": [
      "Human (Base)",
      "Draconian (Scaled Aeld)",
      "Draconic Human",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Survival",
      "Farmer",
      "Handler",
      "Nature"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Outworlds (Colonists)",
      "Coalition (Settlers)",
      "Dracon Dynasty (Peasantry)"
    ],
    "v6_id": "archetype_the_homesteader",
    "archetype_number": 12,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Laborer)",
      "Athletics",
      "Knowledge (Medicine)",
      "Alertness",
      "Vocation (Mechanic)",
      "Ranged or Ballistic"
    ],
    "signature_features_detail": [
      {
        "name": "Self-Sufficiency",
        "prerequisite": "Knowledge (Survival) 1",
        "benefit": "Forage and purify water automatically in habitable biomes without consuming standard field rations.",
        "notes": "General"
      },
      {
        "name": "Resourceful",
        "prerequisite": "Intellect 1",
        "benefit": "Spend 10 minutes scavenging destroyed constructs, vehicles, or mecha to recover 1 + Vocation (Salvager or Mechanic) Skill Stage (minimum 2) usable component units or power cells.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-legionnaire",
    "name": "The Legionnaire",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "A disciplined and loyal soldier who serves in the Impyrium's legions. Expert in formation warfare.",
    "flavor": "You are a brick in the wall of the Empire. You fight not as an individual, but as a unit, locking shields and advancing with the inexorable weight of history behind you.",
    "quote": "\"Strength in unity. Victory in discipline.\"",
    "core_concept": "Tank / Formation Fighter / Discipline",
    "recommended_occupations": [
      "Soldier",
      "Representative"
    ],
    "recommended_origins": [
      "Militaristic",
      "Urban"
    ],
    "recommended_factions": [
      "Impyrium Dominion",
      "Dracon Dynasty"
    ],
    "primary_attribute": "Stamina",
    "secondary_attribute": "Strength",
    "key_attributes": "Stamina (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Athletics",
      "Intimidate",
      "Knowledge (Tactics)",
      "Melee or Heavy Weapons"
    ],
    "signature_features": [
      "Iron Will",
      "Legionary Training"
    ],
    "tactical_role": "Holding choke points, soaking damage, providing cover bonuses to allies",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A disciplined and loyal soldier who serves in the Impyrium's legions. Expert in formation warfare.\n\n*You are a brick in the wall of the Empire. You fight not as an individual, but as a unit, locking shields and advancing with the inexorable weight of history behind you.*\n\n_\"Strength in unity. Victory in discipline.\"_",
    "keywords": "legionnaire, sentinel, defender, stability, order, tank, formation fighter",
    "negative_keywords": "fragile, unarmored, timid, evasive-sniper, chaotic-anarchist",
    "signature_traits": [
      "Iron Will",
      "Legionary Training"
    ],
    "traits": [
      "Iron Will",
      "Legionary Training"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Legionnaire [Archetype 13 of 100]\n\nA disciplined and loyal soldier who serves in the Impyrium's legions. Expert in formation warfare.\n\n*You are a brick in the wall of the Empire. You fight not as an individual, but as a unit, locking shields and advancing with the inexorable weight of history behind you.*\n\n> *\"Strength in unity. Victory in discipline.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Tank / Formation Fighter / Discipline\n- **Key Attributes (25 CP):** Stamina (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Athletics, Intimidate, Knowledge (Tactics), Melee or Heavy Weapons\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Defense, Vocation (Soldier), Knowledge (Survival), Alertness, Leadership, Knowledge (History)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Iron Will, Legionary Training\n- **Recommended Occupations:** Soldier, Representative\n- **Recommended Origins:** Militaristic, Urban\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty\n- **Tactical Role:** Holding choke points, soaking damage, providing cover bonuses to allies\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Iron Will (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** Ability / Ranked\n- **Benefit / Effect:** +2 bonus on Will Saves.\n\n### Legionary Training (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** Combat\n- **Benefit / Effect:** +2 Defense when fighting adjacent (5 ft [2 m]) to at least one allied squadmate.",
    "full_text": "# The Legionnaire [Archetype 13 of 100]\n\nA disciplined and loyal soldier who serves in the Impyrium's legions. Expert in formation warfare.\n\n*You are a brick in the wall of the Empire. You fight not as an individual, but as a unit, locking shields and advancing with the inexorable weight of history behind you.*\n\n> *\"Strength in unity. Victory in discipline.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Tank / Formation Fighter / Discipline\n- **Key Attributes (25 CP):** Stamina (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Athletics, Intimidate, Knowledge (Tactics), Melee or Heavy Weapons\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Defense, Vocation (Soldier), Knowledge (Survival), Alertness, Leadership, Knowledge (History)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Iron Will, Legionary Training\n- **Recommended Occupations:** Soldier, Representative\n- **Recommended Origins:** Militaristic, Urban\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty\n- **Tactical Role:** Holding choke points, soaking damage, providing cover bonuses to allies\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Iron Will (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** Ability / Ranked\n- **Benefit / Effect:** +2 bonus on Will Saves.\n\n### Legionary Training (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** Combat\n- **Benefit / Effect:** +2 Defense when fighting adjacent (5 ft [2 m]) to at least one allied squadmate.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Draconian (Scaled Aeld)",
      "Draconic Human"
    ],
    "recommended_skills": [
      "Athletics",
      "Intimidate",
      "Tactics",
      "Melee",
      "Heavy Weapons"
    ],
    "recommended_features": [
      "ability-iron-will",
      "combat-combat-expertise",
      "general-tough",
      "combat-weapon-focus"
    ],
    "faction_subdivisions": [
      "Impyrium (Imperial Legion)",
      "Dynasty (Dragoons)"
    ],
    "v6_id": "archetype_the_legionnaire",
    "archetype_number": 13,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Defense",
      "Vocation (Soldier)",
      "Knowledge (Survival)",
      "Alertness",
      "Leadership",
      "Knowledge (History)"
    ],
    "signature_features_detail": [
      {
        "name": "Iron Will",
        "prerequisite": "Wisdom 1",
        "benefit": "+2 bonus on Will Saves.",
        "notes": "Ability / Ranked"
      },
      {
        "name": "Legionary Training",
        "prerequisite": "Stamina 1",
        "benefit": "+2 Defense when fighting adjacent (5 ft [2 m]) to at least one allied squadmate.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-maintenance-chief",
    "name": "The Maintenance Chief",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "The veteran technician who keeps massive infrastructure systems online under impossible conditions.",
    "flavor": "You are the caretaker of the megastructure. You know the vibrations of the gravity core and the scent of a failing oxygen scrubber. You speak the language of the machine and it answers.",
    "quote": "\"She's a bit cranky today, but I've got her settled.\"",
    "core_concept": "Support / Repair / Logistics",
    "recommended_occupations": [
      "Builder",
      "Drifter"
    ],
    "recommended_origins": [
      "Industrial",
      "Spacer",
      "Urban"
    ],
    "recommended_factions": [
      "The Mekan Collective",
      "Incorporated Planetary Syndication (The Syndicate)",
      "Impyrium Dominion"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Agility",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Technology)",
      "Vocation (Engineer)",
      "Alertness",
      "Vocation (Administrator)"
    ],
    "signature_features": [
      "Efficient Manager",
      "Technical Aptitude"
    ],
    "tactical_role": "Maintaining base infrastructure, rapid field repair of vehicles, bypassing industrial locks",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The veteran technician who keeps massive infrastructure systems online under impossible conditions.\n\n*You are the caretaker of the megastructure. You know the vibrations of the gravity core and the scent of a failing oxygen scrubber. You speak the language of the machine and it answers.*\n\n_\"She's a bit cranky today, but I've got her settled.\"_",
    "keywords": "maintenance chief, sentinel, defender, stability, order, support, repair",
    "negative_keywords": "mindless-brute, reckless, illiterate, chaotic-anarchist, unreliable",
    "signature_traits": [
      "Efficient Manager",
      "Technical Aptitude"
    ],
    "traits": [
      "Efficient Manager",
      "Technical Aptitude"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Maintenance Chief [Archetype 24 of 100]\n\nThe veteran technician who keeps massive infrastructure systems online under impossible conditions.\n\n*You are the caretaker of the megastructure. You know the vibrations of the gravity core and the scent of a failing oxygen scrubber. You speak the language of the machine and it answers.*\n\n> *\"She's a bit cranky today, but I've got her settled.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Support / Repair / Logistics\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Vocation (Engineer), Alertness, Vocation (Administrator)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Vocation (Mechanic), Vocation (Electrician), Athletics, Knowledge (Physics), Vocation (Salvager)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Efficient Manager, Technical Aptitude\n- **Recommended Occupations:** Builder, Drifter\n- **Recommended Origins:** Industrial, Spacer, Urban\n- **Recommended Factions:** The Mekan Collective, Incorporated Planetary Syndication (The Syndicate), Impyrium Dominion\n- **Tactical Role:** Maintaining base infrastructure, rapid field repair of vehicles, bypassing industrial locks\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Efficient Manager (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Vocation (Administrator) 1\n- **Classification:** General\n- **Benefit / Effect:** Halve the downtime hours or days required for coordinated party maintenance, logistics, or administrative tasks.\n\n### Technical Aptitude (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 on Vocation (Engineer) and Vocation (Mechanic) checks to repair hull breaches, bulkheads, and shipboard grids.",
    "full_text": "# The Maintenance Chief [Archetype 24 of 100]\n\nThe veteran technician who keeps massive infrastructure systems online under impossible conditions.\n\n*You are the caretaker of the megastructure. You know the vibrations of the gravity core and the scent of a failing oxygen scrubber. You speak the language of the machine and it answers.*\n\n> *\"She's a bit cranky today, but I've got her settled.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Support / Repair / Logistics\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Vocation (Engineer), Alertness, Vocation (Administrator)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Vocation (Mechanic), Vocation (Electrician), Athletics, Knowledge (Physics), Vocation (Salvager)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Efficient Manager, Technical Aptitude\n- **Recommended Occupations:** Builder, Drifter\n- **Recommended Origins:** Industrial, Spacer, Urban\n- **Recommended Factions:** The Mekan Collective, Incorporated Planetary Syndication (The Syndicate), Impyrium Dominion\n- **Tactical Role:** Maintaining base infrastructure, rapid field repair of vehicles, bypassing industrial locks\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Efficient Manager (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Vocation (Administrator) 1\n- **Classification:** General\n- **Benefit / Effect:** Halve the downtime hours or days required for coordinated party maintenance, logistics, or administrative tasks.\n\n### Technical Aptitude (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 on Vocation (Engineer) and Vocation (Mechanic) checks to repair hull breaches, bulkheads, and shipboard grids.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Android",
      "Cyberform Human"
    ],
    "recommended_skills": [
      "Technology",
      "Engineer",
      "Alertness",
      "Administrator"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Mekan (Maintenance Hubs)",
      "Syndicate (Grid Techs)"
    ],
    "v6_id": "archetype_the_maintenance_chief",
    "archetype_number": 24,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Computers)",
      "Vocation (Mechanic)",
      "Vocation (Electrician)",
      "Athletics",
      "Knowledge (Physics)",
      "Vocation (Salvager)"
    ],
    "signature_features_detail": [
      {
        "name": "Efficient Manager",
        "prerequisite": "Vocation (Administrator) 1",
        "benefit": "Halve the downtime hours or days required for coordinated party maintenance, logistics, or administrative tasks.",
        "notes": "General"
      },
      {
        "name": "Technical Aptitude",
        "prerequisite": "Knowledge (Technology) 1",
        "benefit": "+4 on Vocation (Engineer) and Vocation (Mechanic) checks to repair hull breaches, bulkheads, and shipboard grids.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-marshal",
    "name": "The Marshal",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "A law enforcement officer who maintains order and protects settlements in the lawless territories.",
    "flavor": "You are the law where there is no law. You carry authority in your bearing and justice in your holster. You stand between the town and the chaos, enforcing order through reputation and resolve.",
    "quote": "\"The law doesn't stop at the city limits. It stops where I say it stops.\"",
    "core_concept": "Social / Combat / Crowd Control",
    "recommended_occupations": [
      "Soldier",
      "Agent"
    ],
    "recommended_origins": [
      "Colony",
      "Hostile",
      "Militaristic"
    ],
    "recommended_factions": [
      "Coalition of Independent Worlds",
      "The Outworlds"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Intimidate",
      "Diplomacy",
      "Athletics",
      "Ballistic or Energy"
    ],
    "signature_features": [
      "Frontier Justice",
      "Wildstalker"
    ],
    "tactical_role": "De-escalating conflicts, arresting targets, tracking fugitives",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A law enforcement officer who maintains order and protects settlements in the lawless territories.\n\n*You are the law where there is no law. You carry authority in your bearing and justice in your holster. You stand between the town and the chaos, enforcing order through reputation and resolve.*\n\n_\"The law doesn't stop at the city limits. It stops where I say it stops.\"_",
    "keywords": "marshal, sentinel, defender, stability, order, social, combat",
    "negative_keywords": "chaotic-anarchist, unreliable, reckless-gambler",
    "signature_traits": [
      "Frontier Justice",
      "Wildstalker"
    ],
    "traits": [
      "Frontier Justice",
      "Wildstalker"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Marshal [Archetype 14 of 100]\n\nA law enforcement officer who maintains order and protects settlements in the lawless territories.\n\n*You are the law where there is no law. You carry authority in your bearing and justice in your holster. You stand between the town and the chaos, enforcing order through reputation and resolve.*\n\n> *\"The law doesn't stop at the city limits. It stops where I say it stops.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Social / Combat / Crowd Control\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Intimidate, Diplomacy, Athletics, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Investigation), Streetwise, Knowledge (Survival), Insight, Alertness, Vocation (Constable)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Frontier Justice, Wildstalker\n- **Recommended Occupations:** Soldier, Agent\n- **Recommended Origins:** Colony, Hostile, Militaristic\n- **Recommended Factions:** Coalition of Independent Worlds, The Outworlds\n- **Tactical Role:** De-escalating conflicts, arresting targets, tracking fugitives\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Frontier Justice (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Chosen Combat Skill 1\n- **Classification:** Combat\n- **Benefit / Effect:** +2 Weapon Damage against targets carrying verified legal bounties or active warrants.\n\n### Wildstalker (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Survival) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Track targets across natural terrain using Knowledge (Survival) at full Movement Speed without penalty.",
    "full_text": "# The Marshal [Archetype 14 of 100]\n\nA law enforcement officer who maintains order and protects settlements in the lawless territories.\n\n*You are the law where there is no law. You carry authority in your bearing and justice in your holster. You stand between the town and the chaos, enforcing order through reputation and resolve.*\n\n> *\"The law doesn't stop at the city limits. It stops where I say it stops.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Social / Combat / Crowd Control\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Intimidate, Diplomacy, Athletics, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Investigation), Streetwise, Knowledge (Survival), Insight, Alertness, Vocation (Constable)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Frontier Justice, Wildstalker\n- **Recommended Occupations:** Soldier, Agent\n- **Recommended Origins:** Colony, Hostile, Militaristic\n- **Recommended Factions:** Coalition of Independent Worlds, The Outworlds\n- **Tactical Role:** De-escalating conflicts, arresting targets, tracking fugitives\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Frontier Justice (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Chosen Combat Skill 1\n- **Classification:** Combat\n- **Benefit / Effect:** +2 Weapon Damage against targets carrying verified legal bounties or active warrants.\n\n### Wildstalker (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Survival) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Track targets across natural terrain using Knowledge (Survival) at full Movement Speed without penalty.",
    "recommended_species": [
      "Human (Base)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Intimidate",
      "Diplomacy",
      "Athletics",
      "Ballistic",
      "Energy"
    ],
    "recommended_features": [
      "combat-combat-expertise",
      "general-tough",
      "combat-weapon-focus",
      "skill-silver-tongue"
    ],
    "faction_subdivisions": [
      "Coalition (Rangers)",
      "Outworlds (Sheriffs)"
    ],
    "v6_id": "archetype_the_marshal",
    "archetype_number": 14,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Investigation)",
      "Streetwise",
      "Knowledge (Survival)",
      "Insight",
      "Alertness",
      "Vocation (Constable)"
    ],
    "signature_features_detail": [
      {
        "name": "Frontier Justice",
        "prerequisite": "Chosen Combat Skill 1",
        "benefit": "+2 Weapon Damage against targets carrying verified legal bounties or active warrants.",
        "notes": "Combat"
      },
      {
        "name": "Wildstalker",
        "prerequisite": "Knowledge (Survival) 6",
        "benefit": "Track targets across natural terrain using Knowledge (Survival) at full Movement Speed without penalty.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-munitions-magnate",
    "name": "The Munitions Magnate",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "Focuses on the trade of weapons and military equipment. They have access to cutting-edge technology and sell it at a premium.",
    "flavor": "You understand that peace is expensive, but war is profitable. You are the ultimate enabler, providing the tools of destruction that topple regimes. You are never outgunned because you supply the guns.",
    "quote": "\"I don't pull the trigger. I just ensure it works when you do.\"",
    "core_concept": "Merchant / Tech / Heavy Support",
    "recommended_occupations": [
      "Merchant",
      "Criminal"
    ],
    "recommended_origins": [
      "Industrial",
      "Urban",
      "Militaristic"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "Coalition of Independent Worlds",
      "Impyrium Dominion"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Intellect",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Diplomacy",
      "Insight",
      "Knowledge (Technology)",
      "Streetwise"
    ],
    "signature_features": [
      "Weapons Expert",
      "Black Market Connections"
    ],
    "tactical_role": "Supply the team with top-tier gear, identify enemy weaponry, negotiate with warlords",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Focuses on the trade of weapons and military equipment. They have access to cutting-edge technology and sell it at a premium.\n\n*You understand that peace is expensive, but war is profitable. You are the ultimate enabler, providing the tools of destruction that topple regimes. You are never outgunned because you supply the guns.*\n\n_\"I don't pull the trigger. I just ensure it works when you do.\"_",
    "keywords": "munitions magnate, sentinel, defender, stability, order, merchant, tech",
    "negative_keywords": "mindless-brute, reckless, illiterate, chaotic-anarchist, unreliable",
    "signature_traits": [
      "Weapons Expert",
      "Black Market Connections"
    ],
    "traits": [
      "Weapons Expert",
      "Black Market Connections"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Munitions Magnate [Archetype 03 of 100]\n\nFocuses on the trade of weapons and military equipment. They have access to cutting-edge technology and sell it at a premium.\n\n*You understand that peace is expensive, but war is profitable. You are the ultimate enabler, providing the tools of destruction that topple regimes. You are never outgunned because you supply the guns.*\n\n> *\"I don't pull the trigger. I just ensure it works when you do.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Merchant / Tech / Heavy Support\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Insight, Knowledge (Technology), Streetwise\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Armorer), Vocation (Weaponsmith), Bluff, Barter, Knowledge (Appraisal), Knowledge (Trade)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Weapons Expert, Black Market Connections\n- **Recommended Occupations:** Merchant, Criminal\n- **Recommended Origins:** Industrial, Urban, Militaristic\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), Coalition of Independent Worlds, Impyrium Dominion\n- **Tactical Role:** Supply the team with top-tier gear, identify enemy weaponry, negotiate with warlords\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Weapons Expert (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Chosen Combat Skill 1\n- **Classification:** Combat / Multiple\n- **Benefit / Effect:** +1 Strike with 1 chosen weapon group.\n\n### Black Market Connections (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Bypass local Law Level restrictions up to TL 4 and gain a permanent 10% Credit discount from non-aligned syndicates or black-market brokers. (See Section III.3; 2 CP for #03 & #44.)",
    "full_text": "# The Munitions Magnate [Archetype 03 of 100]\n\nFocuses on the trade of weapons and military equipment. They have access to cutting-edge technology and sell it at a premium.\n\n*You understand that peace is expensive, but war is profitable. You are the ultimate enabler, providing the tools of destruction that topple regimes. You are never outgunned because you supply the guns.*\n\n> *\"I don't pull the trigger. I just ensure it works when you do.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Merchant / Tech / Heavy Support\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Insight, Knowledge (Technology), Streetwise\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Armorer), Vocation (Weaponsmith), Bluff, Barter, Knowledge (Appraisal), Knowledge (Trade)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Weapons Expert, Black Market Connections\n- **Recommended Occupations:** Merchant, Criminal\n- **Recommended Origins:** Industrial, Urban, Militaristic\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), Coalition of Independent Worlds, Impyrium Dominion\n- **Tactical Role:** Supply the team with top-tier gear, identify enemy weaponry, negotiate with warlords\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Weapons Expert (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Chosen Combat Skill 1\n- **Classification:** Combat / Multiple\n- **Benefit / Effect:** +1 Strike with 1 chosen weapon group.\n\n### Black Market Connections (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Bypass local Law Level restrictions up to TL 4 and gain a permanent 10% Credit discount from non-aligned syndicates or black-market brokers. (See Section III.3; 2 CP for #03 & #44.)",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Android",
      "Cyberform Human"
    ],
    "recommended_skills": [
      "Diplomacy",
      "Insight",
      "Technology",
      "Streetwise"
    ],
    "recommended_features": [
      "general-lightning-calculator",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Arms Division)",
      "Coalition (Gun-Runners)",
      "Impyrium (Heirloom Brokers)"
    ],
    "v6_id": "archetype_the_munitions_magnate",
    "archetype_number": 3,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Armorer)",
      "Vocation (Weaponsmith)",
      "Bluff",
      "Barter",
      "Knowledge (Appraisal)",
      "Knowledge (Trade)"
    ],
    "signature_features_detail": [
      {
        "name": "Weapons Expert",
        "prerequisite": "Chosen Combat Skill 1",
        "benefit": "+1 Strike with 1 chosen weapon group.",
        "notes": "Combat / Multiple"
      },
      {
        "name": "Black Market Connections",
        "prerequisite": "Charisma 1",
        "benefit": "Bypass local Law Level restrictions up to TL 4 and gain a permanent 10% Credit discount from non-aligned syndicates or black-market brokers. (See Section III.3; 2 CP for #03 & #44.)",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-muscle",
    "name": "The Muscle",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "A hardworking individual contributing through physical labor and endurance.",
    "flavor": "You are the strength that builds empires. You lift, carry, and endure. When machines fail or finesse is not enough, you provide the raw power to move the world.",
    "quote": "\"Heavy lifting? That's just a warm-up.\"",
    "core_concept": "Utility / Strength / Endurance",
    "recommended_occupations": [
      "Citizen",
      "Builder"
    ],
    "recommended_origins": [
      "Industrial",
      "Colony",
      "Urban"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Outworlds",
      "The Mekan Collective"
    ],
    "primary_attribute": "Strength",
    "secondary_attribute": "Stamina",
    "key_attributes": "Strength (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Athletics",
      "Vocation (Laborer)",
      "Unarmed",
      "Knowledge (Trade)"
    ],
    "signature_features": [
      "Strong Back",
      "Skilled Worker"
    ],
    "tactical_role": "Clearing debris, carrying heavy gear, grappling enemies",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A hardworking individual contributing through physical labor and endurance.\n\n*You are the strength that builds empires. You lift, carry, and endure. When machines fail or finesse is not enough, you provide the raw power to move the world.*\n\n_\"Heavy lifting? That's just a warm-up.\"_",
    "keywords": "muscle, sentinel, defender, stability, order, utility, strength",
    "negative_keywords": "chaotic-anarchist, unreliable, reckless-gambler",
    "signature_traits": [
      "Strong Back",
      "Skilled Worker"
    ],
    "traits": [
      "Strong Back",
      "Skilled Worker"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Muscle [Archetype 19 of 100]\n\nA hardworking individual contributing through physical labor and endurance.\n\n*You are the strength that builds empires. You lift, carry, and endure. When machines fail or finesse is not enough, you provide the raw power to move the world.*\n\n> *\"Heavy lifting? That's just a warm-up.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Utility / Strength / Endurance\n- **Key Attributes (25 CP):** Strength (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Athletics, Vocation (Laborer), Unarmed, Knowledge (Trade)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Intimidate, Knowledge (Survival), Alertness, Melee, Defense, Vocation (Transporter)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Strong Back, Skilled Worker\n- **Recommended Occupations:** Citizen, Builder\n- **Recommended Origins:** Industrial, Colony, Urban\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Outworlds, The Mekan Collective\n- **Tactical Role:** Clearing debris, carrying heavy gear, grappling enemies\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Strong Back (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Strength 1\n- **Classification:** General\n- **Benefit / Effect:** Double base carrying and lifting capacity; ignore minor encumbrance penalties.\n\n### Skilled Worker (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Chosen Vocation 1\n- **Classification:** Skill / Multiple\n- **Benefit / Effect:** +2 competence bonus on 1 chosen Vocation skill.",
    "full_text": "# The Muscle [Archetype 19 of 100]\n\nA hardworking individual contributing through physical labor and endurance.\n\n*You are the strength that builds empires. You lift, carry, and endure. When machines fail or finesse is not enough, you provide the raw power to move the world.*\n\n> *\"Heavy lifting? That's just a warm-up.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Utility / Strength / Endurance\n- **Key Attributes (25 CP):** Strength (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Athletics, Vocation (Laborer), Unarmed, Knowledge (Trade)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Intimidate, Knowledge (Survival), Alertness, Melee, Defense, Vocation (Transporter)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Strong Back, Skilled Worker\n- **Recommended Occupations:** Citizen, Builder\n- **Recommended Origins:** Industrial, Colony, Urban\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Outworlds, The Mekan Collective\n- **Tactical Role:** Clearing debris, carrying heavy gear, grappling enemies\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Strong Back (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Strength 1\n- **Classification:** General\n- **Benefit / Effect:** Double base carrying and lifting capacity; ignore minor encumbrance penalties.\n\n### Skilled Worker (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Chosen Vocation 1\n- **Classification:** Skill / Multiple\n- **Benefit / Effect:** +2 competence bonus on 1 chosen Vocation skill.",
    "recommended_species": [
      "Human (Base)",
      "Android",
      "Cyberform Human",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Athletics",
      "Laborer",
      "Unarmed",
      "Trade"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Worker Caste)",
      "Mekan (Drones)"
    ],
    "v6_id": "archetype_the_muscle",
    "archetype_number": 19,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Intimidate",
      "Knowledge (Survival)",
      "Alertness",
      "Melee",
      "Defense",
      "Vocation (Transporter)"
    ],
    "signature_features_detail": [
      {
        "name": "Strong Back",
        "prerequisite": "Strength 1",
        "benefit": "Double base carrying and lifting capacity; ignore minor encumbrance penalties.",
        "notes": "General"
      },
      {
        "name": "Skilled Worker",
        "prerequisite": "Chosen Vocation 1",
        "benefit": "+2 competence bonus on 1 chosen Vocation skill.",
        "notes": "Skill / Multiple"
      }
    ]
  },
  {
    "id": "archetype-protector",
    "name": "The Protector",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "Protects high-profile individuals or cargo. Experienced in personal security and close-quarters combat.",
    "flavor": "You are the wall that refuses to break. Your job isn't to kill the enemy; it's to make sure your charge survives to see tomorrow. In a universe of assassins and snipers, your vigilance is the only thing keeping the mission alive.",
    "quote": "\"Get behind me.\"",
    "core_concept": "Tank / Defender / Interceptor",
    "recommended_occupations": [
      "Soldier",
      "Drifter"
    ],
    "recommended_origins": [
      "Urban",
      "Militaristic",
      "Leisure"
    ],
    "recommended_factions": [
      "Impyrium Dominion",
      "Dracon Dynasty",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "primary_attribute": "Stamina",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Stamina (+3 Primary — 15 CP), Wisdom or Intellect (+2 Secondary — 10 CP, raising Perception Base)",
    "essential_skills": [
      "Athletics",
      "Alertness",
      "Intimidate",
      "Melee or Ballistic"
    ],
    "signature_features": [
      "Protective Stance",
      "Situational Alertness"
    ],
    "tactical_role": "Take damage for the team, control melee engagement zones",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Protects high-profile individuals or cargo. Experienced in personal security and close-quarters combat.\n\n*You are the wall that refuses to break. Your job isn't to kill the enemy; it's to make sure your charge survives to see tomorrow. In a universe of assassins and snipers, your vigilance is the only thing keeping the mission alive.*\n\n_\"Get behind me.\"_",
    "keywords": "protector, sentinel, defender, stability, order, tank, interceptor",
    "negative_keywords": "fragile, unarmored, timid, evasive-sniper, chaotic-anarchist",
    "signature_traits": [
      "Protective Stance",
      "Situational Alertness"
    ],
    "traits": [
      "Protective Stance",
      "Situational Alertness"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Protector [Archetype 04 of 100]\n\nProtects high-profile individuals or cargo. Experienced in personal security and close-quarters combat.\n\n*You are the wall that refuses to break. Your job isn't to kill the enemy; it's to make sure your charge survives to see tomorrow. In a universe of assassins and snipers, your vigilance is the only thing keeping the mission alive.*\n\n> *\"Get behind me.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Tank / Defender / Interceptor\n- **Key Attributes (25 CP):** Stamina (+3 Primary — 15 CP), Wisdom or Intellect (+2 Secondary — 10 CP, raising Perception Base)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Athletics, Alertness, Intimidate, Melee or Ballistic\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Defense, Insight, Knowledge (Medicine), Unarmed, Energy, Vocation (Constable)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Protective Stance, Situational Alertness\n- **Recommended Occupations:** Soldier, Drifter\n- **Recommended Origins:** Urban, Militaristic, Leisure\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Take damage for the team, control melee engagement zones\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Protective Stance (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Minor Action: halve Movement Speed to project a 5 ft (2 m) Interdiction Zone; foes moving through must pass Athletics vs. your Intimidate or Melee or halt and provoke a free Unarmed/Melee Opportunity Attack. (See Section III.4.)\n\n### Situational Alertness (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Alertness 1\n- **Classification:** Combat\n- **Benefit / Effect:** Cannot be Flanked by opponents of equal or lower Tier (LAW-24).",
    "full_text": "# The Protector [Archetype 04 of 100]\n\nProtects high-profile individuals or cargo. Experienced in personal security and close-quarters combat.\n\n*You are the wall that refuses to break. Your job isn't to kill the enemy; it's to make sure your charge survives to see tomorrow. In a universe of assassins and snipers, your vigilance is the only thing keeping the mission alive.*\n\n> *\"Get behind me.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Tank / Defender / Interceptor\n- **Key Attributes (25 CP):** Stamina (+3 Primary — 15 CP), Wisdom or Intellect (+2 Secondary — 10 CP, raising Perception Base)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Athletics, Alertness, Intimidate, Melee or Ballistic\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Defense, Insight, Knowledge (Medicine), Unarmed, Energy, Vocation (Constable)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Protective Stance, Situational Alertness\n- **Recommended Occupations:** Soldier, Drifter\n- **Recommended Origins:** Urban, Militaristic, Leisure\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Take damage for the team, control melee engagement zones\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Protective Stance (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Minor Action: halve Movement Speed to project a 5 ft (2 m) Interdiction Zone; foes moving through must pass Athletics vs. your Intimidate or Melee or halt and provoke a free Unarmed/Melee Opportunity Attack. (See Section III.4.)\n\n### Situational Alertness (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Alertness 1\n- **Classification:** Combat\n- **Benefit / Effect:** Cannot be Flanked by opponents of equal or lower Tier (LAW-24).",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Draconian (Scaled Aeld)",
      "Draconic Human"
    ],
    "recommended_skills": [
      "Athletics",
      "Alertness",
      "Intimidate",
      "Melee",
      "Ballistic"
    ],
    "recommended_features": [
      "combat-combat-expertise",
      "general-tough",
      "combat-weapon-focus"
    ],
    "faction_subdivisions": [
      "Impyrium (Praetorians)",
      "Dynasty (House Guard)",
      "Syndicate (Asset Protection)"
    ],
    "v6_id": "archetype_the_protector",
    "archetype_number": 4,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Defense",
      "Insight",
      "Knowledge (Medicine)",
      "Unarmed",
      "Energy",
      "Vocation (Constable)"
    ],
    "signature_features_detail": [
      {
        "name": "Protective Stance",
        "prerequisite": "Stamina 1",
        "benefit": "1 Minor Action: halve Movement Speed to project a 5 ft (2 m) Interdiction Zone; foes moving through must pass Athletics vs. your Intimidate or Melee or halt and provoke a free Unarmed/Melee Opportunity Attack. (See Section III.4.)",
        "notes": "Combat"
      },
      {
        "name": "Situational Alertness",
        "prerequisite": "Wisdom 1, Alertness 1",
        "benefit": "Cannot be Flanked by opponents of equal or lower Tier (LAW-24).",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-quartermaster",
    "name": "The Quartermaster",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "A resourceful individual who manages supplies, equipment, and finances.",
    "flavor": "You make sure the guns have ammo and the engines have fuel. You are the master of inventory, finding value in scrap and ensuring the team is never caught empty-handed.",
    "quote": "\"A soldier without bullets is just a target. I make sure you aren't targets.\"",
    "core_concept": "Economy / Support / Logistics",
    "recommended_occupations": [
      "Merchant",
      "Soldier"
    ],
    "recommended_origins": [
      "Militaristic",
      "Spacer",
      "Industrial"
    ],
    "recommended_factions": [
      "The Outworlds",
      "Impyrium Dominion",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Technology)",
      "Knowledge (Appraisal)",
      "Knowledge (Logistics)",
      "Barter"
    ],
    "signature_features": [
      "Resourceful",
      "Master of Logistics"
    ],
    "tactical_role": "Managing party inventory, sourcing specific gear, identifying loot value",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A resourceful individual who manages supplies, equipment, and finances.\n\n*You make sure the guns have ammo and the engines have fuel. You are the master of inventory, finding value in scrap and ensuring the team is never caught empty-handed.*\n\n_\"A soldier without bullets is just a target. I make sure you aren't targets.\"_",
    "keywords": "quartermaster, sentinel, defender, stability, order, economy, support",
    "negative_keywords": "mindless-brute, reckless, illiterate, chaotic-anarchist, unreliable",
    "signature_traits": [
      "Resourceful",
      "Master of Logistics"
    ],
    "traits": [
      "Resourceful",
      "Master of Logistics"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Quartermaster [Archetype 15 of 100]\n\nA resourceful individual who manages supplies, equipment, and finances.\n\n*You make sure the guns have ammo and the engines have fuel. You are the master of inventory, finding value in scrap and ensuring the team is never caught empty-handed.*\n\n> *\"A soldier without bullets is just a target. I make sure you aren't targets.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Economy / Support / Logistics\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Knowledge (Appraisal), Knowledge (Logistics), Barter\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Administrator), Vocation (Transporter), Knowledge (Computers), Diplomacy, Knowledge (Trade), Vocation (Salvager)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Resourceful, Master of Logistics\n- **Recommended Occupations:** Merchant, Soldier\n- **Recommended Origins:** Militaristic, Spacer, Industrial\n- **Recommended Factions:** The Outworlds, Impyrium Dominion, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Managing party inventory, sourcing specific gear, identifying loot value\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Resourceful (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** General\n- **Benefit / Effect:** Spend 10 minutes scavenging destroyed constructs, vehicles, or mecha to recover 1 + Vocation (Salvager or Mechanic) Skill Stage (minimum 2) usable component units or power cells.\n\n### Master of Logistics (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Vocation (Administrator) 6 or Knowledge (Logistics) 6\n- **Classification:** General\n- **Benefit / Effect:** Squad never suffers standard ammunition, power-cell, or field-ration depletion during routine operations.",
    "full_text": "# The Quartermaster [Archetype 15 of 100]\n\nA resourceful individual who manages supplies, equipment, and finances.\n\n*You make sure the guns have ammo and the engines have fuel. You are the master of inventory, finding value in scrap and ensuring the team is never caught empty-handed.*\n\n> *\"A soldier without bullets is just a target. I make sure you aren't targets.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Economy / Support / Logistics\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Knowledge (Appraisal), Knowledge (Logistics), Barter\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Administrator), Vocation (Transporter), Knowledge (Computers), Diplomacy, Knowledge (Trade), Vocation (Salvager)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Resourceful, Master of Logistics\n- **Recommended Occupations:** Merchant, Soldier\n- **Recommended Origins:** Militaristic, Spacer, Industrial\n- **Recommended Factions:** The Outworlds, Impyrium Dominion, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Managing party inventory, sourcing specific gear, identifying loot value\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Resourceful (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** General\n- **Benefit / Effect:** Spend 10 minutes scavenging destroyed constructs, vehicles, or mecha to recover 1 + Vocation (Salvager or Mechanic) Skill Stage (minimum 2) usable component units or power cells.\n\n### Master of Logistics (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Vocation (Administrator) 6 or Knowledge (Logistics) 6\n- **Classification:** General\n- **Benefit / Effect:** Squad never suffers standard ammunition, power-cell, or field-ration depletion during routine operations.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Technology",
      "Appraisal",
      "Logistics",
      "Barter"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Outworlds (Scavengers)",
      "Impyrium (Logistics)",
      "Syndicate (Supply)"
    ],
    "v6_id": "archetype_the_quartermaster",
    "archetype_number": 15,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Administrator)",
      "Vocation (Transporter)",
      "Knowledge (Computers)",
      "Diplomacy",
      "Knowledge (Trade)",
      "Vocation (Salvager)"
    ],
    "signature_features_detail": [
      {
        "name": "Resourceful",
        "prerequisite": "Intellect 1",
        "benefit": "Spend 10 minutes scavenging destroyed constructs, vehicles, or mecha to recover 1 + Vocation (Salvager or Mechanic) Skill Stage (minimum 2) usable component units or power cells.",
        "notes": "General"
      },
      {
        "name": "Master of Logistics",
        "prerequisite": "Vocation (Administrator) 6 or Knowledge (Logistics) 6",
        "benefit": "Squad never suffers standard ammunition, power-cell, or field-ration depletion during routine operations.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-security-officer",
    "name": "The Security Officer",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "A vigilant and disciplined individual who ensures the safety and security of their post.",
    "flavor": "You see what others miss. While they relax, you watch the exits. You are the first line of defense against infiltration and sabotage, securing the perimeter with professional detachment.",
    "quote": "\"Secure. For now.\"",
    "core_concept": "Perception / Defense / Area Denial",
    "recommended_occupations": [
      "Soldier",
      "Agent"
    ],
    "recommended_origins": [
      "Urban",
      "Industrial",
      "Leisure"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Entari Combine"
    ],
    "primary_attribute": "Wisdom",
    "secondary_attribute": "Intellect",
    "key_attributes": "Wisdom (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP, yielding Perception Base = +5)",
    "essential_skills": [
      "Alertness",
      "Insight",
      "Intimidate",
      "Ballistic or Energy"
    ],
    "signature_features": [
      "Keen Eye",
      "Guardian"
    ],
    "tactical_role": "Preventing ambushes, spotting hidden enemies, locking down areas",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A vigilant and disciplined individual who ensures the safety and security of their post.\n\n*You see what others miss. While they relax, you watch the exits. You are the first line of defense against infiltration and sabotage, securing the perimeter with professional detachment.*\n\n_\"Secure. For now.\"_",
    "keywords": "security officer, sentinel, defender, stability, order, perception, defense",
    "negative_keywords": "chaotic-anarchist, unreliable, reckless-gambler",
    "signature_traits": [
      "Keen Eye",
      "Guardian"
    ],
    "traits": [
      "Keen Eye",
      "Guardian"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Security Officer [Archetype 16 of 100]\n\nA vigilant and disciplined individual who ensures the safety and security of their post.\n\n*You see what others miss. While they relax, you watch the exits. You are the first line of defense against infiltration and sabotage, securing the perimeter with professional detachment.*\n\n> *\"Secure. For now.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Perception / Defense / Area Denial\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP, yielding Perception Base = +5)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Alertness, Insight, Intimidate, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Investigation), Streetwise, Athletics, Defense, Knowledge (Computers), Vocation (Constable)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Keen Eye, Guardian\n- **Recommended Occupations:** Soldier, Agent\n- **Recommended Origins:** Urban, Industrial, Leisure\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Entari Combine\n- **Tactical Role:** Preventing ambushes, spotting hidden enemies, locking down areas\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Keen Eye (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Alertness 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 on Alertness checks to spot concealed threats, ambushes, and hidden enemies.\n\n### Guardian (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** Combat\n- **Benefit / Effect:** +2 Defense when adjacent (5 ft [2 m]) to a designated ward or VIP ally.",
    "full_text": "# The Security Officer [Archetype 16 of 100]\n\nA vigilant and disciplined individual who ensures the safety and security of their post.\n\n*You see what others miss. While they relax, you watch the exits. You are the first line of defense against infiltration and sabotage, securing the perimeter with professional detachment.*\n\n> *\"Secure. For now.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Perception / Defense / Area Denial\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP, yielding Perception Base = +5)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Alertness, Insight, Intimidate, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Investigation), Streetwise, Athletics, Defense, Knowledge (Computers), Vocation (Constable)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Keen Eye, Guardian\n- **Recommended Occupations:** Soldier, Agent\n- **Recommended Origins:** Urban, Industrial, Leisure\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Entari Combine\n- **Tactical Role:** Preventing ambushes, spotting hidden enemies, locking down areas\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Keen Eye (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Alertness 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 on Alertness checks to spot concealed threats, ambushes, and hidden enemies.\n\n### Guardian (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** Combat\n- **Benefit / Effect:** +2 Defense when adjacent (5 ft [2 m]) to a designated ward or VIP ally.",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Alertness",
      "Insight",
      "Intimidate",
      "Ballistic",
      "Energy"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Asset Protection)",
      "Entari Combine (Constables)"
    ],
    "v6_id": "archetype_the_security_officer",
    "archetype_number": 16,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Investigation)",
      "Streetwise",
      "Athletics",
      "Defense",
      "Knowledge (Computers)",
      "Vocation (Constable)"
    ],
    "signature_features_detail": [
      {
        "name": "Keen Eye",
        "prerequisite": "Wisdom 1, Alertness 1",
        "benefit": "+4 on Alertness checks to spot concealed threats, ambushes, and hidden enemies.",
        "notes": "Skill"
      },
      {
        "name": "Guardian",
        "prerequisite": "Wisdom 1",
        "benefit": "+2 Defense when adjacent (5 ft [2 m]) to a designated ward or VIP ally.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-settler",
    "name": "The Settler",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "A hardy individual who builds and maintains settlements in untamed worlds.",
    "flavor": "You turn wilderness into home. You are skilled in the practical arts of construction and defense, creating safe havens in the most hostile environments.",
    "quote": "\"We built this town with our own hands. We'll defend it the same way.\"",
    "core_concept": "Builder / Defender / Survivor",
    "recommended_occupations": [
      "Citizen",
      "Builder"
    ],
    "recommended_origins": [
      "Colony",
      "Agricultural",
      "Hostile"
    ],
    "recommended_factions": [
      "The Outworlds",
      "Coalition of Independent Worlds"
    ],
    "primary_attribute": "Stamina",
    "secondary_attribute": "Strength",
    "key_attributes": "Stamina (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Vocation (Laborer)",
      "Knowledge (Survival)",
      "Athletics",
      "Ballistic or Energy"
    ],
    "signature_features": [
      "Construction",
      "Frontier Resilience"
    ],
    "tactical_role": "Building cover, repairing structures, environmental survival",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A hardy individual who builds and maintains settlements in untamed worlds.\n\n*You turn wilderness into home. You are skilled in the practical arts of construction and defense, creating safe havens in the most hostile environments.*\n\n_\"We built this town with our own hands. We'll defend it the same way.\"_",
    "keywords": "settler, sentinel, defender, stability, order, builder, survivor",
    "negative_keywords": "chaotic-anarchist, unreliable, reckless-gambler",
    "signature_traits": [
      "Construction",
      "Frontier Resilience"
    ],
    "traits": [
      "Construction",
      "Frontier Resilience"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Settler [Archetype 17 of 100]\n\nA hardy individual who builds and maintains settlements in untamed worlds.\n\n*You turn wilderness into home. You are skilled in the practical arts of construction and defense, creating safe havens in the most hostile environments.*\n\n> *\"We built this town with our own hands. We'll defend it the same way.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Builder / Defender / Survivor\n- **Key Attributes (25 CP):** Stamina (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Vocation (Laborer), Knowledge (Survival), Athletics, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Architect), Vocation (Engineer), Knowledge (Medicine), Alertness, Vocation (Farmer), Knowledge (Nature)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Construction, Frontier Resilience\n- **Recommended Occupations:** Citizen, Builder\n- **Recommended Origins:** Colony, Agricultural, Hostile\n- **Recommended Factions:** The Outworlds, Coalition of Independent Worlds\n- **Tactical Role:** Building cover, repairing structures, environmental survival\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Construction (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Vocation (Engineer) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Halve the time required to construct field fortifications, shelters, and defensive emplacements.\n\n### Frontier Resilience (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** Ability\n- **Benefit / Effect:** Roll Fortitude Saves against natural climate, atmospheric, and environmental hazards with Advantage.",
    "full_text": "# The Settler [Archetype 17 of 100]\n\nA hardy individual who builds and maintains settlements in untamed worlds.\n\n*You turn wilderness into home. You are skilled in the practical arts of construction and defense, creating safe havens in the most hostile environments.*\n\n> *\"We built this town with our own hands. We'll defend it the same way.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Builder / Defender / Survivor\n- **Key Attributes (25 CP):** Stamina (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Vocation (Laborer), Knowledge (Survival), Athletics, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Architect), Vocation (Engineer), Knowledge (Medicine), Alertness, Vocation (Farmer), Knowledge (Nature)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Construction, Frontier Resilience\n- **Recommended Occupations:** Citizen, Builder\n- **Recommended Origins:** Colony, Agricultural, Hostile\n- **Recommended Factions:** The Outworlds, Coalition of Independent Worlds\n- **Tactical Role:** Building cover, repairing structures, environmental survival\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Construction (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Vocation (Engineer) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Halve the time required to construct field fortifications, shelters, and defensive emplacements.\n\n### Frontier Resilience (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** Ability\n- **Benefit / Effect:** Roll Fortitude Saves against natural climate, atmospheric, and environmental hazards with Advantage.",
    "recommended_species": [
      "Human (Base)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Laborer",
      "Survival",
      "Athletics",
      "Ballistic",
      "Energy"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "v6_id": "archetype_the_settler",
    "archetype_number": 17,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Architect)",
      "Vocation (Engineer)",
      "Knowledge (Medicine)",
      "Alertness",
      "Vocation (Farmer)",
      "Knowledge (Nature)"
    ],
    "signature_features_detail": [
      {
        "name": "Construction",
        "prerequisite": "Vocation (Engineer) 1",
        "benefit": "Halve the time required to construct field fortifications, shelters, and defensive emplacements.",
        "notes": "Skill"
      },
      {
        "name": "Frontier Resilience",
        "prerequisite": "Stamina 1",
        "benefit": "Roll Fortitude Saves against natural climate, atmospheric, and environmental hazards with Advantage.",
        "notes": "Ability"
      }
    ]
  },
  {
    "id": "archetype-shipmaster",
    "name": "The Shipmaster",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "A seasoned starship captain who commands a vessel and crew with expertise in trade and safety.",
    "flavor": "You are the master of the trade lanes. You navigate the complex web of commerce and law, ensuring your ship and cargo arrive intact and on time. You are a steady hand on the tiller of enterprise.",
    "quote": "\"Time is money, and we are ahead of schedule.\"",
    "core_concept": "Logistics / Transport / Leadership",
    "recommended_occupations": [
      "Merchant",
      "Drifter"
    ],
    "recommended_origins": [
      "Spacer",
      "Urban",
      "Industrial"
    ],
    "recommended_factions": [
      "The Outworlds",
      "The Entari Combine",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Charisma",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Technology)",
      "Leadership",
      "Diplomacy",
      "Knowledge (Trade)"
    ],
    "signature_features": [
      "Naval Expertise",
      "Commanding Presence"
    ],
    "tactical_role": "Managing ship operations, negotiating docking fees, avoiding piracy",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A seasoned starship captain who commands a vessel and crew with expertise in trade and safety.\n\n*You are the master of the trade lanes. You navigate the complex web of commerce and law, ensuring your ship and cargo arrive intact and on time. You are a steady hand on the tiller of enterprise.*\n\n_\"Time is money, and we are ahead of schedule.\"_",
    "keywords": "shipmaster, sentinel, defender, stability, order, logistics, transport",
    "negative_keywords": "mindless-brute, reckless, illiterate, chaotic-anarchist, unreliable",
    "signature_traits": [
      "Naval Expertise",
      "Commanding Presence"
    ],
    "traits": [
      "Naval Expertise",
      "Commanding Presence"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Shipmaster [Archetype 18 of 100]\n\nA seasoned starship captain who commands a vessel and crew with expertise in trade and safety.\n\n*You are the master of the trade lanes. You navigate the complex web of commerce and law, ensuring your ship and cargo arrive intact and on time. You are a steady hand on the tiller of enterprise.*\n\n> *\"Time is money, and we are ahead of schedule.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Logistics / Transport / Leadership\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Leadership, Diplomacy, Knowledge (Trade)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Piloting, Knowledge (Navigation), Vocation (Administrator), Intimidate, Knowledge (Logistics), Vocation (Transporter)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Naval Expertise, Commanding Presence\n- **Recommended Occupations:** Merchant, Drifter\n- **Recommended Origins:** Spacer, Urban, Industrial\n- **Recommended Factions:** The Outworlds, The Entari Combine, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Managing ship operations, negotiating docking fees, avoiding piracy\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Naval Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Piloting 1\n- **Classification:** Skill\n- **Benefit / Effect:** +2 Vehicle Defense to capital-class or multi-crew starships and naval vessels under your helm or command.\n\n### Commanding Presence (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Allies within 30 ft (10 m) who can see or hear you gain +1 to Will Saves.",
    "full_text": "# The Shipmaster [Archetype 18 of 100]\n\nA seasoned starship captain who commands a vessel and crew with expertise in trade and safety.\n\n*You are the master of the trade lanes. You navigate the complex web of commerce and law, ensuring your ship and cargo arrive intact and on time. You are a steady hand on the tiller of enterprise.*\n\n> *\"Time is money, and we are ahead of schedule.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Logistics / Transport / Leadership\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Leadership, Diplomacy, Knowledge (Trade)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Piloting, Knowledge (Navigation), Vocation (Administrator), Intimidate, Knowledge (Logistics), Vocation (Transporter)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Naval Expertise, Commanding Presence\n- **Recommended Occupations:** Merchant, Drifter\n- **Recommended Origins:** Spacer, Urban, Industrial\n- **Recommended Factions:** The Outworlds, The Entari Combine, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Managing ship operations, negotiating docking fees, avoiding piracy\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Naval Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Piloting 1\n- **Classification:** Skill\n- **Benefit / Effect:** +2 Vehicle Defense to capital-class or multi-crew starships and naval vessels under your helm or command.\n\n### Commanding Presence (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Allies within 30 ft (10 m) who can see or hear you gain +1 to Will Saves.",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Technology",
      "Leadership",
      "Diplomacy",
      "Trade"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Outworlds (Freighters)",
      "Entari Combine (Trade Fleet)"
    ],
    "v6_id": "archetype_the_shipmaster",
    "archetype_number": 18,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Piloting",
      "Knowledge (Navigation)",
      "Vocation (Administrator)",
      "Intimidate",
      "Knowledge (Logistics)",
      "Vocation (Transporter)"
    ],
    "signature_features_detail": [
      {
        "name": "Naval Expertise",
        "prerequisite": "Piloting 1",
        "benefit": "+2 Vehicle Defense to capital-class or multi-crew starships and naval vessels under your helm or command.",
        "notes": "Skill"
      },
      {
        "name": "Commanding Presence",
        "prerequisite": "Charisma 2",
        "benefit": "Allies within 30 ft (10 m) who can see or hear you gain +1 to Will Saves.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-shock-trooper",
    "name": "The Shock Trooper",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "Disciplined soldier serving on navy vessels. Expert in boarding actions and zero-g combat.",
    "flavor": "You fight where others freeze. Vacuum, zero-g, tight corridors—this is your home. You are the tip of the spear in ship-to-ship actions, breaching hulls and taking bridges while the universe tries to kill you.",
    "quote": "\"Gravity is a crutch. Mag-lock and load.\"",
    "core_concept": "Combat / Environmental Specialist",
    "recommended_occupations": [
      "Soldier",
      "Drifter"
    ],
    "recommended_origins": [
      "Spacer",
      "Militaristic",
      "Aquatic"
    ],
    "recommended_factions": [
      "Impyrium Dominion",
      "Incorporated Planetary Syndication (The Syndicate)",
      "Dracon Dynasty"
    ],
    "primary_attribute": "Agility",
    "secondary_attribute": "Strength",
    "key_attributes": "Agility (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Athletics",
      "Acrobatics",
      "Knowledge (Tactics)",
      "Ballistic or Energy"
    ],
    "signature_features": [
      "Zero-G Combat",
      "Boarding Party"
    ],
    "tactical_role": "Fighting in hazardous environments/vacuum, breaching ships",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Disciplined soldier serving on navy vessels. Expert in boarding actions and zero-g combat.\n\n*You fight where others freeze. Vacuum, zero-g, tight corridors—this is your home. You are the tip of the spear in ship-to-ship actions, breaching hulls and taking bridges while the universe tries to kill you.*\n\n_\"Gravity is a crutch. Mag-lock and load.\"_",
    "keywords": "shock trooper, sentinel, defender, stability, order, combat, environmental specialist",
    "negative_keywords": "chaotic-anarchist, unreliable, reckless-gambler",
    "signature_traits": [
      "Zero-G Combat",
      "Boarding Party"
    ],
    "traits": [
      "Zero-G Combat",
      "Boarding Party"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Shock Trooper [Archetype 08 of 100]\n\nDisciplined soldier serving on navy vessels. Expert in boarding actions and zero-g combat.\n\n*You fight where others freeze. Vacuum, zero-g, tight corridors—this is your home. You are the tip of the spear in ship-to-ship actions, breaching hulls and taking bridges while the universe tries to kill you.*\n\n> *\"Gravity is a crutch. Mag-lock and load.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Combat / Environmental Specialist\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Athletics, Acrobatics, Knowledge (Tactics), Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Melee, Defense, Intimidate, Knowledge (Survival), Alertness, Piloting\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Zero-G Combat, Boarding Party\n- **Recommended Occupations:** Soldier, Drifter\n- **Recommended Origins:** Spacer, Militaristic, Aquatic\n- **Recommended Factions:** Impyrium Dominion, Incorporated Planetary Syndication (The Syndicate), Dracon Dynasty\n- **Tactical Role:** Fighting in hazardous environments/vacuum, breaching ships\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Zero-G Combat (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1\n- **Classification:** Combat\n- **Benefit / Effect:** Ignore movement and attack Disadvantage in microgravity and zero-gravity environments.\n\n### Boarding Party (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Strength 1 or Agility 1\n- **Classification:** Combat\n- **Benefit / Effect:** +2 Strike in enclosed starship corridors, airlocks, and breaching zones.",
    "full_text": "# The Shock Trooper [Archetype 08 of 100]\n\nDisciplined soldier serving on navy vessels. Expert in boarding actions and zero-g combat.\n\n*You fight where others freeze. Vacuum, zero-g, tight corridors—this is your home. You are the tip of the spear in ship-to-ship actions, breaching hulls and taking bridges while the universe tries to kill you.*\n\n> *\"Gravity is a crutch. Mag-lock and load.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Combat / Environmental Specialist\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Athletics, Acrobatics, Knowledge (Tactics), Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Melee, Defense, Intimidate, Knowledge (Survival), Alertness, Piloting\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Zero-G Combat, Boarding Party\n- **Recommended Occupations:** Soldier, Drifter\n- **Recommended Origins:** Spacer, Militaristic, Aquatic\n- **Recommended Factions:** Impyrium Dominion, Incorporated Planetary Syndication (The Syndicate), Dracon Dynasty\n- **Tactical Role:** Fighting in hazardous environments/vacuum, breaching ships\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Zero-G Combat (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1\n- **Classification:** Combat\n- **Benefit / Effect:** Ignore movement and attack Disadvantage in microgravity and zero-gravity environments.\n\n### Boarding Party (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Strength 1 or Agility 1\n- **Classification:** Combat\n- **Benefit / Effect:** +2 Strike in enclosed starship corridors, airlocks, and breaching zones.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Draconian (Scaled Aeld)",
      "Draconic Human"
    ],
    "recommended_skills": [
      "Athletics",
      "Acrobatics",
      "Tactics",
      "Ballistic",
      "Energy"
    ],
    "recommended_features": [
      "combat-combat-expertise",
      "general-tough",
      "combat-weapon-focus"
    ],
    "faction_subdivisions": [
      "Impyrium (Void Marines)",
      "Syndicate (Drop Troops)",
      "Dynasty (Knights)"
    ],
    "v6_id": "archetype_the_shock_trooper",
    "archetype_number": 8,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Melee",
      "Defense",
      "Intimidate",
      "Knowledge (Survival)",
      "Alertness",
      "Piloting"
    ],
    "signature_features_detail": [
      {
        "name": "Zero-G Combat",
        "prerequisite": "Agility 1",
        "benefit": "Ignore movement and attack Disadvantage in microgravity and zero-gravity environments.",
        "notes": "Combat"
      },
      {
        "name": "Boarding Party",
        "prerequisite": "Strength 1 or Agility 1",
        "benefit": "+2 Strike in enclosed starship corridors, airlocks, and breaching zones.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-veteran",
    "name": "The Veteran",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "Brave and disciplined, skilled in combat and tactics. The backbone of any fighting force.",
    "flavor": "You are the professional. You don't fight for glory or gold, but for the mission and the person next to you. You bring discipline, tactics, and unwavering resolve to a chaotic universe.",
    "quote": "\"Check your corners. Stay sharp. We move on my mark.\"",
    "core_concept": "DPS / Tank / Reliable",
    "recommended_occupations": [
      "Soldier"
    ],
    "recommended_origins": [
      "Militaristic",
      "Hostile",
      "Colony"
    ],
    "recommended_factions": [
      "Coalition of Independent Worlds",
      "Dracon Dynasty",
      "The Outworlds"
    ],
    "primary_attribute": "Strength",
    "secondary_attribute": "Stamina",
    "key_attributes": "Strength or Agility (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Acrobatics",
      "Alertness",
      "Athletics",
      "Ballistic or Energy"
    ],
    "signature_features": [
      "Combat Expertise",
      "Unflinching"
    ],
    "tactical_role": "Frontline combat, holding ground, reliable damage output",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Brave and disciplined, skilled in combat and tactics. The backbone of any fighting force.\n\n*You are the professional. You don't fight for glory or gold, but for the mission and the person next to you. You bring discipline, tactics, and unwavering resolve to a chaotic universe.*\n\n_\"Check your corners. Stay sharp. We move on my mark.\"_",
    "keywords": "veteran, sentinel, defender, stability, order, dps, tank",
    "negative_keywords": "fragile, unarmored, timid, evasive-sniper, chaotic-anarchist",
    "signature_traits": [
      "Combat Expertise",
      "Unflinching"
    ],
    "traits": [
      "Combat Expertise",
      "Unflinching"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Veteran [Archetype 10 of 100]\n\nBrave and disciplined, skilled in combat and tactics. The backbone of any fighting force.\n\n*You are the professional. You don't fight for glory or gold, but for the mission and the person next to you. You bring discipline, tactics, and unwavering resolve to a chaotic universe.*\n\n> *\"Check your corners. Stay sharp. We move on my mark.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** DPS / Tank / Reliable\n- **Key Attributes (25 CP):** Strength or Agility (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Acrobatics, Alertness, Athletics, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Tactics), Knowledge (Survival), Knowledge (Medicine), Intimidate, Defense, Vocation (Soldier)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Combat Expertise, Unflinching\n- **Recommended Occupations:** Soldier\n- **Recommended Origins:** Militaristic, Hostile, Colony\n- **Recommended Factions:** Coalition of Independent Worlds, Dracon Dynasty, The Outworlds\n- **Tactical Role:** Frontline combat, holding ground, reliable damage output\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Combat Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Combat\n- **Benefit / Effect:** Trade up to -5 Strike (capped at Combat Skill Rank) for an equal +1-for-1 Defense bonus until your next turn.\n\n### Unflinching (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 2\n- **Classification:** Ability\n- **Benefit / Effect:** Roll Fortitude Saves against Stun, Poison, and Pain effects with Advantage.",
    "full_text": "# The Veteran [Archetype 10 of 100]\n\nBrave and disciplined, skilled in combat and tactics. The backbone of any fighting force.\n\n*You are the professional. You don't fight for glory or gold, but for the mission and the person next to you. You bring discipline, tactics, and unwavering resolve to a chaotic universe.*\n\n> *\"Check your corners. Stay sharp. We move on my mark.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** DPS / Tank / Reliable\n- **Key Attributes (25 CP):** Strength or Agility (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Acrobatics, Alertness, Athletics, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Tactics), Knowledge (Survival), Knowledge (Medicine), Intimidate, Defense, Vocation (Soldier)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Combat Expertise, Unflinching\n- **Recommended Occupations:** Soldier\n- **Recommended Origins:** Militaristic, Hostile, Colony\n- **Recommended Factions:** Coalition of Independent Worlds, Dracon Dynasty, The Outworlds\n- **Tactical Role:** Frontline combat, holding ground, reliable damage output\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Combat Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Combat\n- **Benefit / Effect:** Trade up to -5 Strike (capped at Combat Skill Rank) for an equal +1-for-1 Defense bonus until your next turn.\n\n### Unflinching (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 2\n- **Classification:** Ability\n- **Benefit / Effect:** Roll Fortitude Saves against Stun, Poison, and Pain effects with Advantage.",
    "recommended_species": [
      "Human (Base)",
      "Draconian (Scaled Aeld)",
      "Draconic Human",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Acrobatics",
      "Alertness",
      "Athletics",
      "Ballistic",
      "Energy"
    ],
    "recommended_features": [
      "combat-combat-expertise",
      "general-tough",
      "combat-weapon-focus"
    ],
    "faction_subdivisions": [
      "Coalition (Rangers)",
      "Dynasty (Men-at-Arms)",
      "Outworlds (Survivors)"
    ],
    "v6_id": "archetype_the_veteran",
    "archetype_number": 10,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Tactics)",
      "Knowledge (Survival)",
      "Knowledge (Medicine)",
      "Intimidate",
      "Defense",
      "Vocation (Soldier)"
    ],
    "signature_features_detail": [
      {
        "name": "Combat Expertise",
        "prerequisite": "Intellect 1",
        "benefit": "Trade up to -5 Strike (capped at Combat Skill Rank) for an equal +1-for-1 Defense bonus until your next turn.",
        "notes": "Combat"
      },
      {
        "name": "Unflinching",
        "prerequisite": "Stamina 2",
        "benefit": "Roll Fortitude Saves against Stun, Poison, and Pain effects with Advantage.",
        "notes": "Ability"
      }
    ]
  },
  {
    "id": "archetype-warden",
    "name": "The Warden",
    "sphere": "Sentinels (The Stabilizers)",
    "summary": "A protector of forests and natural habitats, skilled in both magic and combat to defend the wild.",
    "flavor": "You are the immunity of the living world. You stand between the encroaching machine and the sacred grove, wielding the raw power of nature to crush those who would despoil it. You do not just fight for a cause; you fight for existence itself.",
    "quote": "\"The forest is not empty. It is merely holding its breath.\"",
    "core_concept": "Hybrid (Magic/Melee) / Defender",
    "recommended_occupations": [
      "Adept",
      "Scout"
    ],
    "recommended_origins": [
      "Agricultural",
      "Enlightened",
      "Hostile"
    ],
    "recommended_factions": [
      "Auluran Clans",
      "The Alterian Enclave",
      "The Entari Combine"
    ],
    "primary_attribute": "Wisdom",
    "secondary_attribute": "Strength",
    "key_attributes": "Wisdom (+3 Primary — 15 CP), Strength or Agility (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Athletics",
      "Stealth",
      "Knowledge (Survival)",
      "Discipline: Entropy (Order)"
    ],
    "signature_features": [
      "Guardian's Ward",
      "Nature's Wrath"
    ],
    "tactical_role": "Off-tank, terrain manipulation, healing support",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A protector of forests and natural habitats, skilled in both magic and combat to defend the wild.\n\n*You are the immunity of the living world. You stand between the encroaching machine and the sacred grove, wielding the raw power of nature to crush those who would despoil it. You do not just fight for a cause; you fight for existence itself.*\n\n_\"The forest is not empty. It is merely holding its breath.\"_",
    "keywords": "warden, sentinel, defender, stability, order, hybrid (magic, melee)",
    "negative_keywords": "fragile, unarmored, timid, evasive-sniper, chaotic-anarchist",
    "signature_traits": [
      "Guardian's Ward",
      "Nature's Wrath"
    ],
    "traits": [
      "Guardian's Ward",
      "Nature's Wrath"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Warden [Archetype 02 of 100]\n\nA protector of forests and natural habitats, skilled in both magic and combat to defend the wild.\n\n*You are the immunity of the living world. You stand between the encroaching machine and the sacred grove, wielding the raw power of nature to crush those who would despoil it. You do not just fight for a cause; you fight for existence itself.*\n\n> *\"The forest is not empty. It is merely holding its breath.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Hybrid (Magic/Melee) / Defender\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Strength or Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Athletics, Stealth, Knowledge (Survival), Discipline: Entropy (Order)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Alertness, Knowledge (Medicine), Vocation (Handler), Knowledge (Nature), Attune, Melee\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Guardian's Ward, Nature's Wrath\n- **Recommended Occupations:** Adept, Scout\n- **Recommended Origins:** Agricultural, Enlightened, Hostile\n- **Recommended Factions:** Auluran Clans, The Alterian Enclave, The Entari Combine\n- **Tactical Role:** Off-tank, terrain manipulation, healing support\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Guardian's Ward (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** Combat / Reaction\n- **Benefit / Effect:** 1 Reaction (30 ft [10 m]): grant targeted ally +3 Defense vs. triggering attack; if hit, halve net damage and transfer the remaining half to your Vitality. (See Section III.2.)\n\n### Nature's Wrath (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** 1 Minor Action (1 Essence, 0 KP per LAW-20): animate local flora within 30 ft (10 m) to entangle hostile targets (Reflex Save vs. Attune check or Halved Movement).",
    "full_text": "# The Warden [Archetype 02 of 100]\n\nA protector of forests and natural habitats, skilled in both magic and combat to defend the wild.\n\n*You are the immunity of the living world. You stand between the encroaching machine and the sacred grove, wielding the raw power of nature to crush those who would despoil it. You do not just fight for a cause; you fight for existence itself.*\n\n> *\"The forest is not empty. It is merely holding its breath.\"*\n\n## 80-CP Archetype Chassis (Sentinels — Sentinels (The Stabilizers))\n\n- **Core Concept:** Hybrid (Magic/Melee) / Defender\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Strength or Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Athletics, Stealth, Knowledge (Survival), Discipline: Entropy (Order)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Alertness, Knowledge (Medicine), Vocation (Handler), Knowledge (Nature), Attune, Melee\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Guardian's Ward, Nature's Wrath\n- **Recommended Occupations:** Adept, Scout\n- **Recommended Origins:** Agricultural, Enlightened, Hostile\n- **Recommended Factions:** Auluran Clans, The Alterian Enclave, The Entari Combine\n- **Tactical Role:** Off-tank, terrain manipulation, healing support\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Guardian's Ward (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** Combat / Reaction\n- **Benefit / Effect:** 1 Reaction (30 ft [10 m]): grant targeted ally +3 Defense vs. triggering attack; if hit, halve net damage and transfer the remaining half to your Vitality. (See Section III.2.)\n\n### Nature's Wrath (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** 1 Minor Action (1 Essence, 0 KP per LAW-20): animate local flora within 30 ft (10 m) to entangle hostile targets (Reflex Save vs. Attune check or Halved Movement).",
    "recommended_species": [
      "Human (Base)",
      "Alterian",
      "Sigal",
      "Dar (Auluran Hunter)",
      "Vajar (Wilder)"
    ],
    "recommended_skills": [
      "Athletics",
      "Stealth",
      "Survival",
      "Order"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Auluran (Protector Caste)",
      "Alterian Enclave (Rangers)",
      "Entari Combine (Gardeners)"
    ],
    "v6_id": "archetype_the_warden",
    "archetype_number": 2,
    "queue_id": "Q-016",
    "division": "Sentinels",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Alertness",
      "Knowledge (Medicine)",
      "Vocation (Handler)",
      "Knowledge (Nature)",
      "Attune",
      "Melee"
    ],
    "signature_features_detail": [
      {
        "name": "Guardian's Ward",
        "prerequisite": "Wisdom 1",
        "benefit": "1 Reaction (30 ft [10 m]): grant targeted ally +3 Defense vs. triggering attack; if hit, halve net damage and transfer the remaining half to your Vitality. (See Section III.2.)",
        "notes": "Combat / Reaction"
      },
      {
        "name": "Nature's Wrath",
        "prerequisite": "Wisdom 2, Awakened",
        "benefit": "1 Minor Action (1 Essence, 0 KP per LAW-20): animate local flora within 30 ft (10 m) to entangle hostile targets (Reflex Save vs. Attune check or Halved Movement).",
        "notes": "Special"
      }
    ]
  },
  {
    "id": "archetype-ace",
    "name": "The Ace",
    "sphere": "Operatives (The Artisans)",
    "summary": "Navigates starships through asteroids and blockades. Master of the stick.",
    "flavor": "You are the god of velocity. On the ground, you're just another grunt, but behind a yoke, you are untouchable. You weave through debris fields and dogfights with a grin, delivering the team exactly where they need to be.\"Hold on back there. I'm gonna try something stupid.\"",
    "quote": "\"Hold on back there. I'm gonna try something stupid.\"",
    "core_concept": "Vehicle Specialist / Transport",
    "recommended_occupations": [
      "Drifter",
      "Specialist"
    ],
    "recommended_origins": [
      "Spacer",
      "Militaristic",
      "Industrial"
    ],
    "recommended_factions": [
      "Coalition of Independent Worlds",
      "The Ascendancy",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "primary_attribute": "Agility",
    "secondary_attribute": "Intellect",
    "key_attributes": "Agility (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Technology)",
      "Piloting",
      "Alertness",
      "Heavy Weapons or Heavy Energy"
    ],
    "signature_features": [
      "Evasive Maneuvers",
      "Quick Reflexes"
    ],
    "tactical_role": "Ship combat, extraction, high-speed chases",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Navigates starships through asteroids and blockades. Master of the stick.\n\n*You are the god of velocity. On the ground, you're just another grunt, but behind a yoke, you are untouchable. You weave through debris fields and dogfights with a grin, delivering the team exactly where they need to be.\"Hold on back there. I'm gonna try something stupid.\"*\n\n_\"Hold on back there. I'm gonna try something stupid.\"_",
    "keywords": "ace, operative, artisan, adaptable, specialist, vehicle specialist, transport",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Evasive Maneuvers",
      "Quick Reflexes"
    ],
    "traits": [
      "Evasive Maneuvers",
      "Quick Reflexes"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Ace [Archetype 34 of 100]\n\nNavigates starships through asteroids and blockades. Master of the stick.\n\n*You are the god of velocity. On the ground, you're just another grunt, but behind a yoke, you are untouchable. You weave through debris fields and dogfights with a grin, delivering the team exactly where they need to be.\"Hold on back there. I'm gonna try something stupid.\"*\n\n> *\"Hold on back there. I'm gonna try something stupid.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Vehicle Specialist / Transport\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Piloting, Alertness, Heavy Weapons or Heavy Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Vocation (Engineer), Vocation (Mechanic), Acrobatics, Knowledge (Navigation), Knowledge (Tactics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Evasive Maneuvers, Quick Reflexes\n- **Recommended Occupations:** Drifter, Specialist\n- **Recommended Origins:** Spacer, Militaristic, Industrial\n- **Recommended Factions:** Coalition of Independent Worlds, The Ascendancy, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Ship combat, extraction, high-speed chases\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Evasive Maneuvers (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 2, Piloting 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Reaction (1/Round): substitute an active Piloting check for your vehicle's or starship's Defense against 1 incoming attack.\n\n### Quick Reflexes (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1\n- **Classification:** Combat\n- **Benefit / Effect:** +4 to Initiative checks; on Round 1 of combat, you may make 1 weapon attack as a Minor Action (-2 Strike).",
    "full_text": "# The Ace [Archetype 34 of 100]\n\nNavigates starships through asteroids and blockades. Master of the stick.\n\n*You are the god of velocity. On the ground, you're just another grunt, but behind a yoke, you are untouchable. You weave through debris fields and dogfights with a grin, delivering the team exactly where they need to be.\"Hold on back there. I'm gonna try something stupid.\"*\n\n> *\"Hold on back there. I'm gonna try something stupid.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Vehicle Specialist / Transport\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Piloting, Alertness, Heavy Weapons or Heavy Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Vocation (Engineer), Vocation (Mechanic), Acrobatics, Knowledge (Navigation), Knowledge (Tactics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Evasive Maneuvers, Quick Reflexes\n- **Recommended Occupations:** Drifter, Specialist\n- **Recommended Origins:** Spacer, Militaristic, Industrial\n- **Recommended Factions:** Coalition of Independent Worlds, The Ascendancy, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Ship combat, extraction, high-speed chases\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Evasive Maneuvers (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 2, Piloting 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Reaction (1/Round): substitute an active Piloting check for your vehicle's or starship's Defense against 1 incoming attack.\n\n### Quick Reflexes (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1\n- **Classification:** Combat\n- **Benefit / Effect:** +4 to Initiative checks; on Round 1 of combat, you may make 1 weapon attack as a Minor Action (-2 Strike).",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Technology",
      "Piloting",
      "Alertness",
      "Heavy Weapons",
      "Heavy Energy"
    ],
    "recommended_features": [
      "combat-combat-expertise",
      "general-tough",
      "combat-weapon-focus"
    ],
    "faction_subdivisions": [
      "Coalition (Smugglers)",
      "Ascendancy (Test Pilots)",
      "Syndicate (Interceptors)"
    ],
    "v6_id": "archetype_the_ace",
    "archetype_number": 34,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Computers)",
      "Vocation (Engineer)",
      "Vocation (Mechanic)",
      "Acrobatics",
      "Knowledge (Navigation)",
      "Knowledge (Tactics)"
    ],
    "signature_features_detail": [
      {
        "name": "Evasive Maneuvers",
        "prerequisite": "Agility 2, Piloting 1",
        "benefit": "1 Reaction (1/Round): substitute an active Piloting check for your vehicle's or starship's Defense against 1 incoming attack.",
        "notes": "Combat"
      },
      {
        "name": "Quick Reflexes",
        "prerequisite": "Agility 1",
        "benefit": "+4 to Initiative checks; on Round 1 of combat, you may make 1 weapon attack as a Minor Action (-2 Strike).",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-acrobat",
    "name": "The Acrobat",
    "sphere": "Operatives (The Artisans)",
    "summary": "A performer specializing in agility and stunts, often in zero-gravity.",
    "flavor": "You laugh at gravity. You move in ways that should be impossible, turning the battlefield into your stage. Whether swinging from rigging or dodging laser fire, your grace is your defense.\"Catch me if you can.\"",
    "quote": "\"Catch me if you can.\"",
    "core_concept": "Mobility / Evasion / Performance",
    "recommended_occupations": [
      "Entertainer",
      "Specialist"
    ],
    "recommended_origins": [
      "Leisure",
      "Spacer",
      "Urban"
    ],
    "recommended_factions": [
      "The Entari Combine",
      "The Outworlds"
    ],
    "primary_attribute": "Agility",
    "secondary_attribute": "Strength",
    "key_attributes": "Agility (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Acrobatics",
      "Athletics",
      "Dancing (or Acting)",
      "Vocation (Handler)"
    ],
    "signature_features": [
      "Daredevil",
      "Showmanship"
    ],
    "tactical_role": "Traversing difficult terrain, dodging attacks, distracting enemies",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A performer specializing in agility and stunts, often in zero-gravity.\n\n*You laugh at gravity. You move in ways that should be impossible, turning the battlefield into your stage. Whether swinging from rigging or dodging laser fire, your grace is your defense.\"Catch me if you can.\"*\n\n_\"Catch me if you can.\"_",
    "keywords": "acrobat, operative, artisan, adaptable, specialist, mobility, evasion",
    "negative_keywords": "incompetent, untrained, undisciplined",
    "signature_traits": [
      "Daredevil",
      "Showmanship"
    ],
    "traits": [
      "Daredevil",
      "Showmanship"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Acrobat [Archetype 36 of 100]\n\nA performer specializing in agility and stunts, often in zero-gravity.\n\n*You laugh at gravity. You move in ways that should be impossible, turning the battlefield into your stage. Whether swinging from rigging or dodging laser fire, your grace is your defense.\"Catch me if you can.\"*\n\n> *\"Catch me if you can.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Mobility / Evasion / Performance\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Acrobatics, Athletics, Dancing (or Acting), Vocation (Handler)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Stealth, Legerdemain, Defense, Style, Bluff, Unarmed\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Daredevil, Showmanship\n- **Recommended Occupations:** Entertainer, Specialist\n- **Recommended Origins:** Leisure, Spacer, Urban\n- **Recommended Factions:** The Entari Combine, The Outworlds\n- **Tactical Role:** Traversing difficult terrain, dodging attacks, distracting enemies\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Daredevil (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1\n- **Classification:** General\n- **Benefit / Effect:** Ignore difficult terrain movement penalties during Dash/Acrobatics movement and halve falling damage.\n\n### Showmanship (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Minor Action: feint with flashy combat flourishes (Bluff or Dancing vs. target Insight) to render target Flat-Footed against your next Strike this turn.",
    "full_text": "# The Acrobat [Archetype 36 of 100]\n\nA performer specializing in agility and stunts, often in zero-gravity.\n\n*You laugh at gravity. You move in ways that should be impossible, turning the battlefield into your stage. Whether swinging from rigging or dodging laser fire, your grace is your defense.\"Catch me if you can.\"*\n\n> *\"Catch me if you can.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Mobility / Evasion / Performance\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Acrobatics, Athletics, Dancing (or Acting), Vocation (Handler)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Stealth, Legerdemain, Defense, Style, Bluff, Unarmed\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Daredevil, Showmanship\n- **Recommended Occupations:** Entertainer, Specialist\n- **Recommended Origins:** Leisure, Spacer, Urban\n- **Recommended Factions:** The Entari Combine, The Outworlds\n- **Tactical Role:** Traversing difficult terrain, dodging attacks, distracting enemies\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Daredevil (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1\n- **Classification:** General\n- **Benefit / Effect:** Ignore difficult terrain movement penalties during Dash/Acrobatics movement and halve falling damage.\n\n### Showmanship (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Minor Action: feint with flashy combat flourishes (Bluff or Dancing vs. target Insight) to render target Flat-Footed against your next Strike this turn.",
    "recommended_species": [
      "Human (Base)",
      "Premian Human",
      "Frellin",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Acrobatics",
      "Athletics",
      "Dancing",
      "Acting",
      "Handler"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Entari Combine (Performers)",
      "Outworlds (Traveling Shows)"
    ],
    "v6_id": "archetype_the_acrobat",
    "archetype_number": 36,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Stealth",
      "Legerdemain",
      "Defense",
      "Style",
      "Bluff",
      "Unarmed"
    ],
    "signature_features_detail": [
      {
        "name": "Daredevil",
        "prerequisite": "Agility 1",
        "benefit": "Ignore difficult terrain movement penalties during Dash/Acrobatics movement and halve falling damage.",
        "notes": "General"
      },
      {
        "name": "Showmanship",
        "prerequisite": "Charisma 1",
        "benefit": "1 Minor Action: feint with flashy combat flourishes (Bluff or Dancing vs. target Insight) to render target Flat-Footed against your next Strike this turn.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-combat-saboteur",
    "name": "The Combat-saboteur",
    "sphere": "Operatives (The Artisans)",
    "summary": "The frontline demolitionist who uses chaos and high explosives to restructure the battlefield in real-time.",
    "flavor": "You are the architect of rubble. You don't just clear rooms; you remove them from the blueprint. You use the environment as a weapon, turning the enemy's cover into their coffin.\"Plan A involves explosives. Plan B is more explosives.\"",
    "quote": "\"Plan A involves explosives. Plan B is more explosives.\"",
    "core_concept": "Area Damage / Demolition / Utility",
    "recommended_occupations": [
      "Soldier",
      "Builder"
    ],
    "recommended_origins": [
      "Industrial",
      "Militaristic",
      "Colony"
    ],
    "recommended_factions": [
      "Coalition of Independent Worlds",
      "Incorporated Planetary Syndication (The Syndicate)",
      "Impyrium Dominion"
    ],
    "primary_attribute": "Strength",
    "secondary_attribute": "Intellect",
    "key_attributes": "Strength (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Technology)",
      "Knowledge (Tactics)",
      "Athletics",
      "Heavy Weapons or Heavy Energy"
    ],
    "signature_features": [
      "Demolitionist",
      "Heavy Weapon Mastery"
    ],
    "tactical_role": "Breaching structures, area denial, destroying heavy enemy units",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The frontline demolitionist who uses chaos and high explosives to restructure the battlefield in real-time.\n\n*You are the architect of rubble. You don't just clear rooms; you remove them from the blueprint. You use the environment as a weapon, turning the enemy's cover into their coffin.\"Plan A involves explosives. Plan B is more explosives.\"*\n\n_\"Plan A involves explosives. Plan B is more explosives.\"_",
    "keywords": "combat-saboteur, operative, artisan, adaptable, specialist, area damage, demolition",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Demolitionist",
      "Heavy Weapon Mastery"
    ],
    "traits": [
      "Demolitionist",
      "Heavy Weapon Mastery"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Combat-saboteur [Archetype 50 of 100]\n\nThe frontline demolitionist who uses chaos and high explosives to restructure the battlefield in real-time.\n\n*You are the architect of rubble. You don't just clear rooms; you remove them from the blueprint. You use the environment as a weapon, turning the enemy's cover into their coffin.\"Plan A involves explosives. Plan B is more explosives.\"*\n\n> *\"Plan A involves explosives. Plan B is more explosives.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Area Damage / Demolition / Utility\n- **Key Attributes (25 CP):** Strength (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Knowledge (Tactics), Athletics, Heavy Weapons or Heavy Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Demolitionist), Vocation (Engineer), Stealth, Knowledge (Survival), Alertness, Ballistic\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Demolitionist, Heavy Weapon Mastery\n- **Recommended Occupations:** Soldier, Builder\n- **Recommended Origins:** Industrial, Militaristic, Colony\n- **Recommended Factions:** Coalition of Independent Worlds, Incorporated Planetary Syndication (The Syndicate), Impyrium Dominion\n- **Tactical Role:** Breaching structures, area denial, destroying heavy enemy units\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Demolitionist (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1 or Vocation (Demolitionist) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Rig, arm, or disarm complex shaped charges and timed breaching explosives as 1 Minor Action.\n\n### Heavy Weapon Mastery (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Strength 1\n- **Classification:** Combat\n- **Benefit / Effect:** Negate -2 Mobility and -10 ft Movement Speed penalties when wielding Heavy Weapons or Heavy Energy platforms.",
    "full_text": "# The Combat-saboteur [Archetype 50 of 100]\n\nThe frontline demolitionist who uses chaos and high explosives to restructure the battlefield in real-time.\n\n*You are the architect of rubble. You don't just clear rooms; you remove them from the blueprint. You use the environment as a weapon, turning the enemy's cover into their coffin.\"Plan A involves explosives. Plan B is more explosives.\"*\n\n> *\"Plan A involves explosives. Plan B is more explosives.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Area Damage / Demolition / Utility\n- **Key Attributes (25 CP):** Strength (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Knowledge (Tactics), Athletics, Heavy Weapons or Heavy Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Demolitionist), Vocation (Engineer), Stealth, Knowledge (Survival), Alertness, Ballistic\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Demolitionist, Heavy Weapon Mastery\n- **Recommended Occupations:** Soldier, Builder\n- **Recommended Origins:** Industrial, Militaristic, Colony\n- **Recommended Factions:** Coalition of Independent Worlds, Incorporated Planetary Syndication (The Syndicate), Impyrium Dominion\n- **Tactical Role:** Breaching structures, area denial, destroying heavy enemy units\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Demolitionist (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1 or Vocation (Demolitionist) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Rig, arm, or disarm complex shaped charges and timed breaching explosives as 1 Minor Action.\n\n### Heavy Weapon Mastery (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Strength 1\n- **Classification:** Combat\n- **Benefit / Effect:** Negate -2 Mobility and -10 ft Movement Speed penalties when wielding Heavy Weapons or Heavy Energy platforms.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Technology",
      "Tactics",
      "Athletics",
      "Heavy Weapons",
      "Heavy Energy"
    ],
    "recommended_features": [
      "combat-combat-expertise",
      "general-tough",
      "combat-weapon-focus"
    ],
    "faction_subdivisions": [
      "Coalition (Rebels)",
      "Syndicate (Demolitions)"
    ],
    "v6_id": "archetype_the_combat_saboteur",
    "archetype_number": 50,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Demolitionist)",
      "Vocation (Engineer)",
      "Stealth",
      "Knowledge (Survival)",
      "Alertness",
      "Ballistic"
    ],
    "signature_features_detail": [
      {
        "name": "Demolitionist",
        "prerequisite": "Knowledge (Technology) 1 or Vocation (Demolitionist) 1",
        "benefit": "Rig, arm, or disarm complex shaped charges and timed breaching explosives as 1 Minor Action.",
        "notes": "Skill"
      },
      {
        "name": "Heavy Weapon Mastery",
        "prerequisite": "Strength 1",
        "benefit": "Negate -2 Mobility and -10 ft Movement Speed penalties when wielding Heavy Weapons or Heavy Energy platforms.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-daredevil",
    "name": "The Daredevil",
    "sphere": "Operatives (The Artisans)",
    "summary": "Excels in extreme sports and high-risk maneuvers.",
    "flavor": "You live for the rush. The higher the risk, the better the performance. You take leaps of faith that others would call suicide, relying on skill and sheer nerve to survive.\"It's not a fall; it's a very fast descent with style.\"",
    "quote": "\"It's not a fall; it's a very fast descent with style.\"",
    "core_concept": "Mobility / Risk / Action",
    "recommended_occupations": [
      "Specialist",
      "Entertainer"
    ],
    "recommended_origins": [
      "Leisure",
      "Spacer",
      "Urban"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Outworlds",
      "The Ascendancy"
    ],
    "primary_attribute": "Agility",
    "secondary_attribute": "Stamina",
    "key_attributes": "Agility (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Athletics",
      "Acrobatics",
      "Knowledge (Survival)",
      "Alertness"
    ],
    "signature_features": [
      "Peak Physical Condition",
      "Fearless"
    ],
    "tactical_role": "Reaching inaccessible areas, performing stunts, surviving falls",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Excels in extreme sports and high-risk maneuvers.\n\n*You live for the rush. The higher the risk, the better the performance. You take leaps of faith that others would call suicide, relying on skill and sheer nerve to survive.\"It's not a fall; it's a very fast descent with style.\"*\n\n_\"It's not a fall; it's a very fast descent with style.\"_",
    "keywords": "daredevil, operative, artisan, adaptable, specialist, mobility, risk",
    "negative_keywords": "incompetent, untrained, undisciplined",
    "signature_traits": [
      "Peak Physical Condition",
      "Fearless"
    ],
    "traits": [
      "Peak Physical Condition",
      "Fearless"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Daredevil [Archetype 37 of 100]\n\nExcels in extreme sports and high-risk maneuvers.\n\n*You live for the rush. The higher the risk, the better the performance. You take leaps of faith that others would call suicide, relying on skill and sheer nerve to survive.\"It's not a fall; it's a very fast descent with style.\"*\n\n> *\"It's not a fall; it's a very fast descent with style.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Mobility / Risk / Action\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Athletics, Acrobatics, Knowledge (Survival), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Piloting, Intimidate, Vocation (Celebrity), Vocation (Mechanic), Knowledge (Medicine), Defense\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Peak Physical Condition, Fearless\n- **Recommended Occupations:** Specialist, Entertainer\n- **Recommended Origins:** Leisure, Spacer, Urban\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Outworlds, The Ascendancy\n- **Tactical Role:** Reaching inaccessible areas, performing stunts, surviving falls\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Peak Physical Condition (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 2 or Strength 2\n- **Classification:** General\n- **Benefit / Effect:** Recover +5 additional Vitality upon completing any Light Rest (LAW-10 & LAW-23).\n\n### Fearless (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** Ability\n- **Benefit / Effect:** Immune to mundane Intimidate coercion and fear effects (+4 Will Save against metaphysical fear).",
    "full_text": "# The Daredevil [Archetype 37 of 100]\n\nExcels in extreme sports and high-risk maneuvers.\n\n*You live for the rush. The higher the risk, the better the performance. You take leaps of faith that others would call suicide, relying on skill and sheer nerve to survive.\"It's not a fall; it's a very fast descent with style.\"*\n\n> *\"It's not a fall; it's a very fast descent with style.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Mobility / Risk / Action\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Athletics, Acrobatics, Knowledge (Survival), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Piloting, Intimidate, Vocation (Celebrity), Vocation (Mechanic), Knowledge (Medicine), Defense\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Peak Physical Condition, Fearless\n- **Recommended Occupations:** Specialist, Entertainer\n- **Recommended Origins:** Leisure, Spacer, Urban\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Outworlds, The Ascendancy\n- **Tactical Role:** Reaching inaccessible areas, performing stunts, surviving falls\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Peak Physical Condition (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 2 or Strength 2\n- **Classification:** General\n- **Benefit / Effect:** Recover +5 additional Vitality upon completing any Light Rest (LAW-10 & LAW-23).\n\n### Fearless (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** Ability\n- **Benefit / Effect:** Immune to mundane Intimidate coercion and fear effects (+4 Will Save against metaphysical fear).",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Athletics",
      "Acrobatics",
      "Survival",
      "Alertness"
    ],
    "recommended_features": [
      "general-fearless",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Media Stunts)"
    ],
    "v6_id": "archetype_the_daredevil",
    "archetype_number": 37,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Piloting",
      "Intimidate",
      "Vocation (Celebrity)",
      "Vocation (Mechanic)",
      "Knowledge (Medicine)",
      "Defense"
    ],
    "signature_features_detail": [
      {
        "name": "Peak Physical Condition",
        "prerequisite": "Stamina 2 or Strength 2",
        "benefit": "Recover +5 additional Vitality upon completing any Light Rest (LAW-10 & LAW-23).",
        "notes": "General"
      },
      {
        "name": "Fearless",
        "prerequisite": "Wisdom 1",
        "benefit": "Immune to mundane Intimidate coercion and fear effects (+4 Will Save against metaphysical fear).",
        "notes": "Ability"
      }
    ]
  },
  {
    "id": "archetype-escapologist",
    "name": "The Escapologist",
    "sphere": "Operatives (The Artisans)",
    "summary": "The master of extraction and evasion who specializes in getting out of \"impossible\" situations.",
    "flavor": "You are the loose thread. No cage can hold you, and no perimeter is absolute. You turn the enemy's own protocols into your exit strategy, proving that the best defense is simply not being there when the hammer falls.\"I'm not trapped in here with you. I'm already halfway to the hangar.\"",
    "quote": "\"I'm not trapped in here with you. I'm already halfway to the hangar.\"",
    "core_concept": "Evasion / Utility / Mobility",
    "recommended_occupations": [
      "Criminal",
      "Entertainer"
    ],
    "recommended_origins": [
      "Urban",
      "Leisure",
      "Spacer"
    ],
    "recommended_factions": [
      "The Outworlds",
      "Incorporated Planetary Syndication (The Syndicate)",
      "Coalition of Independent Worlds"
    ],
    "primary_attribute": "Agility",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Agility (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Acrobatics",
      "Legerdemain",
      "Stealth",
      "Knowledge (Investigation)"
    ],
    "signature_features": [
      "Daredevil",
      "Evasive Maneuvers"
    ],
    "tactical_role": "Extraction specialist, bypassing traps, navigating high-security exits",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The master of extraction and evasion who specializes in getting out of \"impossible\" situations.\n\n*You are the loose thread. No cage can hold you, and no perimeter is absolute. You turn the enemy's own protocols into your exit strategy, proving that the best defense is simply not being there when the hammer falls.\"I'm not trapped in here with you. I'm already halfway to the hangar.\"*\n\n_\"I'm not trapped in here with you. I'm already halfway to the hangar.\"_",
    "keywords": "escapologist, operative, artisan, adaptable, specialist, evasion, utility",
    "negative_keywords": "incompetent, untrained, undisciplined",
    "signature_traits": [
      "Daredevil",
      "Evasive Maneuvers"
    ],
    "traits": [
      "Daredevil",
      "Evasive Maneuvers"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Escapologist [Archetype 49 of 100]\n\nThe master of extraction and evasion who specializes in getting out of \"impossible\" situations.\n\n*You are the loose thread. No cage can hold you, and no perimeter is absolute. You turn the enemy's own protocols into your exit strategy, proving that the best defense is simply not being there when the hammer falls.\"I'm not trapped in here with you. I'm already halfway to the hangar.\"*\n\n> *\"I'm not trapped in here with you. I'm already halfway to the hangar.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Evasion / Utility / Mobility\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Acrobatics, Legerdemain, Stealth, Knowledge (Investigation)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Insight, Alertness, Bluff, Disguise, Knowledge (Technology), Athletics\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Daredevil, Evasive Maneuvers\n- **Recommended Occupations:** Criminal, Entertainer\n- **Recommended Origins:** Urban, Leisure, Spacer\n- **Recommended Factions:** The Outworlds, Incorporated Planetary Syndication (The Syndicate), Coalition of Independent Worlds\n- **Tactical Role:** Extraction specialist, bypassing traps, navigating high-security exits\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Daredevil (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1\n- **Classification:** General\n- **Benefit / Effect:** Ignore difficult terrain movement penalties during Dash/Acrobatics movement and halve falling damage.\n\n### Evasive Maneuvers (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 2, Piloting 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Reaction (1/Round): substitute an active Piloting check for your vehicle's or starship's Defense against 1 incoming attack.",
    "full_text": "# The Escapologist [Archetype 49 of 100]\n\nThe master of extraction and evasion who specializes in getting out of \"impossible\" situations.\n\n*You are the loose thread. No cage can hold you, and no perimeter is absolute. You turn the enemy's own protocols into your exit strategy, proving that the best defense is simply not being there when the hammer falls.\"I'm not trapped in here with you. I'm already halfway to the hangar.\"*\n\n> *\"I'm not trapped in here with you. I'm already halfway to the hangar.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Evasion / Utility / Mobility\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Acrobatics, Legerdemain, Stealth, Knowledge (Investigation)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Insight, Alertness, Bluff, Disguise, Knowledge (Technology), Athletics\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Daredevil, Evasive Maneuvers\n- **Recommended Occupations:** Criminal, Entertainer\n- **Recommended Origins:** Urban, Leisure, Spacer\n- **Recommended Factions:** The Outworlds, Incorporated Planetary Syndication (The Syndicate), Coalition of Independent Worlds\n- **Tactical Role:** Extraction specialist, bypassing traps, navigating high-security exits\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Daredevil (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1\n- **Classification:** General\n- **Benefit / Effect:** Ignore difficult terrain movement penalties during Dash/Acrobatics movement and halve falling damage.\n\n### Evasive Maneuvers (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 2, Piloting 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Reaction (1/Round): substitute an active Piloting check for your vehicle's or starship's Defense against 1 incoming attack.",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Acrobatics",
      "Legerdemain",
      "Stealth",
      "Investigation"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Outworlds (Fugitives)",
      "Syndicate (Extractors)"
    ],
    "v6_id": "archetype_the_escapologist",
    "archetype_number": 49,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Insight",
      "Alertness",
      "Bluff",
      "Disguise",
      "Knowledge (Technology)",
      "Athletics"
    ],
    "signature_features_detail": [
      {
        "name": "Daredevil",
        "prerequisite": "Agility 1",
        "benefit": "Ignore difficult terrain movement penalties during Dash/Acrobatics movement and halve falling damage.",
        "notes": "General"
      },
      {
        "name": "Evasive Maneuvers",
        "prerequisite": "Agility 2, Piloting 1",
        "benefit": "1 Reaction (1/Round): substitute an active Piloting check for your vehicle's or starship's Defense against 1 incoming attack.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-ghost",
    "name": "The Ghost",
    "sphere": "Operatives (The Artisans)",
    "summary": "Equipped with advanced enhancements to blend in and infiltrate high-security areas. Hack, cloak, and kill.",
    "flavor": "You are the ghost in the machine. Your body is a weapon, upgraded for speed and stealth. You bypass laser grids and hack turrets before the enemy even knows their perimeter is breached.\"Security offline. Target acquired. Exfiltrating now.\"",
    "quote": "\"Security offline. Target acquired. Exfiltrating now.\"",
    "core_concept": "Stealth / Tech / Combat",
    "recommended_occupations": [
      "Agent",
      "Soldier"
    ],
    "recommended_origins": [
      "Industrial",
      "Urban",
      "Militaristic"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Mekan Collective",
      "The Ascendancy"
    ],
    "primary_attribute": "Agility",
    "secondary_attribute": "Intellect",
    "key_attributes": "Agility (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Stealth",
      "Knowledge (Technology)",
      "Acrobatics",
      "Ballistic or Energy"
    ],
    "signature_features": [
      "Technological Prowess",
      "Adaptive Camouflage"
    ],
    "tactical_role": "Bypassing laser grids, hacking turrets, stealth takedowns",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Equipped with advanced enhancements to blend in and infiltrate high-security areas. Hack, cloak, and kill.\n\n*You are the ghost in the machine. Your body is a weapon, upgraded for speed and stealth. You bypass laser grids and hack turrets before the enemy even knows their perimeter is breached.\"Security offline. Target acquired. Exfiltrating now.\"*\n\n_\"Security offline. Target acquired. Exfiltrating now.\"_",
    "keywords": "ghost, operative, artisan, adaptable, specialist, stealth, tech",
    "negative_keywords": "heavy-plating, blunt-assault, loud, clumsy",
    "signature_traits": [
      "Technological Prowess",
      "Adaptive Camouflage"
    ],
    "traits": [
      "Technological Prowess",
      "Adaptive Camouflage"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Ghost [Archetype 30 of 100]\n\nEquipped with advanced enhancements to blend in and infiltrate high-security areas. Hack, cloak, and kill.\n\n*You are the ghost in the machine. Your body is a weapon, upgraded for speed and stealth. You bypass laser grids and hack turrets before the enemy even knows their perimeter is breached.\"Security offline. Target acquired. Exfiltrating now.\"*\n\n> *\"Security offline. Target acquired. Exfiltrating now.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Stealth / Tech / Combat\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Stealth, Knowledge (Technology), Acrobatics, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Vocation (Engineer), Alertness, Athletics, Disguise, Defense\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Technological Prowess, Adaptive Camouflage\n- **Recommended Occupations:** Agent, Soldier\n- **Recommended Origins:** Industrial, Urban, Militaristic\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Mekan Collective, The Ascendancy\n- **Tactical Role:** Bypassing laser grids, hacking turrets, stealth takedowns\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Technological Prowess (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Identify and operate unfamiliar TL 4–TL 5 devices without standard Tech Level unfamiliarity penalties (LAW-11).\n\n### Adaptive Camouflage (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Special\n- **Benefit / Effect:** 1 Minor Action: activate personal optical/thermal masking (+10 Stealth, or +20 while stationary) for Intellect Modifier rounds (minimum 1 round, 1/Rest or via cloak power cell).",
    "full_text": "# The Ghost [Archetype 30 of 100]\n\nEquipped with advanced enhancements to blend in and infiltrate high-security areas. Hack, cloak, and kill.\n\n*You are the ghost in the machine. Your body is a weapon, upgraded for speed and stealth. You bypass laser grids and hack turrets before the enemy even knows their perimeter is breached.\"Security offline. Target acquired. Exfiltrating now.\"*\n\n> *\"Security offline. Target acquired. Exfiltrating now.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Stealth / Tech / Combat\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Stealth, Knowledge (Technology), Acrobatics, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Vocation (Engineer), Alertness, Athletics, Disguise, Defense\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Technological Prowess, Adaptive Camouflage\n- **Recommended Occupations:** Agent, Soldier\n- **Recommended Origins:** Industrial, Urban, Militaristic\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Mekan Collective, The Ascendancy\n- **Tactical Role:** Bypassing laser grids, hacking turrets, stealth takedowns\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Technological Prowess (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Identify and operate unfamiliar TL 4–TL 5 devices without standard Tech Level unfamiliarity penalties (LAW-11).\n\n### Adaptive Camouflage (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Special\n- **Benefit / Effect:** 1 Minor Action: activate personal optical/thermal masking (+10 Stealth, or +20 while stationary) for Intellect Modifier rounds (minimum 1 round, 1/Rest or via cloak power cell).",
    "recommended_species": [
      "Human (Base)",
      "Android",
      "Cyberform Human",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Stealth",
      "Technology",
      "Acrobatics",
      "Ballistic",
      "Energy"
    ],
    "recommended_features": [
      "skill-stealthy",
      "special-darksight",
      "general-lightning-calculator"
    ],
    "faction_subdivisions": [
      "Syndicate (Infiltrators)",
      "Mekan (Stealth Units)"
    ],
    "v6_id": "archetype_the_ghost",
    "archetype_number": 30,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Computers)",
      "Vocation (Engineer)",
      "Alertness",
      "Athletics",
      "Disguise",
      "Defense"
    ],
    "signature_features_detail": [
      {
        "name": "Technological Prowess",
        "prerequisite": "Knowledge (Technology) 1",
        "benefit": "Identify and operate unfamiliar TL 4–TL 5 devices without standard Tech Level unfamiliarity penalties (LAW-11).",
        "notes": "Skill"
      },
      {
        "name": "Adaptive Camouflage",
        "prerequisite": "Intellect 1",
        "benefit": "1 Minor Action: activate personal optical/thermal masking (+10 Stealth, or +20 while stationary) for Intellect Modifier rounds (minimum 1 round, 1/Rest or via cloak power cell).",
        "notes": "Special"
      }
    ]
  },
  {
    "id": "archetype-grifter",
    "name": "The Grifter",
    "sphere": "Operatives (The Artisans)",
    "summary": "Uses charm and bluff to swindle and exploit others for personal gain.",
    "flavor": "You exploit the bugs in human nature. You see greed, pride, and fear as levers to be pulled. You can walk into a fortress with nothing but a smile and walk out with the keys.\"Trust me. I'm exactly who you want me to be.\"",
    "quote": "\"Trust me. I'm exactly who you want me to be.\"",
    "core_concept": "Social Stealth / Deceiver",
    "recommended_occupations": [
      "Criminal",
      "Citizen"
    ],
    "recommended_origins": [
      "Urban",
      "Leisure",
      "Spacer"
    ],
    "recommended_factions": [
      "The Outworlds",
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Entari Combine"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Intellect",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Diplomacy",
      "Bluff",
      "Insight",
      "Streetwise"
    ],
    "signature_features": [
      "Silver Tongue",
      "Master of Disguise"
    ],
    "tactical_role": "Talk the way into secure areas, trick enemies, gather intel via deception",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Uses charm and bluff to swindle and exploit others for personal gain.\n\n*You exploit the bugs in human nature. You see greed, pride, and fear as levers to be pulled. You can walk into a fortress with nothing but a smile and walk out with the keys.\"Trust me. I'm exactly who you want me to be.\"*\n\n_\"Trust me. I'm exactly who you want me to be.\"_",
    "keywords": "grifter, operative, artisan, adaptable, specialist, social stealth, deceiver",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Silver Tongue",
      "Master of Disguise"
    ],
    "traits": [
      "Silver Tongue",
      "Master of Disguise"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Grifter [Archetype 29 of 100]\n\nUses charm and bluff to swindle and exploit others for personal gain.\n\n*You exploit the bugs in human nature. You see greed, pride, and fear as levers to be pulled. You can walk into a fortress with nothing but a smile and walk out with the keys.\"Trust me. I'm exactly who you want me to be.\"*\n\n> *\"Trust me. I'm exactly who you want me to be.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Social Stealth / Deceiver\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Bluff, Insight, Streetwise\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Legerdemain, Disguise, Acting, Barter, Knowledge (Culture), Knowledge (Appraisal)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Silver Tongue, Master of Disguise\n- **Recommended Occupations:** Criminal, Citizen\n- **Recommended Origins:** Urban, Leisure, Spacer\n- **Recommended Factions:** The Outworlds, Incorporated Planetary Syndication (The Syndicate), The Entari Combine\n- **Tactical Role:** Talk the way into secure areas, trick enemies, gather intel via deception\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Silver Tongue (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Skill\n- **Benefit / Effect:** +2 bonus to Bluff and Diplomacy checks.\n\n### Master of Disguise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Disguise 1\n- **Classification:** Skill\n- **Benefit / Effect:** Rapidly fabricate physical and biometric disguises in 1 minute (+4 Disguise).",
    "full_text": "# The Grifter [Archetype 29 of 100]\n\nUses charm and bluff to swindle and exploit others for personal gain.\n\n*You exploit the bugs in human nature. You see greed, pride, and fear as levers to be pulled. You can walk into a fortress with nothing but a smile and walk out with the keys.\"Trust me. I'm exactly who you want me to be.\"*\n\n> *\"Trust me. I'm exactly who you want me to be.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Social Stealth / Deceiver\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Bluff, Insight, Streetwise\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Legerdemain, Disguise, Acting, Barter, Knowledge (Culture), Knowledge (Appraisal)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Silver Tongue, Master of Disguise\n- **Recommended Occupations:** Criminal, Citizen\n- **Recommended Origins:** Urban, Leisure, Spacer\n- **Recommended Factions:** The Outworlds, Incorporated Planetary Syndication (The Syndicate), The Entari Combine\n- **Tactical Role:** Talk the way into secure areas, trick enemies, gather intel via deception\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Silver Tongue (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Skill\n- **Benefit / Effect:** +2 bonus to Bluff and Diplomacy checks.\n\n### Master of Disguise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Disguise 1\n- **Classification:** Skill\n- **Benefit / Effect:** Rapidly fabricate physical and biometric disguises in 1 minute (+4 Disguise).",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Diplomacy",
      "Bluff",
      "Insight",
      "Streetwise"
    ],
    "recommended_features": [
      "skill-silver-tongue",
      "skill-stealthy",
      "special-darksight"
    ],
    "faction_subdivisions": [
      "Outworlds (Con Artists)",
      "Syndicate (Espionage)"
    ],
    "v6_id": "archetype_the_grifter",
    "archetype_number": 29,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Legerdemain",
      "Disguise",
      "Acting",
      "Barter",
      "Knowledge (Culture)",
      "Knowledge (Appraisal)"
    ],
    "signature_features_detail": [
      {
        "name": "Silver Tongue",
        "prerequisite": "Charisma 1",
        "benefit": "+2 bonus to Bluff and Diplomacy checks.",
        "notes": "Skill"
      },
      {
        "name": "Master of Disguise",
        "prerequisite": "Charisma 2, Disguise 1",
        "benefit": "Rapidly fabricate physical and biometric disguises in 1 minute (+4 Disguise).",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-manhunter",
    "name": "The Manhunter",
    "sphere": "Operatives (The Artisans)",
    "summary": "Uses tracking and combat skills to pursue criminals for a reward. Skilled in investigation and apprehension.",
    "flavor": "You always get your mark. No moon is distant enough, no hole deep enough. You combine the skills of a detective with the grit of a soldier, pursuing targets that others fear to name.\"I can bring you in warm, or I can bring you in cold.\"",
    "quote": "\"I can bring you in warm, or I can bring you in cold.\"",
    "core_concept": "Hybrid (Combat/Skill) / Tracker",
    "recommended_occupations": [
      "Drifter",
      "Agent"
    ],
    "recommended_origins": [
      "Hostile",
      "Spacer",
      "Colony"
    ],
    "recommended_factions": [
      "Coalition of Independent Worlds",
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Outworlds"
    ],
    "primary_attribute": "Wisdom",
    "secondary_attribute": "Agility",
    "key_attributes": "Wisdom (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Survival)",
      "Alertness",
      "Knowledge (Investigation)",
      "Ballistic or Energy"
    ],
    "signature_features": [
      "Hunter's Intuition",
      "Relentless Pursuit"
    ],
    "tactical_role": "Tracking enemies, capturing targets alive, wilderness survival",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Uses tracking and combat skills to pursue criminals for a reward. Skilled in investigation and apprehension.\n\n*You always get your mark. No moon is distant enough, no hole deep enough. You combine the skills of a detective with the grit of a soldier, pursuing targets that others fear to name.\"I can bring you in warm, or I can bring you in cold.\"*\n\n_\"I can bring you in warm, or I can bring you in cold.\"_",
    "keywords": "manhunter, operative, artisan, adaptable, specialist, hybrid (combat, skill)",
    "negative_keywords": "incompetent, untrained, undisciplined",
    "signature_traits": [
      "Hunter's Intuition",
      "Relentless Pursuit"
    ],
    "traits": [
      "Hunter's Intuition",
      "Relentless Pursuit"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Manhunter [Archetype 28 of 100]\n\nUses tracking and combat skills to pursue criminals for a reward. Skilled in investigation and apprehension.\n\n*You always get your mark. No moon is distant enough, no hole deep enough. You combine the skills of a detective with the grit of a soldier, pursuing targets that others fear to name.\"I can bring you in warm, or I can bring you in cold.\"*\n\n> *\"I can bring you in warm, or I can bring you in cold.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Hybrid (Combat/Skill) / Tracker\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Survival), Alertness, Knowledge (Investigation), Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Stealth, Streetwise, Athletics, Intimidate, Insight, Vocation (Constable)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Hunter's Intuition, Relentless Pursuit\n- **Recommended Occupations:** Drifter, Agent\n- **Recommended Origins:** Hostile, Spacer, Colony\n- **Recommended Factions:** Coalition of Independent Worlds, Incorporated Planetary Syndication (The Syndicate), The Outworlds\n- **Tactical Role:** Tracking enemies, capturing targets alive, wilderness survival\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Hunter's Intuition (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** Skill\n- **Benefit / Effect:** Roll Knowledge (Survival) checks with Advantage when tracking organic quarry.\n\n### Relentless Pursuit (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** General\n- **Benefit / Effect:** Roll Athletics and Fortitude endurance checks with Advantage during extended foot chases (LAW-22).",
    "full_text": "# The Manhunter [Archetype 28 of 100]\n\nUses tracking and combat skills to pursue criminals for a reward. Skilled in investigation and apprehension.\n\n*You always get your mark. No moon is distant enough, no hole deep enough. You combine the skills of a detective with the grit of a soldier, pursuing targets that others fear to name.\"I can bring you in warm, or I can bring you in cold.\"*\n\n> *\"I can bring you in warm, or I can bring you in cold.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Hybrid (Combat/Skill) / Tracker\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Survival), Alertness, Knowledge (Investigation), Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Stealth, Streetwise, Athletics, Intimidate, Insight, Vocation (Constable)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Hunter's Intuition, Relentless Pursuit\n- **Recommended Occupations:** Drifter, Agent\n- **Recommended Origins:** Hostile, Spacer, Colony\n- **Recommended Factions:** Coalition of Independent Worlds, Incorporated Planetary Syndication (The Syndicate), The Outworlds\n- **Tactical Role:** Tracking enemies, capturing targets alive, wilderness survival\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Hunter's Intuition (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** Skill\n- **Benefit / Effect:** Roll Knowledge (Survival) checks with Advantage when tracking organic quarry.\n\n### Relentless Pursuit (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** General\n- **Benefit / Effect:** Roll Athletics and Fortitude endurance checks with Advantage during extended foot chases (LAW-22).",
    "recommended_species": [
      "Human (Base)",
      "Dar (Auluran Hunter)",
      "Vajar (Wilder)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Survival",
      "Alertness",
      "Investigation",
      "Ballistic",
      "Energy"
    ],
    "recommended_features": [
      "combat-combat-expertise",
      "general-tough",
      "combat-weapon-focus"
    ],
    "faction_subdivisions": [
      "Coalition (Bounty Hunters)",
      "Syndicate (Recovery)"
    ],
    "v6_id": "archetype_the_manhunter",
    "archetype_number": 28,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Stealth",
      "Streetwise",
      "Athletics",
      "Intimidate",
      "Insight",
      "Vocation (Constable)"
    ],
    "signature_features_detail": [
      {
        "name": "Hunter's Intuition",
        "prerequisite": "Wisdom 1",
        "benefit": "Roll Knowledge (Survival) checks with Advantage when tracking organic quarry.",
        "notes": "Skill"
      },
      {
        "name": "Relentless Pursuit",
        "prerequisite": "Stamina 1",
        "benefit": "Roll Athletics and Fortitude endurance checks with Advantage during extended foot chases (LAW-22).",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-operative",
    "name": "The Operative",
    "sphere": "Operatives (The Artisans)",
    "summary": "A skilled agent who carries out dirty work. Expert in infiltration and sabotage.",
    "flavor": "You are the shadow in the corner. You slip past defenses, disable systems, and extract targets without leaving a trace. You are the tool that fixes problems quietly.\"I was never here.\"",
    "quote": "\"I was never here.\"",
    "core_concept": "Stealth / Sabotage / Utility",
    "recommended_occupations": [
      "Agent",
      "Criminal"
    ],
    "recommended_origins": [
      "Urban",
      "Militaristic",
      "Industrial"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "Impyrium Dominion",
      "The Ascendancy"
    ],
    "primary_attribute": "Agility",
    "secondary_attribute": "Intellect",
    "key_attributes": "Agility (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Stealth",
      "Bluff",
      "Knowledge (Technology)",
      "Ballistic or Energy"
    ],
    "signature_features": [
      "Undercover Operations",
      "Security Expertise"
    ],
    "tactical_role": "Infiltration, sabotage, covert surveillance",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A skilled agent who carries out dirty work. Expert in infiltration and sabotage.\n\n*You are the shadow in the corner. You slip past defenses, disable systems, and extract targets without leaving a trace. You are the tool that fixes problems quietly.\"I was never here.\"*\n\n_\"I was never here.\"_",
    "keywords": "operative, artisan, adaptable, specialist, stealth, sabotage, utility",
    "negative_keywords": "heavy-plating, blunt-assault, loud, clumsy, mindless-brute",
    "signature_traits": [
      "Undercover Operations",
      "Security Expertise"
    ],
    "traits": [
      "Undercover Operations",
      "Security Expertise"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Operative [Archetype 38 of 100]\n\nA skilled agent who carries out dirty work. Expert in infiltration and sabotage.\n\n*You are the shadow in the corner. You slip past defenses, disable systems, and extract targets without leaving a trace. You are the tool that fixes problems quietly.\"I was never here.\"*\n\n> *\"I was never here.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Stealth / Sabotage / Utility\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Stealth, Bluff, Knowledge (Technology), Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Knowledge (Investigation), Streetwise, Disguise, Insight, Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Undercover Operations, Security Expertise\n- **Recommended Occupations:** Agent, Criminal\n- **Recommended Origins:** Urban, Militaristic, Industrial\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), Impyrium Dominion, The Ascendancy\n- **Tactical Role:** Infiltration, sabotage, covert surveillance\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Undercover Operations (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Bluff 1\n- **Classification:** Skill\n- **Benefit / Effect:** NPCs of lower Tier cannot pierce your cover identity via passive Insight and roll active Insight checks against your Bluff/Disguise with Disadvantage.\n\n### Security Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Computers) 1 or Knowledge (Technology) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Roll Knowledge (Technology) and Knowledge (Computers) checks with Advantage when bypassing physical or electronic locks.",
    "full_text": "# The Operative [Archetype 38 of 100]\n\nA skilled agent who carries out dirty work. Expert in infiltration and sabotage.\n\n*You are the shadow in the corner. You slip past defenses, disable systems, and extract targets without leaving a trace. You are the tool that fixes problems quietly.\"I was never here.\"*\n\n> *\"I was never here.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Stealth / Sabotage / Utility\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Stealth, Bluff, Knowledge (Technology), Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Knowledge (Investigation), Streetwise, Disguise, Insight, Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Undercover Operations, Security Expertise\n- **Recommended Occupations:** Agent, Criminal\n- **Recommended Origins:** Urban, Militaristic, Industrial\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), Impyrium Dominion, The Ascendancy\n- **Tactical Role:** Infiltration, sabotage, covert surveillance\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Undercover Operations (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Bluff 1\n- **Classification:** Skill\n- **Benefit / Effect:** NPCs of lower Tier cannot pierce your cover identity via passive Insight and roll active Insight checks against your Bluff/Disguise with Disadvantage.\n\n### Security Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Computers) 1 or Knowledge (Technology) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Roll Knowledge (Technology) and Knowledge (Computers) checks with Advantage when bypassing physical or electronic locks.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Stealth",
      "Bluff",
      "Technology",
      "Ballistic",
      "Energy"
    ],
    "recommended_features": [
      "skill-stealthy",
      "special-darksight",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Agents)",
      "Impyrium (Spies)",
      "Ascendancy (Intelligence)"
    ],
    "v6_id": "archetype_the_operative",
    "archetype_number": 38,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Computers)",
      "Knowledge (Investigation)",
      "Streetwise",
      "Disguise",
      "Insight",
      "Alertness"
    ],
    "signature_features_detail": [
      {
        "name": "Undercover Operations",
        "prerequisite": "Charisma 2, Bluff 1",
        "benefit": "NPCs of lower Tier cannot pierce your cover identity via passive Insight and roll active Insight checks against your Bluff/Disguise with Disadvantage.",
        "notes": "Skill"
      },
      {
        "name": "Security Expertise",
        "prerequisite": "Knowledge (Computers) 1 or Knowledge (Technology) 1",
        "benefit": "Roll Knowledge (Technology) and Knowledge (Computers) checks with Advantage when bypassing physical or electronic locks.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-pathfinder",
    "name": "The Pathfinder",
    "sphere": "Operatives (The Artisans)",
    "summary": "Ventures into the unknown, charting territories and assessing threats.",
    "flavor": "You are the eyes of the operation. You move ahead, unseen and unheard, painting targets and identifying traps. Knowledge is power, and you ensure your team always has the advantage of knowing what's coming.\"Three guards, two turrets, and a back door they forgot to lock. Easy.\"",
    "quote": "\"Three guards, two turrets, and a back door they forgot to lock. Easy.\"",
    "core_concept": "Stealth / Recon / Survival",
    "recommended_occupations": [
      "Scout",
      "Soldier"
    ],
    "recommended_origins": [
      "Colony",
      "Hostile",
      "Militaristic"
    ],
    "recommended_factions": [
      "The Outworlds",
      "Auluran Clans",
      "Coalition of Independent Worlds"
    ],
    "primary_attribute": "Agility",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Agility (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Survival)",
      "Acrobatics",
      "Alertness",
      "Knowledge (Navigation)"
    ],
    "signature_features": [
      "Pathfinder",
      "Keen Observer"
    ],
    "tactical_role": "Reconnaissance, initiating ambushes, guiding the party",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Ventures into the unknown, charting territories and assessing threats.\n\n*You are the eyes of the operation. You move ahead, unseen and unheard, painting targets and identifying traps. Knowledge is power, and you ensure your team always has the advantage of knowing what's coming.\"Three guards, two turrets, and a back door they forgot to lock. Easy.\"*\n\n_\"Three guards, two turrets, and a back door they forgot to lock. Easy.\"_",
    "keywords": "pathfinder, operative, artisan, adaptable, specialist, stealth, recon",
    "negative_keywords": "heavy-plating, blunt-assault, loud, clumsy",
    "signature_traits": [
      "Pathfinder",
      "Keen Observer"
    ],
    "traits": [
      "Pathfinder",
      "Keen Observer"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Pathfinder [Archetype 35 of 100]\n\nVentures into the unknown, charting territories and assessing threats.\n\n*You are the eyes of the operation. You move ahead, unseen and unheard, painting targets and identifying traps. Knowledge is power, and you ensure your team always has the advantage of knowing what's coming.\"Three guards, two turrets, and a back door they forgot to lock. Easy.\"*\n\n> *\"Three guards, two turrets, and a back door they forgot to lock. Easy.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Stealth / Recon / Survival\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Survival), Acrobatics, Alertness, Knowledge (Navigation)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Stealth, Athletics, Knowledge (Nature), Knowledge (Tactics), Ballistic or Ranged, Knowledge (Medicine)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Pathfinder, Keen Observer\n- **Recommended Occupations:** Scout, Soldier\n- **Recommended Origins:** Colony, Hostile, Militaristic\n- **Recommended Factions:** The Outworlds, Auluran Clans, Coalition of Independent Worlds\n- **Tactical Role:** Reconnaissance, initiating ambushes, guiding the party\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Pathfinder (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** General\n- **Benefit / Effect:** Lead an expedition Party at full overland speed through dense wilderness or rugged frontier terrain.\n\n### Keen Observer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Alertness 1\n- **Classification:** Skill\n- **Benefit / Effect:** +2 to Alertness and Knowledge (Investigation) checks; may Take 10 on Alertness and Knowledge (Investigation) scene-sweeps even under time pressure. (Recommended for #35 & #84.)",
    "full_text": "# The Pathfinder [Archetype 35 of 100]\n\nVentures into the unknown, charting territories and assessing threats.\n\n*You are the eyes of the operation. You move ahead, unseen and unheard, painting targets and identifying traps. Knowledge is power, and you ensure your team always has the advantage of knowing what's coming.\"Three guards, two turrets, and a back door they forgot to lock. Easy.\"*\n\n> *\"Three guards, two turrets, and a back door they forgot to lock. Easy.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Stealth / Recon / Survival\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Survival), Acrobatics, Alertness, Knowledge (Navigation)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Stealth, Athletics, Knowledge (Nature), Knowledge (Tactics), Ballistic or Ranged, Knowledge (Medicine)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Pathfinder, Keen Observer\n- **Recommended Occupations:** Scout, Soldier\n- **Recommended Origins:** Colony, Hostile, Militaristic\n- **Recommended Factions:** The Outworlds, Auluran Clans, Coalition of Independent Worlds\n- **Tactical Role:** Reconnaissance, initiating ambushes, guiding the party\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Pathfinder (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** General\n- **Benefit / Effect:** Lead an expedition Party at full overland speed through dense wilderness or rugged frontier terrain.\n\n### Keen Observer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Alertness 1\n- **Classification:** Skill\n- **Benefit / Effect:** +2 to Alertness and Knowledge (Investigation) checks; may Take 10 on Alertness and Knowledge (Investigation) scene-sweeps even under time pressure. (Recommended for #35 & #84.)",
    "recommended_species": [
      "Human (Base)",
      "Dar (Auluran Hunter)",
      "Vajar (Wilder)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Survival",
      "Acrobatics",
      "Alertness",
      "Navigation"
    ],
    "recommended_features": [
      "skill-stealthy",
      "special-darksight",
      "general-quick",
      "special-acute-sense",
      "skill-self-sufficient"
    ],
    "faction_subdivisions": [
      "Auluran (Scouts)"
    ],
    "v6_id": "archetype_the_pathfinder",
    "archetype_number": 35,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Stealth",
      "Athletics",
      "Knowledge (Nature)",
      "Knowledge (Tactics)",
      "Ballistic or Ranged",
      "Knowledge (Medicine)"
    ],
    "signature_features_detail": [
      {
        "name": "Pathfinder",
        "prerequisite": "Wisdom 1",
        "benefit": "Lead an expedition Party at full overland speed through dense wilderness or rugged frontier terrain.",
        "notes": "General"
      },
      {
        "name": "Keen Observer",
        "prerequisite": "Wisdom 1, Alertness 1",
        "benefit": "+2 to Alertness and Knowledge (Investigation) checks; may Take 10 on Alertness and Knowledge (Investigation) scene-sweeps even under time pressure. (Recommended for #35 & #84.)",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-pioneer",
    "name": "The Pioneer",
    "sphere": "Operatives (The Artisans)",
    "summary": "Charts new territories and uncovers the mysteries of the universe. Thirsts for discovery.",
    "flavor": "You go where the maps end. You are driven by the need to see the unseen and name the unnamed. You navigate the hazards of alien worlds so that others may follow in your footsteps.\"Second star to the right, and straight on 'til morning.\"",
    "quote": "\"Second star to the right, and straight on 'til morning.\"",
    "core_concept": "Scout / Knowledge / Survival",
    "recommended_occupations": [
      "Scout",
      "Drifter"
    ],
    "recommended_origins": [
      "Colony",
      "Spacer",
      "Research"
    ],
    "recommended_factions": [
      "The Ascendancy",
      "The Outworlds",
      "Coalition of Independent Worlds"
    ],
    "primary_attribute": "Wisdom",
    "secondary_attribute": "Stamina",
    "key_attributes": "Wisdom (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Survival)",
      "Knowledge (Navigation)",
      "Knowledge (History)",
      "Alertness"
    ],
    "signature_features": [
      "Pathfinder",
      "Cartographer"
    ],
    "tactical_role": "Leading the party through wilderness, spotting hazards, mapping",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Charts new territories and uncovers the mysteries of the universe. Thirsts for discovery.\n\n*You go where the maps end. You are driven by the need to see the unseen and name the unnamed. You navigate the hazards of alien worlds so that others may follow in your footsteps.\"Second star to the right, and straight on 'til morning.\"*\n\n_\"Second star to the right, and straight on 'til morning.\"_",
    "keywords": "pioneer, operative, artisan, adaptable, specialist, scout, knowledge",
    "negative_keywords": "incompetent, untrained, undisciplined",
    "signature_traits": [
      "Pathfinder",
      "Cartographer"
    ],
    "traits": [
      "Pathfinder",
      "Cartographer"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Pioneer [Archetype 33 of 100]\n\nCharts new territories and uncovers the mysteries of the universe. Thirsts for discovery.\n\n*You go where the maps end. You are driven by the need to see the unseen and name the unnamed. You navigate the hazards of alien worlds so that others may follow in your footsteps.\"Second star to the right, and straight on 'til morning.\"*\n\n> *\"Second star to the right, and straight on 'til morning.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Scout / Knowledge / Survival\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Survival), Knowledge (Navigation), Knowledge (History), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Athletics, Knowledge (Medicine), Knowledge (Nature), Piloting, Stealth, Vocation (Researcher)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Pathfinder, Cartographer\n- **Recommended Occupations:** Scout, Drifter\n- **Recommended Origins:** Colony, Spacer, Research\n- **Recommended Factions:** The Ascendancy, The Outworlds, Coalition of Independent Worlds\n- **Tactical Role:** Leading the party through wilderness, spotting hazards, mapping\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Pathfinder (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** General\n- **Benefit / Effect:** Lead an expedition Party at full overland speed through dense wilderness or rugged frontier terrain.\n\n### Cartographer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Never become lost when referencing planetary survey telemetry; +2 to Knowledge (Navigation) overland and sector charting checks.",
    "full_text": "# The Pioneer [Archetype 33 of 100]\n\nCharts new territories and uncovers the mysteries of the universe. Thirsts for discovery.\n\n*You go where the maps end. You are driven by the need to see the unseen and name the unnamed. You navigate the hazards of alien worlds so that others may follow in your footsteps.\"Second star to the right, and straight on 'til morning.\"*\n\n> *\"Second star to the right, and straight on 'til morning.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Scout / Knowledge / Survival\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Survival), Knowledge (Navigation), Knowledge (History), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Athletics, Knowledge (Medicine), Knowledge (Nature), Piloting, Stealth, Vocation (Researcher)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Pathfinder, Cartographer\n- **Recommended Occupations:** Scout, Drifter\n- **Recommended Origins:** Colony, Spacer, Research\n- **Recommended Factions:** The Ascendancy, The Outworlds, Coalition of Independent Worlds\n- **Tactical Role:** Leading the party through wilderness, spotting hazards, mapping\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Pathfinder (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** General\n- **Benefit / Effect:** Lead an expedition Party at full overland speed through dense wilderness or rugged frontier terrain.\n\n### Cartographer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Never become lost when referencing planetary survey telemetry; +2 to Knowledge (Navigation) overland and sector charting checks.",
    "recommended_species": [
      "Human (Base)",
      "Dar (Auluran Hunter)",
      "Vajar (Wilder)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Survival",
      "Navigation",
      "History",
      "Alertness"
    ],
    "recommended_features": [
      "general-quick",
      "special-acute-sense",
      "skill-self-sufficient"
    ],
    "faction_subdivisions": [
      "Ascendancy (Explorers)"
    ],
    "v6_id": "archetype_the_pioneer",
    "archetype_number": 33,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Athletics",
      "Knowledge (Medicine)",
      "Knowledge (Nature)",
      "Piloting",
      "Stealth",
      "Vocation (Researcher)"
    ],
    "signature_features_detail": [
      {
        "name": "Pathfinder",
        "prerequisite": "Wisdom 1",
        "benefit": "Lead an expedition Party at full overland speed through dense wilderness or rugged frontier terrain.",
        "notes": "General"
      },
      {
        "name": "Cartographer",
        "prerequisite": "Intellect 1",
        "benefit": "Never become lost when referencing planetary survey telemetry; +2 to Knowledge (Navigation) overland and sector charting checks.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-privateer",
    "name": "The Privateer",
    "sphere": "Operatives (The Artisans)",
    "summary": "A skilled starship captain who operates independently on behalf of a faction.",
    "flavor": "You are a pirate with a badge. You hunt the enemies of the state for profit, blending the freedom of the outlaw with the legitimacy of the law.\"It's not piracy if you have a permit.\"",
    "quote": "\"It's not piracy if you have a permit.\"",
    "core_concept": "Combat Pilot / Skirmisher / Face",
    "recommended_occupations": [
      "Drifter",
      "Soldier"
    ],
    "recommended_origins": [
      "Spacer",
      "Colony",
      "Militaristic"
    ],
    "recommended_factions": [
      "Coalition of Independent Worlds",
      "The Entari Combine",
      "The Outworlds"
    ],
    "primary_attribute": "Agility",
    "secondary_attribute": "Charisma",
    "key_attributes": "Agility (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Piloting",
      "Knowledge (Tactics)",
      "Acrobatics",
      "Ballistic or Energy"
    ],
    "signature_features": [
      "Practiced Pilot",
      "Evasive Maneuvers"
    ],
    "tactical_role": "Space combat, boarding actions, high-speed interdiction",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A skilled starship captain who operates independently on behalf of a faction.\n\n*You are a pirate with a badge. You hunt the enemies of the state for profit, blending the freedom of the outlaw with the legitimacy of the law.\"It's not piracy if you have a permit.\"*\n\n_\"It's not piracy if you have a permit.\"_",
    "keywords": "privateer, operative, artisan, adaptable, specialist, combat pilot, skirmisher",
    "negative_keywords": "incompetent, untrained, undisciplined",
    "signature_traits": [
      "Practiced Pilot",
      "Evasive Maneuvers"
    ],
    "traits": [
      "Practiced Pilot",
      "Evasive Maneuvers"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Privateer [Archetype 39 of 100]\n\nA skilled starship captain who operates independently on behalf of a faction.\n\n*You are a pirate with a badge. You hunt the enemies of the state for profit, blending the freedom of the outlaw with the legitimacy of the law.\"It's not piracy if you have a permit.\"*\n\n> *\"It's not piracy if you have a permit.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Combat Pilot / Skirmisher / Face\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Piloting, Knowledge (Tactics), Acrobatics, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Technology), Knowledge (Navigation), Intimidate, Bluff, Athletics, Heavy Weapons or Heavy Energy\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Practiced Pilot, Evasive Maneuvers\n- **Recommended Occupations:** Drifter, Soldier\n- **Recommended Origins:** Spacer, Colony, Militaristic\n- **Recommended Factions:** Coalition of Independent Worlds, The Entari Combine, The Outworlds\n- **Tactical Role:** Space combat, boarding actions, high-speed interdiction\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Practiced Pilot (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Piloting 1\n- **Classification:** Skill / Multiple\n- **Benefit / Effect:** +2 bonus to Piloting checks with 1 chosen vehicle or vessel class.\n\n### Evasive Maneuvers (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 2, Piloting 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Reaction (1/Round): substitute an active Piloting check for your vehicle's or starship's Defense against 1 incoming attack.",
    "full_text": "# The Privateer [Archetype 39 of 100]\n\nA skilled starship captain who operates independently on behalf of a faction.\n\n*You are a pirate with a badge. You hunt the enemies of the state for profit, blending the freedom of the outlaw with the legitimacy of the law.\"It's not piracy if you have a permit.\"*\n\n> *\"It's not piracy if you have a permit.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Combat Pilot / Skirmisher / Face\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Piloting, Knowledge (Tactics), Acrobatics, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Technology), Knowledge (Navigation), Intimidate, Bluff, Athletics, Heavy Weapons or Heavy Energy\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Practiced Pilot, Evasive Maneuvers\n- **Recommended Occupations:** Drifter, Soldier\n- **Recommended Origins:** Spacer, Colony, Militaristic\n- **Recommended Factions:** Coalition of Independent Worlds, The Entari Combine, The Outworlds\n- **Tactical Role:** Space combat, boarding actions, high-speed interdiction\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Practiced Pilot (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Piloting 1\n- **Classification:** Skill / Multiple\n- **Benefit / Effect:** +2 bonus to Piloting checks with 1 chosen vehicle or vessel class.\n\n### Evasive Maneuvers (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 2, Piloting 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Reaction (1/Round): substitute an active Piloting check for your vehicle's or starship's Defense against 1 incoming attack.",
    "recommended_species": [
      "Human (Base)",
      "Premian Human",
      "Frellin",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Piloting",
      "Tactics",
      "Acrobatics",
      "Ballistic",
      "Energy"
    ],
    "recommended_features": [
      "combat-combat-expertise",
      "general-tough",
      "combat-weapon-focus",
      "general-quick",
      "special-acute-sense"
    ],
    "faction_subdivisions": [
      "Coalition (Licensed)",
      "Entari Combine (Security)"
    ],
    "v6_id": "archetype_the_privateer",
    "archetype_number": 39,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Technology)",
      "Knowledge (Navigation)",
      "Intimidate",
      "Bluff",
      "Athletics",
      "Heavy Weapons or Heavy Energy"
    ],
    "signature_features_detail": [
      {
        "name": "Practiced Pilot",
        "prerequisite": "Piloting 1",
        "benefit": "+2 bonus to Piloting checks with 1 chosen vehicle or vessel class.",
        "notes": "Skill / Multiple"
      },
      {
        "name": "Evasive Maneuvers",
        "prerequisite": "Agility 2, Piloting 1",
        "benefit": "1 Reaction (1/Round): substitute an active Piloting check for your vehicle's or starship's Defense against 1 incoming attack.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-quick-draw",
    "name": "The Quick-draw",
    "sphere": "Operatives (The Artisans)",
    "summary": "The gunslinger of the future, whose survival depends on being the first to fire in any confrontation.",
    "flavor": "You are the fastest hand in the sector. You live in the split second between intent and action, drawing and firing before the enemy can even process the threat. You don't start the fight, but you always end it.\"I already pulled the trigger. You just haven't fallen yet.\"",
    "quote": "\"I already pulled the trigger. You just haven't fallen yet.\"",
    "core_concept": "Burst DPS / Initiative / Reflex",
    "recommended_occupations": [
      "Drifter",
      "Soldier"
    ],
    "recommended_origins": [
      "Hostile",
      "Colony",
      "Militaristic"
    ],
    "recommended_factions": [
      "The Outworlds",
      "Coalition of Independent Worlds",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "primary_attribute": "Agility",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Agility (+3 Primary — 15 CP), Wisdom or Intellect (+2 Secondary — 10 CP, raising Perception Base)",
    "essential_skills": [
      "Ballistic or Energy",
      "Alertness",
      "Acrobatics",
      "Stealth"
    ],
    "signature_features": [
      "Quick Reflexes",
      "Seize Initiative"
    ],
    "tactical_role": "Winning initiative, eliminating high-threat targets first, high-mobility combat",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The gunslinger of the future, whose survival depends on being the first to fire in any confrontation.\n\n*You are the fastest hand in the sector. You live in the split second between intent and action, drawing and firing before the enemy can even process the threat. You don't start the fight, but you always end it.\"I already pulled the trigger. You just haven't fallen yet.\"*\n\n_\"I already pulled the trigger. You just haven't fallen yet.\"_",
    "keywords": "quick-draw, operative, artisan, adaptable, specialist, burst dps, initiative",
    "negative_keywords": "incompetent, untrained, undisciplined",
    "signature_traits": [
      "Quick Reflexes",
      "Seize Initiative"
    ],
    "traits": [
      "Quick Reflexes",
      "Seize Initiative"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Quick-draw [Archetype 46 of 100]\n\nThe gunslinger of the future, whose survival depends on being the first to fire in any confrontation.\n\n*You are the fastest hand in the sector. You live in the split second between intent and action, drawing and firing before the enemy can even process the threat. You don't start the fight, but you always end it.\"I already pulled the trigger. You just haven't fallen yet.\"*\n\n> *\"I already pulled the trigger. You just haven't fallen yet.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Burst DPS / Initiative / Reflex\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Wisdom or Intellect (+2 Secondary — 10 CP, raising Perception Base)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Ballistic or Energy, Alertness, Acrobatics, Stealth\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Legerdemain, Intimidate, Insight, Defense, Athletics, Knowledge (Survival)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Quick Reflexes, Seize Initiative\n- **Recommended Occupations:** Drifter, Soldier\n- **Recommended Origins:** Hostile, Colony, Militaristic\n- **Recommended Factions:** The Outworlds, Coalition of Independent Worlds, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Winning initiative, eliminating high-threat targets first, high-mobility combat\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Quick Reflexes (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1\n- **Classification:** Combat\n- **Benefit / Effect:** +4 to Initiative checks; on Round 1 of combat, you may make 1 weapon attack as a Minor Action (-2 Strike).\n\n### Seize Initiative (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 2\n- **Classification:** Combat\n- **Benefit / Effect:** Spend 1 KP (mundane Karma) prior to rolling Initiative to act first automatically in the Initiative order.",
    "full_text": "# The Quick-draw [Archetype 46 of 100]\n\nThe gunslinger of the future, whose survival depends on being the first to fire in any confrontation.\n\n*You are the fastest hand in the sector. You live in the split second between intent and action, drawing and firing before the enemy can even process the threat. You don't start the fight, but you always end it.\"I already pulled the trigger. You just haven't fallen yet.\"*\n\n> *\"I already pulled the trigger. You just haven't fallen yet.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Burst DPS / Initiative / Reflex\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Wisdom or Intellect (+2 Secondary — 10 CP, raising Perception Base)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Ballistic or Energy, Alertness, Acrobatics, Stealth\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Legerdemain, Intimidate, Insight, Defense, Athletics, Knowledge (Survival)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Quick Reflexes, Seize Initiative\n- **Recommended Occupations:** Drifter, Soldier\n- **Recommended Origins:** Hostile, Colony, Militaristic\n- **Recommended Factions:** The Outworlds, Coalition of Independent Worlds, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Winning initiative, eliminating high-threat targets first, high-mobility combat\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Quick Reflexes (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1\n- **Classification:** Combat\n- **Benefit / Effect:** +4 to Initiative checks; on Round 1 of combat, you may make 1 weapon attack as a Minor Action (-2 Strike).\n\n### Seize Initiative (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 2\n- **Classification:** Combat\n- **Benefit / Effect:** Spend 1 KP (mundane Karma) prior to rolling Initiative to act first automatically in the Initiative order.",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Ballistic",
      "Energy",
      "Alertness",
      "Acrobatics",
      "Stealth"
    ],
    "recommended_features": [
      "karma-seize-initiative",
      "combat-combat-expertise",
      "general-tough",
      "combat-weapon-focus"
    ],
    "faction_subdivisions": [
      "Outworlds (Gunfighters)",
      "Coalition (Marshals)"
    ],
    "v6_id": "archetype_the_quick_draw",
    "archetype_number": 46,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Legerdemain",
      "Intimidate",
      "Insight",
      "Defense",
      "Athletics",
      "Knowledge (Survival)"
    ],
    "signature_features_detail": [
      {
        "name": "Quick Reflexes",
        "prerequisite": "Agility 1",
        "benefit": "+4 to Initiative checks; on Round 1 of combat, you may make 1 weapon attack as a Minor Action (-2 Strike).",
        "notes": "Combat"
      },
      {
        "name": "Seize Initiative",
        "prerequisite": "Agility 2",
        "benefit": "Spend 1 KP (mundane Karma) prior to rolling Initiative to act first automatically in the Initiative order.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-racer",
    "name": "The Racer",
    "sphere": "Operatives (The Artisans)",
    "summary": "Skilled in piloting high-speed vehicles in competitive or dangerous environments.",
    "flavor": "You are the fastest thing alive. You push machines past their breaking point, threading the needle at supersonic speeds. Victory is measured in milliseconds.\"If you aren't first, you're last.\"",
    "quote": "\"If you aren't first, you're last.\"",
    "core_concept": "Speed / Transport / Evasion",
    "recommended_occupations": [
      "Specialist",
      "Entertainer"
    ],
    "recommended_origins": [
      "Leisure",
      "Urban",
      "Spacer"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Outworlds"
    ],
    "primary_attribute": "Agility",
    "secondary_attribute": "Intellect",
    "key_attributes": "Agility (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Piloting",
      "Acrobatics",
      "Knowledge (Technology)",
      "Alertness"
    ],
    "signature_features": [
      "Speed Demon",
      "Adrenaline Rush"
    ],
    "tactical_role": "Chase scenes, extraction, outrunning threats",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Skilled in piloting high-speed vehicles in competitive or dangerous environments.\n\n*You are the fastest thing alive. You push machines past their breaking point, threading the needle at supersonic speeds. Victory is measured in milliseconds.\"If you aren't first, you're last.\"*\n\n_\"If you aren't first, you're last.\"_",
    "keywords": "racer, operative, artisan, adaptable, specialist, speed, transport",
    "negative_keywords": "incompetent, untrained, undisciplined",
    "signature_traits": [
      "Speed Demon",
      "Adrenaline Rush"
    ],
    "traits": [
      "Speed Demon",
      "Adrenaline Rush"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Racer [Archetype 40 of 100]\n\nSkilled in piloting high-speed vehicles in competitive or dangerous environments.\n\n*You are the fastest thing alive. You push machines past their breaking point, threading the needle at supersonic speeds. Victory is measured in milliseconds.\"If you aren't first, you're last.\"*\n\n> *\"If you aren't first, you're last.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Speed / Transport / Evasion\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Piloting, Acrobatics, Knowledge (Technology), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Mechanic), Vocation (Engineer), Knowledge (Computers), Knowledge (Navigation), Vocation (Celebrity), Athletics\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Speed Demon, Adrenaline Rush\n- **Recommended Occupations:** Specialist, Entertainer\n- **Recommended Origins:** Leisure, Urban, Spacer\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Outworlds\n- **Tactical Role:** Chase scenes, extraction, outrunning threats\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Speed Demon (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1, Piloting 1\n- **Classification:** Skill\n- **Benefit / Effect:** Increase the maximum tactical and overland speed of any vehicle or craft you pilot by +20%.\n\n### Adrenaline Rush (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** Combat\n- **Benefit / Effect:** Gain +2 Strike whenever your current Vitality is below 50% of Maximum Vitality.",
    "full_text": "# The Racer [Archetype 40 of 100]\n\nSkilled in piloting high-speed vehicles in competitive or dangerous environments.\n\n*You are the fastest thing alive. You push machines past their breaking point, threading the needle at supersonic speeds. Victory is measured in milliseconds.\"If you aren't first, you're last.\"*\n\n> *\"If you aren't first, you're last.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Speed / Transport / Evasion\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Piloting, Acrobatics, Knowledge (Technology), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Mechanic), Vocation (Engineer), Knowledge (Computers), Knowledge (Navigation), Vocation (Celebrity), Athletics\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Speed Demon, Adrenaline Rush\n- **Recommended Occupations:** Specialist, Entertainer\n- **Recommended Origins:** Leisure, Urban, Spacer\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Outworlds\n- **Tactical Role:** Chase scenes, extraction, outrunning threats\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Speed Demon (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1, Piloting 1\n- **Classification:** Skill\n- **Benefit / Effect:** Increase the maximum tactical and overland speed of any vehicle or craft you pilot by +20%.\n\n### Adrenaline Rush (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** Combat\n- **Benefit / Effect:** Gain +2 Strike whenever your current Vitality is below 50% of Maximum Vitality.",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Piloting",
      "Acrobatics",
      "Technology",
      "Alertness"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Leisure)"
    ],
    "v6_id": "archetype_the_racer",
    "archetype_number": 40,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Mechanic)",
      "Vocation (Engineer)",
      "Knowledge (Computers)",
      "Knowledge (Navigation)",
      "Vocation (Celebrity)",
      "Athletics"
    ],
    "signature_features_detail": [
      {
        "name": "Speed Demon",
        "prerequisite": "Agility 1, Piloting 1",
        "benefit": "Increase the maximum tactical and overland speed of any vehicle or craft you pilot by +20%.",
        "notes": "Skill"
      },
      {
        "name": "Adrenaline Rush",
        "prerequisite": "Stamina 1",
        "benefit": "Gain +2 Strike whenever your current Vitality is below 50% of Maximum Vitality.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-raider",
    "name": "The Raider",
    "sphere": "Operatives (The Artisans)",
    "summary": "A hardened survivor who uses force to secure resources.",
    "flavor": "You take what you need. In the lawless wastes, strength is the only currency. You strike hard and fast, seizing resources before the dust settles.\"Weakness is a choice. I chose strength.\"",
    "quote": "\"Weakness is a choice. I chose strength.\"",
    "core_concept": "Aggression / Survival / Intimidation",
    "recommended_occupations": [
      "Criminal",
      "Drifter"
    ],
    "recommended_origins": [
      "Hostile",
      "Colony",
      "Militaristic"
    ],
    "recommended_factions": [
      "The Outworlds",
      "Coalition of Independent Worlds"
    ],
    "primary_attribute": "Strength",
    "secondary_attribute": "Stamina",
    "key_attributes": "Strength (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Intimidate",
      "Athletics",
      "Melee or Ballistic",
      "Knowledge (Survival)"
    ],
    "signature_features": [
      "Wasteland Warrior",
      "Ruthless"
    ],
    "tactical_role": "Shock assault, intimidation, scavenging",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A hardened survivor who uses force to secure resources.\n\n*You take what you need. In the lawless wastes, strength is the only currency. You strike hard and fast, seizing resources before the dust settles.\"Weakness is a choice. I chose strength.\"*\n\n_\"Weakness is a choice. I chose strength.\"_",
    "keywords": "raider, operative, artisan, adaptable, specialist, aggression, survival",
    "negative_keywords": "incompetent, untrained, undisciplined",
    "signature_traits": [
      "Wasteland Warrior",
      "Ruthless"
    ],
    "traits": [
      "Wasteland Warrior",
      "Ruthless"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Raider [Archetype 41 of 100]\n\nA hardened survivor who uses force to secure resources.\n\n*You take what you need. In the lawless wastes, strength is the only currency. You strike hard and fast, seizing resources before the dust settles.\"Weakness is a choice. I chose strength.\"*\n\n> *\"Weakness is a choice. I chose strength.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Aggression / Survival / Intimidation\n- **Key Attributes (25 CP):** Strength (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Intimidate, Athletics, Melee or Ballistic, Knowledge (Survival)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Stealth, Piloting, Alertness, Streetwise, Unarmed, Vocation (Salvager)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Wasteland Warrior, Ruthless\n- **Recommended Occupations:** Criminal, Drifter\n- **Recommended Origins:** Hostile, Colony, Militaristic\n- **Recommended Factions:** The Outworlds, Coalition of Independent Worlds\n- **Tactical Role:** Shock assault, intimidation, scavenging\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Wasteland Warrior (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** General\n- **Benefit / Effect:** Ignore environmental check penalties from ambient radiation, toxic ash, and fallout up to TL 3 hazard severity (+2 Fortitude vs. radiation).\n\n### Ruthless (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Strength 1 or Agility 1\n- **Classification:** Combat\n- **Benefit / Effect:** Deal +2 Weapon Damage against Prone, Stunned, or Helpless targets.",
    "full_text": "# The Raider [Archetype 41 of 100]\n\nA hardened survivor who uses force to secure resources.\n\n*You take what you need. In the lawless wastes, strength is the only currency. You strike hard and fast, seizing resources before the dust settles.\"Weakness is a choice. I chose strength.\"*\n\n> *\"Weakness is a choice. I chose strength.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Aggression / Survival / Intimidation\n- **Key Attributes (25 CP):** Strength (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Intimidate, Athletics, Melee or Ballistic, Knowledge (Survival)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Stealth, Piloting, Alertness, Streetwise, Unarmed, Vocation (Salvager)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Wasteland Warrior, Ruthless\n- **Recommended Occupations:** Criminal, Drifter\n- **Recommended Origins:** Hostile, Colony, Militaristic\n- **Recommended Factions:** The Outworlds, Coalition of Independent Worlds\n- **Tactical Role:** Shock assault, intimidation, scavenging\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Wasteland Warrior (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** General\n- **Benefit / Effect:** Ignore environmental check penalties from ambient radiation, toxic ash, and fallout up to TL 3 hazard severity (+2 Fortitude vs. radiation).\n\n### Ruthless (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Strength 1 or Agility 1\n- **Classification:** Combat\n- **Benefit / Effect:** Deal +2 Weapon Damage against Prone, Stunned, or Helpless targets.",
    "recommended_species": [
      "Human (Base)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Intimidate",
      "Athletics",
      "Melee",
      "Ballistic",
      "Survival"
    ],
    "recommended_features": [
      "combat-combat-expertise",
      "general-tough",
      "combat-weapon-focus"
    ],
    "faction_subdivisions": [
      "Outworlds (Pirates)",
      "Coalition (Rebels)"
    ],
    "v6_id": "archetype_the_raider",
    "archetype_number": 41,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Stealth",
      "Piloting",
      "Alertness",
      "Streetwise",
      "Unarmed",
      "Vocation (Salvager)"
    ],
    "signature_features_detail": [
      {
        "name": "Wasteland Warrior",
        "prerequisite": "Stamina 1",
        "benefit": "Ignore environmental check penalties from ambient radiation, toxic ash, and fallout up to TL 3 hazard severity (+2 Fortitude vs. radiation).",
        "notes": "General"
      },
      {
        "name": "Ruthless",
        "prerequisite": "Strength 1 or Agility 1",
        "benefit": "Deal +2 Weapon Damage against Prone, Stunned, or Helpless targets.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-saboteur",
    "name": "The Saboteur",
    "sphere": "Operatives (The Artisans)",
    "summary": "A skilled operative who infiltrates to destroy or disrupt.",
    "flavor": "You break things. Not randomly, but surgically. You know exactly where to place the charge or cut the wire to bring the whole system crashing down.\"A little chaos goes a long way.\"",
    "quote": "\"A little chaos goes a long way.\"",
    "core_concept": "Stealth / Tech / Debuff",
    "recommended_occupations": [
      "Agent",
      "Specialist"
    ],
    "recommended_origins": [
      "Militaristic",
      "Urban",
      "Industrial"
    ],
    "recommended_factions": [
      "Coalition of Independent Worlds",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Agility",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Stealth",
      "Acrobatics",
      "Knowledge (Technology)",
      "Vocation (Demolitionist)"
    ],
    "signature_features": [
      "Demolitionist",
      "Infiltrator"
    ],
    "tactical_role": "Disabling enemy infrastructure, setting traps, causing distractions",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A skilled operative who infiltrates to destroy or disrupt.\n\n*You break things. Not randomly, but surgically. You know exactly where to place the charge or cut the wire to bring the whole system crashing down.\"A little chaos goes a long way.\"*\n\n_\"A little chaos goes a long way.\"_",
    "keywords": "saboteur, operative, artisan, adaptable, specialist, stealth, tech",
    "negative_keywords": "heavy-plating, blunt-assault, loud, clumsy, mindless-brute",
    "signature_traits": [
      "Demolitionist",
      "Infiltrator"
    ],
    "traits": [
      "Demolitionist",
      "Infiltrator"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Saboteur [Archetype 42 of 100]\n\nA skilled operative who infiltrates to destroy or disrupt.\n\n*You break things. Not randomly, but surgically. You know exactly where to place the charge or cut the wire to bring the whole system crashing down.\"A little chaos goes a long way.\"*\n\n> *\"A little chaos goes a long way.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Stealth / Tech / Debuff\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Stealth, Acrobatics, Knowledge (Technology), Vocation (Demolitionist)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Engineer), Knowledge (Computers), Legerdemain, Disguise, Alertness, Knowledge (Tactics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Demolitionist, Infiltrator\n- **Recommended Occupations:** Agent, Specialist\n- **Recommended Origins:** Militaristic, Urban, Industrial\n- **Recommended Factions:** Coalition of Independent Worlds, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Disabling enemy infrastructure, setting traps, causing distractions\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Demolitionist (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1 or Vocation (Demolitionist) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Rig, arm, or disarm complex shaped charges and timed breaching explosives as 1 Minor Action.\n\n### Infiltrator (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 2, Stealth 1\n- **Classification:** Skill\n- **Benefit / Effect:** Move at full base Movement Speed while using Stealth without suffering movement-pace penalties.",
    "full_text": "# The Saboteur [Archetype 42 of 100]\n\nA skilled operative who infiltrates to destroy or disrupt.\n\n*You break things. Not randomly, but surgically. You know exactly where to place the charge or cut the wire to bring the whole system crashing down.\"A little chaos goes a long way.\"*\n\n> *\"A little chaos goes a long way.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Stealth / Tech / Debuff\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Stealth, Acrobatics, Knowledge (Technology), Vocation (Demolitionist)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Engineer), Knowledge (Computers), Legerdemain, Disguise, Alertness, Knowledge (Tactics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Demolitionist, Infiltrator\n- **Recommended Occupations:** Agent, Specialist\n- **Recommended Origins:** Militaristic, Urban, Industrial\n- **Recommended Factions:** Coalition of Independent Worlds, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Disabling enemy infrastructure, setting traps, causing distractions\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Demolitionist (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1 or Vocation (Demolitionist) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Rig, arm, or disarm complex shaped charges and timed breaching explosives as 1 Minor Action.\n\n### Infiltrator (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 2, Stealth 1\n- **Classification:** Skill\n- **Benefit / Effect:** Move at full base Movement Speed while using Stealth without suffering movement-pace penalties.",
    "recommended_species": [
      "Human (Base)",
      "Android",
      "Cyberform Human",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Stealth",
      "Acrobatics",
      "Technology",
      "Demolitionist"
    ],
    "recommended_features": [
      "skill-stealthy",
      "special-darksight",
      "general-lightning-calculator"
    ],
    "faction_subdivisions": [
      "Coalition (Resistance)",
      "Syndicate (Corporate Sabotage)"
    ],
    "v6_id": "archetype_the_saboteur",
    "archetype_number": 42,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Engineer)",
      "Knowledge (Computers)",
      "Legerdemain",
      "Disguise",
      "Alertness",
      "Knowledge (Tactics)"
    ],
    "signature_features_detail": [
      {
        "name": "Demolitionist",
        "prerequisite": "Knowledge (Technology) 1 or Vocation (Demolitionist) 1",
        "benefit": "Rig, arm, or disarm complex shaped charges and timed breaching explosives as 1 Minor Action.",
        "notes": "Skill"
      },
      {
        "name": "Infiltrator",
        "prerequisite": "Agility 2, Stealth 1",
        "benefit": "Move at full base Movement Speed while using Stealth without suffering movement-pace penalties.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-salvage-specialist",
    "name": "The Salvage-specialist",
    "sphere": "Operatives (The Artisans)",
    "summary": "The high-risk recovery expert who ventures into derelict hulls and unstable ruins to pull riches from the wreckage.",
    "flavor": "You find treasure in trash. You know that the most valuable tech is often buried under tons of radioactive scrap or hidden in the heart of a failing starbase. You are the scavenger-king of the void.\"One man's debris is my next month's salary.\"",
    "quote": "\"One man's debris is my next month's salary.\"",
    "core_concept": "Scavenging / Utility / Tech",
    "recommended_occupations": [
      "Drifter",
      "Specialist"
    ],
    "recommended_origins": [
      "Spacer",
      "Industrial",
      "Colony"
    ],
    "recommended_factions": [
      "The Outworlds",
      "The Mekan Collective",
      "Coalition of Independent Worlds"
    ],
    "primary_attribute": "Strength",
    "secondary_attribute": "Intellect",
    "key_attributes": "Strength (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Vocation (Salvager)",
      "Knowledge (Technology)",
      "Vocation (Engineer)",
      "Knowledge (Investigation)"
    ],
    "signature_features": [
      "Junk Whisperer",
      "Technical Expertise"
    ],
    "tactical_role": "Extracting materials from environment, bypassing mechanical hurdles, locating hidden loot",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The high-risk recovery expert who ventures into derelict hulls and unstable ruins to pull riches from the wreckage.\n\n*You find treasure in trash. You know that the most valuable tech is often buried under tons of radioactive scrap or hidden in the heart of a failing starbase. You are the scavenger-king of the void.\"One man's debris is my next month's salary.\"*\n\n_\"One man's debris is my next month's salary.\"_",
    "keywords": "salvage-specialist, operative, artisan, adaptable, specialist, scavenging, utility",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Junk Whisperer",
      "Technical Expertise"
    ],
    "traits": [
      "Junk Whisperer",
      "Technical Expertise"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Salvage-specialist [Archetype 47 of 100]\n\nThe high-risk recovery expert who ventures into derelict hulls and unstable ruins to pull riches from the wreckage.\n\n*You find treasure in trash. You know that the most valuable tech is often buried under tons of radioactive scrap or hidden in the heart of a failing starbase. You are the scavenger-king of the void.\"One man's debris is my next month's salary.\"*\n\n> *\"One man's debris is my next month's salary.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Scavenging / Utility / Tech\n- **Key Attributes (25 CP):** Strength (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Vocation (Salvager), Knowledge (Technology), Vocation (Engineer), Knowledge (Investigation)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Athletics, Knowledge (Appraisal), Vocation (Mechanic), Alertness, Knowledge (Survival), Piloting\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Junk Whisperer, Technical Expertise\n- **Recommended Occupations:** Drifter, Specialist\n- **Recommended Origins:** Spacer, Industrial, Colony\n- **Recommended Factions:** The Outworlds, The Mekan Collective, Coalition of Independent Worlds\n- **Tactical Role:** Extracting materials from environment, bypassing mechanical hurdles, locating hidden loot\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Junk Whisperer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Field-repair damaged gear, hulls, and machinery using 50% fewer raw spare materials (-2 material Wealth CR).\n\n### Technical Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** Skill\n- **Benefit / Effect:** +2 competence bonus to Vocation (Engineer), Vocation (Mechanic), and Knowledge (Computers) checks.",
    "full_text": "# The Salvage-specialist [Archetype 47 of 100]\n\nThe high-risk recovery expert who ventures into derelict hulls and unstable ruins to pull riches from the wreckage.\n\n*You find treasure in trash. You know that the most valuable tech is often buried under tons of radioactive scrap or hidden in the heart of a failing starbase. You are the scavenger-king of the void.\"One man's debris is my next month's salary.\"*\n\n> *\"One man's debris is my next month's salary.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Scavenging / Utility / Tech\n- **Key Attributes (25 CP):** Strength (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Vocation (Salvager), Knowledge (Technology), Vocation (Engineer), Knowledge (Investigation)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Athletics, Knowledge (Appraisal), Vocation (Mechanic), Alertness, Knowledge (Survival), Piloting\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Junk Whisperer, Technical Expertise\n- **Recommended Occupations:** Drifter, Specialist\n- **Recommended Origins:** Spacer, Industrial, Colony\n- **Recommended Factions:** The Outworlds, The Mekan Collective, Coalition of Independent Worlds\n- **Tactical Role:** Extracting materials from environment, bypassing mechanical hurdles, locating hidden loot\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Junk Whisperer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Field-repair damaged gear, hulls, and machinery using 50% fewer raw spare materials (-2 material Wealth CR).\n\n### Technical Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** Skill\n- **Benefit / Effect:** +2 competence bonus to Vocation (Engineer), Vocation (Mechanic), and Knowledge (Computers) checks.",
    "recommended_species": [
      "Human (Base)",
      "Android",
      "Cyberform Human",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Salvager",
      "Technology",
      "Engineer",
      "Investigation"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Outworlds (Wreckers)",
      "Mekan (Resource Converters)"
    ],
    "v6_id": "archetype_the_salvage_specialist",
    "archetype_number": 47,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Athletics",
      "Knowledge (Appraisal)",
      "Vocation (Mechanic)",
      "Alertness",
      "Knowledge (Survival)",
      "Piloting"
    ],
    "signature_features_detail": [
      {
        "name": "Junk Whisperer",
        "prerequisite": "Intellect 1",
        "benefit": "Field-repair damaged gear, hulls, and machinery using 50% fewer raw spare materials (-2 material Wealth CR).",
        "notes": "Skill"
      },
      {
        "name": "Technical Expertise",
        "prerequisite": "Knowledge (Technology) 1",
        "benefit": "+2 competence bonus to Vocation (Engineer), Vocation (Mechanic), and Knowledge (Computers) checks.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-shadow-stepper",
    "name": "The Shadow-stepper",
    "sphere": "Operatives (The Artisans)",
    "summary": "A master of optical camouflage and tactical misdirection who treats reality as an obstacle to be bypassed.",
    "flavor": "You aren't there. Even when they look right at you, their eyes slide away. You move through fortified lines like a ghost, leaving nothing behind but an empty vault or a neutralized leader.\"Did you hear that? Probably just the wind.\"",
    "quote": "\"Did you hear that? Probably just the wind.\"",
    "core_concept": "Stealth / Infiltration / Sabotage",
    "recommended_occupations": [
      "Agent",
      "Criminal"
    ],
    "recommended_origins": [
      "Urban",
      "Research",
      "Industrial"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Alterian Enclave",
      "The Mekan Collective"
    ],
    "primary_attribute": "Agility",
    "secondary_attribute": "Intellect",
    "key_attributes": "Agility (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Stealth",
      "Disguise",
      "Knowledge (Computers)",
      "Acrobatics"
    ],
    "signature_features": [
      "Master of Disguise",
      "Digital Ghost"
    ],
    "tactical_role": "Stealth scouting, planting explosives, silent elimination",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A master of optical camouflage and tactical misdirection who treats reality as an obstacle to be bypassed.\n\n*You aren't there. Even when they look right at you, their eyes slide away. You move through fortified lines like a ghost, leaving nothing behind but an empty vault or a neutralized leader.\"Did you hear that? Probably just the wind.\"*\n\n_\"Did you hear that? Probably just the wind.\"_",
    "keywords": "shadow-stepper, operative, artisan, adaptable, specialist, stealth, infiltration",
    "negative_keywords": "heavy-plating, blunt-assault, loud, clumsy, mindless-brute",
    "signature_traits": [
      "Master of Disguise",
      "Digital Ghost"
    ],
    "traits": [
      "Master of Disguise",
      "Digital Ghost"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Shadow-stepper [Archetype 48 of 100]\n\nA master of optical camouflage and tactical misdirection who treats reality as an obstacle to be bypassed.\n\n*You aren't there. Even when they look right at you, their eyes slide away. You move through fortified lines like a ghost, leaving nothing behind but an empty vault or a neutralized leader.\"Did you hear that? Probably just the wind.\"*\n\n> *\"Did you hear that? Probably just the wind.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Stealth / Infiltration / Sabotage\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Stealth, Disguise, Knowledge (Computers), Acrobatics\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Technology), Legerdemain, Alertness, Bluff, Athletics, Melee or Ballistic\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Master of Disguise, Digital Ghost\n- **Recommended Occupations:** Agent, Criminal\n- **Recommended Origins:** Urban, Research, Industrial\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Alterian Enclave, The Mekan Collective\n- **Tactical Role:** Stealth scouting, planting explosives, silent elimination\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Master of Disguise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Disguise 1\n- **Classification:** Skill\n- **Benefit / Effect:** Rapidly fabricate physical and biometric disguises in 1 minute (+4 Disguise).\n\n### Digital Ghost (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Computers) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Inflict a -10 penalty on hostile Knowledge (Computers) and trace checks attempting to track your network signature.",
    "full_text": "# The Shadow-stepper [Archetype 48 of 100]\n\nA master of optical camouflage and tactical misdirection who treats reality as an obstacle to be bypassed.\n\n*You aren't there. Even when they look right at you, their eyes slide away. You move through fortified lines like a ghost, leaving nothing behind but an empty vault or a neutralized leader.\"Did you hear that? Probably just the wind.\"*\n\n> *\"Did you hear that? Probably just the wind.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Stealth / Infiltration / Sabotage\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Stealth, Disguise, Knowledge (Computers), Acrobatics\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Technology), Legerdemain, Alertness, Bluff, Athletics, Melee or Ballistic\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Master of Disguise, Digital Ghost\n- **Recommended Occupations:** Agent, Criminal\n- **Recommended Origins:** Urban, Research, Industrial\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Alterian Enclave, The Mekan Collective\n- **Tactical Role:** Stealth scouting, planting explosives, silent elimination\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Master of Disguise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Disguise 1\n- **Classification:** Skill\n- **Benefit / Effect:** Rapidly fabricate physical and biometric disguises in 1 minute (+4 Disguise).\n\n### Digital Ghost (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Computers) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Inflict a -10 penalty on hostile Knowledge (Computers) and trace checks attempting to track your network signature.",
    "recommended_species": [
      "Human (Base)",
      "Alterian",
      "Sigal",
      "Android",
      "Cyberform Human"
    ],
    "recommended_skills": [
      "Stealth",
      "Disguise",
      "Computers",
      "Acrobatics"
    ],
    "recommended_features": [
      "skill-stealthy",
      "special-darksight",
      "general-quick",
      "special-acute-sense",
      "skill-self-sufficient"
    ],
    "faction_subdivisions": [
      "Syndicate (Infiltrators)",
      "Alterian Enclave (Shadows)"
    ],
    "v6_id": "archetype_the_shadow_stepper",
    "archetype_number": 48,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Technology)",
      "Legerdemain",
      "Alertness",
      "Bluff",
      "Athletics",
      "Melee or Ballistic"
    ],
    "signature_features_detail": [
      {
        "name": "Master of Disguise",
        "prerequisite": "Charisma 2, Disguise 1",
        "benefit": "Rapidly fabricate physical and biometric disguises in 1 minute (+4 Disguise).",
        "notes": "Skill"
      },
      {
        "name": "Digital Ghost",
        "prerequisite": "Knowledge (Computers) 1",
        "benefit": "Inflict a -10 penalty on hostile Knowledge (Computers) and trace checks attempting to track your network signature.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-silent-blade",
    "name": "The Silent Blade",
    "sphere": "Operatives (The Artisans)",
    "summary": "A professional killer taking contracts to eliminate specific targets via long-range sniping or close-quarters execution.",
    "flavor": "You are the surgeon of warfare. You don't fight battles; you end them. With a single shot or a blade in the dark, you remove the pieces that hold the enemy together.\"One shot. One clean timeline.\"",
    "quote": "\"One shot. One clean timeline.\"",
    "core_concept": "Stealth / Burst Damage",
    "recommended_occupations": [
      "Criminal",
      "Agent"
    ],
    "recommended_origins": [
      "Urban",
      "Militaristic",
      "Hostile"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "Dracon Dynasty",
      "The Outworlds"
    ],
    "primary_attribute": "Agility",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Agility (+3 Primary — 15 CP), Wisdom or Intellect (+2 Secondary — 10 CP, raising Perception Base)",
    "essential_skills": [
      "Stealth",
      "Acrobatics",
      "Athletics",
      "Ballistic or Energy (or Melee)"
    ],
    "signature_features": [
      "Silent Killer",
      "Master of Disguise"
    ],
    "tactical_role": "Elimination of High Value Targets, scouting, alpha strikes",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A professional killer taking contracts to eliminate specific targets via long-range sniping or close-quarters execution.\n\n*You are the surgeon of warfare. You don't fight battles; you end them. With a single shot or a blade in the dark, you remove the pieces that hold the enemy together.\"One shot. One clean timeline.\"*\n\n_\"One shot. One clean timeline.\"_",
    "keywords": "silent blade, operative, artisan, adaptable, specialist, stealth, burst damage",
    "negative_keywords": "heavy-plating, blunt-assault, loud, clumsy",
    "signature_traits": [
      "Silent Killer",
      "Master of Disguise"
    ],
    "traits": [
      "Silent Killer",
      "Master of Disguise"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Silent Blade [Archetype 27 of 100]\n\nA professional killer taking contracts to eliminate specific targets via long-range sniping or close-quarters execution.\n\n*You are the surgeon of warfare. You don't fight battles; you end them. With a single shot or a blade in the dark, you remove the pieces that hold the enemy together.\"One shot. One clean timeline.\"*\n\n> *\"One shot. One clean timeline.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Stealth / Burst Damage\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Wisdom or Intellect (+2 Secondary — 10 CP, raising Perception Base)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Stealth, Acrobatics, Athletics, Ballistic or Energy (or Melee)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Alertness, Disguise, Knowledge (Investigation), Streetwise, Defense, Legerdemain\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Silent Killer, Master of Disguise\n- **Recommended Occupations:** Criminal, Agent\n- **Recommended Origins:** Urban, Militaristic, Hostile\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), Dracon Dynasty, The Outworlds\n- **Tactical Role:** Elimination of High Value Targets, scouting, alpha strikes\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Silent Killer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stealth 6\n- **Classification:** Combat\n- **Benefit / Effect:** Attacking while completely undetected auto-scores a Critical Hit (Rolled Dice + 10 + 2x base weapon dice), bypasses Armor DR, and forces equal/lower-Tier NPCs to pass Fortitude Save (CR = Attack Roll) or fall Unconscious. (See Section III.7.)\n\n### Master of Disguise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Disguise 1\n- **Classification:** Skill\n- **Benefit / Effect:** Rapidly fabricate physical and biometric disguises in 1 minute (+4 Disguise).",
    "full_text": "# The Silent Blade [Archetype 27 of 100]\n\nA professional killer taking contracts to eliminate specific targets via long-range sniping or close-quarters execution.\n\n*You are the surgeon of warfare. You don't fight battles; you end them. With a single shot or a blade in the dark, you remove the pieces that hold the enemy together.\"One shot. One clean timeline.\"*\n\n> *\"One shot. One clean timeline.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Stealth / Burst Damage\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Wisdom or Intellect (+2 Secondary — 10 CP, raising Perception Base)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Stealth, Acrobatics, Athletics, Ballistic or Energy (or Melee)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Alertness, Disguise, Knowledge (Investigation), Streetwise, Defense, Legerdemain\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Silent Killer, Master of Disguise\n- **Recommended Occupations:** Criminal, Agent\n- **Recommended Origins:** Urban, Militaristic, Hostile\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), Dracon Dynasty, The Outworlds\n- **Tactical Role:** Elimination of High Value Targets, scouting, alpha strikes\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Silent Killer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stealth 6\n- **Classification:** Combat\n- **Benefit / Effect:** Attacking while completely undetected auto-scores a Critical Hit (Rolled Dice + 10 + 2x base weapon dice), bypasses Armor DR, and forces equal/lower-Tier NPCs to pass Fortitude Save (CR = Attack Roll) or fall Unconscious. (See Section III.7.)\n\n### Master of Disguise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Disguise 1\n- **Classification:** Skill\n- **Benefit / Effect:** Rapidly fabricate physical and biometric disguises in 1 minute (+4 Disguise).",
    "recommended_species": [
      "Human (Base)",
      "Draconian (Scaled Aeld)",
      "Draconic Human",
      "Dar (Auluran Hunter)",
      "Vajar (Wilder)"
    ],
    "recommended_skills": [
      "Stealth",
      "Acrobatics",
      "Athletics",
      "Ballistic",
      "Energy",
      "Melee"
    ],
    "recommended_features": [
      "skill-stealthy",
      "special-darksight",
      "general-quick",
      "special-acute-sense",
      "skill-self-sufficient"
    ],
    "faction_subdivisions": [
      "Syndicate (Liquidators)",
      "Dynasty (Royal Assassins)"
    ],
    "v6_id": "archetype_the_silent_blade",
    "archetype_number": 27,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Alertness",
      "Disguise",
      "Knowledge (Investigation)",
      "Streetwise",
      "Defense",
      "Legerdemain"
    ],
    "signature_features_detail": [
      {
        "name": "Silent Killer",
        "prerequisite": "Stealth 6",
        "benefit": "Attacking while completely undetected auto-scores a Critical Hit (Rolled Dice + 10 + 2x base weapon dice), bypasses Armor DR, and forces equal/lower-Tier NPCs to pass Fortitude Save (CR = Attack Roll) or fall Unconscious. (See Section III.7.)",
        "notes": "Combat"
      },
      {
        "name": "Master of Disguise",
        "prerequisite": "Charisma 2, Disguise 1",
        "benefit": "Rapidly fabricate physical and biometric disguises in 1 minute (+4 Disguise).",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-slicer",
    "name": "The Slicer",
    "sphere": "Operatives (The Artisans)",
    "summary": "A master of cyberspace, skilled in infiltrating networks and stealing data.",
    "flavor": "You are the knife in the digital dark. You carve through firewalls and dissect data streams, extracting the secrets that power empires.\"Information wants to be free. I'm just the liberator.\"",
    "quote": "\"Information wants to be free. I'm just the liberator.\"",
    "core_concept": "Hacking / Intel / Support",
    "recommended_occupations": [
      "Specialist",
      "Criminal"
    ],
    "recommended_origins": [
      "Urban",
      "Industrial",
      "Research"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Mekan Collective",
      "The Ascendancy"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Agility",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Agility or Wisdom (+2 Secondary — 10 CP; Agility for infiltration reflexes or Wisdom for +5 Perception Base on Knowledge (Technology))",
    "essential_skills": [
      "Knowledge (Technology)",
      "Knowledge (Computers)",
      "Knowledge (Investigation)",
      "Streetwise"
    ],
    "signature_features": [
      "Digital Ghost",
      "Cyber Intrusion"
    ],
    "tactical_role": "Electronic warfare, data theft, bypassing security",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A master of cyberspace, skilled in infiltrating networks and stealing data.\n\n*You are the knife in the digital dark. You carve through firewalls and dissect data streams, extracting the secrets that power empires.\"Information wants to be free. I'm just the liberator.\"*\n\n_\"Information wants to be free. I'm just the liberator.\"_",
    "keywords": "slicer, operative, artisan, adaptable, specialist, hacking, intel",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Digital Ghost",
      "Cyber Intrusion"
    ],
    "traits": [
      "Digital Ghost",
      "Cyber Intrusion"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Slicer [Archetype 43 of 100]\n\nA master of cyberspace, skilled in infiltrating networks and stealing data.\n\n*You are the knife in the digital dark. You carve through firewalls and dissect data streams, extracting the secrets that power empires.\"Information wants to be free. I'm just the liberator.\"*\n\n> *\"Information wants to be free. I'm just the liberator.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Hacking / Intel / Support\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility or Wisdom (+2 Secondary — 10 CP; Agility for infiltration reflexes or Wisdom for +5 Perception Base on Knowledge (Technology))\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Knowledge (Computers), Knowledge (Investigation), Streetwise\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Engineer), Vocation (Electrician), Stealth, Bluff, Knowledge (Culture), Keyboard\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Digital Ghost, Cyber Intrusion\n- **Recommended Occupations:** Specialist, Criminal\n- **Recommended Origins:** Urban, Industrial, Research\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Mekan Collective, The Ascendancy\n- **Tactical Role:** Electronic warfare, data theft, bypassing security\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Digital Ghost (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Computers) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Inflict a -10 penalty on hostile Knowledge (Computers) and trace checks attempting to track your network signature.\n\n### Cyber Intrusion (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Computers) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Bypass up to TL 4 security firewalls in 3 rounds (-1 round per 5 points scored over CR, minimum 1 Major Action).",
    "full_text": "# The Slicer [Archetype 43 of 100]\n\nA master of cyberspace, skilled in infiltrating networks and stealing data.\n\n*You are the knife in the digital dark. You carve through firewalls and dissect data streams, extracting the secrets that power empires.\"Information wants to be free. I'm just the liberator.\"*\n\n> *\"Information wants to be free. I'm just the liberator.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Hacking / Intel / Support\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility or Wisdom (+2 Secondary — 10 CP; Agility for infiltration reflexes or Wisdom for +5 Perception Base on Knowledge (Technology))\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Knowledge (Computers), Knowledge (Investigation), Streetwise\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Engineer), Vocation (Electrician), Stealth, Bluff, Knowledge (Culture), Keyboard\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Digital Ghost, Cyber Intrusion\n- **Recommended Occupations:** Specialist, Criminal\n- **Recommended Origins:** Urban, Industrial, Research\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Mekan Collective, The Ascendancy\n- **Tactical Role:** Electronic warfare, data theft, bypassing security\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Digital Ghost (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Computers) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Inflict a -10 penalty on hostile Knowledge (Computers) and trace checks attempting to track your network signature.\n\n### Cyber Intrusion (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Computers) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Bypass up to TL 4 security firewalls in 3 rounds (-1 round per 5 points scored over CR, minimum 1 Major Action).",
    "recommended_species": [
      "Human (Base)",
      "Android",
      "Cyberform Human",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Technology",
      "Computers",
      "Investigation",
      "Streetwise"
    ],
    "recommended_features": [
      "general-lightning-calculator",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Deckers)",
      "Mekan (Code-Weavers)"
    ],
    "v6_id": "archetype_the_slicer",
    "archetype_number": 43,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Engineer)",
      "Vocation (Electrician)",
      "Stealth",
      "Bluff",
      "Knowledge (Culture)",
      "Keyboard"
    ],
    "signature_features_detail": [
      {
        "name": "Digital Ghost",
        "prerequisite": "Knowledge (Computers) 1",
        "benefit": "Inflict a -10 penalty on hostile Knowledge (Computers) and trace checks attempting to track your network signature.",
        "notes": "Skill"
      },
      {
        "name": "Cyber Intrusion",
        "prerequisite": "Knowledge (Computers) 6",
        "benefit": "Bypass up to TL 4 security firewalls in 3 rounds (-1 round per 5 points scored over CR, minimum 1 Major Action).",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-smuggler",
    "name": "The Smuggler",
    "sphere": "Operatives (The Artisans)",
    "summary": "Specializes in transporting illegal goods across borders.",
    "flavor": "You move the unmovable. You know the secret routes and the bribe-friendly guards. You deliver the goods, no questions asked, right under the noses of authority.\"I run a clean ship. Mostly.\"",
    "quote": "\"I run a clean ship. Mostly.\"",
    "core_concept": "Transport / Stealth / Face",
    "recommended_occupations": [
      "Merchant",
      "Criminal"
    ],
    "recommended_origins": [
      "Spacer",
      "Urban",
      "Colony"
    ],
    "recommended_factions": [
      "The Outworlds",
      "Coalition of Independent Worlds",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "primary_attribute": "Agility",
    "secondary_attribute": "Charisma",
    "key_attributes": "Agility (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Piloting",
      "Stealth",
      "Acrobatics",
      "Diplomacy"
    ],
    "signature_features": [
      "Evasive Maneuvers",
      "Hidden Compartments"
    ],
    "tactical_role": "Transporting illicit cargo, bypassing blockades, fast talk",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Specializes in transporting illegal goods across borders.\n\n*You move the unmovable. You know the secret routes and the bribe-friendly guards. You deliver the goods, no questions asked, right under the noses of authority.\"I run a clean ship. Mostly.\"*\n\n_\"I run a clean ship. Mostly.\"_",
    "keywords": "smuggler, operative, artisan, adaptable, specialist, transport, stealth",
    "negative_keywords": "heavy-plating, blunt-assault, loud, clumsy",
    "signature_traits": [
      "Evasive Maneuvers",
      "Hidden Compartments"
    ],
    "traits": [
      "Evasive Maneuvers",
      "Hidden Compartments"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Smuggler [Archetype 44 of 100]\n\nSpecializes in transporting illegal goods across borders.\n\n*You move the unmovable. You know the secret routes and the bribe-friendly guards. You deliver the goods, no questions asked, right under the noses of authority.\"I run a clean ship. Mostly.\"*\n\n> *\"I run a clean ship. Mostly.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Transport / Stealth / Face\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Piloting, Stealth, Acrobatics, Diplomacy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Bluff, Legerdemain, Streetwise, Disguise, Knowledge (Navigation), Barter\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Evasive Maneuvers, Hidden Compartments\n- **Recommended Occupations:** Merchant, Criminal\n- **Recommended Origins:** Spacer, Urban, Colony\n- **Recommended Factions:** The Outworlds, Coalition of Independent Worlds, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Transporting illicit cargo, bypassing blockades, fast talk\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Evasive Maneuvers (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 2, Piloting 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Reaction (1/Round): substitute an active Piloting check for your vehicle's or starship's Defense against 1 incoming attack.\n\n### Hidden Compartments (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Legerdemain and Knowledge (Technology) smuggling concealment checks on your person, gear, or vessel.",
    "full_text": "# The Smuggler [Archetype 44 of 100]\n\nSpecializes in transporting illegal goods across borders.\n\n*You move the unmovable. You know the secret routes and the bribe-friendly guards. You deliver the goods, no questions asked, right under the noses of authority.\"I run a clean ship. Mostly.\"*\n\n> *\"I run a clean ship. Mostly.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Transport / Stealth / Face\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Piloting, Stealth, Acrobatics, Diplomacy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Bluff, Legerdemain, Streetwise, Disguise, Knowledge (Navigation), Barter\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Evasive Maneuvers, Hidden Compartments\n- **Recommended Occupations:** Merchant, Criminal\n- **Recommended Origins:** Spacer, Urban, Colony\n- **Recommended Factions:** The Outworlds, Coalition of Independent Worlds, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Transporting illicit cargo, bypassing blockades, fast talk\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Evasive Maneuvers (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 2, Piloting 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Reaction (1/Round): substitute an active Piloting check for your vehicle's or starship's Defense against 1 incoming attack.\n\n### Hidden Compartments (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Legerdemain and Knowledge (Technology) smuggling concealment checks on your person, gear, or vessel.",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Piloting",
      "Stealth",
      "Acrobatics",
      "Diplomacy"
    ],
    "recommended_features": [
      "skill-stealthy",
      "special-darksight",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Black Market)"
    ],
    "v6_id": "archetype_the_smuggler",
    "archetype_number": 44,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Bluff",
      "Legerdemain",
      "Streetwise",
      "Disguise",
      "Knowledge (Navigation)",
      "Barter"
    ],
    "signature_features_detail": [
      {
        "name": "Evasive Maneuvers",
        "prerequisite": "Agility 2, Piloting 1",
        "benefit": "1 Reaction (1/Round): substitute an active Piloting check for your vehicle's or starship's Defense against 1 incoming attack.",
        "notes": "Combat"
      },
      {
        "name": "Hidden Compartments",
        "prerequisite": "Agility 1",
        "benefit": "+4 to Legerdemain and Knowledge (Technology) smuggling concealment checks on your person, gear, or vessel.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-swashbuckler",
    "name": "The Swashbuckler",
    "sphere": "Operatives (The Artisans)",
    "summary": "A skilled combatant who excels in boarding actions and close-quarters flair.",
    "flavor": "You fight with panache. You treat combat as a dance, outmaneuvering foes with wit and blade. You are the hero of your own story, and you make sure everyone knows it.\"En garde! Try not to bore me.\"",
    "quote": "\"En garde! Try not to bore me.\"",
    "core_concept": "Melee DPS / Mobility / Face",
    "recommended_occupations": [
      "Soldier",
      "Entertainer"
    ],
    "recommended_origins": [
      "Leisure",
      "Spacer",
      "Urban"
    ],
    "recommended_factions": [
      "Dracon Dynasty",
      "The Outworlds",
      "The Entari Combine"
    ],
    "primary_attribute": "Agility",
    "secondary_attribute": "Charisma",
    "key_attributes": "Agility (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Acrobatics",
      "Athletics",
      "Melee",
      "Bluff"
    ],
    "signature_features": [
      "Boarding Party",
      "Weapon Master"
    ],
    "tactical_role": "Engaging enemy leaders, mobile melee damage, flamboyant distraction",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A skilled combatant who excels in boarding actions and close-quarters flair.\n\n*You fight with panache. You treat combat as a dance, outmaneuvering foes with wit and blade. You are the hero of your own story, and you make sure everyone knows it.\"En garde! Try not to bore me.\"*\n\n_\"En garde! Try not to bore me.\"_",
    "keywords": "swashbuckler, operative, artisan, adaptable, specialist, melee dps, mobility",
    "negative_keywords": "incompetent, untrained, undisciplined",
    "signature_traits": [
      "Boarding Party",
      "Weapon Master"
    ],
    "traits": [
      "Boarding Party",
      "Weapon Master"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Swashbuckler [Archetype 45 of 100]\n\nA skilled combatant who excels in boarding actions and close-quarters flair.\n\n*You fight with panache. You treat combat as a dance, outmaneuvering foes with wit and blade. You are the hero of your own story, and you make sure everyone knows it.\"En garde! Try not to bore me.\"*\n\n> *\"En garde! Try not to bore me.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Melee DPS / Mobility / Face\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Acrobatics, Athletics, Melee, Bluff\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Defense, Intimidate, Piloting, Style, Oratory, Ballistic or Energy\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Boarding Party, Weapon Master\n- **Recommended Occupations:** Soldier, Entertainer\n- **Recommended Origins:** Leisure, Spacer, Urban\n- **Recommended Factions:** Dracon Dynasty, The Outworlds, The Entari Combine\n- **Tactical Role:** Engaging enemy leaders, mobile melee damage, flamboyant distraction\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Boarding Party (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Strength 1 or Agility 1\n- **Classification:** Combat\n- **Benefit / Effect:** +2 Strike in enclosed starship corridors, airlocks, and breaching zones.\n\n### Weapon Master (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Chosen Combat Skill 6\n- **Classification:** Combat\n- **Benefit / Effect:** Reroll natural 1s on base weapon damage dice with 1 chosen weapon type.",
    "full_text": "# The Swashbuckler [Archetype 45 of 100]\n\nA skilled combatant who excels in boarding actions and close-quarters flair.\n\n*You fight with panache. You treat combat as a dance, outmaneuvering foes with wit and blade. You are the hero of your own story, and you make sure everyone knows it.\"En garde! Try not to bore me.\"*\n\n> *\"En garde! Try not to bore me.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Melee DPS / Mobility / Face\n- **Key Attributes (25 CP):** Agility (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Acrobatics, Athletics, Melee, Bluff\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Defense, Intimidate, Piloting, Style, Oratory, Ballistic or Energy\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Boarding Party, Weapon Master\n- **Recommended Occupations:** Soldier, Entertainer\n- **Recommended Origins:** Leisure, Spacer, Urban\n- **Recommended Factions:** Dracon Dynasty, The Outworlds, The Entari Combine\n- **Tactical Role:** Engaging enemy leaders, mobile melee damage, flamboyant distraction\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Boarding Party (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Strength 1 or Agility 1\n- **Classification:** Combat\n- **Benefit / Effect:** +2 Strike in enclosed starship corridors, airlocks, and breaching zones.\n\n### Weapon Master (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Chosen Combat Skill 6\n- **Classification:** Combat\n- **Benefit / Effect:** Reroll natural 1s on base weapon damage dice with 1 chosen weapon type.",
    "recommended_species": [
      "Human (Base)",
      "Draconian (Scaled Aeld)",
      "Draconic Human",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Acrobatics",
      "Athletics",
      "Melee",
      "Bluff"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Dynasty (Duelists)",
      "Outworlds (Pirates)"
    ],
    "v6_id": "archetype_the_swashbuckler",
    "archetype_number": 45,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Defense",
      "Intimidate",
      "Piloting",
      "Style",
      "Oratory",
      "Ballistic or Energy"
    ],
    "signature_features_detail": [
      {
        "name": "Boarding Party",
        "prerequisite": "Strength 1 or Agility 1",
        "benefit": "+2 Strike in enclosed starship corridors, airlocks, and breaching zones.",
        "notes": "Combat"
      },
      {
        "name": "Weapon Master",
        "prerequisite": "Chosen Combat Skill 6",
        "benefit": "Reroll natural 1s on base weapon damage dice with 1 chosen weapon type.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-thespian",
    "name": "The Thespian",
    "sphere": "Operatives (The Artisans)",
    "summary": "The master of the dramatic arts, captivating audiences with powerful performances.",
    "flavor": "You can be anyone. To the guard, you are a general; to the noble, a lost heir. You wield identity as a tool, slipping into social circles and extracting secrets before the curtain falls.\"All the world's a stage, and I am the only one who knows the script.\"",
    "quote": "\"All the world's a stage, and I am the only one who knows the script.\"",
    "core_concept": "Face / Infiltrator / Distraction",
    "recommended_occupations": [
      "Entertainer",
      "Agent"
    ],
    "recommended_origins": [
      "Urban",
      "Leisure",
      "Enlightened"
    ],
    "recommended_factions": [
      "The Entari Combine",
      "The Alterian Enclave",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Acting (or Oratory)",
      "Diplomacy",
      "Bluff",
      "Insight"
    ],
    "signature_features": [
      "Stage Presence",
      "Emotional Range"
    ],
    "tactical_role": "Create diversions, infiltrate social circles, impersonate key personnel",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The master of the dramatic arts, captivating audiences with powerful performances.\n\n*You can be anyone. To the guard, you are a general; to the noble, a lost heir. You wield identity as a tool, slipping into social circles and extracting secrets before the curtain falls.\"All the world's a stage, and I am the only one who knows the script.\"*\n\n_\"All the world's a stage, and I am the only one who knows the script.\"_",
    "keywords": "thespian, operative, artisan, adaptable, specialist, face, infiltrator",
    "negative_keywords": "heavy-plating, blunt-assault, loud, clumsy",
    "signature_traits": [
      "Stage Presence",
      "Emotional Range"
    ],
    "traits": [
      "Stage Presence",
      "Emotional Range"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Thespian [Archetype 26 of 100]\n\nThe master of the dramatic arts, captivating audiences with powerful performances.\n\n*You can be anyone. To the guard, you are a general; to the noble, a lost heir. You wield identity as a tool, slipping into social circles and extracting secrets before the curtain falls.\"All the world's a stage, and I am the only one who knows the script.\"*\n\n> *\"All the world's a stage, and I am the only one who knows the script.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Face / Infiltrator / Distraction\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Acting (or Oratory), Diplomacy, Bluff, Insight\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Disguise, Knowledge (Culture), Knowledge (Investigation), Streetwise, Style, Singing\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Stage Presence, Emotional Range\n- **Recommended Occupations:** Entertainer, Agent\n- **Recommended Origins:** Urban, Leisure, Enlightened\n- **Recommended Factions:** The Entari Combine, The Alterian Enclave, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Create diversions, infiltrate social circles, impersonate key personnel\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Stage Presence (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** Skill\n- **Benefit / Effect:** 1 Major Action: captivate foes within 45 ft (15 m) (Insight vs. your Oratory / Singing / Acting or Bluff); failed targets suffer -2 Attack and -2 Alertness for 3 rounds. (See Section III.6; 2 CP for #26 & #32.)\n\n### Emotional Range (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Bluff and Acting checks when feigning an emotional state, persona, or injury.",
    "full_text": "# The Thespian [Archetype 26 of 100]\n\nThe master of the dramatic arts, captivating audiences with powerful performances.\n\n*You can be anyone. To the guard, you are a general; to the noble, a lost heir. You wield identity as a tool, slipping into social circles and extracting secrets before the curtain falls.\"All the world's a stage, and I am the only one who knows the script.\"*\n\n> *\"All the world's a stage, and I am the only one who knows the script.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Face / Infiltrator / Distraction\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Acting (or Oratory), Diplomacy, Bluff, Insight\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Disguise, Knowledge (Culture), Knowledge (Investigation), Streetwise, Style, Singing\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Stage Presence, Emotional Range\n- **Recommended Occupations:** Entertainer, Agent\n- **Recommended Origins:** Urban, Leisure, Enlightened\n- **Recommended Factions:** The Entari Combine, The Alterian Enclave, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Create diversions, infiltrate social circles, impersonate key personnel\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Stage Presence (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** Skill\n- **Benefit / Effect:** 1 Major Action: captivate foes within 45 ft (15 m) (Insight vs. your Oratory / Singing / Acting or Bluff); failed targets suffer -2 Attack and -2 Alertness for 3 rounds. (See Section III.6; 2 CP for #26 & #32.)\n\n### Emotional Range (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Bluff and Acting checks when feigning an emotional state, persona, or injury.",
    "recommended_species": [
      "Human (Base)",
      "Alterian",
      "Sigal",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Acting",
      "Oratory",
      "Diplomacy",
      "Bluff",
      "Insight"
    ],
    "recommended_features": [
      "skill-silver-tongue",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Entari Combine (Culture)",
      "Alterian Enclave (High Art)",
      "Syndicate (Media)"
    ],
    "v6_id": "archetype_the_thespian",
    "archetype_number": 26,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Disguise",
      "Knowledge (Culture)",
      "Knowledge (Investigation)",
      "Streetwise",
      "Style",
      "Singing"
    ],
    "signature_features_detail": [
      {
        "name": "Stage Presence",
        "prerequisite": "Charisma 2",
        "benefit": "1 Major Action: captivate foes within 45 ft (15 m) (Insight vs. your Oratory / Singing / Acting or Bluff); failed targets suffer -2 Attack and -2 Alertness for 3 rounds. (See Section III.6; 2 CP for #26 & #32.)",
        "notes": "Skill"
      },
      {
        "name": "Emotional Range",
        "prerequisite": "Charisma 1",
        "benefit": "+4 to Bluff and Acting checks when feigning an emotional state, persona, or injury.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-vagabond",
    "name": "The Vagabond",
    "sphere": "Operatives (The Artisans)",
    "summary": "Travels from place to place without a fixed home. Characterized by freedom, adaptability, and adventure.",
    "flavor": "You are the ultimate survivor. You have no home, but you have a skill for every situation. You fix what's broken, find what's lost, and disappear before the trouble starts.\"I've been everywhere, man. And I know the quickest way out of here.\"",
    "quote": "\"I've been everywhere, man. And I know the quickest way out of here.\"",
    "core_concept": "Jack-of-All-Trades / Survivor",
    "recommended_occupations": [
      "Drifter",
      "Scout"
    ],
    "recommended_origins": [
      "Spacer",
      "Colony",
      "Hostile"
    ],
    "recommended_factions": [
      "The Outworlds",
      "Coalition of Independent Worlds",
      "The Ascendancy"
    ],
    "primary_attribute": "Stamina",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Stamina (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Piloting",
      "Knowledge (Survival)",
      "Streetwise",
      "Vocation (Mechanic or Salvager)"
    ],
    "signature_features": [
      "Adaptability",
      "Mobility"
    ],
    "tactical_role": "Fills gaps in the party, transport, urban survival",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Travels from place to place without a fixed home. Characterized by freedom, adaptability, and adventure.\n\n*You are the ultimate survivor. You have no home, but you have a skill for every situation. You fix what's broken, find what's lost, and disappear before the trouble starts.\"I've been everywhere, man. And I know the quickest way out of here.\"*\n\n_\"I've been everywhere, man. And I know the quickest way out of here.\"_",
    "keywords": "vagabond, operative, artisan, adaptable, specialist, jack-of-all-trades, survivor",
    "negative_keywords": "incompetent, untrained, undisciplined",
    "signature_traits": [
      "Adaptability",
      "Mobility"
    ],
    "traits": [
      "Adaptability",
      "Mobility"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Vagabond [Archetype 31 of 100]\n\nTravels from place to place without a fixed home. Characterized by freedom, adaptability, and adventure.\n\n*You are the ultimate survivor. You have no home, but you have a skill for every situation. You fix what's broken, find what's lost, and disappear before the trouble starts.\"I've been everywhere, man. And I know the quickest way out of here.\"*\n\n> *\"I've been everywhere, man. And I know the quickest way out of here.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Jack-of-All-Trades / Survivor\n- **Key Attributes (25 CP):** Stamina (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Piloting, Knowledge (Survival), Streetwise, Vocation (Mechanic or Salvager)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Stealth, Athletics, Knowledge (Investigation), Alertness, Barter, Knowledge (Navigation)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Adaptability, Mobility\n- **Recommended Occupations:** Drifter, Scout\n- **Recommended Origins:** Spacer, Colony, Hostile\n- **Recommended Factions:** The Outworlds, Coalition of Independent Worlds, The Ascendancy\n- **Tactical Role:** Fills gaps in the party, transport, urban survival\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Adaptability (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** General\n- **Benefit / Effect:** Halve environmental check penalties from unfamiliar planetary gravity, pressure, or climate.\n\n### Mobility (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1\n- **Classification:** Combat\n- **Benefit / Effect:** +4 Dodge bonus to Defense against Opportunity Attacks provoked by movement.",
    "full_text": "# The Vagabond [Archetype 31 of 100]\n\nTravels from place to place without a fixed home. Characterized by freedom, adaptability, and adventure.\n\n*You are the ultimate survivor. You have no home, but you have a skill for every situation. You fix what's broken, find what's lost, and disappear before the trouble starts.\"I've been everywhere, man. And I know the quickest way out of here.\"*\n\n> *\"I've been everywhere, man. And I know the quickest way out of here.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Jack-of-All-Trades / Survivor\n- **Key Attributes (25 CP):** Stamina (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Piloting, Knowledge (Survival), Streetwise, Vocation (Mechanic or Salvager)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Stealth, Athletics, Knowledge (Investigation), Alertness, Barter, Knowledge (Navigation)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Adaptability, Mobility\n- **Recommended Occupations:** Drifter, Scout\n- **Recommended Origins:** Spacer, Colony, Hostile\n- **Recommended Factions:** The Outworlds, Coalition of Independent Worlds, The Ascendancy\n- **Tactical Role:** Fills gaps in the party, transport, urban survival\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Adaptability (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** General\n- **Benefit / Effect:** Halve environmental check penalties from unfamiliar planetary gravity, pressure, or climate.\n\n### Mobility (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Agility 1\n- **Classification:** Combat\n- **Benefit / Effect:** +4 Dodge bonus to Defense against Opportunity Attacks provoked by movement.",
    "recommended_species": [
      "Human (Base)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Piloting",
      "Survival",
      "Streetwise",
      "Mechanic",
      "Salvager"
    ],
    "recommended_features": [
      "combat-mobility",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Outworlds (Drifters)",
      "Coalition (Wanderers)"
    ],
    "v6_id": "archetype_the_vagabond",
    "archetype_number": 31,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Stealth",
      "Athletics",
      "Knowledge (Investigation)",
      "Alertness",
      "Barter",
      "Knowledge (Navigation)"
    ],
    "signature_features_detail": [
      {
        "name": "Adaptability",
        "prerequisite": "Stamina 1",
        "benefit": "Halve environmental check penalties from unfamiliar planetary gravity, pressure, or climate.",
        "notes": "General"
      },
      {
        "name": "Mobility",
        "prerequisite": "Agility 1",
        "benefit": "+4 Dodge bonus to Defense against Opportunity Attacks provoked by movement.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-virtuoso",
    "name": "The Virtuoso",
    "sphere": "Operatives (The Artisans)",
    "summary": "Captivates audiences with skills in music, dance, or acting. Thrives in the spotlight.",
    "flavor": "You control the mood of the room. You can turn a hostile crowd into a cheering mob or distract a guard with a song. Your art is your weapon, and fame is your shield.\"Eyes on me, everyone. You won't want to miss this.\"",
    "quote": "\"Eyes on me, everyone. You won't want to miss this.\"",
    "core_concept": "Social / Distraction / Buffer",
    "recommended_occupations": [
      "Entertainer",
      "Citizen"
    ],
    "recommended_origins": [
      "Leisure",
      "Urban",
      "Enlightened"
    ],
    "recommended_factions": [
      "The Entari Combine",
      "The Alterian Enclave",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Agility",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Acrobatics",
      "Singing or String (Expression)",
      "Diplomacy",
      "Knowledge (Culture)"
    ],
    "signature_features": [
      "Showmanship",
      "Star Power"
    ],
    "tactical_role": "Distracting guards, earning money, gaining access to exclusive events",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Captivates audiences with skills in music, dance, or acting. Thrives in the spotlight.\n\n*You control the mood of the room. You can turn a hostile crowd into a cheering mob or distract a guard with a song. Your art is your weapon, and fame is your shield.\"Eyes on me, everyone. You won't want to miss this.\"*\n\n_\"Eyes on me, everyone. You won't want to miss this.\"_",
    "keywords": "virtuoso, operative, artisan, adaptable, specialist, social, distraction",
    "negative_keywords": "incompetent, untrained, undisciplined",
    "signature_traits": [
      "Showmanship",
      "Star Power"
    ],
    "traits": [
      "Showmanship",
      "Star Power"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Virtuoso [Archetype 32 of 100]\n\nCaptivates audiences with skills in music, dance, or acting. Thrives in the spotlight.\n\n*You control the mood of the room. You can turn a hostile crowd into a cheering mob or distract a guard with a song. Your art is your weapon, and fame is your shield.\"Eyes on me, everyone. You won't want to miss this.\"*\n\n> *\"Eyes on me, everyone. You won't want to miss this.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Social / Distraction / Buffer\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Acrobatics, Singing or String (Expression), Diplomacy, Knowledge (Culture)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Bluff, Legerdemain, Style, Dancing, Acting, Insight\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Showmanship, Star Power\n- **Recommended Occupations:** Entertainer, Citizen\n- **Recommended Origins:** Leisure, Urban, Enlightened\n- **Recommended Factions:** The Entari Combine, The Alterian Enclave, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Distracting guards, earning money, gaining access to exclusive events\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Showmanship (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Minor Action: feint with flashy combat flourishes (Bluff or Dancing vs. target Insight) to render target Flat-Footed against your next Strike this turn.\n\n### Star Power (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Invoke public fame (Vocation [Celebrity] or Diplomacy) to bypass routine civilian security checkpoints and gain VIP venue access.",
    "full_text": "# The Virtuoso [Archetype 32 of 100]\n\nCaptivates audiences with skills in music, dance, or acting. Thrives in the spotlight.\n\n*You control the mood of the room. You can turn a hostile crowd into a cheering mob or distract a guard with a song. Your art is your weapon, and fame is your shield.\"Eyes on me, everyone. You won't want to miss this.\"*\n\n> *\"Eyes on me, everyone. You won't want to miss this.\"*\n\n## 80-CP Archetype Chassis (Operatives — Operatives (The Artisans))\n\n- **Core Concept:** Social / Distraction / Buffer\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Acrobatics, Singing or String (Expression), Diplomacy, Knowledge (Culture)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Bluff, Legerdemain, Style, Dancing, Acting, Insight\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Showmanship, Star Power\n- **Recommended Occupations:** Entertainer, Citizen\n- **Recommended Origins:** Leisure, Urban, Enlightened\n- **Recommended Factions:** The Entari Combine, The Alterian Enclave, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Distracting guards, earning money, gaining access to exclusive events\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Showmanship (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Minor Action: feint with flashy combat flourishes (Bluff or Dancing vs. target Insight) to render target Flat-Footed against your next Strike this turn.\n\n### Star Power (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Invoke public fame (Vocation [Celebrity] or Diplomacy) to bypass routine civilian security checkpoints and gain VIP venue access.",
    "recommended_species": [
      "Human (Base)",
      "Alterian",
      "Sigal",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Acrobatics",
      "Singing",
      "String",
      "Diplomacy",
      "Culture"
    ],
    "recommended_features": [
      "skill-silver-tongue",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Entari Combine (Culture)",
      "Syndicate (Media)"
    ],
    "v6_id": "archetype_the_virtuoso",
    "archetype_number": 32,
    "queue_id": "Q-017",
    "division": "Operatives",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Bluff",
      "Legerdemain",
      "Style",
      "Dancing",
      "Acting",
      "Insight"
    ],
    "signature_features_detail": [
      {
        "name": "Showmanship",
        "prerequisite": "Charisma 1",
        "benefit": "1 Minor Action: feint with flashy combat flourishes (Bluff or Dancing vs. target Insight) to render target Flat-Footed against your next Strike this turn.",
        "notes": "Combat"
      },
      {
        "name": "Star Power",
        "prerequisite": "Charisma 2",
        "benefit": "Invoke public fame (Vocation [Celebrity] or Diplomacy) to bypass routine civilian security checkpoints and gain VIP venue access.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-activist",
    "name": "The Activist",
    "sphere": "Visionaries (The Idealists)",
    "summary": "A passionate individual who fights for social justice and equality. They utilize their voice to raise awareness and effect change.",
    "flavor": "You are the conscience of the galaxy. You speak for the voiceless and stand against the corrupt. Your power comes not from weapons, but from the unshakeable belief that things can be better.",
    "quote": "\"We do not beg for freedom. We demand it.\"",
    "core_concept": "Buffer / Leader / Moral Compass",
    "recommended_occupations": [
      "Citizen",
      "Representative"
    ],
    "recommended_origins": [
      "Urban",
      "Colony",
      "Enlightened"
    ],
    "recommended_factions": [
      "Coalition of Independent Worlds",
      "The Entari Combine",
      "The Outworlds"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Diplomacy",
      "Insight",
      "Knowledge (History)",
      "Leadership"
    ],
    "signature_features": [
      "Voice of the People",
      "Community Organizer"
    ],
    "tactical_role": "Rally NPCs to the party's cause, de-escalate riots, negotiate with locals",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A passionate individual who fights for social justice and equality. They utilize their voice to raise awareness and effect change.\n\n*You are the conscience of the galaxy. You speak for the voiceless and stand against the corrupt. Your power comes not from weapons, but from the unshakeable belief that things can be better.*\n\n_\"We do not beg for freedom. We demand it.\"_",
    "keywords": "activist, visionary, idealist, leadership, charisma, buffer, leader",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Voice of the People",
      "Community Organizer"
    ],
    "traits": [
      "Voice of the People",
      "Community Organizer"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Activist [Archetype 51 of 100]\n\nA passionate individual who fights for social justice and equality. They utilize their voice to raise awareness and effect change.\n\n*You are the conscience of the galaxy. You speak for the voiceless and stand against the corrupt. Your power comes not from weapons, but from the unshakeable belief that things can be better.*\n\n> *\"We do not beg for freedom. We demand it.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Buffer / Leader / Moral Compass\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Insight, Knowledge (History), Leadership\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Oratory, Knowledge (Culture), Streetwise, Knowledge (Investigation), Academics, Intimidate\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Voice of the People, Community Organizer\n- **Recommended Occupations:** Citizen, Representative\n- **Recommended Origins:** Urban, Colony, Enlightened\n- **Recommended Factions:** Coalition of Independent Worlds, The Entari Combine, The Outworlds\n- **Tactical Role:** Rally NPCs to the party's cause, de-escalate riots, negotiate with locals\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Voice of the People (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Diplomacy and Oratory checks when addressing laborers, colonists, and civilian crowds.\n\n### Community Organizer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Rally sympathetic local citizens, workers, or militia for non-combat or defensive aid in 1 hour (CR 15 Diplomacy or Leadership).",
    "full_text": "# The Activist [Archetype 51 of 100]\n\nA passionate individual who fights for social justice and equality. They utilize their voice to raise awareness and effect change.\n\n*You are the conscience of the galaxy. You speak for the voiceless and stand against the corrupt. Your power comes not from weapons, but from the unshakeable belief that things can be better.*\n\n> *\"We do not beg for freedom. We demand it.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Buffer / Leader / Moral Compass\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Insight, Knowledge (History), Leadership\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Oratory, Knowledge (Culture), Streetwise, Knowledge (Investigation), Academics, Intimidate\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Voice of the People, Community Organizer\n- **Recommended Occupations:** Citizen, Representative\n- **Recommended Origins:** Urban, Colony, Enlightened\n- **Recommended Factions:** Coalition of Independent Worlds, The Entari Combine, The Outworlds\n- **Tactical Role:** Rally NPCs to the party's cause, de-escalate riots, negotiate with locals\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Voice of the People (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Diplomacy and Oratory checks when addressing laborers, colonists, and civilian crowds.\n\n### Community Organizer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Rally sympathetic local citizens, workers, or militia for non-combat or defensive aid in 1 hour (CR 15 Diplomacy or Leadership).",
    "recommended_species": [
      "Human (Base)",
      "Premian Human",
      "Frellin",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Diplomacy",
      "Insight",
      "History",
      "Leadership"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Coalition (Freedom Movement)",
      "Entari Combine (Ethicists)"
    ],
    "v6_id": "archetype_the_activist",
    "archetype_number": 51,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Oratory",
      "Knowledge (Culture)",
      "Streetwise",
      "Knowledge (Investigation)",
      "Academics",
      "Intimidate"
    ],
    "signature_features_detail": [
      {
        "name": "Voice of the People",
        "prerequisite": "Charisma 1",
        "benefit": "+4 to Diplomacy and Oratory checks when addressing laborers, colonists, and civilian crowds.",
        "notes": "Skill"
      },
      {
        "name": "Community Organizer",
        "prerequisite": "Charisma 1",
        "benefit": "Rally sympathetic local citizens, workers, or militia for non-combat or defensive aid in 1 hour (CR 15 Diplomacy or Leadership).",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-arbitrator",
    "name": "The Arbitrator",
    "sphere": "Visionaries (The Idealists)",
    "summary": "The neutral mediator who resolves disputes with absolute impartiality and a deep understanding of universal justice.",
    "flavor": "You are the middle ground. In a galaxy of competing interests and violent factions, you provide the calm center where words replace weapons. You don't take sides; you find the truth.",
    "quote": "\"Justice is a scale. It must be balanced, not broken.\"",
    "core_concept": "Mediator / Social / Buffer",
    "recommended_occupations": [
      "Agent",
      "Scholar"
    ],
    "recommended_origins": [
      "Research",
      "Urban",
      "Colony"
    ],
    "recommended_factions": [
      "The Ascendancy",
      "The Entari Combine",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "primary_attribute": "Wisdom",
    "secondary_attribute": "Charisma",
    "key_attributes": "Wisdom (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Insight",
      "Knowledge (Culture — Law Specialty)",
      "Diplomacy",
      "Knowledge (Investigation)"
    ],
    "signature_features": [
      "Conflict Resolution",
      "Master Negotiator"
    ],
    "tactical_role": "Preventing conflict escalation, identifying lies, securing diplomatic safety",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The neutral mediator who resolves disputes with absolute impartiality and a deep understanding of universal justice.\n\n*You are the middle ground. In a galaxy of competing interests and violent factions, you provide the calm center where words replace weapons. You don't take sides; you find the truth.*\n\n_\"Justice is a scale. It must be balanced, not broken.\"_",
    "keywords": "arbitrator, visionary, idealist, leadership, charisma, mediator, social",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Conflict Resolution",
      "Master Negotiator"
    ],
    "traits": [
      "Conflict Resolution",
      "Master Negotiator"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Arbitrator [Archetype 74 of 100]\n\nThe neutral mediator who resolves disputes with absolute impartiality and a deep understanding of universal justice.\n\n*You are the middle ground. In a galaxy of competing interests and violent factions, you provide the calm center where words replace weapons. You don't take sides; you find the truth.*\n\n> *\"Justice is a scale. It must be balanced, not broken.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Mediator / Social / Buffer\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Insight, Knowledge (Culture — Law Specialty), Diplomacy, Knowledge (Investigation)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Ambassador), Vocation (Administrator), Intimidate, Streetwise, Academics, Leadership\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Conflict Resolution, Master Negotiator\n- **Recommended Occupations:** Agent, Scholar\n- **Recommended Origins:** Research, Urban, Colony\n- **Recommended Factions:** The Ascendancy, The Entari Combine, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Preventing conflict escalation, identifying lies, securing diplomatic safety\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Conflict Resolution (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Diplomacy 1\n- **Classification:** General\n- **Benefit / Effect:** 1 Major Action: halt active hostilities for 1 round of parley if no lethal Health damage has been dealt yet (Diplomacy vs. highest hostile Will Save or CR 15).\n\n### Master Negotiator (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Spend 1 KP (mundane social Karma) on a successful Diplomacy or Barter check to shift an NPC's attitude by 2 steps instead of 1.",
    "full_text": "# The Arbitrator [Archetype 74 of 100]\n\nThe neutral mediator who resolves disputes with absolute impartiality and a deep understanding of universal justice.\n\n*You are the middle ground. In a galaxy of competing interests and violent factions, you provide the calm center where words replace weapons. You don't take sides; you find the truth.*\n\n> *\"Justice is a scale. It must be balanced, not broken.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Mediator / Social / Buffer\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Insight, Knowledge (Culture — Law Specialty), Diplomacy, Knowledge (Investigation)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Ambassador), Vocation (Administrator), Intimidate, Streetwise, Academics, Leadership\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Conflict Resolution, Master Negotiator\n- **Recommended Occupations:** Agent, Scholar\n- **Recommended Origins:** Research, Urban, Colony\n- **Recommended Factions:** The Ascendancy, The Entari Combine, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Preventing conflict escalation, identifying lies, securing diplomatic safety\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Conflict Resolution (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Diplomacy 1\n- **Classification:** General\n- **Benefit / Effect:** 1 Major Action: halt active hostilities for 1 round of parley if no lethal Health damage has been dealt yet (Diplomacy vs. highest hostile Will Save or CR 15).\n\n### Master Negotiator (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Spend 1 KP (mundane social Karma) on a successful Diplomacy or Barter check to shift an NPC's attitude by 2 steps instead of 1.",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Insight",
      "Culture",
      "Diplomacy",
      "Investigation"
    ],
    "recommended_features": [
      "skill-silver-tongue",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Ascendancy (Judges)",
      "Entari Combine (Ethicists)"
    ],
    "v6_id": "archetype_the_arbitrator",
    "archetype_number": 74,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Ambassador)",
      "Vocation (Administrator)",
      "Intimidate",
      "Streetwise",
      "Academics",
      "Leadership"
    ],
    "signature_features_detail": [
      {
        "name": "Conflict Resolution",
        "prerequisite": "Wisdom 1, Diplomacy 1",
        "benefit": "1 Major Action: halt active hostilities for 1 round of parley if no lethal Health damage has been dealt yet (Diplomacy vs. highest hostile Will Save or CR 15).",
        "notes": "General"
      },
      {
        "name": "Master Negotiator",
        "prerequisite": "Charisma 1",
        "benefit": "Spend 1 KP (mundane social Karma) on a successful Diplomacy or Barter check to shift an NPC's attitude by 2 steps instead of 1.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-aristocrat",
    "name": "The Aristocrat",
    "sphere": "Visionaries (The Idealists)",
    "summary": "A member of the aristocracy, born into a position of privilege and power. They wield status as a weapon.",
    "flavor": "You were born to rule. Your name opens doors that are locked to commoners, and your wealth solves problems before they begin. You navigate the deadly game of courts and kings with practiced ease.",
    "quote": "\"Do you know who I am? That was a rhetorical question.\"",
    "core_concept": "Resource Access / Face / Leader",
    "recommended_occupations": [
      "Representative",
      "Citizen"
    ],
    "recommended_origins": [
      "Leisure",
      "Urban",
      "Enlightened"
    ],
    "recommended_factions": [
      "Dracon Dynasty",
      "Impyrium Dominion",
      "The Alterian Enclave"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Intellect",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Diplomacy",
      "Knowledge (History)",
      "Insight",
      "Knowledge (Nobility)"
    ],
    "signature_features": [
      "Noble Lineage",
      "Courtly Intrigue"
    ],
    "tactical_role": "Gaining access to high-security areas via status, funding, legal immunity",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A member of the aristocracy, born into a position of privilege and power. They wield status as a weapon.\n\n*You were born to rule. Your name opens doors that are locked to commoners, and your wealth solves problems before they begin. You navigate the deadly game of courts and kings with practiced ease.*\n\n_\"Do you know who I am? That was a rhetorical question.\"_",
    "keywords": "aristocrat, visionary, idealist, leadership, charisma, resource access, face",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Noble Lineage",
      "Courtly Intrigue"
    ],
    "traits": [
      "Noble Lineage",
      "Courtly Intrigue"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Aristocrat [Archetype 57 of 100]\n\nA member of the aristocracy, born into a position of privilege and power. They wield status as a weapon.\n\n*You were born to rule. Your name opens doors that are locked to commoners, and your wealth solves problems before they begin. You navigate the deadly game of courts and kings with practiced ease.*\n\n> *\"Do you know who I am? That was a rhetorical question.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Resource Access / Face / Leader\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Knowledge (History), Insight, Knowledge (Nobility)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Culture), Vocation (Ambassador), Knowledge (Business), Leadership, Style, Melee\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Noble Lineage, Courtly Intrigue\n- **Recommended Occupations:** Representative, Citizen\n- **Recommended Origins:** Leisure, Urban, Enlightened\n- **Recommended Factions:** Dracon Dynasty, Impyrium Dominion, The Alterian Enclave\n- **Tactical Role:** Gaining access to high-security areas via status, funding, legal immunity\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Noble Lineage (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Special (Aristocratic Background)\n- **Classification:** General\n- **Benefit / Effect:** Begin play with a recognized noble title, diplomatic heraldry, and +2 Starting Wealth Score (WS).\n\n### Courtly Intrigue (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Complete high-society Diplomacy and Streetwise information-gathering sweeps in 10 minutes instead of 1–4 hours (+2 Knowledge [Nobility]).",
    "full_text": "# The Aristocrat [Archetype 57 of 100]\n\nA member of the aristocracy, born into a position of privilege and power. They wield status as a weapon.\n\n*You were born to rule. Your name opens doors that are locked to commoners, and your wealth solves problems before they begin. You navigate the deadly game of courts and kings with practiced ease.*\n\n> *\"Do you know who I am? That was a rhetorical question.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Resource Access / Face / Leader\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Knowledge (History), Insight, Knowledge (Nobility)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Culture), Vocation (Ambassador), Knowledge (Business), Leadership, Style, Melee\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Noble Lineage, Courtly Intrigue\n- **Recommended Occupations:** Representative, Citizen\n- **Recommended Origins:** Leisure, Urban, Enlightened\n- **Recommended Factions:** Dracon Dynasty, Impyrium Dominion, The Alterian Enclave\n- **Tactical Role:** Gaining access to high-security areas via status, funding, legal immunity\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Noble Lineage (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Special (Aristocratic Background)\n- **Classification:** General\n- **Benefit / Effect:** Begin play with a recognized noble title, diplomatic heraldry, and +2 Starting Wealth Score (WS).\n\n### Courtly Intrigue (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Complete high-society Diplomacy and Streetwise information-gathering sweeps in 10 minutes instead of 1–4 hours (+2 Knowledge [Nobility]).",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Alterian",
      "Sigal"
    ],
    "recommended_skills": [
      "Diplomacy",
      "History",
      "Insight",
      "Nobility"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Dracon Dynasty (Nobility)",
      "Impyrium (Patricians)",
      "Alterian Enclave (Elders)"
    ],
    "v6_id": "archetype_the_aristocrat",
    "archetype_number": 57,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Culture)",
      "Vocation (Ambassador)",
      "Knowledge (Business)",
      "Leadership",
      "Style",
      "Melee"
    ],
    "signature_features_detail": [
      {
        "name": "Noble Lineage",
        "prerequisite": "Special (Aristocratic Background)",
        "benefit": "Begin play with a recognized noble title, diplomatic heraldry, and +2 Starting Wealth Score (WS).",
        "notes": "General"
      },
      {
        "name": "Courtly Intrigue",
        "prerequisite": "Intellect 1",
        "benefit": "Complete high-society Diplomacy and Streetwise information-gathering sweeps in 10 minutes instead of 1–4 hours (+2 Knowledge [Nobility]).",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-ascetic",
    "name": "The Ascetic",
    "sphere": "Visionaries (The Idealists)",
    "summary": "A devout individual dedicated to prayer and meditation, seeking enlightenment.",
    "flavor": "You have mastered the self. While others seek power in the world, you find it within. Your mind is a fortress, and your spirit is a weapon honed by discipline and silence.",
    "quote": "\"Peace is not the absence of conflict, but the ability to handle it.\"",
    "core_concept": "Monk / Buffer / Mental Tank",
    "recommended_occupations": [
      "Adept",
      "Scholar"
    ],
    "recommended_origins": [
      "Enlightened",
      "Hostile",
      "Agricultural"
    ],
    "recommended_factions": [
      "Auluran Clans",
      "The Mekan Collective",
      "The Outworlds"
    ],
    "primary_attribute": "Wisdom",
    "secondary_attribute": "Stamina",
    "key_attributes": "Wisdom (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Insight",
      "Alertness",
      "Knowledge (Religion)",
      "Knowledge (Metaphysics)"
    ],
    "signature_features": [
      "Inner Peace",
      "Spiritual Attunement"
    ],
    "tactical_role": "Resisting mental attacks, calming emotions, spiritual guidance",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A devout individual dedicated to prayer and meditation, seeking enlightenment.\n\n*You have mastered the self. While others seek power in the world, you find it within. Your mind is a fortress, and your spirit is a weapon honed by discipline and silence.*\n\n_\"Peace is not the absence of conflict, but the ability to handle it.\"_",
    "keywords": "ascetic, visionary, idealist, leadership, charisma, monk, buffer",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Inner Peace",
      "Spiritual Attunement"
    ],
    "traits": [
      "Inner Peace",
      "Spiritual Attunement"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Ascetic [Archetype 61 of 100]\n\nA devout individual dedicated to prayer and meditation, seeking enlightenment.\n\n*You have mastered the self. While others seek power in the world, you find it within. Your mind is a fortress, and your spirit is a weapon honed by discipline and silence.*\n\n> *\"Peace is not the absence of conflict, but the ability to handle it.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Monk / Buffer / Mental Tank\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Insight, Alertness, Knowledge (Religion), Knowledge (Metaphysics)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Survival), Acrobatics, Athletics, Unarmed, Attune, Defense\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Inner Peace, Spiritual Attunement\n- **Recommended Occupations:** Adept, Scholar\n- **Recommended Origins:** Enlightened, Hostile, Agricultural\n- **Recommended Factions:** Auluran Clans, The Mekan Collective, The Outworlds\n- **Tactical Role:** Resisting mental attacks, calming emotions, spiritual guidance\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Inner Peace (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** Ability\n- **Benefit / Effect:** Immune to mundane emotional manipulation and morale provocation; +4 Will Save against metaphysical rage, fear, or despair.\n\n### Spiritual Attunement (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** Passively sense active metaphysical channeling or high-Essence entities within 30 ft (10 m) (Passive Alertness or Attune).",
    "full_text": "# The Ascetic [Archetype 61 of 100]\n\nA devout individual dedicated to prayer and meditation, seeking enlightenment.\n\n*You have mastered the self. While others seek power in the world, you find it within. Your mind is a fortress, and your spirit is a weapon honed by discipline and silence.*\n\n> *\"Peace is not the absence of conflict, but the ability to handle it.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Monk / Buffer / Mental Tank\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Insight, Alertness, Knowledge (Religion), Knowledge (Metaphysics)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Survival), Acrobatics, Athletics, Unarmed, Attune, Defense\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Inner Peace, Spiritual Attunement\n- **Recommended Occupations:** Adept, Scholar\n- **Recommended Origins:** Enlightened, Hostile, Agricultural\n- **Recommended Factions:** Auluran Clans, The Mekan Collective, The Outworlds\n- **Tactical Role:** Resisting mental attacks, calming emotions, spiritual guidance\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Inner Peace (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** Ability\n- **Benefit / Effect:** Immune to mundane emotional manipulation and morale provocation; +4 Will Save against metaphysical rage, fear, or despair.\n\n### Spiritual Attunement (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** Passively sense active metaphysical channeling or high-Essence entities within 30 ft (10 m) (Passive Alertness or Attune).",
    "recommended_species": [
      "Human (Base)",
      "Android",
      "Cyberform Human",
      "Dar (Auluran Hunter)",
      "Vajar (Wilder)"
    ],
    "recommended_skills": [
      "Insight",
      "Alertness",
      "Religion",
      "Metaphysics"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Auluran (Dar Mystics)",
      "Mekan (Code Monks)"
    ],
    "v6_id": "archetype_the_ascetic",
    "archetype_number": 61,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Survival)",
      "Acrobatics",
      "Athletics",
      "Unarmed",
      "Attune",
      "Defense"
    ],
    "signature_features_detail": [
      {
        "name": "Inner Peace",
        "prerequisite": "Wisdom 1",
        "benefit": "Immune to mundane emotional manipulation and morale provocation; +4 Will Save against metaphysical rage, fear, or despair.",
        "notes": "Ability"
      },
      {
        "name": "Spiritual Attunement",
        "prerequisite": "Wisdom 1, Awakened",
        "benefit": "Passively sense active metaphysical channeling or high-Essence entities within 30 ft (10 m) (Passive Alertness or Attune).",
        "notes": "Special"
      }
    ]
  },
  {
    "id": "archetype-chronicler",
    "name": "The Chronicler",
    "sphere": "Visionaries (The Idealists)",
    "summary": "Weaver of words and tales, captivating audiences with immersive narratives and transporting them to fantastical realms.",
    "flavor": "You keep the history alive. You know that a story can inspire a revolution or calm a beast. You carry the memory of your people, ensuring that their deeds—and your team's deeds—are never forgotten.",
    "quote": "\"Let me tell you how this ends.\"",
    "core_concept": "Bard / Historian / Buffer",
    "recommended_occupations": [
      "Entertainer",
      "Scholar"
    ],
    "recommended_origins": [
      "Enlightened",
      "Urban",
      "Leisure"
    ],
    "recommended_factions": [
      "The Alterian Enclave",
      "Impyrium Dominion",
      "The Entari Combine"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Intellect",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Oratory",
      "Knowledge (History)",
      "Diplomacy",
      "Bluff"
    ],
    "signature_features": [
      "Masterful Narrator",
      "World Builder"
    ],
    "tactical_role": "Buffing allies with inspiration, gathering local lore, engaging social encounters",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Weaver of words and tales, captivating audiences with immersive narratives and transporting them to fantastical realms.\n\n*You keep the history alive. You know that a story can inspire a revolution or calm a beast. You carry the memory of your people, ensuring that their deeds—and your team's deeds—are never forgotten.*\n\n_\"Let me tell you how this ends.\"_",
    "keywords": "chronicler, visionary, idealist, leadership, charisma, bard, historian",
    "negative_keywords": "mindless-brute, reckless, illiterate, anti-social, mute",
    "signature_traits": [
      "Masterful Narrator",
      "World Builder"
    ],
    "traits": [
      "Masterful Narrator",
      "World Builder"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Chronicler [Archetype 60 of 100]\n\nWeaver of words and tales, captivating audiences with immersive narratives and transporting them to fantastical realms.\n\n*You keep the history alive. You know that a story can inspire a revolution or calm a beast. You carry the memory of your people, ensuring that their deeds—and your team's deeds—are never forgotten.*\n\n> *\"Let me tell you how this ends.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Bard / Historian / Buffer\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Oratory, Knowledge (History), Diplomacy, Bluff\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Archivist), Knowledge (Culture), Knowledge (Language), Academics, Streetwise, Acting\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Masterful Narrator, World Builder\n- **Recommended Occupations:** Entertainer, Scholar\n- **Recommended Origins:** Enlightened, Urban, Leisure\n- **Recommended Factions:** The Alterian Enclave, Impyrium Dominion, The Entari Combine\n- **Tactical Role:** Buffing allies with inspiration, gathering local lore, engaging social encounters\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Masterful Narrator (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Oratory checks when recounting historical chronicles, cultural epics, or eyewitness testimony.\n\n### World Builder (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** Skill\n- **Benefit / Effect:** Perfectly recall studied planetary maps, trade corridors, and political borders (+4 Knowledge [History] and Knowledge [Culture] cartographic recall).",
    "full_text": "# The Chronicler [Archetype 60 of 100]\n\nWeaver of words and tales, captivating audiences with immersive narratives and transporting them to fantastical realms.\n\n*You keep the history alive. You know that a story can inspire a revolution or calm a beast. You carry the memory of your people, ensuring that their deeds—and your team's deeds—are never forgotten.*\n\n> *\"Let me tell you how this ends.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Bard / Historian / Buffer\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Oratory, Knowledge (History), Diplomacy, Bluff\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Archivist), Knowledge (Culture), Knowledge (Language), Academics, Streetwise, Acting\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Masterful Narrator, World Builder\n- **Recommended Occupations:** Entertainer, Scholar\n- **Recommended Origins:** Enlightened, Urban, Leisure\n- **Recommended Factions:** The Alterian Enclave, Impyrium Dominion, The Entari Combine\n- **Tactical Role:** Buffing allies with inspiration, gathering local lore, engaging social encounters\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Masterful Narrator (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Oratory checks when recounting historical chronicles, cultural epics, or eyewitness testimony.\n\n### World Builder (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** Skill\n- **Benefit / Effect:** Perfectly recall studied planetary maps, trade corridors, and political borders (+4 Knowledge [History] and Knowledge [Culture] cartographic recall).",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Alterian",
      "Sigal"
    ],
    "recommended_skills": [
      "Oratory",
      "History",
      "Diplomacy",
      "Bluff"
    ],
    "recommended_features": [
      "skill-silver-tongue",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Alterian Enclave (Historians)",
      "Impyrium (Archivists)"
    ],
    "v6_id": "archetype_the_chronicler",
    "archetype_number": 60,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Archivist)",
      "Knowledge (Culture)",
      "Knowledge (Language)",
      "Academics",
      "Streetwise",
      "Acting"
    ],
    "signature_features_detail": [
      {
        "name": "Masterful Narrator",
        "prerequisite": "Charisma 1",
        "benefit": "+4 to Oratory checks when recounting historical chronicles, cultural epics, or eyewitness testimony.",
        "notes": "Skill"
      },
      {
        "name": "World Builder",
        "prerequisite": "Intellect 2",
        "benefit": "Perfectly recall studied planetary maps, trade corridors, and political borders (+4 Knowledge [History] and Knowledge [Culture] cartographic recall).",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-commander",
    "name": "The Commander",
    "sphere": "Visionaries (The Idealists)",
    "summary": "A charismatic and cunning leader who commands a starship, charting courses and leading crew in dangerous adventures.",
    "flavor": "You are the one they look to when the alarms scream. You make the hard calls, hold the crew together, and steer the ship through the storm. You are the undisputed master of your vessel.",
    "quote": "\"On my deck, my word is law. Prepare for hard burn.\"",
    "core_concept": "Leader / Buffer / Vehicle Expert",
    "recommended_occupations": [
      "Drifter",
      "Soldier"
    ],
    "recommended_origins": [
      "Spacer",
      "Militaristic",
      "Colony"
    ],
    "recommended_factions": [
      "Impyrium Dominion",
      "Dracon Dynasty",
      "The Ascendancy"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Intellect",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Leadership",
      "Diplomacy",
      "Knowledge (Tactics)",
      "Ballistic or Energy"
    ],
    "signature_features": [
      "Commanding Presence",
      "Pirate Captain"
    ],
    "tactical_role": "Buffing the party (Orders), piloting/commanding vehicles, face of the group",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A charismatic and cunning leader who commands a starship, charting courses and leading crew in dangerous adventures.\n\n*You are the one they look to when the alarms scream. You make the hard calls, hold the crew together, and steer the ship through the storm. You are the undisputed master of your vessel.*\n\n_\"On my deck, my word is law. Prepare for hard burn.\"_",
    "keywords": "commander, visionary, idealist, leadership, charisma, leader, buffer",
    "negative_keywords": "mindless-brute, reckless, illiterate, anti-social, mute",
    "signature_traits": [
      "Commanding Presence",
      "Pirate Captain"
    ],
    "traits": [
      "Commanding Presence",
      "Pirate Captain"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Commander [Archetype 54 of 100]\n\nA charismatic and cunning leader who commands a starship, charting courses and leading crew in dangerous adventures.\n\n*You are the one they look to when the alarms scream. You make the hard calls, hold the crew together, and steer the ship through the storm. You are the undisputed master of your vessel.*\n\n> *\"On my deck, my word is law. Prepare for hard burn.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Leader / Buffer / Vehicle Expert\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Leadership, Diplomacy, Knowledge (Tactics), Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Piloting, Knowledge (Navigation), Intimidate, Insight, Oratory, Knowledge (Logistics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Commanding Presence, Pirate Captain\n- **Recommended Occupations:** Drifter, Soldier\n- **Recommended Origins:** Spacer, Militaristic, Colony\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty, The Ascendancy\n- **Tactical Role:** Buffing the party (Orders), piloting/commanding vehicles, face of the group\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Commanding Presence (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Allies within 30 ft (10 m) who can see or hear you gain +1 to Will Saves.\n\n### Pirate Captain (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Leadership 1\n- **Classification:** General\n- **Benefit / Effect:** +4 to Leadership and Intimidate checks aboard your vessel; crew automatically rally against mutiny or panic checks once per encounter.",
    "full_text": "# The Commander [Archetype 54 of 100]\n\nA charismatic and cunning leader who commands a starship, charting courses and leading crew in dangerous adventures.\n\n*You are the one they look to when the alarms scream. You make the hard calls, hold the crew together, and steer the ship through the storm. You are the undisputed master of your vessel.*\n\n> *\"On my deck, my word is law. Prepare for hard burn.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Leader / Buffer / Vehicle Expert\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Leadership, Diplomacy, Knowledge (Tactics), Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Piloting, Knowledge (Navigation), Intimidate, Insight, Oratory, Knowledge (Logistics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Commanding Presence, Pirate Captain\n- **Recommended Occupations:** Drifter, Soldier\n- **Recommended Origins:** Spacer, Militaristic, Colony\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty, The Ascendancy\n- **Tactical Role:** Buffing the party (Orders), piloting/commanding vehicles, face of the group\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Commanding Presence (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Allies within 30 ft (10 m) who can see or hear you gain +1 to Will Saves.\n\n### Pirate Captain (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Leadership 1\n- **Classification:** General\n- **Benefit / Effect:** +4 to Leadership and Intimidate checks aboard your vessel; crew automatically rally against mutiny or panic checks once per encounter.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Draconian (Scaled Aeld)",
      "Draconic Human"
    ],
    "recommended_skills": [
      "Leadership",
      "Diplomacy",
      "Tactics",
      "Ballistic",
      "Energy"
    ],
    "recommended_features": [
      "general-quick",
      "special-acute-sense",
      "skill-self-sufficient"
    ],
    "faction_subdivisions": [
      "Impyrium (Admiralty)",
      "Dynasty (Fleet Lords)"
    ],
    "v6_id": "archetype_the_commander",
    "archetype_number": 54,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Piloting",
      "Knowledge (Navigation)",
      "Intimidate",
      "Insight",
      "Oratory",
      "Knowledge (Logistics)"
    ],
    "signature_features_detail": [
      {
        "name": "Commanding Presence",
        "prerequisite": "Charisma 2",
        "benefit": "Allies within 30 ft (10 m) who can see or hear you gain +1 to Will Saves.",
        "notes": "General"
      },
      {
        "name": "Pirate Captain",
        "prerequisite": "Charisma 2, Leadership 1",
        "benefit": "+4 to Leadership and Intimidate checks aboard your vessel; crew automatically rally against mutiny or panic checks once per encounter.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-cult-leader",
    "name": "The Cult Leader",
    "sphere": "Visionaries (The Idealists)",
    "summary": "A charismatic leader who inspires and guides followers, delivering divine pronouncements.",
    "flavor": "You speak the divine truth. Your followers look to you for salvation, and you lead them with absolute conviction. You channel the power of belief to shape the world around you.",
    "quote": "\"Have faith, for the path is clear.\"",
    "core_concept": "Leader / Buffer / Minion Master",
    "recommended_occupations": [
      "Representative",
      "Adept"
    ],
    "recommended_origins": [
      "Urban",
      "Colony",
      "Enlightened"
    ],
    "recommended_factions": [
      "The Outworlds",
      "Impyrium Dominion",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Leadership",
      "Diplomacy",
      "Insight",
      "Knowledge (Religion)"
    ],
    "signature_features": [
      "Divine Inspiration",
      "Spiritual Leader"
    ],
    "tactical_role": "Controlling minions, inspiring allies, social manipulation",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A charismatic leader who inspires and guides followers, delivering divine pronouncements.\n\n*You speak the divine truth. Your followers look to you for salvation, and you lead them with absolute conviction. You channel the power of belief to shape the world around you.*\n\n_\"Have faith, for the path is clear.\"_",
    "keywords": "cult leader, visionary, idealist, leadership, charisma, leader, buffer",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Divine Inspiration",
      "Spiritual Leader"
    ],
    "traits": [
      "Divine Inspiration",
      "Spiritual Leader"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Cult Leader [Archetype 62 of 100]\n\nA charismatic leader who inspires and guides followers, delivering divine pronouncements.\n\n*You speak the divine truth. Your followers look to you for salvation, and you lead them with absolute conviction. You channel the power of belief to shape the world around you.*\n\n> *\"Have faith, for the path is clear.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Leader / Buffer / Minion Master\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Leadership, Diplomacy, Insight, Knowledge (Religion)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Oratory, Bluff, Intimidate, Knowledge (Metaphysics), Attune, Acting\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Divine Inspiration, Spiritual Leader\n- **Recommended Occupations:** Representative, Adept\n- **Recommended Origins:** Urban, Colony, Enlightened\n- **Recommended Factions:** The Outworlds, Impyrium Dominion, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Controlling minions, inspiring allies, social manipulation\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Divine Inspiration (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2 or Wisdom 2\n- **Classification:** Special\n- **Benefit / Effect:** 1 Minor Action: spend 1 KP (mundane faith rally) or 1 Essence (if Awakened, 0 KP per LAW-20) to grant 1 ally within 30 ft (10 m) Advantage on their next check.\n\n### Spiritual Leader (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Allied followers and cohorts within 30 ft (10 m) automatically pass mundane Morale checks while you remain conscious.",
    "full_text": "# The Cult Leader [Archetype 62 of 100]\n\nA charismatic leader who inspires and guides followers, delivering divine pronouncements.\n\n*You speak the divine truth. Your followers look to you for salvation, and you lead them with absolute conviction. You channel the power of belief to shape the world around you.*\n\n> *\"Have faith, for the path is clear.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Leader / Buffer / Minion Master\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Leadership, Diplomacy, Insight, Knowledge (Religion)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Oratory, Bluff, Intimidate, Knowledge (Metaphysics), Attune, Acting\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Divine Inspiration, Spiritual Leader\n- **Recommended Occupations:** Representative, Adept\n- **Recommended Origins:** Urban, Colony, Enlightened\n- **Recommended Factions:** The Outworlds, Impyrium Dominion, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Controlling minions, inspiring allies, social manipulation\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Divine Inspiration (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2 or Wisdom 2\n- **Classification:** Special\n- **Benefit / Effect:** 1 Minor Action: spend 1 KP (mundane faith rally) or 1 Essence (if Awakened, 0 KP per LAW-20) to grant 1 ally within 30 ft (10 m) Advantage on their next check.\n\n### Spiritual Leader (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Allied followers and cohorts within 30 ft (10 m) automatically pass mundane Morale checks while you remain conscious.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Leadership",
      "Diplomacy",
      "Insight",
      "Religion"
    ],
    "recommended_features": [
      "skill-silver-tongue",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Impyrium (Heretics)",
      "Syndicate (Corporate Cults)"
    ],
    "v6_id": "archetype_the_cult_leader",
    "archetype_number": 62,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Oratory",
      "Bluff",
      "Intimidate",
      "Knowledge (Metaphysics)",
      "Attune",
      "Acting"
    ],
    "signature_features_detail": [
      {
        "name": "Divine Inspiration",
        "prerequisite": "Charisma 2 or Wisdom 2",
        "benefit": "1 Minor Action: spend 1 KP (mundane faith rally) or 1 Essence (if Awakened, 0 KP per LAW-20) to grant 1 ally within 30 ft (10 m) Advantage on their next check.",
        "notes": "Special"
      },
      {
        "name": "Spiritual Leader",
        "prerequisite": "Charisma 2",
        "benefit": "Allied followers and cohorts within 30 ft (10 m) automatically pass mundane Morale checks while you remain conscious.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-demagogue",
    "name": "The Demagogue",
    "sphere": "Visionaries (The Idealists)",
    "summary": "A skilled propagandist who spreads dissent and undermines authority through persuasive speeches and subversive media.",
    "flavor": "You are the spark that starts the fire. You know that information is a virus, and you infect the masses with ideas that topple empires. You turn the enemy's own populace against them.",
    "quote": "\"The truth is whatever I say it is loud enough.\"",
    "core_concept": "Debuffer / Chaos Agent / Crowd Control",
    "recommended_occupations": [
      "Criminal",
      "Entertainer"
    ],
    "recommended_origins": [
      "Urban",
      "Industrial",
      "Colony"
    ],
    "recommended_factions": [
      "Coalition of Independent Worlds",
      "The Outworlds",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Intellect",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Diplomacy",
      "Oratory (or Acting)",
      "Bluff",
      "Knowledge (Computers)"
    ],
    "signature_features": [
      "Voice of Dissent",
      "Subversive Tactics"
    ],
    "tactical_role": "Incite distractions, turn enemy minions against leaders, sow confusion",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A skilled propagandist who spreads dissent and undermines authority through persuasive speeches and subversive media.\n\n*You are the spark that starts the fire. You know that information is a virus, and you infect the masses with ideas that topple empires. You turn the enemy's own populace against them.*\n\n_\"The truth is whatever I say it is loud enough.\"_",
    "keywords": "demagogue, visionary, idealist, leadership, charisma, debuffer, chaos agent",
    "negative_keywords": "mindless-brute, reckless, illiterate, anti-social, mute",
    "signature_traits": [
      "Voice of Dissent",
      "Subversive Tactics"
    ],
    "traits": [
      "Voice of Dissent",
      "Subversive Tactics"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Demagogue [Archetype 52 of 100]\n\nA skilled propagandist who spreads dissent and undermines authority through persuasive speeches and subversive media.\n\n*You are the spark that starts the fire. You know that information is a virus, and you infect the masses with ideas that topple empires. You turn the enemy's own populace against them.*\n\n> *\"The truth is whatever I say it is loud enough.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Debuffer / Chaos Agent / Crowd Control\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Oratory (or Acting), Bluff, Knowledge (Computers)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Intimidate, Knowledge (Culture), Knowledge (Nobility), Streetwise, Insight, Leadership\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Voice of Dissent, Subversive Tactics\n- **Recommended Occupations:** Criminal, Entertainer\n- **Recommended Origins:** Urban, Industrial, Colony\n- **Recommended Factions:** Coalition of Independent Worlds, The Outworlds, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Incite distractions, turn enemy minions against leaders, sow confusion\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Voice of Dissent (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Intimidate and Oratory checks when inciting work stoppages, protests, or mutiny against oppressive authorities.\n\n### Subversive Tactics (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1, Bluff 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Major Action: seed contradictory orders or propaganda against 1 target within 45 ft (15 m) (Bluff vs. Will Save); on failure, target is Confused / Off-Balance (-2 Defense and cannot take Reactions) for 1 round.",
    "full_text": "# The Demagogue [Archetype 52 of 100]\n\nA skilled propagandist who spreads dissent and undermines authority through persuasive speeches and subversive media.\n\n*You are the spark that starts the fire. You know that information is a virus, and you infect the masses with ideas that topple empires. You turn the enemy's own populace against them.*\n\n> *\"The truth is whatever I say it is loud enough.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Debuffer / Chaos Agent / Crowd Control\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Oratory (or Acting), Bluff, Knowledge (Computers)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Intimidate, Knowledge (Culture), Knowledge (Nobility), Streetwise, Insight, Leadership\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Voice of Dissent, Subversive Tactics\n- **Recommended Occupations:** Criminal, Entertainer\n- **Recommended Origins:** Urban, Industrial, Colony\n- **Recommended Factions:** Coalition of Independent Worlds, The Outworlds, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Incite distractions, turn enemy minions against leaders, sow confusion\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Voice of Dissent (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Intimidate and Oratory checks when inciting work stoppages, protests, or mutiny against oppressive authorities.\n\n### Subversive Tactics (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1, Bluff 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Major Action: seed contradictory orders or propaganda against 1 target within 45 ft (15 m) (Bluff vs. Will Save); on failure, target is Confused / Off-Balance (-2 Defense and cannot take Reactions) for 1 round.",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Diplomacy",
      "Oratory",
      "Acting",
      "Bluff",
      "Computers"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Coalition (Rebels)",
      "Outworlds (Cults)",
      "Syndicate (Hostile Takeover)"
    ],
    "v6_id": "archetype_the_demagogue",
    "archetype_number": 52,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Intimidate",
      "Knowledge (Culture)",
      "Knowledge (Nobility)",
      "Streetwise",
      "Insight",
      "Leadership"
    ],
    "signature_features_detail": [
      {
        "name": "Voice of Dissent",
        "prerequisite": "Charisma 1",
        "benefit": "+4 to Intimidate and Oratory checks when inciting work stoppages, protests, or mutiny against oppressive authorities.",
        "notes": "Skill"
      },
      {
        "name": "Subversive Tactics",
        "prerequisite": "Charisma 1, Bluff 1",
        "benefit": "1 Major Action: seed contradictory orders or propaganda against 1 target within 45 ft (15 m) (Bluff vs. Will Save); on failure, target is Confused / Off-Balance (-2 Defense and cannot take Reactions) for 1 round.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-doomsayer",
    "name": "The Doomsayer",
    "sphere": "Visionaries (The Idealists)",
    "summary": "A nihilistic prophet who believes the end is inevitable and seeks to hasten or warn of it.",
    "flavor": "You see the darkness coming. You are the harbinger of entropy, speaking truths that others fear to hear. Your presence instills dread, for you walk hand in hand with the inevitable end.",
    "quote": "\"The void calls, and I am its voice.\"",
    "core_concept": "Debuffer / Intimidator / Caster",
    "recommended_occupations": [
      "Adept",
      "Drifter"
    ],
    "recommended_origins": [
      "Hostile",
      "Spacer",
      "Enlightened"
    ],
    "recommended_factions": [
      "The Outworlds",
      "Supernatural Faction Template",
      "Coalition of Independent Worlds"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Intimidate",
      "Diplomacy",
      "Attune",
      "Discipline: Entropy (Chaos)"
    ],
    "signature_features": [
      "Harbinger of Doom",
      "Embrace the Void"
    ],
    "tactical_role": "Demoralizing enemies, inflicting fear, wielding entropic magic",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A nihilistic prophet who believes the end is inevitable and seeks to hasten or warn of it.\n\n*You see the darkness coming. You are the harbinger of entropy, speaking truths that others fear to hear. Your presence instills dread, for you walk hand in hand with the inevitable end.*\n\n_\"The void calls, and I am its voice.\"_",
    "keywords": "doomsayer, visionary, idealist, leadership, charisma, debuffer, intimidator",
    "negative_keywords": "anti-social, mute, solitary-hermit, null-zone, anti-magic-fanatic",
    "signature_traits": [
      "Harbinger of Doom",
      "Embrace the Void"
    ],
    "traits": [
      "Harbinger of Doom",
      "Embrace the Void"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Doomsayer [Archetype 63 of 100]\n\nA nihilistic prophet who believes the end is inevitable and seeks to hasten or warn of it.\n\n*You see the darkness coming. You are the harbinger of entropy, speaking truths that others fear to hear. Your presence instills dread, for you walk hand in hand with the inevitable end.*\n\n> *\"The void calls, and I am its voice.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Debuffer / Intimidator / Caster\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Intimidate, Diplomacy, Attune, Discipline: Entropy (Chaos)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Oratory, Knowledge (Religion), Knowledge (Metaphysics), Knowledge (Survival), Knowledge (Culture), Insight\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Harbinger of Doom, Embrace the Void\n- **Recommended Occupations:** Adept, Drifter\n- **Recommended Origins:** Hostile, Spacer, Enlightened\n- **Recommended Factions:** The Outworlds, Supernatural Faction Template, Coalition of Independent Worlds\n- **Tactical Role:** Demoralizing enemies, inflicting fear, wielding entropic magic\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Harbinger of Doom (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Intimidate 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Major Action: project ominous dread in a 30 ft (10 m) radius (Intimidate vs. hostile Will Save); failed targets become Shaken (-2 checks) for 3 rounds.\n\n### Embrace the Void (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** +2 to Attune and Discipline: Entropy checks involving void, cold, or entropic resonance.",
    "full_text": "# The Doomsayer [Archetype 63 of 100]\n\nA nihilistic prophet who believes the end is inevitable and seeks to hasten or warn of it.\n\n*You see the darkness coming. You are the harbinger of entropy, speaking truths that others fear to hear. Your presence instills dread, for you walk hand in hand with the inevitable end.*\n\n> *\"The void calls, and I am its voice.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Debuffer / Intimidator / Caster\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Intimidate, Diplomacy, Attune, Discipline: Entropy (Chaos)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Oratory, Knowledge (Religion), Knowledge (Metaphysics), Knowledge (Survival), Knowledge (Culture), Insight\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Harbinger of Doom, Embrace the Void\n- **Recommended Occupations:** Adept, Drifter\n- **Recommended Origins:** Hostile, Spacer, Enlightened\n- **Recommended Factions:** The Outworlds, Supernatural Faction Template, Coalition of Independent Worlds\n- **Tactical Role:** Demoralizing enemies, inflicting fear, wielding entropic magic\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Harbinger of Doom (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Intimidate 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Major Action: project ominous dread in a 30 ft (10 m) radius (Intimidate vs. hostile Will Save); failed targets become Shaken (-2 checks) for 3 rounds.\n\n### Embrace the Void (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** +2 to Attune and Discipline: Entropy checks involving void, cold, or entropic resonance.",
    "recommended_species": [
      "Human (Base)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Intimidate",
      "Diplomacy",
      "Attune",
      "Chaos"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Outworlds (Entropy Cults)"
    ],
    "v6_id": "archetype_the_doomsayer",
    "archetype_number": 63,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Oratory",
      "Knowledge (Religion)",
      "Knowledge (Metaphysics)",
      "Knowledge (Survival)",
      "Knowledge (Culture)",
      "Insight"
    ],
    "signature_features_detail": [
      {
        "name": "Harbinger of Doom",
        "prerequisite": "Charisma 2, Intimidate 1",
        "benefit": "1 Major Action: project ominous dread in a 30 ft (10 m) radius (Intimidate vs. hostile Will Save); failed targets become Shaken (-2 checks) for 3 rounds.",
        "notes": "Combat"
      },
      {
        "name": "Embrace the Void",
        "prerequisite": "Wisdom 2, Awakened",
        "benefit": "+2 to Attune and Discipline: Entropy checks involving void, cold, or entropic resonance.",
        "notes": "Special"
      }
    ]
  },
  {
    "id": "archetype-envoy",
    "name": "The Envoy",
    "sphere": "Visionaries (The Idealists)",
    "summary": "An adept negotiator entrusted with representing their faction. They navigate diplomatic channels to ensure peace.",
    "flavor": "You hold the weight of nations. You navigate the complex web of galactic politics, turning potential wars into alliances with a handshake. You ensure your team has friends in high places.",
    "quote": "\"A treaty is just a pause between wars. Let's make it a long one.\"",
    "core_concept": "Face / Shield / Connection Hub",
    "recommended_occupations": [
      "Representative"
    ],
    "recommended_origins": [
      "Urban",
      "Enlightened",
      "Leisure"
    ],
    "recommended_factions": [
      "The Entari Combine",
      "The Alterian Enclave",
      "The Ascendancy"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Diplomacy",
      "Insight",
      "Knowledge (History)",
      "Knowledge (Culture)"
    ],
    "signature_features": [
      "Diplomatic Immunity",
      "Master Negotiator"
    ],
    "tactical_role": "Prevent combat before it starts, call in faction favors, secure safe houses",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "An adept negotiator entrusted with representing their faction. They navigate diplomatic channels to ensure peace.\n\n*You hold the weight of nations. You navigate the complex web of galactic politics, turning potential wars into alliances with a handshake. You ensure your team has friends in high places.*\n\n_\"A treaty is just a pause between wars. Let's make it a long one.\"_",
    "keywords": "envoy, visionary, idealist, leadership, charisma, face, shield",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Diplomatic Immunity",
      "Master Negotiator"
    ],
    "traits": [
      "Diplomatic Immunity",
      "Master Negotiator"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Envoy [Archetype 53 of 100]\n\nAn adept negotiator entrusted with representing their faction. They navigate diplomatic channels to ensure peace.\n\n*You hold the weight of nations. You navigate the complex web of galactic politics, turning potential wars into alliances with a handshake. You ensure your team has friends in high places.*\n\n> *\"A treaty is just a pause between wars. Let's make it a long one.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Face / Shield / Connection Hub\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Insight, Knowledge (History), Knowledge (Culture)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Ambassador), Knowledge (Nobility), Knowledge (Language), Oratory, Bluff, Leadership\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Diplomatic Immunity, Master Negotiator\n- **Recommended Occupations:** Representative\n- **Recommended Origins:** Urban, Enlightened, Leisure\n- **Recommended Factions:** The Entari Combine, The Alterian Enclave, The Ascendancy\n- **Tactical Role:** Prevent combat before it starts, call in faction favors, secure safe houses\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Diplomatic Immunity (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Special (Accredited Envoy/Representative)\n- **Classification:** General\n- **Benefit / Effect:** Legally exempt from planetary detention, search, or arrest by signatory civil authorities outside high-treason wartime revocations.\n\n### Master Negotiator (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Spend 1 KP (mundane social Karma) on a successful Diplomacy or Barter check to shift an NPC's attitude by 2 steps instead of 1.",
    "full_text": "# The Envoy [Archetype 53 of 100]\n\nAn adept negotiator entrusted with representing their faction. They navigate diplomatic channels to ensure peace.\n\n*You hold the weight of nations. You navigate the complex web of galactic politics, turning potential wars into alliances with a handshake. You ensure your team has friends in high places.*\n\n> *\"A treaty is just a pause between wars. Let's make it a long one.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Face / Shield / Connection Hub\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Insight, Knowledge (History), Knowledge (Culture)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Ambassador), Knowledge (Nobility), Knowledge (Language), Oratory, Bluff, Leadership\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Diplomatic Immunity, Master Negotiator\n- **Recommended Occupations:** Representative\n- **Recommended Origins:** Urban, Enlightened, Leisure\n- **Recommended Factions:** The Entari Combine, The Alterian Enclave, The Ascendancy\n- **Tactical Role:** Prevent combat before it starts, call in faction favors, secure safe houses\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Diplomatic Immunity (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Special (Accredited Envoy/Representative)\n- **Classification:** General\n- **Benefit / Effect:** Legally exempt from planetary detention, search, or arrest by signatory civil authorities outside high-treason wartime revocations.\n\n### Master Negotiator (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Spend 1 KP (mundane social Karma) on a successful Diplomacy or Barter check to shift an NPC's attitude by 2 steps instead of 1.",
    "recommended_species": [
      "Human (Base)",
      "Alterian",
      "Sigal",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Diplomacy",
      "Insight",
      "History",
      "Culture"
    ],
    "recommended_features": [
      "combat-combat-expertise",
      "general-tough",
      "combat-weapon-focus",
      "skill-silver-tongue"
    ],
    "faction_subdivisions": [
      "Entari Combine (Diplomats)",
      "Alterian Enclave (Ambassadors)"
    ],
    "v6_id": "archetype_the_envoy",
    "archetype_number": 53,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Ambassador)",
      "Knowledge (Nobility)",
      "Knowledge (Language)",
      "Oratory",
      "Bluff",
      "Leadership"
    ],
    "signature_features_detail": [
      {
        "name": "Diplomatic Immunity",
        "prerequisite": "Special (Accredited Envoy/Representative)",
        "benefit": "Legally exempt from planetary detention, search, or arrest by signatory civil authorities outside high-treason wartime revocations.",
        "notes": "General"
      },
      {
        "name": "Master Negotiator",
        "prerequisite": "Charisma 1",
        "benefit": "Spend 1 KP (mundane social Karma) on a successful Diplomacy or Barter check to shift an NPC's attitude by 2 steps instead of 1.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-icon",
    "name": "The Icon",
    "sphere": "Visionaries (The Idealists)",
    "summary": "The public figure who embodies a concept or cause, wielding their fame as a source of inspiration and pressure.",
    "flavor": "You are more than a person; you are a symbol. Your every action is scrutinized and celebrated, and your voice carries the weight of millions. You use your status to shape the cultural landscape.",
    "quote": "\"I don't just represent the cause. I am the cause.\"",
    "core_concept": "Social Influence / Leader / Face",
    "recommended_occupations": [
      "Entertainer",
      "Representative"
    ],
    "recommended_origins": [
      "Leisure",
      "Urban",
      "Industrial"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "Coalition of Independent Worlds",
      "The Entari Combine"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Oratory (or Singing / Acting)",
      "Diplomacy",
      "Bluff",
      "Leadership"
    ],
    "signature_features": [
      "Star Power",
      "Inspiring Personality"
    ],
    "tactical_role": "Rallying public support, demoralizing opposition through reputation, high-stakes negotiation",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The public figure who embodies a concept or cause, wielding their fame as a source of inspiration and pressure.\n\n*You are more than a person; you are a symbol. Your every action is scrutinized and celebrated, and your voice carries the weight of millions. You use your status to shape the cultural landscape.*\n\n_\"I don't just represent the cause. I am the cause.\"_",
    "keywords": "icon, visionary, idealist, leadership, charisma, social influence, leader",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Star Power",
      "Inspiring Personality"
    ],
    "traits": [
      "Star Power",
      "Inspiring Personality"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Icon [Archetype 73 of 100]\n\nThe public figure who embodies a concept or cause, wielding their fame as a source of inspiration and pressure.\n\n*You are more than a person; you are a symbol. Your every action is scrutinized and celebrated, and your voice carries the weight of millions. You use your status to shape the cultural landscape.*\n\n> *\"I don't just represent the cause. I am the cause.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Social Influence / Leader / Face\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Oratory (or Singing / Acting), Diplomacy, Bluff, Leadership\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Celebrity), Style, Knowledge (Culture), Disguise, Insight, Intimidate\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Star Power, Inspiring Personality\n- **Recommended Occupations:** Entertainer, Representative\n- **Recommended Origins:** Leisure, Urban, Industrial\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), Coalition of Independent Worlds, The Entari Combine\n- **Tactical Role:** Rallying public support, demoralizing opposition through reputation, high-stakes negotiation\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Star Power (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Invoke public fame (Vocation [Celebrity] or Diplomacy) to bypass routine civilian security checkpoints and gain VIP venue access.\n\n### Inspiring Personality (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Ability / Ranked\n- **Benefit / Effect:** +2 bonus on Diplomacy etiquette and formal social-protocol checks.",
    "full_text": "# The Icon [Archetype 73 of 100]\n\nThe public figure who embodies a concept or cause, wielding their fame as a source of inspiration and pressure.\n\n*You are more than a person; you are a symbol. Your every action is scrutinized and celebrated, and your voice carries the weight of millions. You use your status to shape the cultural landscape.*\n\n> *\"I don't just represent the cause. I am the cause.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Social Influence / Leader / Face\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Oratory (or Singing / Acting), Diplomacy, Bluff, Leadership\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Celebrity), Style, Knowledge (Culture), Disguise, Insight, Intimidate\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Star Power, Inspiring Personality\n- **Recommended Occupations:** Entertainer, Representative\n- **Recommended Origins:** Leisure, Urban, Industrial\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), Coalition of Independent Worlds, The Entari Combine\n- **Tactical Role:** Rallying public support, demoralizing opposition through reputation, high-stakes negotiation\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Star Power (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Invoke public fame (Vocation [Celebrity] or Diplomacy) to bypass routine civilian security checkpoints and gain VIP venue access.\n\n### Inspiring Personality (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Ability / Ranked\n- **Benefit / Effect:** +2 bonus on Diplomacy etiquette and formal social-protocol checks.",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Oratory",
      "Singing",
      "Acting",
      "Diplomacy",
      "Bluff",
      "Leadership"
    ],
    "recommended_features": [
      "ability-inspiring-personality",
      "skill-silver-tongue",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Brand Identity)",
      "Coalition (Rebel Face)"
    ],
    "v6_id": "archetype_the_icon",
    "archetype_number": 73,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Celebrity)",
      "Style",
      "Knowledge (Culture)",
      "Disguise",
      "Insight",
      "Intimidate"
    ],
    "signature_features_detail": [
      {
        "name": "Star Power",
        "prerequisite": "Charisma 2",
        "benefit": "Invoke public fame (Vocation [Celebrity] or Diplomacy) to bypass routine civilian security checkpoints and gain VIP venue access.",
        "notes": "General"
      },
      {
        "name": "Inspiring Personality",
        "prerequisite": "Charisma 1",
        "benefit": "+2 bonus on Diplomacy etiquette and formal social-protocol checks.",
        "notes": "Ability / Ranked"
      }
    ]
  },
  {
    "id": "archetype-kingpin",
    "name": "The Kingpin",
    "sphere": "Visionaries (The Idealists)",
    "summary": "Leader of a criminal organization, overseeing illegal activities and managing a network of underlings.",
    "flavor": "You built an empire from the gutter. You command loyalty through fear and respect, leveraging a network of criminals to get things done. You don't ask for permission; you take what is yours.",
    "quote": "\"It's just business. But for you, it's personal.\"",
    "core_concept": "Leader / Minion Master / Intimidator",
    "recommended_occupations": [
      "Criminal",
      "Representative"
    ],
    "recommended_origins": [
      "Urban",
      "Industrial",
      "Colony"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "Coalition of Independent Worlds",
      "The Outworlds"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Strength",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Intimidate",
      "Leadership",
      "Diplomacy",
      "Streetwise"
    ],
    "signature_features": [
      "Commanding Presence",
      "Network of Power"
    ],
    "tactical_role": "Controlling NPC minions, sourcing illegal gear, intimidation",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Leader of a criminal organization, overseeing illegal activities and managing a network of underlings.\n\n*You built an empire from the gutter. You command loyalty through fear and respect, leveraging a network of criminals to get things done. You don't ask for permission; you take what is yours.*\n\n_\"It's just business. But for you, it's personal.\"_",
    "keywords": "kingpin, visionary, idealist, leadership, charisma, leader, minion master",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Commanding Presence",
      "Network of Power"
    ],
    "traits": [
      "Commanding Presence",
      "Network of Power"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Kingpin [Archetype 55 of 100]\n\nLeader of a criminal organization, overseeing illegal activities and managing a network of underlings.\n\n*You built an empire from the gutter. You command loyalty through fear and respect, leveraging a network of criminals to get things done. You don't ask for permission; you take what is yours.*\n\n> *\"It's just business. But for you, it's personal.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Leader / Minion Master / Intimidator\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Intimidate, Leadership, Diplomacy, Streetwise\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Bluff, Insight, Knowledge (Business), Vocation (Broker), Knowledge (Investigation), Barter\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Commanding Presence, Network of Power\n- **Recommended Occupations:** Criminal, Representative\n- **Recommended Origins:** Urban, Industrial, Colony\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), Coalition of Independent Worlds, The Outworlds\n- **Tactical Role:** Controlling NPC minions, sourcing illegal gear, intimidation\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Commanding Presence (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Allies within 30 ft (10 m) who can see or hear you gain +1 to Will Saves.\n\n### Network of Power (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Maintain guaranteed access to a discreet safehouse, secure comms terminal, and local fixer in any major urban starport.",
    "full_text": "# The Kingpin [Archetype 55 of 100]\n\nLeader of a criminal organization, overseeing illegal activities and managing a network of underlings.\n\n*You built an empire from the gutter. You command loyalty through fear and respect, leveraging a network of criminals to get things done. You don't ask for permission; you take what is yours.*\n\n> *\"It's just business. But for you, it's personal.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Leader / Minion Master / Intimidator\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Strength (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Intimidate, Leadership, Diplomacy, Streetwise\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Bluff, Insight, Knowledge (Business), Vocation (Broker), Knowledge (Investigation), Barter\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Commanding Presence, Network of Power\n- **Recommended Occupations:** Criminal, Representative\n- **Recommended Origins:** Urban, Industrial, Colony\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), Coalition of Independent Worlds, The Outworlds\n- **Tactical Role:** Controlling NPC minions, sourcing illegal gear, intimidation\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Commanding Presence (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Allies within 30 ft (10 m) who can see or hear you gain +1 to Will Saves.\n\n### Network of Power (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Maintain guaranteed access to a discreet safehouse, secure comms terminal, and local fixer in any major urban starport.",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Intimidate",
      "Leadership",
      "Diplomacy",
      "Streetwise"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Shadow Boards)",
      "Coalition (Crime Lords)"
    ],
    "v6_id": "archetype_the_kingpin",
    "archetype_number": 55,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Bluff",
      "Insight",
      "Knowledge (Business)",
      "Vocation (Broker)",
      "Knowledge (Investigation)",
      "Barter"
    ],
    "signature_features_detail": [
      {
        "name": "Commanding Presence",
        "prerequisite": "Charisma 2",
        "benefit": "Allies within 30 ft (10 m) who can see or hear you gain +1 to Will Saves.",
        "notes": "General"
      },
      {
        "name": "Network of Power",
        "prerequisite": "Charisma 2",
        "benefit": "Maintain guaranteed access to a discreet safehouse, secure comms terminal, and local fixer in any major urban starport.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-mentor",
    "name": "The Mentor",
    "sphere": "Visionaries (The Idealists)",
    "summary": "The experienced instructor who guides the growth of others, identifying potential and refining raw talent.",
    "flavor": "You see the future in your pupils. You understand that the survival of your legacy depends on the success of the next generation. You don't just provide answers; you teach how to find them.",
    "quote": "\"You have the spark. Let me show you how to start the fire.\"",
    "core_concept": "Buffer / Support / Teacher",
    "recommended_occupations": [
      "Scholar",
      "Representative"
    ],
    "recommended_origins": [
      "Research",
      "Urban",
      "Enlightened"
    ],
    "recommended_factions": [
      "The Ascendancy",
      "Impyrium Dominion",
      "The Entari Combine"
    ],
    "primary_attribute": "Wisdom",
    "secondary_attribute": "Intellect",
    "key_attributes": "Wisdom (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Diplomacy",
      "Academics",
      "Insight",
      "Leadership"
    ],
    "signature_features": [
      "Shared Wisdom",
      "Mentorship"
    ],
    "tactical_role": "Granting bonuses to allies' learning and skill checks, tactical instruction",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The experienced instructor who guides the growth of others, identifying potential and refining raw talent.\n\n*You see the future in your pupils. You understand that the survival of your legacy depends on the success of the next generation. You don't just provide answers; you teach how to find them.*\n\n_\"You have the spark. Let me show you how to start the fire.\"_",
    "keywords": "mentor, visionary, idealist, leadership, charisma, buffer, support",
    "negative_keywords": "mindless-brute, reckless, illiterate, anti-social, mute",
    "signature_traits": [
      "Shared Wisdom",
      "Mentorship"
    ],
    "traits": [
      "Shared Wisdom",
      "Mentorship"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Mentor [Archetype 71 of 100]\n\nThe experienced instructor who guides the growth of others, identifying potential and refining raw talent.\n\n*You see the future in your pupils. You understand that the survival of your legacy depends on the success of the next generation. You don't just provide answers; you teach how to find them.*\n\n> *\"You have the spark. Let me show you how to start the fire.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Buffer / Support / Teacher\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Academics, Insight, Leadership\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (History), Knowledge (Culture), Knowledge (Medicine), Vocation (Researcher), Oratory, Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Shared Wisdom, Mentorship\n- **Recommended Occupations:** Scholar, Representative\n- **Recommended Origins:** Research, Urban, Enlightened\n- **Recommended Factions:** The Ascendancy, Impyrium Dominion, The Entari Combine\n- **Tactical Role:** Granting bonuses to allies' learning and skill checks, tactical instruction\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Shared Wisdom (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** General\n- **Benefit / Effect:** Use Aid Another (1 Reaction or 1 Minor Action, CR 10 Insight or Diplomacy) to grant +2 to an adjacent or comms-linked ally's Saving Throw.\n\n### Mentorship (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2\n- **Classification:** General\n- **Benefit / Effect:** Spend 1 hour instructing 1 ally during Full Rest to grant them +2 competence bonus (up to your own Rank) on 1 skill you hold at Rank 6+ for 24 hours.",
    "full_text": "# The Mentor [Archetype 71 of 100]\n\nThe experienced instructor who guides the growth of others, identifying potential and refining raw talent.\n\n*You see the future in your pupils. You understand that the survival of your legacy depends on the success of the next generation. You don't just provide answers; you teach how to find them.*\n\n> *\"You have the spark. Let me show you how to start the fire.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Buffer / Support / Teacher\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Academics, Insight, Leadership\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (History), Knowledge (Culture), Knowledge (Medicine), Vocation (Researcher), Oratory, Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Shared Wisdom, Mentorship\n- **Recommended Occupations:** Scholar, Representative\n- **Recommended Origins:** Research, Urban, Enlightened\n- **Recommended Factions:** The Ascendancy, Impyrium Dominion, The Entari Combine\n- **Tactical Role:** Granting bonuses to allies' learning and skill checks, tactical instruction\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Shared Wisdom (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1\n- **Classification:** General\n- **Benefit / Effect:** Use Aid Another (1 Reaction or 1 Minor Action, CR 10 Insight or Diplomacy) to grant +2 to an adjacent or comms-linked ally's Saving Throw.\n\n### Mentorship (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2\n- **Classification:** General\n- **Benefit / Effect:** Spend 1 hour instructing 1 ally during Full Rest to grant them +2 competence bonus (up to your own Rank) on 1 skill you hold at Rank 6+ for 24 hours.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Diplomacy",
      "Academics",
      "Insight",
      "Leadership"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Ascendancy (Academics)",
      "Impyrium (Masters)"
    ],
    "v6_id": "archetype_the_mentor",
    "archetype_number": 71,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (History)",
      "Knowledge (Culture)",
      "Knowledge (Medicine)",
      "Vocation (Researcher)",
      "Oratory",
      "Alertness"
    ],
    "signature_features_detail": [
      {
        "name": "Shared Wisdom",
        "prerequisite": "Wisdom 1",
        "benefit": "Use Aid Another (1 Reaction or 1 Minor Action, CR 10 Insight or Diplomacy) to grant +2 to an adjacent or comms-linked ally's Saving Throw.",
        "notes": "General"
      },
      {
        "name": "Mentorship",
        "prerequisite": "Wisdom 2",
        "benefit": "Spend 1 hour instructing 1 ally during Full Rest to grant them +2 competence bonus (up to your own Rank) on 1 skill you hold at Rank 6+ for 24 hours.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-missionary",
    "name": "The Missionary",
    "sphere": "Visionaries (The Idealists)",
    "summary": "A zealous preacher who travels the galaxy to spread their faith.",
    "flavor": "You carry the light into the darkness. You travel to the farthest reaches of the galaxy to share your truth, bringing hope and conviction to the lost and the forgotten.",
    "quote": "\"There is no place too dark for the light to reach.\"",
    "core_concept": "Face / Healer / Support",
    "recommended_occupations": [
      "Adept",
      "Representative"
    ],
    "recommended_origins": [
      "Enlightened",
      "Colony",
      "Spacer"
    ],
    "recommended_factions": [
      "Impyrium Dominion",
      "The Entari Combine",
      "The Ascendancy"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Stamina",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Diplomacy",
      "Insight",
      "Knowledge (Survival)",
      "Knowledge (Religion)"
    ],
    "signature_features": [
      "Divine Inspiration",
      "Spiritual Guide"
    ],
    "tactical_role": "Converting NPCs, providing healing/support, navigating cultural/religious encounters",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A zealous preacher who travels the galaxy to spread their faith.\n\n*You carry the light into the darkness. You travel to the farthest reaches of the galaxy to share your truth, bringing hope and conviction to the lost and the forgotten.*\n\n_\"There is no place too dark for the light to reach.\"_",
    "keywords": "missionary, visionary, idealist, leadership, charisma, face, healer",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Divine Inspiration",
      "Spiritual Guide"
    ],
    "traits": [
      "Divine Inspiration",
      "Spiritual Guide"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Missionary [Archetype 64 of 100]\n\nA zealous preacher who travels the galaxy to spread their faith.\n\n*You carry the light into the darkness. You travel to the farthest reaches of the galaxy to share your truth, bringing hope and conviction to the lost and the forgotten.*\n\n> *\"There is no place too dark for the light to reach.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Face / Healer / Support\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Insight, Knowledge (Survival), Knowledge (Religion)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Culture), Knowledge (Medicine), Knowledge (Language), Oratory, Piloting, Attune\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Divine Inspiration, Spiritual Guide\n- **Recommended Occupations:** Adept, Representative\n- **Recommended Origins:** Enlightened, Colony, Spacer\n- **Recommended Factions:** Impyrium Dominion, The Entari Combine, The Ascendancy\n- **Tactical Role:** Converting NPCs, providing healing/support, navigating cultural/religious encounters\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Divine Inspiration (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2 or Wisdom 2\n- **Classification:** Special\n- **Benefit / Effect:** 1 Minor Action: spend 1 KP (mundane faith rally) or 1 Essence (if Awakened, 0 KP per LAW-20) to grant 1 ally within 30 ft (10 m) Advantage on their next check.\n\n### Spiritual Guide (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1 or Wisdom 1\n- **Classification:** General\n- **Benefit / Effect:** +2 to Diplomacy and Knowledge (Religion) checks when counseling; allies completing a Light Rest with you gain +2 to Will Saves until their next rest. (Recommended for #64.)",
    "full_text": "# The Missionary [Archetype 64 of 100]\n\nA zealous preacher who travels the galaxy to spread their faith.\n\n*You carry the light into the darkness. You travel to the farthest reaches of the galaxy to share your truth, bringing hope and conviction to the lost and the forgotten.*\n\n> *\"There is no place too dark for the light to reach.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Face / Healer / Support\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Insight, Knowledge (Survival), Knowledge (Religion)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Culture), Knowledge (Medicine), Knowledge (Language), Oratory, Piloting, Attune\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Divine Inspiration, Spiritual Guide\n- **Recommended Occupations:** Adept, Representative\n- **Recommended Origins:** Enlightened, Colony, Spacer\n- **Recommended Factions:** Impyrium Dominion, The Entari Combine, The Ascendancy\n- **Tactical Role:** Converting NPCs, providing healing/support, navigating cultural/religious encounters\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Divine Inspiration (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2 or Wisdom 2\n- **Classification:** Special\n- **Benefit / Effect:** 1 Minor Action: spend 1 KP (mundane faith rally) or 1 Essence (if Awakened, 0 KP per LAW-20) to grant 1 ally within 30 ft (10 m) Advantage on their next check.\n\n### Spiritual Guide (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1 or Wisdom 1\n- **Classification:** General\n- **Benefit / Effect:** +2 to Diplomacy and Knowledge (Religion) checks when counseling; allies completing a Light Rest with you gain +2 to Will Saves until their next rest. (Recommended for #64.)",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Diplomacy",
      "Insight",
      "Survival",
      "Religion"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Impyrium (State Religion)",
      "Entari Combine (Ethical)"
    ],
    "v6_id": "archetype_the_missionary",
    "archetype_number": 64,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Culture)",
      "Knowledge (Medicine)",
      "Knowledge (Language)",
      "Oratory",
      "Piloting",
      "Attune"
    ],
    "signature_features_detail": [
      {
        "name": "Divine Inspiration",
        "prerequisite": "Charisma 2 or Wisdom 2",
        "benefit": "1 Minor Action: spend 1 KP (mundane faith rally) or 1 Essence (if Awakened, 0 KP per LAW-20) to grant 1 ally within 30 ft (10 m) Advantage on their next check.",
        "notes": "Special"
      },
      {
        "name": "Spiritual Guide",
        "prerequisite": "Charisma 1 or Wisdom 1",
        "benefit": "+2 to Diplomacy and Knowledge (Religion) checks when counseling; allies completing a Light Rest with you gain +2 to Will Saves until their next rest. (Recommended for #64.)",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-mystic",
    "name": "The Mystic",
    "sphere": "Visionaries (The Idealists)",
    "summary": "A wise and insightful individual who perceives glimpses of the future and offers guidance.",
    "flavor": "You see what will be. Time is a river, and you stand on the bank, watching the currents. You guide others away from disaster and towards their destiny with cryptic wisdom.",
    "quote": "\"The future is written, but the ink is not yet dry.\"",
    "core_concept": "Diviner / Support / Advisor",
    "recommended_occupations": [
      "Adept",
      "Scholar"
    ],
    "recommended_origins": [
      "Enlightened",
      "Research",
      "Leisure"
    ],
    "recommended_factions": [
      "Auluran Clans",
      "The Alterian Enclave",
      "The Ascendancy"
    ],
    "primary_attribute": "Wisdom",
    "secondary_attribute": "Intellect",
    "key_attributes": "Wisdom (+3 Primary — 15 CP), Intellect or Charisma (+2 Secondary — 10 CP; Intellect for +5 Perception Base on Insight & Attune, or Charisma for counsel)",
    "essential_skills": [
      "Insight",
      "Diplomacy",
      "Attune",
      "Discipline: Mental (Sense)"
    ],
    "signature_features": [
      "Prophetic Visions",
      "Spiritual Advisor"
    ],
    "tactical_role": "Gaining initiative bonuses, avoiding traps, gathering info via divination",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A wise and insightful individual who perceives glimpses of the future and offers guidance.\n\n*You see what will be. Time is a river, and you stand on the bank, watching the currents. You guide others away from disaster and towards their destiny with cryptic wisdom.*\n\n_\"The future is written, but the ink is not yet dry.\"_",
    "keywords": "mystic, visionary, idealist, leadership, charisma, diviner, support",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Prophetic Visions",
      "Spiritual Advisor"
    ],
    "traits": [
      "Prophetic Visions",
      "Spiritual Advisor"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Mystic [Archetype 65 of 100]\n\nA wise and insightful individual who perceives glimpses of the future and offers guidance.\n\n*You see what will be. Time is a river, and you stand on the bank, watching the currents. You guide others away from disaster and towards their destiny with cryptic wisdom.*\n\n> *\"The future is written, but the ink is not yet dry.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Diviner / Support / Advisor\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Intellect or Charisma (+2 Secondary — 10 CP; Intellect for +5 Perception Base on Insight & Attune, or Charisma for counsel)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Insight, Diplomacy, Attune, Discipline: Mental (Sense)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Alertness, Knowledge (Metaphysics), Knowledge (Religion), Knowledge (Medicine), Knowledge (Survival), Oratory\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Prophetic Visions, Spiritual Advisor\n- **Recommended Occupations:** Adept, Scholar\n- **Recommended Origins:** Enlightened, Research, Leisure\n- **Recommended Factions:** Auluran Clans, The Alterian Enclave, The Ascendancy\n- **Tactical Role:** Gaining initiative bonuses, avoiding traps, gathering info via divination\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Prophetic Visions (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2, Attune 1\n- **Classification:** Special\n- **Benefit / Effect:** Spend 2 Essence (0 KP per LAW-20) during a 10-minute meditative trance (1/Rest) to receive a precognitive insight or ask the Architect 1 clear question regarding an upcoming event.\n\n### Spiritual Advisor (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2\n- **Classification:** General\n- **Benefit / Effect:** Lead 1 hour of guided meditation during a Light Rest to clear 1 stage of mundane Fatigue from your Party.",
    "full_text": "# The Mystic [Archetype 65 of 100]\n\nA wise and insightful individual who perceives glimpses of the future and offers guidance.\n\n*You see what will be. Time is a river, and you stand on the bank, watching the currents. You guide others away from disaster and towards their destiny with cryptic wisdom.*\n\n> *\"The future is written, but the ink is not yet dry.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Diviner / Support / Advisor\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Intellect or Charisma (+2 Secondary — 10 CP; Intellect for +5 Perception Base on Insight & Attune, or Charisma for counsel)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Insight, Diplomacy, Attune, Discipline: Mental (Sense)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Alertness, Knowledge (Metaphysics), Knowledge (Religion), Knowledge (Medicine), Knowledge (Survival), Oratory\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Prophetic Visions, Spiritual Advisor\n- **Recommended Occupations:** Adept, Scholar\n- **Recommended Origins:** Enlightened, Research, Leisure\n- **Recommended Factions:** Auluran Clans, The Alterian Enclave, The Ascendancy\n- **Tactical Role:** Gaining initiative bonuses, avoiding traps, gathering info via divination\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Prophetic Visions (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2, Attune 1\n- **Classification:** Special\n- **Benefit / Effect:** Spend 2 Essence (0 KP per LAW-20) during a 10-minute meditative trance (1/Rest) to receive a precognitive insight or ask the Architect 1 clear question regarding an upcoming event.\n\n### Spiritual Advisor (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2\n- **Classification:** General\n- **Benefit / Effect:** Lead 1 hour of guided meditation during a Light Rest to clear 1 stage of mundane Fatigue from your Party.",
    "recommended_species": [
      "Human (Base)",
      "Alterian",
      "Sigal",
      "Dar (Auluran Hunter)",
      "Vajar (Wilder)"
    ],
    "recommended_skills": [
      "Insight",
      "Diplomacy",
      "Attune",
      "Sense"
    ],
    "recommended_features": [
      "discipline-awakened",
      "discipline-centering",
      "ability-iron-will"
    ],
    "v6_id": "archetype_the_mystic",
    "archetype_number": 65,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Alertness",
      "Knowledge (Metaphysics)",
      "Knowledge (Religion)",
      "Knowledge (Medicine)",
      "Knowledge (Survival)",
      "Oratory"
    ],
    "signature_features_detail": [
      {
        "name": "Prophetic Visions",
        "prerequisite": "Wisdom 2, Attune 1",
        "benefit": "Spend 2 Essence (0 KP per LAW-20) during a 10-minute meditative trance (1/Rest) to receive a precognitive insight or ask the Architect 1 clear question regarding an upcoming event.",
        "notes": "Special"
      },
      {
        "name": "Spiritual Advisor",
        "prerequisite": "Wisdom 2",
        "benefit": "Lead 1 hour of guided meditation during a Light Rest to clear 1 stage of mundane Fatigue from your Party.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-officer",
    "name": "The Officer",
    "sphere": "Visionaries (The Idealists)",
    "summary": "A strategic leader who commands troops and coordinates military operations.",
    "flavor": "You lead from the front. You are the mind of the army, directing the flow of battle with precision. Your orders save lives and win wars.",
    "quote": "\"Form up! Hold the line!\"",
    "core_concept": "Leader / Tactician / Buffer",
    "recommended_occupations": [
      "Soldier",
      "Representative"
    ],
    "recommended_origins": [
      "Militaristic",
      "Urban",
      "Colony"
    ],
    "recommended_factions": [
      "Impyrium Dominion",
      "Dracon Dynasty",
      "Coalition of Independent Worlds"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Intellect",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Leadership",
      "Knowledge (Tactics)",
      "Diplomacy",
      "Ballistic or Energy"
    ],
    "signature_features": [
      "Tactical Expertise",
      "Inspiring Leader"
    ],
    "tactical_role": "Granting bonuses to allies, organizing attacks, managing NPC troops",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A strategic leader who commands troops and coordinates military operations.\n\n*You lead from the front. You are the mind of the army, directing the flow of battle with precision. Your orders save lives and win wars.*\n\n_\"Form up! Hold the line!\"_",
    "keywords": "officer, visionary, idealist, leadership, charisma, leader, tactician",
    "negative_keywords": "mindless-brute, reckless, illiterate, anti-social, mute",
    "signature_traits": [
      "Tactical Expertise",
      "Inspiring Leader"
    ],
    "traits": [
      "Tactical Expertise",
      "Inspiring Leader"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Officer [Archetype 66 of 100]\n\nA strategic leader who commands troops and coordinates military operations.\n\n*You lead from the front. You are the mind of the army, directing the flow of battle with precision. Your orders save lives and win wars.*\n\n> *\"Form up! Hold the line!\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Leader / Tactician / Buffer\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Leadership, Knowledge (Tactics), Diplomacy, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Soldier), Intimidate, Insight, Knowledge (Logistics), Alertness, Oratory\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Tactical Expertise, Inspiring Leader\n- **Recommended Occupations:** Soldier, Representative\n- **Recommended Origins:** Militaristic, Urban, Colony\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty, Coalition of Independent Worlds\n- **Tactical Role:** Granting bonuses to allies, organizing attacks, managing NPC troops\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Tactical Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2, Knowledge (Tactics) 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Minor Action: direct up to 2 willing allies within 30 ft (10 m) to immediately shift 5 ft (2 m) without provoking Opportunity Attacks.\n\n### Inspiring Leader (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1, Leadership 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Minor Action (1/Combat): issue tactical encouragement granting allies within 30 ft (10 m) +1 Strike and +1 Will Saves for 3 rounds.",
    "full_text": "# The Officer [Archetype 66 of 100]\n\nA strategic leader who commands troops and coordinates military operations.\n\n*You lead from the front. You are the mind of the army, directing the flow of battle with precision. Your orders save lives and win wars.*\n\n> *\"Form up! Hold the line!\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Leader / Tactician / Buffer\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Intellect (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Leadership, Knowledge (Tactics), Diplomacy, Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Soldier), Intimidate, Insight, Knowledge (Logistics), Alertness, Oratory\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Tactical Expertise, Inspiring Leader\n- **Recommended Occupations:** Soldier, Representative\n- **Recommended Origins:** Militaristic, Urban, Colony\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty, Coalition of Independent Worlds\n- **Tactical Role:** Granting bonuses to allies, organizing attacks, managing NPC troops\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Tactical Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2, Knowledge (Tactics) 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Minor Action: direct up to 2 willing allies within 30 ft (10 m) to immediately shift 5 ft (2 m) without provoking Opportunity Attacks.\n\n### Inspiring Leader (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1, Leadership 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Minor Action (1/Combat): issue tactical encouragement granting allies within 30 ft (10 m) +1 Strike and +1 Will Saves for 3 rounds.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Draconian (Scaled Aeld)",
      "Draconic Human"
    ],
    "recommended_skills": [
      "Leadership",
      "Tactics",
      "Diplomacy",
      "Ballistic",
      "Energy"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Impyrium (Legions)",
      "Coalition (Militia)"
    ],
    "v6_id": "archetype_the_officer",
    "archetype_number": 66,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Soldier)",
      "Intimidate",
      "Insight",
      "Knowledge (Logistics)",
      "Alertness",
      "Oratory"
    ],
    "signature_features_detail": [
      {
        "name": "Tactical Expertise",
        "prerequisite": "Intellect 2, Knowledge (Tactics) 1",
        "benefit": "1 Minor Action: direct up to 2 willing allies within 30 ft (10 m) to immediately shift 5 ft (2 m) without provoking Opportunity Attacks.",
        "notes": "Combat"
      },
      {
        "name": "Inspiring Leader",
        "prerequisite": "Charisma 1, Leadership 1",
        "benefit": "1 Minor Action (1/Combat): issue tactical encouragement granting allies within 30 ft (10 m) +1 Strike and +1 Will Saves for 3 rounds.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-oracle",
    "name": "The Oracle",
    "sphere": "Visionaries (The Idealists)",
    "summary": "Possesses innate mental powers or spiritual connection. Seers, telepaths, and prophets.",
    "flavor": "You see the strings of the universe. While others rely on their eyes, you sense the thoughts, the futures, and the connections that bind all things. You are the guide to the unseen.",
    "quote": "\"Your thoughts are so— loud.\"",
    "core_concept": "Caster / Sensor / Controller",
    "recommended_occupations": [
      "Adept"
    ],
    "recommended_origins": [
      "Enlightened",
      "Research",
      "Leisure"
    ],
    "recommended_factions": [
      "Auluran Clans",
      "The Alterian Enclave",
      "Impyrium Dominion"
    ],
    "primary_attribute": "Wisdom",
    "secondary_attribute": "Stamina",
    "key_attributes": "Wisdom (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Insight",
      "Diplomacy",
      "Attune",
      "Discipline: Mental (Sense)"
    ],
    "signature_features": [
      "Prophetic Visions",
      "Spiritual Advisor"
    ],
    "tactical_role": "Scouting (Clairvoyance), Crowd Control (Telepathy), Buffing",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Possesses innate mental powers or spiritual connection. Seers, telepaths, and prophets.\n\n*You see the strings of the universe. While others rely on their eyes, you sense the thoughts, the futures, and the connections that bind all things. You are the guide to the unseen.*\n\n_\"Your thoughts are so— loud.\"_",
    "keywords": "oracle, visionary, idealist, leadership, charisma, caster, sensor",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Prophetic Visions",
      "Spiritual Advisor"
    ],
    "traits": [
      "Prophetic Visions",
      "Spiritual Advisor"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Oracle [Archetype 59 of 100]\n\nPossesses innate mental powers or spiritual connection. Seers, telepaths, and prophets.\n\n*You see the strings of the universe. While others rely on their eyes, you sense the thoughts, the futures, and the connections that bind all things. You are the guide to the unseen.*\n\n> *\"Your thoughts are so— loud.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Caster / Sensor / Controller\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Insight, Diplomacy, Attune, Discipline: Mental (Sense)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Discipline: Mental (Projection), Alertness, Knowledge (Religion), Knowledge (Metaphysics), Knowledge (Culture), Knowledge (Medicine)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Prophetic Visions, Spiritual Advisor\n- **Recommended Occupations:** Adept\n- **Recommended Origins:** Enlightened, Research, Leisure\n- **Recommended Factions:** Auluran Clans, The Alterian Enclave, Impyrium Dominion\n- **Tactical Role:** Scouting (Clairvoyance), Crowd Control (Telepathy), Buffing\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Prophetic Visions (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2, Attune 1\n- **Classification:** Special\n- **Benefit / Effect:** Spend 2 Essence (0 KP per LAW-20) during a 10-minute meditative trance (1/Rest) to receive a precognitive insight or ask the Architect 1 clear question regarding an upcoming event.\n\n### Spiritual Advisor (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2\n- **Classification:** General\n- **Benefit / Effect:** Lead 1 hour of guided meditation during a Light Rest to clear 1 stage of mundane Fatigue from your Party.",
    "full_text": "# The Oracle [Archetype 59 of 100]\n\nPossesses innate mental powers or spiritual connection. Seers, telepaths, and prophets.\n\n*You see the strings of the universe. While others rely on their eyes, you sense the thoughts, the futures, and the connections that bind all things. You are the guide to the unseen.*\n\n> *\"Your thoughts are so— loud.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Caster / Sensor / Controller\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Insight, Diplomacy, Attune, Discipline: Mental (Sense)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Discipline: Mental (Projection), Alertness, Knowledge (Religion), Knowledge (Metaphysics), Knowledge (Culture), Knowledge (Medicine)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Prophetic Visions, Spiritual Advisor\n- **Recommended Occupations:** Adept\n- **Recommended Origins:** Enlightened, Research, Leisure\n- **Recommended Factions:** Auluran Clans, The Alterian Enclave, Impyrium Dominion\n- **Tactical Role:** Scouting (Clairvoyance), Crowd Control (Telepathy), Buffing\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Prophetic Visions (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2, Attune 1\n- **Classification:** Special\n- **Benefit / Effect:** Spend 2 Essence (0 KP per LAW-20) during a 10-minute meditative trance (1/Rest) to receive a precognitive insight or ask the Architect 1 clear question regarding an upcoming event.\n\n### Spiritual Advisor (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2\n- **Classification:** General\n- **Benefit / Effect:** Lead 1 hour of guided meditation during a Light Rest to clear 1 stage of mundane Fatigue from your Party.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Alterian",
      "Sigal"
    ],
    "recommended_skills": [
      "Insight",
      "Diplomacy",
      "Attune",
      "Sense"
    ],
    "recommended_features": [
      "discipline-awakened",
      "discipline-centering",
      "ability-iron-will",
      "general-quick",
      "special-acute-sense"
    ],
    "faction_subdivisions": [
      "Auluran (Mystics)",
      "Alterian Enclave (Seers)",
      "Impyrium (Sanctioned Psykers)"
    ],
    "v6_id": "archetype_the_oracle",
    "archetype_number": 59,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Discipline: Mental (Projection)",
      "Alertness",
      "Knowledge (Religion)",
      "Knowledge (Metaphysics)",
      "Knowledge (Culture)",
      "Knowledge (Medicine)"
    ],
    "signature_features_detail": [
      {
        "name": "Prophetic Visions",
        "prerequisite": "Wisdom 2, Attune 1",
        "benefit": "Spend 2 Essence (0 KP per LAW-20) during a 10-minute meditative trance (1/Rest) to receive a precognitive insight or ask the Architect 1 clear question regarding an upcoming event.",
        "notes": "Special"
      },
      {
        "name": "Spiritual Advisor",
        "prerequisite": "Wisdom 2",
        "benefit": "Lead 1 hour of guided meditation during a Light Rest to clear 1 stage of mundane Fatigue from your Party.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-peacekeeper",
    "name": "The Peacekeeper",
    "sphere": "Visionaries (The Idealists)",
    "summary": "A protector of the innocent and champion of peace, using force and words.",
    "flavor": "You fight for peace. You are the shield of the defenseless, using violence only as a last resort. You walk the line between warrior and diplomat, resolving conflicts before they begin.",
    "quote": "\"Stand down. There is no need for bloodshed today.\"",
    "core_concept": "Tank / Diplomat / Controller",
    "recommended_occupations": [
      "Soldier",
      "Representative"
    ],
    "recommended_origins": [
      "Urban",
      "Colony",
      "Enlightened"
    ],
    "recommended_factions": [
      "The Entari Combine",
      "The Ascendancy",
      "Coalition of Independent Worlds"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Stamina",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Athletics",
      "Diplomacy",
      "Insight",
      "Unarmed or Melee"
    ],
    "signature_features": [
      "Pacifying Presence",
      "Defensive Stance"
    ],
    "tactical_role": "De-escalating combat, protecting allies, subduing enemies non-lethally",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A protector of the innocent and champion of peace, using force and words.\n\n*You fight for peace. You are the shield of the defenseless, using violence only as a last resort. You walk the line between warrior and diplomat, resolving conflicts before they begin.*\n\n_\"Stand down. There is no need for bloodshed today.\"_",
    "keywords": "peacekeeper, visionary, idealist, leadership, charisma, tank, diplomat",
    "negative_keywords": "fragile, unarmored, timid, evasive-sniper, anti-social",
    "signature_traits": [
      "Pacifying Presence",
      "Defensive Stance"
    ],
    "traits": [
      "Pacifying Presence",
      "Defensive Stance"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Peacekeeper [Archetype 67 of 100]\n\nA protector of the innocent and champion of peace, using force and words.\n\n*You fight for peace. You are the shield of the defenseless, using violence only as a last resort. You walk the line between warrior and diplomat, resolving conflicts before they begin.*\n\n> *\"Stand down. There is no need for bloodshed today.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Tank / Diplomat / Controller\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Athletics, Diplomacy, Insight, Unarmed or Melee\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Defense, Intimidate, Knowledge (Medicine), Streetwise, Vocation (Constable), Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Pacifying Presence, Defensive Stance\n- **Recommended Occupations:** Soldier, Representative\n- **Recommended Origins:** Urban, Colony, Enlightened\n- **Recommended Factions:** The Entari Combine, The Ascendancy, Coalition of Independent Worlds\n- **Tactical Role:** De-escalating combat, protecting allies, subduing enemies non-lethally\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Pacifying Presence (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** Combat\n- **Benefit / Effect:** Opponents targeting you before you have made an offensive attack in the encounter suffer -2 Strike against you.\n\n### Defensive Stance (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** Combat\n- **Benefit / Effect:** Gain +2 Defense until your next turn whenever you take no offensive attack actions on your turn.",
    "full_text": "# The Peacekeeper [Archetype 67 of 100]\n\nA protector of the innocent and champion of peace, using force and words.\n\n*You fight for peace. You are the shield of the defenseless, using violence only as a last resort. You walk the line between warrior and diplomat, resolving conflicts before they begin.*\n\n> *\"Stand down. There is no need for bloodshed today.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Tank / Diplomat / Controller\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Athletics, Diplomacy, Insight, Unarmed or Melee\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Defense, Intimidate, Knowledge (Medicine), Streetwise, Vocation (Constable), Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Pacifying Presence, Defensive Stance\n- **Recommended Occupations:** Soldier, Representative\n- **Recommended Origins:** Urban, Colony, Enlightened\n- **Recommended Factions:** The Entari Combine, The Ascendancy, Coalition of Independent Worlds\n- **Tactical Role:** De-escalating combat, protecting allies, subduing enemies non-lethally\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Pacifying Presence (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** Combat\n- **Benefit / Effect:** Opponents targeting you before you have made an offensive attack in the encounter suffer -2 Strike against you.\n\n### Defensive Stance (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Stamina 1\n- **Classification:** Combat\n- **Benefit / Effect:** Gain +2 Defense until your next turn whenever you take no offensive attack actions on your turn.",
    "recommended_species": [
      "Human (Base)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Athletics",
      "Diplomacy",
      "Insight",
      "Unarmed",
      "Melee"
    ],
    "recommended_features": [
      "combat-combat-expertise",
      "general-tough",
      "combat-weapon-focus",
      "skill-silver-tongue"
    ],
    "faction_subdivisions": [
      "Entari Combine (Constables)",
      "Ascendancy (Judges)"
    ],
    "v6_id": "archetype_the_peacekeeper",
    "archetype_number": 67,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Defense",
      "Intimidate",
      "Knowledge (Medicine)",
      "Streetwise",
      "Vocation (Constable)",
      "Alertness"
    ],
    "signature_features_detail": [
      {
        "name": "Pacifying Presence",
        "prerequisite": "Charisma 2",
        "benefit": "Opponents targeting you before you have made an offensive attack in the encounter suffer -2 Strike against you.",
        "notes": "Combat"
      },
      {
        "name": "Defensive Stance",
        "prerequisite": "Stamina 1",
        "benefit": "Gain +2 Defense until your next turn whenever you take no offensive attack actions on your turn.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-philosopher",
    "name": "The Philosopher",
    "sphere": "Visionaries (The Idealists)",
    "summary": "The seeker of deeper meaning who challenges the assumptions of society and explores the fundamental nature of existence.",
    "flavor": "You think where others merely act. You analyze the moral and existential implications of every decision, providing the ethical framework that keeps the group—and civilization—from losing its soul.",
    "quote": "\"To know the universe, one must first know the silence between the thoughts.\"",
    "core_concept": "Support / Lore / Mental Tank",
    "recommended_occupations": [
      "Scholar",
      "Adept"
    ],
    "recommended_origins": [
      "Enlightened",
      "Research",
      "Urban"
    ],
    "recommended_factions": [
      "The Alterian Enclave",
      "The Mekan Collective",
      "The Ascendancy"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Academics",
      "Insight",
      "Diplomacy",
      "Knowledge (History)"
    ],
    "signature_features": [
      "Metacognition",
      "Enlightened Mind"
    ],
    "tactical_role": "Resisting mental intrusion, providing ethical guidance, identifying historical/philosophical context",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The seeker of deeper meaning who challenges the assumptions of society and explores the fundamental nature of existence.\n\n*You think where others merely act. You analyze the moral and existential implications of every decision, providing the ethical framework that keeps the group—and civilization—from losing its soul.*\n\n_\"To know the universe, one must first know the silence between the thoughts.\"_",
    "keywords": "philosopher, visionary, idealist, leadership, charisma, support, lore",
    "negative_keywords": "mindless-brute, reckless, illiterate, anti-social, mute",
    "signature_traits": [
      "Metacognition",
      "Enlightened Mind"
    ],
    "traits": [
      "Metacognition",
      "Enlightened Mind"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Philosopher [Archetype 75 of 100]\n\nThe seeker of deeper meaning who challenges the assumptions of society and explores the fundamental nature of existence.\n\n*You think where others merely act. You analyze the moral and existential implications of every decision, providing the ethical framework that keeps the group—and civilization—from losing its soul.*\n\n> *\"To know the universe, one must first know the silence between the thoughts.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Support / Lore / Mental Tank\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Academics, Insight, Diplomacy, Knowledge (History)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Culture), Knowledge (Metaphysics), Knowledge (Religion), Oratory, Vocation (Researcher), Attune\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Metacognition, Enlightened Mind\n- **Recommended Occupations:** Scholar, Adept\n- **Recommended Origins:** Enlightened, Research, Urban\n- **Recommended Factions:** The Alterian Enclave, The Mekan Collective, The Ascendancy\n- **Tactical Role:** Resisting mental intrusion, providing ethical guidance, identifying historical/philosophical context\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Metacognition (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** Whenever you succeed on a Will Save against a telepathic or psionic intrusion, reflect 50% of any psychic Vitality/Health strain or 1 round of Dazed back onto the initiator.\n\n### Enlightened Mind (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2 or Wisdom 2\n- **Classification:** Ability\n- **Benefit / Effect:** Roll Will Saves against mind-altering, compulsion, and telepathic intrusion effects with Advantage.",
    "full_text": "# The Philosopher [Archetype 75 of 100]\n\nThe seeker of deeper meaning who challenges the assumptions of society and explores the fundamental nature of existence.\n\n*You think where others merely act. You analyze the moral and existential implications of every decision, providing the ethical framework that keeps the group—and civilization—from losing its soul.*\n\n> *\"To know the universe, one must first know the silence between the thoughts.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Support / Lore / Mental Tank\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Academics, Insight, Diplomacy, Knowledge (History)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Culture), Knowledge (Metaphysics), Knowledge (Religion), Oratory, Vocation (Researcher), Attune\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Metacognition, Enlightened Mind\n- **Recommended Occupations:** Scholar, Adept\n- **Recommended Origins:** Enlightened, Research, Urban\n- **Recommended Factions:** The Alterian Enclave, The Mekan Collective, The Ascendancy\n- **Tactical Role:** Resisting mental intrusion, providing ethical guidance, identifying historical/philosophical context\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Metacognition (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** Whenever you succeed on a Will Save against a telepathic or psionic intrusion, reflect 50% of any psychic Vitality/Health strain or 1 round of Dazed back onto the initiator.\n\n### Enlightened Mind (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2 or Wisdom 2\n- **Classification:** Ability\n- **Benefit / Effect:** Roll Will Saves against mind-altering, compulsion, and telepathic intrusion effects with Advantage.",
    "recommended_species": [
      "Human (Base)",
      "Alterian",
      "Sigal",
      "Android",
      "Cyberform Human"
    ],
    "recommended_skills": [
      "Academics",
      "Insight",
      "Diplomacy",
      "History"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Alterian Enclave (Sages)",
      "Mekan (Code Adherents)"
    ],
    "v6_id": "archetype_the_philosopher",
    "archetype_number": 75,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Culture)",
      "Knowledge (Metaphysics)",
      "Knowledge (Religion)",
      "Oratory",
      "Vocation (Researcher)",
      "Attune"
    ],
    "signature_features_detail": [
      {
        "name": "Metacognition",
        "prerequisite": "Intellect 2, Awakened",
        "benefit": "Whenever you succeed on a Will Save against a telepathic or psionic intrusion, reflect 50% of any psychic Vitality/Health strain or 1 round of Dazed back onto the initiator.",
        "notes": "Special"
      },
      {
        "name": "Enlightened Mind",
        "prerequisite": "Intellect 2 or Wisdom 2",
        "benefit": "Roll Will Saves against mind-altering, compulsion, and telepathic intrusion effects with Advantage.",
        "notes": "Ability"
      }
    ]
  },
  {
    "id": "archetype-priest",
    "name": "The Priest",
    "sphere": "Visionaries (The Idealists)",
    "summary": "A devout servant of a state religion, maintaining morale and conducting ceremonies.",
    "flavor": "You are the pillar of the community. You hold the spiritual authority of an institution, guiding the faithful and ensuring the stability of society through ritual and tradition.",
    "quote": "\"By the authority vested in me, I command you to cease.\"",
    "core_concept": "Support / Leader / Face",
    "recommended_occupations": [
      "Adept",
      "Representative"
    ],
    "recommended_origins": [
      "Enlightened",
      "Urban",
      "Colony"
    ],
    "recommended_factions": [
      "Impyrium Dominion",
      "Dracon Dynasty"
    ],
    "primary_attribute": "Wisdom",
    "secondary_attribute": "Charisma",
    "key_attributes": "Wisdom (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Diplomacy",
      "Insight",
      "Knowledge (History)",
      "Knowledge (Religion)"
    ],
    "signature_features": [
      "Religious Authority",
      "Spiritual Guidance"
    ],
    "tactical_role": "Social influence via religious rank, buffing morale, healing",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A devout servant of a state religion, maintaining morale and conducting ceremonies.\n\n*You are the pillar of the community. You hold the spiritual authority of an institution, guiding the faithful and ensuring the stability of society through ritual and tradition.*\n\n_\"By the authority vested in me, I command you to cease.\"_",
    "keywords": "priest, visionary, idealist, leadership, charisma, support, leader",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Religious Authority",
      "Spiritual Guidance"
    ],
    "traits": [
      "Religious Authority",
      "Spiritual Guidance"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Priest [Archetype 68 of 100]\n\nA devout servant of a state religion, maintaining morale and conducting ceremonies.\n\n*You are the pillar of the community. You hold the spiritual authority of an institution, guiding the faithful and ensuring the stability of society through ritual and tradition.*\n\n> *\"By the authority vested in me, I command you to cease.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Support / Leader / Face\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Insight, Knowledge (History), Knowledge (Religion)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Oratory, Knowledge (Culture), Knowledge (Medicine), Attune, Leadership, Academics\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Religious Authority, Spiritual Guidance\n- **Recommended Occupations:** Adept, Representative\n- **Recommended Origins:** Enlightened, Urban, Colony\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty\n- **Tactical Role:** Social influence via religious rank, buffing morale, healing\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Religious Authority (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1 or Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Roll Diplomacy and Leadership checks with Advantage when interacting with faithful adherents of your religious tradition.\n\n### Spiritual Guidance (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** Spend 1 Essence (0 KP per LAW-20) as 1 Major Action (Attune CR 12) to restore 5 + Wisdom Modifier Vitality to an adjacent living ally (1/Rest per target without full Entropy: Order training).",
    "full_text": "# The Priest [Archetype 68 of 100]\n\nA devout servant of a state religion, maintaining morale and conducting ceremonies.\n\n*You are the pillar of the community. You hold the spiritual authority of an institution, guiding the faithful and ensuring the stability of society through ritual and tradition.*\n\n> *\"By the authority vested in me, I command you to cease.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Support / Leader / Face\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Insight, Knowledge (History), Knowledge (Religion)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Oratory, Knowledge (Culture), Knowledge (Medicine), Attune, Leadership, Academics\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Religious Authority, Spiritual Guidance\n- **Recommended Occupations:** Adept, Representative\n- **Recommended Origins:** Enlightened, Urban, Colony\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty\n- **Tactical Role:** Social influence via religious rank, buffing morale, healing\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Religious Authority (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1 or Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Roll Diplomacy and Leadership checks with Advantage when interacting with faithful adherents of your religious tradition.\n\n### Spiritual Guidance (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** Spend 1 Essence (0 KP per LAW-20) as 1 Major Action (Attune CR 12) to restore 5 + Wisdom Modifier Vitality to an adjacent living ally (1/Rest per target without full Entropy: Order training).",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Draconian (Scaled Aeld)",
      "Draconic Human"
    ],
    "recommended_skills": [
      "Diplomacy",
      "Insight",
      "History",
      "Religion"
    ],
    "recommended_features": [
      "skill-silver-tongue",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Impyrium (Orthodoxy)",
      "Dracon Dynasty (Dragon Cults)"
    ],
    "v6_id": "archetype_the_priest",
    "archetype_number": 68,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Oratory",
      "Knowledge (Culture)",
      "Knowledge (Medicine)",
      "Attune",
      "Leadership",
      "Academics"
    ],
    "signature_features_detail": [
      {
        "name": "Religious Authority",
        "prerequisite": "Wisdom 1 or Charisma 1",
        "benefit": "Roll Diplomacy and Leadership checks with Advantage when interacting with faithful adherents of your religious tradition.",
        "notes": "General"
      },
      {
        "name": "Spiritual Guidance",
        "prerequisite": "Wisdom 1, Awakened",
        "benefit": "Spend 1 Essence (0 KP per LAW-20) as 1 Major Action (Attune CR 12) to restore 5 + Wisdom Modifier Vitality to an adjacent living ally (1/Rest per target without full Entropy: Order training).",
        "notes": "Special"
      }
    ]
  },
  {
    "id": "archetype-revolutionary",
    "name": "The Revolutionary",
    "sphere": "Visionaries (The Idealists)",
    "summary": "A charismatic leader who inspires and unites the rebellion.",
    "flavor": "You are the voice of change. You rally the oppressed against the tyrant, turning despair into action. You lead the charge against the established order, fighting for a better tomorrow.",
    "quote": "\"Break the chains! Rise up!\"",
    "core_concept": "Leader / Agitator / Skirmisher",
    "recommended_occupations": [
      "Citizen",
      "Criminal"
    ],
    "recommended_origins": [
      "Industrial",
      "Colony",
      "Urban"
    ],
    "recommended_factions": [
      "Coalition of Independent Worlds",
      "The Outworlds",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Leadership",
      "Diplomacy",
      "Knowledge (Tactics)",
      "Ballistic or Energy"
    ],
    "signature_features": [
      "Inspiring Rhetoric",
      "Rebel Leader"
    ],
    "tactical_role": "Inspiring NPCs to fight, leading riots/raids, boosting ally morale",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A charismatic leader who inspires and unites the rebellion.\n\n*You are the voice of change. You rally the oppressed against the tyrant, turning despair into action. You lead the charge against the established order, fighting for a better tomorrow.*\n\n_\"Break the chains! Rise up!\"_",
    "keywords": "revolutionary, visionary, idealist, leadership, charisma, leader, agitator",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Inspiring Rhetoric",
      "Rebel Leader"
    ],
    "traits": [
      "Inspiring Rhetoric",
      "Rebel Leader"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Revolutionary [Archetype 69 of 100]\n\nA charismatic leader who inspires and unites the rebellion.\n\n*You are the voice of change. You rally the oppressed against the tyrant, turning despair into action. You lead the charge against the established order, fighting for a better tomorrow.*\n\n> *\"Break the chains! Rise up!\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Leader / Agitator / Skirmisher\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Leadership, Diplomacy, Knowledge (Tactics), Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Insight, Oratory, Intimidate, Streetwise, Bluff, Knowledge (Survival)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Inspiring Rhetoric, Rebel Leader\n- **Recommended Occupations:** Citizen, Criminal\n- **Recommended Origins:** Industrial, Colony, Urban\n- **Recommended Factions:** Coalition of Independent Worlds, The Outworlds, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Inspiring NPCs to fight, leading riots/raids, boosting ally morale\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Inspiring Rhetoric (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Oratory 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Major Action: clear Shaken and mundane Fear conditions from all allies within 30 ft (10 m) who can hear you.\n\n### Rebel Leader (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Leadership 1\n- **Classification:** General\n- **Benefit / Effect:** Allied Faction followers, militia, and Companions (40 CP) within 30 ft (10 m) gain +1 Strike.",
    "full_text": "# The Revolutionary [Archetype 69 of 100]\n\nA charismatic leader who inspires and unites the rebellion.\n\n*You are the voice of change. You rally the oppressed against the tyrant, turning despair into action. You lead the charge against the established order, fighting for a better tomorrow.*\n\n> *\"Break the chains! Rise up!\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Leader / Agitator / Skirmisher\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Leadership, Diplomacy, Knowledge (Tactics), Ballistic or Energy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Insight, Oratory, Intimidate, Streetwise, Bluff, Knowledge (Survival)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Inspiring Rhetoric, Rebel Leader\n- **Recommended Occupations:** Citizen, Criminal\n- **Recommended Origins:** Industrial, Colony, Urban\n- **Recommended Factions:** Coalition of Independent Worlds, The Outworlds, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Inspiring NPCs to fight, leading riots/raids, boosting ally morale\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Inspiring Rhetoric (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Oratory 1\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Major Action: clear Shaken and mundane Fear conditions from all allies within 30 ft (10 m) who can hear you.\n\n### Rebel Leader (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Leadership 1\n- **Classification:** General\n- **Benefit / Effect:** Allied Faction followers, militia, and Companions (40 CP) within 30 ft (10 m) gain +1 Strike.",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Leadership",
      "Diplomacy",
      "Tactics",
      "Ballistic",
      "Energy"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Coalition (Independence)",
      "Syndicate (Unionizers)"
    ],
    "v6_id": "archetype_the_revolutionary",
    "archetype_number": 69,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Insight",
      "Oratory",
      "Intimidate",
      "Streetwise",
      "Bluff",
      "Knowledge (Survival)"
    ],
    "signature_features_detail": [
      {
        "name": "Inspiring Rhetoric",
        "prerequisite": "Charisma 2, Oratory 1",
        "benefit": "1 Major Action: clear Shaken and mundane Fear conditions from all allies within 30 ft (10 m) who can hear you.",
        "notes": "Combat"
      },
      {
        "name": "Rebel Leader",
        "prerequisite": "Charisma 2, Leadership 1",
        "benefit": "Allied Faction followers, militia, and Companions (40 CP) within 30 ft (10 m) gain +1 Strike.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-senator",
    "name": "The Senator",
    "sphere": "Visionaries (The Idealists)",
    "summary": "Charismatic figure who navigates the political landscape, builds alliances, and sways public opinion.",
    "flavor": "You play the great game. You know that laws are just suggestions and power is just perception. You manipulate the system to serve your ends, ensuring that public opinion is always on your side.",
    "quote": "\"I don't need a weapon. I have a mandate.\"",
    "core_concept": "Face / Leader / Buffer",
    "recommended_occupations": [
      "Representative"
    ],
    "recommended_origins": [
      "Urban",
      "Leisure",
      "Enlightened"
    ],
    "recommended_factions": [
      "Impyrium Dominion",
      "Coalition of Independent Worlds",
      "The Entari Combine"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Diplomacy",
      "Bluff",
      "Insight",
      "Leadership"
    ],
    "signature_features": [
      "Political Acumen",
      "Influence Network"
    ],
    "tactical_role": "Dealing with authorities, securing funding, changing laws",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Charismatic figure who navigates the political landscape, builds alliances, and sways public opinion.\n\n*You play the great game. You know that laws are just suggestions and power is just perception. You manipulate the system to serve your ends, ensuring that public opinion is always on your side.*\n\n_\"I don't need a weapon. I have a mandate.\"_",
    "keywords": "senator, visionary, idealist, leadership, charisma, face, leader",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Political Acumen",
      "Influence Network"
    ],
    "traits": [
      "Political Acumen",
      "Influence Network"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Senator [Archetype 58 of 100]\n\nCharismatic figure who navigates the political landscape, builds alliances, and sways public opinion.\n\n*You play the great game. You know that laws are just suggestions and power is just perception. You manipulate the system to serve your ends, ensuring that public opinion is always on your side.*\n\n> *\"I don't need a weapon. I have a mandate.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Face / Leader / Buffer\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Bluff, Insight, Leadership\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Oratory, Knowledge (Nobility), Knowledge (Culture), Vocation (Ambassador), Vocation (Administrator), Knowledge (Business)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Political Acumen, Influence Network\n- **Recommended Occupations:** Representative\n- **Recommended Origins:** Urban, Leisure, Enlightened\n- **Recommended Factions:** Impyrium Dominion, Coalition of Independent Worlds, The Entari Combine\n- **Tactical Role:** Dealing with authorities, securing funding, changing laws\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Political Acumen (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Automatically succeed on routine legal defense, parliamentary procedure, and jurisdictional challenges against Tier 0–3 civic authorities.\n\n### Influence Network (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Draw upon an emergency 10,000 Credits institutional credit line per mission from your aligned Faction (2.00 ECONOMATRIX).",
    "full_text": "# The Senator [Archetype 58 of 100]\n\nCharismatic figure who navigates the political landscape, builds alliances, and sways public opinion.\n\n*You play the great game. You know that laws are just suggestions and power is just perception. You manipulate the system to serve your ends, ensuring that public opinion is always on your side.*\n\n> *\"I don't need a weapon. I have a mandate.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Face / Leader / Buffer\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Diplomacy, Bluff, Insight, Leadership\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Oratory, Knowledge (Nobility), Knowledge (Culture), Vocation (Ambassador), Vocation (Administrator), Knowledge (Business)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Political Acumen, Influence Network\n- **Recommended Occupations:** Representative\n- **Recommended Origins:** Urban, Leisure, Enlightened\n- **Recommended Factions:** Impyrium Dominion, Coalition of Independent Worlds, The Entari Combine\n- **Tactical Role:** Dealing with authorities, securing funding, changing laws\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Political Acumen (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Automatically succeed on routine legal defense, parliamentary procedure, and jurisdictional challenges against Tier 0–3 civic authorities.\n\n### Influence Network (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2\n- **Classification:** General\n- **Benefit / Effect:** Draw upon an emergency 10,000 Credits institutional credit line per mission from your aligned Faction (2.00 ECONOMATRIX).",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Diplomacy",
      "Bluff",
      "Insight",
      "Leadership"
    ],
    "recommended_features": [
      "skill-silver-tongue",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Impyrium (Senate)",
      "Coalition (Council)"
    ],
    "v6_id": "archetype_the_senator",
    "archetype_number": 58,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Oratory",
      "Knowledge (Nobility)",
      "Knowledge (Culture)",
      "Vocation (Ambassador)",
      "Vocation (Administrator)",
      "Knowledge (Business)"
    ],
    "signature_features_detail": [
      {
        "name": "Political Acumen",
        "prerequisite": "Charisma 2",
        "benefit": "Automatically succeed on routine legal defense, parliamentary procedure, and jurisdictional challenges against Tier 0–3 civic authorities.",
        "notes": "General"
      },
      {
        "name": "Influence Network",
        "prerequisite": "Charisma 2",
        "benefit": "Draw upon an emergency 10,000 Credits institutional credit line per mission from your aligned Faction (2.00 ECONOMATRIX).",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-socialite",
    "name": "The Socialite",
    "sphere": "Visionaries (The Idealists)",
    "summary": "A charismatic individual who thrives in social settings and networking.",
    "flavor": "You are the center of attention. You navigate the treacherous waters of high society with a smile and a drink. Information is your currency, and connections are your weapons.",
    "quote": "\"Oh, darling, you simply must tell me everything.\"",
    "core_concept": "Face / Info Gatherer / Buffer",
    "recommended_occupations": [
      "Citizen",
      "Entertainer"
    ],
    "recommended_origins": [
      "Leisure",
      "Urban",
      "Enlightened"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Entari Combine",
      "Dracon Dynasty"
    ],
    "primary_attribute": "Charisma",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Bluff",
      "Insight",
      "Leadership",
      "Diplomacy"
    ],
    "signature_features": [
      "Social Butterfly",
      "Connections"
    ],
    "tactical_role": "Gathering rumors, gaining access to restricted social areas, manipulating NPCs",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A charismatic individual who thrives in social settings and networking.\n\n*You are the center of attention. You navigate the treacherous waters of high society with a smile and a drink. Information is your currency, and connections are your weapons.*\n\n_\"Oh, darling, you simply must tell me everything.\"_",
    "keywords": "socialite, visionary, idealist, leadership, charisma, face, info gatherer",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Social Butterfly",
      "Connections"
    ],
    "traits": [
      "Social Butterfly",
      "Connections"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Socialite [Archetype 70 of 100]\n\nA charismatic individual who thrives in social settings and networking.\n\n*You are the center of attention. You navigate the treacherous waters of high society with a smile and a drink. Information is your currency, and connections are your weapons.*\n\n> *\"Oh, darling, you simply must tell me everything.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Face / Info Gatherer / Buffer\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Bluff, Insight, Leadership, Diplomacy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Style, Knowledge (Culture), Knowledge (Nobility), Streetwise, Acting, Barter\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Social Butterfly, Connections\n- **Recommended Occupations:** Citizen, Entertainer\n- **Recommended Origins:** Leisure, Urban, Enlightened\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Entari Combine, Dracon Dynasty\n- **Tactical Role:** Gathering rumors, gaining access to restricted social areas, manipulating NPCs\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Social Butterfly (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Diplomacy and Streetwise information-gathering checks at galas, receptions, and public social gatherings.\n\n### Connections (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General / Ranked\n- **Benefit / Effect:** Call upon reliable local contacts in any major port or settlement to secure routine intel, lodging, or legal introductions.",
    "full_text": "# The Socialite [Archetype 70 of 100]\n\nA charismatic individual who thrives in social settings and networking.\n\n*You are the center of attention. You navigate the treacherous waters of high society with a smile and a drink. Information is your currency, and connections are your weapons.*\n\n> *\"Oh, darling, you simply must tell me everything.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Face / Info Gatherer / Buffer\n- **Key Attributes (25 CP):** Charisma (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Bluff, Insight, Leadership, Diplomacy\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Style, Knowledge (Culture), Knowledge (Nobility), Streetwise, Acting, Barter\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Social Butterfly, Connections\n- **Recommended Occupations:** Citizen, Entertainer\n- **Recommended Origins:** Leisure, Urban, Enlightened\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Entari Combine, Dracon Dynasty\n- **Tactical Role:** Gathering rumors, gaining access to restricted social areas, manipulating NPCs\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Social Butterfly (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Diplomacy and Streetwise information-gathering checks at galas, receptions, and public social gatherings.\n\n### Connections (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General / Ranked\n- **Benefit / Effect:** Call upon reliable local contacts in any major port or settlement to secure routine intel, lodging, or legal introductions.",
    "recommended_species": [
      "Human (Base)",
      "Draconian (Scaled Aeld)",
      "Draconic Human",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Bluff",
      "Insight",
      "Leadership",
      "Diplomacy"
    ],
    "recommended_features": [
      "skill-silver-tongue",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Elites)"
    ],
    "v6_id": "archetype_the_socialite",
    "archetype_number": 70,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Style",
      "Knowledge (Culture)",
      "Knowledge (Nobility)",
      "Streetwise",
      "Acting",
      "Barter"
    ],
    "signature_features_detail": [
      {
        "name": "Social Butterfly",
        "prerequisite": "Charisma 1",
        "benefit": "+4 to Diplomacy and Streetwise information-gathering checks at galas, receptions, and public social gatherings.",
        "notes": "Skill"
      },
      {
        "name": "Connections",
        "prerequisite": "Charisma 1",
        "benefit": "Call upon reliable local contacts in any major port or settlement to secure routine intel, lodging, or legal introductions.",
        "notes": "General / Ranked"
      }
    ]
  },
  {
    "id": "archetype-spirit-walker",
    "name": "The Spirit-walker",
    "sphere": "Visionaries (The Idealists)",
    "summary": "The conduit between the material plane and the spiritual realms, interpreting the will of the unseen.",
    "flavor": "You are the bridge. You walk between realities, speaking for the entities that exist in the spaces between the stars. You find balance where others see only chaos or silence.",
    "quote": "\"The veil is thin here. Can you hear the ancestors?\"",
    "core_concept": "Medium / Scout / Utility",
    "recommended_occupations": [
      "Adept",
      "Scout"
    ],
    "recommended_origins": [
      "Enlightened",
      "Agricultural",
      "Hostile"
    ],
    "recommended_factions": [
      "Auluran Clans",
      "Supernatural Faction Template",
      "The Outworlds"
    ],
    "primary_attribute": "Wisdom",
    "secondary_attribute": "Stamina",
    "key_attributes": "Wisdom (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Discipline: Entropy (Order)",
      "Insight",
      "Alertness",
      "Knowledge (Nature)"
    ],
    "signature_features": [
      "Spirit Walker",
      "Spiritual Attunement"
    ],
    "tactical_role": "Detecting other-dimensional threats, communing with local spirits, planar navigation",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The conduit between the material plane and the spiritual realms, interpreting the will of the unseen.\n\n*You are the bridge. You walk between realities, speaking for the entities that exist in the spaces between the stars. You find balance where others see only chaos or silence.*\n\n_\"The veil is thin here. Can you hear the ancestors?\"_",
    "keywords": "spirit-walker, visionary, idealist, leadership, charisma, medium, scout",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Spirit Walker",
      "Spiritual Attunement"
    ],
    "traits": [
      "Spirit Walker",
      "Spiritual Attunement"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Spirit-walker [Archetype 72 of 100]\n\nThe conduit between the material plane and the spiritual realms, interpreting the will of the unseen.\n\n*You are the bridge. You walk between realities, speaking for the entities that exist in the spaces between the stars. You find balance where others see only chaos or silence.*\n\n> *\"The veil is thin here. Can you hear the ancestors?\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Medium / Scout / Utility\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Discipline: Entropy (Order), Insight, Alertness, Knowledge (Nature)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Attune, Knowledge (Survival), Knowledge (Religion), Knowledge (Metaphysics), Knowledge (Medicine), Stealth\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Spirit Walker, Spiritual Attunement\n- **Recommended Occupations:** Adept, Scout\n- **Recommended Origins:** Enlightened, Agricultural, Hostile\n- **Recommended Factions:** Auluran Clans, Supernatural Faction Template, The Outworlds\n- **Tactical Role:** Detecting other-dimensional threats, communing with local spirits, planar navigation\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Spirit Walker (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** 1 Minor Action (1 Essence, 0 KP per LAW-20): attune senses to perceive ethereal, dimensional, and psionic resonance signatures within 60 ft (20 m) for 1 scene.\n\n### Spiritual Attunement (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** Passively sense active metaphysical channeling or high-Essence entities within 30 ft (10 m) (Passive Alertness or Attune).",
    "full_text": "# The Spirit-walker [Archetype 72 of 100]\n\nThe conduit between the material plane and the spiritual realms, interpreting the will of the unseen.\n\n*You are the bridge. You walk between realities, speaking for the entities that exist in the spaces between the stars. You find balance where others see only chaos or silence.*\n\n> *\"The veil is thin here. Can you hear the ancestors?\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Medium / Scout / Utility\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Discipline: Entropy (Order), Insight, Alertness, Knowledge (Nature)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Attune, Knowledge (Survival), Knowledge (Religion), Knowledge (Metaphysics), Knowledge (Medicine), Stealth\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Spirit Walker, Spiritual Attunement\n- **Recommended Occupations:** Adept, Scout\n- **Recommended Origins:** Enlightened, Agricultural, Hostile\n- **Recommended Factions:** Auluran Clans, Supernatural Faction Template, The Outworlds\n- **Tactical Role:** Detecting other-dimensional threats, communing with local spirits, planar navigation\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Spirit Walker (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** 1 Minor Action (1 Essence, 0 KP per LAW-20): attune senses to perceive ethereal, dimensional, and psionic resonance signatures within 60 ft (20 m) for 1 scene.\n\n### Spiritual Attunement (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** Passively sense active metaphysical channeling or high-Essence entities within 30 ft (10 m) (Passive Alertness or Attune).",
    "recommended_species": [
      "Human (Base)",
      "Dar (Auluran Hunter)",
      "Vajar (Wilder)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Order",
      "Insight",
      "Alertness",
      "Nature"
    ],
    "recommended_features": [
      "general-quick",
      "special-acute-sense",
      "skill-self-sufficient"
    ],
    "faction_subdivisions": [
      "Auluran (Mystics)",
      "Outworlds (Shamans)"
    ],
    "v6_id": "archetype_the_spirit_walker",
    "archetype_number": 72,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Attune",
      "Knowledge (Survival)",
      "Knowledge (Religion)",
      "Knowledge (Metaphysics)",
      "Knowledge (Medicine)",
      "Stealth"
    ],
    "signature_features_detail": [
      {
        "name": "Spirit Walker",
        "prerequisite": "Wisdom 2, Awakened",
        "benefit": "1 Minor Action (1 Essence, 0 KP per LAW-20): attune senses to perceive ethereal, dimensional, and psionic resonance signatures within 60 ft (20 m) for 1 scene.",
        "notes": "Special"
      },
      {
        "name": "Spiritual Attunement",
        "prerequisite": "Wisdom 1, Awakened",
        "benefit": "Passively sense active metaphysical channeling or high-Essence entities within 30 ft (10 m) (Passive Alertness or Attune).",
        "notes": "Special"
      }
    ]
  },
  {
    "id": "archetype-zealot",
    "name": "The Zealot",
    "sphere": "Visionaries (The Idealists)",
    "summary": "Roots out heresy and dissent. Skilled in interrogation and intimidation to enforce dogma.",
    "flavor": "You are the purity of the cause. You see the corruption that hides in the hearts of men and burn it out. You are feared not for your strength, but for your absolute, terrifying certainty.",
    "quote": "\"Innocence proves nothing.\"",
    "core_concept": "Social Combat / Anti-Meta",
    "recommended_occupations": [
      "Agent",
      "Soldier"
    ],
    "recommended_origins": [
      "Militaristic",
      "Urban",
      "Enlightened"
    ],
    "recommended_factions": [
      "Impyrium Dominion",
      "Auluran Clans",
      "Dracon Dynasty"
    ],
    "primary_attribute": "Wisdom",
    "secondary_attribute": "Charisma",
    "key_attributes": "Wisdom (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Intimidate",
      "Knowledge (Investigation)",
      "Insight",
      "Bluff"
    ],
    "signature_features": [
      "Unwavering Conviction",
      "Fearsome Reputation"
    ],
    "tactical_role": "Breaking enemy morale, uncovering spies, resisting psychic attacks",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Roots out heresy and dissent. Skilled in interrogation and intimidation to enforce dogma.\n\n*You are the purity of the cause. You see the corruption that hides in the hearts of men and burn it out. You are feared not for your strength, but for your absolute, terrifying certainty.*\n\n_\"Innocence proves nothing.\"_",
    "keywords": "zealot, visionary, idealist, leadership, charisma, social combat, anti-meta",
    "negative_keywords": "anti-social, mute, solitary-hermit",
    "signature_traits": [
      "Unwavering Conviction",
      "Fearsome Reputation"
    ],
    "traits": [
      "Unwavering Conviction",
      "Fearsome Reputation"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Zealot [Archetype 56 of 100]\n\nRoots out heresy and dissent. Skilled in interrogation and intimidation to enforce dogma.\n\n*You are the purity of the cause. You see the corruption that hides in the hearts of men and burn it out. You are feared not for your strength, but for your absolute, terrifying certainty.*\n\n> *\"Innocence proves nothing.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Social Combat / Anti-Meta\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Intimidate, Knowledge (Investigation), Insight, Bluff\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Oratory, Knowledge (Religion), Knowledge (Survival), Alertness, Melee or Ballistic, Vocation (Constable)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Unwavering Conviction, Fearsome Reputation\n- **Recommended Occupations:** Agent, Soldier\n- **Recommended Origins:** Militaristic, Urban, Enlightened\n- **Recommended Factions:** Impyrium Dominion, Auluran Clans, Dracon Dynasty\n- **Tactical Role:** Breaking enemy morale, uncovering spies, resisting psychic attacks\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Unwavering Conviction (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2\n- **Classification:** Ability\n- **Benefit / Effect:** +4 bonus on Will Saves against metaphysical compulsions, illusions, and psionic intrusions.\n\n### Fearsome Reputation (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Intimidate 6\n- **Classification:** Combat\n- **Benefit / Effect:** Hostile NPCs of lower Tier must pass a Will Save (CR = 10 + CHA + half Intimidate Rank) on first engagement or suffer -2 Strike when attacking you in melee.",
    "full_text": "# The Zealot [Archetype 56 of 100]\n\nRoots out heresy and dissent. Skilled in interrogation and intimidation to enforce dogma.\n\n*You are the purity of the cause. You see the corruption that hides in the hearts of men and burn it out. You are feared not for your strength, but for your absolute, terrifying certainty.*\n\n> *\"Innocence proves nothing.\"*\n\n## 80-CP Archetype Chassis (Visionaries — Visionaries (The Idealists))\n\n- **Core Concept:** Social Combat / Anti-Meta\n- **Key Attributes (25 CP):** Wisdom (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Intimidate, Knowledge (Investigation), Insight, Bluff\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Oratory, Knowledge (Religion), Knowledge (Survival), Alertness, Melee or Ballistic, Vocation (Constable)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Unwavering Conviction, Fearsome Reputation\n- **Recommended Occupations:** Agent, Soldier\n- **Recommended Origins:** Militaristic, Urban, Enlightened\n- **Recommended Factions:** Impyrium Dominion, Auluran Clans, Dracon Dynasty\n- **Tactical Role:** Breaking enemy morale, uncovering spies, resisting psychic attacks\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Unwavering Conviction (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 2\n- **Classification:** Ability\n- **Benefit / Effect:** +4 bonus on Will Saves against metaphysical compulsions, illusions, and psionic intrusions.\n\n### Fearsome Reputation (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 2, Intimidate 6\n- **Classification:** Combat\n- **Benefit / Effect:** Hostile NPCs of lower Tier must pass a Will Save (CR = 10 + CHA + half Intimidate Rank) on first engagement or suffer -2 Strike when attacking you in melee.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Draconian (Scaled Aeld)",
      "Draconic Human"
    ],
    "recommended_skills": [
      "Intimidate",
      "Investigation",
      "Insight",
      "Bluff"
    ],
    "recommended_features": [
      "combat-combat-expertise",
      "general-tough",
      "combat-weapon-focus",
      "skill-silver-tongue"
    ],
    "faction_subdivisions": [
      "Impyrium (Inquisitors)",
      "Auluran (Purists)"
    ],
    "v6_id": "archetype_the_zealot",
    "archetype_number": 56,
    "queue_id": "Q-018",
    "division": "Visionaries",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Oratory",
      "Knowledge (Religion)",
      "Knowledge (Survival)",
      "Alertness",
      "Melee or Ballistic",
      "Vocation (Constable)"
    ],
    "signature_features_detail": [
      {
        "name": "Unwavering Conviction",
        "prerequisite": "Wisdom 2",
        "benefit": "+4 bonus on Will Saves against metaphysical compulsions, illusions, and psionic intrusions.",
        "notes": "Ability"
      },
      {
        "name": "Fearsome Reputation",
        "prerequisite": "Charisma 2, Intimidate 6",
        "benefit": "Hostile NPCs of lower Tier must pass a Will Save (CR = 10 + CHA + half Intimidate Rank) on first engagement or suffer -2 Strike when attacking you in melee.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-academic",
    "name": "The Academic",
    "sphere": "Savants (The Rationals)",
    "summary": "Conducts research to further knowledge. Systematically gathers evidence and tests hypotheses.",
    "flavor": "You question everything. You are driven by the need to understand the fundamental laws of reality. You bring the light of reason to the darkest corners of the galaxy.",
    "quote": "\"Hypothesis: This might explode. Experiment: Let's find out.\"",
    "core_concept": "Research / Utility / Crafter",
    "recommended_occupations": [
      "Scholar",
      "Specialist"
    ],
    "recommended_origins": [
      "Research",
      "Enlightened",
      "Urban"
    ],
    "recommended_factions": [
      "The Ascendancy",
      "The Entari Combine",
      "The Alterian Enclave"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Academics",
      "Knowledge (Investigation)",
      "Knowledge (Technology)",
      "Knowledge (Science)"
    ],
    "signature_features": [
      "Scientific Method",
      "Inquisitive Mind"
    ],
    "tactical_role": "Analyzing anomalies, solving environmental puzzles, crafting specialized items",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Conducts research to further knowledge. Systematically gathers evidence and tests hypotheses.\n\n*You question everything. You are driven by the need to understand the fundamental laws of reality. You bring the light of reason to the darkest corners of the galaxy.*\n\n_\"Hypothesis: This might explode. Experiment: Let's find out.\"_",
    "keywords": "academic, savant, rational, intellect, strategist, intelligence, utility",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Scientific Method",
      "Inquisitive Mind"
    ],
    "traits": [
      "Scientific Method",
      "Inquisitive Mind"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Academic [Archetype 85 of 100]\n\nConducts research to further knowledge. Systematically gathers evidence and tests hypotheses.\n\n*You question everything. You are driven by the need to understand the fundamental laws of reality. You bring the light of reason to the darkest corners of the galaxy.*\n\n> *\"Hypothesis: This might explode. Experiment: Let's find out.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Research / Utility / Crafter\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Academics, Knowledge (Investigation), Knowledge (Technology), Knowledge (Science)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Researcher), Knowledge (History), Knowledge (Culture), Knowledge (Computers), Knowledge (Physics), Oratory\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Scientific Method, Inquisitive Mind\n- **Recommended Occupations:** Scholar, Specialist\n- **Recommended Origins:** Research, Enlightened, Urban\n- **Recommended Factions:** The Ascendancy, The Entari Combine, The Alterian Enclave\n- **Tactical Role:** Analyzing anomalies, solving environmental puzzles, crafting specialized items\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Scientific Method (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Reroll natural 1s on 2d10 Knowledge (Science), Knowledge (Physics), and Vocation (Researcher) checks (must keep the reroll if not 1).\n\n### Inquisitive Mind (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Roll Knowledge (Investigation) checks with Advantage when searching scenes for hidden physical or digital clues.",
    "full_text": "# The Academic [Archetype 85 of 100]\n\nConducts research to further knowledge. Systematically gathers evidence and tests hypotheses.\n\n*You question everything. You are driven by the need to understand the fundamental laws of reality. You bring the light of reason to the darkest corners of the galaxy.*\n\n> *\"Hypothesis: This might explode. Experiment: Let's find out.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Research / Utility / Crafter\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Academics, Knowledge (Investigation), Knowledge (Technology), Knowledge (Science)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Researcher), Knowledge (History), Knowledge (Culture), Knowledge (Computers), Knowledge (Physics), Oratory\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Scientific Method, Inquisitive Mind\n- **Recommended Occupations:** Scholar, Specialist\n- **Recommended Origins:** Research, Enlightened, Urban\n- **Recommended Factions:** The Ascendancy, The Entari Combine, The Alterian Enclave\n- **Tactical Role:** Analyzing anomalies, solving environmental puzzles, crafting specialized items\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Scientific Method (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Reroll natural 1s on 2d10 Knowledge (Science), Knowledge (Physics), and Vocation (Researcher) checks (must keep the reroll if not 1).\n\n### Inquisitive Mind (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Roll Knowledge (Investigation) checks with Advantage when searching scenes for hidden physical or digital clues.",
    "recommended_species": [
      "Human (Base)",
      "Alterian",
      "Sigal",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Academics",
      "Investigation",
      "Technology",
      "Science"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Ascendancy (Universities)",
      "Entari Combine (Colleges)"
    ],
    "v6_id": "archetype_the_academic",
    "archetype_number": 85,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Researcher)",
      "Knowledge (History)",
      "Knowledge (Culture)",
      "Knowledge (Computers)",
      "Knowledge (Physics)",
      "Oratory"
    ],
    "signature_features_detail": [
      {
        "name": "Scientific Method",
        "prerequisite": "Intellect 1",
        "benefit": "Reroll natural 1s on 2d10 Knowledge (Science), Knowledge (Physics), and Vocation (Researcher) checks (must keep the reroll if not 1).",
        "notes": "Skill"
      },
      {
        "name": "Inquisitive Mind",
        "prerequisite": "Intellect 1",
        "benefit": "Roll Knowledge (Investigation) checks with Advantage when searching scenes for hidden physical or digital clues.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-architect",
    "name": "The Architect",
    "sphere": "Savants (The Rationals)",
    "summary": "Skilled in the design and upkeep of infrastructure.",
    "flavor": "You design the world. From skyscrapers to space stations, you understand the structures that house civilization. You see the stress points and the hidden flows of energy and people.",
    "quote": "\"Form follows function, but strength is non-negotiable.\"",
    "core_concept": "Builder / Support / Utility",
    "recommended_occupations": [
      "Builder",
      "Scholar"
    ],
    "recommended_origins": [
      "Urban",
      "Industrial",
      "Colony"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "Dracon Dynasty",
      "The Mekan Collective"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Vocation (Architect)",
      "Vocation (Engineer)",
      "Knowledge (Technology)",
      "Knowledge (Physics)"
    ],
    "signature_features": [
      "Macro-Engineering",
      "Coordination"
    ],
    "tactical_role": "Designing bases, identifying structural weaknesses, overseeing construction",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Skilled in the design and upkeep of infrastructure.\n\n*You design the world. From skyscrapers to space stations, you understand the structures that house civilization. You see the stress points and the hidden flows of energy and people.*\n\n_\"Form follows function, but strength is non-negotiable.\"_",
    "keywords": "architect, savant, rational, intellect, strategist, builder, support",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Macro-Engineering",
      "Coordination"
    ],
    "traits": [
      "Macro-Engineering",
      "Coordination"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Architect [Archetype 86 of 100]\n\nSkilled in the design and upkeep of infrastructure.\n\n*You design the world. From skyscrapers to space stations, you understand the structures that house civilization. You see the stress points and the hidden flows of energy and people.*\n\n> *\"Form follows function, but strength is non-negotiable.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Builder / Support / Utility\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Vocation (Architect), Vocation (Engineer), Knowledge (Technology), Knowledge (Physics)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Knowledge (Culture), Knowledge (Logistics), Academics, Vocation (Administrator), Knowledge (Nature)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Macro-Engineering, Coordination\n- **Recommended Occupations:** Builder, Scholar\n- **Recommended Origins:** Urban, Industrial, Colony\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), Dracon Dynasty, The Mekan Collective\n- **Tactical Role:** Designing bases, identifying structural weaknesses, overseeing construction\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Macro-Engineering (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 6, Vocation (Architect or Engineer) 6\n- **Classification:** General\n- **Benefit / Effect:** Halve construction timelines (2x build speed) and reduce structural material Wealth CR by 2 on planetary bases, habitats, and capital hulls.\n\n### Coordination (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** General\n- **Benefit / Effect:** Whenever you or an ally under your direction performs Aid Another, the assisted check gains +3 instead of +2.",
    "full_text": "# The Architect [Archetype 86 of 100]\n\nSkilled in the design and upkeep of infrastructure.\n\n*You design the world. From skyscrapers to space stations, you understand the structures that house civilization. You see the stress points and the hidden flows of energy and people.*\n\n> *\"Form follows function, but strength is non-negotiable.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Builder / Support / Utility\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Vocation (Architect), Vocation (Engineer), Knowledge (Technology), Knowledge (Physics)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Knowledge (Culture), Knowledge (Logistics), Academics, Vocation (Administrator), Knowledge (Nature)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Macro-Engineering, Coordination\n- **Recommended Occupations:** Builder, Scholar\n- **Recommended Origins:** Urban, Industrial, Colony\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), Dracon Dynasty, The Mekan Collective\n- **Tactical Role:** Designing bases, identifying structural weaknesses, overseeing construction\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Macro-Engineering (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 6, Vocation (Architect or Engineer) 6\n- **Classification:** General\n- **Benefit / Effect:** Halve construction timelines (2x build speed) and reduce structural material Wealth CR by 2 on planetary bases, habitats, and capital hulls.\n\n### Coordination (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** General\n- **Benefit / Effect:** Whenever you or an ally under your direction performs Aid Another, the assisted check gains +3 instead of +2.",
    "recommended_species": [
      "Human (Base)",
      "Draconian (Scaled Aeld)",
      "Draconic Human",
      "Android",
      "Cyberform Human"
    ],
    "recommended_skills": [
      "Architect",
      "Engineer",
      "Technology",
      "Physics"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Arcologies)",
      "Dynasty (Fortresses)",
      "Mekan (Megastructures)"
    ],
    "v6_id": "archetype_the_architect",
    "archetype_number": 86,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Computers)",
      "Knowledge (Culture)",
      "Knowledge (Logistics)",
      "Academics",
      "Vocation (Administrator)",
      "Knowledge (Nature)"
    ],
    "signature_features_detail": [
      {
        "name": "Macro-Engineering",
        "prerequisite": "Knowledge (Technology) 6, Vocation (Architect or Engineer) 6",
        "benefit": "Halve construction timelines (2x build speed) and reduce structural material Wealth CR by 2 on planetary bases, habitats, and capital hulls.",
        "notes": "General"
      },
      {
        "name": "Coordination",
        "prerequisite": "Intellect 2",
        "benefit": "Whenever you or an ally under your direction performs Aid Another, the assisted check gains +3 instead of +2.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-archivist",
    "name": "The Archivist",
    "sphere": "Savants (The Rationals)",
    "summary": "Studies history and culture. Provides context and insight into societies and ancient technologies.",
    "flavor": "You remember what the world forgot. You know that history repeats itself, and you know how to break the cycle. Your knowledge of the past is the key to surviving the future.",
    "quote": "\"Those who do not learn from the past are doomed to be eaten by it.\"",
    "core_concept": "Knowledge / Utility",
    "recommended_occupations": [
      "Scholar",
      "Representative"
    ],
    "recommended_origins": [
      "Enlightened",
      "Research",
      "Leisure"
    ],
    "recommended_factions": [
      "The Mekan Collective",
      "Impyrium Dominion",
      "The Alterian Enclave"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Academics",
      "Insight",
      "Knowledge (History)",
      "Knowledge (Culture)"
    ],
    "signature_features": [
      "Historical Scholar",
      "Archivist"
    ],
    "tactical_role": "Solving puzzles, identifying enemy origins, diplomatic context",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Studies history and culture. Provides context and insight into societies and ancient technologies.\n\n*You remember what the world forgot. You know that history repeats itself, and you know how to break the cycle. Your knowledge of the past is the key to surviving the future.*\n\n_\"Those who do not learn from the past are doomed to be eaten by it.\"_",
    "keywords": "archivist, savant, rational, intellect, strategist, knowledge, utility",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Historical Scholar",
      "Archivist"
    ],
    "traits": [
      "Historical Scholar",
      "Archivist"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Archivist [Archetype 83 of 100]\n\nStudies history and culture. Provides context and insight into societies and ancient technologies.\n\n*You remember what the world forgot. You know that history repeats itself, and you know how to break the cycle. Your knowledge of the past is the key to surviving the future.*\n\n> *\"Those who do not learn from the past are doomed to be eaten by it.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Knowledge / Utility\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Academics, Insight, Knowledge (History), Knowledge (Culture)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Archivist), Knowledge (Computers), Knowledge (Language), Knowledge (Religion), Knowledge (Appraisal), Diplomacy\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Historical Scholar, Archivist\n- **Recommended Occupations:** Scholar, Representative\n- **Recommended Origins:** Enlightened, Research, Leisure\n- **Recommended Factions:** The Mekan Collective, Impyrium Dominion, The Alterian Enclave\n- **Tactical Role:** Solving puzzles, identifying enemy origins, diplomatic context\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Historical Scholar (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Knowledge (History) and Knowledge (Culture) checks when recalling ancient empires, fallen colonies, and precursor eras.\n\n### Archivist (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Academics and Vocation (Archivist / Researcher) checks when querying libraries, data-vaults, or historical archives.",
    "full_text": "# The Archivist [Archetype 83 of 100]\n\nStudies history and culture. Provides context and insight into societies and ancient technologies.\n\n*You remember what the world forgot. You know that history repeats itself, and you know how to break the cycle. Your knowledge of the past is the key to surviving the future.*\n\n> *\"Those who do not learn from the past are doomed to be eaten by it.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Knowledge / Utility\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Academics, Insight, Knowledge (History), Knowledge (Culture)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Archivist), Knowledge (Computers), Knowledge (Language), Knowledge (Religion), Knowledge (Appraisal), Diplomacy\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Historical Scholar, Archivist\n- **Recommended Occupations:** Scholar, Representative\n- **Recommended Origins:** Enlightened, Research, Leisure\n- **Recommended Factions:** The Mekan Collective, Impyrium Dominion, The Alterian Enclave\n- **Tactical Role:** Solving puzzles, identifying enemy origins, diplomatic context\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Historical Scholar (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Knowledge (History) and Knowledge (Culture) checks when recalling ancient empires, fallen colonies, and precursor eras.\n\n### Archivist (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Academics and Vocation (Archivist / Researcher) checks when querying libraries, data-vaults, or historical archives.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Alterian",
      "Sigal"
    ],
    "recommended_skills": [
      "Academics",
      "Insight",
      "History",
      "Culture"
    ],
    "recommended_features": [
      "skill-silver-tongue",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Mekan (Memory Banks)",
      "Impyrium (Vaults)"
    ],
    "v6_id": "archetype_the_archivist",
    "archetype_number": 83,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Archivist)",
      "Knowledge (Computers)",
      "Knowledge (Language)",
      "Knowledge (Religion)",
      "Knowledge (Appraisal)",
      "Diplomacy"
    ],
    "signature_features_detail": [
      {
        "name": "Historical Scholar",
        "prerequisite": "Intellect 1",
        "benefit": "+4 to Knowledge (History) and Knowledge (Culture) checks when recalling ancient empires, fallen colonies, and precursor eras.",
        "notes": "Skill"
      },
      {
        "name": "Archivist",
        "prerequisite": "Intellect 1",
        "benefit": "+4 to Academics and Vocation (Archivist / Researcher) checks when querying libraries, data-vaults, or historical archives.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-astromancer",
    "name": "The Astromancer",
    "sphere": "Savants (The Rationals)",
    "summary": "Specializes in the study of celestial objects and phenomena. They provide navigation data and understand the cosmos.",
    "flavor": "You read the stars like a map. You understand the terrifying scale of the cosmos and how to navigate its dangers. When the nav-computer fails, you are the one who guides the ship home.",
    "quote": "\"We are all just stardust. Some of us are just moving faster than others.\"",
    "core_concept": "Expert / Navigator / Science Support",
    "recommended_occupations": [
      "Scholar",
      "Drifter"
    ],
    "recommended_origins": [
      "Research",
      "Spacer",
      "Enlightened"
    ],
    "recommended_factions": [
      "The Alterian Enclave",
      "The Ascendancy",
      "Space Exploration Faction Template"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Academics",
      "Knowledge (Technology)",
      "Knowledge (Science — Astrophysics Specialty)",
      "Alertness"
    ],
    "signature_features": [
      "Celestial Savant",
      "Observational Skills"
    ],
    "tactical_role": "Navigation through anomalies, identifying cosmic threats, operating ship sensors",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Specializes in the study of celestial objects and phenomena. They provide navigation data and understand the cosmos.\n\n*You read the stars like a map. You understand the terrifying scale of the cosmos and how to navigate its dangers. When the nav-computer fails, you are the one who guides the ship home.*\n\n_\"We are all just stardust. Some of us are just moving faster than others.\"_",
    "keywords": "astromancer, savant, rational, intellect, strategist, expert, navigator",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Celestial Savant",
      "Observational Skills"
    ],
    "traits": [
      "Celestial Savant",
      "Observational Skills"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Astromancer [Archetype 79 of 100]\n\nSpecializes in the study of celestial objects and phenomena. They provide navigation data and understand the cosmos.\n\n*You read the stars like a map. You understand the terrifying scale of the cosmos and how to navigate its dangers. When the nav-computer fails, you are the one who guides the ship home.*\n\n> *\"We are all just stardust. Some of us are just moving faster than others.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Expert / Navigator / Science Support\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Academics, Knowledge (Technology), Knowledge (Science — Astrophysics Specialty), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Navigation), Knowledge (Computers), Knowledge (Physics), Insight, Piloting, Vocation (Researcher)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Celestial Savant, Observational Skills\n- **Recommended Occupations:** Scholar, Drifter\n- **Recommended Origins:** Research, Spacer, Enlightened\n- **Recommended Factions:** The Alterian Enclave, The Ascendancy, Space Exploration Faction Template\n- **Tactical Role:** Navigation through anomalies, identifying cosmic threats, operating ship sensors\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Celestial Savant (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1, Knowledge (Navigation) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Plot FTL jump vectors and stellar astrogation solutions in 1 minute instead of 10 minutes (+2 Knowledge [Navigation]).\n\n### Observational Skills (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Alertness 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Alertness checks when scanning horizons, orbital sensors, or long-range optical telemetry.",
    "full_text": "# The Astromancer [Archetype 79 of 100]\n\nSpecializes in the study of celestial objects and phenomena. They provide navigation data and understand the cosmos.\n\n*You read the stars like a map. You understand the terrifying scale of the cosmos and how to navigate its dangers. When the nav-computer fails, you are the one who guides the ship home.*\n\n> *\"We are all just stardust. Some of us are just moving faster than others.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Expert / Navigator / Science Support\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Academics, Knowledge (Technology), Knowledge (Science — Astrophysics Specialty), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Navigation), Knowledge (Computers), Knowledge (Physics), Insight, Piloting, Vocation (Researcher)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Celestial Savant, Observational Skills\n- **Recommended Occupations:** Scholar, Drifter\n- **Recommended Origins:** Research, Spacer, Enlightened\n- **Recommended Factions:** The Alterian Enclave, The Ascendancy, Space Exploration Faction Template\n- **Tactical Role:** Navigation through anomalies, identifying cosmic threats, operating ship sensors\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Celestial Savant (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1, Knowledge (Navigation) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Plot FTL jump vectors and stellar astrogation solutions in 1 minute instead of 10 minutes (+2 Knowledge [Navigation]).\n\n### Observational Skills (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Alertness 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Alertness checks when scanning horizons, orbital sensors, or long-range optical telemetry.",
    "recommended_species": [
      "Human (Base)",
      "Alterian",
      "Sigal"
    ],
    "recommended_skills": [
      "Academics",
      "Technology",
      "Science",
      "Alertness"
    ],
    "recommended_features": [
      "discipline-awakened",
      "discipline-centering",
      "ability-iron-will"
    ],
    "v6_id": "archetype_the_astromancer",
    "archetype_number": 79,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Navigation)",
      "Knowledge (Computers)",
      "Knowledge (Physics)",
      "Insight",
      "Piloting",
      "Vocation (Researcher)"
    ],
    "signature_features_detail": [
      {
        "name": "Celestial Savant",
        "prerequisite": "Intellect 1, Knowledge (Navigation) 1",
        "benefit": "Plot FTL jump vectors and stellar astrogation solutions in 1 minute instead of 10 minutes (+2 Knowledge [Navigation]).",
        "notes": "Skill"
      },
      {
        "name": "Observational Skills",
        "prerequisite": "Wisdom 1, Alertness 1",
        "benefit": "+4 to Alertness checks when scanning horizons, orbital sensors, or long-range optical telemetry.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-biologist",
    "name": "The Biologist",
    "sphere": "Savants (The Rationals)",
    "summary": "The expert on living systems who studies the interaction between species and their environments.",
    "flavor": "You understand the spark of life. You see the connections between the smallest microbe and the largest apex predator. You find solutions where nature provides the blueprint.",
    "quote": "\"Life always finds a way. I'm just here to watch it happen.\"",
    "core_concept": "Science / Utility / Support",
    "recommended_occupations": [
      "Scholar",
      "Specialist"
    ],
    "recommended_origins": [
      "Agricultural",
      "Research",
      "Aquatic"
    ],
    "recommended_factions": [
      "Auluran Clans",
      "The Entari Combine",
      "The Ascendancy"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Medicine)",
      "Knowledge (Science — Biology Specialty)",
      "Knowledge (Nature)",
      "Knowledge (Investigation)"
    ],
    "signature_features": [
      "Scientific Method",
      "Ecological Expertise"
    ],
    "tactical_role": "Identifying alien fauna and flora, treating organic toxins, analyzing biological samples",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The expert on living systems who studies the interaction between species and their environments.\n\n*You understand the spark of life. You see the connections between the smallest microbe and the largest apex predator. You find solutions where nature provides the blueprint.*\n\n_\"Life always finds a way. I'm just here to watch it happen.\"_",
    "keywords": "biologist, savant, rational, intellect, strategist, science, utility",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Scientific Method",
      "Ecological Expertise"
    ],
    "traits": [
      "Scientific Method",
      "Ecological Expertise"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Biologist [Archetype 97 of 100]\n\nThe expert on living systems who studies the interaction between species and their environments.\n\n*You understand the spark of life. You see the connections between the smallest microbe and the largest apex predator. You find solutions where nature provides the blueprint.*\n\n> *\"Life always finds a way. I'm just here to watch it happen.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Science / Utility / Support\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Medicine), Knowledge (Science — Biology Specialty), Knowledge (Nature), Knowledge (Investigation)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Survival), Vocation (Handler), Vocation (Researcher), Vocation (Alchemist), Knowledge (Computers), Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Scientific Method, Ecological Expertise\n- **Recommended Occupations:** Scholar, Specialist\n- **Recommended Origins:** Agricultural, Research, Aquatic\n- **Recommended Factions:** Auluran Clans, The Entari Combine, The Ascendancy\n- **Tactical Role:** Identifying alien fauna and flora, treating organic toxins, analyzing biological samples\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Scientific Method (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Reroll natural 1s on 2d10 Knowledge (Science), Knowledge (Physics), and Vocation (Researcher) checks (must keep the reroll if not 1).\n\n### Ecological Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Science) 1 or Knowledge (Nature) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Automatically identify common venomous, toxic, or predatory flora and fauna on sight (+4 Knowledge [Nature] vs. rare apex xeno-biota).",
    "full_text": "# The Biologist [Archetype 97 of 100]\n\nThe expert on living systems who studies the interaction between species and their environments.\n\n*You understand the spark of life. You see the connections between the smallest microbe and the largest apex predator. You find solutions where nature provides the blueprint.*\n\n> *\"Life always finds a way. I'm just here to watch it happen.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Science / Utility / Support\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Medicine), Knowledge (Science — Biology Specialty), Knowledge (Nature), Knowledge (Investigation)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Survival), Vocation (Handler), Vocation (Researcher), Vocation (Alchemist), Knowledge (Computers), Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Scientific Method, Ecological Expertise\n- **Recommended Occupations:** Scholar, Specialist\n- **Recommended Origins:** Agricultural, Research, Aquatic\n- **Recommended Factions:** Auluran Clans, The Entari Combine, The Ascendancy\n- **Tactical Role:** Identifying alien fauna and flora, treating organic toxins, analyzing biological samples\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Scientific Method (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Reroll natural 1s on 2d10 Knowledge (Science), Knowledge (Physics), and Vocation (Researcher) checks (must keep the reroll if not 1).\n\n### Ecological Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Science) 1 or Knowledge (Nature) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Automatically identify common venomous, toxic, or predatory flora and fauna on sight (+4 Knowledge [Nature] vs. rare apex xeno-biota).",
    "recommended_species": [
      "Human (Base)",
      "Dar (Auluran Hunter)",
      "Vajar (Wilder)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Medicine",
      "Science",
      "Nature",
      "Investigation"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Auluran (Life-Shapers)",
      "Entari Combine (Botanists)"
    ],
    "v6_id": "archetype_the_biologist",
    "archetype_number": 97,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Survival)",
      "Vocation (Handler)",
      "Vocation (Researcher)",
      "Vocation (Alchemist)",
      "Knowledge (Computers)",
      "Alertness"
    ],
    "signature_features_detail": [
      {
        "name": "Scientific Method",
        "prerequisite": "Intellect 1",
        "benefit": "Reroll natural 1s on 2d10 Knowledge (Science), Knowledge (Physics), and Vocation (Researcher) checks (must keep the reroll if not 1).",
        "notes": "Skill"
      },
      {
        "name": "Ecological Expertise",
        "prerequisite": "Knowledge (Science) 1 or Knowledge (Nature) 1",
        "benefit": "Automatically identify common venomous, toxic, or predatory flora and fauna on sight (+4 Knowledge [Nature] vs. rare apex xeno-biota).",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-cryptographer",
    "name": "The Cryptographer",
    "sphere": "Savants (The Rationals)",
    "summary": "An expert in deciphering codes, languages, and hidden messages.",
    "flavor": "You unlock the secrets. No code is unbreakable, no language untranslatable. You find meaning in the chaos, revealing the hidden messages that others cannot see.",
    "quote": "\"Everything is a pattern. I just need to find the key.\"",
    "core_concept": "Intel / Support / Puzzle Solver",
    "recommended_occupations": [
      "Agent",
      "Scholar"
    ],
    "recommended_origins": [
      "Research",
      "Militaristic",
      "Urban"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Mekan Collective",
      "The Ascendancy"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Computers)",
      "Knowledge (Investigation)",
      "Knowledge (Language)",
      "Knowledge (Technology)"
    ],
    "signature_features": [
      "Codebreaker",
      "Analytical Mind"
    ],
    "tactical_role": "Decrypting comms, translating alien languages, solving logic puzzles",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "An expert in deciphering codes, languages, and hidden messages.\n\n*You unlock the secrets. No code is unbreakable, no language untranslatable. You find meaning in the chaos, revealing the hidden messages that others cannot see.*\n\n_\"Everything is a pattern. I just need to find the key.\"_",
    "keywords": "cryptographer, savant, rational, intellect, strategist, intel, support",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Codebreaker",
      "Analytical Mind"
    ],
    "traits": [
      "Codebreaker",
      "Analytical Mind"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Cryptographer [Archetype 87 of 100]\n\nAn expert in deciphering codes, languages, and hidden messages.\n\n*You unlock the secrets. No code is unbreakable, no language untranslatable. You find meaning in the chaos, revealing the hidden messages that others cannot see.*\n\n> *\"Everything is a pattern. I just need to find the key.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Intel / Support / Puzzle Solver\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Computers), Knowledge (Investigation), Knowledge (Language), Knowledge (Technology)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Academics (Mathematics & Logic Specialties), Insight, Vocation (Engineer), Knowledge (History), Knowledge (Culture), Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Codebreaker, Analytical Mind\n- **Recommended Occupations:** Agent, Scholar\n- **Recommended Origins:** Research, Militaristic, Urban\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Mekan Collective, The Ascendancy\n- **Tactical Role:** Decrypting comms, translating alien languages, solving logic puzzles\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Codebreaker (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Computers) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Roll Knowledge (Computers) and Knowledge (Language) decryption checks with Advantage.\n\n### Analytical Mind (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** Skill\n- **Benefit / Effect:** Halve the time required for complex cryptanalysis, data correlation, and research tasks.",
    "full_text": "# The Cryptographer [Archetype 87 of 100]\n\nAn expert in deciphering codes, languages, and hidden messages.\n\n*You unlock the secrets. No code is unbreakable, no language untranslatable. You find meaning in the chaos, revealing the hidden messages that others cannot see.*\n\n> *\"Everything is a pattern. I just need to find the key.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Intel / Support / Puzzle Solver\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Computers), Knowledge (Investigation), Knowledge (Language), Knowledge (Technology)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Academics (Mathematics & Logic Specialties), Insight, Vocation (Engineer), Knowledge (History), Knowledge (Culture), Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Codebreaker, Analytical Mind\n- **Recommended Occupations:** Agent, Scholar\n- **Recommended Origins:** Research, Militaristic, Urban\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Mekan Collective, The Ascendancy\n- **Tactical Role:** Decrypting comms, translating alien languages, solving logic puzzles\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Codebreaker (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Computers) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Roll Knowledge (Computers) and Knowledge (Language) decryption checks with Advantage.\n\n### Analytical Mind (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** Skill\n- **Benefit / Effect:** Halve the time required for complex cryptanalysis, data correlation, and research tasks.",
    "recommended_species": [
      "Human (Base)",
      "Android",
      "Cyberform Human",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Computers",
      "Investigation",
      "Language",
      "Technology"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Encryption)",
      "Mekan (Logic)"
    ],
    "v6_id": "archetype_the_cryptographer",
    "archetype_number": 87,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Academics (Mathematics & Logic Specialties)",
      "Insight",
      "Vocation (Engineer)",
      "Knowledge (History)",
      "Knowledge (Culture)",
      "Alertness"
    ],
    "signature_features_detail": [
      {
        "name": "Codebreaker",
        "prerequisite": "Knowledge (Computers) 6",
        "benefit": "Roll Knowledge (Computers) and Knowledge (Language) decryption checks with Advantage.",
        "notes": "Skill"
      },
      {
        "name": "Analytical Mind",
        "prerequisite": "Intellect 2",
        "benefit": "Halve the time required for complex cryptanalysis, data correlation, and research tasks.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-cyberneticist",
    "name": "The Cyberneticist",
    "sphere": "Savants (The Rationals)",
    "summary": "Specialist in creating, repairing, and modifying cybernetic enhancements.",
    "flavor": "You build better operators. You merge flesh and machine to create something greater than the sum of its parts. You understand the interface between the biological and the technological.",
    "quote": "\"Flesh is weak. Steel is strong. I provide the upgrade.\"",
    "core_concept": "Healer / Crafter / Buffer",
    "recommended_occupations": [
      "Specialist",
      "Builder"
    ],
    "recommended_origins": [
      "Research",
      "Industrial",
      "Urban"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Mekan Collective",
      "The Ascendancy"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Agility",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Medicine)",
      "Knowledge (Technology)",
      "Knowledge (Science — Biology Specialty)",
      "Vocation (Engineer)"
    ],
    "signature_features": [
      "Cybernetic Enhancement",
      "Biomechanical Integration"
    ],
    "tactical_role": "Installing and repairing cybernetics, hacking enemy augments, buffing allies",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Specialist in creating, repairing, and modifying cybernetic enhancements.\n\n*You build better operators. You merge flesh and machine to create something greater than the sum of its parts. You understand the interface between the biological and the technological.*\n\n_\"Flesh is weak. Steel is strong. I provide the upgrade.\"_",
    "keywords": "cyberneticist, savant, rational, intellect, strategist, healer, crafter",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Cybernetic Enhancement",
      "Biomechanical Integration"
    ],
    "traits": [
      "Cybernetic Enhancement",
      "Biomechanical Integration"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Cyberneticist [Archetype 88 of 100]\n\nSpecialist in creating, repairing, and modifying cybernetic enhancements.\n\n*You build better operators. You merge flesh and machine to create something greater than the sum of its parts. You understand the interface between the biological and the technological.*\n\n> *\"Flesh is weak. Steel is strong. I provide the upgrade.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Healer / Crafter / Buffer\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Medicine), Knowledge (Technology), Knowledge (Science — Biology Specialty), Vocation (Engineer)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Vocation (Electrician), Vocation (Mechanic), Academics, Knowledge (Investigation), Insight\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Cybernetic Enhancement, Biomechanical Integration\n- **Recommended Occupations:** Specialist, Builder\n- **Recommended Origins:** Research, Industrial, Urban\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Mekan Collective, The Ascendancy\n- **Tactical Role:** Installing and repairing cybernetics, hacking enemy augments, buffing allies\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Cybernetic Enhancement (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** General\n- **Benefit / Effect:** Reduce hardware acquisition and surgical installation Wealth CR for personal and squad Augmentations by 5 (LAW-13).\n\n### Biomechanical Integration (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** General\n- **Benefit / Effect:** Installed cybernetic implants reduce Augmentation Stigma social/attunement penalties by 2 points and never penalize metaphysical healing received (LAW-13).",
    "full_text": "# The Cyberneticist [Archetype 88 of 100]\n\nSpecialist in creating, repairing, and modifying cybernetic enhancements.\n\n*You build better operators. You merge flesh and machine to create something greater than the sum of its parts. You understand the interface between the biological and the technological.*\n\n> *\"Flesh is weak. Steel is strong. I provide the upgrade.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Healer / Crafter / Buffer\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Medicine), Knowledge (Technology), Knowledge (Science — Biology Specialty), Vocation (Engineer)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Vocation (Electrician), Vocation (Mechanic), Academics, Knowledge (Investigation), Insight\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Cybernetic Enhancement, Biomechanical Integration\n- **Recommended Occupations:** Specialist, Builder\n- **Recommended Origins:** Research, Industrial, Urban\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Mekan Collective, The Ascendancy\n- **Tactical Role:** Installing and repairing cybernetics, hacking enemy augments, buffing allies\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Cybernetic Enhancement (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** General\n- **Benefit / Effect:** Reduce hardware acquisition and surgical installation Wealth CR for personal and squad Augmentations by 5 (LAW-13).\n\n### Biomechanical Integration (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** General\n- **Benefit / Effect:** Installed cybernetic implants reduce Augmentation Stigma social/attunement penalties by 2 points and never penalize metaphysical healing received (LAW-13).",
    "recommended_species": [
      "Human (Base)",
      "Android",
      "Cyberform Human",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Medicine",
      "Technology",
      "Science",
      "Engineer"
    ],
    "recommended_features": [
      "general-lightning-calculator",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Augmentation Clinics)",
      "Mekan (Integration)"
    ],
    "v6_id": "archetype_the_cyberneticist",
    "archetype_number": 88,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Computers)",
      "Vocation (Electrician)",
      "Vocation (Mechanic)",
      "Academics",
      "Knowledge (Investigation)",
      "Insight"
    ],
    "signature_features_detail": [
      {
        "name": "Cybernetic Enhancement",
        "prerequisite": "Knowledge (Technology) 1",
        "benefit": "Reduce hardware acquisition and surgical installation Wealth CR for personal and squad Augmentations by 5 (LAW-13).",
        "notes": "General"
      },
      {
        "name": "Biomechanical Integration",
        "prerequisite": "Knowledge (Technology) 1",
        "benefit": "Installed cybernetic implants reduce Augmentation Stigma social/attunement penalties by 2 points and never penalize metaphysical healing received (LAW-13).",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-decker",
    "name": "The Decker",
    "sphere": "Savants (The Rationals)",
    "summary": "A master of cyberspace who infiltrates networks, manipulates data, and exploits vulnerabilities.",
    "flavor": "You own the network. While they lock the physical doors, you walk through the digital walls. You steal secrets, crash systems, and turn their own security against them without ever drawing a weapon.",
    "quote": "\"Access granted. Now, let's see what you're hiding.\"",
    "core_concept": "Tech / Stealth / Intel",
    "recommended_occupations": [
      "Specialist",
      "Criminal"
    ],
    "recommended_origins": [
      "Urban",
      "Industrial",
      "Research"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Mekan Collective",
      "The Ascendancy"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Agility",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Computers)",
      "Knowledge (Technology)",
      "Knowledge (Investigation)",
      "Stealth"
    ],
    "signature_features": [
      "Cyber Warfare",
      "Digital Ghost"
    ],
    "tactical_role": "Disabling alarms, stealing data, controlling enemy drones and turrets",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A master of cyberspace who infiltrates networks, manipulates data, and exploits vulnerabilities.\n\n*You own the network. While they lock the physical doors, you walk through the digital walls. You steal secrets, crash systems, and turn their own security against them without ever drawing a weapon.*\n\n_\"Access granted. Now, let's see what you're hiding.\"_",
    "keywords": "decker, savant, rational, intellect, strategist, tech, stealth",
    "negative_keywords": "fragile, unarmored, timid, evasive-sniper, heavy-plating",
    "signature_traits": [
      "Cyber Warfare",
      "Digital Ghost"
    ],
    "traits": [
      "Cyber Warfare",
      "Digital Ghost"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Decker [Archetype 82 of 100]\n\nA master of cyberspace who infiltrates networks, manipulates data, and exploits vulnerabilities.\n\n*You own the network. While they lock the physical doors, you walk through the digital walls. You steal secrets, crash systems, and turn their own security against them without ever drawing a weapon.*\n\n> *\"Access granted. Now, let's see what you're hiding.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Tech / Stealth / Intel\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Computers), Knowledge (Technology), Knowledge (Investigation), Stealth\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Engineer), Vocation (Electrician), Streetwise, Bluff, Alertness, Legerdemain\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Cyber Warfare, Digital Ghost\n- **Recommended Occupations:** Specialist, Criminal\n- **Recommended Origins:** Urban, Industrial, Research\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Mekan Collective, The Ascendancy\n- **Tactical Role:** Disabling alarms, stealing data, controlling enemy drones and turrets\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Cyber Warfare (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Computers) 6\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Major Action (60 ft [20 m] or network range, Knowledge [Computers] or Knowledge [Technology] vs. CR 10 + [2 x Target TL]): seize 3-round control of target electronic system, turret, drone, or disable cyber-implant. (See Section III.8; 2 CP for #82 & #43.)\n\n### Digital Ghost (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Computers) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Inflict a -10 penalty on hostile Knowledge (Computers) and trace checks attempting to track your network signature.",
    "full_text": "# The Decker [Archetype 82 of 100]\n\nA master of cyberspace who infiltrates networks, manipulates data, and exploits vulnerabilities.\n\n*You own the network. While they lock the physical doors, you walk through the digital walls. You steal secrets, crash systems, and turn their own security against them without ever drawing a weapon.*\n\n> *\"Access granted. Now, let's see what you're hiding.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Tech / Stealth / Intel\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Computers), Knowledge (Technology), Knowledge (Investigation), Stealth\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Engineer), Vocation (Electrician), Streetwise, Bluff, Alertness, Legerdemain\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Cyber Warfare, Digital Ghost\n- **Recommended Occupations:** Specialist, Criminal\n- **Recommended Origins:** Urban, Industrial, Research\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Mekan Collective, The Ascendancy\n- **Tactical Role:** Disabling alarms, stealing data, controlling enemy drones and turrets\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Cyber Warfare (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Computers) 6\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Major Action (60 ft [20 m] or network range, Knowledge [Computers] or Knowledge [Technology] vs. CR 10 + [2 x Target TL]): seize 3-round control of target electronic system, turret, drone, or disable cyber-implant. (See Section III.8; 2 CP for #82 & #43.)\n\n### Digital Ghost (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Computers) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Inflict a -10 penalty on hostile Knowledge (Computers) and trace checks attempting to track your network signature.",
    "recommended_species": [
      "Human (Base)",
      "Android",
      "Cyberform Human",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Computers",
      "Technology",
      "Investigation",
      "Stealth"
    ],
    "recommended_features": [
      "skill-stealthy",
      "special-darksight",
      "general-lightning-calculator"
    ],
    "faction_subdivisions": [
      "Syndicate (The Grid)",
      "Mekan (The Code)"
    ],
    "v6_id": "archetype_the_decker",
    "archetype_number": 82,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Engineer)",
      "Vocation (Electrician)",
      "Streetwise",
      "Bluff",
      "Alertness",
      "Legerdemain"
    ],
    "signature_features_detail": [
      {
        "name": "Cyber Warfare",
        "prerequisite": "Knowledge (Computers) 6",
        "benefit": "1 Major Action (60 ft [20 m] or network range, Knowledge [Computers] or Knowledge [Technology] vs. CR 10 + [2 x Target TL]): seize 3-round control of target electronic system, turret, drone, or disable cyber-implant. (See Section III.8; 2 CP for #82 & #43.)",
        "notes": "Combat"
      },
      {
        "name": "Digital Ghost",
        "prerequisite": "Knowledge (Computers) 1",
        "benefit": "Inflict a -10 penalty on hostile Knowledge (Computers) and trace checks attempting to track your network signature.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-detective",
    "name": "The Detective",
    "sphere": "Savants (The Rationals)",
    "summary": "Relentless detective who uncovers conspiracies and brings criminals to justice.",
    "flavor": "You find the truth. You don't stop until the puzzle is solved and the guilty are exposed. You notice the details that others miss, following the trail wherever it leads.",
    "quote": "\"Everyone has a secret. I just have to find the loose thread.\"",
    "core_concept": "Investigation / Perception",
    "recommended_occupations": [
      "Agent",
      "Citizen"
    ],
    "recommended_origins": [
      "Urban",
      "Colony",
      "Hostile"
    ],
    "recommended_factions": [
      "Coalition of Independent Worlds",
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Entari Combine"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Investigation)",
      "Insight",
      "Stealth",
      "Streetwise"
    ],
    "signature_features": [
      "Keen Observer",
      "Unwavering Determination"
    ],
    "tactical_role": "Uncovering conspiracies, solving mysteries, tracking targets in cities",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Relentless detective who uncovers conspiracies and brings criminals to justice.\n\n*You find the truth. You don't stop until the puzzle is solved and the guilty are exposed. You notice the details that others miss, following the trail wherever it leads.*\n\n_\"Everyone has a secret. I just have to find the loose thread.\"_",
    "keywords": "detective, savant, rational, intellect, strategist, investigation, perception",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Keen Observer",
      "Unwavering Determination"
    ],
    "traits": [
      "Keen Observer",
      "Unwavering Determination"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Detective [Archetype 84 of 100]\n\nRelentless detective who uncovers conspiracies and brings criminals to justice.\n\n*You find the truth. You don't stop until the puzzle is solved and the guilty are exposed. You notice the details that others miss, following the trail wherever it leads.*\n\n> *\"Everyone has a secret. I just have to find the loose thread.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Investigation / Perception\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Investigation), Insight, Stealth, Streetwise\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Alertness, Knowledge (Culture — Law Specialty), Knowledge (Computers), Vocation (Constable), Intimidate, Bluff\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Keen Observer, Unwavering Determination\n- **Recommended Occupations:** Agent, Citizen\n- **Recommended Origins:** Urban, Colony, Hostile\n- **Recommended Factions:** Coalition of Independent Worlds, Incorporated Planetary Syndication (The Syndicate), The Entari Combine\n- **Tactical Role:** Uncovering conspiracies, solving mysteries, tracking targets in cities\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Keen Observer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Alertness 1\n- **Classification:** Skill\n- **Benefit / Effect:** +2 to Alertness and Knowledge (Investigation) checks; may Take 10 on Alertness and Knowledge (Investigation) scene-sweeps even under time pressure. (Recommended for #35 & #84.)\n\n### Unwavering Determination (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1 or Wisdom 1\n- **Classification:** General\n- **Benefit / Effect:** Ignore check penalties from the first stage of Fatigue while conducting research, medical surgery, decryption, or extended technical watches.",
    "full_text": "# The Detective [Archetype 84 of 100]\n\nRelentless detective who uncovers conspiracies and brings criminals to justice.\n\n*You find the truth. You don't stop until the puzzle is solved and the guilty are exposed. You notice the details that others miss, following the trail wherever it leads.*\n\n> *\"Everyone has a secret. I just have to find the loose thread.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Investigation / Perception\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Investigation), Insight, Stealth, Streetwise\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Alertness, Knowledge (Culture — Law Specialty), Knowledge (Computers), Vocation (Constable), Intimidate, Bluff\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Keen Observer, Unwavering Determination\n- **Recommended Occupations:** Agent, Citizen\n- **Recommended Origins:** Urban, Colony, Hostile\n- **Recommended Factions:** Coalition of Independent Worlds, Incorporated Planetary Syndication (The Syndicate), The Entari Combine\n- **Tactical Role:** Uncovering conspiracies, solving mysteries, tracking targets in cities\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Keen Observer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Wisdom 1, Alertness 1\n- **Classification:** Skill\n- **Benefit / Effect:** +2 to Alertness and Knowledge (Investigation) checks; may Take 10 on Alertness and Knowledge (Investigation) scene-sweeps even under time pressure. (Recommended for #35 & #84.)\n\n### Unwavering Determination (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1 or Wisdom 1\n- **Classification:** General\n- **Benefit / Effect:** Ignore check penalties from the first stage of Fatigue while conducting research, medical surgery, decryption, or extended technical watches.",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Investigation",
      "Insight",
      "Stealth",
      "Streetwise"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Coalition (Marshals)",
      "Syndicate (PIs)"
    ],
    "v6_id": "archetype_the_detective",
    "archetype_number": 84,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Alertness",
      "Knowledge (Culture — Law Specialty)",
      "Knowledge (Computers)",
      "Vocation (Constable)",
      "Intimidate",
      "Bluff"
    ],
    "signature_features_detail": [
      {
        "name": "Keen Observer",
        "prerequisite": "Wisdom 1, Alertness 1",
        "benefit": "+2 to Alertness and Knowledge (Investigation) checks; may Take 10 on Alertness and Knowledge (Investigation) scene-sweeps even under time pressure. (Recommended for #35 & #84.)",
        "notes": "Skill"
      },
      {
        "name": "Unwavering Determination",
        "prerequisite": "Intellect 1 or Wisdom 1",
        "benefit": "Ignore check penalties from the first stage of Fatigue while conducting research, medical surgery, decryption, or extended technical watches.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-forensic-pathologist",
    "name": "The Forensic Pathologist",
    "sphere": "Savants (The Rationals)",
    "summary": "An expert in determining cause of death and analyzing biological evidence.",
    "flavor": "The dead speak to you. You read the story of their final moments in their wounds and chemistry. You find the truth that the living try to hide.",
    "quote": "\"The body never lies.\"",
    "core_concept": "Investigation / Science / Intel",
    "recommended_occupations": [
      "Specialist",
      "Agent"
    ],
    "recommended_origins": [
      "Research",
      "Urban",
      "Colony"
    ],
    "recommended_factions": [
      "The Entari Combine",
      "Incorporated Planetary Syndication (The Syndicate)",
      "Coalition of Independent Worlds"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Medicine)",
      "Knowledge (Investigation)",
      "Knowledge (Science — Biology Specialty)",
      "Alertness"
    ],
    "signature_features": [
      "Forensic Analysis",
      "Medical Expertise"
    ],
    "tactical_role": "Solving murders, identifying toxins and diseases, analyzing biological threats",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "An expert in determining cause of death and analyzing biological evidence.\n\n*The dead speak to you. You read the story of their final moments in their wounds and chemistry. You find the truth that the living try to hide.*\n\n_\"The body never lies.\"_",
    "keywords": "forensic pathologist, savant, rational, intellect, strategist, investigation, science",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Forensic Analysis",
      "Medical Expertise"
    ],
    "traits": [
      "Forensic Analysis",
      "Medical Expertise"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Forensic Pathologist [Archetype 89 of 100]\n\nAn expert in determining cause of death and analyzing biological evidence.\n\n*The dead speak to you. You read the story of their final moments in their wounds and chemistry. You find the truth that the living try to hide.*\n\n> *\"The body never lies.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Investigation / Science / Intel\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Medicine), Knowledge (Investigation), Knowledge (Science — Biology Specialty), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Insight, Knowledge (Computers), Vocation (Researcher), Vocation (Alchemist), Knowledge (Culture — Law Specialty), Academics\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Forensic Analysis, Medical Expertise\n- **Recommended Occupations:** Specialist, Agent\n- **Recommended Origins:** Research, Urban, Colony\n- **Recommended Factions:** The Entari Combine, Incorporated Planetary Syndication (The Syndicate), Coalition of Independent Worlds\n- **Tactical Role:** Solving murders, identifying toxins and diseases, analyzing biological threats\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Forensic Analysis (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Medicine) 1 or Knowledge (Science) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Reconstruct exact cause of death, weapon/energy signature, and timeline from biological or physical remains (+4 Knowledge [Medicine] & Knowledge [Investigation] autopsies).\n\n### Medical Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Medicine) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Perform surgical trauma care (CR 15 Knowledge [Medicine]) to treat critical injuries and Disabled limbs in the field using a portable surgical kit without a dedicated medbay (LAW-10).",
    "full_text": "# The Forensic Pathologist [Archetype 89 of 100]\n\nAn expert in determining cause of death and analyzing biological evidence.\n\n*The dead speak to you. You read the story of their final moments in their wounds and chemistry. You find the truth that the living try to hide.*\n\n> *\"The body never lies.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Investigation / Science / Intel\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Medicine), Knowledge (Investigation), Knowledge (Science — Biology Specialty), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Insight, Knowledge (Computers), Vocation (Researcher), Vocation (Alchemist), Knowledge (Culture — Law Specialty), Academics\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Forensic Analysis, Medical Expertise\n- **Recommended Occupations:** Specialist, Agent\n- **Recommended Origins:** Research, Urban, Colony\n- **Recommended Factions:** The Entari Combine, Incorporated Planetary Syndication (The Syndicate), Coalition of Independent Worlds\n- **Tactical Role:** Solving murders, identifying toxins and diseases, analyzing biological threats\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Forensic Analysis (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Medicine) 1 or Knowledge (Science) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Reconstruct exact cause of death, weapon/energy signature, and timeline from biological or physical remains (+4 Knowledge [Medicine] & Knowledge [Investigation] autopsies).\n\n### Medical Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Medicine) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Perform surgical trauma care (CR 15 Knowledge [Medicine]) to treat critical injuries and Disabled limbs in the field using a portable surgical kit without a dedicated medbay (LAW-10).",
    "recommended_species": [
      "Human (Base)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Medicine",
      "Investigation",
      "Science",
      "Alertness"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Entari Combine (Justice)",
      "Syndicate (Internal Affairs)"
    ],
    "v6_id": "archetype_the_forensic_pathologist",
    "archetype_number": 89,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Insight",
      "Knowledge (Computers)",
      "Vocation (Researcher)",
      "Vocation (Alchemist)",
      "Knowledge (Culture — Law Specialty)",
      "Academics"
    ],
    "signature_features_detail": [
      {
        "name": "Forensic Analysis",
        "prerequisite": "Knowledge (Medicine) 1 or Knowledge (Science) 1",
        "benefit": "Reconstruct exact cause of death, weapon/energy signature, and timeline from biological or physical remains (+4 Knowledge [Medicine] & Knowledge [Investigation] autopsies).",
        "notes": "Skill"
      },
      {
        "name": "Medical Expertise",
        "prerequisite": "Knowledge (Medicine) 6",
        "benefit": "Perform surgical trauma care (CR 15 Knowledge [Medicine]) to treat critical injuries and Disabled limbs in the field using a portable surgical kit without a dedicated medbay (LAW-10).",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-geneticist",
    "name": "The Geneticist",
    "sphere": "Savants (The Rationals)",
    "summary": "Applies genetic engineering and biotechnology to create innovative tools, medicines, and biological constructs.",
    "flavor": "You design life. You see biology not as destiny, but as a canvas. You cure the incurable, enhance the weak, and grow solutions to problems that machines cannot solve.",
    "quote": "\"Evolution is too slow. I prefer immediate results.\"",
    "core_concept": "Healer / Crafter / Bio-Shaper",
    "recommended_occupations": [
      "Specialist",
      "Scholar"
    ],
    "recommended_origins": [
      "Research",
      "Agricultural",
      "Enlightened"
    ],
    "recommended_factions": [
      "Auluran Clans",
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Ascendancy"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Science — Genetics & Biology Specialties)",
      "Knowledge (Medicine)",
      "Knowledge (Technology)",
      "Knowledge (Nature)"
    ],
    "signature_features": [
      "Biotechnologist",
      "Adaptive Engineering"
    ],
    "tactical_role": "Healing, engineering biological enhancements, identifying xeno-threats",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Applies genetic engineering and biotechnology to create innovative tools, medicines, and biological constructs.\n\n*You design life. You see biology not as destiny, but as a canvas. You cure the incurable, enhance the weak, and grow solutions to problems that machines cannot solve.*\n\n_\"Evolution is too slow. I prefer immediate results.\"_",
    "keywords": "geneticist, savant, rational, intellect, strategist, healer, crafter",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Biotechnologist",
      "Adaptive Engineering"
    ],
    "traits": [
      "Biotechnologist",
      "Adaptive Engineering"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Geneticist [Archetype 80 of 100]\n\nApplies genetic engineering and biotechnology to create innovative tools, medicines, and biological constructs.\n\n*You design life. You see biology not as destiny, but as a canvas. You cure the incurable, enhance the weak, and grow solutions to problems that machines cannot solve.*\n\n> *\"Evolution is too slow. I prefer immediate results.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Healer / Crafter / Bio-Shaper\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Science — Genetics & Biology Specialties), Knowledge (Medicine), Knowledge (Technology), Knowledge (Nature)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Vocation (Researcher), Vocation (Alchemist), Knowledge (Investigation), Academics, Vocation (Handler)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Biotechnologist, Adaptive Engineering\n- **Recommended Occupations:** Specialist, Scholar\n- **Recommended Origins:** Research, Agricultural, Enlightened\n- **Recommended Factions:** Auluran Clans, Incorporated Planetary Syndication (The Syndicate), The Ascendancy\n- **Tactical Role:** Healing, engineering biological enhancements, identifying xeno-threats\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Biotechnologist (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 6 or Knowledge (Science) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Graft and maintain living biotech hardware; gain +2 on CR 20+ Knowledge (Medicine) and Knowledge (Science) genetic/bioware checks.\n\n### Adaptive Engineering (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 6\n- **Classification:** Skill\n- **Benefit / Effect:** 1 Major Action: recalibrate an energy or modular weapon's emitter to swap its damage subtype among known TL-compatible modes (Thermal, Cryo, Electrical, Photonic) for 1 scene.",
    "full_text": "# The Geneticist [Archetype 80 of 100]\n\nApplies genetic engineering and biotechnology to create innovative tools, medicines, and biological constructs.\n\n*You design life. You see biology not as destiny, but as a canvas. You cure the incurable, enhance the weak, and grow solutions to problems that machines cannot solve.*\n\n> *\"Evolution is too slow. I prefer immediate results.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Healer / Crafter / Bio-Shaper\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Science — Genetics & Biology Specialties), Knowledge (Medicine), Knowledge (Technology), Knowledge (Nature)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Vocation (Researcher), Vocation (Alchemist), Knowledge (Investigation), Academics, Vocation (Handler)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Biotechnologist, Adaptive Engineering\n- **Recommended Occupations:** Specialist, Scholar\n- **Recommended Origins:** Research, Agricultural, Enlightened\n- **Recommended Factions:** Auluran Clans, Incorporated Planetary Syndication (The Syndicate), The Ascendancy\n- **Tactical Role:** Healing, engineering biological enhancements, identifying xeno-threats\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Biotechnologist (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 6 or Knowledge (Science) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Graft and maintain living biotech hardware; gain +2 on CR 20+ Knowledge (Medicine) and Knowledge (Science) genetic/bioware checks.\n\n### Adaptive Engineering (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 6\n- **Classification:** Skill\n- **Benefit / Effect:** 1 Major Action: recalibrate an energy or modular weapon's emitter to swap its damage subtype among known TL-compatible modes (Thermal, Cryo, Electrical, Photonic) for 1 scene.",
    "recommended_species": [
      "Human (Base)",
      "Dar (Auluran Hunter)",
      "Vajar (Wilder)",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Science",
      "Medicine",
      "Technology",
      "Nature"
    ],
    "recommended_features": [
      "skill-biotechnologist",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Auluran (Bio-Shapers)",
      "Syndicate (Augmenters)"
    ],
    "v6_id": "archetype_the_geneticist",
    "archetype_number": 80,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Computers)",
      "Vocation (Researcher)",
      "Vocation (Alchemist)",
      "Knowledge (Investigation)",
      "Academics",
      "Vocation (Handler)"
    ],
    "signature_features_detail": [
      {
        "name": "Biotechnologist",
        "prerequisite": "Knowledge (Technology) 6 or Knowledge (Science) 6",
        "benefit": "Graft and maintain living biotech hardware; gain +2 on CR 20+ Knowledge (Medicine) and Knowledge (Science) genetic/bioware checks.",
        "notes": "Skill"
      },
      {
        "name": "Adaptive Engineering",
        "prerequisite": "Knowledge (Technology) 6",
        "benefit": "1 Major Action: recalibrate an energy or modular weapon's emitter to swap its damage subtype among known TL-compatible modes (Thermal, Cryo, Electrical, Photonic) for 1 scene.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-linguist",
    "name": "The Linguist",
    "sphere": "Savants (The Rationals)",
    "summary": "The master of communication who deciphers the languages of the galaxy to enable cooperation or manipulation.",
    "flavor": "You are the key to understanding. You translate the inscrutable and find the meaning hidden in alien noise. You know that the right word is often more powerful than the largest railgun.",
    "quote": "\"Language is the first weapon. And the first shield.\"",
    "core_concept": "Intel / Face / Support",
    "recommended_occupations": [
      "Scholar",
      "Representative"
    ],
    "recommended_origins": [
      "Urban",
      "Research",
      "Spacer"
    ],
    "recommended_factions": [
      "The Entari Combine",
      "The Alterian Enclave",
      "The Ascendancy"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Charisma",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Language)",
      "Diplomacy",
      "Insight",
      "Knowledge (History)"
    ],
    "signature_features": [
      "Polyglot",
      "Cultural Interpreter"
    ],
    "tactical_role": "Translating alien documents and comms, mediating first contact, deciphering codes",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The master of communication who deciphers the languages of the galaxy to enable cooperation or manipulation.\n\n*You are the key to understanding. You translate the inscrutable and find the meaning hidden in alien noise. You know that the right word is often more powerful than the largest railgun.*\n\n_\"Language is the first weapon. And the first shield.\"_",
    "keywords": "linguist, savant, rational, intellect, strategist, intel, face",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Polyglot",
      "Cultural Interpreter"
    ],
    "traits": [
      "Polyglot",
      "Cultural Interpreter"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Linguist [Archetype 99 of 100]\n\nThe master of communication who deciphers the languages of the galaxy to enable cooperation or manipulation.\n\n*You are the key to understanding. You translate the inscrutable and find the meaning hidden in alien noise. You know that the right word is often more powerful than the largest railgun.*\n\n> *\"Language is the first weapon. And the first shield.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Intel / Face / Support\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Language), Diplomacy, Insight, Knowledge (History)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Culture), Academics, Oratory, Vocation (Ambassador), Knowledge (Investigation), Bluff\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Polyglot, Cultural Interpreter\n- **Recommended Occupations:** Scholar, Representative\n- **Recommended Origins:** Urban, Research, Spacer\n- **Recommended Factions:** The Entari Combine, The Alterian Enclave, The Ascendancy\n- **Tactical Role:** Translating alien documents and comms, mediating first contact, deciphering codes\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Polyglot (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** General\n- **Benefit / Effect:** Gain permanent fluency in Intellect Modifier (minimum 2) additional languages at acquisition, plus +2 to Knowledge (Language) checks.\n\n### Cultural Interpreter (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Skill\n- **Benefit / Effect:** Communicate basic intent, trade terms, and hazard warnings across unknown language barriers via CR 12 Insight or Knowledge (Culture).",
    "full_text": "# The Linguist [Archetype 99 of 100]\n\nThe master of communication who deciphers the languages of the galaxy to enable cooperation or manipulation.\n\n*You are the key to understanding. You translate the inscrutable and find the meaning hidden in alien noise. You know that the right word is often more powerful than the largest railgun.*\n\n> *\"Language is the first weapon. And the first shield.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Intel / Face / Support\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Language), Diplomacy, Insight, Knowledge (History)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Culture), Academics, Oratory, Vocation (Ambassador), Knowledge (Investigation), Bluff\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Polyglot, Cultural Interpreter\n- **Recommended Occupations:** Scholar, Representative\n- **Recommended Origins:** Urban, Research, Spacer\n- **Recommended Factions:** The Entari Combine, The Alterian Enclave, The Ascendancy\n- **Tactical Role:** Translating alien documents and comms, mediating first contact, deciphering codes\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Polyglot (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** General\n- **Benefit / Effect:** Gain permanent fluency in Intellect Modifier (minimum 2) additional languages at acquisition, plus +2 to Knowledge (Language) checks.\n\n### Cultural Interpreter (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** Skill\n- **Benefit / Effect:** Communicate basic intent, trade terms, and hazard warnings across unknown language barriers via CR 12 Insight or Knowledge (Culture).",
    "recommended_species": [
      "Human (Base)",
      "Alterian",
      "Sigal",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Language",
      "Diplomacy",
      "Insight",
      "History"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Entari Combine (Translators)"
    ],
    "v6_id": "archetype_the_linguist",
    "archetype_number": 99,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Culture)",
      "Academics",
      "Oratory",
      "Vocation (Ambassador)",
      "Knowledge (Investigation)",
      "Bluff"
    ],
    "signature_features_detail": [
      {
        "name": "Polyglot",
        "prerequisite": "Intellect 1",
        "benefit": "Gain permanent fluency in Intellect Modifier (minimum 2) additional languages at acquisition, plus +2 to Knowledge (Language) checks.",
        "notes": "General"
      },
      {
        "name": "Cultural Interpreter",
        "prerequisite": "Charisma 1",
        "benefit": "Communicate basic intent, trade terms, and hazard warnings across unknown language barriers via CR 12 Insight or Knowledge (Culture).",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-magus",
    "name": "The Magus",
    "sphere": "Savants (The Rationals)",
    "summary": "A master of arcane metaphysics, manipulating subtle energies to cast powerful invocations through intricate gestures and rituals.",
    "flavor": "You hack reality. You have studied the underlying code of the universe and learned to rewrite it with a gesture. Fire, gravity, and time are just variables for you to manipulate.",
    "quote": "\"Physics is just a suggestion I choose to ignore.\"",
    "core_concept": "Artillery / Utility / Glass Cannon",
    "recommended_occupations": [
      "Adept",
      "Scholar"
    ],
    "recommended_origins": [
      "Enlightened",
      "Research",
      "Urban"
    ],
    "recommended_factions": [
      "The Alterian Enclave",
      "Dracon Dynasty",
      "Auluran Clans"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Stamina",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Alertness",
      "Attune",
      "Discipline: Energy",
      "Discipline: Dimension"
    ],
    "signature_features": [
      "Arcane Mastery",
      "Spell Weaving"
    ],
    "tactical_role": "Area damage, battlefield control, utility casting",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A master of arcane metaphysics, manipulating subtle energies to cast powerful invocations through intricate gestures and rituals.\n\n*You hack reality. You have studied the underlying code of the universe and learned to rewrite it with a gesture. Fire, gravity, and time are just variables for you to manipulate.*\n\n_\"Physics is just a suggestion I choose to ignore.\"_",
    "keywords": "magus, savant, rational, intellect, strategist, artillery, utility",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Arcane Mastery",
      "Spell Weaving"
    ],
    "traits": [
      "Arcane Mastery",
      "Spell Weaving"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Magus [Archetype 78 of 100]\n\nA master of arcane metaphysics, manipulating subtle energies to cast powerful invocations through intricate gestures and rituals.\n\n*You hack reality. You have studied the underlying code of the universe and learned to rewrite it with a gesture. Fire, gravity, and time are just variables for you to manipulate.*\n\n> *\"Physics is just a suggestion I choose to ignore.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Artillery / Utility / Glass Cannon\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Alertness, Attune, Discipline: Energy, Discipline: Dimension\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Metaphysics), Insight, Knowledge (Culture), Vocation (Researcher), Academics, Knowledge (History)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Arcane Mastery, Spell Weaving\n- **Recommended Occupations:** Adept, Scholar\n- **Recommended Origins:** Enlightened, Research, Urban\n- **Recommended Factions:** The Alterian Enclave, Dracon Dynasty, Auluran Clans\n- **Tactical Role:** Area damage, battlefield control, utility casting\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Arcane Mastery (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** Voluntarily take -2 on your Attune check when casting an Invocation to 2x its range, expand its AoE by +15 ft (5 m), or transmute its energy/kinetic damage subtype. (See Section III.9 Arcane Weaving.)\n\n### Spell Weaving (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2, Attune 6\n- **Classification:** Special\n- **Benefit / Effect:** Spend +1 Essence (0 KP per LAW-20) to weave 2 known Novice-stage (Rank 1–5 base CR) Invocations into a single 1 Major Action cast (-2 to both Attune checks).",
    "full_text": "# The Magus [Archetype 78 of 100]\n\nA master of arcane metaphysics, manipulating subtle energies to cast powerful invocations through intricate gestures and rituals.\n\n*You hack reality. You have studied the underlying code of the universe and learned to rewrite it with a gesture. Fire, gravity, and time are just variables for you to manipulate.*\n\n> *\"Physics is just a suggestion I choose to ignore.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Artillery / Utility / Glass Cannon\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Alertness, Attune, Discipline: Energy, Discipline: Dimension\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Metaphysics), Insight, Knowledge (Culture), Vocation (Researcher), Academics, Knowledge (History)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Arcane Mastery, Spell Weaving\n- **Recommended Occupations:** Adept, Scholar\n- **Recommended Origins:** Enlightened, Research, Urban\n- **Recommended Factions:** The Alterian Enclave, Dracon Dynasty, Auluran Clans\n- **Tactical Role:** Area damage, battlefield control, utility casting\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Arcane Mastery (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1, Awakened\n- **Classification:** Special\n- **Benefit / Effect:** Voluntarily take -2 on your Attune check when casting an Invocation to 2x its range, expand its AoE by +15 ft (5 m), or transmute its energy/kinetic damage subtype. (See Section III.9 Arcane Weaving.)\n\n### Spell Weaving (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2, Attune 6\n- **Classification:** Special\n- **Benefit / Effect:** Spend +1 Essence (0 KP per LAW-20) to weave 2 known Novice-stage (Rank 1–5 base CR) Invocations into a single 1 Major Action cast (-2 to both Attune checks).",
    "recommended_species": [
      "Human (Base)",
      "Alterian",
      "Sigal",
      "Draconian (Scaled Aeld)",
      "Draconic Human"
    ],
    "recommended_skills": [
      "Alertness",
      "Attune",
      "Metaphysics"
    ],
    "recommended_features": [
      "discipline-awakened",
      "discipline-centering",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Alterian Enclave (Arcanists)",
      "Dracon Dynasty (Sorcerers)",
      "Auluran (Shamans)"
    ],
    "v6_id": "archetype_the_magus",
    "archetype_number": 78,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Metaphysics)",
      "Insight",
      "Knowledge (Culture)",
      "Vocation (Researcher)",
      "Academics",
      "Knowledge (History)"
    ],
    "signature_features_detail": [
      {
        "name": "Arcane Mastery",
        "prerequisite": "Intellect 1, Awakened",
        "benefit": "Voluntarily take -2 on your Attune check when casting an Invocation to 2x its range, expand its AoE by +15 ft (5 m), or transmute its energy/kinetic damage subtype. (See Section III.9 Arcane Weaving.)",
        "notes": "Special"
      },
      {
        "name": "Spell Weaving",
        "prerequisite": "Intellect 2, Attune 6",
        "benefit": "Spend +1 Essence (0 KP per LAW-20) to weave 2 known Novice-stage (Rank 1–5 base CR) Invocations into a single 1 Major Action cast (-2 to both Attune checks).",
        "notes": "Special"
      }
    ]
  },
  {
    "id": "archetype-maker",
    "name": "The Maker",
    "sphere": "Savants (The Rationals)",
    "summary": "A brilliant inventor and technician who develops and maintains advanced technology. Skilled in hardware and software.",
    "flavor": "You build the future. If it's broken, you fix it; if it doesn't exist, you invent it. You keep the ship flying, the guns firing, and the lights on when the universe tries to turn them off.",
    "quote": "\"Give me a wrench and five minutes. I'll make it work.\"",
    "core_concept": "Utility / Support / Repair",
    "recommended_occupations": [
      "Builder",
      "Specialist"
    ],
    "recommended_origins": [
      "Industrial",
      "Urban",
      "Research"
    ],
    "recommended_factions": [
      "The Mekan Collective",
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Ascendancy"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Agility",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Technology)",
      "Vocation (Engineer)",
      "Vocation (Mechanic)",
      "Vocation (Electrician)"
    ],
    "signature_features": [
      "Master Builder",
      "Technical Aptitude"
    ],
    "tactical_role": "Fixing the ship or vehicle, building defenses, analyzing enemy tech",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A brilliant inventor and technician who develops and maintains advanced technology. Skilled in hardware and software.\n\n*You build the future. If it's broken, you fix it; if it doesn't exist, you invent it. You keep the ship flying, the guns firing, and the lights on when the universe tries to turn them off.*\n\n_\"Give me a wrench and five minutes. I'll make it work.\"_",
    "keywords": "maker, savant, rational, intellect, strategist, utility, support",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Master Builder",
      "Technical Aptitude"
    ],
    "traits": [
      "Master Builder",
      "Technical Aptitude"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Maker [Archetype 81 of 100]\n\nA brilliant inventor and technician who develops and maintains advanced technology. Skilled in hardware and software.\n\n*You build the future. If it's broken, you fix it; if it doesn't exist, you invent it. You keep the ship flying, the guns firing, and the lights on when the universe tries to turn them off.*\n\n> *\"Give me a wrench and five minutes. I'll make it work.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Utility / Support / Repair\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Vocation (Engineer), Vocation (Mechanic), Vocation (Electrician)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Vocation (Artificer), Legerdemain, Vocation (Armorer), Vocation (Weaponsmith), Knowledge (Physics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Master Builder, Technical Aptitude\n- **Recommended Occupations:** Builder, Specialist\n- **Recommended Origins:** Industrial, Urban, Research\n- **Recommended Factions:** The Mekan Collective, Incorporated Planetary Syndication (The Syndicate), The Ascendancy\n- **Tactical Role:** Fixing the ship or vehicle, building defenses, analyzing enemy tech\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Master Builder (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1, Vocation (Engineer) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Complete field fabrication, jury-rigging, and mechanical repairs at 3x standard speed; deploy a stowed utility or recon drone as 1 Minor Action.\n\n### Technical Aptitude (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 on Vocation (Engineer) and Vocation (Mechanic) checks to repair hull breaches, bulkheads, and shipboard grids.",
    "full_text": "# The Maker [Archetype 81 of 100]\n\nA brilliant inventor and technician who develops and maintains advanced technology. Skilled in hardware and software.\n\n*You build the future. If it's broken, you fix it; if it doesn't exist, you invent it. You keep the ship flying, the guns firing, and the lights on when the universe tries to turn them off.*\n\n> *\"Give me a wrench and five minutes. I'll make it work.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Utility / Support / Repair\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Vocation (Engineer), Vocation (Mechanic), Vocation (Electrician)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Vocation (Artificer), Legerdemain, Vocation (Armorer), Vocation (Weaponsmith), Knowledge (Physics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Master Builder, Technical Aptitude\n- **Recommended Occupations:** Builder, Specialist\n- **Recommended Origins:** Industrial, Urban, Research\n- **Recommended Factions:** The Mekan Collective, Incorporated Planetary Syndication (The Syndicate), The Ascendancy\n- **Tactical Role:** Fixing the ship or vehicle, building defenses, analyzing enemy tech\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Master Builder (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1, Vocation (Engineer) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Complete field fabrication, jury-rigging, and mechanical repairs at 3x standard speed; deploy a stowed utility or recon drone as 1 Minor Action.\n\n### Technical Aptitude (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 on Vocation (Engineer) and Vocation (Mechanic) checks to repair hull breaches, bulkheads, and shipboard grids.",
    "recommended_species": [
      "Human (Base)",
      "Android",
      "Cyberform Human",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Technology",
      "Engineer",
      "Mechanic",
      "Electrician"
    ],
    "recommended_features": [
      "general-lightning-calculator",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Mekan (Constructors)",
      "Syndicate (Engineers)"
    ],
    "v6_id": "archetype_the_maker",
    "archetype_number": 81,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Computers)",
      "Vocation (Artificer)",
      "Legerdemain",
      "Vocation (Armorer)",
      "Vocation (Weaponsmith)",
      "Knowledge (Physics)"
    ],
    "signature_features_detail": [
      {
        "name": "Master Builder",
        "prerequisite": "Intellect 1, Vocation (Engineer) 1",
        "benefit": "Complete field fabrication, jury-rigging, and mechanical repairs at 3x standard speed; deploy a stowed utility or recon drone as 1 Minor Action.",
        "notes": "Skill"
      },
      {
        "name": "Technical Aptitude",
        "prerequisite": "Knowledge (Technology) 1",
        "benefit": "+4 on Vocation (Engineer) and Vocation (Mechanic) checks to repair hull breaches, bulkheads, and shipboard grids.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-navigator",
    "name": "The Navigator",
    "sphere": "Savants (The Rationals)",
    "summary": "A skilled pilot and navigator who charts the course for ships.",
    "flavor": "You know the way. The void is vast and trackless, but you never lose your way. You guide the ship through the dark, avoiding hazards and finding the fastest route to your destination.",
    "quote": "\"Trust my headings. I've never lost a ship yet.\"",
    "core_concept": "Transport / Support / Explorer",
    "recommended_occupations": [
      "Drifter",
      "Specialist"
    ],
    "recommended_origins": [
      "Spacer",
      "Research",
      "Colony"
    ],
    "recommended_factions": [
      "The Ascendancy",
      "Impyrium Dominion",
      "The Outworlds"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Navigation)",
      "Piloting",
      "Knowledge (Technology)",
      "Alertness"
    ],
    "signature_features": [
      "Cartographer",
      "Ace Pilot"
    ],
    "tactical_role": "Plotting FTL jumps, navigating hazards, mapping sectors",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A skilled pilot and navigator who charts the course for ships.\n\n*You know the way. The void is vast and trackless, but you never lose your way. You guide the ship through the dark, avoiding hazards and finding the fastest route to your destination.*\n\n_\"Trust my headings. I've never lost a ship yet.\"_",
    "keywords": "navigator, savant, rational, intellect, strategist, transport, support",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Cartographer",
      "Ace Pilot"
    ],
    "traits": [
      "Cartographer",
      "Ace Pilot"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Navigator [Archetype 90 of 100]\n\nA skilled pilot and navigator who charts the course for ships.\n\n*You know the way. The void is vast and trackless, but you never lose your way. You guide the ship through the dark, avoiding hazards and finding the fastest route to your destination.*\n\n> *\"Trust my headings. I've never lost a ship yet.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Transport / Support / Explorer\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Navigation), Piloting, Knowledge (Technology), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Knowledge (Survival), Knowledge (Science — Astrophysics Specialty), Knowledge (Physics), Vocation (Transporter), Knowledge (Logistics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Cartographer, Ace Pilot\n- **Recommended Occupations:** Drifter, Specialist\n- **Recommended Origins:** Spacer, Research, Colony\n- **Recommended Factions:** The Ascendancy, Impyrium Dominion, The Outworlds\n- **Tactical Role:** Plotting FTL jumps, navigating hazards, mapping sectors\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Cartographer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Never become lost when referencing planetary survey telemetry; +2 to Knowledge (Navigation) overland and sector charting checks.\n\n### Ace Pilot (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Piloting 6\n- **Classification:** Skill\n- **Benefit / Effect:** Reduce vehicle Size/Mass handling and mobility penalties by 2 points when piloting heavy shuttles, gunships, or freighters.",
    "full_text": "# The Navigator [Archetype 90 of 100]\n\nA skilled pilot and navigator who charts the course for ships.\n\n*You know the way. The void is vast and trackless, but you never lose your way. You guide the ship through the dark, avoiding hazards and finding the fastest route to your destination.*\n\n> *\"Trust my headings. I've never lost a ship yet.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Transport / Support / Explorer\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Navigation), Piloting, Knowledge (Technology), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Knowledge (Survival), Knowledge (Science — Astrophysics Specialty), Knowledge (Physics), Vocation (Transporter), Knowledge (Logistics)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Cartographer, Ace Pilot\n- **Recommended Occupations:** Drifter, Specialist\n- **Recommended Origins:** Spacer, Research, Colony\n- **Recommended Factions:** The Ascendancy, Impyrium Dominion, The Outworlds\n- **Tactical Role:** Plotting FTL jumps, navigating hazards, mapping sectors\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Cartographer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Never become lost when referencing planetary survey telemetry; +2 to Knowledge (Navigation) overland and sector charting checks.\n\n### Ace Pilot (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Piloting 6\n- **Classification:** Skill\n- **Benefit / Effect:** Reduce vehicle Size/Mass handling and mobility penalties by 2 points when piloting heavy shuttles, gunships, or freighters.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Navigation",
      "Piloting",
      "Technology",
      "Alertness"
    ],
    "recommended_features": [
      "skill-ace-pilot",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Ascendancy (Reach Explorers)",
      "Impyrium (Navigators Guild)"
    ],
    "v6_id": "archetype_the_navigator",
    "archetype_number": 90,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Computers)",
      "Knowledge (Survival)",
      "Knowledge (Science — Astrophysics Specialty)",
      "Knowledge (Physics)",
      "Vocation (Transporter)",
      "Knowledge (Logistics)"
    ],
    "signature_features_detail": [
      {
        "name": "Cartographer",
        "prerequisite": "Intellect 1",
        "benefit": "Never become lost when referencing planetary survey telemetry; +2 to Knowledge (Navigation) overland and sector charting checks.",
        "notes": "Skill"
      },
      {
        "name": "Ace Pilot",
        "prerequisite": "Piloting 6",
        "benefit": "Reduce vehicle Size/Mass handling and mobility penalties by 2 points when piloting heavy shuttles, gunships, or freighters.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-net-architect",
    "name": "The Net-architect",
    "sphere": "Savants (The Rationals)",
    "summary": "The high-level systems engineer who designs and manages the data infrastructures that link civilizations.",
    "flavor": "You build the digital world. You don't just hack systems; you create the foundations they sit on. You understand the flow of information as a physical force that must be harnessed.",
    "quote": "\"The Grid is my masterpiece. Every packet of data is where I intended it to be.\"",
    "core_concept": "Tech / Logistics / Support",
    "recommended_occupations": [
      "Specialist",
      "Builder"
    ],
    "recommended_origins": [
      "Urban",
      "Industrial",
      "Research"
    ],
    "recommended_factions": [
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Mekan Collective",
      "The Ascendancy"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Agility",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Computers)",
      "Vocation (Engineer)",
      "Knowledge (Technology)",
      "Knowledge (Logistics)"
    ],
    "signature_features": [
      "Automation Expert",
      "Master Builder"
    ],
    "tactical_role": "Hardening party networks, creating tactical data-links, identifying digital infrastructure weaknesses",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The high-level systems engineer who designs and manages the data infrastructures that link civilizations.\n\n*You build the digital world. You don't just hack systems; you create the foundations they sit on. You understand the flow of information as a physical force that must be harnessed.*\n\n_\"The Grid is my masterpiece. Every packet of data is where I intended it to be.\"_",
    "keywords": "net-architect, savant, rational, intellect, strategist, tech, logistics",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Automation Expert",
      "Master Builder"
    ],
    "traits": [
      "Automation Expert",
      "Master Builder"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Net-architect [Archetype 98 of 100]\n\nThe high-level systems engineer who designs and manages the data infrastructures that link civilizations.\n\n*You build the digital world. You don't just hack systems; you create the foundations they sit on. You understand the flow of information as a physical force that must be harnessed.*\n\n> *\"The Grid is my masterpiece. Every packet of data is where I intended it to be.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Tech / Logistics / Support\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Computers), Vocation (Engineer), Knowledge (Technology), Knowledge (Logistics)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Academics, Knowledge (Investigation), Vocation (Electrician), Vocation (Administrator), Knowledge (Physics), Insight\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Automation Expert, Master Builder\n- **Recommended Occupations:** Specialist, Builder\n- **Recommended Origins:** Urban, Industrial, Research\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Mekan Collective, The Ascendancy\n- **Tactical Role:** Hardening party networks, creating tactical data-links, identifying digital infrastructure weaknesses\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Automation Expert (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Autonomous drones, turrets, and Companion constructs calibrated by you gain +2 to Strike rolls.\n\n### Master Builder (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1, Vocation (Engineer) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Complete field fabrication, jury-rigging, and mechanical repairs at 3x standard speed; deploy a stowed utility or recon drone as 1 Minor Action.",
    "full_text": "# The Net-architect [Archetype 98 of 100]\n\nThe high-level systems engineer who designs and manages the data infrastructures that link civilizations.\n\n*You build the digital world. You don't just hack systems; you create the foundations they sit on. You understand the flow of information as a physical force that must be harnessed.*\n\n> *\"The Grid is my masterpiece. Every packet of data is where I intended it to be.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Tech / Logistics / Support\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Computers), Vocation (Engineer), Knowledge (Technology), Knowledge (Logistics)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Academics, Knowledge (Investigation), Vocation (Electrician), Vocation (Administrator), Knowledge (Physics), Insight\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Automation Expert, Master Builder\n- **Recommended Occupations:** Specialist, Builder\n- **Recommended Origins:** Urban, Industrial, Research\n- **Recommended Factions:** Incorporated Planetary Syndication (The Syndicate), The Mekan Collective, The Ascendancy\n- **Tactical Role:** Hardening party networks, creating tactical data-links, identifying digital infrastructure weaknesses\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Automation Expert (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Autonomous drones, turrets, and Companion constructs calibrated by you gain +2 to Strike rolls.\n\n### Master Builder (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1, Vocation (Engineer) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Complete field fabrication, jury-rigging, and mechanical repairs at 3x standard speed; deploy a stowed utility or recon drone as 1 Minor Action.",
    "recommended_species": [
      "Human (Base)",
      "Android",
      "Cyberform Human",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Computers",
      "Engineer",
      "Technology",
      "Logistics"
    ],
    "recommended_features": [
      "general-lightning-calculator",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Syndicate (Mesh Architects)",
      "Mekan (Grid Weavers)"
    ],
    "v6_id": "archetype_the_net_architect",
    "archetype_number": 98,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Academics",
      "Knowledge (Investigation)",
      "Vocation (Electrician)",
      "Vocation (Administrator)",
      "Knowledge (Physics)",
      "Insight"
    ],
    "signature_features_detail": [
      {
        "name": "Automation Expert",
        "prerequisite": "Knowledge (Technology) 6",
        "benefit": "Autonomous drones, turrets, and Companion constructs calibrated by you gain +2 to Strike rolls.",
        "notes": "Skill"
      },
      {
        "name": "Master Builder",
        "prerequisite": "Intellect 1, Vocation (Engineer) 1",
        "benefit": "Complete field fabrication, jury-rigging, and mechanical repairs at 3x standard speed; deploy a stowed utility or recon drone as 1 Minor Action.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-planetologist",
    "name": "The Planetologist",
    "sphere": "Savants (The Rationals)",
    "summary": "A scholar who studies the geology, climate, and ecosystems of planets.",
    "flavor": "You read the world. You understand the forces that shape planets, from tectonics to weather. You know where to find resources and how to survive the elements.",
    "quote": "\"This planet is alive, and right now, it's angry.\"",
    "core_concept": "Science / Survival / Explorer",
    "recommended_occupations": [
      "Scholar",
      "Scout"
    ],
    "recommended_origins": [
      "Research",
      "Colony",
      "Hostile"
    ],
    "recommended_factions": [
      "Auluran Clans",
      "The Ascendancy",
      "The Entari Combine"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Stamina",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Academics",
      "Knowledge (Survival)",
      "Knowledge (Science — Geology Specialty)",
      "Knowledge (Nature — Ecosystems Specialty)"
    ],
    "signature_features": [
      "Planetary Savant",
      "Field Researcher"
    ],
    "tactical_role": "Identifying environmental hazards, finding resources, surviving planetary conditions",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A scholar who studies the geology, climate, and ecosystems of planets.\n\n*You read the world. You understand the forces that shape planets, from tectonics to weather. You know where to find resources and how to survive the elements.*\n\n_\"This planet is alive, and right now, it's angry.\"_",
    "keywords": "planetologist, savant, rational, intellect, strategist, science, survival",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Planetary Savant",
      "Field Researcher"
    ],
    "traits": [
      "Planetary Savant",
      "Field Researcher"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Planetologist [Archetype 91 of 100]\n\nA scholar who studies the geology, climate, and ecosystems of planets.\n\n*You read the world. You understand the forces that shape planets, from tectonics to weather. You know where to find resources and how to survive the elements.*\n\n> *\"This planet is alive, and right now, it's angry.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Science / Survival / Explorer\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Academics, Knowledge (Survival), Knowledge (Science — Geology Specialty), Knowledge (Nature — Ecosystems Specialty)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Alertness, Knowledge (Computers), Vocation (Researcher), Piloting, Knowledge (Navigation), Athletics\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Planetary Savant, Field Researcher\n- **Recommended Occupations:** Scholar, Scout\n- **Recommended Origins:** Research, Colony, Hostile\n- **Recommended Factions:** Auluran Clans, The Ascendancy, The Entari Combine\n- **Tactical Role:** Identifying environmental hazards, finding resources, surviving planetary conditions\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Planetary Savant (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Science) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Identify tectonic instability, severe weather fronts, and atmospheric toxicity patterns on sight (+4 Knowledge [Science] & Knowledge [Nature]).\n\n### Field Researcher (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Science) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Extract, seal, and catalog uncontaminated biological, chemical, or geological field samples as 1 Major Action (1 round).",
    "full_text": "# The Planetologist [Archetype 91 of 100]\n\nA scholar who studies the geology, climate, and ecosystems of planets.\n\n*You read the world. You understand the forces that shape planets, from tectonics to weather. You know where to find resources and how to survive the elements.*\n\n> *\"This planet is alive, and right now, it's angry.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Science / Survival / Explorer\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Academics, Knowledge (Survival), Knowledge (Science — Geology Specialty), Knowledge (Nature — Ecosystems Specialty)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Alertness, Knowledge (Computers), Vocation (Researcher), Piloting, Knowledge (Navigation), Athletics\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Planetary Savant, Field Researcher\n- **Recommended Occupations:** Scholar, Scout\n- **Recommended Origins:** Research, Colony, Hostile\n- **Recommended Factions:** Auluran Clans, The Ascendancy, The Entari Combine\n- **Tactical Role:** Identifying environmental hazards, finding resources, surviving planetary conditions\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Planetary Savant (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Science) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Identify tectonic instability, severe weather fronts, and atmospheric toxicity patterns on sight (+4 Knowledge [Science] & Knowledge [Nature]).\n\n### Field Researcher (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Science) 1\n- **Classification:** Skill\n- **Benefit / Effect:** Extract, seal, and catalog uncontaminated biological, chemical, or geological field samples as 1 Major Action (1 round).",
    "recommended_species": [
      "Human (Base)",
      "Dar (Auluran Hunter)",
      "Vajar (Wilder)",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Academics",
      "Survival",
      "Science",
      "Nature"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Auluran (Terraformers)"
    ],
    "v6_id": "archetype_the_planetologist",
    "archetype_number": 91,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Alertness",
      "Knowledge (Computers)",
      "Vocation (Researcher)",
      "Piloting",
      "Knowledge (Navigation)",
      "Athletics"
    ],
    "signature_features_detail": [
      {
        "name": "Planetary Savant",
        "prerequisite": "Knowledge (Science) 6",
        "benefit": "Identify tectonic instability, severe weather fronts, and atmospheric toxicity patterns on sight (+4 Knowledge [Science] & Knowledge [Nature]).",
        "notes": "Skill"
      },
      {
        "name": "Field Researcher",
        "prerequisite": "Knowledge (Science) 1",
        "benefit": "Extract, seal, and catalog uncontaminated biological, chemical, or geological field samples as 1 Major Action (1 round).",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-relic-hunter",
    "name": "The Relic Hunter",
    "sphere": "Savants (The Rationals)",
    "summary": "Unveils the secrets of ancient ruins and artifacts, reconstructing chronicles of civilizations long gone.",
    "flavor": "You dig up the past to save the future. You are fearless in the face of ancient traps and curses, driven by the need to uncover the truth buried beneath the dust of ages.",
    "quote": "\"It belongs in a museum! Or at least, in my cargo hold.\"",
    "core_concept": "Explorer / Lore Expert / Trap Specialist",
    "recommended_occupations": [
      "Scholar",
      "Scout"
    ],
    "recommended_origins": [
      "Research",
      "Colony",
      "Spacer"
    ],
    "recommended_factions": [
      "The Alterian Enclave",
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Ascendancy"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Stamina",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Investigation)",
      "Knowledge (History)",
      "Knowledge (Survival)",
      "Knowledge (Culture)"
    ],
    "signature_features": [
      "Excavation Expert",
      "Artifact Analyst"
    ],
    "tactical_role": "Navigate ancient ruins, identify metaphysical or precursor tech loot, bypass ancient defenses",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "Unveils the secrets of ancient ruins and artifacts, reconstructing chronicles of civilizations long gone.\n\n*You dig up the past to save the future. You are fearless in the face of ancient traps and curses, driven by the need to uncover the truth buried beneath the dust of ages.*\n\n_\"It belongs in a museum! Or at least, in my cargo hold.\"_",
    "keywords": "relic hunter, savant, rational, intellect, strategist, explorer, lore expert",
    "negative_keywords": "mindless-brute, reckless, illiterate, null-zone, anti-magic-fanatic",
    "signature_traits": [
      "Excavation Expert",
      "Artifact Analyst"
    ],
    "traits": [
      "Excavation Expert",
      "Artifact Analyst"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Relic Hunter [Archetype 77 of 100]\n\nUnveils the secrets of ancient ruins and artifacts, reconstructing chronicles of civilizations long gone.\n\n*You dig up the past to save the future. You are fearless in the face of ancient traps and curses, driven by the need to uncover the truth buried beneath the dust of ages.*\n\n> *\"It belongs in a museum! Or at least, in my cargo hold.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Explorer / Lore Expert / Trap Specialist\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Investigation), Knowledge (History), Knowledge (Survival), Knowledge (Culture)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Athletics, Knowledge (Appraisal), Vocation (Engineer), Vocation (Salvager), Alertness, Stealth\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Excavation Expert, Artifact Analyst\n- **Recommended Occupations:** Scholar, Scout\n- **Recommended Origins:** Research, Colony, Spacer\n- **Recommended Factions:** The Alterian Enclave, Incorporated Planetary Syndication (The Syndicate), The Ascendancy\n- **Tactical Role:** Navigate ancient ruins, identify metaphysical or precursor tech loot, bypass ancient defenses\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Excavation Expert (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Science) 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Knowledge (Nature), Knowledge (Investigation), and Alertness checks to detect subterranean chambers, structural weak points, and ruin traps.\n\n### Artifact Analyst (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** Skill\n- **Benefit / Effect:** Identify operational functions, activation keys, and containment hazards of ancient precursor (TL 5–TL 6) relics via Knowledge (History) or Knowledge (Technology) without triggering passive traps on a non-fumble fail.",
    "full_text": "# The Relic Hunter [Archetype 77 of 100]\n\nUnveils the secrets of ancient ruins and artifacts, reconstructing chronicles of civilizations long gone.\n\n*You dig up the past to save the future. You are fearless in the face of ancient traps and curses, driven by the need to uncover the truth buried beneath the dust of ages.*\n\n> *\"It belongs in a museum! Or at least, in my cargo hold.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Explorer / Lore Expert / Trap Specialist\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Stamina (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Investigation), Knowledge (History), Knowledge (Survival), Knowledge (Culture)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Athletics, Knowledge (Appraisal), Vocation (Engineer), Vocation (Salvager), Alertness, Stealth\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Excavation Expert, Artifact Analyst\n- **Recommended Occupations:** Scholar, Scout\n- **Recommended Origins:** Research, Colony, Spacer\n- **Recommended Factions:** The Alterian Enclave, Incorporated Planetary Syndication (The Syndicate), The Ascendancy\n- **Tactical Role:** Navigate ancient ruins, identify metaphysical or precursor tech loot, bypass ancient defenses\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Excavation Expert (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Science) 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Knowledge (Nature), Knowledge (Investigation), and Alertness checks to detect subterranean chambers, structural weak points, and ruin traps.\n\n### Artifact Analyst (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** Skill\n- **Benefit / Effect:** Identify operational functions, activation keys, and containment hazards of ancient precursor (TL 5–TL 6) relics via Knowledge (History) or Knowledge (Technology) without triggering passive traps on a non-fumble fail.",
    "recommended_species": [
      "Human (Base)",
      "Alterian",
      "Sigal",
      "Android",
      "Cyberform Human"
    ],
    "recommended_skills": [
      "Investigation",
      "History",
      "Survival",
      "Culture"
    ],
    "recommended_features": [
      "general-lightning-calculator",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Alterian Enclave (Lore)",
      "Syndicate (Profit)",
      "Ascendancy (Research)"
    ],
    "v6_id": "archetype_the_relic_hunter",
    "archetype_number": 77,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Athletics",
      "Knowledge (Appraisal)",
      "Vocation (Engineer)",
      "Vocation (Salvager)",
      "Alertness",
      "Stealth"
    ],
    "signature_features_detail": [
      {
        "name": "Excavation Expert",
        "prerequisite": "Knowledge (Science) 1",
        "benefit": "+4 to Knowledge (Nature), Knowledge (Investigation), and Alertness checks to detect subterranean chambers, structural weak points, and ruin traps.",
        "notes": "Skill"
      },
      {
        "name": "Artifact Analyst",
        "prerequisite": "Intellect 2",
        "benefit": "Identify operational functions, activation keys, and containment hazards of ancient precursor (TL 5–TL 6) relics via Knowledge (History) or Knowledge (Technology) without triggering passive traps on a non-fumble fail.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-roboticist",
    "name": "The Roboticist",
    "sphere": "Savants (The Rationals)",
    "summary": "A scholar who specializes in the study, design, and development of robots.",
    "flavor": "You breathe life into metal. You design and build the machines that serve, fight, and explore. You understand the artificial mind better than the organic one.",
    "quote": "\"It's not just a machine. It's a masterpiece.\"",
    "core_concept": "Crafter / Drone Master / Tech",
    "recommended_occupations": [
      "Builder",
      "Scholar"
    ],
    "recommended_origins": [
      "Research",
      "Industrial",
      "Urban"
    ],
    "recommended_factions": [
      "The Mekan Collective",
      "Incorporated Planetary Syndication (The Syndicate)",
      "The Ascendancy"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Technology)",
      "Vocation (Engineer)",
      "Knowledge (Computers)",
      "Knowledge (Science)"
    ],
    "signature_features": [
      "Robotic Affinity",
      "Automation Expert"
    ],
    "tactical_role": "Building and repairing drones, commanding robotic units, hacking enemy constructs",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A scholar who specializes in the study, design, and development of robots.\n\n*You breathe life into metal. You design and build the machines that serve, fight, and explore. You understand the artificial mind better than the organic one.*\n\n_\"It's not just a machine. It's a masterpiece.\"_",
    "keywords": "roboticist, savant, rational, intellect, strategist, crafter, minion master",
    "negative_keywords": "fragile, unarmored, timid, evasive-sniper, mindless-brute",
    "signature_traits": [
      "Robotic Affinity",
      "Automation Expert"
    ],
    "traits": [
      "Robotic Affinity",
      "Automation Expert"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Roboticist [Archetype 92 of 100]\n\nA scholar who specializes in the study, design, and development of robots.\n\n*You breathe life into metal. You design and build the machines that serve, fight, and explore. You understand the artificial mind better than the organic one.*\n\n> *\"It's not just a machine. It's a masterpiece.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Crafter / Drone Master / Tech\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Vocation (Engineer), Knowledge (Computers), Knowledge (Science)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Mechanic), Vocation (Electrician), Academics, Knowledge (Investigation), Vocation (Artificer), Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Robotic Affinity, Automation Expert\n- **Recommended Occupations:** Builder, Scholar\n- **Recommended Origins:** Research, Industrial, Urban\n- **Recommended Factions:** The Mekan Collective, Incorporated Planetary Syndication (The Syndicate), The Ascendancy\n- **Tactical Role:** Building and repairing drones, commanding robotic units, hacking enemy constructs\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Robotic Affinity (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Diplomacy and Insight checks when negotiating or interfacing with unshackled Synthetics, Automata Cores, and AI minds.\n\n### Automation Expert (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Autonomous drones, turrets, and Companion constructs calibrated by you gain +2 to Strike rolls.",
    "full_text": "# The Roboticist [Archetype 92 of 100]\n\nA scholar who specializes in the study, design, and development of robots.\n\n*You breathe life into metal. You design and build the machines that serve, fight, and explore. You understand the artificial mind better than the organic one.*\n\n> *\"It's not just a machine. It's a masterpiece.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Crafter / Drone Master / Tech\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Vocation (Engineer), Knowledge (Computers), Knowledge (Science)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Mechanic), Vocation (Electrician), Academics, Knowledge (Investigation), Vocation (Artificer), Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Robotic Affinity, Automation Expert\n- **Recommended Occupations:** Builder, Scholar\n- **Recommended Origins:** Research, Industrial, Urban\n- **Recommended Factions:** The Mekan Collective, Incorporated Planetary Syndication (The Syndicate), The Ascendancy\n- **Tactical Role:** Building and repairing drones, commanding robotic units, hacking enemy constructs\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Robotic Affinity (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** Skill\n- **Benefit / Effect:** +4 to Diplomacy and Insight checks when negotiating or interfacing with unshackled Synthetics, Automata Cores, and AI minds.\n\n### Automation Expert (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Autonomous drones, turrets, and Companion constructs calibrated by you gain +2 to Strike rolls.",
    "recommended_species": [
      "Human (Base)",
      "Android",
      "Cyberform Human",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Technology",
      "Engineer",
      "Computers",
      "Science"
    ],
    "recommended_features": [
      "general-lightning-calculator",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Mekan (Self-Study)",
      "Syndicate (Drone Works)"
    ],
    "v6_id": "archetype_the_roboticist",
    "archetype_number": 92,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Mechanic)",
      "Vocation (Electrician)",
      "Academics",
      "Knowledge (Investigation)",
      "Vocation (Artificer)",
      "Alertness"
    ],
    "signature_features_detail": [
      {
        "name": "Robotic Affinity",
        "prerequisite": "Knowledge (Technology) 1",
        "benefit": "+4 to Diplomacy and Insight checks when negotiating or interfacing with unshackled Synthetics, Automata Cores, and AI minds.",
        "notes": "Skill"
      },
      {
        "name": "Automation Expert",
        "prerequisite": "Knowledge (Technology) 6",
        "benefit": "Autonomous drones, turrets, and Companion constructs calibrated by you gain +2 to Strike rolls.",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-strategist",
    "name": "The Strategist",
    "sphere": "Savants (The Rationals)",
    "summary": "A proficient analytical thinker adept at processing data and solving problems. They see the patterns others miss.",
    "flavor": "You are the logic engine. You take the chaotic noise of the world and distill it into actionable data. You find the needle in the haystack, the flaw in the plan, and the weakness in the armor.",
    "quote": "\"The probability of success increases by 40% if you stop screaming.\"",
    "core_concept": "Utility / Investigation / Puzzle Solver",
    "recommended_occupations": [
      "Scholar",
      "Specialist",
      "Agent"
    ],
    "recommended_origins": [
      "Research",
      "Urban",
      "Militaristic"
    ],
    "recommended_factions": [
      "The Mekan Collective",
      "Impyrium Dominion",
      "The Ascendancy"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Investigation)",
      "Insight",
      "Knowledge (Technology)",
      "Alertness"
    ],
    "signature_features": [
      "Enhanced Processing",
      "Logical Deduction"
    ],
    "tactical_role": "Identify enemy weaknesses, crack codes, reconstruct crime scenes",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A proficient analytical thinker adept at processing data and solving problems. They see the patterns others miss.\n\n*You are the logic engine. You take the chaotic noise of the world and distill it into actionable data. You find the needle in the haystack, the flaw in the plan, and the weakness in the armor.*\n\n_\"The probability of success increases by 40% if you stop screaming.\"_",
    "keywords": "strategist, savant, rational, intellect, utility, investigation, puzzle solver",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Enhanced Processing",
      "Logical Deduction"
    ],
    "traits": [
      "Enhanced Processing",
      "Logical Deduction"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Strategist [Archetype 76 of 100]\n\nA proficient analytical thinker adept at processing data and solving problems. They see the patterns others miss.\n\n*You are the logic engine. You take the chaotic noise of the world and distill it into actionable data. You find the needle in the haystack, the flaw in the plan, and the weakness in the armor.*\n\n> *\"The probability of success increases by 40% if you stop screaming.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Utility / Investigation / Puzzle Solver\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Investigation), Insight, Knowledge (Technology), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Tactics), Knowledge (Computers), Knowledge (Culture), Academics, Knowledge (Logistics), Diplomacy\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Enhanced Processing, Logical Deduction\n- **Recommended Occupations:** Scholar, Specialist, Agent\n- **Recommended Origins:** Research, Urban, Militaristic\n- **Recommended Factions:** The Mekan Collective, Impyrium Dominion, The Ascendancy\n- **Tactical Role:** Identify enemy weaknesses, crack codes, reconstruct crime scenes\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Enhanced Processing (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Free Action (1/Turn): analytically scan visible targets in line of sight (CR 15 Insight or Knowledge [Tactics]) to identify obvious armor domains and visible weapon Tech Levels.\n\n### Logical Deduction (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Combat\n- **Benefit / Effect:** Gain +2 Strike and +2 Defense against any target you have previously scanned or analyzed during the current encounter.",
    "full_text": "# The Strategist [Archetype 76 of 100]\n\nA proficient analytical thinker adept at processing data and solving problems. They see the patterns others miss.\n\n*You are the logic engine. You take the chaotic noise of the world and distill it into actionable data. You find the needle in the haystack, the flaw in the plan, and the weakness in the armor.*\n\n> *\"The probability of success increases by 40% if you stop screaming.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Utility / Investigation / Puzzle Solver\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Investigation), Insight, Knowledge (Technology), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Tactics), Knowledge (Computers), Knowledge (Culture), Academics, Knowledge (Logistics), Diplomacy\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Enhanced Processing, Logical Deduction\n- **Recommended Occupations:** Scholar, Specialist, Agent\n- **Recommended Origins:** Research, Urban, Militaristic\n- **Recommended Factions:** The Mekan Collective, Impyrium Dominion, The Ascendancy\n- **Tactical Role:** Identify enemy weaknesses, crack codes, reconstruct crime scenes\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Enhanced Processing (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** Combat\n- **Benefit / Effect:** 1 Free Action (1/Turn): analytically scan visible targets in line of sight (CR 15 Insight or Knowledge [Tactics]) to identify obvious armor domains and visible weapon Tech Levels.\n\n### Logical Deduction (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Combat\n- **Benefit / Effect:** Gain +2 Strike and +2 Defense against any target you have previously scanned or analyzed during the current encounter.",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Android",
      "Cyberform Human"
    ],
    "recommended_skills": [
      "Investigation",
      "Insight",
      "Technology",
      "Alertness"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Mekan (Logic Engines)",
      "Impyrium (Tacticians)"
    ],
    "v6_id": "archetype_the_strategist",
    "archetype_number": 76,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Tactics)",
      "Knowledge (Computers)",
      "Knowledge (Culture)",
      "Academics",
      "Knowledge (Logistics)",
      "Diplomacy"
    ],
    "signature_features_detail": [
      {
        "name": "Enhanced Processing",
        "prerequisite": "Intellect 2",
        "benefit": "1 Free Action (1/Turn): analytically scan visible targets in line of sight (CR 15 Insight or Knowledge [Tactics]) to identify obvious armor domains and visible weapon Tech Levels.",
        "notes": "Combat"
      },
      {
        "name": "Logical Deduction",
        "prerequisite": "Intellect 1",
        "benefit": "Gain +2 Strike and +2 Defense against any target you have previously scanned or analyzed during the current encounter.",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-tactician",
    "name": "The Tactician",
    "sphere": "Savants (The Rationals)",
    "summary": "A strategic mastermind who analyzes the battlefield and coordinates actions.",
    "flavor": "You win the battle before it starts. You see the flow of combat, anticipating enemy moves and positioning your allies for maximum effect. You turn chaos into order.",
    "quote": "\"They are moving to flank. Suppress the left and advance on my signal.\"",
    "core_concept": "Leader / Support / Buffer",
    "recommended_occupations": [
      "Soldier"
    ],
    "recommended_origins": [
      "Militaristic",
      "Urban",
      "Spacer"
    ],
    "recommended_factions": [
      "Impyrium Dominion",
      "Dracon Dynasty",
      "The Mekan Collective"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Charisma",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Tactics)",
      "Leadership",
      "Ballistic or Energy (or Melee)",
      "Insight"
    ],
    "signature_features": [
      "Battlefield Alertness",
      "Tactical Genius"
    ],
    "tactical_role": "Boosting ally initiative and attacks, countering enemy tactics, controlling the battlefield",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A strategic mastermind who analyzes the battlefield and coordinates actions.\n\n*You win the battle before it starts. You see the flow of combat, anticipating enemy moves and positioning your allies for maximum effect. You turn chaos into order.*\n\n_\"They are moving to flank. Suppress the left and advance on my signal.\"_",
    "keywords": "tactician, savant, rational, intellect, strategist, leader, support",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Battlefield Alertness",
      "Tactical Genius"
    ],
    "traits": [
      "Battlefield Alertness",
      "Tactical Genius"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Tactician [Archetype 93 of 100]\n\nA strategic mastermind who analyzes the battlefield and coordinates actions.\n\n*You win the battle before it starts. You see the flow of combat, anticipating enemy moves and positioning your allies for maximum effect. You turn chaos into order.*\n\n> *\"They are moving to flank. Suppress the left and advance on my signal.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Leader / Support / Buffer\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Tactics), Leadership, Ballistic or Energy (or Melee), Insight\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Diplomacy, Intimidate, Knowledge (Computers), Knowledge (Logistics), Alertness, Vocation (Soldier)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Battlefield Alertness, Tactical Genius\n- **Recommended Occupations:** Soldier\n- **Recommended Origins:** Militaristic, Urban, Spacer\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty, The Mekan Collective\n- **Tactical Role:** Boosting ally initiative and attacks, countering enemy tactics, controlling the battlefield\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Battlefield Alertness (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2, Alertness 1\n- **Classification:** Combat\n- **Benefit / Effect:** Cannot be Surprised in tactical combat unless unconscious; always act during the Surprise Round.\n\n### Tactical Genius (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 3\n- **Classification:** Combat\n- **Benefit / Effect:** At the start of Round 1 after Initiative is rolled, swap Initiative totals between yourself and 1 willing ally on comms (or between 2 willing allies within 30 ft [10 m]).",
    "full_text": "# The Tactician [Archetype 93 of 100]\n\nA strategic mastermind who analyzes the battlefield and coordinates actions.\n\n*You win the battle before it starts. You see the flow of combat, anticipating enemy moves and positioning your allies for maximum effect. You turn chaos into order.*\n\n> *\"They are moving to flank. Suppress the left and advance on my signal.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Leader / Support / Buffer\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Tactics), Leadership, Ballistic or Energy (or Melee), Insight\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Diplomacy, Intimidate, Knowledge (Computers), Knowledge (Logistics), Alertness, Vocation (Soldier)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Battlefield Alertness, Tactical Genius\n- **Recommended Occupations:** Soldier\n- **Recommended Origins:** Militaristic, Urban, Spacer\n- **Recommended Factions:** Impyrium Dominion, Dracon Dynasty, The Mekan Collective\n- **Tactical Role:** Boosting ally initiative and attacks, countering enemy tactics, controlling the battlefield\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Battlefield Alertness (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2, Alertness 1\n- **Classification:** Combat\n- **Benefit / Effect:** Cannot be Surprised in tactical combat unless unconscious; always act during the Surprise Round.\n\n### Tactical Genius (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 3\n- **Classification:** Combat\n- **Benefit / Effect:** At the start of Round 1 after Initiative is rolled, swap Initiative totals between yourself and 1 willing ally on comms (or between 2 willing allies within 30 ft [10 m]).",
    "recommended_species": [
      "Human (Base)",
      "Janissary (Gen-E)",
      "Impyrium Regi (Gen-E)",
      "Draconian (Scaled Aeld)",
      "Draconic Human"
    ],
    "recommended_skills": [
      "Tactics",
      "Leadership",
      "Ballistic",
      "Energy",
      "Melee",
      "Insight"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Impyrium (High Command)",
      "Mekan (War Minds)"
    ],
    "v6_id": "archetype_the_tactician",
    "archetype_number": 93,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Diplomacy",
      "Intimidate",
      "Knowledge (Computers)",
      "Knowledge (Logistics)",
      "Alertness",
      "Vocation (Soldier)"
    ],
    "signature_features_detail": [
      {
        "name": "Battlefield Alertness",
        "prerequisite": "Intellect 2, Alertness 1",
        "benefit": "Cannot be Surprised in tactical combat unless unconscious; always act during the Surprise Round.",
        "notes": "Combat"
      },
      {
        "name": "Tactical Genius",
        "prerequisite": "Intellect 3",
        "benefit": "At the start of Round 1 after Initiative is rolled, swap Initiative totals between yourself and 1 willing ally on comms (or between 2 willing allies within 30 ft [10 m]).",
        "notes": "Combat"
      }
    ]
  },
  {
    "id": "archetype-technician",
    "name": "The Technician",
    "sphere": "Savants (The Rationals)",
    "summary": "A skilled worker who maintains and repairs complex machinery.",
    "flavor": "You keep the lights on. You are the hands-on expert who keeps the complex systems of the future running. You fix the engines, the power grids, and the life support.",
    "quote": "\"It's a bypass of the bypass. It'll hold—probably.\"",
    "core_concept": "Support / Utility / Repair",
    "recommended_occupations": [
      "Builder",
      "Drifter"
    ],
    "recommended_origins": [
      "Industrial",
      "Spacer",
      "Colony"
    ],
    "recommended_factions": [
      "The Outworlds",
      "Coalition of Independent Worlds",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Agility",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Technology)",
      "Vocation (Mechanic)",
      "Vocation (Electrician)",
      "Knowledge (Investigation)"
    ],
    "signature_features": [
      "Technical Expertise",
      "Problem Solver"
    ],
    "tactical_role": "Rapid repair of gear and vehicles, bypassing locks and panels, technical support",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "A skilled worker who maintains and repairs complex machinery.\n\n*You keep the lights on. You are the hands-on expert who keeps the complex systems of the future running. You fix the engines, the power grids, and the life support.*\n\n_\"It's a bypass of the bypass. It'll hold—probably.\"_",
    "keywords": "technician, savant, rational, intellect, strategist, support, utility",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Technical Expertise",
      "Problem Solver"
    ],
    "traits": [
      "Technical Expertise",
      "Problem Solver"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Technician [Archetype 94 of 100]\n\nA skilled worker who maintains and repairs complex machinery.\n\n*You keep the lights on. You are the hands-on expert who keeps the complex systems of the future running. You fix the engines, the power grids, and the life support.*\n\n> *\"It's a bypass of the bypass. It'll hold—probably.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Support / Utility / Repair\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Vocation (Mechanic), Vocation (Electrician), Knowledge (Investigation)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Engineer), Knowledge (Computers), Legerdemain, Vocation (Salvager), Piloting, Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Technical Expertise, Problem Solver\n- **Recommended Occupations:** Builder, Drifter\n- **Recommended Origins:** Industrial, Spacer, Colony\n- **Recommended Factions:** The Outworlds, Coalition of Independent Worlds, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Rapid repair of gear and vehicles, bypassing locks and panels, technical support\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Technical Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** Skill\n- **Benefit / Effect:** +2 competence bonus to Vocation (Engineer), Vocation (Mechanic), and Knowledge (Computers) checks.\n\n### Problem Solver (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** General\n- **Benefit / Effect:** Spend 1 KP (mundane technical Karma) to immediately reroll a failed Knowledge (Technology), Knowledge (Computers), or Engineering Vocation check.",
    "full_text": "# The Technician [Archetype 94 of 100]\n\nA skilled worker who maintains and repairs complex machinery.\n\n*You keep the lights on. You are the hands-on expert who keeps the complex systems of the future running. You fix the engines, the power grids, and the life support.*\n\n> *\"It's a bypass of the bypass. It'll hold—probably.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Support / Utility / Repair\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Agility (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Technology), Vocation (Mechanic), Vocation (Electrician), Knowledge (Investigation)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Vocation (Engineer), Knowledge (Computers), Legerdemain, Vocation (Salvager), Piloting, Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Technical Expertise, Problem Solver\n- **Recommended Occupations:** Builder, Drifter\n- **Recommended Origins:** Industrial, Spacer, Colony\n- **Recommended Factions:** The Outworlds, Coalition of Independent Worlds, Incorporated Planetary Syndication (The Syndicate)\n- **Tactical Role:** Rapid repair of gear and vehicles, bypassing locks and panels, technical support\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Technical Expertise (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Technology) 1\n- **Classification:** Skill\n- **Benefit / Effect:** +2 competence bonus to Vocation (Engineer), Vocation (Mechanic), and Knowledge (Computers) checks.\n\n### Problem Solver (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** General\n- **Benefit / Effect:** Spend 1 KP (mundane technical Karma) to immediately reroll a failed Knowledge (Technology), Knowledge (Computers), or Engineering Vocation check.",
    "recommended_species": [
      "Human (Base)",
      "Android",
      "Cyberform Human",
      "Doppelganger (Shifter)",
      "Changeling (Doppelganger Hybrid)"
    ],
    "recommended_skills": [
      "Technology",
      "Mechanic",
      "Electrician",
      "Investigation"
    ],
    "recommended_features": [
      "general-lightning-calculator",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Outworlds (Mechanics)",
      "Coalition (Techs)"
    ],
    "v6_id": "archetype_the_technician",
    "archetype_number": 94,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Vocation (Engineer)",
      "Knowledge (Computers)",
      "Legerdemain",
      "Vocation (Salvager)",
      "Piloting",
      "Alertness"
    ],
    "signature_features_detail": [
      {
        "name": "Technical Expertise",
        "prerequisite": "Knowledge (Technology) 1",
        "benefit": "+2 competence bonus to Vocation (Engineer), Vocation (Mechanic), and Knowledge (Computers) checks.",
        "notes": "Skill"
      },
      {
        "name": "Problem Solver",
        "prerequisite": "Intellect 2",
        "benefit": "Spend 1 KP (mundane technical Karma) to immediately reroll a failed Knowledge (Technology), Knowledge (Computers), or Engineering Vocation check.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-theoretician",
    "name": "The Theoretician",
    "sphere": "Savants (The Rationals)",
    "summary": "The visionary scientist who pushes the boundaries of standard physics to unlock the secrets of the multiverse.",
    "flavor": "You explore the \"why\" behind the \"how.\" While others use Knowledge (Technology), you define the laws that make it possible. You see the universe as a series of equations waiting to be balanced.",
    "quote": "\"The math doesn't lie. It just tells truths we aren't ready to hear.\"",
    "core_concept": "Research / Utility / Lore",
    "recommended_occupations": [
      "Scholar",
      "Specialist"
    ],
    "recommended_origins": [
      "Research",
      "Enlightened",
      "Spacer"
    ],
    "recommended_factions": [
      "The Mekan Collective",
      "The Ascendancy",
      "The Alterian Enclave"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Academics (Mathematics & Logic Specialties)",
      "Knowledge (Physics)",
      "Knowledge (Science)",
      "Knowledge (Technology)"
    ],
    "signature_features": [
      "Logical Deduction",
      "Innovative Thinking"
    ],
    "tactical_role": "Solving complex puzzles, predicting dimensional anomalies, theoretical tech analysis",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The visionary scientist who pushes the boundaries of standard physics to unlock the secrets of the multiverse.\n\n*You explore the \"why\" behind the \"how.\" While others use Knowledge (Technology), you define the laws that make it possible. You see the universe as a series of equations waiting to be balanced.*\n\n_\"The math doesn't lie. It just tells truths we aren't ready to hear.\"_",
    "keywords": "theoretician, savant, rational, intellect, strategist, research, utility",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Logical Deduction",
      "Innovative Thinking"
    ],
    "traits": [
      "Logical Deduction",
      "Innovative Thinking"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Theoretician [Archetype 96 of 100]\n\nThe visionary scientist who pushes the boundaries of standard physics to unlock the secrets of the multiverse.\n\n*You explore the \"why\" behind the \"how.\" While others use Knowledge (Technology), you define the laws that make it possible. You see the universe as a series of equations waiting to be balanced.*\n\n> *\"The math doesn't lie. It just tells truths we aren't ready to hear.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Research / Utility / Lore\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Academics (Mathematics & Logic Specialties), Knowledge (Physics), Knowledge (Science), Knowledge (Technology)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Knowledge (Metaphysics), Vocation (Researcher), Knowledge (Culture), Knowledge (Investigation), Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Logical Deduction, Innovative Thinking\n- **Recommended Occupations:** Scholar, Specialist\n- **Recommended Origins:** Research, Enlightened, Spacer\n- **Recommended Factions:** The Mekan Collective, The Ascendancy, The Alterian Enclave\n- **Tactical Role:** Solving complex puzzles, predicting dimensional anomalies, theoretical tech analysis\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Logical Deduction (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Combat\n- **Benefit / Effect:** Gain +2 Strike and +2 Defense against any target you have previously scanned or analyzed during the current encounter.\n\n### Innovative Thinking (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** General\n- **Benefit / Effect:** Once per Full Rest (1/Day), substitute your Intellect modifier in place of the governing Attribute on any 1 non-combat Skill check.",
    "full_text": "# The Theoretician [Archetype 96 of 100]\n\nThe visionary scientist who pushes the boundaries of standard physics to unlock the secrets of the multiverse.\n\n*You explore the \"why\" behind the \"how.\" While others use Knowledge (Technology), you define the laws that make it possible. You see the universe as a series of equations waiting to be balanced.*\n\n> *\"The math doesn't lie. It just tells truths we aren't ready to hear.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Research / Utility / Lore\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Academics (Mathematics & Logic Specialties), Knowledge (Physics), Knowledge (Science), Knowledge (Technology)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Computers), Knowledge (Metaphysics), Vocation (Researcher), Knowledge (Culture), Knowledge (Investigation), Alertness\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Logical Deduction, Innovative Thinking\n- **Recommended Occupations:** Scholar, Specialist\n- **Recommended Origins:** Research, Enlightened, Spacer\n- **Recommended Factions:** The Mekan Collective, The Ascendancy, The Alterian Enclave\n- **Tactical Role:** Solving complex puzzles, predicting dimensional anomalies, theoretical tech analysis\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Logical Deduction (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Combat\n- **Benefit / Effect:** Gain +2 Strike and +2 Defense against any target you have previously scanned or analyzed during the current encounter.\n\n### Innovative Thinking (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 2\n- **Classification:** General\n- **Benefit / Effect:** Once per Full Rest (1/Day), substitute your Intellect modifier in place of the governing Attribute on any 1 non-combat Skill check.",
    "recommended_species": [
      "Human (Base)",
      "Alterian",
      "Sigal",
      "Android",
      "Cyberform Human"
    ],
    "recommended_skills": [
      "Academics",
      "Physics",
      "Science",
      "Technology"
    ],
    "recommended_features": [
      "general-lightning-calculator",
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Mekan (Code Researchers)",
      "Ascendancy (Theorists)"
    ],
    "v6_id": "archetype_the_theoretician",
    "archetype_number": 96,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Computers)",
      "Knowledge (Metaphysics)",
      "Vocation (Researcher)",
      "Knowledge (Culture)",
      "Knowledge (Investigation)",
      "Alertness"
    ],
    "signature_features_detail": [
      {
        "name": "Logical Deduction",
        "prerequisite": "Intellect 1",
        "benefit": "Gain +2 Strike and +2 Defense against any target you have previously scanned or analyzed during the current encounter.",
        "notes": "Combat"
      },
      {
        "name": "Innovative Thinking",
        "prerequisite": "Intellect 2",
        "benefit": "Once per Full Rest (1/Day), substitute your Intellect modifier in place of the governing Attribute on any 1 non-combat Skill check.",
        "notes": "General"
      }
    ]
  },
  {
    "id": "archetype-xeno-surveyor",
    "name": "The Xeno-surveyor",
    "sphere": "Savants (The Rationals)",
    "summary": "The meticulous researcher who maps the biological and geological variables of alien worlds to assess their value and danger.",
    "flavor": "You read the planet's history in its soil and its future in its atmosphere. You are the vanguard of colonization, ensuring that those who follow know exactly what they are walking into.",
    "quote": "\"This world has potential. And at least three ways to kill you by sunset.\"",
    "core_concept": "Exploration / Science / Survival",
    "recommended_occupations": [
      "Scout",
      "Scholar"
    ],
    "recommended_origins": [
      "Colony",
      "Spacer",
      "Research"
    ],
    "recommended_factions": [
      "The Ascendancy",
      "The Outworlds",
      "Auluran Clans"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Wisdom",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Survival)",
      "Knowledge (Navigation)",
      "Knowledge (Nature — Geology Specialty)",
      "Alertness"
    ],
    "signature_features": [
      "Cartographer",
      "Planetary Savant"
    ],
    "tactical_role": "Identifying environmental resources, plotting safe paths, planetary analysis",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "The meticulous researcher who maps the biological and geological variables of alien worlds to assess their value and danger.\n\n*You read the planet's history in its soil and its future in its atmosphere. You are the vanguard of colonization, ensuring that those who follow know exactly what they are walking into.*\n\n_\"This world has potential. And at least three ways to kill you by sunset.\"_",
    "keywords": "xeno-surveyor, savant, rational, intellect, strategist, exploration, science",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Cartographer",
      "Planetary Savant"
    ],
    "traits": [
      "Cartographer",
      "Planetary Savant"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Xeno-surveyor [Archetype 100 of 100]\n\nThe meticulous researcher who maps the biological and geological variables of alien worlds to assess their value and danger.\n\n*You read the planet's history in its soil and its future in its atmosphere. You are the vanguard of colonization, ensuring that those who follow know exactly what they are walking into.*\n\n> *\"This world has potential. And at least three ways to kill you by sunset.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Exploration / Science / Survival\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Survival), Knowledge (Navigation), Knowledge (Nature — Geology Specialty), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Science), Piloting, Vocation (Researcher), Knowledge (Technology), Athletics, Knowledge (Medicine)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Cartographer, Planetary Savant\n- **Recommended Occupations:** Scout, Scholar\n- **Recommended Origins:** Colony, Spacer, Research\n- **Recommended Factions:** The Ascendancy, The Outworlds, Auluran Clans\n- **Tactical Role:** Identifying environmental resources, plotting safe paths, planetary analysis\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Cartographer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Never become lost when referencing planetary survey telemetry; +2 to Knowledge (Navigation) overland and sector charting checks.\n\n### Planetary Savant (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Science) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Identify tectonic instability, severe weather fronts, and atmospheric toxicity patterns on sight (+4 Knowledge [Science] & Knowledge [Nature]).",
    "full_text": "# The Xeno-surveyor [Archetype 100 of 100]\n\nThe meticulous researcher who maps the biological and geological variables of alien worlds to assess their value and danger.\n\n*You read the planet's history in its soil and its future in its atmosphere. You are the vanguard of colonization, ensuring that those who follow know exactly what they are walking into.*\n\n> *\"This world has potential. And at least three ways to kill you by sunset.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Exploration / Science / Survival\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Wisdom (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Survival), Knowledge (Navigation), Knowledge (Nature — Geology Specialty), Alertness\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Science), Piloting, Vocation (Researcher), Knowledge (Technology), Athletics, Knowledge (Medicine)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Cartographer, Planetary Savant\n- **Recommended Occupations:** Scout, Scholar\n- **Recommended Origins:** Colony, Spacer, Research\n- **Recommended Factions:** The Ascendancy, The Outworlds, Auluran Clans\n- **Tactical Role:** Identifying environmental resources, plotting safe paths, planetary analysis\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Cartographer (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1\n- **Classification:** Skill\n- **Benefit / Effect:** Never become lost when referencing planetary survey telemetry; +2 to Knowledge (Navigation) overland and sector charting checks.\n\n### Planetary Savant (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Knowledge (Science) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Identify tectonic instability, severe weather fronts, and atmospheric toxicity patterns on sight (+4 Knowledge [Science] & Knowledge [Nature]).",
    "recommended_species": [
      "Human (Base)",
      "Dar (Auluran Hunter)",
      "Vajar (Wilder)",
      "Gen-E (Base Engineered Human)",
      "Argynt Human"
    ],
    "recommended_skills": [
      "Survival",
      "Navigation",
      "Nature",
      "Alertness"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Ascendancy (Reach Surveyors)"
    ],
    "v6_id": "archetype_the_xeno_surveyor",
    "archetype_number": 100,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Science)",
      "Piloting",
      "Vocation (Researcher)",
      "Knowledge (Technology)",
      "Athletics",
      "Knowledge (Medicine)"
    ],
    "signature_features_detail": [
      {
        "name": "Cartographer",
        "prerequisite": "Intellect 1",
        "benefit": "Never become lost when referencing planetary survey telemetry; +2 to Knowledge (Navigation) overland and sector charting checks.",
        "notes": "Skill"
      },
      {
        "name": "Planetary Savant",
        "prerequisite": "Knowledge (Science) 6",
        "benefit": "Identify tectonic instability, severe weather fronts, and atmospheric toxicity patterns on sight (+4 Knowledge [Science] & Knowledge [Nature]).",
        "notes": "Skill"
      }
    ]
  },
  {
    "id": "archetype-xenologist",
    "name": "The Xenologist",
    "sphere": "Savants (The Rationals)",
    "summary": "An expert in alien cultures, biology, and languages.",
    "flavor": "You bridge the gap between worlds. You understand the strange and the alien, decoding their languages and customs to foster understanding or gain an advantage.",
    "quote": "\"They aren't monsters. They're just—different.\"",
    "core_concept": "Face / Knowledge / Science",
    "recommended_occupations": [
      "Scholar",
      "Representative"
    ],
    "recommended_origins": [
      "Research",
      "Spacer",
      "Enlightened"
    ],
    "recommended_factions": [
      "The Entari Combine",
      "The Alterian Enclave",
      "The Ascendancy"
    ],
    "primary_attribute": "Intellect",
    "secondary_attribute": "Charisma",
    "key_attributes": "Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)",
    "essential_skills": [
      "Knowledge (Culture — Xenology Specialty)",
      "Diplomacy",
      "Insight",
      "Knowledge (Language)"
    ],
    "signature_features": [
      "Cultural Sensitivity",
      "Xeno-Linguist"
    ],
    "tactical_role": "Communicating with aliens, identifying xeno-threats, cultural navigation",
    "category": "archetypes",
    "bp_chassis": 80,
    "description": "An expert in alien cultures, biology, and languages.\n\n*You bridge the gap between worlds. You understand the strange and the alien, decoding their languages and customs to foster understanding or gain an advantage.*\n\n_\"They aren't monsters. They're just—different.\"_",
    "keywords": "xenologist, savant, rational, intellect, strategist, face, knowledge",
    "negative_keywords": "mindless-brute, reckless, illiterate",
    "signature_traits": [
      "Cultural Sensitivity",
      "Xeno-Linguist"
    ],
    "traits": [
      "Cultural Sensitivity",
      "Xeno-Linguist"
    ],
    "costs": {
      "cp": 80,
      "bp": 80
    },
    "modifiers": [],
    "cp_chassis": 80,
    "body": "# The Xenologist [Archetype 95 of 100]\n\nAn expert in alien cultures, biology, and languages.\n\n*You bridge the gap between worlds. You understand the strange and the alien, decoding their languages and customs to foster understanding or gain an advantage.*\n\n> *\"They aren't monsters. They're just—different.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Face / Knowledge / Science\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Culture — Xenology Specialty), Diplomacy, Insight, Knowledge (Language)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Science — Biology Specialty), Knowledge (History), Knowledge (Nature), Vocation (Ambassador), Knowledge (Investigation), Knowledge (Survival)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Cultural Sensitivity, Xeno-Linguist\n- **Recommended Occupations:** Scholar, Representative\n- **Recommended Origins:** Research, Spacer, Enlightened\n- **Recommended Factions:** The Entari Combine, The Alterian Enclave, The Ascendancy\n- **Tactical Role:** Communicating with aliens, identifying xeno-threats, cultural navigation\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Cultural Sensitivity (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Never inadvertently trigger diplomatic hostility on non-fumble social rolls with unfamiliar xeno-cultures (+2 Knowledge [Culture]).\n\n### Xeno-Linguist (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1, Knowledge (Language) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Establish working translation of a previously unrecorded alien language or cipher script in 4 hours (-1 hour per 5 points scored over CR 15, minimum 1 hour).",
    "full_text": "# The Xenologist [Archetype 95 of 100]\n\nAn expert in alien cultures, biology, and languages.\n\n*You bridge the gap between worlds. You understand the strange and the alien, decoding their languages and customs to foster understanding or gain an advantage.*\n\n> *\"They aren't monsters. They're just—different.\"*\n\n## 80-CP Archetype Chassis (Savants — Savants (The Rationals))\n\n- **Core Concept:** Face / Knowledge / Science\n- **Key Attributes (25 CP):** Intellect (+3 Primary — 15 CP), Charisma (+2 Secondary — 10 CP)\n- **Essential Skills (4 at Rank 6 — 24 CP):** Knowledge (Culture — Xenology Specialty), Diplomacy, Insight, Knowledge (Language)\n- **Supporting Skills (6 at Rank 3 — 18 CP):** Knowledge (Science — Biology Specialty), Knowledge (History), Knowledge (Nature), Vocation (Ambassador), Knowledge (Investigation), Knowledge (Survival)\n- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** Cultural Sensitivity, Xeno-Linguist\n- **Recommended Occupations:** Scholar, Representative\n- **Recommended Origins:** Research, Spacer, Enlightened\n- **Recommended Factions:** The Entari Combine, The Alterian Enclave, The Ascendancy\n- **Tactical Role:** Communicating with aliens, identifying xeno-threats, cultural navigation\n\n## Recommended Signature Features (1.02.SignatureFeatures)\n\n### Cultural Sensitivity (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Charisma 1\n- **Classification:** General\n- **Benefit / Effect:** Never inadvertently trigger diplomatic hostility on non-fumble social rolls with unfamiliar xeno-cultures (+2 Knowledge [Culture]).\n\n### Xeno-Linguist (2 CP Recommended / 3 CP Standard)\n- **Prerequisite:** Intellect 1, Knowledge (Language) 6\n- **Classification:** Skill\n- **Benefit / Effect:** Establish working translation of a previously unrecorded alien language or cipher script in 4 hours (-1 hour per 5 points scored over CR 15, minimum 1 hour).",
    "recommended_species": [
      "Human (Base)",
      "Alterian",
      "Sigal",
      "Premian Human",
      "Frellin"
    ],
    "recommended_skills": [
      "Culture",
      "Diplomacy",
      "Insight",
      "Language"
    ],
    "recommended_features": [
      "general-quick",
      "ability-iron-will"
    ],
    "faction_subdivisions": [
      "Entari Combine (First Contact)"
    ],
    "v6_id": "archetype_the_xenologist",
    "archetype_number": 95,
    "queue_id": "Q-019",
    "division": "Savants",
    "is_optional_guidance": true,
    "cp": 80,
    "supporting_skills": [
      "Knowledge (Science — Biology Specialty)",
      "Knowledge (History)",
      "Knowledge (Nature)",
      "Vocation (Ambassador)",
      "Knowledge (Investigation)",
      "Knowledge (Survival)"
    ],
    "signature_features_detail": [
      {
        "name": "Cultural Sensitivity",
        "prerequisite": "Charisma 1",
        "benefit": "Never inadvertently trigger diplomatic hostility on non-fumble social rolls with unfamiliar xeno-cultures (+2 Knowledge [Culture]).",
        "notes": "General"
      },
      {
        "name": "Xeno-Linguist",
        "prerequisite": "Intellect 1, Knowledge (Language) 6",
        "benefit": "Establish working translation of a previously unrecorded alien language or cipher script in 4 hours (-1 hour per 5 points scored over CR 15, minimum 1 hour).",
        "notes": "Skill"
      }
    ]
  }
];

export const CANONICAL_SPHERES = [
  {
    "id": "sentinels",
    "name": "Sentinels (The Stabilizers)",
    "keywords": [
      "sentinel",
      "stabilizer"
    ]
  },
  {
    "id": "operatives",
    "name": "Operatives (The Artisans)",
    "keywords": [
      "operative",
      "artisan"
    ]
  },
  {
    "id": "visionaries",
    "name": "Visionaries (The Idealists)",
    "keywords": [
      "visionar",
      "idealist"
    ]
  },
  {
    "id": "savants",
    "name": "Savants (The Rationals)",
    "keywords": [
      "savant",
      "rational"
    ]
  }
];

export const getGroupedArchetypes = (archetypesList = DEFAULT_ARCHETYPES) => {
  const list = (Array.isArray(archetypesList) && archetypesList.length > 0) ? archetypesList : DEFAULT_ARCHETYPES;
  const groups = {
    'Sentinels (The Stabilizers)': [],
    'Operatives (The Artisans)': [],
    'Visionaries (The Idealists)': [],
    'Savants (The Rationals)': []
  };
  const otherGroup = [];

  list.forEach(arch => {
    const rawSphere = (arch.sphere || arch.category || '').toLowerCase();
    const matched = CANONICAL_SPHERES.find(s => s.keywords.some(k => rawSphere.includes(k)));
    if (matched) {
      groups[matched.name].push(arch);
    } else {
      otherGroup.push(arch);
    }
  });

  Object.keys(groups).forEach(sphereName => {
    groups[sphereName].sort((a, b) => (a.name || a.title || '').localeCompare(b.name || b.title || ''));
  });
  otherGroup.sort((a, b) => (a.name || a.title || '').localeCompare(b.name || b.title || ''));

  const result = Object.entries(groups).filter(([_, items]) => items.length > 0);
  if (otherGroup.length > 0) {
    result.push(['Other Archetypes', otherGroup]);
  }
  return result;
};
