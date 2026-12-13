---
id: origin-aquatic
v6_id: origin_aquatic
queue_id: Q-162
name: Aquatic
category: origins
habitat: Aquatic & Oceanic
ws_modifier: 1
wealth_modifier: +1 WS
economic_context: >-
  Specialized oceanic biosphere dividends under 1.01.StartingWealthAndMeta &
  2.00.WealthAndLiquidity: high-margin marine biopharmaceuticals, pelagic
  aquaculture harvests, seabed rare-earth extraction, tidal-kinetic power
  arrays, and heavy-hydrogen deuterium/tritium fuel exports, stacking with +1 WS
  per 5-Rank Vocation stage per LAW-15
overview: >-
  Aquatic worlds are overwhelmingly covered in liquid water, with over 85
  percent of the planetary surface submerged beneath oceans of varying
  depths—from sunlit coral shelves to crushing abyssal trenches. While isolated
  settlements stand firmly secured atop scarce rocky landfalls or basalt
  sea-stacks, most populations inhabit submerged pressure-domes or mobile
  floating flotillas. Surface boats, deep-diving submarines, hydrofoils, and
  lashed platform cities serve as everyday transportation alongside
  ground-effect vehicles (GEVs), hovercraft, and amphibious aircraft. (Per
  LAW-22 & 99.Species.ChassisAndMovement, terrestrial characters without an
  innate Swim Speed swim at half Groundspeed via Athletics, whereas native
  amphibious/aquatic clades and Operators with the Swimmer Recommended Feature
  navigate strong currents and submerged combat zones with full tactical
  mobility.)
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
society_skills: &ref_0
  - Athletics
  - Piloting
  - Alertness
  - Knowledge (Navigation)
  - Knowledge (Survival)
  - Vocation (Any)
recommended_skills: *ref_0
archetypes:
  - The Navigator
  - The Pathfinder
  - The Biologist
  - The Maker
  - The Salvage-specialist
  - The Pioneer
traits:
  - Adaptability
  - Aquatic Construction
  - Curiosity
  - Empathy
  - Environmental Alertness
  - Resourcefulness
  - Sea Piloting
  - Survival Skills
traits_detail:
  - id: trait-adaptability
    name: Adaptability
    tier: Basic
    classification: Origin Trait
    description: >-
      Able to adapt to shifting currents, pressure zones, and unfamiliar
      situations rapidly, making the character naturally suited to life on an
      ever-changing oceanic world.
    desc: >-
      Able to adapt to shifting currents, pressure zones, and unfamiliar
      situations rapidly, making the character naturally suited to life on an
      ever-changing oceanic world.
    mechanic: >-
      +2 bonus to one chosen Skill Check (may reassign the chosen skill daily
      after a Full Rest).
    mechanics: >-
      +2 bonus to one chosen Skill Check (may reassign the chosen skill daily
      after a Full Rest).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-aquatic-construction
    name: Aquatic Construction
    tier: Basic
    classification: Origin Trait
    description: >-
      Skilled in designing, manufacturing, and maintaining waterfront buildings,
      lashed flotillas, tidal turbines, and submerged water-based habitats and
      structures.
    desc: >-
      Skilled in designing, manufacturing, and maintaining waterfront buildings,
      lashed flotillas, tidal turbines, and submerged water-based habitats and
      structures.
    mechanic: >-
      +2 bonus to all Construction checks (Vocation: Architect / Builder /
      Engineer) involving water-based, amphibious, or pressurized structures.
    mechanics: >-
      +2 bonus to all Construction checks (Vocation: Architect / Builder /
      Engineer) involving water-based, amphibious, or pressurized structures.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-curiosity
    name: Curiosity
    tier: Basic
    classification: Origin Trait
    description: >-
      Driven by a natural curiosity and wonder about the uncharted depths around
      them, compelling the character to explore and discover new things in the
      aquatic environment.
    desc: >-
      Driven by a natural curiosity and wonder about the uncharted depths around
      them, compelling the character to explore and discover new things in the
      aquatic environment.
    mechanic: >-
      Regain 1 spent Karma Point on the first encounter each session when
      dealing with something genuinely novel—such as an uncataloged creature,
      uncharted area/location, or unfamiliar technology (restores 1 spent KP up
      to the Operator's current Maximum Karma Pool without exceeding the LAW-19
      ceiling in 1.01.Karma).
    mechanics: >-
      Regain 1 spent Karma Point on the first encounter each session when
      dealing with something genuinely novel—such as an uncataloged creature,
      uncharted area/location, or unfamiliar technology (restores 1 spent KP up
      to the Operator's current Maximum Karma Pool without exceeding the LAW-19
      ceiling in 1.01.Karma).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-empathy
    name: Empathy
    tier: Basic
    classification: Origin Trait
    description: >-
      Possesses a strong intuitive sense of empathy able to understand and
      connect with marine and terrestrial creatures—sensing basic needs, drives,
      territorial warnings, and emotional states of a creature.
    desc: >-
      Possesses a strong intuitive sense of empathy able to understand and
      connect with marine and terrestrial creatures—sensing basic needs, drives,
      territorial warnings, and emotional states of a creature.
    mechanic: >-
      +2 bonus to Insight (INT + WIS per LAW-17) checks and +2 bonus to Vocation
      (Handler) checks while acting Friendly toward another creature.
    mechanics: >-
      +2 bonus to Insight (INT + WIS per LAW-17) checks and +2 bonus to Vocation
      (Handler) checks while acting Friendly toward another creature.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-environmental-alertness
    name: Environmental Alertness
    tier: Basic
    classification: Origin Trait
    description: >-
      Highly attuned to the surrounding marine environment, instinctively
      sensing subtle changes in water temperature, hydrostatic pressure, current
      velocity, and approaching storm fronts that affect survival.
    desc: >-
      Highly attuned to the surrounding marine environment, instinctively
      sensing subtle changes in water temperature, hydrostatic pressure, current
      velocity, and approaching storm fronts that affect survival.
    mechanic: +2 bonus to Alertness (INT + WIS per LAW-17) checks.
    mechanics: +2 bonus to Alertness (INT + WIS per LAW-17) checks.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-resourcefulness
    name: Resourcefulness
    tier: Basic
    classification: Origin Trait
    description: >-
      Able to make the most of limited dry-dock resources and find creative
      solutions to problems—especially vital when adrift at sea or sealed inside
      a remote deep-trench habitat where supplies are scarce.
    desc: >-
      Able to make the most of limited dry-dock resources and find creative
      solutions to problems—especially vital when adrift at sea or sealed inside
      a remote deep-trench habitat where supplies are scarce.
    mechanic: 'Once per day, roll any one Skill Check of choice at Advantage.'
    mechanics: 'Once per day, roll any one Skill Check of choice at Advantage.'
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-sea-piloting
    name: Sea Piloting
    tier: Basic
    classification: Origin Trait
    description: >-
      Practiced helm mastery to move at high speeds across open swells or
      operate massive marine craft—from personal hydro-jets to colossal floating
      platforms, bathyscaphes, and amphibious aircraft.
    desc: >-
      Practiced helm mastery to move at high speeds across open swells or
      operate massive marine craft—from personal hydro-jets to colossal floating
      platforms, bathyscaphes, and amphibious aircraft.
    mechanic: >-
      +2 bonus to all Seacraft & Marine Piloting checks—covering submersibles,
      surface boats/seacraft, hovercraft (GEVs), and seaplanes/aircraft.
    mechanics: >-
      +2 bonus to all Seacraft & Marine Piloting checks—covering submersibles,
      surface boats/seacraft, hovercraft (GEVs), and seaplanes/aircraft.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-survival-skills
    name: Survival Skills
    tier: Basic
    classification: Origin Trait
    description: >-
      Specialized maritime and underwater survival skills honed for life on an
      aquatic world—finding potable water, edible marine life, and pressurized
      shelter, navigating underwater terrain, and avoiding pelagic predators.
    desc: >-
      Specialized maritime and underwater survival skills honed for life on an
      aquatic world—finding potable water, edible marine life, and pressurized
      shelter, navigating underwater terrain, and avoiding pelagic predators.
    mechanic: >-
      +2 bonus to Knowledge (Survival) checks, increasing to +3 in aquatic,
      submerged, or coastal environments.
    mechanics: >-
      +2 bonus to Knowledge (Survival) checks, increasing to +3 in aquatic,
      submerged, or coastal environments.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
recommended_features:
  - Acute Sense
  - Endurance
  - Gifted Pilot
  - Hypoxia Tolerance
  - Life Support (Aquatic)
  - Naturalist
  - Self Sufficient
  - Skill Focus
  - Steady
  - Swimmer
recommended_species:
  - Aquarian Human
  - Aquatican (Gen-E)
  - Mobula
  - Sefalin
  - Truldan
  - Praeti
  - Plasm
  - Caprian
recommended_factions:
  - Environmental Faction Template
  - Coalition of Independent Worlds
  - Auluran Clans
  - The Entari Combine
  - Incorporated Planetary Syndication (The Syndicate)
  - The Alterian Enclave
recommended_occupations:
  - Scout
  - Specialist
  - Builder
  - Drifter
  - Merchant
  - Agent
keywords: >-
  oceanic, deep-sea, submerged-arcology, flotilla-city, pelagic, coral-reef,
  bathyscaphe, hydro-mining, tidal-energy, bioluminescent, marine-ecology,
  kelp-forest, trench-explorer, waterworld, pressure-hull, aquanaut, nautical,
  wave-rider, saline
negative_keywords: >-
  arid-desert, dune-sea, barren-wasteland, smog-heavy-industry,
  fire-lava-cavern, ash-wastes, deep-underground-tunnel, orbital-high-g-forge,
  dry-steppes, pure-vacuum-void
description: >-
  Aquatic worlds are overwhelmingly covered in liquid water, with over 85
  percent of the planetary surface submerged beneath oceans of varying
  depths—from sunlit coral shelves to crushing abyssal trenches. While isolated
  settlements stand firmly secured atop scarce rocky landfalls or basalt
  sea-stacks, most populations inhabit submerged pressure-domes or mobile
  floating flotillas. Surface boats, deep-diving submarines, hydrofoils, and
  lashed platform cities serve as everyday transportation alongside
  ground-effect vehicles (GEVs), hovercraft, and amphibious aircraft. (Per
  LAW-22 & 99.Species.ChassisAndMovement, terrestrial characters without an
  innate Swim Speed swim at half Groundspeed via Athletics, whereas native
  amphibious/aquatic clades and Operators with the Swimmer Recommended Feature
  navigate strong currents and submerged combat zones with full tactical
  mobility.)
costs:
  cp: 0
  bp: 0
modifiers: []
---

# ***1.05.02. ORIGIN***

## ***AQUATIC (+1 WS)***

* **Queue ID & Roster Classification:** Q-162 — \[BACKGROUND MODULE — CLEAN EDITION\] (Playable Planetary & Habitat Upbringing 02 of 11 in [operator/origins/](https://drive.google.com/drive/folders/1pdE0APVXM7OjVbBaekKhVGXtBm3GVWH1) within [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** Tangent SFRP v1.0/operator/origins/1.05.Aquatic  
* **Breadcrumb & Symmetrical Background Authority (LAW-01 through LAW-42):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit), standalone visual authority [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit), creation pipeline [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit), and parent chapter hub [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (Q-160). Under **LAW-04 & RIP-005**, **Origin** forms one-third of the symmetrical **0-CP 3-Pillar Sociological Background** alongside [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit): granting **20 Society Skill Ranks (20 SR at 0 CP)** toward the **60-SR** background total (stacking across creation pillars up to the **Base Skill Rank 11 Cap**, with 1-SR Specializations unlocking at **Base Skill Rank 6+** per LAW-05), **2 Free Origin Traits (0 CP)** toward the **6 Free Background Traits** total (+1 CP per extra trait, subject to the Non-Stacking Same-Bonus & Max \+1 WS Guardrail), **Curated Recommended Features** (-1 CP discount: **2 CP instead of 3 CP**, minimum **1 CP** floor), and **\+1 WS** EUFT Origin Wealth Score modifier (+1 WS per 5-Rank Vocation stage per LAW-15; personal **TL 3 / ML 3** Operator default at 0 CP per LAW-32).  
* **Archive Provenance:** Synthesized 100% unabridged from Source A ([1.05.Aquatic.md](https://drive.google.com/file/d/1E8dKLtLu0mKIAat7Z66DNNFDRqLFiyOb/view)) and Source B ([1.05 ORIGIN \- AQUATIC](https://docs.google.com/document/d/1yD9W-piaZk-bA0ZRkasd8ZesnuFDMHZyc6nCgRWuUlQ/edit) & [1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit)), synchronized with [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit).  
* **Focus Statement:** The complete pelagic planetary upbringing, Society Skill (20 SR at 0 CP), Curated Recommended Feature (-1 CP discount), Origin Trait (2 Free at 0 CP), Exemplar Ocean-World Gazetteer (*Aquatica*, *Aquarius*, Pelagic Reef & Abyssal Clade Seas, and Drifting Flotillas), EUFT Maritime & Submersible Equipment (+1 WS modifier), and 11-Polity Layer-2 Tri-Modal HI-FI Environmental Scenery module for **Aquatic** habitats in **Tangent SF RP**.

# ***PART I — ALIGNMENT & SUMMARY MATRIX***

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational & Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Pelagic Profile, Gazetteer, Society Skills & Recommended Features** | Source A (Sec. I) \+ Source B ([1.05 ORIGIN \- AQUATIC](https://docs.google.com/document/d/1yD9W-piaZk-bA0ZRkasd8ZesnuFDMHZyc6nCgRWuUlQ/edit)) \+ [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **\+1 WS**; 20 SR Society Skills (Rank 11 Cap; Rank 6+ Swim/Seacraft Specs; LAW-44 Perception Base); 10 Curated 1.08 Rec Features (-1 CP to 2 CP, min 1 CP); 6 Mapped [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) | Establishes over-85% ocean-world upbringing, pelagic gazetteer (*Aquatica*, *Aquarius*, aquatic clades, LAW-22 Swim rules), Vocation WS scaling (LAW-15), Recommended Features (RIP-005), 6 marine concepts, and 4 Persona Seeds. |
| **Part III — Consolidated Narrative & Mechanical Origin Traits \+ EUFT Nautical Kit** | Source A (Sec. II) \+ Source B (Traits) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (LAW-19, LAW-35) | Select **2 Free Origin Traits (0 CP)**; \+1 CP per Extra Trait; Non-Stacking & LAW-19 *Curiosity* Guardrails; 6-Row CR 10–30 Maritime & Submersible Gear Table | Unites 100% of Codex narrative trait descriptions with BASTION mechanical bonuses (+3 aquatic/coastal *Survival*, LAW-44 *Environmental Alertness* & *Empathy*) and deterministic EUFT dive/submersible benchmarks. |
| **Part IV — Layer-2 Tri-Modal HI-FI Environmental Scenery Matrix (11 Polities)** | Source B ([1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit)) \+ Source A (Kitin Expansion) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (LAW-36–LAW-42) | 11 Major Polities (10 Core Factions \+ Kitin Collective) Modular Layer-2 \[GUIDANCE PROMPT\] Blocks | Pure Tangent CONTEXT, SETTING STYLE, PALETTE, and ATMOSPHERE / TOKENS across all 11 polities (deuterium rig-fortresses, armored hydro-cruisers, zero-organic cryo-cooled Mekan oceans), linked to [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). |

# ***PART II — PLANETARY PROFILE, SOCIETY SKILLS, RECOMMENDED FEATURES & PLAYABLE ARCHETYPES***

## ***1\. EXECUTIVE SUMMARY, SOCIOLOGICAL PROFILE & PELAGIC OCEAN-WORLD GAZETTEER***

* **Origin Classification:** 02\. Aquatic (Pelagic Ocean Worlds, Floating Flotillas, Sea-Stack Fortresses & Pressurized Abyssal Domes)  
* **EUFT Starting Wealth Score Modifier:** **\+1 WS** (Specialized oceanic biosphere dividends under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) & [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit): high-margin marine biopharmaceuticals, pelagic aquaculture harvests, seabed rare-earth extraction, tidal-kinetic power arrays, and heavy-hydrogen deuterium/tritium fuel exports, stacking with \+1 WS per 5-Rank Vocation stage per LAW-15)  
* **Planetary Upbringing Overview:** Aquatic worlds are overwhelmingly covered in liquid water, with over **85 percent** of the planetary surface submerged beneath oceans of varying depths—from sunlit coral shelves to crushing abyssal trenches. While isolated settlements stand firmly secured atop scarce rocky landfalls or basalt sea-stacks, most populations inhabit submerged pressure-domes or mobile floating flotillas. Surface boats, deep-diving submarines, hydrofoils, and lashed platform cities serve as everyday transportation alongside ground-effect vehicles (GEVs), hovercraft, and amphibious aircraft. *(Per **LAW-22** & [99.Species.ChassisAndMovement](https://docs.google.com/document/d/1RD6gYOvR2HOVDB_8I10alSyOXzLczUIvlRg9Zc1d4pg/edit), terrestrial characters without an innate Swim Speed swim at half Groundspeed via Athletics, whereas native amphibious/aquatic clades and Operators with the [Swimmer](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) Recommended Feature navigate strong currents and submerged combat zones with full tactical mobility.)*  
* **Canonical Exemplar Ocean Worlds & Pelagic Enclaves (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)**):**  
  * **Aquatica** ([1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) / [1.03.Humans.Aquatican](https://docs.google.com/document/d/1wZtUeb-JQGXbIwpAZRrn_GF4uqA6hJ0P12swJSBKacE/edit)): A glittering corporate pelagic showcase of floating white arcology spheres and transparent transit tubes concealing deep-trench pharmaceutical and heavy-hydrogen extraction rigs—birthplace of the Syndicate's engineered 13-CP **Aquatican** Gen-E strain.  
  * **Aquarius** ([1.03.Humans.Aquarian](https://docs.google.com/document/d/1vbPc7ElW0XVNbgt3x89bbPdH_4YZjihGneDMi0uLiPE/edit)): Indigenous pelagic homeworld of the natural-born **Aquarian** (and predatory *Tiburon Aquarian*) human subspecies, renowned for open-ocean coral holds, thermal-vent navigation, and fierce defense of sovereign marine genetics against corporate patent claims.  
  * **Living Reef & Bioluminescent Current Worlds** ([1.03.Mobula](https://docs.google.com/document/d/1DubdXOSzqIBCV2G8AvNstRONr9jZhXMwQSANukSyB6Q/edit), [1.03.Sefalin](https://docs.google.com/document/d/1OaHofTEpffZNvLBcomym-YtYN7oqg0vjrmh2oB6c5-0/edit), & [1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit)): Warm pelagic seas and deep twilight shelves inhabited by graceful **Mobula** sanctuary shoals, **Sefalin** bioluminescent communes, and cultivated Auluran spiral-coral cities fitted with oxygenating gill-membranes.  
  * **Drifting Outworld Flotillas & Benthic Mining Domes** ([1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) & [1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit)): Storm-tossed cities of lashed ore-barges, decommissioned hulls, and kelp-net pontoons above, paired with riveted high-pressure seabed extraction domes and hard-suit salvage yards below.

## ***2\. CANONICAL SOCIETY SKILLS (20 SR ALLOCATION AT 0 CP — RANK 11 CREATION CAP)***

Characters raised in an **Aquatic** environment receive **20 Skill Ranks (SR)** at **0 CP** to distribute across the Society Skills below ([1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)). While players commonly spread 1 to 5 SR per skill within this step for maritime breadth, ranks from Origin, Faction, Occupation, Species, Archetype, and 70-CP Customization stack freely up to the **Base Skill Rank 11 Character Creation Cap** ([1.01.PipelineCapabilities](https://docs.google.com/document/d/1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw/edit), LAW-05). Purchasing any 1-SR **Skill Specialization**—such as **Athletics (Swim)** or **Piloting (Seacraft, Submersible, Hovercraft, or Aircraft)** (Ranks 1–10)—requires **Base Skill Rank 6+ (Trained)** in the parent skill (LAW-05), and every practiced **Vocation** grants **\+1 WS per 5-Rank Stage** (LAW-15):

| Eligible Society Skill | Governing Attribute / Base | Aquatic Upbringing Application |
| :---- | :---- | :---- |
| **Athletics** *(Swim spec unlocks at Base Rank 6+)* | Strength (STR) or Agility (AGI) | Open-water swimming, free-diving, boarding wave-tossed decks, fighting rip currents, and maneuvering in pressurized hard-suits. |
| **Piloting** *(Seacraft, Submersible, Hovercraft, or Aircraft specs at Base Rank 6+)* | Agility (AGI) | Helming surface vessels, bathyscaphes, high-speed hydro-jets, GEV skimmers, floating platforms, and amphibious patrol seaplanes. |
| **Alertness** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)) | **LAW-44 WIS Perception Track** *(WIS \+ Skill Rank \+ INT bonus/penalty)* | Reading barometric squalls, sonar pings, hull-pressure creaks, hydrostatic shifts, and deep-water leviathan silhouettes. |
| **Knowledge (Navigation)** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | Intellect (INT) | Charting oceanic gyres, thermoclines, abyssal trenches, tidal windows, sonar beacons, and archipelago sea lanes. |
| **Knowledge (Survival)** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | Wisdom (WIS) | Desalinating water, harvesting edible kelp and pelagic fauna, managing dive decompression, and surviving shipwreck or pressure leaks. |
| **Vocation (Any)** *([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit): Mariner, Shipwright, Diver, Salvager, Architect, Engineer)* | INT or WIS *(+1 WS per 5-Rank Stage per LAW-15)* | Maritime trades including hydro-engineering, hull welding, aquaculture, deep-sea salvage, and pressure-dome construction. |

## ***3\. CURATED ORIGIN RECOMMENDED FEATURES (-1 CP DISCOUNT: 2 CP INSTEAD OF 3 CP, MIN 1 CP FLOOR)***

Per **LAW-04** and **RIP-005**, selecting **Aquatic** (as Primary or Secondary Origin) grants **\-1 CP Recommended Feature discount eligibility** across the curated [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) roster below—reducing standard 3-CP Features to **2 CP** and stacking with overlapping Species, Faction, or Occupation discounts down to a hard **1 CP minimum floor** (all standard 1.08 prerequisites apply):

| Recommended Feature | Source Module | Discounted Cost | Maritime & Abyssal Operational Synergy |
| :---- | :---- | :---- | :---- |
| **Acute Sense** | [1.08.SpecialFeatures](https://docs.google.com/document/d/1pLY8QKc1mc3TaLAEi2Ox_6UfppOd6OfzgzkMrBKrK7c/edit) | **2 CP** *(min 1 CP)* | Sharpens underwater acoustic, pressure-wave, or low-light visual detection through turbid silt and dark pelagic depths. |
| **Endurance** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | **2 CP** *(min 1 CP)* | Sustained long-distance open-water swimming, cold-water immersion Fortitude saves, and marathon storm watches. |
| **Gifted Pilot** *(→ Crack Pilot → Ace Pilot)* | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | **2 CP** *(min 1 CP)* | Superior helm control for submersibles, wave-piercing hydrofoils, GEV skimmers, and amphibious flyers in heavy seas. |
| **Hypoxia Tolerance** | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | **2 CP** *(min 1 CP)* | Extended breath-holding capacity for free-divers, pearl/salvage swimmers, and emergency flooded-compartment escapes. |
| **Life Support (Aquatic)** | [1.08.SpecialFeatures](https://docs.google.com/document/d/1pLY8QKc1mc3TaLAEi2Ox_6UfppOd6OfzgzkMrBKrK7c/edit) | **2 CP** *(min 1 CP)* | Grants full underwater respiration and pressure adaptation (via biomorphic gill-graft or integrated cyber-rebreather; hardware Ꞓ/WS applies per LAW-13 if technological). |
| **Naturalist** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **2 CP** *(min 1 CP)* | Marine biology, reef ecology, venomous fauna identification, and pelagic Knowledge (Survival) synergy. |
| **Self Sufficient** *(Codex: Explorer)* | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **2 CP** *(min 1 CP)* | Strengthens Knowledge (Survival) and decompression/trauma Medicine aboard isolated vessels and dive bells. |
| **Skill Focus** *(Swim, Piloting, or Navigation)* | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **2 CP** *(min 1 CP)* | Dedicated specialist bonus in Athletics, Piloting, or Knowledge (Navigation) across turbulent oceanic theaters. |
| **Steady** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **2 CP** *(min 1 CP)* | Sure-footed sea legs resisting knockdown, pitching-deck balance penalties, and surge buffeting aboard surface craft. |
| **Swimmer** *(LAW-22)* | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | **2 CP** *(min 1 CP)* | Enhances Swim movement speed and Athletics swimming efficiency under LAW-22 for terrestrial and amphibious Operators alike. |
| **Open Habitat Affinity Slot** | [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **\-1 CP** *(min 1 CP)* | Any 1 Maritime, Sensory, or Aquatic Survival Feature suited to the Operator's native ocean enclave. |

## ***4\. TYPICAL PLAYABLE ARCHETYPES (ALL 6 CANONICAL CONCEPTS) & LAYER-1 PERSONA SEEDS***

Preserving 100% of Source A ([1.05.Aquatic.md](https://drive.google.com/file/d/1E8dKLtLu0mKIAat7Z66DNNFDRqLFiyOb/view)) and Source B ([1.05 ORIGIN \- AQUATIC](https://docs.google.com/document/d/1yD9W-piaZk-bA0ZRkasd8ZesnuFDMHZyc6nCgRWuUlQ/edit)) maritime concepts, mapped to Optional 80-CP Suggested Archetype Guidance Packages (LAW-58) (+ 70 CP Customization, or 150 CP Concept-Driven Free-Build) ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit)) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit):

1. **Mariner** *(Source A & Codex)*: Seasoned deck officer, storm-navigator, or flotilla captain plying turbulent planetary seas and canal trade hubs — pairs with [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) or [1.06.Merchant](https://docs.google.com/document/d/1ofGjFL3YLIAZXgMO2qBLrKixyY7iwf1M9y70Y5v_WG8/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#07 *The Commander*) or [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#43 *The Pilot*).  
2. **Deep-Sea Explorer** *(Codex: Deep Sea Explorer)*: Bathyscaphe pilot and trench cartographer descending into pitch-black abyssal zones in search of hydrothermal vents, leviathans, and sunken Precursor vaults — pairs with [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#31 *The Explorer* / \#45 *The Scout*).  
3. **Marine Biologist** *(Source A & Codex)*: Field scientist cataloging bioluminescent reefs, megafauna migrations, and high-value oceanic pharmaceuticals — pairs with [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#88 *The Naturalist* / \#93 *The Scientist*).  
4. **Shipwright** *(Source A & Codex)*: Hydro-architect and hull-wright constructing wave-riding trimarans, deep submersibles, and pressurized floating platform habitats — pairs with [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#80 *The Engineer* / \#81 *The Master Builder*).  
5. **Underwater Salvage Expert / Salvager** *(Codex & Source A)*: Hard-suit plasma-cutter recovering sunken starships, lost cargo vaults, and seabed archeotech under crushing hydrostatic pressure — pairs with [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) or [1.06.Drifter](https://docs.google.com/document/d/1xeYuUbIrOM9E5PN3QBycgyH1sBrhtG_3Ba_Lt8HIeJI/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#44 *The Scavenger*).  
6. **Diver** *(Source A & Codex)*: High-pressure specialist executing submerged hull repairs, reef harvesting, or covert amphibious boarding insertions — pairs with [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) or [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#36 *The Infiltrator* / \#47 *The Survivalist*).  
* **Composable Layer-1 \[CONTENT PROMPT\] Operator Persona Seeds (Paired at Runtime with Part IV &** [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)**):**  
  * **1\. Aquatica Trench Bathyscaphe Pilot:** Sleek [1.03.Humans.Aquatican](https://docs.google.com/document/d/1wZtUeb-JQGXbIwpAZRrn_GF4uqA6hJ0P12swJSBKacE/edit) [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) with neck gill-slits and webbed fingers in a form-fitting white-and-aqua pressure dive skin, holding a holographic bathymetric helm slate.  
  * **2\. Outworld Flotilla Hard-Suit Salvager:** Salt-weathered [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) in a barnacle-scarred yellow-and-gunmetal abyssal hard-suit (helmet tucked under one arm), carrying a heavy underwater plasma-arc cutter and magnetic grapple line.  
  * **3\. Entari Lagoon Solar-Skiff Mariner:** Agile [1.03.Mobula](https://docs.google.com/document/d/1DubdXOSzqIBCV2G8AvNstRONr9jZhXMwQSANukSyB6Q/edit) or human [1.06.Merchant](https://docs.google.com/document/d/1ofGjFL3YLIAZXgMO2qBLrKixyY7iwf1M9y70Y5v_WG8/edit) in turquoise salt-resistant silk coat with brass hydro-compass, coiled mooring line, and harpoon carbine slung over one shoulder.  
  * **4\. Aquarius Reef Xeno-Biologist:** Focused [1.03.Humans.Aquarian](https://docs.google.com/document/d/1vbPc7ElW0XVNbgt3x89bbPdH_4YZjihGneDMi0uLiPE/edit) [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) in pearlescent bio-weave dive harness with glowing sample cylinders of abyssal vent flora and a wrist-mounted acoustic transducer.

# ***PART III — CONSOLIDATED NARRATIVE & MECHANICAL ORIGIN TRAITS & EUFT MARITIME KIT***

* **Selection & Non-Stacking Guardrail (**[1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) Sec. IV): Select **2 Origin Traits** at **0 CP**. Additional Origin Traits (or interchangeable Occupation Traits) may be purchased for **1 CP each** during character creation. If **Aquatic** is selected as an optional **Secondary Origin**, these traits, the Society Skills above, and the Recommended Features in Part II.3 become unlocked for selection using existing slots without granting extra free points or stacking a second Origin WS modifier. **Background Traits never double-stack numerical bonuses to the same Skill, Saving Throw, Initiative score, or Wealth Score** (apply only the single highest Background Trait bonus to any given check).

## ***1\. ADAPTABILITY***

* **Narrative Upbringing:** Able to adapt to shifting currents, pressure zones, and unfamiliar situations rapidly, making the character naturally suited to life on an ever-changing oceanic world.  
* **Canonical Mechanical Benefit:** **\+2 bonus to one chosen Skill Check** (may reassign the chosen skill daily after a Full Rest).

## ***2\. AQUATIC CONSTRUCTION***

* **Narrative Upbringing:** Skilled in designing, manufacturing, and maintaining waterfront buildings, lashed flotillas, tidal turbines, and submerged water-based habitats and structures.  
* **Canonical Mechanical Benefit:** **\+2 bonus to all Construction checks (Vocation: Architect / Builder / Engineer)** involving water-based, amphibious, or pressurized structures.

## ***3\. CURIOSITY***

* **Narrative Upbringing:** Driven by a natural curiosity and wonder about the uncharted depths around them, compelling the character to explore and discover new things in the aquatic environment.  
* **Canonical Mechanical Benefit:** **Regain 1 spent Karma Point** on the first encounter each session when dealing with something genuinely novel—such as an uncataloged creature, uncharted area/location, or unfamiliar technology *(restores 1 spent KP up to the Operator's current Maximum Karma Pool without exceeding the LAW-19 ceiling in [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit))*.

## ***4\. EMPATHY***

* **Narrative Upbringing:** Possesses a strong intuitive sense of empathy able to understand and connect with marine and terrestrial creatures—sensing basic needs, drives, territorial warnings, and emotional states of a creature.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Insight** *(LAW-44 WIS Perception Track: WIS \+ Skill Rank \+ INT bonus/penalty)* **checks and \+2 bonus to Vocation (Handler) checks** while acting Friendly toward another creature.

## ***5\. ENVIRONMENTAL ALERTNESS***

* **Narrative Upbringing:** Highly attuned to the surrounding marine environment, instinctively sensing subtle changes in water temperature, hydrostatic pressure, current velocity, and approaching storm fronts that affect survival.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Alertness** *(LAW-44 WIS Perception Track: WIS \+ Skill Rank \+ INT bonus/penalty)* **checks**.

## ***6\. RESOURCEFULNESS***

* **Narrative Upbringing:** Able to make the most of limited dry-dock resources and find creative solutions to problems—especially vital when adrift at sea or sealed inside a remote deep-trench habitat where supplies are scarce.  
* **Canonical Mechanical Benefit:** **Once per day, roll any one Skill Check of choice at Advantage.**

## ***7\. SEA PILOTING***

* **Narrative Upbringing:** Practiced helm mastery to move at high speeds across open swells or operate massive marine craft—from personal hydro-jets to colossal floating platforms, bathyscaphes, and amphibious aircraft.  
* **Canonical Mechanical Benefit:** **\+2 bonus to all Seacraft & Marine Piloting checks**—covering submersibles, surface boats/seacraft, hovercraft (GEVs), and seaplanes/aircraft.

## ***8\. SURVIVAL SKILLS***

* **Narrative Upbringing:** Specialized maritime and underwater survival skills honed for life on an aquatic world—finding potable water, edible marine life, and pressurized shelter, navigating underwater terrain, and avoiding pelagic predators.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Knowledge (Survival) checks**, increasing to **\+3 in aquatic, submerged, or coastal environments**.

## ***9\. MARITIME, DIVE & ABYSSAL SUBMERSIBLE EUFT EQUIPMENT REFERENCE ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) & LAW-35)***

*(Per [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit), personal-use items with Purchase CR at or below Starting WS cost **0 liquid Credits (Ꞓ)**—benefiting directly from Aquatic's **\+1 WS** modifier. Under **LAW-35**, TL 3 Operators suffer **0 unfamiliarity penalty** on lower-TL nautical gear: **Clean Down-Tier (-1 TL)** drops **\-5 CR** \[25% Credit (Ꞓ) value\] with **0 Flaw**, while **Jury-Rigged Franken-Tech** drops **\-5 CR** with the **Unreliable** flaw on a Natural 2–3 on 2d10.)*

| Maritime / Submersible Asset | TL | Purchase CR | Exact EUFT Value | UDU / Scale & Operational Profile |
| :---- | :---- | :---- | :---- | :---- |
| **Closed-Loop Gill-Rebreather & Hydro-Fin Kit** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 10** | **160 Ꞓ** | 1 Socket; 4-hour electrolysis oxygen extraction and propulsion fins granting \+1 equipment bonus to Athletics (Swim) (TL 2 Clean Down-Tier compressed-air dive rig: **CR 5 / 40 Ꞓ**, 0 Flaw per LAW-35). |
| **Hydro-Acoustic Sonar & Bathymetric Visor** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 14** | **480 Ꞓ** | 1 Socket; Base 15 (640 Ꞓ) x 0.75 (-1 CR); passive/active sonar and thermocline HUD granting \+1 equipment bonus to underwater Alertness (LAW-44) and Knowledge (Navigation). |
| **Personal Hydro-Jet Tow-Scooter** ([2.00.Mecha.NauticalAndWalkers](https://docs.google.com/document/d/1kz9VmwOS-vnAjwM7Ah4Lj4D50BWpVz4Ypwa39S-v2Gc/edit)) | TL 3 | **CR 16** | **832 Ꞓ** | Small Watercraft (0.5 Mounts, 40 SP); Base 15 (640 Ꞓ) x 1.30 (+1 CR); silent magnetohydrodynamic diver sled for reef patrol, hull inspection, and rapid boarding. |
| **Abyssal Hard-Suit Exoskeleton** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | TL 3 | **CR 20** | **2,560 Ꞓ** | Wearable/Exosuit Domain (1 Mount, DR 10); full abyssal pressure seal, 12-hour life support, shoulder lumen-floodlight, and weld-torch mount (stacks \+1 DR per 5-point secondary layer per LAW-03). |
| **Wave-Piercing Trimaran / GEV Patrol Skimmer** ([2.00.Mecha.NauticalAndWalkers](https://docs.google.com/document/d/1kz9VmwOS-vnAjwM7Ah4Lj4D50BWpVz4Ypwa39S-v2Gc/edit)) | TL 3 | **CR 22** | **4,480 Ꞓ** | Huge Seacraft (5 Mounts, 180 SP, DR 8); Base 20 (2,560 Ꞓ) x 1.75 (+2 CR); fast archipelago deck-runner (Jury-Rigged LAW-35 Outworld Flotilla salvage boat: **CR 17 / 1,120 Ꞓ**, Unreliable on Natural 2–3). |
| **Deep-Trench Exploration Bathyscaphe** ([2.00.Mecha.NauticalAndWalkers](https://docs.google.com/document/d/1kz9VmwOS-vnAjwM7Ah4Lj4D50BWpVz4Ypwa39S-v2Gc/edit)) | TL 3 | **CR 30** | **40,960 Ꞓ** | Gargantuan Submersible (10 Mounts / 1.0 Module, 320 SP, DR 14, 20 MP pressure-shield buffer); articulated salvage claws, decompression lock, and hydrothermal survey suite. |

# ***PART IV — ORIGIN SCENERY: LAYER-2 TRI-MODAL HI-FI ENVIRONMENTAL GUIDANCE MATRIX (02. AQUATIC — 11 POLITIES)***

Per **LAW-42 (RIP-079)**, all static rendering engine tokens, camera/framing templates (FORM 1 through 6), and NEGATIVE PROMPT guardrails reside **exclusively** in [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). Combine **(Layer 1\)** \[CONTENT PROMPT\] (e.g., an Operator Persona Seed from Part II.4 or maritime scene) \+ **(Layer 2\)** \[GUIDANCE PROMPT\] (the matching Polity x Aquatic habitat block below, synchronized 100% with [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) Sec. VI.2 under LAW-36, LAW-37, LAW-39, & LAW-40) \+ **(Layer 3\)** \[RENDERING PROMPT\] from [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit):

* **Origin Scenery Core Essence:** *Pelagic ocean worlds, submerged cities, floating flotillas, and deep-trench hydro-engineering.*

## ***1\. IMPYRIUM DOMINION ([1.04.IMPYRIUM.DOMINION](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit))***

* **CONTEXT:** Colossal white stone-and-plasteel deuterium rig-fortresses rising out of storm-lashed ocean swells. Gilded civic reliefs weather the salt spray above while submerged detention vaults and garrison decks peer into the abyss through thick armored viewports.  
* **SETTING STYLE:** Monumental Pelagic Bastion, Classical Imperial Hydro-Fortress.  
* **PALETTE:** Storm Slate Grey, Marble White, Imperial Gold, Deep Pelagic Blue.  
* **ATMOSPHERE / TOKENS:** Crashing storm waves, brutalist sea-pillars, salt-slicked stone, massive anchor chains.

## ***2\. INCORPORATED PLANETARY SYNDICATION ([1.04.SYNDICATE](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit))***

* **CONTEXT:** Sleek floating white arcology spheres (*Aquatica*) linked by transparent transit tubes above turquoise reefs, concealing automated deep-trench heavy-hydrogen and pharmaceutical extraction drills far beneath the executive underwater suites.  
* **SETTING STYLE:** Corporate Pelagic Extraction & VIP Enclave, High-Gloss Hydro-Futurism.  
* **PALETTE:** High-Gloss White, Clear Reef Aqua, Brushed Chrome, Abyssal void black.  
* **ATMOSPHERE / TOKENS:** Pressurized glass transit tubes, rising bubble curtains, minimalist executive lounges, hidden seabed drill rigs.

## ***3\. THE DRACON DYNASTY ([1.04.DRACONDYNASTY](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit))***

* **CONTEXT:** Black basalt sea-keeps carved directly into towering ocean sea-stacks. Dragon-prowed armored hydro-cruisers patrol the salt mists while domesticated bioluminescent sea-wyrms coil inside flooded cliffside pens.  
* **SETTING STYLE:** Pelagic Sea-Keep, Chivalric Naval Feudalism.  
* **PALETTE:** Wet Basalt Black, Sea-Foam White, Brazier Flame Orange, Gunmetal Iron.  
* **ATMOSPHERE / TOKENS:** Rolling sea fog, wave-carved basalt arches, armored naval hulls, cliffside signal braziers.

## ***4\. OUTWORLD ALLIANCES ([1.04.OUTWORLDS](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit))***

* **CONTEXT:** A sprawling drifting Flotilla city of lashed-together rusted ore barges, decommissioned tankers, and modular pontoons draped in kelp-nets, alive with arc-welding sparks, brine mist, and engine exhaust.  
* **SETTING STYLE:** Pelagic Salvage Flotilla, Improvised Maritime Drift-Town.  
* **PALETTE:** Oxidized Rust Orange, Tar Pitch Black, Swell Green, Weathered Tarp Blue.  
* **ATMOSPHERE / TOKENS:** Salvage cranes, salt rust, welding arcs, rope-and-steel catwalks, patchwork hulls.

## ***5\. COALITION OF INDEPENDENT WORLDS ([1.04.COALITION](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit))***

* **CONTEXT:** High-pressure benthic mining domes anchored on the dark seabed, weeping hydraulic condensation along riveted bulkheads as amber hazard beacons pulse against murky silt clouds outside thick portholes.  
* **SETTING STYLE:** Benthic Industrial Mining Rig, High-Pressure Utilitarian Dome.  
* **PALETTE:** Silt-Murk Green, Hazard Warning Yellow, Riveted Steel Grey, Trench Darkness.  
* **ATMOSPHERE / TOKENS:** Heavy rivets, dripping bulkhead condensation, analog-digital pressure gauges, turbid water, dogged blast doors.

## ***6\. THE AULURAN CLANS ([1.04.AULURANCLANS](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit))***

* **CONTEXT:** Living underwater cities cultivated from colossal spiral reef-corals and chambered bio-shells, fitted with translucent bioluminescent gill-membranes that oxygenate interior chambers and filter surrounding ocean currents.  
* **SETTING STYLE:** Cultivated Living Reef-City, Biomorphic Hydro-Habitat.  
* **PALETTE:** Living Coral Rose, Bioluminescent Cyan, Kelp Emerald, Nacreous Pearl White.  
* **ATMOSPHERE / TOKENS:** Chambered shell domes, organic spiral curves, shoals gliding through open reef-arches, soft bioluminescent water-glow.

## ***7\. ALTERIAN ENCLAVE ([1.04.AELDPROVIDENCE.ALTERIANENCLAVE](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit))***

* **CONTEXT:** Slender spires of crystal-molded transparent alloy rising gracefully from the ocean floor inside shimmering hemispherical Aether-ward domes, illuminated by suspended luminescent pearls and refracted surface sunbeams.  
* **SETTING STYLE:** Submerged Crystal-Spire Sanctuary, Arcane Pelagic Conclave.  
* **PALETTE:** Deep Royal Ocean Blue, Starlight Silver, Clear Crystal, Resonance Violet.  
* **ATMOSPHERE / TOKENS:** Refracted underwater light shafts, filigree crystal bridges, shimmering ward-domes, serene pelagic grace.

## ***8\. IMPYRIUM ASCENDANCY ([1.04.IMPYRIUM.ASCENDANCY](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit))***

* **CONTEXT:** Graceful silver-and-white hydrofoil campus platforms riding planetary swells to harvest kinetic tidal energy, housing marine psycho-physical academies with panoramic glass-bottom research decks.  
* **SETTING STYLE:** Tidal-Energy Ocean Campus, Clean Pelagic Technocracy.  
* **PALETTE:** Brushed Silver, Clear Pelagic Blue, Psycholith White, Refractive Glass.  
* **ATMOSPHERE / TOKENS:** Submerged tidal turbines, sunlit observation decks, crystal-clear water, sleek wave-piercing hulls.

## ***9\. ENTARI COMBINE ([1.04.ENTARICOMBINE](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit))***

* **CONTEXT:** A cosmopolitan lagoon-port of interconnected floating plazas and tranquil waterways navigated by golden solar-sail skiffs, lined with shaded waterfront bazaars and cascading bio-filtration water gardens (LAW-39).  
* **SETTING STYLE:** Cosmopolitan Lagoon Canal-Port, Sanctuary Floating Bazaar.  
* **PALETTE:** Lagoon Turquoise, Warm Polished Timber, Solar-Sail Ivory, Vibrant Banner Accents.  
* **ATMOSPHERE / TOKENS:** Sunlit waterways, solar-sail skiffs, arched footbridges, stacked spice and textile stalls, shimmering water reflections.

## ***10\. MEKAN COLLECTIVE ([1.04.MEKANCOLLECTIVE](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit))***

* **CONTEXT:** An entire planetary ocean repurposed as a thermodynamic heat-sink for continent-sized submerged computation matrices (LAW-39 zero-organic consensus), punctuated by mirror-flat hexagonal chrome islands rising from unnaturally still dielectric-chilled water.  
* **SETTING STYLE:** Cryo-Cooled Computation Ocean, Geometric Heat-Sink Array.  
* **PALETTE:** Electric Telemetry Blue, Mirror Chrome, Coolant Cyan-Green, void black.  
* **ATMOSPHERE / TOKENS:** Submerged server monoliths, cryo-coolant conduits, tessellated chrome islands, mirror-still water.

## ***11\. KITIN COLLECTIVE — THE STAR HIVE ([1.04.KITINCOLLECTIVE](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit))***

* **CONTEXT:** Abyssal Hive-Resin reefs anchored directly to deep oceanic hydrothermal vents. Biomorphic Mako-Seeker submersibles and Eurypterid-Strike predators glide silently between glowing cyan sensory nodes and pressurized gestation cysts.  
* **SETTING STYLE:** Abyssal Biomorphic Reef, Deep-Trench Hive-State.  
* **PALETTE:** Abyssal Obsidian, Bioluminescent Cyan, Hemocyanin Emerald, Thermal Vent Amber.  
* **ATMOSPHERE / TOKENS:** Living submarine husks, hydrothermal Proto-Flux vents, chitin pressure domes, synchronized aquatic swarm patrols.  
* **BASTION SOCRATIC CO-DESIGN PROMPT:**  
  * **1\.** Did your Aquatic Operator grow up aboard a storm-lashed Outworld Salvage Flotilla, inside an *Aquatica* corporate extraction sphere, or diving open coral shelves on *Aquarius*—and how do their **\+1 WS** modifier, **2 Origin Traits**, and **\-1 CP Recommended Features** shape their role aboard ship?  
  * **2\.** *What uncharted abyssal anomaly, sunken wreck, or off-world patent dispute first drew them up from the deep ocean into interstellar space?*
