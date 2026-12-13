---
id: origin-colony
v6_id: origin_colony
queue_id: Q-163
name: Colony
category: origins
habitat: Frontier Outpost
ws_modifier: 0
wealth_modifier: +0 WS
economic_context: >-
  Developing frontier baseline under 1.01.StartingWealthAndMeta and
  2.00.WealthAndLiquidity: self-reliant cooperative barter, charter supply
  drops, and pioneer infrastructure reinvestment where reliable tools and prefab
  shelter outweigh liquid luxury, stacking with +1 WS per 5-Rank Vocation stage
  per LAW-15
overview: >-
  Colony worlds are inhabited by newly arrived settlers or second-generation
  pioneers still working to establish permanent civilization on untamed
  frontiers. Prefabricated modular domes, repurposed cargo containers, welded
  starship hulls, and other easily movable structures predominate across the
  settlement perimeter. Because colonists carry their ancestral skills while
  adapting to a raw planetary biome, it is uniquely simple and natural to
  combine Colony with an optional Secondary Origin—representing either where the
  settlers came from or the planetary environment where they are building.
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
society_skills: &ref_0
  - Athletics
  - Piloting
  - Alertness
  - Knowledge (Survival)
  - Technology
  - Vocation (Any)
recommended_skills: *ref_0
archetypes:
  - The Pioneer
  - The Homesteader
  - The Technician
  - The Field Medic
  - The Legionnaire
traits:
  - Adaptability
  - Adventurous Spirit
  - Community Building
  - Community Spirit
  - Diplomacy
  - Frontier Grit
  - Jack-of-All-Trades
  - Jury-Rigging
  - Leadership
  - Problem Solving
  - Resource Management
  - Scientific Knowledge
  - Self-Sufficiency
  - Survival Skills
traits_detail:
  - id: trait-adaptability
    name: Adaptability
    tier: Basic
    classification: Origin Trait
    description: >-
      The ability to adapt to new environments and unfamiliar situations is
      vital for a colony character, as they frequently encounter uncharted
      planets and face unexpected frontier obstacles.
    desc: >-
      The ability to adapt to new environments and unfamiliar situations is
      vital for a colony character, as they frequently encounter uncharted
      planets and face unexpected frontier obstacles.
    mechanic: >-
      +2 bonus to one chosen Skill Check** (may reassign the chosen skill daily
      after a Full Rest).
    mechanics: >-
      +2 bonus to one chosen Skill Check** (may reassign the chosen skill daily
      after a Full Rest).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-adventurous-spirit
    name: Adventurous Spirit
    tier: Basic
    classification: Origin Trait
    description: >-
      An adventurous spirit and an eager willingness to explore beyond the
      mapped perimeter beacons can be decisive for a colony character who must
      venture out into the unknown wilderness.
    desc: >-
      An adventurous spirit and an eager willingness to explore beyond the
      mapped perimeter beacons can be decisive for a colony character who must
      venture out into the unknown wilderness.
    mechanic: 'Once per day, roll any one Skill Check of choice at Advantage.**'
    mechanics: 'Once per day, roll any one Skill Check of choice at Advantage.**'
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-community-building
    name: Community Building
    tier: Basic
    classification: Origin Trait
    description: >-
      Skills in community building and frontier social dynamics are essential
      for a successful settlement—mediating disputes among exhausted settlers
      and forging cohesive community charters.
    desc: >-
      Skills in community building and frontier social dynamics are essential
      for a successful settlement—mediating disputes among exhausted settlers
      and forging cohesive community charters.
    mechanic: 'Once per day, reroll a failed Social Skill Check.**'
    mechanics: 'Once per day, reroll a failed Social Skill Check.**'
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-community-spirit
    name: Community Spirit
    tier: Basic
    classification: Origin Trait
    description: >-
      Raised in prefab dome-raisings, bucket brigades, and collective perimeter
      watches where isolated neighbors survive only by pulling together.
    desc: >-
      Raised in prefab dome-raisings, bucket brigades, and collective perimeter
      watches where isolated neighbors survive only by pulling together.
    mechanic: >-
      Grants +1 additional bonus whenever using the Aid Another action to assist
      an ally.
    mechanics: >-
      Grants +1 additional bonus whenever using the Aid Another action to assist
      an ally.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-diplomacy
    name: Diplomacy
    tier: Basic
    classification: Origin Trait
    description: >-
      The ability to negotiate supply charters, water-sharing pacts, and
      peaceful diplomatic relations with neighboring colonies, orbital sponsors,
      or indigenous factions is crucial for the colony's survival and success.
    desc: >-
      The ability to negotiate supply charters, water-sharing pacts, and
      peaceful diplomatic relations with neighboring colonies, orbital sponsors,
      or indigenous factions is crucial for the colony's survival and success.
    mechanic: +2 bonus to Diplomacy checks.**
    mechanics: +2 bonus to Diplomacy checks.**
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-frontier-grit
    name: Frontier Grit
    tier: Basic
    classification: Origin Trait
    description: >-
      Toughened in body and spirit by lean frontier seasons, rationed medical
      supplies, and relentless pioneer labor.
    desc: >-
      Toughened in body and spirit by lean frontier seasons, rationed medical
      supplies, and relentless pioneer labor.
    mechanic: >-
      +1 bonus to Fortitude (STA) Saving Throws and +1 bonus to Willpower (WIS)
      Saving Throws.**
    mechanics: >-
      +1 bonus to Fortitude (STA) Saving Throws and +1 bonus to Willpower (WIS)
      Saving Throws.**
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-jack-of-all-trades
    name: Jack-of-All-Trades
    tier: Basic
    classification: Origin Trait
    description: >-
      In a small frontier settlement with no specialist guildhalls, every
      colonist learns to pitch in on unfamiliar jobs without hesitation.
    desc: >-
      In a small frontier settlement with no specialist guildhalls, every
      colonist learns to pitch in on unfamiliar jobs without hesitation.
    mechanic: >-
      May attempt Untrained (Rank 0) skill checks without suffering the standard
      -2 unskilled penalty* (applies to all skills permitting Untrained checks;
      bypassing the Trained-Only gate on restricted specialist skills requires
      at least Rank 1 or the 2-CP Jack-of-all-trades Recommended Feature in Part
      II.3)*.
    mechanics: >-
      May attempt Untrained (Rank 0) skill checks without suffering the standard
      -2 unskilled penalty* (applies to all skills permitting Untrained checks;
      bypassing the Trained-Only gate on restricted specialist skills requires
      at least Rank 1 or the 2-CP Jack-of-all-trades Recommended Feature in Part
      II.3)*.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-jury-rigging
    name: Jury-Rigging
    tier: Basic
    classification: Origin Trait
    description: >-
      When the next supply freighter is six months out, colonists keep broken
      generators, rovers, moisture vaporators, and airlocks running with scrap
      wire, sealant, and ingenuity (LAW-35).
    desc: >-
      When the next supply freighter is six months out, colonists keep broken
      generators, rovers, moisture vaporators, and airlocks running with scrap
      wire, sealant, and ingenuity (LAW-35).
    mechanic: >-
      +2 bonus to Vocation (Mechanic / Engineer) (1.07.Mental.Vocation) checks**
      for improvised, field, or emergency repairs.
    mechanics: >-
      +2 bonus to Vocation (Mechanic / Engineer) (1.07.Mental.Vocation) checks**
      for improvised, field, or emergency repairs.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-leadership
    name: Leadership
    tier: Basic
    classification: Origin Trait
    description: >-
      Strong, decisive frontier leadership skills honed by guiding work crews
      and making hard decisions for the colony's future.
    desc: >-
      Strong, decisive frontier leadership skills honed by guiding work crews
      and making hard decisions for the colony's future.
    mechanic: +2 bonus to Leadership checks.**
    mechanics: +2 bonus to Leadership checks.**
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-problem-solving
    name: Problem Solving
    tier: Basic
    classification: Origin Trait
    description: >-
      Skilled at solving problems and overcoming sudden challenges that arise in
      the colony, whether dealing with environmental hazards, infrastructure
      bottlenecks, or resolving conflicts among colonists.
    desc: >-
      Skilled at solving problems and overcoming sudden challenges that arise in
      the colony, whether dealing with environmental hazards, infrastructure
      bottlenecks, or resolving conflicts among colonists.
    mechanic: 'Once per day, reroll a failed Mental Skill Check.**'
    mechanics: 'Once per day, reroll a failed Mental Skill Check.**'
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-resource-management
    name: Resource Management
    tier: Basic
    classification: Origin Trait
    description: >-
      Adept at rationing and managing vital resources—such as food, potable
      water, energy cells, and raw construction materials—to ensure the colony's
      survival and steady growth.
    desc: >-
      Adept at rationing and managing vital resources—such as food, potable
      water, energy cells, and raw construction materials—to ensure the colony's
      survival and steady growth.
    mechanic: >-
      Roll EUFT Wealth Checks for basic survival necessities, rations, and
      standard consumables at Advantage.**
    mechanics: >-
      Roll EUFT Wealth Checks for basic survival necessities, rations, and
      standard consumables at Advantage.**
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-scientific-knowledge
    name: Scientific Knowledge
    tier: Basic
    classification: Origin Trait
    description: >-
      Grounded field knowledge in disciplines such as xenobiology, civil and
      terraforming engineering, geology, or agriculture valuable for developing
      sustainable colony systems and technologies.
    desc: >-
      Grounded field knowledge in disciplines such as xenobiology, civil and
      terraforming engineering, geology, or agriculture valuable for developing
      sustainable colony systems and technologies.
    mechanic: +2 bonus to Knowledge (Science) checks.**
    mechanics: +2 bonus to Knowledge (Science) checks.**
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-self-sufficiency
    name: Self-Sufficiency
    tier: Basic
    classification: Origin Trait
    description: >-
      Deep internal reserve forged by months of operating without institutional
      backup beyond the settlement fence.
    desc: >-
      Deep internal reserve forged by months of operating without institutional
      backup beyond the settlement fence.
    mechanic: >-
      Grants +1 to Maximum Karma Pool (stacking up to the global LAW-19 Karma
      Ceiling in 1.01.Karma) OR +2 bonus to Knowledge (Survival) checks (chosen
      at character creation; non-stacking with Survival Skills if the +2
      Survival option is chosen).
    mechanics: >-
      Grants +1 to Maximum Karma Pool (stacking up to the global LAW-19 Karma
      Ceiling in 1.01.Karma) OR +2 bonus to Knowledge (Survival) checks (chosen
      at character creation; non-stacking with Survival Skills if the +2
      Survival option is chosen).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-survival-skills
    name: Survival Skills
    tier: Basic
    classification: Origin Trait
    description: >-
      Field-tested wilderness survival skills to navigate and explore unknown
      territories, forage safely, and protect the colony from potential native
      threats.
    desc: >-
      Field-tested wilderness survival skills to navigate and explore unknown
      territories, forage safely, and protect the colony from potential native
      threats.
    mechanic: +2 bonus to Knowledge (Survival) checks.**
    mechanics: +2 bonus to Knowledge (Survival) checks.**
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
recommended_features:
  - Coordinated Assist
  - Endurance
  - Gearhead
  - Great Fortitude
  - Jack-of-all-trades
  - Karmic Blessing
  - Medic
  - Self Sufficient
  - Skill Focus
  - Weapon Improvisation
recommended_species:
  - Human (Base)
  - Lin Human
  - Premian Human
  - Dwerg Human
  - Cyberform Human
  - Wildling
  - Kheen Human
  - Frellin
  - Jorni
  - Mondi
  - Sentient Machine (Free Droid)
  - Doppelganger (Shifter)
  - Vajar (Wilder)
  - Ferren
  - Koban
  - Tozen
  - Dar (Auluran Hunter)
  - Graa (Auluran Heavy)
  - Koda (Auluran Worker)
  - Prokos (Auluran Biform)
  - Awakened Animal
  - Caprian
  - Gen-E (Base Engineered Human)
  - Chimera (Gen-E)
  - Aquarian Human
  - B’Dren Human
  - Changeling (Doppelganger Hybrid)
  - Danai (Davae Hybrid)
  - Nian Human
  - Kannid
  - Maantene (Recon Expression)
  - Manelli (Cerebral Expression)
  - Murex (Foundation Expression)
  - Rakne (Infiltration Expression)
  - Riezen (Divergent Swarm)
  - Syndess (Pilot Expression)
  - Kizin
  - Plasm
  - Praeti
  - Qeric
  - Eakren (Corrupted Aberration)
  - Mekan (Assimilation Unit)
  - Scrap (Junkframe Synthetic)
  - Truldan
  - Vassoth
  - Weti
recommended_factions:
  - The Outworlds
  - Coalition of Independent Worlds
  - Planetary Faction Template
  - Space Exploration Faction Template
  - Impyrium Dominion
  - Rebel Faction Template
  - The Ascendancy
  - Dracon Dynasty
  - Kitin Collective (The Star Hive)
  - Alien Faction Template
  - Criminal Faction Template
  - Hive Mind Faction Template
  - Industrial Faction Template
  - Mercenary Faction Template
  - Mutant Faction Template
  - Political Faction Template
  - Post-apocalyptic Faction Template
  - Religious Cult Faction Template
  - Space Pirate Faction Template
recommended_occupations:
  - Builder
  - Scout
  - Citizen
  - Soldier
  - Specialist
  - Drifter
keywords: >-
  frontier, prefab-habitat, settler, pioneer, homestead, prospector,
  geodesic-dome, rugged-survival, terraforming-array, modular-outpost,
  borderlands, expansionist, resource-staging, self-reliance, uncharted-horizon,
  dusty-trail, solar-array-grid
negative_keywords: >-
  decadent-leisure-resort, ancient-gilded-spire, high-class-ballroom,
  megacity-cyber-sprawl, ancestral-temple, pure-void-deep-spacer,
  imperial-palace-court, corporate-high-executive-boardroom
description: >-
  Colony worlds are inhabited by newly arrived settlers or second-generation
  pioneers still working to establish permanent civilization on untamed
  frontiers. Prefabricated modular domes, repurposed cargo containers, welded
  starship hulls, and other easily movable structures predominate across the
  settlement perimeter. Because colonists carry their ancestral skills while
  adapting to a raw planetary biome, it is uniquely simple and natural to
  combine Colony with an optional Secondary Origin—representing either where the
  settlers came from or the planetary environment where they are building.
costs:
  cp: 0
  bp: 0
modifiers: []
---

# ***1.05.03. ORIGIN***

## ***COLONY (+0 WS)***

* **Queue ID and Roster Classification:** Q-163 — \[BACKGROUND MODULE — CLEAN EDITION\] (Playable Planetary and Habitat Upbringing 03 of 11 in [operator/origins/](https://drive.google.com/drive/folders/1pdE0APVXM7OjVbBaekKhVGXtBm3GVWH1) within [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** Tangent SFRP v1.0/operator/origins/1.05.Colony  
* **Breadcrumb and Symmetrical Background Authority (LAW-01 through LAW-42):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit), standalone visual authority [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit), creation pipeline [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit), and parent chapter hub [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (Q-160). Under **LAW-04 and RIP-005**, **Origin** forms one-third of the symmetrical **0-CP 3-Pillar Sociological Background** alongside [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit): granting **20 Society Skill Ranks (20 SR at 0 CP)** toward the **60-SR** background total (stacking across creation pillars up to the **Base Skill Rank 11 Cap**, with 1-SR Specializations unlocking at **Base Skill Rank 6+** per LAW-05), **2 Free Origin Traits (0 CP)** toward the **6 Free Background Traits** total (+1 CP per extra trait, subject to the Non-Stacking Same-Bonus and Max \+1 WS Guardrail), **Curated Recommended Features** (-1 CP discount: **2 CP instead of 3 CP**, minimum **1 CP** floor), and **\+0 WS** EUFT Origin Wealth Score modifier (+1 WS per 5-Rank Vocation stage per LAW-15; personal **TL 3 / ML 3** Operator default at 0 CP per LAW-32).  
* **Archive Provenance:** Synthesized 100% unabridged from Source A ([1.05.Colony.md](https://drive.google.com/file/d/1R7UT1ldiflJiOEUaMS4rZQraJjxdUS7p/view)) and Source B ([1.05 ORIGIN \- COLONY](https://docs.google.com/document/d/1_0aXpILtYTjjgVGy-5Y0Bj-RhxeLh5Y3BS13oJXTp60/edit) and [1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit)), synchronized with [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit).  
* **Focus Statement:** The complete frontier planetary upbringing, Society Skill (20 SR at 0 CP), Curated Recommended Feature (-1 CP discount), Unified 14-Option Origin Trait (2 Free at 0 CP), Frontier Colony Gazetteer and Secondary-Origin Pairing Matrix, EUFT Prefab and Pioneer Settlement Kit (+0 WS baseline), and 11-Polity Layer-2 Tri-Modal HI-FI Environmental Scenery module for **Colony** settlements, prefabricated pioneer towns, and active terraforming outposts in **Tangent SF RP**.

# ***PART I — ALIGNMENT AND SUMMARY MATRIX***

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Frontier Profile, Gazetteer, Society Skills and Recommended Features** | Source A (Sec. I) \+ Source B ([1.05 ORIGIN \- COLONY](https://docs.google.com/document/d/1_0aXpILtYTjjgVGy-5Y0Bj-RhxeLh5Y3BS13oJXTp60/edit)) \+ [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **\+0 WS**; 20 SR Society Skills (Rank 11 Cap; LAW-44; Knowledge \[Any\] Codex scope); 10 Curated 1.08 Rec Features (-1 CP to 2 CP, min 1 CP); 9 Mapped [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) | Establishes prefab pioneer upbringing, Frontier Colony Gazetteer, Secondary-Origin departure/biome pairings, Vocation WS scaling (LAW-15), Recommended Features (RIP-005), all 9 pioneer concepts, and 4 Persona Seeds. |
| **Part III — Unified 14-Trait Catalog and EUFT Pioneer Settlement Kit** | Source A (7 Modernized Traits) \+ Source B (9 Codex Narrative Traits) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (LAW-19, LAW-35) | Select **2 Free Origin Traits (0 CP)** from **14** Unified Options; \+1 CP per Extra Trait; Non-Stacking, LAW-19 *Self-Sufficiency*, and *Jack-of-All-Trades* Guardrails; 6-Row CR 10–30 Pioneer Gear Table | Preserves 100% of all 14 Source A and Source B Colony traits sequentially (1–14) alongside deterministic EUFT prefab dome, rover, solar-skin, and assay benchmarks. |
| **Part IV — Layer-2 Tri-Modal HI-FI Environmental Scenery Matrix (11 Polities)** | Source B ([1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit)) \+ Source A (Kitin Stage 1–3 Hive Genesis) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (LAW-36–LAW-42) | 11 Major Polities (10 Core Factions \+ Kitin Collective) Modular Layer-2 \[GUIDANCE PROMPT\] Blocks | Pure Tangent CONTEXT, SETTING STYLE, PALETTE, and ATMOSPHERE / TOKENS across all 11 polities (imperial castra grids, optical MESH pods, sintered-regolith domes, zero-organic Mekan hex-nodes), linked to [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). |

# ***PART II — PLANETARY PROFILE, SOCIETY SKILLS, RECOMMENDED FEATURES AND PLAYABLE ARCHETYPES***

## ***1\. EXECUTIVE SUMMARY, SOCIOLOGICAL PROFILE AND SECONDARY-ORIGIN PAIRING MATRIX***

* **Origin Classification:** 03\. Colony (Newly Chartered Frontier Settlements, Prefab Pioneer Towns and Active Terraforming Outposts)  
* **EUFT Starting Wealth Score Modifier: \+0 WS** (Developing frontier baseline under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit): self-reliant cooperative barter, charter supply drops, and pioneer infrastructure reinvestment where reliable tools and prefab shelter outweigh liquid luxury, stacking with \+1 WS per 5-Rank Vocation stage per LAW-15)  
* **Planetary Upbringing Overview:** Colony worlds are inhabited by newly arrived settlers or second-generation pioneers still working to establish permanent civilization on untamed frontiers. Prefabricated modular domes, repurposed cargo containers, welded starship hulls, and other easily movable structures predominate across the settlement perimeter. Because colonists carry their ancestral skills while adapting to a raw planetary biome, it is uniquely simple and natural to combine **Colony** with an optional **Secondary Origin**—representing either **where the settlers came from** or **the planetary environment where they are building**.  
* **Exemplar Frontier Colonies Across the Galaxy (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)):  
  * **Chartered Rim Boomtowns** ([1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit)): Independent frontier footholds operating at the Coalition's uniform **TL 3 Space-Age standard** (LAW-35), pairing corrugated plasteel claim shacks and assay halls with rugged mechanical Down-Tier survival hardware where supply freighters run months apart.  
  * **HOPE Colony Ark-Fall Garrisons** ([1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit)): Rectilinear ferrocrete castra perimeters laid out from grounded *HOPE* Colony Ark sub-modules, guarded by perimeter searchlights and secular state compliance auditors (LAW-37).  
  * **Syndicate Modular Company-Pod Claims** ([1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit)): Standardized white-polymer pod grids stamped with optical MESH asset matrices, leased to indentured prospectors and terraforming contractors under secular corporate charters.  
  * **Grounded-Hull Free-Charter Camps and Eco-Sanctuary Outposts** ([1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit), [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit), and [1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit)): Welded freighter-rib shantytowns along the Outworld Rim, zero-strip-logging Entari caravan landing ports (LAW-39), and sprouting Auluran seed-pod groves.  
* **Secondary-Origin Pioneer Pairing Matrix (**[1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) Sec. I): Designating a Secondary Origin alongside **Colony** unlocks both Origins' Society Skills, Origin Traits, and Recommended Features (-1 CP discount) for spending existing creation slots without granting extra free SR/Traits or stacking a second Origin WS modifier:

| Pairing Vector | Exemplar Secondary Origins | Combined Biographical and Mechanical Synergy |
| :---- | :---- | :---- |
| **Ancestral Departure Origin** *(Where the Settlers Came From)* | [1.05.Spacer](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit), [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit), [1.05.Industrial](https://docs.google.com/document/d/1U9VWcOGEz8zQKBKxOrK4E-DENCyt9tT0jLSW04yFnhQ/edit), or [1.05.Research](https://docs.google.com/document/d/17DKkRhxrIB0N30aBPycPM_azS8yqgq_3WYCCdvOD4dI/edit) | Represents first-wave ark crews, displaced metropolitan homesteaders, foundry riggers, or terraforming scientists landing on a raw world; unlocks Computers, Streetwise, or Astrogation alongside Colony's frontier survival and prefab repair traits. |
| **Target Biome Origin** *(Where the Colony Is Building)* | [1.05.Agricultural](https://docs.google.com/document/d/1xbE9muIfkgoXzgYOdEP6I4GFPuqZ2ylVnLN_zF7x-Uw/edit), [1.05.Aquatic](https://docs.google.com/document/d/1-FJPffQvOqIrrZdHGJX0Vb7XFG90MzzZJeDQ8aYdwuM/edit), [1.05.Hostile](https://docs.google.com/document/d/1tnlu4cQWKzlmrtmMT-xZLiv4EYZ9INCGctee5IYR5Mg/edit), [1.05.Enlightened](https://docs.google.com/document/d/1rnIDic4jWECUW5ffeUGOZX0VRwGMHEWf-4pxlUD6Csg/edit), or [1.05.Militaristic](https://docs.google.com/document/d/1MK71ZjjSrBz4BhGPbGgp7_-cKhila7wTzpm7HYNTrhs/edit) | Represents second-generation settlers taming fertile steppes, archipelago shelves, corrosive deathworld basins, ley-line frontiers, or fortified border marches; unlocks biome-specific traits (*Green Thumb*, *Sea Piloting*, *Apex Vigilance*, *Chain of Command*) and Recommended Features. |

## ***2\. CANONICAL SOCIETY SKILLS (20 SR ALLOCATION AT 0 CP — RANK 11 CREATION CAP)***

Characters raised in a **Colony** environment receive **20 Skill Ranks (SR)** at **0 CP** to distribute across the Society Skills below ([1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)). While players commonly spread 1 to 5 SR per skill within this step for multi-hat pioneer versatility, ranks from Origin, Faction, Occupation, Species, Archetype, and 70-CP Customization stack freely up to the **Base Skill Rank 11 Character Creation Cap** ([1.01.PipelineCapabilities](https://docs.google.com/document/d/1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw/edit), LAW-05). Purchasing any 1-SR **Skill Specialization** (Ranks 1–10) requires **Base Skill Rank 6+ (Trained)** in the parent skill (LAW-05), and every practiced **Vocation** grants **\+1 WS per 5-Rank Stage** (LAW-15):

| Eligible Society Skill | Governing Attribute / Base | Colony Upbringing Application |
| :---- | :---- | :---- |
| **Athletics** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) *(Source A)* | Strength (STR) or Agility (AGI) | Hauling prefab structural beams, clearing frontier timber and rock, scaling canyon walls, and enduring rugged pioneer labor. |
| **Piloting** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) *(Groundcraft, Walker, Aircraft, or Spacecraft specs at Base Rank 6+)* | Agility (AGI) | Operating survey rovers, atmospheric dropships, cargo loaders, excavation walkers, and supply shuttles across roadless terrain. |
| **Alertness** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)) | **LAW-44 WIS Perception Track (WIS \+ Skill Rank \+ INT bonus/penalty)** | Keeping perimeter watch against native predators, sudden frontier squalls, claim-jumpers, and dome pressure-seal alarms. |
| **Knowledge (Survival), Technology — or Knowledge (Any)** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit) and [1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | Wisdom (WIS) for *Survival*; **LAW-44 WIS Perception Track (WIS \+ Skill Rank \+ INT bonus/penalty)** for *Technology*; Intellect (INT) for general *Knowledge (Any)* | Primary focus on Knowledge (Survival) and Technology for frontier self-reliance, with full Codex eligibility across Knowledge (Any)—such as Science, Nature, Medicine (LAW-21), or Navigation—needed to sustain a young colony *(standard 1.07 gates apply, such as Awakened for Knowledge: Metaphysics)*. |
| **Vocation (Any)** *(*[1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit): Builder, Mechanic, Engineer, Medic, Prospector, Terraformer, Marshal) | INT or WIS *(+1 WS per 5-Rank Stage per LAW-15)* | Multi-hat pioneer trades including prefab construction, field mechanics, clinical triage, mineral assaying, atmospheric processing, and charter defense. |

## ***3\. CURATED ORIGIN RECOMMENDED FEATURES (-1 CP DISCOUNT: 2 CP INSTEAD OF 3 CP, MIN 1 CP FLOOR)***

Per **LAW-04** and **RIP-005**, selecting **Colony** (as Primary or Secondary Origin) grants **\-1 CP Recommended Feature discount eligibility** across the curated [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) roster below—reducing standard 3-CP Features to **2 CP** and stacking with overlapping Species, Faction, or Occupation discounts down to a hard **1 CP minimum floor** (all standard 1.08 prerequisites apply):

1. 

| Recommended Feature | Source Module | Discounted Cost | Frontier Settlement and Pioneer Synergy |
| :---- | :---- | :---- | :---- |
| **Coordinated Assist** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | **2 CP** *(min 1 CP)* | Enhances mutual teamwork during barn-raisings, emergency airlock repairs, and perimeter crossfire defense. |
| **Endurance** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | **2 CP** *(min 1 CP)* | Sustained stamina across grueling overland surveys, rationed lean seasons, and extended storm shifts. |
| **Gearhead** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | **2 CP** *(min 1 CP)* | Accelerates diagnostics, Jury-Rigged maintenance, and operation of rovers, micro-reactors, and 3D habitat printers. |
| **Great Fortitude** *(→ Incredible Fortitude)* | [1.08.AbilityFeatures](https://docs.google.com/document/d/1A_Bnm1ysgoS7iDRv2WN9QmZKe-SZORuzn57ENEYg-QY/edit) | **2 CP** *(min 1 CP)* | Hardens biological resilience against uncataloged xeno-spores, harsh frontier climates, and tainted water supplies. |
| **Jack-of-all-trades** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | **2 CP** *(min 1 CP)* | Unlocks attempting **Trained-Only** skills at Rank 0 without training *(complements the 0-CP Jack-of-All-Trades Origin Trait, which removes the \-2 Untrained penalty)*. |
| **Karmic Blessing** *(LAW-19)* | [1.08.KarmaFeatures](https://docs.google.com/document/d/12_sILRWMfyyu4z_Om2C8CNAYMdFJtnPKSO2ujZLpji0/edit) | **2 CP** *(min 1 CP)* | Increases Maximum Karma Pool by **\+2 KP** per purchase up to the LAW-19 ceiling, reflecting indomitable pioneer grit. |
| **Medic** *(LAW-21)* | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | **2 CP** *(min 1 CP)* | Strengthens Medicine Mortality stabilization (CR 15\) and Long-Term Care (2x Health recovery) in remote prefab clinics. |
| **Self Sufficient** *(Codex: Explorer)* | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **2 CP** *(min 1 CP)* | Boosts Knowledge (Survival) and Medicine when operating weeks beyond orbital supply lanes. |
| **Skill Focus** *(Survival or Vocation)* | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **2 CP** *(min 1 CP)* | Dedicated specialist bonus in Knowledge (Survival) or the colonist's primary settlement Vocation. |
| **Weapon Improvisation** *(Codex: Improvisation)* | [1.08.CombatFeatures.D\_W](https://docs.google.com/document/d/1Pb4oi5MvXf80RzyOFjOZFHsq9Xx1Jy9AYE2QtwhpvBk/edit) | **2 CP** *(min 1 CP)* | Wields mining picks, spanners, cargo hooks, and flare torches as effective melee or thrown weapons without improvisation penalties. |
| **Open Secondary-Origin / Pioneer Affinity Slot** | [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **\-1 CP** *(min 1 CP)* | Any 1 General or Skill Feature matching the Operator's Secondary Origin or frontier settlement specialty. |

## ***4\. TYPICAL PLAYABLE ARCHETYPES (ALL 9 CANONICAL CONCEPTS) AND LAYER-1 PERSONA SEEDS***

Uniting 100% of Source A ([1.05.Colony.md](https://drive.google.com/file/d/1R7UT1ldiflJiOEUaMS4rZQraJjxdUS7p/view)) and Source B ([1.05 ORIGIN \- COLONY](https://docs.google.com/document/d/1_0aXpILtYTjjgVGy-5Y0Bj-RhxeLh5Y3BS13oJXTp60/edit)) pioneer rosters without merging distinct engineering roles (LAW-27), mapped to Optional 80-CP Suggested Archetype Guidance Packages (LAW-58) (+ 70 CP Customization, or 150 CP Concept-Driven Free-Build) in [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit):

2. **Pioneer***(Source A and Codex)*: First-wave trailblazer surveying landing zones, raising initial prefab shelters, and mapping untamed continents — pairs with [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#31 *The Explorer* / \#45 *The Scout*).  
3. **Homesteader***(Source A and Codex)*: Self-sufficient frontier family settler staking land claims, cultivating perimeter plots, and defending outlying homesteads — pairs with [1.06.Citizen](https://docs.google.com/document/d/1gJ_gXlmyKmUCvF-vDRHaF4kPj85i393ZkuGpCcTTfcQ/edit) or [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#47 *The Survivalist*).  
4. **Frontier Marshal***(Source A)*: Appointed charter peacekeeper maintaining law, mediating claim disputes, and tracking outlaws miles beyond formal planetary courts — pairs with [1.06.Agent](https://docs.google.com/document/d/1532u6XlW2cQF5h_abQM0N3PppHxp1Ow8DaH3y2w24-k/edit) or [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#13 *The Marshal* / \#19 *The Sheriff*).  
5. **Prospector***(Source A and Codex)*: Independent geologist and mineral hunter assaying raw mountain veins, impact craters, and riverbeds for high-grade export strikes — pairs with [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) or [1.06.Drifter](https://docs.google.com/document/d/1xeYuUbIrOM9E5PN3QBycgyH1sBrhtG_3Ba_Lt8HIeJI/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#44 *The Scavenger*).  
6. **Terraformer***(Source A)*: Atmospheric and ecological specialist tending processor towers, microbial seed-pods, and soil-enrichment stations — pairs with [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) or [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#88 *The Naturalist* / \#93 *The Scientist*).  
7. **Outpost Engineer***(Source A)*: Field power-grid and life-support technician keeping photovoltaic skins, atmospheric scrubbers, water recyclers, and micro-reactors running on improvised parts — pairs with [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#80 *The Engineer* / \#86 *The Mechanic*).  
8. **Civil / Habitat Engineer***(Codex: Engineer)*: Structural planner and fabrication architect operating regolith 3D-printing gantries, flood-control levees, landing pads, and modular dome expansions — pairs with [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#81 *The Master Builder*).  
9. **Doctor***(Source A and Codex)*: Indispensable frontier physician treating xenobiological infections, industrial trauma, and decompression or exposure injuries inside a prefab clinic — pairs with [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) or [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#87 *The Medic*).  
10. **Soldier***(Source A and Codex)*: Settlement militia veteran or charter garrison guard defending the perimeter palisade against apex wildlife, raiders, and rival claim-jumpers — pairs with [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#20 *The Soldier* / \#24 *The Warden*).  
* **Composable Layer-1 \[CONTENT PROMPT\] Operator Persona Seeds (Paired at Runtime with Part IV and** [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)**):**  
  * **1\. Coalition Boomtown Frontier Marshal:** Weather-beaten [1.06.Agent](https://docs.google.com/document/d/1532u6XlW2cQF5h_abQM0N3PppHxp1Ow8DaH3y2w24-k/edit) in an oilskin-coated ballistic frontier duster with brass charter badge, particulate respirator slung at the collar, and rugged slug-revolver at the hip.  
  * **2\. Ascendancy Sintered-Regolith Habitat Engineer:** Focused [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) in solar-white utility coveralls dusted with red-ochre regolith, wearing polarized survey goggles and projecting a holographic dome-truss blueprint from a wrist gauntlet.  
  * **3\. Outworld Grounded-Hull Outpost Mechanic:** Resourceful [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) in patched canvas work-rigging hung with sealant canisters, arc-welder wand, and salvaged starship circuit relays.  
  * **4\. Entari Charter-Port Colony Physician:** Calm [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) in desert-sand linen field coat with teal medical brassard, carrying a modular stainless diagnostic trauma case and portable bio-filter canteen.

# ***PART III — UNIFIED NARRATIVE AND MECHANICAL ORIGIN TRAITS (ALL 14 CANONICAL OPTIONS) AND EUFT PIONEER KIT***

* **Selection and Non-Stacking Guardrail (**[1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) Sec. IV): Select **2 Origin Traits** at **0 CP** from the unified 14-trait catalog below (preserving 100% of all 7 modernized BASTION Colony traits from Source A and all 9 Codex Colony narrative traits from Source B in sequential alphabetical order, with shared *Adaptability* and *Resource Management* entries unified cleanly per LAW-27). Additional Origin Traits (or interchangeable Occupation Traits) may be purchased for **1 CP each** during character creation. **Background Traits never double-stack numerical bonuses to the same Skill, Saving Throw, Initiative score, or Wealth Score** (apply only the single highest Background Trait bonus to any given check).

## ***1\. ADAPTABILITY (SOURCE A AND SOURCE B)***

* **Narrative Upbringing:** The ability to adapt to new environments and unfamiliar situations is vital for a colony character, as they frequently encounter uncharted planets and face unexpected frontier obstacles.  
* **Canonical Mechanical Benefit: \+2 bonus to one chosen Skill Check** (may reassign the chosen skill daily after a Full Rest).

## ***2\. ADVENTUROUS SPIRIT (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** An adventurous spirit and an eager willingness to explore beyond the mapped perimeter beacons can be decisive for a colony character who must venture out into the unknown wilderness.  
* **Canonical Mechanical Benefit: Once per day, roll any one Skill Check of choice at Advantage.**

## ***3\. COMMUNITY BUILDING (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Skills in community building and frontier social dynamics are essential for a successful settlement—mediating disputes among exhausted settlers and forging cohesive community charters.  
* **Canonical Mechanical Benefit: Once per day, reroll a failed Social Skill Check.**

## ***4\. COMMUNITY SPIRIT (SOURCE A)***

* **Narrative Upbringing:** Raised in prefab dome-raisings, bucket brigades, and collective perimeter watches where isolated neighbors survive only by pulling together.  
* **Canonical Mechanical Benefit:** Grants **\+1 additional bonus** whenever using the **Aid Another** action to assist an ally.

## ***5\. DIPLOMACY (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** The ability to negotiate supply charters, water-sharing pacts, and peaceful diplomatic relations with neighboring colonies, orbital sponsors, or indigenous factions is crucial for the colony's survival and success.  
* **Canonical Mechanical Benefit: \+2 bonus to Diplomacy checks.**

## ***6\. FRONTIER GRIT (SOURCE A)***

* **Narrative Upbringing:** Toughened in body and spirit by lean frontier seasons, rationed medical supplies, and relentless pioneer labor.  
* **Canonical Mechanical Benefit: \+1 bonus to Fortitude (STA) Saving Throws and \+1 bonus to Willpower (WIS) Saving Throws.**

## ***7\. JACK-OF-ALL-TRADES (SOURCE A)***

* **Narrative Upbringing:** In a small frontier settlement with no specialist guildhalls, every colonist learns to pitch in on unfamiliar jobs without hesitation.  
* **Canonical Mechanical Benefit: May attempt Untrained (Rank 0\) skill checks without suffering the standard \-2 unskilled penalty** *(applies to all skills permitting Untrained checks; bypassing the Trained-Only gate on restricted specialist skills requires at least Rank 1 or the 2-CP* [Jack-of-all-trades](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) *Recommended Feature in Part II.3)*.

## ***8\. JURY-RIGGING (SOURCE A)***

* **Narrative Upbringing:** When the next supply freighter is six months out, colonists keep broken generators, rovers, moisture vaporators, and airlocks running with scrap wire, sealant, and ingenuity (LAW-35).  
* **Canonical Mechanical Benefit: \+2 bonus to Vocation (Mechanic / Engineer)** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) **checks** for improvised, field, or emergency repairs.

## ***9\. LEADERSHIP (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Strong, decisive frontier leadership skills honed by guiding work crews and making hard decisions for the colony's future.  
* **Canonical Mechanical Benefit: \+2 bonus to Leadership checks.**

## ***10\. PROBLEM SOLVING (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Skilled at solving problems and overcoming sudden challenges that arise in the colony, whether dealing with environmental hazards, infrastructure bottlenecks, or resolving conflicts among colonists.  
* **Canonical Mechanical Benefit: Once per day, reroll a failed Mental Skill Check.**

## ***11\. RESOURCE MANAGEMENT (SOURCE A AND SOURCE B)***

* **Narrative Upbringing:** Adept at rationing and managing vital resources—such as food, potable water, energy cells, and raw construction materials—to ensure the colony's survival and steady growth.  
* **Canonical Mechanical Benefit: Roll EUFT Wealth Checks for basic survival necessities, rations, and standard consumables at Advantage.**

## ***12\. SCIENTIFIC KNOWLEDGE (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Grounded field knowledge in disciplines such as xenobiology, civil and terraforming engineering, geology, or agriculture valuable for developing sustainable colony systems and technologies.  
* **Canonical Mechanical Benefit: \+2 bonus to Knowledge (Science) checks.**

## ***13\. SELF-SUFFICIENCY (SOURCE A)***

* **Narrative Upbringing:** Deep internal reserve forged by months of operating without institutional backup beyond the settlement fence.  
* **Canonical Mechanical Benefit:** Grants **\+1 to Maximum Karma Pool** *(stacking up to the global LAW-19 Karma Ceiling in* [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit)*)* **OR \+2 bonus to Knowledge (Survival) checks** (chosen at character creation; non-stacking with *Survival Skills* if the \+2 Survival option is chosen).

## ***14\. SURVIVAL SKILLS (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Field-tested wilderness survival skills to navigate and explore unknown territories, forage safely, and protect the colony from potential native threats.  
* **Canonical Mechanical Benefit: \+2 bonus to Knowledge (Survival) checks.**

## ***15\. PIONEER, SURVEY AND PREFAB SETTLEMENT EUFT EQUIPMENT REFERENCE ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) AND LAW-35)***

*(Per* [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)*, personal-use items with Purchase CR at or below Starting WS cost **0 liquid Credits (Ꞓ)**. Under **LAW-35**, TL 3 frontier colonists suffer **0 unfamiliarity penalty** when fielding rugged lower-TL survival hardware: **Clean Down-Tier (-1 TL)** drops **\-5 CR** \[25% Credit value\] with **0 Flaw** \[architectural TL 2 structures apply **\-2 CR**\], while **Jury-Rigged Franken-Tech** drops **\-5 CR** with the **Unreliable** flaw on a Natural 2–3 on 2d10.)*

| Frontier / Prefab Settlement Asset | TL | Purchase CR | Exact EUFT Value | UDU / Scale and Operational Profile |
| :---- | :---- | :---- | :---- | :---- |
| **Pioneer Multi-Tool and Atmospheric Sealant Kit** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 10** | **160 Ꞓ** | 1 Socket; polymer hull-patch foam, plasma-solder iron, and torque driver granting \+1 tool bonus to field Vocation (Mechanic / Builder) checks (TL 2 Clean Down-Tier Homestead Toolchest: **CR 5 / 40 Ꞓ**, 0 Flaw per LAW-35). |
| **Frontier Atmospheric and Mineral Assay Pack** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 13** | **368 Ꞓ** | 1 Socket; Base 10 (160 Ꞓ) x 2.30 (+3 CR); spectrographic soil, water-toxin, and ore-vein scanner granting \+1 equipment bonus to hazard Alertness (LAW-44) and Knowledge (Science / Survival) assays. |
| **Portable Solar-Skin and Water-Reclamation Unit** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 16** | **832 Ꞓ** | 2 Sockets; Base 15 (640 Ꞓ) x 1.30 (+1 CR); roll-out photovoltaic tarp and atmospheric condenser sustaining potable water and power-cell trickle charging for 4 pioneers indefinitely. |
| **All-Weather Frontier Marshal Duster and Breather** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | TL 3 | **CR 18** | **1,472 Ꞓ** | Wearable Domain (DR 8); Base 15 (640 Ꞓ) x 2.30 (+3 CR); abrasion-weave duster and sealed particulate mask granting \+2 Fortitude vs. dust storms and airborne spores (stacks \+1 DR per 5-point secondary layer per LAW-03). |
| **6x6 Pioneer Survey and Cargo Rover** ([2.00.Mecha.NauticalAndWalkers](https://docs.google.com/document/d/1kz9VmwOS-vnAjwM7Ah4Lj4D50BWpVz4Ypwa39S-v2Gc/edit)) | TL 3 | **CR 21** | **3,328 Ꞓ** | Huge Groundcraft (4 Mounts, 160 SP, DR 9); Base 20 (2,560 Ꞓ) x 1.30 (+1 CR); winch-equipped all-terrain flatbed hauler (Jury-Rigged LAW-35 Outworld salvage rover: **CR 16 / 832 Ꞓ**, Unreliable on Natural 2–3). |
| **Expandable Prefab Hab-Dome and Micro-Reactor Module** ([2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit)) | TL 3 | **CR 30** | **40,960 Ꞓ** | 1.0 Architectural Module (400 SP, DR 12); airlocked 8-bunk pressurized pioneer shelter with closed-loop scrubbers, ration galley, and triage bench (TL 2 corrugated plasteel bunkhouse \-2 CR: **CR 28 / 23,552 Ꞓ** per LAW-35). |

# ***PART IV — ORIGIN SCENERY: LAYER-2 TRI-MODAL HI-FI ENVIRONMENTAL GUIDANCE MATRIX (03. COLONY — 11 POLITIES)***

Per **LAW-42 (RIP-079)**, all static rendering engine tokens, camera/framing templates (FORM 1 through 6), and NEGATIVE PROMPT guardrails reside **exclusively** in [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). Combine **(Layer 1\)**\[CONTENT PROMPT\] (e.g., an Operator Persona Seed from Part II.4 or pioneer settlement scene) \+ **(Layer 2\)**\[GUIDANCE PROMPT\] (the matching Polity x Colony habitat block below, synchronized 100% with [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) Sec. VI.3 under LAW-36, LAW-37, LAW-39, and LAW-40) \+ **(Layer 3\)**\[RENDERING PROMPT\] from [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit):

* **Origin Scenery Core Essence:** *Newly chartered frontier footholds, modular prefabricated domes, pioneer expansion, and untamed horizons.*

## ***1\. IMPYRIUM DOMINION ([1.04.IMPYRIUM.DOMINION](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit))***

* **CONTEXT:** Regimented rows of identical ferrocrete garrison hab-blocks laid out on a strict rectilinear grid around a towering central statue of the Emperor erected before civilian housing is even completed, ringed by bastion walls, searchlights, and crimson banners.  
* **SETTING STYLE:** Regimented Imperial Castra Foothold, Authoritarian Frontier Grid.  
* **PALETTE:** Ferrocrete Grey, Imperial Crimson, Frontier Dust Ochre, Searchlight White.  
* **ATMOSPHERE / TOKENS:** Strict geometric uniformity, perimeter bastion walls, snapping state banners, imperial monument, martial curfew order.

## ***2\. INCORPORATED PLANETARY SYNDICATION ([1.04.SYNDICATE](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit))***

* **CONTEXT:** Identical white-polymer modular hab-pods stamped with scannable optical MESH asset matrices, corporate division logos, automated cred-dispensers on every corner, and sterile omni-cam streetlamp pylons.  
* **SETTING STYLE:** Chartered Corporate Company-Town, Prefabricated Modular Grid.  
* **PALETTE:** Polymer White, Corporate Cyan and Magenta Accents, Paved Composite Grey.  
* **ATMOSPHERE / TOKENS:** Division logos, spotless prefab avenues, identical pod-units, omnipresent MESH telemetry cameras.

## ***3\. THE DRACON DYNASTY ([1.04.DRACONDYNASTY](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit))***

* **CONTEXT:** Heavy timber-and-stone pioneer longhouses reinforced with salvaged starship hull bulkheads, clustered beneath a rising stone border-keep on commanding high ground where house heraldry marks newly claimed fiefdoms.  
* **SETTING STYLE:** Chartered Border Barony, Fortified Feudal-Stellar Settlement.  
* **PALETTE:** Rough Timber Brown, Quarried Stone Grey, Heraldic Crimson and Gold, Churned Mud.  
* **ATMOSPHERE / TOKENS:** Scaffolding around a stone keep, starship-plate palisades, house banners, muddy wagon-and-walker tracks.

## ***4\. OUTWORLD ALLIANCES ([1.04.OUTWORLDS](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit))***

* **CONTEXT:** Pressurized canvas domes, stacked cargo containers, and grounded freighter hulls welded into a sprawling pioneer camp where diverse xeno and human prospectors gather around open burn-barrels along unpaved tracks.  
* **SETTING STYLE:** Grounded-Hull Scrap Settlement, Free-Charter Shanty Foothold.  
* **PALETTE:** Oxidized Rust, Weatherproof Canvas Tan, Faded Container Red and Blue, Woodsmoke Grey.  
* **ATMOSPHERE / TOKENS:** Grounded ship ribs, overhead power cables, improvised welds, muddy thoroughfares, communal watchfires.

## ***5\. COALITION OF INDEPENDENT WORLDS ([1.04.COALITION](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit))***

* **CONTEXT:** Hastily bolted corrugated-plasteel claim shacks huddled around oversized assay saloons and noisy gaming halls whose buzzing neon signs reflect across rain-rutted streets patrolled by armed contract marshals.  
* **SETTING STYLE:** Extraction Boomtown, Outland Frontier Neon Camp.  
* **PALETTE:** Corrugated Plasteel Silver, Rutted Mud Brown, Buzzing Neon Magenta, Rust Ochre.  
* **ATMOSPHERE / TOKENS:** Assay saloons, gaming halls, rain-filled ruts, holstered sidearms, raw frontier hustle.

## ***6\. THE AULURAN CLANS ([1.04.AULURANCLANS](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit))***

* **CONTEXT:** Rapid-gestation bio-domes shaped like translucent emerald seed-pods taking root in virgin soil as living tendril-vines are sung into interlocking perimeter walls, making the settlement appear freshly sprouted from the biosphere.  
* **SETTING STYLE:** Sprouting Seed-Pod Enclave, Cultivated Living Foothold.  
* **PALETTE:** Seed-Pod Jade Green, Bark-Vine Umber, Bioluminescent Blossom Gold, Rich Soil.  
* **ATMOSPHERE / TOKENS:** Domed organic pods, braided living walls, unfurling canopy shoots, seamless biosphere integration.

## ***7\. ALTERIAN ENCLAVE ([1.04.AELDPROVIDENCE.ALTERIANENCLAVE](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit))***

* **CONTEXT:** A single slender ivory-and-gold crystal spire planted cleanly in untouched wilderness, projecting gentle harmonic ward-fields over pavilions of woven shimmer-silk that preserve every surrounding tree and stream.  
* **SETTING STYLE:** Harmonic Survey Spire, Celestial Wilderness Pavilion.  
* **PALETTE:** Ivory Ceramic, Burnished Gold, Shimmer-Silk Azure, Ward-Field Cyan.  
* **ATMOSPHERE / TOKENS:** Central resonance spire, shimmering protective wards, silk survey pavilions, zero-scar wilderness preservation.

## ***8\. IMPYRIUM ASCENDANCY ([1.04.IMPYRIUM.ASCENDANCY](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit))***

* **CONTEXT:** High-tech deployable geodesic hab-domes clad in flexible photovoltaic skins arranged around sunlit communal plazas while autonomous gantry-printers sinter local regolith into graceful, curved permanent arches across red-ochre plains.  
* **SETTING STYLE:** Sintered-Regolith Eco-Outpost, Progressive Frontier Hab-Ring.  
* **PALETTE:** Photovoltaic White, Red-Ochre Regolith, Clear Sky Cyan, Brushed Silver.  
* **ATMOSPHERE / TOKENS:** Geodesic solar domes, regolith 3D-printing gantries, exploration rovers, clean communal plazas.

## ***9\. ENTARI COMBINE ([1.04.ENTARICOMBINE](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit))***

* **CONTEXT:** A bustling open-air charter bazaar ringed by modular merchant pavilions where orbital shuttle landing pads take top priority, draped in bright trade pennants beside neatly cataloged stacks of off-world cargo (LAW-39).  
* **SETTING STYLE:** Chartered Frontier Trade-Port, Caravan Landing Hub.  
* **PALETTE:** Warm Desert Sand, Vibrant Market Saffron and Teal, Pavilion Canvas, Polished Brass.  
* **ATMOSPHERE / TOKENS:** Active shuttle pads, stacked UDU cargo crates, shaded merchant stalls, trade pennants, warm dust motes.

## ***10\. MEKAN COLLECTIVE ([1.04.MEKANCOLLECTIVE](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit))***

* **CONTEXT:** Self-replicating hexagonal foundation plates expanding across raw bedrock in mathematical progression as fabrication drones sinter metallic strata layer by layer with zero organic quarters or decorative comfort (LAW-39).  
* **SETTING STYLE:** Autonomous Expansion Node, Fractal Sintering Grid.  
* **PALETTE:** Industrial Caution Amber, Matte Alloy Grey, Sintering-Laser Crimson, void black.  
* **ATMOSPHERE / TOKENS:** Expanding hexagonal tiles, laser sintering gantries, synchronized builder drones, zero organic crew infrastructure.

## ***11\. KITIN COLLECTIVE — THE STAR HIVE ([1.04.KITINCOLLECTIVE](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit))***

* **CONTEXT:** A Stage 1–3 Hive Genesis site where an orbital spore-cyst has anchored into raw planetary crust. Murex excavation teams secrete glossy obsidian Hive-Resin foundations around a bubbling emerald Genomatrix pool.  
* **SETTING STYLE:** Biomorphic Terraforming Site, Hive Genesis Outpost.  
* **PALETTE:** Glossy Obsidian, Raw Crust Ochre, Proto-Flux Green, Cyan Synaptic Glow.  
* **ATMOSPHERE / TOKENS:** Spore-drop impact craters, resin secretion arches, gestation pods, root-tendril drills, telepathic synchronization.  
* **BASTION SOCRATIC CO-DESIGN PROMPT:**  
  * **1\.** Which **Secondary Origin** best reflects your Colony Operator's roots—did their family arrive aboard a *Spacer* ark, relocate from an overcrowded *Urban* arcology, or grow up taming an *Agricultural* or *Hostile* frontier—and which **2 Origin Traits** and **\-1 CP Recommended Features** anchor their survival kit?  
  * **2\.** *What charter crisis, unmapped mineral strike, or perimeter threat drove them beyond the prefab settlement fence into wider galactic operations?*
