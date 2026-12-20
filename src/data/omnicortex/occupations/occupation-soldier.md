---
id: occupation-soldier
v6_id: occupation_soldier
queue_id: Q-184
name: Soldier
category: occupations
field: Military & Combat
base_ws: 1
starting_wealth: 1
wealth_modifier: Base WS 1
economic_context: >-
  13 Cr = Base 0 [10 Cr] x 1.30 unadorned enlisted military pay and personal kit
  baseline, supplemented by unit quartermaster issue under
  1.01.StartingWealthAndMeta and 2.00.WealthAndLiquidity; combines with Origin
  WS Mod, Faction WS Mod, +1 WS per 5-Rank practiced Vocation stage across
  Stages 1–6 per LAW-15, and Background Trait adjustments up to the global Max
  +2 WS Background Trait Cap per LAW-04
overview: ''
recommended_feature_category: Combat Features
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
professional_skills: &ref_0
  - Combat (Any)
  - Athletics
  - Intimidate
  - Knowledge (Tactics)
  - Medicine
  - Vocation (Soldier)
  - Vocation (Demolitionist)
recommended_skills: *ref_0
archetypes:
  - The Legionnaire
  - The Demolisher
  - The Ghost
  - The Tactician
  - The Field Medic
  - The Shock Trooper
  - The Operative
  - The Mystic
traits:
  - Background
  - Trade Tools
  - High Pay
  - Professionalism
  - Adaptable
  - Attention to Detail
  - Combat Training
  - Cool
  - Cunning
  - Discipline
  - Loyal
  - Observant
  - Physical Prowess
  - Rapid Response
  - Resourceful
  - Stalker
  - Strategic
  - Team-Oriented
  - Versatile
  - Well-Equipped
traits_detail:
  - id: trait-background
    name: Background
    tier: Common
    classification: Occupational Trait
    description: >-
      Prior service as a frontier scout, security constable, combat builder, or
      starship pilot before enlisting or taking mercenary contracts.
    desc: >-
      Prior service as a frontier scout, security constable, combat builder, or
      starship pilot before enlisting or taking mercenary contracts.
    mechanic: >-
      Gain 1 Occupational Trait from a chosen Secondary Occupation (and unlock
      that Secondary Occupation's trait roster and Curated Recommended Features
      at -1 CP for subsequent 1-CP / 1-AP customization; does not grant a second
      20-SP pool or second Base WS). May be taken multiple times, selecting a
      different trait each time.
    mechanics: >-
      Gain 1 Occupational Trait from a chosen Secondary Occupation (and unlock
      that Secondary Occupation's trait roster and Curated Recommended Features
      at -1 CP for subsequent 1-CP / 1-AP customization; does not grant a second
      20-SP pool or second Base WS). May be taken multiple times, selecting a
      different trait each time.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-trade-tools
    name: Trade Tools
    tier: Common
    classification: Occupational Trait
    description: >-
      Issued service weaponry, composite battle-plate, tactical HUD visors,
      field trauma kits, or heavy ordnance harnesses.
    desc: >-
      Issued service weaponry, composite battle-plate, tactical HUD visors,
      field trauma kits, or heavy ordnance harnesses.
    mechanic: >-
      +2 Equipment bonus for occupational gear requisition and job-specific
      tactical, medical, or demolition tool checks (2.00.CraftingAndValuation;
      non-stacking with Well-Equipped on the exact same requisition roll per
      LAW-04).
    mechanics: >-
      +2 Equipment bonus for occupational gear requisition and job-specific
      tactical, medical, or demolition tool checks (2.00.CraftingAndValuation;
      non-stacking with Well-Equipped on the exact same requisition roll per
      LAW-04).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-high-pay
    name: High Pay
    tier: Common
    classification: Occupational Trait
    description: >-
      Retained on lucrative private military contracts, chartered house-guard
      stipends, or high-hazard special-operations pay.
    desc: >-
      Retained on lucrative private military contracts, chartered house-guard
      stipends, or high-hazard special-operations pay.
    mechanic: >-
      +2 Starting Wealth Score (WS) bonus (subject to the global Max +2 WS
      Background Trait Cap across all Faction, Origin, and Occupation Traits
      combined; further starting Wealth increases use Benefit [Wealth] in
      1.08.GeneralFeatures or EUFT CP-to-WS tiers in 2.00.WealthAndLiquidity).
    mechanics: >-
      +2 Starting Wealth Score (WS) bonus (subject to the global Max +2 WS
      Background Trait Cap across all Faction, Origin, and Occupation Traits
      combined; further starting Wealth increases use Benefit [Wealth] in
      1.08.GeneralFeatures or EUFT CP-to-WS tiers in 2.00.WealthAndLiquidity).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-professionalism
    name: Professionalism
    tier: Common
    classification: Occupational Trait
    description: >-
      Decorated service record and respected standing across military commands,
      veteran legions, and mercenary guilds.
    desc: >-
      Decorated service record and respected standing across military commands,
      veteran legions, and mercenary guilds.
    mechanic: >-
      +2 Reputation bonus within relevant armed forces, peacekeeping corps,
      veteran brotherhoods, or security circles.
    mechanics: >-
      +2 Reputation bonus within relevant armed forces, peacekeeping corps,
      veteran brotherhoods, or security circles.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-adaptable
    name: Adaptable
    tier: Basic
    classification: Occupational Trait
    description: Able to adapt to new situations quickly and can think on their feet.
    desc: Able to adapt to new situations quickly and can think on their feet.
    mechanic: >-
      +2 bonus to one specific Skill Check; may reassign the chosen Skill daily
      after a Full Rest.
    mechanics: >-
      +2 bonus to one specific Skill Check; may reassign the chosen Skill daily
      after a Full Rest.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-attention-to-detail
    name: Attention to Detail
    tier: Basic
    classification: Occupational Trait
    description: >-
      Pay attention to details and are able to spot potential threats before
      they become a problem.
    desc: >-
      Pay attention to details and are able to spot potential threats before
      they become a problem.
    mechanic: >-
      +2 bonus to Alertness (INT + WIS Perception Base) checks (1.01.Perception
      & 1.07.Mental.Core).
    mechanics: >-
      +2 bonus to Alertness (INT + WIS Perception Base) checks (1.01.Perception
      & 1.07.Mental.Core).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-combat-training
    name: Combat Training
    tier: Basic
    classification: Occupational Trait
    description: >-
      Extensive training in combat tactics, weapons handling, and hand-to-hand
      combat.
    desc: >-
      Extensive training in combat tactics, weapons handling, and hand-to-hand
      combat.
    mechanic: >-
      +2 bonus to one chosen Combat Skill (Defense, Melee, Ranged, Unarmed,
      Ballistic, Heavy Weapons, Energy, or Heavy Energy in 1.07.Combat; obeys
      LAW-04 Cross-Pillar Non-Stacking on the same Combat Skill).
    mechanics: >-
      +2 bonus to one chosen Combat Skill (Defense, Melee, Ranged, Unarmed,
      Ballistic, Heavy Weapons, Energy, or Heavy Energy in 1.07.Combat; obeys
      LAW-04 Cross-Pillar Non-Stacking on the same Combat Skill).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-cool
    name: Cool
    tier: Basic
    classification: Occupational Trait
    description: Able to remain calm and focused even in high-pressure situations.
    desc: Able to remain calm and focused even in high-pressure situations.
    mechanic: +2 bonus to Willpower (Wisdom) Saving Throws (1.01.Attributes).
    mechanics: +2 bonus to Willpower (Wisdom) Saving Throws (1.01.Attributes).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-cunning
    name: Cunning
    tier: Basic
    classification: Occupational Trait
    description: >-
      Rely on their wits and cunning to achieve their objectives, often using
      deception and misdirection to outsmart their enemies.
    desc: >-
      Rely on their wits and cunning to achieve their objectives, often using
      deception and misdirection to outsmart their enemies.
    mechanic: >-
      Grants an additional +1 bonus to tactical combat maneuvers when benefiting
      from tactical Edge (3.00.Edge & 3.00 COMBAT).
    mechanics: >-
      Grants an additional +1 bonus to tactical combat maneuvers when benefiting
      from tactical Edge (3.00.Edge & 3.00 COMBAT).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-discipline
    name: Discipline
    tier: Basic
    classification: Occupational Trait
    description: >-
      Disciplined and able to follow orders without question, even in
      high-pressure situations.
    desc: >-
      Disciplined and able to follow orders without question, even in
      high-pressure situations.
    mechanic: >-
      +2 bonus to Vocation (Soldier) checks (1.07.Mental.Vocation) and Knowledge
      (Tactics) checks (1.07.Mental.Knowledge.N_T; non-stacking on the same
      check per LAW-04).
    mechanics: >-
      +2 bonus to Vocation (Soldier) checks (1.07.Mental.Vocation) and Knowledge
      (Tactics) checks (1.07.Mental.Knowledge.N_T; non-stacking on the same
      check per LAW-04).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-loyal
    name: Loyal
    tier: Basic
    classification: Occupational Trait
    description: Fiercely loyal to their comrades and their mission.
    desc: Fiercely loyal to their comrades and their mission.
    mechanic: >-
      Roll Willpower Saving Throws and Resistance Checks against Domination and
      Mind-Control effects at Advantage (+1d10, keep highest 2 dice).
    mechanics: >-
      Roll Willpower Saving Throws and Resistance Checks against Domination and
      Mind-Control effects at Advantage (+1d10, keep highest 2 dice).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-observant
    name: Observant
    tier: Basic
    classification: Occupational Trait
    description: 'Alert and observant, constantly scanning the area for potential threats.'
    desc: 'Alert and observant, constantly scanning the area for potential threats.'
    mechanic: >-
      May Take 10 on Alertness (INT + WIS Perception Base) checks, even on
      active perimeter watch (1.01.Perception).
    mechanics: >-
      May Take 10 on Alertness (INT + WIS Perception Base) checks, even on
      active perimeter watch (1.01.Perception).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-physical-prowess
    name: Physical Prowess
    tier: Basic
    classification: Occupational Trait
    description: >-
      Physically fit and strong, can endure long periods of physical activity
      and combat.
    desc: >-
      Physically fit and strong, can endure long periods of physical activity
      and combat.
    mechanic: >-
      +1 bonus to Might (Strength) checks and Saving Throws and +1 bonus to
      Fortitude (Stamina) Saving Throws and Checks (1.01.Attributes; obeys
      Cross-Pillar Non-Stacking with identical +1 Might or +1 Fortitude
      background traits).
    mechanics: >-
      +1 bonus to Might (Strength) checks and Saving Throws and +1 bonus to
      Fortitude (Stamina) Saving Throws and Checks (1.01.Attributes; obeys
      Cross-Pillar Non-Stacking with identical +1 Might or +1 Fortitude
      background traits).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-rapid-response
    name: Rapid Response
    tier: Basic
    classification: Occupational Trait
    description: >-
      Able to respond quickly to threats and can act decisively in high-pressure
      situations.
    desc: >-
      Able to respond quickly to threats and can act decisively in high-pressure
      situations.
    mechanic: +2 bonus to Initiative checks (3.00 COMBAT).
    mechanics: +2 bonus to Initiative checks (3.00 COMBAT).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-resourceful
    name: Resourceful
    tier: Basic
    classification: Occupational Trait
    description: >-
      Able to make weapons out of anything and can adapt to new situations
      quickly.
    desc: >-
      Able to make weapons out of anything and can adapt to new situations
      quickly.
    mechanic: >-
      Once per day (recharging on a Full Rest), roll one Skill Check of your
      choice at Advantage (+1d10, keep highest 2 dice;
      1.07.Mechanics.SynergyAndAdvantage).
    mechanics: >-
      Once per day (recharging on a Full Rest), roll one Skill Check of your
      choice at Advantage (+1d10, keep highest 2 dice;
      1.07.Mechanics.SynergyAndAdvantage).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-stalker
    name: Stalker
    tier: Basic
    classification: Occupational Trait
    description: Skilled in stealth and able to move without detection.
    desc: Skilled in stealth and able to move without detection.
    mechanic: >-
      May Take 10 on Stealth checks, even when rushed or under active watch
      (1.07.Physical).
    mechanics: >-
      May Take 10 on Stealth checks, even when rushed or under active watch
      (1.07.Physical).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-strategic
    name: Strategic
    tier: Basic
    classification: Occupational Trait
    description: >-
      Experienced in planning and executing missions, skilled at analyzing the
      battlefield and making strategic decisions.
    desc: >-
      Experienced in planning and executing missions, skilled at analyzing the
      battlefield and making strategic decisions.
    mechanic: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; stacks with Versatile if both
      distinct martial traits are purchased; 0 KP may ever be spent on
      Metaphysics per LAW-20).
    mechanics: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; stacks with Versatile if both
      distinct martial traits are purchased; 0 KP may ever be spent on
      Metaphysics per LAW-20).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-team-oriented
    name: Team-Oriented
    tier: Basic
    classification: Occupational Trait
    description: >-
      Able to work in teams and coordinate their efforts to achieve their
      objectives.
    desc: >-
      Able to work in teams and coordinate their efforts to achieve their
      objectives.
    mechanic: >-
      Grants an additional +1 to Aid Another bonuses granted to squadmates on
      cooperative checks and tactical support
      (1.07.Mechanics.SynergyAndAdvantage).
    mechanics: >-
      Grants an additional +1 to Aid Another bonuses granted to squadmates on
      cooperative checks and tactical support
      (1.07.Mechanics.SynergyAndAdvantage).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-versatile
    name: Versatile
    tier: Basic
    classification: Occupational Trait
    description: >-
      Able to operate in a variety of environments, including underwater and in
      zero-gravity.
    desc: >-
      Able to operate in a variety of environments, including underwater and in
      zero-gravity.
    mechanic: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP on Metaphysics per LAW-20;
      underwater traversal pairs with canonical Athletics / Swimmer Swim speed
      rules per LAW-22).
    mechanics: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP on Metaphysics per LAW-20;
      underwater traversal pairs with canonical Athletics / Swimmer Swim speed
      rules per LAW-22).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-well-equipped
    name: Well-Equipped
    tier: Basic
    classification: Occupational Trait
    description: Equipped with the latest technology and weaponry.
    desc: Equipped with the latest technology and weaponry.
    mechanic: >-
      +2 Equipment bonus to military ordnance requisition, armory provisioning,
      and field-stripping maintenance checks (2.00.CraftingAndValuation;
      non-stacking with Trade Tools on the same requisition check).
    mechanics: >-
      +2 Equipment bonus to military ordnance requisition, armory provisioning,
      and field-stripping maintenance checks (2.00.CraftingAndValuation;
      non-stacking with Trade Tools on the same requisition check).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
recommended_features: &ref_1
  - Combat Features
  - Burst Attack
  - Combat Reflexes
  - Combat Skill Focus
  - Dead Aim
  - Defensive Combat Training
  - Dodge
  - Precision Strike
  - Weapon Focus
  - Weapon Specialization
  - Tough
features: *ref_1
recommended_species:
  - Draconian (Scaled Aeld)
  - Janissary (Gen-E)
  - Impyrium Regi (Gen-E)
  - Rautha Human
  - Graa (Auluran Heavy)
  - Dar (Auluran Hunter)
  - Maantene (Recon Expression)
  - Qeric
  - Weti
  - Sentient Machine (Free Droid)
  - Kovian
  - Vajar (Wilder)
  - Tozen
  - Wildling
  - Koda (Auluran Worker)
  - Caprian
  - Aquatican (Gen-E)
  - Gen-E (Base Engineered Human)
  - Chimera (Gen-E)
  - Digon (Gen-E)
  - Argynt Human
  - Human (Base)
  - Cyberform Human
  - Draconic Human
  - Dwerg Human
  - Nian Human
  - Risakin (Giant Folk)
  - Jorni
  - Kannid
  - Murex (Foundation Expression)
  - Rakne (Infiltration Expression)
  - Riezen (Divergent Swarm)
  - Syndess (Pilot Expression)
  - Kongi
  - Orll
  - Gra'or
  - Praeti
  - Eakren (Corrupted Aberration)
  - Android
  - Biomechanical Synthetic
  - Golem (Arcane Construct)
  - Vassoth
recommended_factions:
  - Military Faction Template
  - Impyrium Dominion
  - Dracon Dynasty
  - Mercenary Faction Template
  - Radiant Impyrium
  - The Silvermoon Vanguard
  - Draconian Order
  - Auluran Clans
  - Coalition of Independent Worlds
  - Kitin Collective (The Star Hive)
  - Kovian Tribunal
  - Vajar Tribes
  - Alien Faction Template
  - Cosmic Justice Faction Template
  - Genetic Engineering Faction Template
  - Hive Mind Faction Template
  - Planetary Faction Template
  - Rebel Faction Template
  - Space Pirate Faction Template
recommended_origins:
  - Militaristic
  - Hostile
  - Colony
  - Industrial
  - Spacer
keywords: >-
  fireteam, ballistic-plating, assault-rifle, combat-rig, trench-warfare,
  breaching-charge, perimeter-defense, unit-cohesion, drill-instructor,
  field-rations, tactical-reload, forward-fire-base, military-discipline,
  operational-readiness
negative_keywords: >-
  pacifist-retreat, unarmed-surrender, treasonous-desertion, careless-disregard,
  undisciplined-riot, ivory-tower-academic, delicate-socialite
description: >-
  The complete professional warfare, combined-arms doctrine, orbital
  shock-infantry, heavy ordnance, battlefield triage, powered armor assault, and
  special-operations career module for 12. Soldier (Base WS 1) in Tangent SF RP,
  uniting 100% of dual-archive career lore, the 5-Hub Orbital Drop-Citadels,
  Bastion Fortresses & Free-Company Garrisons Gazetteer, 20-SP Combat +
  Athletics + Intimidate + Knowledge (Tactics, Medicine) + Vocation (Soldier,
  Demolitionist) Professional Skill rules, Dual-Access Recommended Features
  (100% Combat Features + 10 Curated Signature 1.08 Features), 8 Playable Career
  Archetypes + 4 Layer-1 Persona Seeds, 20 Unified Occupational Traits (4
  Universal + 16 Specialized), a deterministic 6-Row CR 15–35 EUFT
  Combined-Arms, Battle-Plate & Exosuit Kit Table, and the 11-Polity Composable
  Layer-1 + Layer-2 HI-FI CHROMA Character Visual Matrix.
costs:
  cp: 0
  bp: 0
modifiers: []
modifications: []
critical_details:
  score: ''
  effect: []
  success_effect: []
  failure_effect: []
sockets:
  max: 0
  used: 0
  tier: Socket
  allocated: []
---

***1.06.12. OCCUPATION***

***SOLDIER (BASE WS 1\)***

* **Queue ID and Roster Classification:** **Q-184 — BACKGROUND MODULE — CLEAN EDITION** (Playable Occupation 12 of 13 in [operator/occupations/](https://drive.google.com/drive/folders/1uR5yP70lOAPrCYZit442Dw5-wju4DANc) within the 310 Active Native Google Documents of [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** Tangent SFRP v1.0/operator/occupations/1.06.Soldier  
* **Breadcrumb and Symmetrical Background Authority (**LAW-01 **through** LAW-43**):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (Q-001), standalone aesthetic engine [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (00.03), [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (Q-004), [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) (Q-007), [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) (Q-009), [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) (Q-011), adjacent background hubs [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) (Q-117) and [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (Q-160), and parent career hub [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) (Q-172). Every Operator receives **60 Background Skill Ranks** at 0 CP (20 SR Faction \+ 20 SR Origin \+ 20 SR Occupation; Rank 11 Base Skill Creation Cap, Rank 6+ Spec prerequisite per LAW-05, **\+1 WS per 5-Rank practiced Vocation stage** across Stages 1–6, and **2 x Personal ML starting cap on Metafocus Discipline Focus Skills** per LAW-15), **6 Free Background Traits** at 0 CP (2 Faction \+ 2 Origin \+ 2 Occupation; \+1 CP / 1 AP per extra trait, governed by Cross-Pillar Non-Stacking and **Max \+2 WS total** across all Background Traits per LAW-04), and **Dual-Access Recommended Features** (\-1 CP discount to 2 CP, minimum 1 CP floor per RIP-006). Enforces 2d10 Defender Wins All Ties, Base Score \- 10 fumble, & 0 Vitality-to-Health critical bypass (LAW-06, LAW-10), AP \= Award Points vs. MP \= Matrix Points & Weapon Penetration (LAW-02), Cross-Domain Diminishing Returns Armor DR (LAW-03), **Vocation (Engineer) Rank 6+ Synthetic/Vehicle Structure Point repair** (CR \= 15 \+ Area Structure Damage per LAW-12), **LAW-44 WIS Perception Track** (WIS \+ Skill Rank \+ INT bonus/penalty), **0 KP Essence-only Metaphysics** (LAW-20), **CR 15 Medicine trauma stabilization** (LAW-21), Swim speed standardization (LAW-22), mandatory EUFT Ꞓ / WS hardware cost on all augmentations (LAW-13), Personal **TL 3 / ML 3 at 0 CP** baseline (LAW-32, LAW-34, LAW-35), and strict 27\-Vocation vs. 20\-Knowledge skill taxonomy (LAW-43).  
* **Archive Provenance:** Synthesized 100% unabridged from Source A ([1.06.Soldier.md](https://drive.google.com/file/d/1_mN7misGXWQ8dAIT07m-jSK_l02yo9Ro/view)) and Source B ([1.06 OCCUPATION \- SOLDIER](https://docs.google.com/document/d/1g68zdlXyhkBUrJA19daHNOvhglzyXaAsYswBQFbTGJc/edit) & [1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit)), with resolved Stage-2 discrepancies archived in [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) and indexed in [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Focus Statement:** The complete professional warfare, combined-arms doctrine, orbital shock-infantry, heavy ordnance, battlefield triage, powered armor assault, and special-operations career module for **12\. Soldier (**Base WS 1**)** in **Tangent SF RP**, uniting 100% of dual-archive career lore, the 5\-Hub Orbital Drop-Citadels, Bastion Fortresses & Free-Company Garrisons Gazetteer, 20-SR Combat \+ Athletics \+ Intimidate \+ Knowledge (Tactics) and standalone Medicine \+ Vocation (Soldier, Demolitionist) Professional Skill rules, Dual-Access Recommended Features (100% Combat Features \+ 10 Curated Signature 1.08 Features), 8 Playable Career Archetypes \+ 4 Layer-1 Persona Seeds, 20 Unified Occupational Traits (4 Universal \+ 16 Specialized), a deterministic 6\-Row CR 15–35 EUFT Combined-Arms, Battle-Plate & Exosuit Kit Table, and the 11\-Polity Composable Layer-1 \+ Layer-2 Tri-Modal HI-FI Character Visual Matrix.

## ***PART I — ALIGNMENT AND SUMMARY MATRIX***

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Career Lore, Bastion Fortresses Gazetteer, Skills, Features & Archetypes** | Source A ([1.06.Soldier.md](https://drive.google.com/file/d/1_mN7misGXWQ8dAIT07m-jSK_l02yo9Ro/view)) \+ Source B ([1.06 OCCUPATION \- SOLDIER](https://docs.google.com/document/d/1g68zdlXyhkBUrJA19daHNOvhglzyXaAsYswBQFbTGJc/edit)) \+ [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **Base WS 1** (13 Ꞓ enlisted military pay baseline); 20 SR Professional Skills (All 8 Combat Skills, Athletics, Intimidate, Knowledge \[Tactics\], standalone Medicine, & Vocation \[Soldier, Demolitionist\] to Rank 11 per LAW-15, LAW-21, & LAW-43); Dual-Access \-1 CP Features (RIP-006) | Establishes frontline military & mercenary identity, 5 canonical Orbital Drop-Citadels & Garrisons, 100% Combat Features \+ 10 Curated 1.08 Features, and 8 Career Tracks \+ 4 Layer-1 Persona Seeds. |
| **Part III — Unified 20-Trait Catalog & EUFT Combined-Arms / Battle-Plate / Exosuit Kit** | Source A (4 Universal \+ 16 Specialized) \+ Source B ([1.06 OCCUPATION \- SOLDIER](https://docs.google.com/document/d/1g68zdlXyhkBUrJA19daHNOvhglzyXaAsYswBQFbTGJc/edit)) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) \+ [3.00 COMBAT](https://docs.google.com/document/d/1AAzeqnC2sjISentMrVmij0L4fpakQVwJ5LrCLrkWV14/edit) (LAW-03, LAW-04, LAW-13, LAW-44, LAW-19, LAW-20, LAW-43) | Select 2 Free Occupational Traits (0 CP) from 20 Unified Options; \+1 CP / 1 AP per Extra Trait; LAW-43 *Discipline* (Vocation \[Soldier\] & Knowledge \[Tactics\]), 3.00.Edge *Cunning*, LAW-19 \+1 Max KP *Strategic / Versatile*, & LAW-04 Max \+2 WS Cap | Preserves 100% of Source A and Source B Soldier traits sequentially (1–20) with zero double-printing alongside deterministic CR 15–35 EUFT trauma/breach packs, DR 6 flak-plate, demolition harnesses, DR 8 drop-marine armor, adrenal-reflex implants, and assault exosuits. |
| **Part IV — Composable Layer-1 \+ Layer-2 Tri-Modal HI-FI Matrix (11 Polities)** | Source B ([1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit) — 12\. SOLDIER) \+ Source A (*Murex* Shock-Phalanx Trooper) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (LAW-36–LAW-43) | 11 Major Polities (10 Core Factions \+ [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) Composable Layer-1 (\[CONTENT PROMPT\]) \+ Layer-2 (\[GUIDANCE PROMPT\]) Profiles | Pure Tangent combined-arms silhouettes, secular [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) Solar Legionnaire & [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) Orbital Drop-Marine, [1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) Aether-Blade Dancer, zero-organic [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) *Heavy Consensus War-Frame*, and *Murex* Phalanx Troopers paired with 00.03. |

## ***PART II — SOCIOLOGICAL CAREER PROFILE, BASTION FORTRESSES GAZETTEER, PROFESSIONAL SKILLS, RECOMMENDED FEATURES AND PLAYABLE ARCHETYPES***

### ***1\. SOCIOLOGICAL CAREER LORE, OPERATIONAL IDENTITY AND BASTION FORTRESSES GAZETTEER***

* **Occupation Designation:** **12\. Soldier** (Q-184 — Professional Warfare, Combined Arms, Tactical Command, Frontline Triage, Powered Assault, and Border Defense)  
* **EUFT Base Wealth Score:** **Base WS 1** (13 Ꞓ \= Base 0 \[10 Ꞓ\] x 1.30 unadorned enlisted military pay and personal kit baseline, supplemented by unit quartermaster issue under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit); combines with Origin WS Mod, Faction WS Mod, **\+1 WS per 5-Rank practiced Vocation stage** across Stages 1–6 per LAW-15, and Background Trait adjustments up to the global **Max \+2 WS Background Trait Cap** per LAW-04)  
* **Sociological Career Overview (**LAW-27 **Verbatim Restoration):**  
  * A Soldier can be described as a highly trained and versatile combatant, skilled in various forms of warfare and tactics. They are often responsible for protecting their allies, engaging in direct combat with enemies, and carrying out strategic operations.  
  * Soldiers must be able to think quickly and make decisions under pressure. They must also be able to work as part of a team and follow orders. Soldiers play a vital role in protecting the faction they serve and its citizens. They are often the first to respond to natural disasters and other emergencies. They also help keep the peace and protect their faction's borders. Soldiers are brave and dedicated individuals who put their lives on the line to serve their faction's interest.  
* **Canonical Exemplar Orbital Drop-Citadels, Bastion Fortresses and Free-Company Garrisons (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)**):**  
  * **Aurelia Solar Legion Citadels & Ascendancy Peacekeeper Precints (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **&** [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit)**):** Secular white-and-gold phalanx armories (LAW-37) drilling Solar Legionnaires in lockstep formation, contrasted against clean cobalt-and-*Psycholith* Ascendancy civic defense garrisons (LAW-40) equipped for non-lethal crisis containment.  
  * **Premius Orbital Drop-Pod Rings & Entari Chartered House Armories (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) **&** [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit)**):** Secular corporate orbital assault carriers (LAW-37) launching rail-rifle Drop-Marines and gilded Combine honor-guard barracks (LAW-39) defending ring-gate vaults with plasma-glaives.  
  * **Draconis Highland Keeps & Alterian Blade-Sanctums (**[1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) **&** [1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit)**):** Basalt border fortresses manned by House Men-at-Arms with induction halberds and luminous spire courtyards where [1.03.Aeld.Alterian (Celestine)](https://docs.google.com/document/d/1mb92HVgtL3Ssl_gdeRhdQ7AblfDp20NZDhKM1UFqEsI/edit) Aether-Blade Dancers perfect twin-sabre forms.  
  * **Copia Free-Company Muster Halls & Outworld Homestead Trench-Lines (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) **&** [1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit)**):** Hard-bitten TL 3 mercenary hiring halls (LAW-35) and ferro-sandbag rim perimeters held by volunteer Homestead Militia Riflemen.  
  * **Auluran Graa War-Groves, Mekan Foundry Staging Bays & Murex Swarm Bulwarks (**[1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit)**,** [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit)**, &** [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)**):** Canopy bastions of [1.03.Aulurans.Graa](https://docs.google.com/document/d/1tVWo81e83IVnhH-WW6r6EhhW2KrQbkBtyetgEWCCdxc/edit) Shock-Vanguards, zero-organic Consensus War-Frame bays (LAW-39), and Star-Hive breach fronts spearheaded by [1.03.Kitin.Murex](https://docs.google.com/document/d/1eJebBVlpreOCYCcCn6mEwvpakz0Oys-lCfM9OojOIHU/edit) Shock-Phalanx Troopers.

### ***2\. CANONICAL PROFESSIONAL SKILLS (20 SR ALLOCATION AT 0 CP — RANK 11 CREATION CAP, LAW-05, LAW-06, LAW-15, LAW-21 & LAW-43 GOVERNANCE)***

Operators selecting **Soldier** receive **20 Skill Ranks (SR)** at 0 CP to distribute across **All 8 Combat Skills**, **Athletics**, **Intimidate**, **Knowledge (Tactics) and standalone Medicine**, and **Vocation (Soldier, Demolitionist)** (1 SR \= 1 Skill Rank; Rank 11 Base Skill Creation Cap across combined background and customization points, Rank 6 Trained recommended operational baseline):

* 

| Eligible Professional Skill | Governing Base & Creation Cap | Combined-Arms, Command & Battlefield Application (LAW-43) |
| :---- | :---- | :---- |
| **All 8 Combat Skills** ([1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit)) | **STR or AGI** \| **Rank 11 Cap** (2d10 Defender Wins All Opposed Combat Ties per LAW-06) | Complete martial access across Archaic (Defense, Melee, Ranged, Unarmed), Modern (Ballistic, Heavy Weapons), and Advanced (Energy, Heavy Energy) combat disciplines across the 6\-Stage Action Tier curve (Ranks 1–5 1st action, Ranks 6–10 2nd at \-5, Rank 11 3rd at \-10). |
| **Athletics** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) | **Strength (STR)** \| **Rank 11 Cap** | Forced marches in full battle-plate, trench vaulting, grappling leverage, zero-G boarding propulsion, and amphibious combat swimming (LAW-22). |
| **Intimidate** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)) | **Charisma (CHA)** \| **Rank 11 Cap** | Suppressing enemy resolve, enforcing perimeter checkpoints, and commanding surrender without expending ammunition. |
| **Knowledge (Tactics) & Standalone Medicine** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit) & [1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | **Intellect (INT)** \| **Rank 11 Cap** | Combined-arms fire-and-maneuver doctrine, ambush geometry, and logistics timing (Knowledge \[Tactics\]), paired with frontline **CR 15 Medicine Mortality-State trauma stabilization** and 2x Long-Term Care recovery (LAW-10, LAW-21, LAW-43). |
| **Vocation (Soldier, Demolitionist)** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) | **WIS / INT or CHA** \| **Rank 11 Cap** (**\+1 WS per 5-Rank practiced stage** across Stages 1–6 per LAW-15) | Professional military protocol, garrison operations, watch routines, and mercenary contract execution (Vocation \[Soldier\]), plus shaped-charge breaching, mine clearance, and ordnance disposal (Vocation \[Demolitionist\]) per LAW-43. |

* **Specializations, Precision Strike & Empowered Focus Caps (**LAW-05**,** LAW-15**,** LAW-20**):** Purchasing any 1-SR Skill Specialization (Ranks 1–10, [1.07.Mechanics.Specialization](https://docs.google.com/document/d/17eBeZumKO-iLADA-ULiT74NWRQMXr96pq2kdTDK1afM/edit)) — such as *Assault Carbines*, *Solar Halberds*, *Combat Triage* (*First Aid* specialty under Medicine), or *Breaching Charges* — requires **Base Skill Rank 6+** in the parent skill. Single-attack damage dice consolidation requires the **Precision Strike** Combat Feature chain (Skill 6 \-\> 2x, Skill 11 \-\> 3x, Skill 16 \-\> 4x base weapon dice in [1.08.CombatFeatures.D\_W](https://docs.google.com/document/d/1Pb4oi5MvXf80RzyOFjOZFHsq9Xx1Jy9AYE2QtwhpvBk/edit)). *Empowered* warfighters who take *Awakened* to channel [4.00.Mental](https://docs.google.com/document/d/1HjcBpX83gSPxpQHwMsAXhyf8v8q6w2zBq7dG39CqFd0/edit) or elemental/kinetic disciplines obey the **2 x Personal ML starting Focus cap** (LAW-15) and **0 KP Essence-only Metaphysics** (LAW-20).

### ***3\. DUAL-ACCESS RECOMMENDED FEATURES (\-1 CP DISCOUNT: 2 CP INSTEAD OF 3 CP, MIN 1 CP FLOOR — RIP-006)***

Per **LAW-04** and **RIP-006** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) Sec. III), selecting **Soldier** (as Primary Occupation, or Secondary Occupation via *Background*) grants **\-1 CP Recommended Feature discount eligibility** (2 CP instead of 3 CP, stacking with Species, Faction, and Origin discounts down to a **1 CP minimum floor**) across **100% of** [1.08.CombatFeatures](https://docs.google.com/document/d/1EVVITcnpyDTn-zFQ3ZSxIRLyBvWfu7vHrIxf6dMtrMw/edit) **and** [1.08.CombatFeatures.D\_W](https://docs.google.com/document/d/1Pb4oi5MvXf80RzyOFjOZFHsq9Xx1Jy9AYE2QtwhpvBk/edit) **PLUS** the **10 Curated Signature Soldier Features** below:

| Recommended Feature | Compendium Module | Discounted Cost | Combined-Arms, Firepower & Survival Synergy |
| :---- | :---- | :---- | :---- |
| **All Combat Features (Full Category)** | [1.08.CombatFeatures](https://docs.google.com/document/d/1EVVITcnpyDTn-zFQ3ZSxIRLyBvWfu7vHrIxf6dMtrMw/edit) & [1.08.CombatFeatures.D\_W](https://docs.google.com/document/d/1Pb4oi5MvXf80RzyOFjOZFHsq9Xx1Jy9AYE2QtwhpvBk/edit) | 2 CP (min 1 CP) | Complete category access across ranged marksmanship, close-quarters mastery, heavy ordnance, and defensive tactics. |
| **Burst Attack** | [1.08.CombatFeatures](https://docs.google.com/document/d/1EVVITcnpyDTn-zFQ3ZSxIRLyBvWfu7vHrIxf6dMtrMw/edit) | 2 CP (min 1 CP) | Concentrates automatic Ballistic, Energy, and Heavy Weapons fire for frontline *Infantry* and *Heavy Weapons Specialists*. |
| **Combat Reflexes** | [1.08.CombatFeatures](https://docs.google.com/document/d/1EVVITcnpyDTn-zFQ3ZSxIRLyBvWfu7vHrIxf6dMtrMw/edit) | 2 CP (min 1 CP) | Sharpens battlefield reaction speed, Opportunity responses, and breach readiness. |
| **Combat Skill Focus** | [1.08.CombatFeatures](https://docs.google.com/document/d/1EVVITcnpyDTn-zFQ3ZSxIRLyBvWfu7vHrIxf6dMtrMw/edit) | 2 CP (min 1 CP) | Elevates core accuracy across a primary 1.07.Combat discipline. |
| **Dead Aim** | [1.08.CombatFeatures](https://docs.google.com/document/d/1EVVITcnpyDTn-zFQ3ZSxIRLyBvWfu7vHrIxf6dMtrMw/edit) | 2 CP (min 1 CP) | Rewards braced aiming actions for *Snipers* and long-range overwatch marksmen. |
| **Defensive Combat Training** | [1.08.CombatFeatures.D\_W](https://docs.google.com/document/d/1Pb4oi5MvXf80RzyOFjOZFHsq9Xx1Jy9AYE2QtwhpvBk/edit) | 2 CP (min 1 CP) | Reinforces Defense under Defender Wins All Opposed Combat Ties (LAW-06). |
| **Dodge** | [1.08.CombatFeatures.D\_W](https://docs.google.com/document/d/1Pb4oi5MvXf80RzyOFjOZFHsq9Xx1Jy9AYE2QtwhpvBk/edit) | 2 CP (min 1 CP) | Enhances active evasion in firefights, zero-G boarding corridors, and close-quarters engagements. |
| **Precision Strike** | [1.08.CombatFeatures.D\_W](https://docs.google.com/document/d/1Pb4oi5MvXf80RzyOFjOZFHsq9Xx1Jy9AYE2QtwhpvBk/edit) | 2 CP (min 1 CP) | Consolidates multi-tier skill mastery into 2x / 3x / 4x base weapon damage dice (Skill 6 / 11 / 16). |
| **Weapon Focus** | [1.08.CombatFeatures.D\_W](https://docs.google.com/document/d/1Pb4oi5MvXf80RzyOFjOZFHsq9Xx1Jy9AYE2QtwhpvBk/edit) | 2 CP (min 1 CP) | Signature attack bonus with a chosen service weapon group. |
| **Weapon Specialization** | [1.08.CombatFeatures.D\_W](https://docs.google.com/document/d/1Pb4oi5MvXf80RzyOFjOZFHsq9Xx1Jy9AYE2QtwhpvBk/edit) | 2 CP (min 1 CP) | Adds dedicated damage lethality to the Soldier's signature weapon platform. |
| **Tough** *(Cross-Category Staple)* | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | 2 CP (min 1 CP) | Hardens frontline survivability alongside Cross-Domain Armor DR (LAW-03) and STA Base Toughness. |

### ***4\. PLAYABLE SOLDIER CAREER ARCHETYPES (ALL 8 CANONICAL SPECIALIZATIONS) AND LAYER-1 PERSONA SEEDS***

Uniting 100% of Source A ([1.06.Soldier.md](https://drive.google.com/file/d/1_mN7misGXWQ8dAIT07m-jSK_l02yo9Ro/view)), Source B ([1.06 OCCUPATION \- SOLDIER](https://docs.google.com/document/d/1g68zdlXyhkBUrJA19daHNOvhglzyXaAsYswBQFbTGJc/edit)), and live Compendium career descriptions without omission (LAW-27), mapped to Optional 80-CP Suggested Archetype Guidance Packages ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit), LAW-58):

* **1\. Infantry:** Versatile frontline riflemen, shock troops, and boarding marines trained to seize and hold contested ground across every planetary environment — pairs with \#08 The Shock Trooper, \#10 The Veteran, and \#13 The Legionnaire ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), Ballistic / Energy, and *Discipline*.  
* **2\. Heavy Weapons Specialist:** Ordnance gunners wielding bio-plasma mortars, rotary autocannons, anti-armor missile launchers, and squad-support weapons — pairs with \#07 The Demolisher ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)) and \#50 The Combat-Saboteur ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), Heavy Weapons / Heavy Energy, Vocation (Demolitionist), and *Burst Attack*.  
* **3\. Sniper:** Precision marksmen and counter-battery sharpshooters eliminating high-value targets and providing long-range tactical overwatch — pairs with \#30 The Ghost and \#46 The Quick-Draw ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), *Dead Aim*, *Precision Strike*, and *Observant*.  
* **4\. Tactical Officer:** Commissioned squad leaders, fire-direction officers, and battlefield commanders coordinating combined-arms formations under fire — pairs with \#20 The High Commander ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), \#54 The Commander and \#66 The Officer ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)), and \#93 The Tactician ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), Knowledge (Tactics), and *Strategic*.  
* **5\. Medic:** Frontline corpsmen and combat trauma specialists stabilizing casualties (CR 15 Medicine per LAW-21) amidst active gunfire and hazardous fallout zones — pairs with \#05 The Field Medic ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), Medicine, and *Cool*.  
* **6\. Powered Armor Trooper:** Heavy assault operators piloting mechanized exosuits and sealed battlesuits into high-threat breach zones and vacuum boarding actions — pairs with \#04 The Protector and \#21 The Armorer ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), *Physical Prowess*, and *Well-Equipped*.  
* **7\. Special Forces:** Elite commando, deep-reconnaissance, sabotage, and counter-insurgency operatives deployed behind enemy lines on high-risk missions — pairs with \#38 The Operative and \#27 The Silent Blade ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), *Stalker*, *Cunning*, and *Versatile*.  
* **8\. Empowered:** Metafocus-gifted, bio-augmented, or psionically enhanced warfighters integrating supernatural disciplines (*Awakened* \+ **2 x Personal ML** starting Focus cap per LAW-15, **0 KP** Metaphysics per LAW-20) directly into frontline combat doctrine — pairs with \#78 The Magus ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)) and \#67 The Peacekeeper ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)).  
* **Composable Layer-1 (**\[CONTENT PROMPT\]**) Soldier Persona Seeds (**LAW-42**):**  
  * **1\. Aurelia Solar Phalanx Legionnaire (**LAW-37**):** Towering [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) Infantry (\#13 The Legionnaire) encased in sculpted white-and-gold composite plate with crimson shoulder-mantle and featureless mirror-smooth golden helm, holding a blazing amber Solar Pike energy-halberd at port-arms.  
  * **2\. Premius Orbital Drop-Marine (**LAW-37**):** Angular [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) Powered Armor Trooper (\#08 The Shock Trooper, raised in [1.05.Spacer](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit)) sealed in matte white composite battle-armor with a polarized gold ballistic HUD visor, advancing through drop-pod retro-smoke with a caseless electromagnetic rail-rifle shouldered.  
  * **3\. Copia Free-Company Heavy Gunner (**LAW-35**):** Scarred [1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) Heavy Weapons Specialist (\#07 The Demolisher, raised in [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)) in mismatched olive-and-slate TL 3 ceramic plate painted with unit tally-marks, hip-bracing a belt-fed rotary multi-barrel autocannon with a jaw-clamped tactical vox-bead.  
  * **4\. Murex Bio-Plasma Phalanx Vanguard:** Unyielding [1.03.Kitin.Murex](https://docs.google.com/document/d/1eJebBVlpreOCYCcCn6mEwvpakz0Oys-lCfM9OojOIHU/edit) Shock Trooper (\#08 The Shock Trooper, [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) encased in thick sloped glossy obsidian carapace armor, firing a heavy bio-plasma rifle fed via pulsing emerald Proto-Flux arterial piping.

# ***PART III — UNIFIED 20\-TRAIT CATALOG (4 UNIVERSAL \+ 16 SPECIALIZED) AND EUFT COMBINED-ARMS, BATTLE-PLATE & EXOSUIT KIT***

## ***1\. UNIFIED SOLDIER OCCUPATIONAL TRAITS (SELECT 2 FREE AT 0 CP \| \+1 CP / 1 AP PER EXTRA TRAIT)***

Every **Soldier** selects **2 Free Occupational Traits at** 0 CP from the 20 unified options below (1–4 Universal Common Traits and 5–20 Specialized Soldier Traits, preserving 100% of Source A and Source B prose without duplicate tables per LAW-27), and may purchase additional traits at **1 CP each** during creation or **1 AP each** in play. All selections obey the **Cross-Pillar Non-Stacking Same-Bonus Guardrail** and the **Maximum \+2 WS Background Trait Cap** (LAW-04):

### ***UNIVERSAL COMMON OCCUPATIONAL TRAITS (1–4)***

* **1\. Background (Secondary Occupation Access):**  
  * **Unabridged Career Description:** Prior service as a frontier scout, security constable, combat builder, or starship pilot before enlisting or taking mercenary contracts.  
  * **Canonical Mechanical Benefit:** **Gain 1 Occupational Trait from a chosen Secondary Occupation** (and unlock that Secondary Occupation's trait roster and Curated Recommended Features at \-1 CP for subsequent 1-CP / 1-AP customization; does not grant a second 20-SR pool or second Base WS). May be taken multiple times, selecting a different trait each time.  
* **2\. Trade Tools (Universal):**  
  * **Unabridged Career Description:** Issued service weaponry, composite battle-plate, tactical HUD visors, field trauma kits, or heavy ordnance harnesses.  
  * **Canonical Mechanical Benefit:** **\+2 Equipment bonus** for occupational gear requisition and job-specific tactical, medical, or demolition tool checks ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit); *non-stacking with Well-Equipped on the exact same requisition roll per LAW-04*).  
* **3\. High Pay (Universal —** LAW-04 **Bound):**  
  * **Unabridged Career Description:** Retained on lucrative private military contracts, chartered house-guard stipends, or high-hazard special-operations pay.  
  * **Canonical Mechanical Benefit (**LAW-04**):** **\+2 Starting Wealth Score (**WS**) bonus** *(subject to the global* **Max \+2 WS Background Trait Cap** *across all Faction, Origin, and Occupation Traits combined; further starting Wealth increases use Benefit \[Wealth\] in* [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) *or EUFT CP-to-WS tiers in* [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)*)*.  
* **4\. Professionalism (Universal):**  
  * **Unabridged Career Description:** Decorated service record and respected standing across military commands, veteran legions, and mercenary guilds.  
  * **Canonical Mechanical Benefit:** **\+2 Reputation bonus** within relevant armed forces, peacekeeping corps, veteran brotherhoods, or security circles.

### ***SPECIALIZED SOLDIER CAREER TRAITS (5–20)***

* **5\. Adaptable (Source A & Source B):**  
  * **Unabridged Career Description:** Able to adapt to new situations quickly and can think on their feet.  
  * **Canonical Mechanical Benefit:** **\+2 bonus to one specific Skill Check; may reassign the chosen Skill daily after a Full Rest.**  
* **6\. Attention to Detail (Source A, Source B &** Q-172 **Hub —** LAW-44 **Bound):**  
  * **Unabridged Career Description:** Pay attention to details and are able to spot potential threats before they become a problem.  
  * **Canonical Mechanical Benefit (**LAW-44**):** **\+2 bonus to** Alertness **(LAW-44 WIS Perception Track:** WIS \+ Skill Rank \+ INT bonus/penalty**) checks** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) & [1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)).  
* **7\. Combat Training (Source A & Source B):**  
  * **Unabridged Career Description:** Extensive training in combat tactics, weapons handling, and hand-to-hand combat.  
  * **Canonical Mechanical Benefit:** **\+2 bonus to one chosen** Combat **Skill** (Defense, Melee, Ranged, Unarmed, Ballistic, Heavy Weapons, Energy, or Heavy Energy in [1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit); *obeys LAW-04 Cross-Pillar Non-Stacking on the same Combat Skill*).  
* **8\. Cool (Source A, Source B &** Q-172 **Hub):**  
  * **Unabridged Career Description:** Able to remain calm and focused even in high-pressure situations.  
  * **Canonical Mechanical Benefit:** **\+2 bonus to** Willpower (Wisdom) **Saving Throws** ([1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit)).  
* **9\. Cunning (Source A, Source B &** Q-172 **Hub):**  
  * **Unabridged Career Description:** Rely on their wits and cunning to achieve their objectives, often using deception and misdirection to outsmart their enemies.  
  * **Canonical Mechanical Benefit:** **Grants an additional \+1 bonus to tactical combat maneuvers when benefiting from tactical Edge** ([3.00.Edge](https://docs.google.com/document/d/1FVlWHcDfXX0eQb2PWLZkd84X8tJmrQFwqbjJcF95kRk/edit) & [3.00 COMBAT](https://docs.google.com/document/d/1AAzeqnC2sjISentMrVmij0L4fpakQVwJ5LrCLrkWV14/edit)).  
* **10\. Discipline (Source A, Source B &** Q-172 **Hub —** LAW-43 **Bound):**  
  * **Unabridged Career Description:** Disciplined and able to follow orders without question, even in high-pressure situations.  
  * **Canonical Mechanical Benefit (**LAW-43**):** **\+2 bonus to** Vocation (Soldier) **checks** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) **and** Knowledge (Tactics) **checks** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit); *non-stacking on the same check per LAW-04*).  
* **11\. Loyal (Source A & Source B):**  
  * **Unabridged Career Description:** Fiercely loyal to their comrades and their mission.  
  * **Canonical Mechanical Benefit:** **Roll** Willpower **Saving Throws and Resistance Checks against Domination and Mind-Control effects at Advantage** (\+1d10, keep highest 2 dice).  
* **12\. Observant (Source A, Source B &** Q-172 **Hub —** LAW-44 **Bound):**  
  * **Unabridged Career Description:** Alert and observant, constantly scanning the area for potential threats.  
  * **Canonical Mechanical Benefit (**LAW-44**):** **May Take 10 on** Alertness **(LAW-44 WIS Perception Track:** WIS \+ Skill Rank \+ INT bonus/penalty**) checks, even on active perimeter watch** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)).  
* **13\. Physical Prowess (Source A, Source B &** Q-172 **Hub —** LAW-04 **Bound):**  
  * **Unabridged Career Description:** Physically fit and strong, can endure long periods of physical activity and combat.  
  * **Canonical Mechanical Benefit (**LAW-04**):** **\+1 bonus to** Might (Strength) **checks and Saving Throws and \+1 bonus to** Fortitude (Stamina) **Saving Throws and Checks** ([1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit); *obeys Cross-Pillar Non-Stacking with identical \+1 Might or \+1 Fortitude background traits*).

* **14\. Rapid Response (Source A, Source B &** Q-172 **Hub):**  
  * **Unabridged Career Description:** Able to respond quickly to threats and can act decisively in high-pressure situations.  
  * **Canonical Mechanical Benefit:** **\+2 bonus to Initiative checks** ([3.00 COMBAT](https://docs.google.com/document/d/1AAzeqnC2sjISentMrVmij0L4fpakQVwJ5LrCLrkWV14/edit)).  
* **15\. Resourceful (Source A & Source B):**  
  * **Unabridged Career Description:** Able to make weapons out of anything and can adapt to new situations quickly.  
  * **Canonical Mechanical Benefit:** **Once per day (recharging on a Full Rest), roll one Skill Check of your choice at Advantage** (\+1d10, keep highest 2 dice; [1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)).  
* **16\. Stalker (Source A & Source B):**  
  * **Unabridged Career Description:** Skilled in stealth and able to move without detection.  
  * **Canonical Mechanical Benefit:** **May Take 10 on Stealth checks, even when rushed or under active watch** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)).  
* **17\. Strategic (Source A, Source B &** Q-172 **Hub —** LAW-19 **&** LAW-20 **Bound):**  
  * **Unabridged Career Description:** Experienced in planning and executing missions, skilled at analyzing the battlefield and making strategic decisions.  
  * **Canonical Mechanical Benefit (**LAW-19 **&** LAW-20**):** **Permanently increases Maximum Karma Pool (Max KP) by \+1** above Base 3 \+ max(0, Sum of 6 Attributes) ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *stacks with Versatile if both distinct martial traits are purchased; 0 KP may ever be spent on Metaphysics per LAW-20*).  
* **18\. Team-Oriented (Source A & Source B):**  
  * **Unabridged Career Description:** Able to work in teams and coordinate their efforts to achieve their objectives.  
  * **Canonical Mechanical Benefit:** **Grants an additional \+1 to Aid Another bonuses** granted to squadmates on cooperative checks and tactical support ([1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)).  
* **19\. Versatile (Source A, Source B &** Q-172 **Hub —** LAW-19**,** LAW-20 **&** LAW-22 **Bound):**  
  * **Unabridged Career Description:** Able to operate in a variety of environments, including underwater and in zero-gravity.  
  * **Canonical Mechanical Benefit (**LAW-19**,** LAW-20**,** LAW-22**):** **Permanently increases Maximum Karma Pool (Max KP) by \+1** above Base 3 \+ max(0, Sum of 6 Attributes) ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *0 KP on Metaphysics per LAW-20; underwater traversal pairs with canonical Athletics / Swimmer Swim speed rules per LAW-22*).  
* **20\. Well-Equipped (Source A, Source B &** Q-172 **Hub —** LAW-04 **Bound):**  
  * **Unabridged Career Description:** Equipped with the latest technology and weaponry.  
  * **Canonical Mechanical Benefit (**LAW-04**):** **\+2 Equipment bonus to military ordnance requisition, armory provisioning, and field-stripping maintenance checks** ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit); *non-stacking with Trade Tools on the same requisition check*).

### ***2\. DETERMINISTIC EUFT COMBINED-ARMS, BATTLE-PLATE AND EXOSUIT KIT (CR 15–CR 35 — LAW-02, LAW-03, LAW-08, LAW-13, LAW-35)***

Grounded in [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), [2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit), [2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit), [2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit), and [2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit) (Item CR \<= WS auto-buys for 0 liquid Ꞓ; Clean Down-Tier \-1 TL drops \-5 CR & 75% Ꞓ with 0 Flaw vs. Jury-Rigged \-5 CR rolling 2d10 Unreliable on Nat 2–3 per LAW-35):

| Military / Combined-Arms Item & Category | Tech / Meta | Crafting CR | Exact EUFT Value | UDU, Armor Domain & Mechanical Utility (LAW-02, LAW-03, LAW-13, LAW-35) |
| :---- | :---- | :---- | :---- | :---- |
| **Corpsman Field Trauma & Breaching Pack** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 15** | **640 Ꞓ** | 2 Sockets; Base 15 (640 Ꞓ) x 1.00; armored combat triage case (pneumatic tourniquets, bio-foam, and auto-injectors) granting \+2 Masterwork Equipment bonus to CR 15 Medicine Mortality-State stabilization (LAW-21). |
| **Infantry Ballistic Flak & Ceramic Chest-Plate** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | TL 3 | **CR 19** | **1,920 Ꞓ** | 3 Sockets; Base 15 (640 Ꞓ) x 3.00 (+4 CR); **Wearable Domain DR 6** modular line-infantry armor (\+2 Diminishing Returns bonus DR when layered over a distinct Cybernetic or Biological domain per LAW-03, mitigated before STA Base Toughness). |
| **Squad Demolition & Smart-Optic Breaching Harness** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 23** | **5,888 Ꞓ** | 3 Sockets; Base 20 (2,560 Ꞓ) x 2.30 (+3 CR); shaped-charge detonators, fiber-optic corner-scope, and encrypted squad tac-net visor granting \+2 Equipment bonus to Vocation (Demolitionist) and Knowledge (Tactics) fire-coordination. |
| **Sealed Orbital Drop-Marine Composite Battle-Armor** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | TL 4 | **CR 27** | **17,920 Ꞓ** | 5 Sockets; Base 25 (10,240 Ꞓ) x 1.75 (+2 CR); **Wearable Domain DR 8** hard-vacuum / zero-G combat suit (\+2 Diminishing Returns bonus DR across domains per LAW-03) with 12-hour life support, magnetic boots, and polarized HUD visor (TL 3 Clean Down-Tier CR 22 \= 4,480 Ꞓ per LAW-35). |
| **Subdermal Adrenal-Reflex & Smart-Link Targeting Node** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | TL 4 | **CR 30** | **40,960 Ꞓ** | 2 Nodes (2 CP Cybernetic Augmentation \+ mandatory 40,960 Ꞓ / WS 30 hardware cost per **LAW-13**); Base 30 (40,960 Ꞓ) x 1.00; neural weapon reticle link and synaptic accelerator granting \+2 Equipment bonus to Initiative and 1 linked ranged weapon group. |
| **Heavy Powered Assault Exosuit / Forward Bunker Module** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit) & [2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit)) | TL 4 | **CR 35** | **163,840 Ꞓ** | 2 Mounts (Powered Armor: **Wearable/Exosuit Domain DR 12**, servo-braced Heavy Weapons / Heavy Energy mount, 20 Matrix Points \[MP\] deflection screen per LAW-02) **OR** 1 Module (20x20 ft air-droppable command bunker & armory bay, 2% \= 3,276.8 Ꞓ annual upkeep). |

# ***PART IV — COMPOSABLE LAYER-1 \+ LAYER-2 TRI-MODAL HI-FI CHARACTER VISUAL MATRIX (11 POLITIES)***

## ***1\. MODULAR 3-LAYER TRI-MODAL HI-FI ASSEMBLY LINK (LAW-36–LAW-42 / 00.03)***

Per **LAW-42 (RIP-079)**, all static rendering tokens, technical shot framing templates (**FORM 1 through FORM 6**), and NEGATIVE PROMPT guardrails reside **exclusively** in standalone root authority [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) and are never duplicated here. Combine **(Layer 1\) \[CONTENT PROMPT\]** (CONTEXT persona, species anatomy from [1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit), battle-armor, and combined-arms ordnance below) \+ **(Layer 2\) \[GUIDANCE PROMPT\]** (STYLE, PALETTE, and ATMOSPHERE / TOKENS below, plus optional habitat scenery from [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)) \+ **(Layer 3\) \[RENDERING PROMPT\]** (1\. MASTER, 2\. CLOSE-UP, or 3\. CHARACTER CONCEPT SHEET in [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)).

* **Career Persona Spectrum:** Line Infantry, Drop-Marine, Heavy Weapons Trooper, Tactical Officer. **Core Visual Focus:** Combined-Arms Warfare, Disciplined Firepower, Frontline Armor.

## ***2\. UNABRIDGED 11-POLITY SOLDIER CHARACTER PROFILES (01–11)***

* **1\. IMPYRIUM DOMINION (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **— Solar Legionnaire,** LAW-36**,** LAW-37 **&** LAW-40**):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Solar Legionnaire encased in master-crafted white-and-gold composite plate sculpted in idealized anatomical relief like living marble statuary, grounded behind a featureless mirror-smooth golden helm with a blazing Solar Pike energy-halberd held at port-arms.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Monumental Solar Phalanx, Sculpted Imperial Heavy Infantry.  
  * **PALETTE:** Polished Enamel White, Burnished Sun-Gold, Blazing Plasma-Amber Pike.  
  * **ATMOSPHERE / TOKENS:** Solar energy-halberd, crimson shoulder-mantle, anatomical plate-armor, disciplined phalanx lockstep.  
* **2\. SYNDICATE (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) **— Corporate Orbital Drop-Marine,** LAW-36 **&** LAW-37**):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Corporate Orbital Drop-Marine sealed in angular high-impact white composite battle-armor with a polarized gold ballistic visor, advancing through orbital drop-pod smoke with a caseless electromagnetic rail-rifle shouldered.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Corporate Orbital Shock-Infantry, High-Tech Composite Trooper.  
  * **PALETTE:** Matte Ballistic White, Polarized Gold Visor, Carbon Undersuit void black, HUD Cyan.  
  * **ATMOSPHERE / TOKENS:** Electromagnetic rail-rifle, modular composite plate, reflective HUD visor, tactical precision.  
* **3\. DRACON DYNASTY (**[1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) **— Sworn House Man-at-Arms):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Sworn House Man-at-Arms standing sentinel in heavy alloy ring-mail and a quartered heraldic tabard, gripping an induction-edged pole-halberd beneath a crested steel barbute helm.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Armored Clan Retainer-Infantry, Fortified Keep Guard.  
  * **PALETTE:** Oiled Mail-Silver, Heraldic Crimson and Gold Tabard, Ash-Wood Shaft.  
  * **ATMOSPHERE / TOKENS:** Induction-edged halberd, crested barbute helm, house heraldry, unyielding sentry stance.  
* **4\. OUTWORLDS (**[1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) **— Frontier Homestead Militia Rifleman,** LAW-36**):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Frontier Homestead Militia Rifleman braced behind stacked ferro-sandbags in a patched ballistic flak-vest over faded work-trousers, leveling a reliable, battle-scarred kinetic assault carbine through drifting dust.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Irregular Rim Defense Militia, Hard-Bitten Trench Rifleman.  
  * **PALETTE:** Faded Work-Slate Blue, Olive Flak-Canvas Green, Gunmetal and Rust.  
  * **ATMOSPHERE / TOKENS:** Kinetic assault rifle, sweat-stained neck-scarf, stacked sandbags, stubborn grit.  
* **5\. COALITION (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) **— Veteran Free-Company Contract Mercenary,** LAW-35 **&** LAW-36**):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Veteran Free-Company Contract Mercenary clad in customized, mismatched heavy TL 3 ceramic plate painted with unit tally-marks, hip-bracing a rotary multi-barrel autocannon with a jaw-clamped tactical vox-bead and chewed stim-stick.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Heavy Contract Free-Company, Battle-Scarred Combined-Arms Mercenary.  
  * **PALETTE:** Urban-Camo Olive and Slate Mix, Oiled Gunmetal, Cordite Smoke Grey.  
  * **ATMOSPHERE / TOKENS:** Rotary heavy autocannon, scarred ballistic plates, ammo-feed chute, veteran composure.  
* **6\. AULURAN CLANS (**[1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit) **— Graa Clan Shock-Vanguard):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Towering [1.03.Aulurans.Graa](https://docs.google.com/document/d/1tVWo81e83IVnhH-WW6r6EhhW2KrQbkBtyetgEWCCdxc/edit) Clan Shock-Vanguard encased in symbiotic laminated iron-chitin battle-plates, rending claws bared beside a shoulder-grafted living bio-plasma mortar roaring emerald fire.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Biomorphic Heavy Shock-Trooper, Living Chitin War-Vanguard.  
  * **PALETTE:** Deep Timber Fur, Laminated Chitin Black, Bio-Plasma Emerald Green.  
  * **ATMOSPHERE / TOKENS:** Rending fore-claws, symbiotic shoulder bio-cannon, battle-roar, immense muscular mass.  
* **7\. ALTERIAN ENCLAVE (**[1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) **— Alterian Aether-Blade Dancer,** LAW-36**):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** An Alterian Aether-Blade Dancer poised mid-whirl in articulated ultralight crystal-weave armor and trailing silk war-sashes, twin harmonic energy-sabres carving luminous sapphire arcs through the air.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Harmonic Aeld Sword-Mastery, Luminous Kinetic Blade-Art.  
  * **PALETTE:** Coherent Energy-Blade Sapphire Blue, Pearl Armor White, Flowing Violet Sash.  
  * **ATMOSPHERE / TOKENS:** Twin harmonic energy-sabres, fluid martial stance, motion-trails of light, lethal grace.  
* **8\. IMPYRIUM ASCENDANCY (**[1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) **— Civic Peacekeeper,** LAW-36 **&** LAW-40**):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** An Ascendancy Civic Peacekeeper standing firm in clean cobalt-and-white composite patrol armor, holding a wide-arc non-lethal pulse-suppressor rifle behind a transparent energy-reinforced deflection shield.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Civic Defense Peacekeeper, Protective Non-Lethal Overwatch.  
  * **PALETTE:** Peacekeeper Cobalt-Blue, Pristine Psycholith White, Clear Deflection-Field Cyan.  
  * **ATMOSPHERE / TOKENS:** Transparent riot-deflection shield, calibrated pulse-stunner, civic emblem, protective resolve.  
* **9\. ENTARI COMBINE (**[1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) **— Chartered Merchant-House Honor Guard,** LAW-39**):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Chartered Merchant-House Honor Guard standing at crisp parade attention in gilded teal-and-gold fluted cuirass armor and plumed helm, gripping a ceremonial-yet-lethal combination plasma-glaive.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Gilded House Honor-Guard, Ceremonial High-Tech Polearm Corps.  
  * **PALETTE:** Combine Teal, Burnished Gold Cuirass, Crisp White Plume, Plasma Cyan.  
  * **ATMOSPHERE / TOKENS:** Combination plasma-glaive, draped shoulder-cape, plumed helm, unblemished discipline.  
* **10\. MEKAN COLLECTIVE (**[1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) **— Heavy Consensus War-Frame,** LAW-39**):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Heavy Consensus War-Frame — a towering, zero-organic angular combat chassis with twin gimbal-mounted heavy rotary particle-cannons in place of forearms and a single blazing crimson tactical sensor-slit.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Zero-Organic Heavy Line War-Frame, Autonomous Firepower Platform.  
  * **PALETTE:** Scored Gunmetal Grey, Hazard Caution Stripes, Targeting Sensor Crimson.  
  * **ATMOSPHERE / TOKENS:** Dual integrated arm-cannons, hydraulic shock-struts, sloped ballistic armor, relentless advance.  
* **11\. KITIN COLLECTIVE — THE STAR HIVE (**[1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit) **— Murex Shock-Phalanx Trooper):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A *Murex* Shock-Phalanx Trooper encased in thick, sloped glossy obsidian carapace armor, advancing unyieldingly while firing a heavy bio-plasma rifle fed directly via pulsing green arterial vein-piping from their own circulatory system.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Biomorphic Frontline Phalanx, Star-Hive Heavy Infantry.  
  * **PALETTE:** Glossy Obsidian Carapace, Arterial Proto-Flux Emerald, Bio-Plasma Crimson-Cyan.  
  * **ATMOSPHERE / TOKENS:** Sloped chitin battle-plate, vein-linked bio-plasma rifle, armored mandible-visor, fearless Swarm lockstep.
