---
id: occupation-drifter
v6_id: occupation_drifter
queue_id: Q-178
name: Drifter
category: occupations
field: Frontier & Exploration
base_ws: 1
starting_wealth: 1
wealth_modifier: Base WS 1
economic_context: Transient gig economy & day labor
overview: ''
recommended_feature_category: General Features
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
professional_skills: &ref_0
  - Piloting
  - Knowledge (Survival)
  - Knowledge (Any)
  - Vocation (Any)
recommended_skills: *ref_0
archetypes:
  - The Salvage-specialist
  - The Smuggler
  - The Manhunter
  - The Operative
  - The Shipmaster
  - The Veteran
  - The Pioneer
  - The Privateer
  - The Technician
  - The Broker
  - The Protector
  - The Field Medic
traits:
  - Background
  - Trade Tools
  - High Pay
  - Professionalism
  - Adaptability
  - Adventurous Spirit
  - Aggressiveness
  - Caution
  - Combat Training
  - Fearlessness
  - Jack-of-All-Trades
  - Loyalty
  - Mobility
  - Resourcefulness
  - Scavenging
  - Self-Sufficiency
  - Stalker
  - Street Smarts
  - Survival
  - Unpredictability
traits_detail:
  - id: trait-background
    name: Background
    tier: Common
    classification: Occupational Trait
    description: >-
      A former settled life — stripped noble exile, discharged soldier, guild
      mechanic, or colony medic — left behind for the open stars.
    desc: >-
      A former settled life — stripped noble exile, discharged soldier, guild
      mechanic, or colony medic — left behind for the open stars.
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
      Patched void-suits, multi-biome survival packs, salvage cutting torches,
      ore scanners, or vehicle repair kits carried everywhere.
    desc: >-
      Patched void-suits, multi-biome survival packs, salvage cutting torches,
      ore scanners, or vehicle repair kits carried everywhere.
    mechanic: >-
      +2 Equipment bonus for occupational gear requisition and job-specific
      survival, salvage, or travel tool checks (2.00.CraftingAndValuation;
      non-stacking with Mobility on the same vehicle check per LAW-04).
    mechanics: >-
      +2 Equipment bonus for occupational gear requisition and job-specific
      survival, salvage, or travel tool checks (2.00.CraftingAndValuation;
      non-stacking with Mobility on the same vehicle check per LAW-04).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-high-pay
    name: High Pay
    tier: Common
    classification: Occupational Trait
    description: >-
      Recent salvage windfall, lucky Aetherite prospecting claim, or high-hazard
      freelance contract payout.
    desc: >-
      Recent salvage windfall, lucky Aetherite prospecting claim, or high-hazard
      freelance contract payout.
    mechanic: >-
      +2 Starting Wealth Score (WS) bonus (lifting Base WS 1 to WS 3 before
      Origin/Faction/Vocation modifiers; subject to the global Max +2 WS
      Background Trait Cap across all Faction, Origin, and Occupation Traits
      combined).
    mechanics: >-
      +2 Starting Wealth Score (WS) bonus (lifting Base WS 1 to WS 3 before
      Origin/Faction/Vocation modifiers; subject to the global Max +2 WS
      Background Trait Cap across all Faction, Origin, and Occupation Traits
      combined).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-professionalism
    name: Professionalism
    tier: Common
    classification: Occupational Trait
    description: >-
      Trusted word-of-mouth reputation across spacer bars, caravan guilds,
      salvage exchanges, and frontier outposts.
    desc: >-
      Trusted word-of-mouth reputation across spacer bars, caravan guilds,
      salvage exchanges, and frontier outposts.
    mechanic: >-
      +2 Reputation bonus within relevant spacer, salvage, caravan, or freelance
      networks.
    mechanics: >-
      +2 Reputation bonus within relevant spacer, salvage, caravan, or freelance
      networks.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-adaptability
    name: Adaptability
    tier: Basic
    classification: Occupational Trait
    description: >-
      Often adaptable and able to adjust to new environments and situations
      quickly.
    desc: >-
      Often adaptable and able to adjust to new environments and situations
      quickly.
    mechanic: >-
      +2 bonus to one chosen Skill Check; may reassign the chosen Skill daily
      after a Full Rest.
    mechanics: >-
      +2 bonus to one chosen Skill Check; may reassign the chosen Skill daily
      after a Full Rest.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-adventurous-spirit
    name: Adventurous Spirit
    tier: Basic
    classification: Occupational Trait
    description: >-
      Strong sense of adventure and always seeking new experiences and
      challenges.
    desc: >-
      Strong sense of adventure and always seeking new experiences and
      challenges.
    mechanic: >-
      Regain 1 spent Karma Point (KP, up to your Max KP ceiling, once per
      session) on the first encounter with something genuinely novel — an
      unfamiliar creature, uncharted location, anomalous phenomenon, or alien
      technology (1.01.Karma; 0 KP on Metaphysics per LAW-20).
    mechanics: >-
      Regain 1 spent Karma Point (KP, up to your Max KP ceiling, once per
      session) on the first encounter with something genuinely novel — an
      unfamiliar creature, uncharted location, anomalous phenomenon, or alien
      technology (1.01.Karma; 0 KP on Metaphysics per LAW-20).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-aggressiveness
    name: Aggressiveness
    tier: Basic
    classification: Occupational Trait
    description: >-
      Exhibit aggressive behavior and are not afraid to use violence to achieve
      their goals.
    desc: >-
      Exhibit aggressive behavior and are not afraid to use violence to achieve
      their goals.
    mechanic: +2 bonus to Intimidate checks (1.07.Social.Manipulation).
    mechanics: +2 bonus to Intimidate checks (1.07.Social.Manipulation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-caution
    name: Caution
    tier: Basic
    classification: Occupational Trait
    description: >-
      Cautious and prefer to avoid unnecessary risks, especially when dealing
      with others.
    desc: >-
      Cautious and prefer to avoid unnecessary risks, especially when dealing
      with others.
    mechanic: >-
      +2 bonus to Insight checks (governed by Perception Base INT + WIS per
      1.01.Perception).
    mechanics: >-
      +2 bonus to Insight checks (governed by Perception Base INT + WIS per
      1.01.Perception).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-combat-training
    name: Combat Training
    tier: Basic
    classification: Occupational Trait
    description: >-
      Skilled with firearms and other weapons, making them formidable opponents
      in combat.
    desc: >-
      Skilled with firearms and other weapons, making them formidable opponents
      in combat.
    mechanic: >-
      +2 bonus to one chosen Combat Skill (1.07.Combat: Defense, Melee, Ranged,
      Unarmed, Ballistic, Heavy Weapons, Energy, or Heavy Energy).
    mechanics: >-
      +2 bonus to one chosen Combat Skill (1.07.Combat: Defense, Melee, Ranged,
      Unarmed, Ballistic, Heavy Weapons, Energy, or Heavy Energy).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-fearlessness
    name: Fearlessness
    tier: Basic
    classification: Occupational Trait
    description: Seem fearless and willing to take risks in order to achieve their goals.
    desc: Seem fearless and willing to take risks in order to achieve their goals.
    mechanic: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; stacks with Self-Sufficiency if
      both distinct grit traits are purchased; 0 KP may ever be spent on
      Metaphysics per LAW-20).
    mechanics: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; stacks with Self-Sufficiency if
      both distinct grit traits are purchased; 0 KP may ever be spent on
      Metaphysics per LAW-20).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-jack-of-all-trades
    name: Jack-of-All-Trades
    tier: Basic
    classification: Occupational Trait
    description: >-
      Possess a wide range of skills and knowledge, allowing them to adapt to
      various situations and fill multiple roles within a group.
    desc: >-
      Possess a wide range of skills and knowledge, allowing them to adapt to
      various situations and fill multiple roles within a group.
    mechanic: >-
      May roll Trained-Only non-metaphysical skills (1.07 SKILLS) without formal
      ranks and negates Untrained skill-check penalties (does not bypass the
      Awakened Feature prerequisite on Metafocus Discipline Focus Skills per
      LAW-15 & LAW-20, nor the Vocation [Engineer] Rank 6+ gate on
      Synthetic/Vehicle SP repair per LAW-12).
    mechanics: >-
      May roll Trained-Only non-metaphysical skills (1.07 SKILLS) without formal
      ranks and negates Untrained skill-check penalties (does not bypass the
      Awakened Feature prerequisite on Metafocus Discipline Focus Skills per
      LAW-15 & LAW-20, nor the Vocation [Engineer] Rank 6+ gate on
      Synthetic/Vehicle SP repair per LAW-12).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-loyalty
    name: Loyalty
    tier: Basic
    classification: Occupational Trait
    description: >-
      While they may appear to be loners, drifters and vagabonds can develop
      strong bonds of loyalty with a select few individuals or groups.
    desc: >-
      While they may appear to be loners, drifters and vagabonds can develop
      strong bonds of loyalty with a select few individuals or groups.
    mechanic: >-
      Roll Willpower Saving Throws and Resistance Checks against Domination and
      Mind-Control effects at Advantage (+1d10, keep highest 2 dice).
    mechanics: >-
      Roll Willpower Saving Throws and Resistance Checks against Domination and
      Mind-Control effects at Advantage (+1d10, keep highest 2 dice).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-mobility
    name: Mobility
    tier: Basic
    classification: Occupational Trait
    description: >-
      Often on the move, traveling from place to place and exploring new
      territories.
    desc: >-
      Often on the move, traveling from place to place and exploring new
      territories.
    mechanic: >-
      +2 Equipment bonus to personal vehicle operation (Piloting) and field
      vehicle maintenance (Vocation [Mechanic]) checks (non-stacking with Trade
      Tools on the same check per LAW-04).
    mechanics: >-
      +2 Equipment bonus to personal vehicle operation (Piloting) and field
      vehicle maintenance (Vocation [Mechanic]) checks (non-stacking with Trade
      Tools on the same check per LAW-04).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-resourcefulness
    name: Resourcefulness
    tier: Basic
    classification: Occupational Trait
    description: Skilled at finding ways to survive and thrive in difficult situations.
    desc: Skilled at finding ways to survive and thrive in difficult situations.
    mechanic: >-
      Once per day (refreshing on a Full Rest), roll any one Skill Check of
      choice at Advantage.
    mechanics: >-
      Once per day (refreshing on a Full Rest), roll any one Skill Check of
      choice at Advantage.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-scavenging
    name: Scavenging
    tier: Basic
    classification: Occupational Trait
    description: >-
      Excel at scavenging and salvaging useful items from abandoned places or
      wreckage, making the most out of limited resources.
    desc: >-
      Excel at scavenging and salvaging useful items from abandoned places or
      wreckage, making the most out of limited resources.
    mechanic: +2 bonus to Vocation (Salvager) checks (1.07.Mental.Vocation).
    mechanics: +2 bonus to Vocation (Salvager) checks (1.07.Mental.Vocation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-self-sufficiency
    name: Self-Sufficiency
    tier: Basic
    classification: Occupational Trait
    description: >-
      Often self-sufficient and able to take care of themselves without relying
      on others.
    desc: >-
      Often self-sufficient and able to take care of themselves without relying
      on others.
    mechanic: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP on Metaphysics per LAW-20).
    mechanics: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP on Metaphysics per LAW-20).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-stalker
    name: Stalker
    tier: Basic
    classification: Occupational Trait
    description: >-
      Possess stealthy skills, allowing them to move silently and go unnoticed
      when necessary.
    desc: >-
      Possess stealthy skills, allowing them to move silently and go unnoticed
      when necessary.
    mechanic: May Take 10 on Stealth checks even under pressure or active distraction.
    mechanics: May Take 10 on Stealth checks even under pressure or active distraction.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-street-smarts
    name: Street Smarts
    tier: Basic
    classification: Occupational Trait
    description: >-
      Streetwise and have a keen understanding of the urban landscape, including
      knowing where to find resources, contacts, and information.
    desc: >-
      Streetwise and have a keen understanding of the urban landscape, including
      knowing where to find resources, contacts, and information.
    mechanic: +2 bonus to Streetwise checks (1.07.Social.Manipulation).
    mechanics: +2 bonus to Streetwise checks (1.07.Social.Manipulation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-survival
    name: Survival
    tier: Basic
    classification: Occupational Trait
    description: >-
      Ability to survive in harsh environments, such as deserts or
      post-apocalyptic wastelands, by finding food, water, and shelter.
    desc: >-
      Ability to survive in harsh environments, such as deserts or
      post-apocalyptic wastelands, by finding food, water, and shelter.
    mechanic: +2 bonus to Knowledge (Survival) checks (1.07.Mental.Knowledge.N_T).
    mechanics: +2 bonus to Knowledge (Survival) checks (1.07.Mental.Knowledge.N_T).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-unpredictability
    name: Unpredictability
    tier: Basic
    classification: Occupational Trait
    description: >-
      Unpredictable in their actions and decisions, making them both intriguing
      allies and formidable adversaries.
    desc: >-
      Unpredictable in their actions and decisions, making them both intriguing
      allies and formidable adversaries.
    mechanic: +2 bonus to Initiative checks.
    mechanics: +2 bonus to Initiative checks.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
recommended_features: &ref_1
  - General Features
  - Contacts
  - Diehard
  - Endurance
  - Fearless
  - Jack-of-all-trades
  - Tracker
  - Zero G Training
  - Beginner's Luck
  - Gifted Pilot
  - Self Sufficient
features: *ref_1
recommended_species:
  - Vajar (Wilder)
  - Wildling
  - Ferren
  - Scrap (Junkframe Synthetic)
  - Rautha Human
  - Frellin
  - Kheen Human
  - Jorni
  - Human (Base)
  - Sentient Machine (Free Droid)
  - Fey (Base)
  - Koban
  - Graa (Auluran Heavy)
  - Prokos (Auluran Biform)
  - Awakened Animal
  - Chimera (Gen-E)
  - Argynt Human
  - Lin Human
  - Nian Human
  - Risakin (Giant Folk)
  - Murex (Foundation Expression)
  - Riezen (Divergent Swarm)
  - Mobula
  - Orll
  - Plasm
  - Sha'nor
  - Eakren (Corrupted Aberration)
  - Thorn
  - Truldan
  - Vassoth
recommended_factions:
  - The Outworlds
  - Coalition of Independent Worlds
  - Vajar Tribes
  - Post-apocalyptic Faction Template
  - Space Exploration Faction Template
  - Rebel Faction Template
  - Criminal Faction Template
  - Mercenary Faction Template
  - Mutant Faction Template
  - Religious Cult Faction Template
  - Space Pirate Faction Template
  - Supernatural Faction Template
recommended_origins:
  - Spacer
  - Hostile
  - Colony
  - Agricultural
keywords: >-
  itinerant, wanderer, transient, bedroll, cargo-hopper, dusty-duster,
  scavenged-gear, lone-highway, hitchhiker, open-starmap, untethered,
  makeshift-shelter, barter-economy, frontier-drifter, worn-boots,
  weathered-pack
negative_keywords: >-
  entrenched-bureaucracy, luxury-penthouse, stationary-desk-job,
  high-society-socialite, strict-military-barracks, corporate-salaryman,
  locked-vault, sedentary-lifestyle
description: >-
  The complete nomadic survival, derelict scavenging, hyperlane hauling,
  freelance prospecting, and unbound frontier wayfarer career module for 06.
  Drifter (Base WS 1) in Tangent SF RP, uniting 100% of dual-archive career
  lore, the 5-Hub Frontier Waystations, Derelict Graveyards & Hyperlane
  Rest-Stops Gazetteer, 20-SP Piloting, Survival & Multi-Trade Professional
  Skill rules, Dual-Access Recommended Features (100% General Features + 10
  Curated Signature 1.08 Features), 14 Unique Playable Career Archetypes + 4
  Layer-1 Persona Seeds, 20 Unified Occupational Traits (4 Universal + 16
  Specialized), a deterministic 6-Row CR 10–25 EUFT Salvage, Survival & Wayfarer
  Kit Table, and the 11-Polity Composable Layer-1 + Layer-2 HI-FI CHROMA
  Character Visual Matrix.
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

# **1.06.06. OCCUPATION: DRIFTER (BASE WS 1\)**

* **Queue ID and Roster Classification:Q-178 — BACKGROUND MODULE — CLEAN EDITION** (Playable Occupation `06` of `13` in [operator/occupations/](https://drive.google.com/drive/folders/1uR5yP70lOAPrCYZit442Dw5-wju4DANc) within the `309` Active Native Google Documents of [TANGENT\_RP\_CONSOLIDATED\_COMPENDIUM](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:**`TANGENT_RP_CONSOLIDATED_COMPENDIUM/operator/occupations/1.06.Drifter`  
* **Breadcrumb and Symmetrical Background Authority (`LAW-01` through `LAW-43`):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (`Q-001`), standalone aesthetic engine [00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`00.03`), [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (`Q-004`), [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) (`Q-007`), [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) (`Q-009`), [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) (`Q-011`), adjacent background hubs [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) (`Q-117`) and [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (`Q-160`), and parent career hub [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) (`Q-172`). Every Operator receives **60 Background Skill Ranks** at `0 CP` (`20 SP` Faction \+ `20 SP` Origin \+ `20 SP` Occupation; `Rank 11` Base Skill Creation Cap, `Rank 6+` Spec prerequisite per `LAW-05`, **\+1 WS per 5-Rank practiced Vocation stage** across Stages `1–6`, and **2 x Personal ML starting cap on Metafocus Discipline Focus Skills** per `LAW-15`), **6 Free Background Traits** at `0 CP` (`2` Faction \+ `2` Origin \+ `2` Occupation; `+1 CP / 1 AP` per extra trait, governed by Cross-Pillar Non-Stacking and **Max \+2 WS total** across all Background Traits per `LAW-04`), and **Dual-Access Recommended Features** (`-1 CP` discount to `2 CP`, minimum `1 CP` floor per `RIP-006`). Enforces `2d10` Defender Wins All Ties, `Base Score - 10` fumble, & `0` Vitality-to-Health critical bypass (`LAW-06`, `LAW-10`), `AP` \= Award Points vs. `MP` \= Matrix Points & Weapon Penetration (`LAW-02`), Cross-Domain Diminishing Returns Armor DR (`LAW-03`), **Vocation (Engineer) Rank 6+ Synthetic/Vehicle Structure Point repair** (`CR = 15 + Area Structure Damage` per `LAW-12`), **INT \+ WIS Perception Base** (`LAW-17`), **0 KP Essence-only Metaphysics** (`LAW-20`), clinical trauma care via `Knowledge (Medicine)` (`LAW-21`), mandatory EUFT `Cr / WS` hardware cost on all augmentations (`LAW-13`), **10% EUFT Scavenged Scrap valuation & 5x scrap-mass crafting** ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit)), Personal **TL 3 / ML 3 at 0 CP baseline** (`LAW-32`, `LAW-34`, `LAW-35`), and strict `27`\-Vocation vs. `20`\-Knowledge skill taxonomy (`LAW-43`).  
* **Archive Provenance:** Synthesized **100%** unabridged from Source A ([1.06.Drifter.md](https://drive.google.com/file/d/1f7aj4Q4csXg0rbEG_LSQRuNn-yWX1xv0/view)) and Source B ([1.06 OCCUPATION \- DRIFTER](https://docs.google.com/document/d/1Tq7oJaWm4dOKwQjRUiJsXK5vNsaxVIOb99GFzju4Jgg/edit) & [1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit)), with resolved Stage-2 discrepancies archived in [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) and indexed in [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Focus Statement:** The complete nomadic survival, derelict scavenging, hyperlane hauling, freelance prospecting, and unbound frontier wayfarer career module for **06\. Drifter (Base WS 1\)** in **Tangent SF RP**, uniting `100%` of dual-archive career lore, the `5`\-Hub Frontier Waystations, Derelict Graveyards & Hyperlane Rest-Stops Gazetteer, `20-SP` Piloting, Survival & Multi-Trade Professional Skill rules, Dual-Access Recommended Features (`100% General Features` \+ `10` Curated Signature `1.08` Features), `14` Unique Playable Career Archetypes \+ `4` Layer-1 Persona Seeds, `20` Unified Occupational Traits (`4` Universal \+ `16` Specialized), a deterministic `6`\-Row `CR 10–25` EUFT Salvage, Survival & Wayfarer Kit Table, and the `11`\-Polity Composable Layer-1 \+ Layer-2 `HI-FI INK` Character Visual Matrix.

# **Part I — Alignment and Summary Matrix**

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Career Lore, Waystations Gazetteer, Skills, Features & Archetypes** | Source A ([1.06.Drifter.md](https://drive.google.com/file/d/1f7aj4Q4csXg0rbEG_LSQRuNn-yWX1xv0/view)) \+ Source B ([1.06 OCCUPATION \- DRIFTER](https://docs.google.com/document/d/1Tq7oJaWm4dOKwQjRUiJsXK5vNsaxVIOb99GFzju4Jgg/edit)) \+ [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **Base WS 1** (`10%` EUFT Scrap / `5x` Scrap Mass); `20 SP` Professional Skills (`Piloting`, `Knowledge [Survival]`, & `Any 3 Knowledge or Vocation Skills` to `Rank 11` per `LAW-15`, `LAW-17`, `LAW-21`, & `LAW-43`); Dual-Access `-1 CP` Features (`RIP-006`) | Establishes nomadic survival identity, `5` canonical Frontier Waystations & Derelict Hulks, `100% General Features` \+ `10` Curated `1.08` Features, and `14` Career Tracks \+ `4` Layer-1 Persona Seeds. |
| **Part III — Unified 20-Trait Catalog & EUFT Salvage / Survival / Wayfarer Kit** | Source A (`4` Universal \+ `16` Specialized) \+ Source B ([1.06 OCCUPATION \- DRIFTER](https://docs.google.com/document/d/1Tq7oJaWm4dOKwQjRUiJsXK5vNsaxVIOb99GFzju4Jgg/edit)) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (`LAW-03`, `LAW-04`, `LAW-13`, `LAW-17`, `LAW-19`, `LAW-20`, `LAW-35`, `LAW-43`) | Select `2` Free Occupational Traits (`0 CP`) from `20` Unified Options; `+1 CP / 1 AP` per Extra Trait; `LAW-43`*Scavenging* (`Vocation [Salvager]`) & *Street Smarts* (`Streetwise`), `LAW-17`*Caution*, `LAW-04` Max `+2 WS` Cap, & `LAW-19+1 Max KP` | Preserves `100%` of Source A and Source B Drifter traits sequentially (`1`–`20`) with zero double-printing alongside deterministic `CR 10–25` EUFT bivouac packs, patched EVA rigs, salvage plasma-cutters, scrap-carts, filter implants, and grav-bikes. |
| **Part IV — Composable Layer-1 \+ Layer-2 HI-FI INK Matrix (11 Polities)** | Source B ([1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit) — `06. DRIFTER`) \+ Source A (*Maantene* Outrider) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`LAW-36`–`LAW-43`) | `11` Major Polities (`10` Core Factions \+ [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) Composable Layer-1 (`[CONTENT PROMPT]`) \+ Layer-2 (`[GUIDANCE PROMPT]`) Profiles | Pure Tangent wayfarer silhouettes, secular [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) stripped exile & [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) transit gig-worker, `TL 3`[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) salvage nomad, zero-organic [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit)*Drift-Probe*, and *Maantene* outriders paired with `00.03`. |

## **3\. Dual-Access Recommended Features (`-1 CP` Discount: `2 CP` Instead of `3 CP`, Min `1 CP` Floor — `RIP-006`)**

Per **`LAW-04`** and **`RIP-006`** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) Sec. III), selecting **Drifter** (as Primary Occupation, or Secondary Occupation via *Background*) grants **`-1 CP` Recommended Feature discount eligibility** (`2 CP` instead of `3 CP`, stacking with Species, Faction, and Origin discounts down to a **`1 CP` minimum floor**) across **100% of** [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) **and** [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) **PLUS** the **`10` Curated Signature Drifter Features** below:

| Recommended Feature | Compendium Module | Discounted Cost | Drifter Survival, Salvage & Open-Lane Synergy |
| :---- | :---- | :---- | :---- |
| **All General Features (Full Category)** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) & [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Complete category access across frontier grit, movement, environmental endurance, contacts, and improvised adaptability. |
| **Contacts** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Port-to-port network of fuel-dock quartermasters, scrap fences, bail clerks, and tramp-freighter captains. |
| **Diehard** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Keeps lone prospectors and wreck-divers conscious and fighting at the edge of the `0 Health` Mortality threshold (`LAW-09`). |
| **Endurance** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Resists starvation, thirst, radiation exposure, forced marches, and long-haul sleeper-cab fatigue. |
| **Fearless** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Unshakeable nerve when boarding dark derelicts, facing apex xenofauna, or staring down frontier raiders. |
| **Jack-of-all-trades** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Broadens untrained competence across unfamiliar tools, languages, and station systems on the open road. |
| **Tracker** | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Essential for *Bounty Hunters*, *Explorers*, and *Prospectors* reading spoor, thruster trails, and wasteland tracks. |
| **Zero G Training** | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Negates microgravity maneuvering penalties for *Salvage Experts*, *Scavengers*, and *Void-Vagabonds*. |
| **Beginner's Luck** *(Cross-Category Staple)* | [1.08.KarmaFeatures](https://docs.google.com/document/d/12_sILRWMfyyu4z_Om2C8CNAYMdFJtnPKSO2ujZLpji0/edit) | `2 CP` (min `1 CP`) | Spends `1 KP` (`0 KP` on Metaphysics per `LAW-20`) for temporary surge ranks in any unfamiliar non-metaphysical skill. |
| **Gifted Pilot** *(Cross-Category Staple)* | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Elevates `Piloting` checks for *Space Truckers*, *Smugglers*, *Explorers*, and *Outriders*. |
| **Self Sufficient** *(Cross-Category Staple)* | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Sharpens `Knowledge (Survival)` and field `Knowledge (Medicine)` (`LAW-21`) when operating far from civilization. |

## **4\. Playable Drifter Career Archetypes (All `14` Canonical Specializations) and Layer-1 Persona Seeds**

Uniting `100%` of the `14` unique nomadic specializations from Source A ([1.06.Drifter.md](https://drive.google.com/file/d/1f7aj4Q4csXg0rbEG_LSQRuNn-yWX1xv0/view)) and Source B ([1.06 OCCUPATION \- DRIFTER](https://docs.google.com/document/d/1Tq7oJaWm4dOKwQjRUiJsXK5vNsaxVIOb99GFzju4Jgg/edit)) (`LAW-27`), mapped to canonical `80-CP` [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) (`LAW-25`):

1. **Scavenger:** Wreck-divers and ruin-pickers who comb derelict hulks, battlefields, and abandoned colonies for functional parts and forgotten treasures — pairs with *\#33 The Salvager* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Vocation (Salvager)`, and *Scavenging*.  
2. **Smuggler:** Independent tramp-freighter captains hauling off-book cargo from port to port wherever fuel and berth fees take them — pairs with *\#31 The Smuggler* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Piloting`, and `Vocation (Transporter)`.  
3. **Bounty Hunter:** Roaming skip-tracers and frontier manhunters who follow fugitive warrants from one dust-blown settlement to the next — pairs with *\#39 The Bounty Hunter* and *\#28 The Manhunter* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Vocation (Constable)`, and *Tracker*.  
4. **Spy:** Rootless cutouts and itinerant informants whose transient lifestyle lets them slip across borders without arousing suspicion — pairs with *\#41 The Infiltrator* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), *Caution*, and *Stalker*.  
5. **Space Trucker:** Long-haul hyperlane teamsters living out of sleeper cabs and orbital rest-stops along the galaxy's freight corridors — pairs with *\#29 The Ace Pilot* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Piloting`, `Vocation (Transporter)`, and *Mobility*.  
6. **Mercenary:** Wandering blades-for-hire, oathless border retainers, and freelance gunhands signing short-term security contracts across contested systems — pairs with *\#08 The Shock Trooper* ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), *Combat Training*, and *Unpredictability*.  
7. **Explorer:** Independent horizon-chasers charting unmapped jump routes, anomalous nebulae, and wild worlds without institutional backing — pairs with *\#38 The Pathfinder* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)) and *\#100 The Xeno-Surveyor* ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Knowledge (Navigation / Survival)`, and *Adventurous Spirit*.  
8. **Space Pirate:** Freebooting void-raiders preying on isolated shipping lanes from mobile asteroid anchorages — pairs with *\#31 The Smuggler* and *\#50 The Combat-Saboteur* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Piloting`, and *Aggressiveness*.  
9. **Salvage Expert:** Zero-G cutters and ship-breakers specializing in safe reactor extraction, hull reclamation, and hazardous derelict recovery — pairs with *\#33 The Salvager* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)) and *\#24 The Maintenance Chief* ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), `Vocation (Salvager / Engineer)` (`LAW-12`), and *Zero G Training*.  
10. **Prospector:** Lone asteroid belters and badlands surveyors staking mineral, Aetherite, and ice claims on the far frontier — pairs with *\#91 The Planetologist* ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Vocation (Miner)`, and `Knowledge (Geography / Science)`.  
11. **Freelance Mechanic:** Itinerant wrench-turners trading engine tune-ups and life-support patches for passage and hot meals — pairs with *\#24 The Maintenance Chief* ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)) and *\#85 The Chief Engineer* ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Vocation (Mechanic / Engineer)` (`LAW-12`), and *Resourcefulness*.  
12. **Information Broker:** Port-to-port rumor peddlers who carry unrecorded news, navigational hazards, and black-market leads between isolated systems — pairs with *\#44 The Investigator* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), *Street Smarts*, and *Contacts*.  
13. **Bodyguard:** Hired muscle and caravan escorts protecting merchants, pilgrims, and surveyors through lawless territory — pairs with *\#04 The Protector* ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), *Combat Training*, and *Loyalty*.  
14. **Medical Specialist:** Travelling stitch-docs and frontier medics offering trauma care and cyber-repairs wherever clinics are scarce — pairs with *\#05 The Field Medic* ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), `Knowledge (Medicine)` (`LAW-21`), and *Self Sufficient*.  
* **Composable Layer-1 (`[CONTENT PROMPT]`) Drifter Persona Seeds (`LAW-42`):**  
  1. **Shatter-Belt Patch-Suit Wreck-Diver:** Weather-lined [1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) Drifter (*\#33 The Salvager*, raised in [1.05.Spacer](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit)) in a mismatched multi-patched EVA pressure suit slung with magnetic grapple-tethers and a heavy plasma hull-cutter, scarred helmet tucked beneath one arm on an orbital docking apron.  
  2. **Maantene Badland Bio-Skiff Outrider:** Lean [1.03.Kitin.Maantene](https://docs.google.com/document/d/12ZcLjWjiWvUszmAUfzv1MWe4Yc4rzvBPjo3Qu5BYmy0/edit) Drifter (*\#38 The Pathfinder*, raised in [1.05.Hostile](https://docs.google.com/document/d/1tnlu4cQWKzlmrtmMT-xZLiv4EYZ9INCGctee5IYR5Mg/edit)) wrapped in alkali-bleached thermal dust-cloaks over sand-scoured obsidian chitin, scanning an irradiated canyon rim beside a hovering symbiotic bio-skiff.  
  3. **Draconis Ridge Oathless Retainer:** Road-worn [1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) Drifter (*\#04 The Protector*) in rain-pitted half-plate and oiled travel leathers leading a scaled pack-drake through highland mist, clan greatsword wrapped in canvas across their shoulders.  
  4. **Entari Starport Unfolding-Pack Peddler (`LAW-39`):** Cheerful [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) Drifter (*\#31 The Smuggler*) wearing vibrant layered travel-weaves whose brass-strutted rucksack unfolds into a lantern-lit curio display along a bustling transit concourse.

# **Part III — Unified `20`\-Trait Catalog (`4` Universal \+ `16` Specialized) and EUFT Salvage, Survival & Wayfarer Kit**

## **1\. Unified Drifter Occupational Traits (`Select 2 Free at 0 CP` \| `+1 CP / 1 AP` per Extra Trait)**

Every **Drifter** selects **2 Free Occupational Traits at `0 CP`** from the `20` unified options below (`1–4` Universal Common Traits and `5–20` Specialized Drifter Traits, preserving `100%` of Source A and Source B prose without duplicate tables per `LAW-27`), and may purchase additional traits at **`1 CP` each** during creation or **`1 AP` each** in play. All selections obey the **Cross-Pillar Non-Stacking Same-Bonus Guardrail** and the **Maximum `+2 WS` Background Trait Cap** (`LAW-04`):

### **Universal Common Occupational Traits (`1`–`4`)**

15. **Background (Secondary Occupation Access):**  
    * **Unabridged Career Description:** A former settled life — stripped noble exile, discharged soldier, guild mechanic, or colony medic — left behind for the open stars.  
    * **Canonical Mechanical Benefit:** **Gain 1 Occupational Trait from a chosen Secondary Occupation** (and unlock that Secondary Occupation's trait roster and Curated Recommended Features at `-1 CP` for subsequent `1-CP / 1-AP` customization; does not grant a second `20-SP` pool or second `Base WS`). May be taken multiple times, selecting a different trait each time.  
16. **Trade Tools (Universal):**  
    * **Unabridged Career Description:** Patched void-suits, multi-biome survival packs, salvage cutting torches, ore scanners, or vehicle repair kits carried everywhere.  
    * **Canonical Mechanical Benefit:** **`+2` Equipment bonus** for occupational gear requisition and job-specific survival, salvage, or travel tool checks ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit); non-stacking with *Mobility* on the same vehicle check per `LAW-04`).  
17. **High Pay (Universal — `LAW-04` Bound):**  
    * **Unabridged Career Description:** Recent salvage windfall, lucky Aetherite prospecting claim, or high-hazard freelance contract payout.  
    * **Canonical Mechanical Benefit (`LAW-04`):** **`+2` Starting Wealth Score (`WS`) bonus** *(lifting* `Base WS 1` *to* `WS 3` *before Origin/Faction/Vocation modifiers; subject to the global* **Max `+2 WS` Background Trait Cap** *across all Faction, Origin, and Occupation Traits combined)*.  
18. **Professionalism (Universal):**  
    * **Unabridged Career Description:** Trusted word-of-mouth reputation across spacer bars, caravan guilds, salvage exchanges, and frontier outposts.  
    * **Canonical Mechanical Benefit:** **`+2` Reputation bonus** within relevant spacer, salvage, caravan, or freelance networks.

### **Specialized Drifter Career Traits (`5`–`20`)**

19. **Adaptability (Source A & Source B):**  
    * **Unabridged Career Description:** Often adaptable and able to adjust to new environments and situations quickly.  
    * **Canonical Mechanical Benefit:** **`+2` bonus to one chosen Skill Check; may reassign the chosen Skill daily after a Full Rest.**  
20. **Adventurous Spirit (Source A, Source B & `Q-172` Hub — `LAW-19` & `LAW-20` Bound):**  
    * **Unabridged Career Description:** Strong sense of adventure and always seeking new experiences and challenges.  
    * **Canonical Mechanical Benefit (`LAW-19` & `LAW-20`):** **Regain 1 spent Karma Point (`KP`, up to your `Max KP` ceiling, once per session) on the first encounter with something genuinely novel — an unfamiliar creature, uncharted location, anomalous phenomenon, or alien technology** ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *\`0 KP\` on Metaphysics per* `LAW-20`).  
21. **Aggressiveness (Source A & Source B):**  
    * **Unabridged Career Description:** Exhibit aggressive behavior and are not afraid to use violence to achieve their goals.  
    * **Canonical Mechanical Benefit:** **`+2` bonus to `Intimidate` checks** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)).  
22. **Caution (Source A & Source B — `LAW-17` Bound):**  
    * **Unabridged Career Description:** Cautious and prefer to avoid unnecessary risks, especially when dealing with others.  
    * **Canonical Mechanical Benefit (`LAW-17`):** **`+2` bonus to `Insight` checks** (governed by **Perception Base `INT + WIS`** per [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)).  
23. **Combat Training (Source A & Source B):**  
    * **Unabridged Career Description:** Skilled with firearms and other weapons, making them formidable opponents in combat.  
    * **Canonical Mechanical Benefit:** **`+2` bonus to one chosen `Combat` Skill** ([1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit): `Defense`, `Melee`, `Ranged`, `Unarmed`, `Ballistic`, `Heavy Weapons`, `Energy`, or `Heavy Energy`).  
24. **Fearlessness (Source A & Source B — `LAW-19` & `LAW-20` Bound):**  
    * **Unabridged Career Description:** Seem fearless and willing to take risks in order to achieve their goals.  
    * **Canonical Mechanical Benefit (`LAW-19` & `LAW-20`):** **Permanently increases Maximum Karma Pool (`Max KP`) by `+1`** above `Base 3 + max(0, Sum of 6 Attributes)` ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *stacks with Self-Sufficiency if both distinct grit traits are purchased; \`0 KP\` may ever be spent on Metaphysics per* `LAW-20`).  
25. **Jack-of-All-Trades (Source A, Source B & `Q-172` Hub — `LAW-15` Bound):**  
    * **Unabridged Career Description:** Possess a wide range of skills and knowledge, allowing them to adapt to various situations and fill multiple roles within a group.  
    * **Canonical Mechanical Benefit:** **May roll `Trained-Only` non-metaphysical skills (**[1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)**) without formal ranks and negates Untrained skill-check penalties** *(does not bypass the \`Awakened\` Feature prerequisite on \`Metafocus Discipline Focus Skills\` per* `LAW-15` *&* `LAW-20`*, nor the \`Vocation \[Engineer\] Rank 6+\` gate on Synthetic/Vehicle SP repair per* `LAW-12`*)*.  
26. **Loyalty (Source A & Source B):**  
    * **Unabridged Career Description:** While they may appear to be loners, drifters and vagabonds can develop strong bonds of loyalty with a select few individuals or groups.  
    * **Canonical Mechanical Benefit:** **Roll `Willpower` Saving Throws and Resistance Checks against Domination and Mind-Control effects at Advantage** (`+1d10`, keep highest `2` dice).  
27. **Mobility (Source A, Source B & `Q-172` Hub):**  
    * **Unabridged Career Description:** Often on the move, traveling from place to place and exploring new territories.  
    * **Canonical Mechanical Benefit:** **`+2` Equipment bonus to personal vehicle operation (`Piloting`) and field vehicle maintenance (`Vocation [Mechanic]`) checks** *(non-stacking with Trade Tools on the same check per* `LAW-04`*)*.  
28. **Resourcefulness (Source A & Source B):**  
    * **Unabridged Career Description:** Skilled at finding ways to survive and thrive in difficult situations.  
    * **Canonical Mechanical Benefit:** **Once per day (refreshing on a Full Rest), roll any one Skill Check of choice at Advantage.**  
29. **Scavenging (Source A & Source B — `LAW-43` Calibrated):**  
    * **Unabridged Career Description:** Excel at scavenging and salvaging useful items from abandoned places or wreckage, making the most out of limited resources.  
    * **Canonical Mechanical Benefit (`LAW-43`):** **`+2` bonus to `Vocation (Salvager)` checks** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)).  
30. **Self-Sufficiency (Source A & Source B — `LAW-19` & `LAW-20` Bound):**  
    * **Unabridged Career Description:** Often self-sufficient and able to take care of themselves without relying on others.  
    * **Canonical Mechanical Benefit (`LAW-19` & `LAW-20`):** **Permanently increases Maximum Karma Pool (`Max KP`) by `+1`** above `Base 3 + max(0, Sum of 6 Attributes)` ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *\`0 KP\` on Metaphysics per* `LAW-20`).  
31. **Stalker (Source A, Source B & `Q-172` Hub):**  
    * **Unabridged Career Description:** Possess stealthy skills, allowing them to move silently and go unnoticed when necessary.  
    * **Canonical Mechanical Benefit:** **May `Take 10` on `Stealth` checks even under pressure or active distraction.**  
32. **Street Smarts (Source A & Source B — `LAW-43` Calibrated):**  
    * **Unabridged Career Description:** Streetwise and have a keen understanding of the urban landscape, including knowing where to find resources, contacts, and information.  
    * **Canonical Mechanical Benefit (`LAW-43`):** **`+2` bonus to `Streetwise` checks** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)).  
33. **Survival (Source A & Source B):**  
    * **Unabridged Career Description:** Ability to survive in harsh environments, such as deserts or post-apocalyptic wastelands, by finding food, water, and shelter.  
    * **Canonical Mechanical Benefit:** **`+2` bonus to `Knowledge (Survival)` checks** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)).  
34. **Unpredictability (Source A & Source B):**  
    * **Unabridged Career Description:** Unpredictable in their actions and decisions, making them both intriguing allies and formidable adversaries.  
    * **Canonical Mechanical Benefit:** **`+2` bonus to Initiative checks.**

## **2\. Deterministic EUFT Salvage, Survival and Wayfarer Kit (`CR 10`–`CR 25` — `LAW-08`, `LAW-13`, `LAW-35`)**

Grounded in [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), [2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit), [2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit), [2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit), and [2.00.Mecha](https://docs.google.com/document/d/1nAG779rGcOpiszGQaJgPqsGPrO3uiCZ0sH4OXks0Dd0/edit) (`Item CR <= WS` auto-buys for `0` liquid `Cr`; scavenged wreckage resells at **10% EUFT Value** and field-crafting from raw scrap requires **5x Item Value in unrefined scrap mass** per [2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit); Jury-Rigged `-5 CR` drops price by `75%` while triggering *Unreliable* on `2d10` Nat `2–3` vs. Clean Down-Tier `-1 TL` `-5 CR` with `0` Flaw per `LAW-35`):

| Wayfarer / Salvage Item & Category | Tech / Meta | Crafting CR | Exact EUFT Value | UDU, Armor Domain & Mechanical Utility (LAW-03, LAW-12, LAW-13, LAW-35) |
| :---- | :---- | :---- | :---- | :---- |
| **Solar-Weave All-Biome Bivouac & Ration Pack** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 10`** | **`160 Cr`** | `1 Socket`; `Base 10 (160 Cr) x 1.00`; self-tensioning thermal shelter, moisture-reclaimer canteen, and `14`\-day compressed rations granting `+2` Equipment support to `Knowledge (Survival)` (`16 Cr` scrap / `800 Cr` raw scrap mass to craft). |
| **Patched Frontier EVA & Badland Pressure Suit** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | `TL 3` | **`CR 12`** | **`280 Cr`** | `2 Sockets`; `Base 10 (160 Cr) x 1.75 (+2 CR)`; **Wearable Domain DR 4** (`+1` Diminishing Returns bonus DR when layered across distinct domains per `LAW-03`), `8`\-hour O2 scrubber, and magnetic boots (Jury-Rigged `CR 7` salvage build costs **`64 Cr`**, *Unreliable* seal check on `2d10` Nat `2–3` per `LAW-35`). |
| **Zero-G Salvage Plasma-Cutter & Mag-Tether Rig** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 15`** | **`640 Cr`** | `1 Socket`; `Base 15 (640 Cr) x 1.00`; industrial plasma-arc torch, `100 ft / 30 m` magnetic winch-line, and pry-bar harness granting `+2` Equipment support to `Vocation (Salvager)` hull-breaching and `Vocation (Mechanic)` field repairs. |
| **Repulsor Scrap-Cart & Multi-Band Ore Assay Rig** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 18`** | **`1,472 Cr`** | `5 Sockets` (`500 kg` hover-sled \+ handheld spectrometer); `Base 15 (640 Cr) x 2.30 (+3 CR)`; detects refined alloys, power cells, and Aetherite veins while hauling salvaged components (`+2` Equipment to `Vocation [Miner / Salvager]` & `Knowledge [Appraisal]`). |
| **Radiation-Filter Lung & Toxin Scrubber Implant** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | `TL 3` | **`CR 21`** | **`3,328 Cr`** | `2 Nodes` (`2 CP` Biotech/Cybernetic Augmentation \+ mandatory `3,328 Cr` / `WS 21` hardware cost per **`LAW-13`**); `Base 20 (2,560 Cr) x 1.30 (+1 CR)`; grants Advantage on `Fortitude` Saves against airborne industrial toxins, spore-haze, and low-grade derelict radiation. |
| **Nomadic Outrider Single-Seat Grav-Bike** ([2.00.Mecha](https://docs.google.com/document/d/1nAG779rGcOpiszGQaJgPqsGPrO3uiCZ0sH4OXks0Dd0/edit)) | `TL 3` | **`CR 25`** | **`10,240 Cr`** | `1 Mount` (`Medium x1` open-saddle skimmer, pre-calculated hull `SP` per `LAW-08`, repaired via `Vocation [Engineer] Rank 6+` per `LAW-12`); `Base 25 (10,240 Cr) x 1.00`; rugged all-terrain grav-skimmer with saddlebag cargo racks (`+2` `Piloting` & field upkeep with *Mobility*). |

# **Part IV — Composable Layer-1 \+ Layer-2 `HI-FI INK` Character Visual Matrix (`11` Polities)**

## **1\. Modular 3-Layer `HI-FI INK` Assembly Link (`LAW-36`–`LAW-42` / `00.03`)**

Per **`LAW-42`** (**`RIP-079`**), all static rendering tokens, technical shot framing templates (**`FORM 1` through `FORM 6`**), and `NEGATIVE PROMPT` guardrails reside **exclusively** in standalone root authority [00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) and are never duplicated here. Combine **(Layer 1\) `[CONTENT PROMPT]`** (`CONTEXT` persona, species anatomy from [1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit), wardrobe, and salvage/wayfarer kit below) \+ **(Layer 2\) `[GUIDANCE PROMPT]`** (`STYLE`, `PALETTE`, and `ATMOSPHERE / TOKENS` below, plus optional habitat scenery from [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)) \+ **(Layer 3\) `[RENDERING PROMPT]`** (`1. MASTER`, `2. CLOSE-UP`, or `3. CHARACTER CONCEPT SHEET` in [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)).

* **Career Persona Spectrum:** Void Nomad, Derelict Scavenger, Freelance Hauler, Wayfarer. **Core Visual Focus:** Open-Lane Travel, Frontier Survival, Unbound Independence.

## **2\. Unabridged `11`\-Polity Drifter Character Profiles (`01`–`11`)**

35. **IMPYRIUM DOMINION (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **— Stripped-Title Imperial Exile, `LAW-37` & `LAW-40`):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** A Stripped-Title Imperial Exile walking the dusty outer perimeter road beyond a gleaming white-marble capital wall, clad in sun-faded, frayed courtly silks with tarnished gold braid, glancing back once over a weathered shoulder.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Disinherited Imperial Exile, Faded Aristocratic Majesty.  
    * **PALETTE:** Tarnished Gold, Frayed Ivory Silk, Roadway Dust Ochre, Dusk Indigo.  
    * **ATMOSPHERE / TOKENS:** House seal locket, frayed travel-cloak, proud profile, quiet banishment.  
36. **SYNDICATE (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) **— Uncontracted Transit-Hub Day-Laborer, `LAW-37`):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** An Uncontracted Transit-Hub Day-Laborer living out of a rented spaceport capsule-locker, wearing scuffed grey utility coveralls with peeled corporate patches and resting on a composite concourse bench beside a battered kit-bag (`LAW-37`).  
    * **STYLE (`[GUIDANCE PROMPT]`):** Between-Contracts Gig Transient, Sub-Tier Concourse Nomad.  
    * **PALETTE:** Scuffed Utility Grey, Dingy Off-White, Distant Billboard Cyan-Magenta.  
    * **ATMOSPHERE / TOKENS:** Duffle kit-bag, cracked job-board slate, worn work-boots, resilient fatigue.  
37. **DRACON DYNASTY (**[1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) **— Masterless Border-Retainer):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** A Masterless Border-Retainer in rain-pitted plate-and-leather riding a trail-weary scaled pack-drake along a muddy ridge road, two-handed clan greatsword strapped in oiled canvas across their back.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Oathless Clan Wayfarer, Frontier Retainer-Errant.  
    * **PALETTE:** Weathered Rust-Iron, Oiled Saddle Leather, Faded Surcoat Crimson, Ridge Mist.  
    * **ATMOSPHERE / TOKENS:** Wrapped greatsword, strapped bedroll, smoldering trail-brazier, scaled riding mount.  
38. **OUTWORLDS (**[1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) **— Free-Berth Void-Vagabond):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** A Free-Berth Void-Vagabond in a multi-patched EVA pressure suit standing beside an orbital shuttle apron with helmet tucked under one arm, holding up a scuffed corrugated placard reading `WILL WORK FOR O2 & PASSAGE`.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Orbital Hitchhiker, Patch-Suit Starport Drifter.  
    * **PALETTE:** Mismatched Patchwork Suit Panels, Deep Vacuum Black, Corrugated Kraft Brown.  
    * **ATMOSPHERE / TOKENS:** Hand-lettered passage sign, extended thumb, scarred pressure-helmet, starport exhaust haze.  
39. **COALITION (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) **— Under-Level Salvage Nomad, `LAW-35`):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** An Under-Level Salvage Nomad pushing a heavy, squeaking magnetic hand-cart heaped with stripped `TL 3` circuit boards and copper coils, bundled in layered rain-tarps and synth-fleece with a twin-canister particulate respirator.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Under-Spire Salvage Scavenger, Industrial Street Survivor.  
    * **PALETTE:** Matte Tarp Black, Translucent Tarp Blue, Soot and Rust Grime.  
    * **ATMOSPHERE / TOKENS:** Repulsor hand-cart, sorted tech-salvage, twin-filter respirator, weatherproof layers.  
40. **AULURAN CLANS (**[1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit) **— Wandering Seed-Bearer):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** A Wandering Auluran Seed-Bearer walking barefoot down an overgrown frontier trail, scattering glowing bio-engineered reclamation seeds from a woven satchel as tiny luminous shoots unfurl in their wake.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Ecological Wayfarer, Living-World Reclamation Pilgrim.  
    * **PALETTE:** Sprout Green, Rich Loam Brown, Bioluminescent Petal Gold and Violet.  
    * **ATMOSPHERE / TOKENS:** Woven seed-satchel, gnarled walking staff, trailing song-gliders, quiet renewal.  
41. **ALTERIAN ENCLAVE (**[1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) **— Astral Fold-Wayfarer):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** An Alterian Fold-Wayfarer stepping mid-stride out of a shimmering vertical Aether-gate, wrapped in a travel-mantle woven with shifting deep-space nebula luminescence and checking an astrolabe-compass.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Horizon-Gate Wayfarer, Astral Fold Explorer.  
    * **PALETTE:** Deep Nebula Violet, Star-Cluster White, Rift-Edge Cyan-Blue.  
    * **ATMOSPHERE / TOKENS:** Brass-and-crystal astrolabe, star-lane holo-chart, shimmering portal threshold, calm wonder.  
42. **IMPYRIUM ASCENDANCY (**[1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) **— Horizon-Trekker, `LAW-40`):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** An Ascendancy Horizon-Trekker outfitted in ultralight smart-fabric expedition gear with a self-tensioning solar-weave bivouac pack and floating topographic holo-orb, surveying an untouched alpine valley from a sheer cliff-edge.  
    * **STYLE (`[GUIDANCE PROMPT]`):** High-Tech Wilderness Wayfarer, Clean Expeditionary Trekker.  
    * **PALETTE:** High-Visibility Expedition Coral-Orange, Clear Alpine Blue, Brushed Titanium Silver.  
    * **ATMOSPHERE / TOKENS:** Telescoping trekking staffs, solar bivouac pack, grav-grip boots, sweeping wilderness vista.  
43. **ENTARI COMBINE (**[1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) **— Itinerant Pack-Peddler, `LAW-39`):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** An Itinerant Combine Pack-Peddler whose articulated travel-rucksack unfolds on brass struts into a miniature illuminated curiosity stall displaying chimes, spices, and pocket-charms along a busy port promenade.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Starport Pack-Vendor, Wandering Bazaar Peddler.  
    * **PALETTE:** Rich Patterned Textiles, Polished Brass, Combine Teal, Warm Lantern Amber.  
    * **ATMOSPHERE / TOKENS:** Unfolding display pack, glittering curios, trade-coins, welcoming merchant grin.  
44. **MEKAN COLLECTIVE (**[1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) **— Autonomous Deep-Void Drift-Probe, `LAW-39`):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** An Autonomous Deep-Void Drift-Probe — a zero-organic spherical Consensus telemetry unit bristling with folding dish-arrays and cold-gas micro-thrusters, gliding silently through an uncharted dark asteroid belt.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Zero-Organic Long-Range Survey Probe, Silent Void Telemetry Node.  
    * **PALETTE:** Deep Void Black, Brushed Sensor Alloy, Cold Starlight Glint.  
    * **ATMOSPHERE / TOKENS:** Dish-antenna arrays, multi-band optical sensor cluster, micro-thruster plumes, vast asteroid silence.  
45. **KITIN COLLECTIVE — THE STAR HIVE (**[1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit) **— Wandering Maantene Outrider):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** A Wandering *Maantene* Outrider clad in sand-scoured desert-camo chitin and salvaged thermal dust-wraps, ranging across irradiated frontier badlands tethered to a hovering symbiotic bio-skiff.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Nomadic Outrider Strain, Badland Bio-Scavenger.  
    * **PALETTE:** Scoured Chitin Black, Alkali Dust Ochre, Faded Emerald, Cyan Compound Lenses.  
    * **ATMOSPHERE / TOKENS:** Raptorial mantid forelimbs, weathered thermal cloak, living bio-skiff tether, radiation-hardened carapace.
