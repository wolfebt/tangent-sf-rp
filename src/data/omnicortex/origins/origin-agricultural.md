---
id: origin-agricultural
v6_id: origin_agricultural
queue_id: Q-161
name: Agricultural
category: origins
habitat: Planetary Biome
ws_modifier: 0
wealth_modifier: +0 WS
economic_context: >-
  Agri-world economic baseline under 1.01.StartingWealthAndMeta &
  2.00.WealthAndLiquidity: immense staple food volume paired with stable,
  low-liquidity commodity pricing, practical rural barter, and practiced
  Vocation stage bonuses of +1 WS per 5-Rank stage per LAW-15
overview: >-
  Agri-Worlds are essential breadbaskets sustaining interstellar populations
  through mass food production. These worlds typically maintain low urban
  development and dispersed population density. Local communities range from
  isolated family farmhouses, barns, moisture vaporators, and towering grain
  silos to expansive corporate mega-structure hydroponic Arcologies. The
  Agricultural Origin also encompasses Preservation / Green Worlds—planets
  purposefully left industrially undeveloped by charter or ecological covenant,
  inhabited by self-sustaining small communities dedicated to low-impact
  cultivation and stewarding preserved wilds.
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
society_skills: &ref_0
  - Piloting
  - Alertness
  - Knowledge (Nature)
  - Knowledge (Survival)
  - Technology
  - Vocation (Any)
recommended_skills: *ref_0
archetypes:
  - The Homesteader
  - The Manhunter
  - The Warden
  - The Ace
  - The Technician
  - The Mentor
traits:
  - Animal Husbandry
  - Botanical Knowledge
  - Community Building
  - Green Thumb
  - Mechanical Skills
  - Resourcefulness
  - Survival Skills
  - Sustainable Practices
traits_detail:
  - id: trait-animal-husbandry
    name: Animal Husbandry
    tier: Basic
    classification: Origin Trait
    description: >-
      Expertise in raising and caring for livestock. Understands animal
      behavior, breeding, and nutrition, and can manage a farm or ranch stocked
      with a diverse range of terrestrial or xeno-animals.
    desc: >-
      Expertise in raising and caring for livestock. Understands animal
      behavior, breeding, and nutrition, and can manage a farm or ranch stocked
      with a diverse range of terrestrial or xeno-animals.
    mechanic: >-
      +2 bonus to Vocation (Handler) checks when working with livestock, mounts,
      and beasts.
    mechanics: >-
      +2 bonus to Vocation (Handler) checks when working with livestock, mounts,
      and beasts.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-botanical-knowledge
    name: Botanical Knowledge
    tier: Basic
    classification: Origin Trait
    description: >-
      Extensive knowledge of plants, crops, and agricultural techniques.
      Understands the biological science behind growing, cross-breeding, and
      cultivating diverse types of vegetation.
    desc: >-
      Extensive knowledge of plants, crops, and agricultural techniques.
      Understands the biological science behind growing, cross-breeding, and
      cultivating diverse types of vegetation.
    mechanic: +2 bonus to Knowledge (Nature — Botany) checks.
    mechanics: +2 bonus to Knowledge (Nature — Botany) checks.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-community-building
    name: Community Building
    tier: Basic
    classification: Origin Trait
    description: >-
      Values rural solidarity and possesses practiced skills in building and
      maintaining relationships with fellow farmers, equipment suppliers, and
      off-world customers—negotiating fair deals, organizing cooperative
      harvests, and fostering camaraderie among agriculturalists.
    desc: >-
      Values rural solidarity and possesses practiced skills in building and
      maintaining relationships with fellow farmers, equipment suppliers, and
      off-world customers—negotiating fair deals, organizing cooperative
      harvests, and fostering camaraderie among agriculturalists.
    mechanic: 'Once per day, reroll a failed Social skill check.'
    mechanics: 'Once per day, reroll a failed Social skill check.'
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-green-thumb
    name: Green Thumb
    tier: Basic
    classification: Origin Trait
    description: >-
      Natural intuitive talent for nurturing plants and making them thrive even
      in marginal soil or challenging environments, with a knack for diagnosing
      the exact needs of unfamiliar flora and providing necessary care.
    desc: >-
      Natural intuitive talent for nurturing plants and making them thrive even
      in marginal soil or challenging environments, with a knack for diagnosing
      the exact needs of unfamiliar flora and providing necessary care.
    mechanic: >-
      Roll checks involving nurturing, growing, helping, or identifying plants
      at Advantage.
    mechanics: >-
      Roll checks involving nurturing, growing, helping, or identifying plants
      at Advantage.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-mechanical-skills
    name: Mechanical Skills
    tier: Basic
    classification: Origin Trait
    description: >-
      Hands-on mechanical aptitude honed on farming equipment and rural
      infrastructure—capable of repairing and maintaining tractors, combines,
      pumps, conveyors, moisture vaporators, vehicles, and automated
      agricultural systems.
    desc: >-
      Hands-on mechanical aptitude honed on farming equipment and rural
      infrastructure—capable of repairing and maintaining tractors, combines,
      pumps, conveyors, moisture vaporators, vehicles, and automated
      agricultural systems.
    mechanic: >-
      +2 bonus to Vocation (Mechanic) and Technology (INT + WIS per
      LAW-17) checks involving agricultural, industrial, or heavy machinery.
    mechanics: >-
      +2 bonus to Vocation (Mechanic) and Technology (INT + WIS per
      LAW-17) checks involving agricultural, industrial, or heavy machinery.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-resourcefulness
    name: Resourcefulness
    tier: Basic
    classification: Origin Trait
    description: >-
      Accustomed to making the absolute most of limited parts and supplies,
      finding creative practical solutions in remote rural environments where
      outside replacements are scarce.
    desc: >-
      Accustomed to making the absolute most of limited parts and supplies,
      finding creative practical solutions in remote rural environments where
      outside replacements are scarce.
    mechanic: 'Once per day, roll any one Skill Check of choice at Advantage.'
    mechanics: 'Once per day, roll any one Skill Check of choice at Advantage.'
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-survival-skills
    name: Survival Skills
    tier: Basic
    classification: Origin Trait
    description: >-
      Practical wilderness survival skills honed from living and working in
      remote plains, forests, or harsh frontier seasons—navigating overland and
      foraging cleanly for self-sufficiency.
    desc: >-
      Practical wilderness survival skills honed from living and working in
      remote plains, forests, or harsh frontier seasons—navigating overland and
      foraging cleanly for self-sufficiency.
    mechanic: >-
      +2 bonus to Knowledge (Survival) checks, increasing to +3 in wild growth,
      forests, or heavy foliage.
    mechanics: >-
      +2 bonus to Knowledge (Survival) checks, increasing to +3 in wild growth,
      forests, or heavy foliage.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-sustainable-practices
    name: Sustainable Practices
    tier: Basic
    classification: Origin Trait
    description: >-
      Deeply knowledgeable about sustainable agricultural stewardship and
      minimizing ecological degradation, prioritizing organic soil regeneration,
      crop rotation, permaculture, and closed-loop water conservation.
    desc: >-
      Deeply knowledgeable about sustainable agricultural stewardship and
      minimizing ecological degradation, prioritizing organic soil regeneration,
      crop rotation, permaculture, and closed-loop water conservation.
    mechanic: >-
      +4 bonus to Agriculture-related checks in a prepared grow area (and +2 to
      +4 when preparing and maintaining a cultivation zone, uniting the Nov 2
      BASTION +4 prepared-area upgrade with the Codex zone-preparation clause
      per LAW-27).
    mechanics: >-
      +4 bonus to Agriculture-related checks in a prepared grow area (and +2 to
      +4 when preparing and maintaining a cultivation zone, uniting the Nov 2
      BASTION +4 prepared-area upgrade with the Codex zone-preparation clause
      per LAW-27).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
recommended_features:
  - Animal Affinity
  - Companion (Beast)
  - Endurance
  - Gearhead
  - Great Fortitude
  - Naturalist
  - Self Sufficient
  - Skill Focus
  - Stout
  - Tracker
recommended_species:
  - Lin Human
  - Rautha Human
  - Human (Base)
  - Tozen
  - Ferren
  - Koban
  - Kannid
  - Koda (Auluran Worker)
  - Awakened Animal
  - Thorn
  - Vajar (Wilder)
  - Wildling
  - Caprian
  - Kongi
  - Gra'or
  - Qeric
recommended_factions:
  - Auluran Clans
  - Environmental Faction Template
  - Planetary Faction Template
  - Impyrium Dominion
  - The Outworlds
  - Coalition of Independent Worlds
  - The Entari Combine
  - Kitin Collective (The Star Hive)
  - Vajar Tribes
  - Hive Mind Faction Template
recommended_occupations:
  - Builder
  - Citizen
  - Scout
  - Specialist
  - Drifter
  - Merchant
keywords: >-
  agrarian, pastoral, bio-dome, mega-harvester, hydroponics, homestead,
  fertile-plains, crop-canopies, silo-arcology, soil-ecology, rural-frontier,
  green-biosphere, food-security, agricultural-combine, cultivation, earthy,
  golden-fields, season-cycles, solar-irrigators
negative_keywords: >-
  cyberpunk-megacity, void-vacuum, zero-g-station, deep-abyss, volcanic-waste,
  neon-high-tech-sprawl, nanite-swarm, pure-synthetic-android,
  bleak-penal-colony, corporate-executive-boardroom, casino-strip,
  orbital-dockyard
description: >-
  Agri-Worlds are essential breadbaskets sustaining interstellar populations
  through mass food production. These worlds typically maintain low urban
  development and dispersed population density. Local communities range from
  isolated family farmhouses, barns, moisture vaporators, and towering grain
  silos to expansive corporate mega-structure hydroponic Arcologies. The
  Agricultural Origin also encompasses Preservation / Green Worlds—planets
  purposefully left industrially undeveloped by charter or ecological covenant,
  inhabited by self-sustaining small communities dedicated to low-impact
  cultivation and stewarding preserved wilds.
costs:
  cp: 0
  bp: 0
modifiers: []
---

# ***1.05.01. ORIGIN***

## ***AGRICULTURAL (+0 WS)***

* **Queue ID & Roster Classification:** Q-161 — \[BACKGROUND MODULE — CLEAN EDITION\] (Playable Planetary & Habitat Upbringing 01 of 11 in [operator/origins/](https://drive.google.com/drive/folders/1pdE0APVXM7OjVbBaekKhVGXtBm3GVWH1) within [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** Tangent SFRP v1.0/operator/origins/1.05.Agricultural  
* **Breadcrumb & Symmetrical Background Authority (LAW-01 through LAW-42):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit), standalone visual authority [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit), creation pipeline [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit), and parent chapter hub [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (Q-160). Under **LAW-04 & RIP-005**, **Origin** forms one-third of the symmetrical **0-CP 3-Pillar Sociological Background** alongside [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit): granting **20 Society Skill Ranks (20 SR at 0 CP)** toward the **60-SR** background total (stacking across creation pillars up to the **Base Skill Rank 11 Cap**, with 1-SR Specializations unlocking at **Base Skill Rank 6+** per LAW-05), **2 Free Origin Traits (0 CP)** toward the **6 Free Background Traits** total (+1 CP per extra trait, subject to the Non-Stacking Same-Bonus & Max \+1 WS Guardrail), **Curated Recommended Features** (-1 CP discount: **2 CP instead of 3 CP**, minimum **1 CP** floor), and **\+0 WS** EUFT Origin Wealth Score baseline (+1 WS per 5-Rank Vocation stage per LAW-15; personal **TL 3 / ML 3** Operator default at 0 CP per LAW-32).  
* **Archive Provenance:** Synthesized 100% unabridged from Source A ([1.05.Agricultural.md](https://drive.google.com/file/d/1IFQyXktDS1SBfiOjWWN_Qf_Nlzya4SL0/view)) and Source B ([1.05 ORIGIN \- AGRICULTURAL](https://docs.google.com/document/d/1fEhrvFDg9YBe8lSe7_c6xHwePX8sQAIjrrZxQEd9Cb8/edit) & [1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit)), synchronized with [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit).  
* **Focus Statement:** The complete planetary upbringing, Society Skill (20 SR at 0 CP), Curated Recommended Feature (-1 CP discount), Origin Trait (2 Free at 0 CP), Exemplar Agri-World Gazetteer (*Sentaris*, *Karkinos*, Hydroponic Arcologies, and Chartered Green Worlds), EUFT Agrarian Equipment (+0 WS baseline), and 11-Polity Layer-2 Tri-Modal HI-FI Environmental Scenery module for **Agricultural** habitats in **Tangent SF RP**.

# ***PART I — ALIGNMENT & SUMMARY MATRIX***

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational & Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Planetary Profile, Gazetteer, Society Skills & Recommended Features** | Source A (Sec. I) \+ Source B ([1.05 ORIGIN \- AGRICULTURAL](https://docs.google.com/document/d/1fEhrvFDg9YBe8lSe7_c6xHwePX8sQAIjrrZxQEd9Cb8/edit)) \+ [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **\+0 WS**; 20 SR Society Skills (Rank 11 Cap; LAW-44); 10 Curated 1.08 Rec Features (-1 CP to 2 CP, min 1 CP); 11 Mapped [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) | Establishes Agri-World and Green Preservation upbringing, exemplar worlds (*Sentaris*, *Karkinos*), Society Skill & Vocation WS scaling (LAW-15), Recommended Features (RIP-005), 11 playable concepts, and 4 Persona Seeds. |
| **Part III — Consolidated Narrative & Mechanical Origin Traits \+ EUFT Homestead Kit** | Source A (Sec. II) \+ Source B (Traits) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (LAW-35) | Select **2 Free Origin Traits (0 CP)**; \+1 CP per Extra Trait; Non-Stacking Same-Bonus Guardrail; 6-Row CR 10–28 Agrarian Gear Table | Unites 100% of Codex narrative trait descriptions with BASTION mechanical bonuses (+4 prepared-area & \+2 to \+4 zone-prep *Sustainable Practices*, \+3 foliage *Survival*) and deterministic EUFT farm/homestead kit benchmarks. |
| **Part IV — Layer-2 Tri-Modal HI-FI Environmental Scenery Matrix (11 Polities)** | Source B ([1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit)) \+ Source A (Kitin Expansion) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (LAW-36–LAW-42) | 11 Major Polities (10 Core Factions \+ Kitin Collective) Modular Layer-2 \[GUIDANCE PROMPT\] Blocks | Pure Tangent CONTEXT, SETTING STYLE, PALETTE, and ATMOSPHERE / TOKENS across all 11 polities (including secular Dominion/Syndicate & zero-organic Mekan), linked to [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). |

# ***PART II — PLANETARY PROFILE, SOCIETY SKILLS, RECOMMENDED FEATURES & PLAYABLE ARCHETYPES***

## ***1\. EXECUTIVE SUMMARY, SOCIOLOGICAL PROFILE & EXEMPLAR AGRI-WORLD GAZETTEER***

* **Origin Classification:** 01\. Agricultural (Agri-Worlds, Hydroponic Arcologies & Chartered Green Preservation Worlds)  
* **EUFT Starting Wealth Score Modifier:+0 WS** (Agri-world economic baseline under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) & [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit): immense staple food volume paired with stable, low-liquidity commodity pricing, practical rural barter, and practiced Vocation stage bonuses of \+1 WS per 5-Rank stage per LAW-15)  
* **Planetary Upbringing Overview:** Agri-Worlds are essential breadbaskets sustaining interstellar populations through mass food production. These worlds typically maintain low urban development and dispersed population density. Local communities range from isolated family farmhouses, barns, moisture vaporators, and towering grain silos to expansive corporate mega-structure hydroponic Arcologies. The **Agricultural** Origin also encompasses **Preservation / Green Worlds**—planets purposefully left industrially undeveloped by charter or ecological covenant, inhabited by self-sustaining small communities dedicated to low-impact cultivation and stewarding preserved wilds.  
* **Canonical Exemplar Agri-Worlds & Enclave Archetypes (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)):  
  * **Sentaris** ([1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit)): A misty highland terraced breadbasket held by fortified Dynastic stone keeps and bio-bred draft drakes, renowned for heirloom flood-grains, traditional TL 2 artisan craft guilds (operating at 0 unfamiliarity penalty and \-5 CR / 25% Credits (Ꞓ) cost via Clean Down-Tier per LAW-35), and optional cap-exempt Low Tech or Low Meta Choice-Bank upbringings (+10 CP per \-1 step below 3 per LAW-34).  
  * **Karkinos** ([1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) / [1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit)): A rugged coastal-and-prairie breadbasket famous for armored shell-herd ranching, brackish estuary aquaculture, and heavy tracked combine convoys operating along contested outer-lane export corridors.  
  * **Corporate Hydroponic Arcologies** ([1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) & [1.04.Corporate](https://docs.google.com/document/d/1FGzrxBOHeg5L-s7r-bL1dsjOkhk9-WDEp0cc_G4PWcc/edit)): Windowless vertical nutrient spires and orbital aeroponic rings where drone-tended violet grow-racks feed billion-citizen sector capitals under strict MESH quota telemetry.  
  * **Chartered Green Preservation Worlds** ([1.04.Environmental](https://docs.google.com/document/d/1yPrA9HWvkEg3RX8-P8ZCvFRuEKDZQiLgIpm4XS3kYIs/edit), [1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit), & [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit)): Protected sanctuary worlds governed by zero-strip-logging and ecological non-despoliation charters (LAW-39), patrolled by Eco-Wardens against poachers, illegal prospectors, and bio-smugglers.

## ***2\. CANONICAL SOCIETY SKILLS (20 SR ALLOCATION AT 0 CP — RANK 11 CREATION CAP)***

Characters raised in an **Agricultural** environment receive **20 Skill Ranks (SR)** at **0 CP** to distribute across the Society Skills below ([1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)). While players commonly spread 1 to 5 SR per skill within this step for rural breadth, ranks from Origin, Faction, Occupation, Species, Archetype, and 70-CP Customization stack freely up to the **Base Skill Rank 11 Character Creation Cap** ([1.01.PipelineCapabilities](https://docs.google.com/document/d/1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw/edit), LAW-05). Purchasing any 1-SR **Skill Specialization** (such as Knowledge \[Nature — Botany\] or Piloting \[Ground / Aircraft / Spacecraft\], Ranks 1–10) requires **Base Skill Rank 6+ (Trained)** in the parent skill (LAW-05), and every practiced **Vocation** grants **\+1 WS per 5-Rank Stage** (Novice 1–5 \= \+1 WS, Trained 6–10 \= \+2 WS, Expert 11–15 \= \+3 WS per LAW-15):

| Eligible Society Skill | Governing Attribute / Base | Agricultural Upbringing Application |
| :---- | :---- | :---- |
| **Piloting***(Ground, Aircraft, Seacraft, or Spacecraft specs at Rank 6+)* | Agility (AGI) | Operating heavy combine harvesters, crop-dusting aircraft, cargo skiffs, utility quad-rovers, and orbital grain barges. |
| **Alertness** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)) | **LAW-44 WIS Perception Track** *(WIS \+ Skill Rank \+ INT bonus/penalty)* | Spotting horizon storm fronts, early crop blight, perimeter fence breaches, and apex predators stalking herds in tall grass. |
| **Knowledge (Nature)***(Botany spec at Rank 6+; [1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit))* | Intellect (INT) | Soil chemistry, seasonal cycles, irrigation hydrology, xeno-flora cultivation, permaculture, and ecological balance. |
| **Knowledge (Survival)** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | Wisdom (WIS) | Navigating rural expanses, foraging edible flora, tracking wildlife, and enduring droughts, blizzards, or dust squalls. |
| **Technology** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)) | **LAW-44 WIS Perception Track** *(WIS \+ Skill Rank \+ INT bonus/penalty)* | Operating automated irrigation grids, aeroponic nutrient synthesizers, moisture vaporators, and agricultural drone swarms. |
| **Vocation (Any)** *([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit): Farmer, Handler, Mechanic, Brewer, Carpenter, Merchant)* | INT or WIS *(+1 WS per 5-Rank Stage per LAW-15)* | Practical agrarian trades including crop management, livestock husbandry, heavy machinery repair, fermentation, timber framing, and grange cooperative trade. |

## ***3\. CURATED ORIGIN RECOMMENDED FEATURES (-1 CP DISCOUNT: 2 CP INSTEAD OF 3 CP, MIN 1 CP FLOOR)***

Per **LAW-04** and **RIP-005**, selecting **Agricultural** (as Primary or Secondary Origin) grants **\-1 CP Recommended Feature discount eligibility** across the curated [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) roster below—reducing standard 3-CP Features to **2 CP** and stacking with overlapping Species, Faction, or Occupation discounts down to a hard **1 CP minimum floor** (all standard 1.08 prerequisites apply):

1. 

| Recommended Feature | Source Module | Discounted Cost | Agrarian & Green-World Operational Synergy |
| :---- | :---- | :---- | :---- |
| **Animal Affinity** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | **2 CP***(min 1 CP)* | Enhances Vocation (Handler) and calm rapport with domesticated herd beasts, draft megafauna, and wild fauna. |
| **Companion (Beast)** | [1.08.SpecialFeatures](https://docs.google.com/document/d/1pLY8QKc1mc3TaLAEi2Ox_6UfppOd6OfzgzkMrBKrK7c/edit) / [99.Companion.FormPackages](https://docs.google.com/document/d/11Biw6yB_oZ0-6m7VKy6A9gpgEos2APVr1PQaNovlIOk/edit) | **2 CP***(min 1 CP)* | Bonds a loyal **40-CP Cohort** (15-CP Form \+ 25-CP Function Package; \+10 CP Cohort per extra rank) such as a herd-hound, raptor, or frontier mount. |
| **Endurance** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | **2 CP***(min 1 CP)* | Sustained dawn-to-dusk field labor, overland marches, environmental exposure saves, and prolonged harvest shifts. |
| **Gearhead** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | **2 CP***(min 1 CP)* | Strengthens Technology (LAW-44) and Vocation (Mechanic) diagnostics on tractors, vaporators, and harvesters. |
| **Great Fortitude***(→ Incredible Fortitude)* | [1.08.AbilityFeatures](https://docs.google.com/document/d/1A_Bnm1ysgoS7iDRv2WN9QmZKe-SZORuzn57ENEYg-QY/edit) | **2 CP***(min 1 CP)* | Hardens Fortitude (STA) Saving Throws against agricultural toxins, xeno-pollen spores, blight pathogens, and harsh weather. |
| **Naturalist** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **2 CP***(min 1 CP)* | Boosts Knowledge (Nature) and Knowledge (Survival) synergy across unfamiliar biospheres, soil strata, and xeno-botany. |
| **Self Sufficient** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **Narrative Upbringing:** Accustomed to making the absolute most of limited parts and supplies, finding creative practical solutions in remote rural environments where outside replacements are scarce. | **2 CP***(min 1 CP)* |
| **Skill Focus***(Nature, Survival, or Vocation)* | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **2 CP***(min 1 CP)* | Dedicated rural mastery in Knowledge (Nature), Knowledge (Survival), or a core agrarian Vocation (Farmer, Handler, Mechanic). |
| **Stout***(Codex: Hardy)* | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **2 CP***(min 1 CP)* | Broad-shouldered physical durability forged hauling feed sacks, stone terrace blocks, and heavy irrigation pipe. |
| **Tracker***(Codex: Bonded Terrain)* | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | **2 CP***(min 1 CP)* | Precision overland tracking across prairies, timberlands, and Green-World preserves to locate strayed stock or poachers. |
| **Open Habitat Affinity Slot** | [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **\-1 CP***(min 1 CP)* | Any 1 Nature, Animal, or Agrarian Vocation Skill Feature approved for the Operator's specific homeworld biome. |

## ***4\. TYPICAL PLAYABLE ARCHETYPES (ALL 11 CANONICAL SOURCE A \+ SOURCE B CONCEPTS) & LAYER-1 PERSONA SEEDS***

Uniting 100% of Source A ([1.05.Agricultural.md](https://drive.google.com/file/d/1IFQyXktDS1SBfiOjWWN_Qf_Nlzya4SL0/view) — 5 concepts) and Source B ([1.05 ORIGIN \- AGRICULTURAL](https://docs.google.com/document/d/1fEhrvFDg9YBe8lSe7_c6xHwePX8sQAIjrrZxQEd9Cb8/edit) — 6 concepts) into all **11 distinct playable concepts**, mapped to Optional 80-CP Suggested Archetype Guidance Packages (LAW-58) (+ 70 CP Customization, or 150 CP Concept-Driven Free-Build) ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit)) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit):

2. **Farmer***(Codex)*: Tending vast open-sky grain tracts, terraced mountain paddies, or closed-loop hydroponic towers to feed whole sectors — pairs naturally with [1.06.Citizen](https://docs.google.com/document/d/1gJ_gXlmyKmUCvF-vDRHaF4kPj85i393ZkuGpCcTTfcQ/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#20 *The Provider* / \#24 *The Steward*).  
3. **Homesteader***(Source A)*: Carving a self-reliant family claim out of dusty frontier soil with patched rovers, wind turbines, and stubborn grit — pairs with [1.06.Citizen](https://docs.google.com/document/d/1gJ_gXlmyKmUCvF-vDRHaF4kPj85i393ZkuGpCcTTfcQ/edit) or [1.06.Drifter](https://docs.google.com/document/d/1xeYuUbIrOM9E5PN3QBycgyH1sBrhtG_3Ba_Lt8HIeJI/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#47 *The Survivalist*).  
4. **Rancher***(Source A)*: Herding domesticated or bio-engineered megafauna livestock across sweeping prairies and highland grazing ranges — pairs with [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) or [1.06.Citizen](https://docs.google.com/document/d/1gJ_gXlmyKmUCvF-vDRHaF4kPj85i393ZkuGpCcTTfcQ/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#27 *The Beastmaster* / \#42 *The Outrider*).  
5. **Hunter***(Codex)*: Tracking wild game and culling invasive apex predators that threaten rural settlements and livestock pens — pairs with [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#35 *The Hunter* / \#45 *The Scout*).  
6. **Preservationist***(Codex)*: Guardian of chartered Green Worlds upholding non-development covenants, seed banks, and ancestral land trusts — pairs with [1.06.Representative](https://docs.google.com/document/d/18Th6c3uUK3GgElYQzU868Dfb7dGZlJufGZ9dAI0XBf0/edit) or [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) and [1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit) (\#51 *The Advocate* / \#61 *The Healer*).  
7. **Eco-Warden***(Source A)*: Armed ranger patrolling protected biospheres and [1.04.Environmental](https://docs.google.com/document/d/1yPrA9HWvkEg3RX8-P8ZCvFRuEKDZQiLgIpm4XS3kYIs/edit) sanctuaries to interdict poachers, bio-pirates, and illegal strip-miners — pairs with [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) or [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#25 *The Warden*).  
8. **Botanist***(Source A)*: Cultivating high-value medicinal herbs, luminous void-grapes, and engineered blight-resistant crop strains in specialized glasshouses — pairs with [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#88 *The Naturalist* / \#93 *The Scientist*).  
9. **Harvester Pilot***(Source A)*: Helming Gargantuan tracked combines, aquatic kelp-reapers, and heavy agro-walkers across seasonal mud and squalls — pairs with [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#43 *The Pilot*).  
10. **Atmospheric & Orbital Produce Pilot***(Codex: Pilot)*: Running crop-dusting flyers, weather-seeding skiffs, and orbital grain-barge shuttles between surface silos and trade rings — pairs with [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) or [1.06.Merchant](https://docs.google.com/document/d/1ofGjFL3YLIAZXgMO2qBLrKixyY7iwf1M9y70Y5v_WG8/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#43 *The Pilot* / \#46 *The Smuggler*).  
11. **Rural Technician***(Codex: Technician)*: Keeping moisture vaporators, automated conveyors, water pumps, and harvesting drone swarms running far from urban repair yards — pairs with [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) or [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#80 *The Engineer* / \#86 *The Mechanic*).  
12. **Community Leader***(Codex)*: Organizing grange cooperatives, mediating water-rights disputes, and negotiating fair export tariffs with off-world combines — pairs with [1.06.Representative](https://docs.google.com/document/d/18Th6c3uUK3GgElYQzU868Dfb7dGZlJufGZ9dAI0XBf0/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#07 *The Commander* / \#19 *The Peacemaker*).  
* **Composable Layer-1 \[CONTENT PROMPT\] Operator Persona Seeds (Paired at Runtime with Part IV &** [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)**):**  
  * **1\. Sentaris Highland Drake-Herder:** Weathered human [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) in oiled scale-canvas duster and slate-grey wool cloak over light composite plate, carrying a coiled shock-prod and TL 2 guild carbine beside a harnessed terrace pack-drake.  
  * **2\. Syndicate Hydro-Spire Agronomist:** Crisp [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) in spotless white-and-emerald polymer lab coat with forearm optical nutrient scanner, holding a sealed cryo-vial of engineered violet aeroponic shoots.  
  * **3\. Outworld Dust-Basin Homesteader Mechanic:** Sun-bronzed [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) with grease-streaked canvas coveralls, brass dust-goggles, and arc-welder rig slung across one shoulder, accompanied by a patched hover-hound drone.  
  * **4\. Chartered Green-World Eco-Warden:** Quiet [1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit) or [1.04.Environmental](https://docs.google.com/document/d/1yPrA9HWvkEg3RX8-P8ZCvFRuEKDZQiLgIpm4XS3kYIs/edit) ranger in mottled leaf-weave camouflage cloak with long-range tranquilizer mag-rifle and botanical sample satchel.

# ***PART III — CONSOLIDATED NARRATIVE & MECHANICAL ORIGIN TRAITS & EUFT HOMESTEAD KIT***

* **Selection & Non-Stacking Guardrail (**[1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) Sec. IV): Select **2 Origin Traits** at **0 CP**. Additional Origin Traits (or interchangeable Occupation Traits) may be purchased for **1 CP each** during character creation. If **Agricultural** is selected as an optional **Secondary Origin**, these traits, the Society Skills above, and the Recommended Features in Part II.3 become unlocked for selection using existing slots without granting extra free points or WS. **Background Traits never double-stack numerical bonuses to the same Skill, Saving Throw, Initiative score, or Wealth Score** (apply only the single highest Background Trait bonus to any given check).

## ***1\. ANIMAL HUSBANDRY***

* **Narrative Upbringing:** Expertise in raising and caring for livestock. Understands animal behavior, breeding, and nutrition, and can manage a farm or ranch stocked with a diverse range of terrestrial or xeno-animals.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Vocation (Handler) checks** when working with livestock, mounts, and beasts.

## ***2\. BOTANICAL KNOWLEDGE***

* **Narrative Upbringing:** Extensive knowledge of plants, crops, and agricultural techniques. Understands the biological science behind growing, cross-breeding, and cultivating diverse types of vegetation.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Knowledge (Nature — Botany) checks**.

## ***3\. COMMUNITY BUILDING***

* **Narrative Upbringing:** Values rural solidarity and possesses practiced skills in building and maintaining relationships with fellow farmers, equipment suppliers, and off-world customers—negotiating fair deals, organizing cooperative harvests, and fostering camaraderie among agriculturalists.  
* **Canonical Mechanical Benefit:** **Once per day, reroll a failed Social skill check.**

## ***4\. GREEN THUMB***

* **Narrative Upbringing:** Natural intuitive talent for nurturing plants and making them thrive even in marginal soil or challenging environments, with a knack for diagnosing the exact needs of unfamiliar flora and providing necessary care.  
* **Canonical Mechanical Benefit:** **Roll checks involving nurturing, growing, helping, or identifying plants at Advantage.**

## ***5\. MECHANICAL SKILLS***

* **Narrative Upbringing:** Hands-on mechanical aptitude honed on farming equipment and rural infrastructure—capable of repairing and maintaining tractors, combines, pumps, conveyors, moisture vaporators, vehicles, and automated agricultural systems.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Vocation (Mechanic) and Technology** *(LAW-44 WIS Perception Track: WIS \+ Skill Rank \+ INT bonus/penalty)* **checks** involving agricultural, industrial, or heavy machinery.

## ***6\. RESOURCEFULNESS***

* **Narrative Upbringing:** Accustomed to making the absolute most of limited parts and supplies, finding creative practical solutions in remote rural environments where outside replacements are scarce.  
* **Canonical Mechanical Benefit:** **Once per day, roll any one Skill Check of choice at Advantage.**

## ***7\. SURVIVAL SKILLS***

* **Narrative Upbringing:** Practical wilderness survival skills honed from living and working in remote plains, forests, or harsh frontier seasons—navigating overland and foraging cleanly for self-sufficiency.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Knowledge (Survival) checks**, increasing to **\+3 in wild growth, forests, or heavy foliage**.

## ***8\. SUSTAINABLE PRACTICES***

* **Narrative Upbringing:** Deeply knowledgeable about sustainable agricultural stewardship and minimizing ecological degradation, prioritizing organic soil regeneration, crop rotation, permaculture, and closed-loop water conservation.  
* **Canonical Mechanical Benefit:** **\+4 bonus to Agriculture-related checks in a prepared grow area** *(and* **\+2 to \+4** *when preparing and maintaining a cultivation zone, uniting the Nov 2 BASTION \+4 prepared-area upgrade with the Codex zone-preparation clause per LAW-27)*.

## ***9\. AGRARIAN & FRONTIER HOMESTEAD EUFT EQUIPMENT REFERENCE ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) & LAW-35)***

*(Per [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit), personal-use items with Purchase CR at or below Starting WS cost **0 liquid Credits (Ꞓ)**. Under **LAW-35**, TL 3 Operators suffer **0 unfamiliarity penalty** when operating rugged lower-TL agrarian gear: purpose-built **Clean Down-Tier (-1 TL)** gear drops **\-5 CR** \[25% Credits (Ꞓ) value\] with **0 Flaw**, whereas improvised **Jury-Rigged Franken-Tech** drops **\-5 CR** but gains the **Unreliable** flaw on a Natural 2–3 on 2d10.)*

| Agrarian Equipment / Homestead Asset | TL | Purchase CR | Exact EUFT Value | UDU / Scale & Operational Profile |
| :---- | :---- | :---- | :---- | :---- |
| **Clean Down-Tier Homestead Field & Vet Kit** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 2 | **CR 10** | **160 Ꞓ** | 2 Sockets; Clean \-1 TL down-tier of CR 15 (640 Ꞓ) Agro-Mechanic & Handler Kit (25% cost, 0 Flaw, 0 penalty per LAW-35); standard tool kit for Vocation (Farmer / Handler / Mechanic). |
| **Botanical & Soil Assay Scanner** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 12** | **280 Ꞓ** | 1 Socket; Base 10 (160 Ꞓ) x 1.75 (+2 CR); multi-spectrum soil chemistry, moisture, and xeno-spore analyzer granting \+1 equipment bonus to Knowledge (Nature — Botany) diagnostics. |
| **Atmospheric Moisture Vaporator Spire** ([2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit)) | TL 3 | **CR 15** | **640 Ꞓ** | 2 Mounts (40 SP, DR 5); condenses potable water for arid homesteads and livestock tanks (TL 2 Clean Down-Tier mechanical wind-condenser: **CR 10 / 160 Ꞓ**). |
| **Herd-Watch & Crop-Tender Drone** ([99.Tech.Mecha.AutomataAndGear](https://docs.google.com/document/d/1sZdJYmbnbmg839308LTbrMdUV1BI6iPPfEOv_HvxzgU/edit)) | TL 3 | **CR 18** | **1,472 Ꞓ** | Small Automata (0.5 Mounts, 30 SP, PR 1); Base 15 (640 Ꞓ) x 2.30 (+3 CR); 10 Skill Ranks across Alertness (LAW-44) and Knowledge (Nature) for perimeter blight and predator patrol. |
| **All-Terrain Utility Quad-Rover & Plow Hitch** ([2.00.Mecha.NauticalAndWalkers](https://docs.google.com/document/d/1kz9VmwOS-vnAjwM7Ah4Lj4D50BWpVz4Ypwa39S-v2Gc/edit)) | TL 3 | **CR 20** | **2,560 Ꞓ** | Large Ground Vehicle (2 Mounts, 120 SP, DR 6); rugged 4-seat farm workhorse and cargo hauler (Jury-Rigged LAW-35 salvage rover: **CR 15 / 640 Ꞓ**, Unreliable on Natural 2–3). |
| **Heavy Tracked Combine Harvester / Crop-Skiff** ([2.00.Mecha.NauticalAndWalkers](https://docs.google.com/document/d/1kz9VmwOS-vnAjwM7Ah4Lj4D50BWpVz4Ypwa39S-v2Gc/edit)) | TL 3 | **CR 28** | **23,552 Ꞓ** | Gargantuan Agro-Rig (10 Mounts / 1.0 Module, 280 SP, DR 10); Base 25 (10,240 Cr) x 2.30 (+3 CR); bulk grain reaper, bio-silage processor, or weather-sealed produce lifter. |

# ***PART IV — ORIGIN SCENERY: LAYER-2 TRI-MODAL HI-FI ENVIRONMENTAL GUIDANCE MATRIX (01. AGRICULTURAL — 11 POLITIES)***

Per **LAW-42 (RIP-079)**, all static rendering engine tokens, camera/framing templates (FORM 1 through 6), and NEGATIVE PROMPT guardrails reside **exclusively** in [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). Combine **(Layer 1\)**\[CONTENT PROMPT\] (e.g., an Operator Persona Seed from Part II.4 or campaign scene) \+ **(Layer 2\)**\[GUIDANCE PROMPT\] (the matching Polity x Agricultural habitat block below, synchronized 100% with [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) Sec. VI.2 under LAW-36, LAW-37, LAW-39, & LAW-40) \+ **(Layer 3\)**\[RENDERING PROMPT\] from [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit):

* **Origin Scenery Core Essence:** *Food production, mega-scale farming, nature tamed, ecological cultivation, and growth.*

## ***1\. IMPYRIUM DOMINION ([1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit))***

* **CONTEXT:** Endless golden grain fields stretching to the horizon, interrupted by massive, brutalist white marble state granaries with monumental civic colonnades (LAW-37 secular civic grandeur). Hover-barges bearing crimson Imperial banners float silently over the crops.  
* **SETTING STYLE:** Feudal-Imperial Grandeur, Monumental Agrarian, Classical Imperial Sci-Fi.  
* **PALETTE:** Wheat Gold, Marble White, Imperial Red, Deep Blue Sky.  
* **ATMOSPHERE / TOKENS:** Elevated stone aqueducts, monolithic grain silos, colossal statues of past Emperors, shimmering heat haze, civic harvest quotas.

## ***2\. INCORPORATED PLANETARY SYNDICATION ([1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit))***

* **CONTEXT:** Towering, windowless white monoliths arranged in a precision grid. Inside, sterile purple-lit hydroponic racks are tended by automated drone swarms. Outside, surrounding corporate campuses feature manicured, geometric orchards.  
* **SETTING STYLE:** Corporate Agro-Efficiency, High-Tech Automated Facility, Clinical Precision.  
* **PALETTE:** Clinical White, Hydroponic Violet-Magenta, Synthetic Green, Brushed Chrome.  
* **ATMOSPHERE / TOKENS:** Hexagonal hydroponic towers, suspended glass walkways, misted aeroponics, calibrated artificial sunlight, sterile quiet.

## ***3\. THE DRACON DYNASTY ([1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit))***

* **CONTEXT:** Steep terraced flood-grain fields climbing misty mountain valleys (*Sentaris*), watched over by fortified stone keeps armed with anti-air defense turrets. Retainer farmers work the terraces alongside armored, bio-bred beasts of burden.  
* **SETTING STYLE:** Draconic Feudalism, Fortified Highland Agrarian.  
* **PALETTE:** Emerald Green, Slate Stone Grey, Mountain Mist White, Brazier Orange.  
* **ATMOSPHERE / TOKENS:** Fortified terrace walls, noble house banners, winged drakes circling high peaks, hearth smoke drifting through mist, steep verticality.

## ***4\. OUTWORLD ALLIANCES ([1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit))***

* **CONTEXT:** Scrappy homesteads of corrugated salvage plating holding back red dust storms. Rusted, repurposed cargo rovers drag multi-share plows while moisture vaporators and skeletal wind turbines creak in the dry wind.  
* **SETTING STYLE:** Dust-Basin Homestead, Outland Frontier Pragmatism.  
* **PALETTE:** Rust Red, Dust Brown, Galvanized Steel, Dry Grass Ochre.  
* **ATMOSPHERE / TOKENS:** Creaking wind turbines, welded patch-jobs, perimeter wire fences, vast empty horizons, windblown grit.

## ***5\. COALITION OF INDEPENDENT WORLDS ([1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit))***

* **CONTEXT:** Heavy mechanized sharecropping across a muddy, rain-swept basin. Exhaust-belching TL 3 combine crawlers churn dark soil beside prefabricated worker shantytowns watched from floodlit militia towers.  
* **SETTING STYLE:** Heavy Frontier Agro-Industrial, Rain-Slicked Utilitarian Grit.  
* **PALETTE:** Mud Brown, Exhaust Soot Black, Distant Sodium-Neon Amber, Rain Slate Grey.  
* **ATMOSPHERE / TOKENS:** Churned mud, driving rain, tracked harvesters, perimeter security fencing, sweeping floodlights.

## ***6\. THE AULURAN CLANS ([1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit))***

* **CONTEXT:** A multi-tiered symbiotic food-forest where living mega-flora form the habitation itself. Giant bioluminescent fruits hang from woven canopy webs, and all harvesting mechanisms consist of grafted, living plant-muscle.  
* **SETTING STYLE:** Biomorphic Canopy Ecology, Symbiotic Living Architecture.  
* **PALETTE:** Deep Forest Green, Bioluminescent Cyan and Amber, Rich Loam Brown.  
* **ATMOSPHERE / TOKENS:** Living tree-habitations, braided vine-bridges, glowing nectar blossoms, warm dappled canopy light.

## ***7\. ALTERIAN ENCLAVE ([1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit))***

* **CONTEXT:** Levitating crystalline trellises supporting luminous void-grapevines, sheltered beneath sweeping biomorphic curved-glass conservatories fitted with golden solar-sail collectors while runic construct-golems tend rare Aether-herbs.  
* **SETTING STYLE:** Crystal-Molded Arcane Vinery, Celestial Botanical Conservatory.  
* **PALETTE:** Soft Lavender, Burnished Gold, Crystal Cyan-Blue, Starlight White.  
* **ATMOSPHERE / TOKENS:** Floating garden terraces, resonance-infused flora, flowing curved glasswork, drifting motes of golden light.

## ***8\. IMPYRIUM ASCENDANCY ([1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit))***

* **CONTEXT:** Sleek, curvilinear white Psycholith communal agro-hubs nestled harmoniously into rolling green hills, integrating solar-glass domes, articulated service automata, and crystal-clear aqueduct cascades directly into terraced crops.  
* **SETTING STYLE:** Enlightened Psycho-Physical Eco-Community, Clean Stellar-Age Agrarianism.  
* **PALETTE:** Pristine Psycholith White, Sky Blue, Lush Crop Green, Photovoltaic void black.  
* **ATMOSPHERE / TOKENS:** Seamless continuous curves, silent vertical wind-spires, integrated botanical parks, bright high-clarity sunlight.

## ***9\. ENTARI COMBINE ([1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit))***

* **CONTEXT:** Multi-level terraced sky-gardens sculpted into sandstone-and-ceramic trade spires without disturbing native forests below (LAW-39). Closed-loop waterfalls feed vibrant polyculture beds where open-air spice and produce markets weave directly through the gardens.  
* **SETTING STYLE:** Sustainable Sanctuary Trade-Garden, Terraced Sky-Conservatory.  
* **PALETTE:** Warm Timber Gold, Turquoise Water, Glazed White Ceramic, Vibrant Blossom Hues.  
* **ATMOSPHERE / TOKENS:** Recycling cascade waterfalls, vertical polyculture terraces, bustling merchant stalls, colorful sun-canopies.

## ***10\. MEKAN COLLECTIVE ([1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit))***

* **CONTEXT:** Infinite hexagonal basins of inorganic mineral-electrolyte slurry and crystalline solar-energy collectors—containing zero organic flora or biological matter (LAW-39). Liquid-metal polymatter harvesters glide silently along magnetic rails to condense pure energy cells and synthetic trade reagents.  
* **SETTING STYLE:** Zero-Organic Fractal Resource Grid, Mathematical Mineral-Energy Harvesting.  
* **PALETTE:** Coolant Cyan, Neon Grid Blue, Matte Titanium Grey, Brushed Gunmetal.  
* **ATMOSPHERE / TOKENS:** Perfect hexagonal tessellation, absolute mechanical silence, magnetic rail harvesters, mineral-electrolyte pools, autonomous drones.

## ***11\. KITIN COLLECTIVE — THE STAR HIVE ([1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit))***

* **CONTEXT:** Vast subterranean and surface fungal-slurry basins and Proto-Flux nutrient ponds tended by synchronized Murex worker columns. Towering chitinous bio-silos pump emerald nutrient fluid through pulsing green vein-piping to feed the Primary Hive-Spire.  
* **SETTING STYLE:** Biomorphic Hive Agrarianism, Proto-Flux Cultivation, Predatory Organicism.  
* **PALETTE:** Glossy Obsidian Black, Proto-Flux Emerald Green, Hive-Amber, Pulsating Cyan.  
* **ATMOSPHERE / TOKENS:** Spore cultivation vats, chitin irrigation conduits, Murex harvester lines, glistening resin terraces, living bio-silos.  
* **BASTION SOCRATIC CO-DESIGN PROMPT:**  
  * **1\.** Did your Agricultural Operator grow up on an open-sky breadbasket like *Sentaris* or *Karkinos*, inside a sterile corporate hydroponic spire, or patrolling a chartered Green Preservation World—and which **2 Origin Traits** and **\-1 CP Recommended Features** best express that upbringing?  
  * **2\.** *What seasonal blight, combine tariff squeeze, or ecological charter breach finally pulled them away from their home soil and out into the star-lanes?*
