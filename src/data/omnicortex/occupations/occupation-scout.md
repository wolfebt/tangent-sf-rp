---
id: occupation-scout
v6_id: occupation_scout
queue_id: Q-183
name: Scout
category: occupations
field: Recon & Wilderness
base_ws: 1
starting_wealth: 1
wealth_modifier: Base WS 1
economic_context: >-
  13 Cr = Base 0 [10 Cr] x 1.30 unadorned field-expedition stipend and trail kit
  baseline under 1.01.StartingWealthAndMeta and 2.00.WealthAndLiquidity;
  combines with Origin WS Mod, Faction WS Mod, +1 WS per 5-Rank practiced
  Vocation stage across Stages 1–6 per LAW-15, and Background Trait adjustments
  up to the global Max +2 WS Background Trait Cap per LAW-04
overview: ''
recommended_feature_category: General Features
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
professional_skills: &ref_0
  - Alertness
  - Piloting
  - Stealth
  - Knowledge (Survival)
  - Knowledge (Any)
  - Vocation (Any)
recommended_skills: *ref_0
archetypes:
  - The Pathfinder
  - The Warden
traits:
  - Background
  - Trade Tools
  - High Pay
  - Professionalism
  - Adaptability
  - Camouflage
  - Combat Training
  - Curiosity
  - Independence
  - Keen Observation
  - Navigation
  - Physical Fitness
  - Pilot
  - Resourcefulness
  - Stalker
  - Survival Skills
  - Terrain Expert
traits_detail:
  - id: trait-background
    name: Background
    tier: Common
    classification: Occupational Trait
    description: >-
      Prior training as a line soldier, xenology scholar, salvage drifter, or
      ship mechanic before specializing in forward reconnaissance.
    desc: >-
      Prior training as a line soldier, xenology scholar, salvage drifter, or
      ship mechanic before specializing in forward reconnaissance.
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
      Survey drones, rangefinder optics, chromatophore chameleon cloaks, optical
      star-transit sights, dorsal jump-packs, or long-range recon imagers.
    desc: >-
      Survey drones, rangefinder optics, chromatophore chameleon cloaks, optical
      star-transit sights, dorsal jump-packs, or long-range recon imagers.
    mechanic: >-
      +2 Equipment bonus for occupational gear requisition and job-specific
      surveying, survival, navigation, or overwatch tool checks
      (2.00.CraftingAndValuation).
    mechanics: >-
      +2 Equipment bonus for occupational gear requisition and job-specific
      surveying, survival, navigation, or overwatch tool checks
      (2.00.CraftingAndValuation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-high-pay
    name: High Pay
    tier: Common
    classification: Occupational Trait
    description: >-
      Retained on lucrative corporate survey bounties, combine route-charting
      royalties, or elite Imperial Vigil stipends.
    desc: >-
      Retained on lucrative corporate survey bounties, combine route-charting
      royalties, or elite Imperial Vigil stipends.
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
      Respected standing among pathfinder corps, cartographic societies, and
      expeditionary commands.
    desc: >-
      Respected standing among pathfinder corps, cartographic societies, and
      expeditionary commands.
    mechanic: >-
      +2 Reputation bonus within relevant exploration, surveying, cartographic,
      or military recon circles.
    mechanics: >-
      +2 Reputation bonus within relevant exploration, surveying, cartographic,
      or military recon circles.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-adaptability
    name: Adaptability
    tier: Basic
    classification: Occupational Trait
    description: >-
      Scouts are adaptable and can quickly adjust to changing circumstances.
      They can handle unexpected challenges and find alternative solutions.
    desc: >-
      Scouts are adaptable and can quickly adjust to changing circumstances.
      They can handle unexpected challenges and find alternative solutions.
    mechanic: >-
      +2 bonus to one specific Skill Check; may reassign the chosen Skill daily
      after a Full Rest.
    mechanics: >-
      +2 bonus to one specific Skill Check; may reassign the chosen Skill daily
      after a Full Rest.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-camouflage
    name: Camouflage
    tier: Basic
    classification: Occupational Trait
    description: >-
      Scouts are adept at moving silently and remaining undetected. They know
      how to blend into their surroundings and use camouflage techniques to
      avoid detection.
    desc: >-
      Scouts are adept at moving silently and remaining undetected. They know
      how to blend into their surroundings and use camouflage techniques to
      avoid detection.
    mechanic: >-
      May move at full normal movement speed while using Stealth without
      suffering movement-speed penalties (1.07.Physical).
    mechanics: >-
      May move at full normal movement speed while using Stealth without
      suffering movement-speed penalties (1.07.Physical).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-combat-training
    name: Combat Training
    tier: Basic
    classification: Occupational Trait
    description: >-
      Scouts are proficient in combat, making them skilled with various types of
      weapons.
    desc: >-
      Scouts are proficient in combat, making them skilled with various types of
      weapons.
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
  - id: trait-curiosity
    name: Curiosity
    tier: Basic
    classification: Occupational Trait
    description: >-
      Explorer-type Scouts have a natural curiosity and thirst for knowledge.
      They are driven to discover new places, species, and phenomena.
    desc: >-
      Explorer-type Scouts have a natural curiosity and thirst for knowledge.
      They are driven to discover new places, species, and phenomena.
    mechanic: >-
      Regain 1 spent Karma Point (KP, up to your Max KP ceiling, once per
      session) on the first encounter when discovering or confronting something
      genuinely new — such as an unfamiliar creature, uncharted region, alien
      technology, or anomalous phenomenon (1.01.Karma; 0 KP on Metaphysics per
      LAW-20).
    mechanics: >-
      Regain 1 spent Karma Point (KP, up to your Max KP ceiling, once per
      session) on the first encounter when discovering or confronting something
      genuinely new — such as an unfamiliar creature, uncharted region, alien
      technology, or anomalous phenomenon (1.01.Karma; 0 KP on Metaphysics per
      LAW-20).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-independence
    name: Independence
    tier: Basic
    classification: Occupational Trait
    description: >-
      Scouts are self-reliant and comfortable with solitude. They are capable of
      working alone and making decisions without relying on others.
    desc: >-
      Scouts are self-reliant and comfortable with solitude. They are capable of
      working alone and making decisions without relying on others.
    mechanic: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP may ever be spent on
      Metaphysics per LAW-20).
    mechanics: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP may ever be spent on
      Metaphysics per LAW-20).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-keen-observation
    name: Keen Observation
    tier: Basic
    classification: Occupational Trait
    description: >-
      Scouts have a keen eye and sharp mind, allowing them to solve mysteries,
      observe new species, and recognize important details in their
      surroundings.
    desc: >-
      Scouts have a keen eye and sharp mind, allowing them to solve mysteries,
      observe new species, and recognize important details in their
      surroundings.
    mechanic: >-
      May Take 10 on Alertness (INT + WIS Perception Base) checks, even when on
      active watch or moving through hazardous terrain (1.01.Perception).
    mechanics: >-
      May Take 10 on Alertness (INT + WIS Perception Base) checks, even when on
      active watch or moving through hazardous terrain (1.01.Perception).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-navigation
    name: Navigation
    tier: Basic
    classification: Occupational Trait
    description: >-
      Scouts have excellent navigational skills, both in space and on planetary
      surfaces. They can plot courses, read maps, and use navigational tools
      effectively.
    desc: >-
      Scouts have excellent navigational skills, both in space and on planetary
      surfaces. They can plot courses, read maps, and use navigational tools
      effectively.
    mechanic: >-
      +2 bonus to Knowledge (Navigation) checks (1.07.Mental.Knowledge.N_T;
      non-stacking with Pilot on Knowledge [Navigation] checks per LAW-04).
    mechanics: >-
      +2 bonus to Knowledge (Navigation) checks (1.07.Mental.Knowledge.N_T;
      non-stacking with Pilot on Knowledge [Navigation] checks per LAW-04).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-physical-fitness
    name: Physical Fitness
    tier: Basic
    classification: Occupational Trait
    description: >-
      Scouts possess a high level of physical fitness to endure the demands of
      exploration and survive in challenging environments.
    desc: >-
      Scouts possess a high level of physical fitness to endure the demands of
      exploration and survive in challenging environments.
    mechanic: >-
      +1 bonus to Might (Strength) checks and Saving Throws and +1 bonus to
      Reflex (Agility) Saving Throws and Checks (1.01.Attributes; obeys
      Cross-Pillar Non-Stacking with identical +1 Might or +1 Reflex background
      traits).
    mechanics: >-
      +1 bonus to Might (Strength) checks and Saving Throws and +1 bonus to
      Reflex (Agility) Saving Throws and Checks (1.01.Attributes; obeys
      Cross-Pillar Non-Stacking with identical +1 Might or +1 Reflex background
      traits).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-pilot
    name: Pilot
    tier: Basic
    classification: Occupational Trait
    description: >-
      Most field scouts are pilots, as they need to navigate and operate
      spacecraft or other vehicles during their explorations.
    desc: >-
      Most field scouts are pilots, as they need to navigate and operate
      spacecraft or other vehicles during their explorations.
    mechanic: >-
      +2 bonus to Piloting checks (1.07.Physical) and +2 bonus to Knowledge
      (Navigation) checks (1.07.Mental.Knowledge.N_T; non-stacking with
      Navigation on the same Knowledge [Navigation] check).
    mechanics: >-
      +2 bonus to Piloting checks (1.07.Physical) and +2 bonus to Knowledge
      (Navigation) checks (1.07.Mental.Knowledge.N_T; non-stacking with
      Navigation on the same Knowledge [Navigation] check).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-resourcefulness
    name: Resourcefulness
    tier: Basic
    classification: Occupational Trait
    description: >-
      Scouts are known for their resourcefulness and ability to adapt to
      different situations. They can think on their feet and come up with
      creative solutions to challenges they encounter.
    desc: >-
      Scouts are known for their resourcefulness and ability to adapt to
      different situations. They can think on their feet and come up with
      creative solutions to challenges they encounter.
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
    description: The scout is able to stay out of sight with ease.
    desc: The scout is able to stay out of sight with ease.
    mechanic: >-
      May Take 10 on Stealth checks, even when rushed or under active watch
      (1.07.Physical).
    mechanics: >-
      May Take 10 on Stealth checks, even when rushed or under active watch
      (1.07.Physical).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-survival-skills
    name: Survival Skills
    tier: Basic
    classification: Occupational Trait
    description: >-
      The ability to survive in hostile environments is a primary characteristic
      of a scout. They are not easily deterred by the lack of creature comforts
      and are skilled at eking out their next meal and finding shelter.
    desc: >-
      The ability to survive in hostile environments is a primary characteristic
      of a scout. They are not easily deterred by the lack of creature comforts
      and are skilled at eking out their next meal and finding shelter.
    mechanic: +2 bonus to Knowledge (Survival) checks (1.07.Mental.Knowledge.N_T).
    mechanics: +2 bonus to Knowledge (Survival) checks (1.07.Mental.Knowledge.N_T).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-terrain-expert
    name: Terrain Expert
    tier: Basic
    classification: Occupational Trait
    description: >-
      Scouts have knacks that allow them to improve their efficiency in specific
      terrains, which may be taken multiple times for different terrain types.
    desc: >-
      Scouts have knacks that allow them to improve their efficiency in specific
      terrains, which may be taken multiple times for different terrain types.
    mechanic: >-
      +2 bonus to Stealth, Knowledge (Survival), and Defense (1.07.Combat) while
      operating in one chosen Terrain Type (such as Deep Void / Zero-G, Urban
      Spire, Dense Canopy / Jungle, Arid Badlands, Alpine / Tundra, or
      Subterranean Ruins; may be taken multiple times, selecting a new Terrain
      Type each time).
    mechanics: >-
      +2 bonus to Stealth, Knowledge (Survival), and Defense (1.07.Combat) while
      operating in one chosen Terrain Type (such as Deep Void / Zero-G, Urban
      Spire, Dense Canopy / Jungle, Arid Badlands, Alpine / Tundra, or
      Subterranean Ruins; may be taken multiple times, selecting a new Terrain
      Type each time).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
recommended_features: &ref_1
  - General Features
  - Assessment
  - Climber
  - Endurance
  - Nimble Moves
  - Nimble
  - Runner
  - Swimmer
  - Tracker
  - Gifted Pilot
  - Naturalist
  - Perceptive
features: *ref_1
recommended_species:
  - Vajar (Wilder)
  - Ferren
  - Koban
  - Dar (Auluran Hunter)
  - Tozen
  - Frellin
  - Rakne (Infiltration Expression)
  - Maantene (Recon Expression)
  - Wildling
  - Human (Base)
  - Doppelganger (Shifter)
  - Whisper
  - Graa (Auluran Heavy)
  - Prokos (Auluran Biform)
  - Awakened Animal
  - Caprian
  - Aquatican (Gen-E)
  - Chimera (Gen-E)
  - Aquarian Human
  - B’Dren Human
  - Lin Human
  - Nian Human
  - Rautha Human
  - Jorni
  - Kannid
  - Murex (Foundation Expression)
  - Syndess (Pilot Expression)
  - Kizin
  - Kongi
  - Mobula
  - Orll
  - Gra'or
  - Praeti
  - Qeric
  - Eakren (Corrupted Aberration)
  - Tenen (Sha’nor Spectral)
  - Thorn
  - Truldan
  - Weti
recommended_factions:
  - The Outworlds
  - Space Exploration Faction Template
  - Coalition of Independent Worlds
  - Auluran Clans
  - Aeld Providence
  - Vajar Tribes
  - The Ascendancy
  - Draconian Order
  - Kitin Collective (The Star Hive)
  - Alien Faction Template
  - Environmental Faction Template
  - Hive Mind Faction Template
  - Mutant Faction Template
  - Post-apocalyptic Faction Template
  - Supernatural Faction Template
recommended_origins:
  - Hostile
  - Colony
  - Spacer
  - Agricultural
  - Aquatic
keywords: >-
  reconnaissance, forward-observer, wilderness-pathfinder, trail-marker,
  ghillie-camo, binoculars, long-range-rifle, topological-map, stealth-stalking,
  compass-bearing, bushcraft, survival-rations, perimeter-tripwire, high-vantage
negative_keywords: >-
  claustrophobic-desk, loud-clanking-armor, conspicuous-banner,
  sedentary-indoor-worker, heavy-urban-drone, noisy-crowd, reckless-charger,
  nearsighted
description: >-
  The complete forward reconnaissance, deep-void pathfinding, planetary
  surveying, hostile-biosphere survival, urban skyline parkour, and long-range
  overwatch career module for 11. Scout (Base WS 1) in Tangent SF RP, uniting
  100% of dual-archive career lore, the 5-Hub Frontier Way-Beacons, Overwatch
  Spires & Survey Posts Gazetteer, 20-SP Alertness (INT + WIS) + Piloting +
  Stealth + Knowledge (Survival) + 1 Chosen Knowledge or Vocation Professional
  Skill rules, Dual-Access Recommended Features (100% General Features + 11
  Curated Signature 1.08 Features), 5 Playable Career Archetypes + 4 Layer-1
  Persona Seeds, 17 Unified Occupational Traits (4 Universal + 13 Specialized),
  a deterministic 6-Row CR 13–33 EUFT Reconnaissance, Pathfinding & Overwatch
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

***1.06.11. OCCUPATION***

***SCOUT (BASE WS 1\)***

* **Queue ID and Roster Classification:** **Q-183 — BACKGROUND MODULE — CLEAN EDITION** (Playable Occupation `11` of `13` in [operator/occupations/](https://drive.google.com/drive/folders/1uR5yP70lOAPrCYZit442Dw5-wju4DANc) within the `309` Active Native Google Documents of [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** `Tangent SFRP v1.0/operator/occupations/1.06.Scout`  
* **Breadcrumb and Symmetrical Background Authority (`LAW-01` through `LAW-43`):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (`Q-001`), standalone aesthetic engine [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`00.03`), [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (`Q-004`), [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) (`Q-007`), [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) (`Q-009`), [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) (`Q-011`), adjacent background hubs [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) (`Q-117`) and [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (`Q-160`), and parent career hub [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) (`Q-172`). Every Operator receives **60 Background Skill Ranks** at `0 CP` (`20 SR` Faction \+ `20 SR` Origin \+ `20 SR` Occupation; `Rank 11` Base Skill Creation Cap, `Rank 6+` Spec prerequisite per `LAW-05`, **\+1 WS per 5-Rank practiced Vocation stage** across Stages `1–6`, and **2 x Personal ML starting cap on Metafocus Discipline Focus Skills** per `LAW-15`), **6 Free Background Traits** at `0 CP` (`2` Faction \+ `2` Origin \+ `2` Occupation; `+1 CP / 1 AP` per extra trait, governed by Cross-Pillar Non-Stacking and **Max \+2 WS total** across all Background Traits per `LAW-04`), and **Dual-Access Recommended Features** (`-1 CP` discount to `2 CP`, minimum `1 CP` floor per `RIP-006`). Enforces `2d10` Defender Wins All Ties, `Base Score - 10` fumble, & `0` Vitality-to-Health critical bypass (`LAW-06`, `LAW-10`), `AP` \= Award Points vs. `MP` \= Matrix Points & Weapon Penetration (`LAW-02`), Cross-Domain Diminishing Returns Armor DR (`LAW-03`), **Vocation (Engineer) Rank 6+ Synthetic/Vehicle Structure Point repair** (`CR = 15 + Area Structure Damage` per `LAW-12`), **LAW-44 WIS Perception Track** (`WIS + Skill Rank + INT bonus/penalty`), **0 KP Essence-only Metaphysics** (`LAW-20`), **CR 15 Medicine trauma stabilization** (`LAW-21`), Swim speed standardization (`LAW-22`), mandatory EUFT `Ꞓ / WS` hardware cost on all augmentations (`LAW-13`), Personal **TL 3 / ML 3 at 0 CP** baseline (`LAW-32`, `LAW-34`, `LAW-35`), and strict `27`\-Vocation vs. `20`\-Knowledge skill taxonomy (`LAW-43`).  
* **Archive Provenance:** Synthesized `100%` unabridged from Source A ([1.06.Scout.md](https://drive.google.com/file/d/1RMyfy5UVi6YD2-rtzexVamFnMqSR1zpC/view)) and Source B ([1.06 OCCUPATION \- SCOUT](https://docs.google.com/document/d/1LGctIryz9VERFMGnPJ4cj4ggGSVzI_lBX4Qe9Ds7gtM/edit) & [1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit)), with resolved Stage-2 discrepancies archived in [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) and indexed in [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Focus Statement:** The complete forward reconnaissance, deep-void pathfinding, planetary surveying, hostile-biosphere survival, urban skyline parkour, and long-range overwatch career module for **11\. Scout (`Base WS 1`)** in **Tangent SF RP**, uniting `100%` of dual-archive career lore, the `5`\-Hub Frontier Way-Beacons, Overwatch Spires & Survey Posts Gazetteer, `20-SR` `Alertness` (`LAW-44`) \+ `Piloting` \+ `Stealth` \+ `Knowledge (Survival)` \+ `1` Chosen `Knowledge` or `Vocation` Professional Skill rules, Dual-Access Recommended Features (`100%` `General Features` \+ `11` Curated Signature `1.08` Features), `5` Playable Career Archetypes \+ `4` Layer-1 Persona Seeds, `17` Unified Occupational Traits (`4` Universal \+ `13` Specialized), a deterministic `6`\-Row `CR 13–33` EUFT Reconnaissance, Pathfinding & Overwatch Kit Table, and the `11`\-Polity Composable Layer-1 \+ Layer-2 `Tri-Modal HI-FI` Character Visual Matrix.

# ***PART I — ALIGNMENT AND SUMMARY MATRIX***

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Career Lore, Overwatch & Survey Gazetteer, Skills, Features & Archetypes** | Source A ([1.06.Scout.md](https://drive.google.com/file/d/1RMyfy5UVi6YD2-rtzexVamFnMqSR1zpC/view)) \+ Source B ([1.06 OCCUPATION \- SCOUT](https://docs.google.com/document/d/1LGctIryz9VERFMGnPJ4cj4ggGSVzI_lBX4Qe9Ds7gtM/edit)) \+ [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **Base WS 1** (`13 Ꞓ` expeditionary stipend baseline); `20 SR` Professional Skills (`Alertness [LAW-44]`, `Piloting`, `Stealth`, `Knowledge [Survival]`, & `1` `Knowledge` or `Vocation` to `Rank 11` per `LAW-12`, `LAW-15`, `LAW-44`, & `LAW-43`); Dual-Access `-1 CP` Features (`RIP-006`) | Establishes exploration, pathfinding & overwatch identity, `5` canonical Way-Beacons & Overwatch Spires, `100%` `General Features` \+ `11` Curated `1.08` Features, and `5` Career Tracks \+ `4` Layer-1 Persona Seeds. |
| **Part III — Unified 17-Trait Catalog & EUFT Recon / Pathfinding / Overwatch Kit** | Source A (`4` Universal \+ `13` Specialized) \+ Source B ([1.06 OCCUPATION \- SCOUT](https://docs.google.com/document/d/1LGctIryz9VERFMGnPJ4cj4ggGSVzI_lBX4Qe9Ds7gtM/edit)) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (`LAW-03`, `LAW-04`, `LAW-13`, `LAW-17`, `LAW-19`, `LAW-20`, `LAW-43`) | Select **2 Free Occupational Traits** (`0 CP`) from **17 Unified Options**; `+1 CP / 1 AP` per Extra Trait; `LAW-17` *Keen Observation*, non-stacking *Pilot* vs. *Navigation*, `1/session` *Curiosity*, `LAW-19` `+1 Max KP` *Independence*, & `LAW-04` Max `+2 WS` Cap | Preserves `100%` of Source A and Source B Scout traits sequentially (`1`–`17`) with zero double-printing alongside deterministic `CR 13–33` EUFT rangefinders, tri-rotor recon drones, `DR 4` chameleon suits, dorsal jump-packs, cybereye links, and pinnace sensor blisters. |
| **Part IV — Composable Layer-1 \+ Layer-2 Tri-Modal HI-FI Matrix (11 Polities)** | Source B ([1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit) — `11. SCOUT`) \+ Source A (*Maantene* Recon Vanguard) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`LAW-36`–`LAW-43`) | **11 Major Polities** (`10` Core Factions \+ [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) Composable Layer-1 (`[CONTENT PROMPT]`) \+ Layer-2 (`[GUIDANCE PROMPT]`) Profiles | Pure Tangent pathfinder & overwatch silhouettes, secular [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) Vigil Overwatch Marksman, [1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) Horizon-Warden, zero-organic [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) *Multi-Limbed Consensus Seeker-Unit*, and *Maantene* Vanguards paired with `00.03`. |

# ***PART II — SOCIOLOGICAL CAREER PROFILE, OVERWATCH & SURVEY GAZETTEER, PROFESSIONAL SKILLS, RECOMMENDED FEATURES AND PLAYABLE ARCHETYPES***

## ***1\. SOCIOLOGICAL CAREER LORE, OPERATIONAL IDENTITY AND OVERWATCH & SURVEY GAZETTEER***

* **Occupation Designation:** **11\. Scout** (`Q-183` — Forward Reconnaissance, Deep-Void Pathfinding, Planetary Surveying, Hostile-Biosphere Survival, Urban Parkour, and Long-Range Overwatch)  
* **EUFT Base Wealth Score:** **Base WS 1** (`13 Ꞓ` \= `Base 0 [10 Ꞓ] x 1.30` unadorned field-expedition stipend and trail kit baseline under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit); combines with Origin WS Mod, Faction WS Mod, **\+1 WS per 5-Rank practiced Vocation stage** across Stages `1–6` per `LAW-15`, and Background Trait adjustments up to the global **Max \+2 WS Background Trait Cap** per `LAW-04`)  
* **Sociological Career Overview (`LAW-27` Verbatim Restoration):**  
  * A Scout focuses on exploration, survival, and gathering information in various environments. Scouts are often skilled in piloting, navigation, and engineering, and being adept at handling out-of-the-way locations and recognizing potential dangers. Scouts are trained to survey and survive in unknown territories, gathering information while keeping themselves safe. They are skilled in traversing different environments and are knowledgeable enough to make the most of their situation. Scouts are often proficient in finding food, shelter, and navigating through unfamiliar terrain.  
  * Operating ahead of colonial fleets, corporate claim-teams, and tactical vanguards, Scouts chart unmapped jump-lanes, shadow hostile columns from unseen vantage points, and keep trailing expeditions alive across uncharted space and untamed planetary wilds.  
* **Canonical Exemplar Frontier Way-Beacons, Overwatch Spires and Deep-Rim Survey Posts (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)**):**  
  * **Aurelia Capital Parapet Vigils & Ascendancy First-Landing Promontories (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **&** [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit)**):** Secular white-enamel Vigil sniper perches fifty stories above Imperial boulevards (`LAW-37`) contrasted against uncharted red-basalt worlds where Ascendancy Pathfinders plant luminous survey beacons (`LAW-40`).  
  * **Alterian White-Crystal Watch-Spires & Auluran Emergent Canopy Boughs (**[1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) **&** [1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit)**):** Soaring frontier mist-towers guarded by [1.03.Aeld.Alterian (Celestine)](https://docs.google.com/document/d/1mb92HVgtL3Ssl_gdeRhdQ7AblfDp20NZDhKM1UFqEsI/edit) Horizon-Wardens and two-hundred-foot rainforest crowns patrolled silently by Auluran High-Canopy Pathfinders.  
  * **Outworld Nebula Transit Blisters & Entari Express Fold-Corridors (**[1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit)**,** [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit)**, &** [1.05.Spacer](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit)**):** Unmapped deep-rim jump vectors where Void-Astrogators and Combine Fast-Couriers (`LAW-39`) shave days off commercial transit routes.  
  * **Syndicate Mineral Claim Ridges & Copia Rooftop Skyline Gaps (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit)**,** [1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit)**, &** [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)**):** Secular corporate drone-telemetry stakes (`LAW-37`) and rain-slicked `TL 3` high-rise ventilation chasms (`LAW-35`) vaulted by Coalition Urban Recon-Runners.  
  * **Mekan LIDAR Crawl-Bulkheads & Maantene Ridgeline Vigils (**[1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) **&** [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)**):** Zero-organic Consensus Seeker-Units mapping derelict hulls (`LAW-39`) and jagged frontier crests held by active-camo [1.03.Kitin.Maantene](https://docs.google.com/document/d/12ZcLjWjiWvUszmAUfzv1MWe4Yc4rzvBPjo3Qu5BYmy0/edit) Recon Vanguards.

## ***2\. CANONICAL PROFESSIONAL SKILLS (20 SR ALLOCATION AT 0 CP — RANK 11 CREATION CAP, LAW-05, LAW-12, LAW-15, LAW-44 WIS PERCEPTION TRACK, LAW-21 & LAW-43 GOVERNANCE)***

Operators selecting **Scout** receive **20 Skill Ranks (SR)** at `0 CP` to distribute across **Alertness**, **Piloting**, **Stealth**, **Knowledge (Survival)**, and **1 Chosen Canonical Knowledge or Vocation Skill** (`1 SR = 1 Skill Rank`; `Rank 11` Base Skill Creation Cap across combined background and customization points, `Rank 6` Trained recommended operational baseline):

* 

| Eligible Professional Skill | Governing Base & Creation Cap | Reconnaissance, Pathfinding & Survival Application (`LAW-43`) |
| :---- | :---- | :---- |
| **Alertness** ([1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)) | **LAW-44 WIS Perception Track**, [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)) \| **Rank 11 Cap** | Spotting ambushes, camouflaged hazards, faint trail sign, sniper glints, and anomalous sensor returns before contact. |
| **Piloting** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) | **Agility (`AGI`)** \| **Rank 11 Cap** | Operating long-range scout pinnaces, atmospheric survey skiffs, recon grav-cycles, and remote mapping drones through hazardous terrain or debris fields. |
| **Stealth** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) | **Agility (`AGI`)** \| **Rank 11 Cap** | Silent movement, ridge-line concealment, sensor-shadowing, and unseen forward observation in wilderness or urban zones. |
| **Knowledge (Survival)** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | **Intellect (`INT`)** \| **Rank 11 Cap** | Foraging potable water and rations, building shelter, reading weather/biome hazards, and tracking spoor across hostile worlds. |
| **1 Chosen Knowledge (`20`) or Vocation (`27`) Skill** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit), [1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit), or [1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) | **INT** (`or LAW-44 WIS Perception Track on standalone Technology`) or **INT / WIS / CHA** \| **Rank 11 Cap** (**\+1 WS per 5-Rank practiced Vocation stage** per `LAW-15`) | Tailors the Scout's `5th` career slot strictly under **`LAW-43`**: e.g., *Knowledge (Navigation)* (jump-plotting), *Knowledge (Geography)* (planetary survey), *Knowledge (Biology)* (xeno-fauna), *standalone Technology* (`LAW-44`), or *standalone Medicine* (`CR 15` field stabilization per `LAW-21`); **OR** a practiced trade such as *Vocation (Engineer)* (`Rank 6+` Vehicle/Synthetic SP repair per `LAW-12`), *Vocation (Mechanic)*, *Vocation (Salvager)*, *Vocation (Handler)* (mounted outriders), or *Vocation (Transporter)*. |

* **Specializations & Overwatch Combat Synergies (`LAW-05`, `LAW-06`):** Purchasing any `1-SR` Skill Specialization (`Ranks 1–10`, [1.07.Mechanics.Specialization](https://docs.google.com/document/d/17eBeZumKO-iLADA-ULiT74NWRQMXr96pq2kdTDK1afM/edit)) — such as *Jump-Lane Astrogation*, *Canopy Stealth*, *Spoor Tracking*, or *Recon Skiff Handling* — requires **Base Skill Rank 6+** in the parent skill. Forward observers and snipers acquire [1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit) (*Ranged*, *Ballistic*, *Energy*, *Defense*) through Optional 80-CP Suggested Archetype Guidance Packages ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit), `LAW-58`; compatible with 150-CP Concept-Driven Free-Build) or customization budget, reinforced by Scout's *Combat Training* (`+2` to one chosen Combat Skill) and *Terrain Expert* (`+2` *Defense* in favored terrain).

## ***3\. DUAL-ACCESS RECOMMENDED FEATURES (-1 CP DISCOUNT: 2 CP INSTEAD OF 3 CP, MIN 1 CP FLOOR — RIP-006)***

Per **LAW-04** and **RIP-006** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) Sec. III), selecting **Scout** (as Primary Occupation, or Secondary Occupation via *Background*) grants **\-1 CP Recommended Feature discount eligibility** (`2 CP` instead of `3 CP`, stacking with Species, Faction, and Origin discounts down to a **`1 CP` minimum floor**) across **100% of** [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) **and** [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) **PLUS** the **`11` Curated Signature Scout Features** below:

| Recommended Feature | Compendium Module | Discounted Cost | Reconnaissance, Mobility & Survival Synergy |
| :---- | :---- | :---- | :---- |
| **All General Features (Full Category)** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) & [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Complete category access across all-terrain mobility, endurance, sensory readiness, tracking, and field self-reliance. |
| **Assessment** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Evaluates target combat capabilities, threat ratings, and weaknesses from concealed overwatch. |
| **Climber** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Accelerates vertical scaling across emergent canopy boughs, canyon walls, and high-rise ventilation shafts. |
| **Endurance** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Sustains multi-day forced marches, extreme temperatures, and ration scarcity (`LAW-10` Vitality resilience). |
| **Nimble Moves** | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Clears difficult rubble, undergrowth, and scree without losing tactical movement momentum. |
| **Nimble** | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Enhances agile evasion, narrow-ledge balance, and rooftop parkour transitions. |
| **Runner** | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Boosts overland sprint and courier pace across open frontier terrain and urban rooftops. |
| **Swimmer** | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Upgrades aquatic traversal and amphibious insertion under canonical Swim speed scaling (`LAW-22`). |
| **Tracker** | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Follows physical spoor, thermal wakes, and trail sign at full pace via `Knowledge (Survival)` and `Alertness`. |
| **Gifted Pilot** *(Cross-Category Staple)* | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Elevates `Piloting` checks for *Space Scouts*, *Fast-Couriers*, and recon grav-cycle outriders. |
| **Naturalist** *(Cross-Category Staple)* | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Sharpens `Knowledge (Survival / Biology)` across alien flora, fauna, and biospheric hazards. |
| **Perceptive** *(Cross-Category Staple)* | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Reinforces `Alertness (LAW-44)` for long-range horizon and sniper overwatch. |

## ***4\. PLAYABLE SCOUT CAREER ARCHETYPES (ALL 5 CANONICAL SPECIALIZATIONS) AND LAYER-1 PERSONA SEEDS***

Uniting `100%` of Source A ([1.06.Scout.md](https://drive.google.com/file/d/1RMyfy5UVi6YD2-rtzexVamFnMqSR1zpC/view)), Source B ([1.06 OCCUPATION \- SCOUT](https://docs.google.com/document/d/1LGctIryz9VERFMGnPJ4cj4ggGSVzI_lBX4Qe9Ds7gtM/edit)), and live Compendium career descriptions without omission (`LAW-27`), mapped to Optional 80-CP Suggested Archetype Guidance Packages ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit), `LAW-58`; compatible with 150-CP Concept-Driven Free-Build, `LAW-25`):

1. **Space Scout:** Long-range void navigators, route-finders, and jump-lane surveyors piloting fast courier craft into unmapped star systems and anomalous nebulae — pairs with \`\#34 The Ace\` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)) and \`\#90 The Navigator\` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Piloting`, `Knowledge (Navigation)`, and *Pilot*.  
2. **Planetary Scout:** First-in orbital drop-pathfinders and colonial surveyors who map landing zones, mineral veins, weather hazards, and indigenous megafauna across newly discovered worlds — pairs with \`\#91 The Planetologist\` and \`\#100 The Xeno-Surveyor\` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Knowledge (Geography / Survival)`, and *Curiosity*.  
3. **Reconnaissance Scout:** Forward military observers, long-rifle overwatch snipers, and stealth vanguards who shadow enemy columns, paint targets, and report dispositions unseen — pairs with \`\#30 The Ghost\` and \`\#38 The Operative\` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Stealth`, `Alertness`, *Camouflage*, and *Combat Training*.  
4. **Urban Scout:** Rooftop free-runners, underhive tunnel-guides, and arcology recon specialists navigating vertical megacities, transit shafts, and gang territories — pairs with \`\#36 The Acrobat\` and \`\#35 The Pathfinder\` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), *Climber*, *Runner*, and *Stalker*.  
5. **Wilderness Scout:** Deep-bush rangers, jungle tree-runners, and wasteland trackers completely at home in untamed biospheres far beyond supply lines — pairs with \`\#35 The Pathfinder\` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), \`\#25 The Beast-Handler\` ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), and \`\#77 The Relic Hunter\` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), *Tracker*, *Survival Skills*, and *Terrain Expert*.  
* **Composable Layer-1 (`[CONTENT PROMPT]`) Scout Persona Seeds (`LAW-42`):**  
  1. **Aurelia High-Parapet Vigil Marksman (`LAW-37`):** Motionless [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) Reconnaissance Scout (*\#30 The Ghost*) clad in sculpted white-enamel recon armor with burnished gold trim, crouched atop a marble parapet statue fifty stories above a capital boulevard with an elongated energy long-rifle zeroed across the skyline.  
  2. **Entari Express Fold-Corridor Scout-Pilot (`LAW-39`):** Daring [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) Space Scout (*\#34 The Ace*, raised in [1.05.Spacer](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit)) strapped into the wrap-around cockpit of a sleek long-range scout pinnace in a supple tan flight-jacket, plotting a high-profit shortcut vector across amber-and-cyan holographic astrogation displays.  
  3. **Copia Rooftop Skyline Recon-Runner (`LAW-35`):** Agile [1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) Urban Scout (*\#36 The Acrobat*, raised in [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)) vaulting cleanly across a rain-slicked `TL 3` high-rise ventilation chasm at dusk in crimson-accented high-traction grip-boots while hoisting a stabilized long-lens recon imager.  
  4. **Maantene Ridgeline Spectral Vanguard:** Low-slung [1.03.Kitin.Maantene](https://docs.google.com/document/d/12ZcLjWjiWvUszmAUfzv1MWe4Yc4rzvBPjo3Qu5BYmy0/edit) Wilderness Scout (*\#35 The Pathfinder*, [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) crouched quadrupedal along a jagged stone ridge, wet segmented chitin actively shifting hue to mirror the rock while cyan compound sensory pits sweep the valley.

# ***PART III — UNIFIED 17-TRAIT CATALOG (4 UNIVERSAL \+ 13 SPECIALIZED) AND EUFT RECONNAISSANCE, PATHFINDING & OVERWATCH KIT***

## ***1\. UNIFIED SCOUT OCCUPATIONAL TRAITS (SELECT 2 FREE AT 0 CP \| \+1 CP / 1 AP PER EXTRA TRAIT)***

Every **Scout** selects **2 Free Occupational Traits at 0 CP** from the `17` unified options below (`1–4` Universal Common Traits and `5–17` Specialized Scout Traits, preserving `100%` of Source A and Source B prose without duplicate tables per `LAW-27`), and may purchase additional traits at **1 CP each** during creation or **1 AP each** in play. All selections obey the **Cross-Pillar Non-Stacking Same-Bonus Guardrail** and the **Maximum \+2 WS Background Trait Cap** (`LAW-04`):

### ***UNIVERSAL COMMON OCCUPATIONAL TRAITS (1–4)***

1. **Background (Secondary Occupation Access):**  
   * **Unabridged Career Description:** Prior training as a line soldier, xenology scholar, salvage drifter, or ship mechanic before specializing in forward reconnaissance.  
   * **Canonical Mechanical Benefit:** **Gain 1 Occupational Trait from a chosen Secondary Occupation** (and unlock that Secondary Occupation's trait roster and Curated Recommended Features at `-1 CP` for subsequent `1-CP / 1-AP` customization; does not grant a second `20-SR` pool or second `Base WS`). May be taken multiple times, selecting a different trait each time.  
2. **Trade Tools (Universal):**  
   * **Unabridged Career Description:** Survey drones, rangefinder optics, chromatophore chameleon cloaks, optical star-transit sights, dorsal jump-packs, or long-range recon imagers.  
   * **Canonical Mechanical Benefit:** **\+2 Equipment bonus** for occupational gear requisition and job-specific surveying, survival, navigation, or overwatch tool checks ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit)).  
3. **High Pay (Universal — LAW-04 Bound):**  
   * **Unabridged Career Description:** Retained on lucrative corporate survey bounties, combine route-charting royalties, or elite Imperial Vigil stipends.  
   * **Canonical Mechanical Benefit (LAW-04):** **\+2 Starting Wealth Score (WS) bonus** *(subject to the global* **Max \+2 WS Background Trait Cap** *across all Faction, Origin, and Occupation Traits combined; further starting Wealth increases use Benefit \[Wealth\] in* [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) *or EUFT CP-to-WS tiers in* [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)*)*.  
4. **Professionalism (Universal):**  
   * **Unabridged Career Description:** Respected standing among pathfinder corps, cartographic societies, and expeditionary commands.  
   * **Canonical Mechanical Benefit:** **\+2 Reputation bonus** within relevant exploration, surveying, cartographic, or military recon circles.

### ***SPECIALIZED SCOUT CAREER TRAITS (5–17)***

5. **Adaptability (Source A & Source B):**  
   * **Unabridged Career Description:** Scouts are adaptable and can quickly adjust to changing circumstances. They can handle unexpected challenges and find alternative solutions.  
   * **Canonical Mechanical Benefit:** **\+2 bonus to one specific Skill Check; may reassign the chosen Skill daily after a Full Rest.**  
6. **Camouflage (Source A, Source B & Q-172 Hub):**  
   * **Unabridged Career Description:** Scouts are adept at moving silently and remaining undetected. They know how to blend into their surroundings and use camouflage techniques to avoid detection.  
   * **Canonical Mechanical Benefit:** **May move at full normal movement speed while using Stealth without suffering movement-speed penalties** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)).  
7. **Combat Training (Source A & Source B):**  
   * **Unabridged Career Description:** Scouts are proficient in combat, making them skilled with various types of weapons.  
   * **Canonical Mechanical Benefit:** **\+2 bonus to one chosen Combat Skill** (*Defense*, *Melee*, *Ranged*, *Unarmed*, *Ballistic*, *Heavy Weapons*, *Energy*, or *Heavy Energy* in [1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit); *obeys LAW-04 Cross-Pillar Non-Stacking on the same Combat Skill*).  
8. **Curiosity (Source A, Source B & Q-172 Hub — LAW-19 & LAW-20 Bound):**  
   * **Unabridged Career Description:** Explorer-type Scouts have a natural curiosity and thirst for knowledge. They are driven to discover new places, species, and phenomena.  
   * **Canonical Mechanical Benefit (LAW-19 & LAW-20):** **Regain 1 spent Karma Point (KP, up to your Max KP ceiling, once per session) on the first encounter when discovering or confronting something genuinely new** — such as an unfamiliar creature, uncharted region, alien technology, or anomalous phenomenon ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *0 KP on Metaphysics per LAW-20*).  
9. **Independence (Source A, Source B & Q-172 Hub — LAW-19 & LAW-20 Bound):**  
   * **Unabridged Career Description:** Scouts are self-reliant and comfortable with solitude. They are capable of working alone and making decisions without relying on others.  
   * **Canonical Mechanical Benefit (LAW-19 & LAW-20):** **Permanently increases Maximum Karma Pool (Max KP) by \+1** above `Base 3 + max(0, Sum of 6 Attributes)` ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *0 KP may ever be spent on Metaphysics per LAW-20*).  
10. **Keen Observation (Source A, Source B & Q-172 Hub — LAW-17 Bound):**  
    * **Unabridged Career Description:** Scouts have a keen eye and sharp mind, allowing them to solve mysteries, observe new species, and recognize important details in their surroundings.  
    * **Canonical Mechanical Benefit (LAW-44):** **May Take 10 on Alertness (LAW-44 WIS Perception Track: WIS \+ Skill Rank \+ INT bonus/penalty) checks, even when on active watch or moving through hazardous terrain** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)).  
11. **Navigation (Source A, Source B & Q-172 Hub — LAW-43 Bound):**  
    * **Unabridged Career Description:** Scouts have excellent navigational skills, both in space and on planetary surfaces. They can plot courses, read maps, and use navigational tools effectively.  
    * **Canonical Mechanical Benefit (LAW-43):** **\+2 bonus to Knowledge (Navigation) checks** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit); *non-stacking with Pilot on Knowledge \[Navigation\] checks per LAW-04*).  
12. **Physical Fitness (Source A, Source B & Q-172 Hub — LAW-04 Bound):**  
    * **Unabridged Career Description:** Scouts possess a high level of physical fitness to endure the demands of exploration and survive in challenging environments.  
    * **Canonical Mechanical Benefit (LAW-04):** **\+1 bonus to Might (Strength) checks and Saving Throws and \+1 bonus to Reflex (Agility) Saving Throws and Checks** ([1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit); *obeys Cross-Pillar Non-Stacking with identical \+1 Might or \+1 Reflex background traits*).  
13. **Pilot (Source A, Source B & `Q-172` Hub — `LAW-04` & `LAW-43` Bound):**  
    * **Unabridged Career Description:** Most field scouts are pilots, as they need to navigate and operate spacecraft or other vehicles during their explorations.  
    * **Canonical Mechanical Benefit (`LAW-04`, `LAW-43`):** **\+2 bonus to Piloting checks** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) **and \+2 bonus to Knowledge (Navigation) checks** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit); *non-stacking with Navigation on the same Knowledge \[Navigation\] check*).  
14. **Resourcefulness (Source A & Source B):**  
    * **Unabridged Career Description:** Scouts are known for their resourcefulness and ability to adapt to different situations. They can think on their feet and come up with creative solutions to challenges they encounter.  
    * **Canonical Mechanical Benefit:** **Once per day (recharging on a Full Rest), roll one Skill Check of your choice at Advantage** (`+1d10`, keep highest `2` dice; [1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)).  
15. **Stalker (Source A & Source B):**  
    * **Unabridged Career Description:** The scout is able to stay out of sight with ease.  
    * **Canonical Mechanical Benefit:** **May Take 10 on Stealth checks, even when rushed or under active watch** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)).  
16. **Survival Skills (Source A, Source B & `Q-172` Hub — `LAW-43` Bound):**  
    * **Unabridged Career Description:** The ability to survive in hostile environments is a primary characteristic of a scout. They are not easily deterred by the lack of creature comforts and are skilled at eking out their next meal and finding shelter.  
    * **Canonical Mechanical Benefit (`LAW-43`):** **\+2 bonus to Knowledge (Survival) checks** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)).  
17. **Terrain Expert (Source A, Source B & `Q-172` Hub):**  
    * **Unabridged Career Description:** Scouts have knacks that allow them to improve their efficiency in specific terrains, which may be taken multiple times for different terrain types.  
    * **Canonical Mechanical Benefit:** **\+2 bonus to Stealth, Knowledge (Survival), and Defense (**[1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit)**) while operating in one chosen Terrain Type** (such as *Deep Void / Zero-G*, *Urban Spire*, *Dense Canopy / Jungle*, *Arid Badlands*, *Alpine / Tundra*, or *Subterranean Ruins*; *may be taken multiple times, selecting a new Terrain Type each time*).

### ***2\. DETERMINISTIC EUFT RECONNAISSANCE, PATHFINDING AND OVERWATCH KIT (CR 13–CR 33 — LAW-03, LAW-08, LAW-13, LAW-35)***

Grounded in [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), [2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit), [2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit), [2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit), and [2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit) (`Item CR <= WS` auto-buys for `0` liquid `Ꞓ`; Clean Down-Tier `-1 TL` drops `-5 CR` & `75%` `Ꞓ` with `0` Flaw vs. Jury-Rigged `-5 CR` rolling `2d10` Unreliable on Nat `2–3` per `LAW-35`):

| Reconnaissance / Survey Item & Category | Tech / Meta | Crafting `CR` | Exact EUFT Value | UDU, Armor Domain & Mechanical Utility (`LAW-03`, `LAW-13`, `LAW-35`) |
| :---- | :---- | :---- | :---- | :---- |
| **Multi-Spectrum Rangefinder & Star-Transit Sight** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 13`** | **`368 Ꞓ`** | `3 Nodes`; `Base 10 (160 Ꞓ) x 2.30 (+3 CR)`; stabilized thermal/low-light electro-binoculars and optical astrogation transit granting `+2` Masterwork Equipment bonus to long-range `Alertness (LAW-44)` and `Knowledge (Navigation)`. |
| **Tri-Rotor Topographic & Perimeter Recon Drone** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 18`** | **`1,472 Ꞓ`** | `2 Sockets` (drone \+ haptic wrist deck); `Base 15 (640 Ꞓ) x 2.30 (+3 CR)`; whisper-quiet airborne LIDAR mapper and perimeter sentry granting `+2` Equipment support to `Piloting` (drone), `Knowledge (Geography)`, and forward target spotting. |
| **Adaptive Chromatophore Chameleon Recon Suit** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | `TL 4` | **`CR 22`** | **`4,480 Ꞓ`** | `2 Sockets`; `Base 20 (2,560 Ꞓ) x 1.75 (+2 CR)`; **Wearable Domain DR 4** active light-bending reconnaissance armor (`+1` Diminishing Returns bonus DR when layered across distinct domains per `LAW-03`) with thermal-baffled weave granting `+2` Equipment bonus to `Stealth` (`TL 3` Clean Down-Tier `CR 17 = 1,120 Ꞓ` per `LAW-35`). |
| **Dorsal Micro-Thruster Jump-Pack & EVA Survey Rig** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 4` | **`CR 26`** | **`13,312 Ꞓ`** | `4 Sockets`; `Base 25 (10,240 Ꞓ) x 1.30 (+1 CR)`; sealed `8-hour` planetary/EVA harness with twin vector-thrusters enabling controlled orbital drop-braking and `60 ft` vertical bursts (`Piloting` / `Athletics`; `TL 3` Clean Down-Tier `CR 21 = 3,328 Ꞓ`). |
| **Subdermal Multi-Band Cybereye & Rangefinding Link** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | `TL 4` | **`CR 29`** | **`30,720 Ꞓ`** | `2 Nodes` (`2 CP` Cybernetic Augmentation \+ mandatory `30,720 Ꞓ` / `WS 29` hardware cost per **`LAW-13`**); `Base 25 (10,240 Ꞓ) x 3.00 (+4 CR)`; telescopic low-light/infrared ocular suite and windage solver granting `+2` Equipment bonus to visual `Alertness (LAW-44)` and long-range overwatch aim. |
| **Long-Range Recon Pinnace Sensor & Astrogation Blister** ([2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit)) | `TL 4` | **`CR 33`** | **`94,208 Ꞓ`** | `1 Module` (`20x20 ft` shipboard sensor dome or forward outpost watch-post, `2% = 1,884.2 Ꞓ` annual upkeep); `Base 30 (40,960 Ꞓ) x 2.30 (+3 CR)`; passive gravimetric array, panoramic star-transit blister, and probe launcher granting `+3` Equipment support to `Knowledge (Navigation)` and deep-space `Alertness (LAW-44)`. |

# ***PART IV — COMPOSABLE LAYER-1 \+ LAYER-2 TRI-MODAL HI-FI CHARACTER VISUAL MATRIX (11 POLITIES)***

## ***1\. MODULAR 3-LAYER TRI-MODAL HI-FI ASSEMBLY LINK (LAW-36–LAW-42 / 00.03)***

Per **`LAW-42`** (**`RIP-079`**), all static rendering tokens, technical shot framing templates (**`FORM 1`** through **`FORM 6`**), and `NEGATIVE PROMPT` guardrails reside **exclusively** in standalone root authority [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) and are never duplicated here. Combine **(Layer 1\) `[CONTENT PROMPT]`** (`CONTEXT` persona, species anatomy from [1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit), recon armor, and pathfinding/overwatch kit below) \+ **(Layer 2\) `[GUIDANCE PROMPT]`** (`STYLE`, `PALETTE`, and `ATMOSPHERE / TOKENS` below, plus optional habitat scenery from [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)) \+ **(Layer 3\) `[RENDERING PROMPT]`** (`1. MASTER`, `2. CLOSE-UP`, or `3. CHARACTER CONCEPT SHEET` in [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)).  
**Career Persona Spectrum:** Deep-Void Pathfinder, Planetary Surveyor, Recon Sniper, Canopy Runner. **Core Visual Focus:** Long-Range Observation, Untamed Horizons, Silent Overwatch.

## ***2\. UNABRIDGED 11-POLITY SCOUT CHARACTER PROFILES (01–11)***

**IMPYRIUM DOMINION (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **— Imperial Vigil Overwatch Marksman, `LAW-37` & `LAW-40`):**  
**CONTEXT (`[CONTENT PROMPT]`):** An Imperial Vigil Overwatch Marksman clad in sculpted white-enamel recon armor, crouched motionless atop a high marble parapet statue fifty stories above a capital boulevard with an elongated gilded energy long-rifle zeroed on distant threats to civic order.  
**STYLE (`[GUIDANCE PROMPT]`):** High-Parapet Imperial Overwatch, Enamel-Clad Sentinel Marksman.  
**PALETTE:** Polished White Enamel, Optics Flare Cyan-Blue, Below-Street Stone Grey, Gold Trim.  
**ATMOSPHERE / TOKENS:** Precision energy long-rifle, carved stone parapet, high-altitude wind, silent civic guardian.  
**SYNDICATE (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) **— Corporate Resource-Claim Field Surveyor, `LAW-36` & `LAW-37`):**  
**CONTEXT (`[CONTENT PROMPT]`):** A Corporate Resource-Claim Field Surveyor standing beside a laser-aligned boundary beacon on an uncharted mineral ridge, piloting a swarm of high-altitude mapping drones through wraparound black telemetry goggles.  
**STYLE (`[GUIDANCE PROMPT]`):** Corporate Claim-Staking Telemetry, Remote Drone Reconnaissance.  
**PALETTE:** High-Vis Survey Orange, Telemetry Visor void black, Brushed Alloy Grey.  
**ATMOSPHERE / TOKENS:** Tri-rotor survey drone, haptic flight-deck, laser-beacon stake, topographic holo-grid.  
**DRACON DYNASTY (**[1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) **— Clan Border-Outrider, `LAW-36`):**  
**CONTEXT (`[CONTENT PROMPT]`):** A Clan Border-Outrider leaning low over the neck of an armored swift-strider mount or rugged recon grav-cycle at full gallop across wind-scoured steppes, composite recurve war-bow slung across weathered leather brigandine.  
**STYLE (`[GUIDANCE PROMPT]`):** Highland Outrider Reconnaissance, Swift-Mount Border Warden.  
**PALETTE:** Weather-Stained Saddle Leather, Slate-Iron Brigandine, Steppe Grass Gold.  
**ATMOSPHERE / TOKENS:** Swift mount or grav-cycle, composite war-bow, fluttering range-pennant, wind-whipped speed.  
**OUTWORLDS (**[1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) **— Deep-Rim Jump-Lane Astrogator):**  
**CONTEXT (`[CONTENT PROMPT]`):** A Deep-Rim Jump-Lane Astrogator standing before a panoramic starship observation blister with scarred EVA helmet tucked under one arm, cross-checking an optical star-transit sight against a floating blue nebula chart.  
**STYLE (`[GUIDANCE PROMPT]`):** Uncharted-Rim Astrogator, Deep-Space Route-Finder.  
**PALETTE:** Deep Void Star-Black, Holo-Chart Cyan-Blue, Scuffed EVA White.  
**ATMOSPHERE / TOKENS:** Holographic star-chart, optical star-transit instrument, viewport starlight, quiet frontier resolve.  
**COALITION (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) **— Urban Rooftop Recon-Runner, `LAW-35` & `LAW-36`):**  
**CONTEXT (`[CONTENT PROMPT]`):** An Urban Rooftop Recon-Runner vaulting cleanly across a rain-slicked `TL 3` high-rise ventilation gap at dusk, wearing high-traction grip-boots and hoisting a stabilized long-lens recon imager.  
**STYLE (`[GUIDANCE PROMPT]`):** High-Spire Parkour Reconnaissance, Urban Skyline Spotter.  
**PALETTE:** Ferrocrete Rooftop Grey, Dusk Horizon Blue, High-Traction Crimson Accents.  
**ATMOSPHERE / TOKENS:** Long-range digital imager, grip-sole runner boots, sheer rooftop drop, sprawling city-grid below.  
**AULURAN CLANS (**[1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit) **— High-Canopy Pathfinder):**  
**CONTEXT (`[CONTENT PROMPT]`):** An Auluran High-Canopy Pathfinder suspended effortlessly upside-down by prehensile climbing wraps from a giant emergent branch two hundred feet above the forest floor, thorn-rifle or blowgun steady at the shoulder.  
**STYLE (`[GUIDANCE PROMPT]`):** Emergent-Canopy Pathfinder, Vertical Jungle Overwatch.  
**PALETTE:** Sunlit Canopy Green, Lichen-Bark Brown, Mottled Dermal Camouflage.  
**ATMOSPHERE / TOKENS:** Silent thorn-projector, towering canopy bough, dizzying vertical drop, natural camouflage.  
**ALTERIAN ENCLAVE (**[1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) **— Alterian Horizon-Warden, `LAW-36`):**  
**CONTEXT (`[CONTENT PROMPT]`):** An Alterian Horizon-Warden standing watch atop a slender white-crystal watch-spire, silver-inlaid Aether-longbow held ready while luminous far-seeing eyes scan leagues of shimmering frontier mist.  
**STYLE (`[GUIDANCE PROMPT]`):** Watch-Spire Aeld Warden, Long-Range Aether Archery.  
**PALETTE:** Alabaster Crystal Stone, Pale Heartwood and Silver Bow, High-Altitude Azure.  
**ATMOSPHERE / TOKENS:** Aether-strung longbow, fletched light-arrows, soaring watch-spire, unblinking vigilance.  
**IMPYRIUM ASCENDANCY (**[1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) **— First-Landing Pathfinder, `LAW-40`):**  
**CONTEXT (`[CONTENT PROMPT]`):** An Ascendancy First-Landing Pathfinder planting a luminous survey-beacon banner atop a red-basalt alien promontory as twin dorsal micro-thrusters vent fading white vapor trails against a twin-sun sky.  
**STYLE (`[GUIDANCE PROMPT]`):** First-Contact Planetary Survey, Optimistic Deep-Space Exploration.  
**PALETTE:** Survey-Banner Blue and Gold, Rust-Red Xeno-Basalt, Pristine EVA White.  
**ATMOSPHERE / TOKENS:** Luminous survey beacon, dorsal jump-pack, panoramic clear visor, untouched alien horizon.  
**ENTARI COMBINE (**[1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) **— Trade-Corridor Fast-Courier, `LAW-36` & `LAW-39`):**  
**CONTEXT (`[CONTENT PROMPT]`):** A Combine Trade-Corridor Fast-Courier strapped into the wrap-around cockpit of a sleek long-range scout pinnace in a tailored flight-jacket, plotting a high-profit shortcut vector through shimmering fold-space currents.  
**STYLE (`[GUIDANCE PROMPT]`):** Express Trade-Lane Scout-Pilot, Fast-Packet Astrogation.  
**PALETTE:** Warm Instrument-Panel Amber and Cyan, Deep void black, Supple Flight-Leather Tan.  
**ATMOSPHERE / TOKENS:** Holographic astrogation yoke, fold-space streak lines, magnetic stimulant flask, daring grin.  
**MEKAN COLLECTIVE (**[1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) **— Multi-Limbed Consensus Seeker-Unit, `LAW-39`):**  
**CONTEXT (`[CONTENT PROMPT]`):** A Multi-Limbed Consensus Seeker-Unit — a zero-organic, eight-legged arachnid-geometry recon chassis scaling a sheer vertical bulkhead on electro-adhesive pads while a rotating crimson LIDAR dome maps every millimeter.  
**STYLE (`[GUIDANCE PROMPT]`):** Zero-Organic Multi-Axis Recon Crawler, Silent Telemetry Infiltrator.  
**PALETTE:** Matte Carbon-Spider void black, Scanning LIDAR Crimson, Brushed Titanium Joints.  
**ATMOSPHERE / TOKENS:** Electro-adhesive articulated legs, 360-degree sensor turret, sheer vertical climb, silent reconnaissance.  
**KITIN COLLECTIVE — THE STAR HIVE (**[1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit) **— Maantene Recon Vanguard):**  
**CONTEXT (`[CONTENT PROMPT]`):** A *Maantene* Recon Vanguard crouched low on a jagged ridgeline, wet segmented chitin actively shifting hue to mirror the surrounding stone while compound sensory pits sweep the horizon across all electromagnetic spectra.  
**STYLE (`[GUIDANCE PROMPT]`):** Quadrupedal Mantid Pathfinder, Active Chitin Spectral Overwatch.  
**PALETTE:** Adaptive Stone-Camo Chitin, Cyan Compound Sensory Pits, Emerald Hemolymph, Ridge Dust Grey.  
**ATMOSPHERE / TOKENS:** Quadrupedal low-profile stance, active chromatophore chitin, multi-spectrum pits, long-spine bio-rifle.
