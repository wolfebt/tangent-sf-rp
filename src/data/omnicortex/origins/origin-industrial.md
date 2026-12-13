---
id: origin-industrial
v6_id: origin_industrial
queue_id: Q-166
name: Industrial
category: origins
habitat: Industrial Heavy
ws_modifier: 2
wealth_modifier: +2 WS
economic_context: >-
  Manufacturing powerhouse baseline under 1.01.StartingWealthAndMeta and
  2.00.WealthAndLiquidity: steady industrial wages, hazard-shift bonuses, union
  solidarity funds, and ready access to commercial hardware, stacking with +1 WS
  per 5-Rank Vocation stage per LAW-15
overview: >-
  Industrial worlds are developed systematically to exploit available mineral
  and energetic resources and are designed from bedrock to orbit for maximum
  throughput efficiency. Buildings and manufactories are often reinforced or
  mobile, with simple, utilitarian modular designs built to endure vibration,
  slag heat, and heavy cargo traffic. Most Industrial worlds operate under a
  starkly non-green operating philosophy that prioritizes output quotas and
  corporate or imperial profit margins over ecological preservation—forging
  inhabitants who are tough, practical, mechanically fluent, and fiercely loyal
  to their shift crews.
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
society_skills: &ref_0
  - Athletics
  - Computers
  - Technology
  - Knowledge (Physics)
  - Knowledge (Science)
  - Vocation (Any)
recommended_skills: *ref_0
archetypes:
  - The Salvage-specialist
  - The Foreman
  - The Technician
  - The Security Officer
  - The Company Man
traits:
  - Adaptability
  - Assembly Efficiency
  - Hazard Conditioning
  - Heavy Lifter
  - Machine Affinity
  - Mechanical Aptitude
  - Physical Strength
  - Practicality
  - Problem-Solving Skills
  - Resourcefulness
  - Risk-Taking
  - Shift Endurance
  - Specialized Knowledge
  - Teamwork
  - Union Solidarity
traits_detail:
  - id: trait-adaptability
    name: Adaptability
    tier: Basic
    classification: Origin Trait
    description: >-
      The ability to adapt to new environments, reconfigured assembly lines, and
      unexpected plant emergencies is second nature to an industrial character
      facing sudden obstacles.
    desc: >-
      The ability to adapt to new environments, reconfigured assembly lines, and
      unexpected plant emergencies is second nature to an industrial character
      facing sudden obstacles.
    mechanic: >-
      +2 bonus to one chosen Skill Check (may reassign the chosen skill daily
      after a Full Rest).
    mechanics: >-
      +2 bonus to one chosen Skill Check (may reassign the chosen skill daily
      after a Full Rest).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-assembly-efficiency
    name: Assembly Efficiency
    tier: Basic
    classification: Origin Trait
    description: >-
      Raised around relentless quota clocks and streamlined fabrication jigs,
      eliminating wasted motion at the workbench.
    desc: >-
      Raised around relentless quota clocks and streamlined fabrication jigs,
      eliminating wasted motion at the workbench.
    mechanic: >-
      Reduces item crafting and repair target Productivity Points (PP) / time by
      10 percent in 2.00.CraftingAndValuation (synergizing with Tier 3
      Industrial x200 tool multipliers under LAW-35) OR grants a +2 bonus to
      Vocation crafting/fabrication checks (chosen at character creation).
    mechanics: >-
      Reduces item crafting and repair target Productivity Points (PP) / time by
      10 percent in 2.00.CraftingAndValuation (synergizing with Tier 3
      Industrial x200 tool multipliers under LAW-35) OR grants a +2 bonus to
      Vocation crafting/fabrication checks (chosen at character creation).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-hazard-conditioning
    name: Hazard Conditioning
    tier: Basic
    classification: Origin Trait
    description: >-
      Lungs, skin, and nerves acclimatized through years of sulfur exhaust,
      arc-welding glare, furnace heat, and deafening stamping-press thunder.
    desc: >-
      Lungs, skin, and nerves acclimatized through years of sulfur exhaust,
      arc-welding glare, furnace heat, and deafening stamping-press thunder.
    mechanic: >-
      +2 bonus to Fortitude (STA) Saving Throws against smoke, chemical fumes,
      and industrial heat or noise.
    mechanics: >-
      +2 bonus to Fortitude (STA) Saving Throws against smoke, chemical fumes,
      and industrial heat or noise.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-heavy-lifter
    name: Heavy Lifter
    tier: Basic
    classification: Origin Trait
    description: >-
      Conditioned core strength and practiced mechanical leverage honed by
      muscling hull plates, ore crates, and powered cargo rigs.
    desc: >-
      Conditioned core strength and practiced mechanical leverage honed by
      muscling hull plates, ore crates, and powered cargo rigs.
    mechanic: >-
      Counts as +1 higher Strength score for lifting, hauling, carrying
      capacity, and operating industrial exo-frames.
    mechanics: >-
      Counts as +1 higher Strength score for lifting, hauling, carrying
      capacity, and operating industrial exo-frames.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-machine-affinity
    name: Machine Affinity
    tier: Basic
    classification: Origin Trait
    description: >-
      Intuitive diagnostic rapport with engines, servos, and calibration
      tools—hearing a misaligned bearing before an alarm trips.
    desc: >-
      Intuitive diagnostic rapport with engines, servos, and calibration
      tools—hearing a misaligned bearing before an alarm trips.
    mechanic: >-
      +2 bonus to Technology (INT + WIS per LAW-17) checks and +1
      additional bonus whenever using Vocation Tool Kits (non-stacking with
      Mechanical Aptitude on the same Vocation check).
    mechanics: >-
      +2 bonus to Technology (INT + WIS per LAW-17) checks and +1
      additional bonus whenever using Vocation Tool Kits (non-stacking with
      Mechanical Aptitude on the same Vocation check).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-mechanical-aptitude
    name: Mechanical Aptitude
    tier: Basic
    classification: Origin Trait
    description: >-
      Natural hands-on talent for working with machines and heavy industrial
      technology, allowing the character to repair, modify, and operate complex
      plant equipment.
    desc: >-
      Natural hands-on talent for working with machines and heavy industrial
      technology, allowing the character to repair, modify, and operate complex
      plant equipment.
    mechanic: >-
      +1 bonus to Vocation (Mechanic), Vocation (Electrician), and Vocation
      (Engineer) (1.07.Mental.Vocation) skill checks (synergizing with Vocation
      (Engineer) Rank 6+ Synthetic and Construct Structure repair under LAW-12).
    mechanics: >-
      +1 bonus to Vocation (Mechanic), Vocation (Electrician), and Vocation
      (Engineer) (1.07.Mental.Vocation) skill checks (synergizing with Vocation
      (Engineer) Rank 6+ Synthetic and Construct Structure repair under LAW-12).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-physical-strength
    name: Physical Strength
    tier: Basic
    classification: Origin Trait
    description: >-
      Industrial work can be physically demanding, building above-average
      muscular power and endurance across years of foundry, mining, or dockyard
      labor.
    desc: >-
      Industrial work can be physically demanding, building above-average
      muscular power and endurance across years of foundry, mining, or dockyard
      labor.
    mechanic: +2 bonus to Might (STR) Saving Throws and raw Might / Strength checks.
    mechanics: +2 bonus to Might (STR) Saving Throws and raw Might / Strength checks.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-practicality
    name: Practicality
    tier: Basic
    classification: Origin Trait
    description: >-
      Focused on concrete, workable engineering solutions rather than abstract
      academic speculation or theoretical concepts.
    desc: >-
      Focused on concrete, workable engineering solutions rather than abstract
      academic speculation or theoretical concepts.
    mechanic: >-
      +2 bonus to Reason (INT) Saving Throws and analytical troubleshooting
      checks.
    mechanics: >-
      +2 bonus to Reason (INT) Saving Throws and analytical troubleshooting
      checks.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-problem-solving-skills
    name: Problem-Solving Skills
    tier: Basic
    classification: Origin Trait
    description: >-
      Excels at rapid problem-solving and clear-headed critical thinking when
      assembly lines jam, pressure valves spike, or structural supports buckle.
    desc: >-
      Excels at rapid problem-solving and clear-headed critical thinking when
      assembly lines jam, pressure valves spike, or structural supports buckle.
    mechanic: 'Once per day, reroll any one failed Mental Skill Check.'
    mechanics: 'Once per day, reroll any one failed Mental Skill Check.'
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-resourcefulness
    name: Resourcefulness
    tier: Basic
    classification: Origin Trait
    description: >-
      Accustomed to working with limited spare parts and finding creative
      shop-floor solutions to keep machines running.
    desc: >-
      Accustomed to working with limited spare parts and finding creative
      shop-floor solutions to keep machines running.
    mechanic: 'Once per day, roll any one Skill Check of choice at Advantage.'
    mechanics: 'Once per day, roll any one Skill Check of choice at Advantage.'
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-risk-taking
    name: Risk-Taking
    tier: Basic
    classification: Origin Trait
    description: >-
      Working daily alongside molten metal, high-pressure steam, and orbital
      cranes is dangerous, breeding bold nerve and willingness to take risks and
      face challenges head-on.
    desc: >-
      Working daily alongside molten metal, high-pressure steam, and orbital
      cranes is dangerous, breeding bold nerve and willingness to take risks and
      face challenges head-on.
    mechanic: >-
      Grants +1 to Maximum Karma Pool (stacking with Karmic Blessing up to the
      global LAW-19 Karma Ceiling in 1.01.Karma).
    mechanics: >-
      Grants +1 to Maximum Karma Pool (stacking with Karmic Blessing up to the
      global LAW-19 Karma Ceiling in 1.01.Karma).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-shift-endurance
    name: Shift Endurance
    tier: Basic
    classification: Origin Trait
    description: >-
      Hardened by grueling double shifts on round-the-clock foundry lines where
      exhaustion gets crewmates crushed.
    desc: >-
      Hardened by grueling double shifts on round-the-clock foundry lines where
      exhaustion gets crewmates crushed.
    mechanic: >-
      Roll Fortitude (STA) checks and Saving Throws against Fatigue from
      extended work shifts or sustained labor at Advantage.
    mechanics: >-
      Roll Fortitude (STA) checks and Saving Throws against Fatigue from
      extended work shifts or sustained labor at Advantage.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-specialized-knowledge
    name: Specialized Knowledge
    tier: Basic
    classification: Origin Trait
    description: >-
      Deep trade expertise cultivated in a signature industrial discipline such
      as structural engineering, metallurgy, chemical refining, or automated
      manufacturing.
    desc: >-
      Deep trade expertise cultivated in a signature industrial discipline such
      as structural engineering, metallurgy, chemical refining, or automated
      manufacturing.
    mechanic: >-
      +2 check bonus to one chosen Vocation specialty domain (applies
      immediately to checks within that industrial specialty and stacks with
      formal 1-SP Specialization Ranks unlocked at Base Vocation Rank 6+ per
      LAW-05).
    mechanics: >-
      +2 check bonus to one chosen Vocation specialty domain (applies
      immediately to checks within that industrial specialty and stacks with
      formal 1-SP Specialization Ranks unlocked at Base Vocation Rank 6+ per
      LAW-05).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-teamwork
    name: Teamwork
    tier: Basic
    classification: Origin Trait
    description: >-
      Industrial operations involve constant synchronized collaboration across
      shift crews to achieve common production goals safely.
    desc: >-
      Industrial operations involve constant synchronized collaboration across
      shift crews to achieve common production goals safely.
    mechanic: >-
      Grants +1 additional bonus whenever providing Aid Another bonuses to
      allies.
    mechanics: >-
      Grants +1 additional bonus whenever providing Aid Another bonuses to
      allies.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-union-solidarity
    name: Union Solidarity
    tier: Basic
    classification: Origin Trait
    description: >-
      Speaks the unmistakable shop-floor vernacular of calloused hands, earning
      rapid trust among dockworkers, mechanics, and guild crews across any port.
    desc: >-
      Speaks the unmistakable shop-floor vernacular of calloused hands, earning
      rapid trust among dockworkers, mechanics, and guild crews across any port.
    mechanic: >-
      +2 bonus to Social skill checks when interacting with working-class
      laborers, mechanics, and trade guild members.
    mechanics: >-
      +2 bonus to Social skill checks when interacting with working-class
      laborers, mechanics, and trade guild members.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
recommended_features:
  - Benefit (Equipment)
  - Computer Specialist
  - Coordinated Assist
  - Endurance
  - Gearhead
  - Master Craftsman
  - Potent Might
  - Skill Specialization (Vocation)
  - Stout
  - Tough
recommended_species:
  - Dwerg Human
  - Cyberform Human
  - Koda (Auluran Worker)
  - Mekan (Assimilation Unit)
  - Protocol (Task Automaton)
  - Scrap (Junkframe Synthetic)
  - Biomechanical Synthetic
  - Human (Base)
  - Digon (Gen-E)
  - Orll
  - Aquatican (Gen-E)
  - Argynt Human
  - Brae Human
  - Risakin (Giant Folk)
  - Kongi
  - Plasm
  - Sefalin
  - Android
  - Sentient Machine (Free Droid)
  - Swarm (Micro-Drone Synthetic)
  - Weti
recommended_factions:
  - The Mekan Collective
  - Incorporated Planetary Syndication (The Syndicate)
  - Technological Faction Template
  - Coalition of Independent Worlds
  - Corporate Faction Template
  - Impyrium Dominion
  - Dracon Dynasty
  - Kitin Collective (The Star Hive)
  - The Outworlds
  - Artificial Life Faction Template
  - Criminal Faction Template
  - Industrial Faction Template
  - Mercenary Faction Template
  - Military Faction Template
  - Mutant Faction Template
  - Planetary Faction Template
  - Post-apocalyptic Faction Template
  - Rebel Faction Template
  - Sentient Intelligence Faction Template
recommended_occupations:
  - Builder
  - Specialist
  - Citizen
  - Soldier
  - Merchant
  - Agent
keywords: >-
  forge-world, heavy-industry, smelting-plant, foundry, assembly-line,
  slag-vats, cranes, gantry-grid, smog-stack, strip-mining, hydraulics,
  pneumatics, machining, high-pressure-steam, industrial-robotics, tooling,
  hardhat, rust-and-iron
negative_keywords: >-
  pristine-natural-forest, serene-underwater-reef, gilded-royal-court,
  arcane-ley-line-sanctuary, untouched-wilderness, luxury-sunbathing-beach,
  zero-g-delicate-glass, pastoral-vineyard, fae-enchantment
description: >-
  Industrial worlds are developed systematically to exploit available mineral
  and energetic resources and are designed from bedrock to orbit for maximum
  throughput efficiency. Buildings and manufactories are often reinforced or
  mobile, with simple, utilitarian modular designs built to endure vibration,
  slag heat, and heavy cargo traffic. Most Industrial worlds operate under a
  starkly non-green operating philosophy that prioritizes output quotas and
  corporate or imperial profit margins over ecological preservation—forging
  inhabitants who are tough, practical, mechanically fluent, and fiercely loyal
  to their shift crews.
costs:
  cp: 0
  bp: 0
modifiers: []
---

# ***1.05.06. ORIGIN***

## ***INDUSTRIAL (+2 WS)***

* **Queue ID and Roster Classification:** Q-166 — BACKGROUND MODULE — CLEAN EDITION (Playable Planetary and Habitat Upbringing 06 of 11 in [operator/origins/](https://drive.google.com/drive/folders/1pdE0APVXM7OjVbBaekKhVGXtBm3GVWH1) within [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** Tangent SFRP v1.0/operator/origins/1.05.Industrial  
* **Breadcrumb and Symmetrical Background Authority (LAW-01 through LAW-43):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit), standalone visual authority [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit), creation pipeline [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit), and parent chapter hub [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (Q-160). Under **LAW-04 and RIP-005**, **Origin** forms one-third of the symmetrical **0-CP 3-Pillar Sociological Background** alongside [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit): granting **20 Society Skill Ranks (20 SR at 0 CP)** toward the **60-SR** background total (stacking across creation pillars up to the **Base Skill Rank 11 Cap**, with 1-SR Specializations unlocking at **Base Skill Rank 6+** per LAW-05), **2 Free Origin Traits (0 CP)** toward the **6 Free Background Traits** total (+1 CP per extra trait, subject to the Non-Stacking Same-Bonus and Max \+1 WS Guardrail), **Curated Recommended Features** (-1 CP discount: **2 CP instead of 3 CP**, minimum **1 CP** floor), and **\+2 WS** EUFT Origin Wealth Score modifier (+1 WS per 5-Rank Vocation stage per LAW-15; personal **TL 3 / ML 3** Operator default at 0 CP per LAW-32).  
* **Archive Provenance:** Synthesized 100% unabridged from Source A ([1.05.Industrial.md](https://drive.google.com/file/d/1fMLHdWGkluCT288PiL3GsiOSFcKQoV7N/view)) and Source B ([1.05 ORIGIN \- INDUSTRIAL](https://docs.google.com/document/d/1AI5IvhPo9JCw9O7PED9KDTJ_FCvxhQfsGo9O0CHhHsQ/edit) and [1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit)), synchronized with [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit).  
* **Focus Statement:** The complete foundry-world, orbital-shipyard, chemical-refinery, and automated-manufactory upbringing, Society Skill (20 SR at 0 CP across technical, engineering, and open Codex *Knowledge: Any* and *Vocation: Any* trades), Curated Recommended Feature (-1 CP discount), Unified 15-Option Origin Trait (2 Free at 0 CP), Forge-World Gazetteer (*Braken*, *Vulcanis*, *Vulcan*, and *Dwerg* / Orbital Shipbreaker Rings), EUFT Industrial and Exo-Loader Kit (+2 WS baseline), and 11-Polity Layer-2 Tri-Modal HI-FI Environmental Scenery module for **Industrial** worlds in **Tangent SF RP**.

# ***PART I — ALIGNMENT AND SUMMARY MATRIX***

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Forge-World Profile, Gazetteer, Society Skills and Recommended Features** | Source A (Sec. I) \+ Source B ([1.05 ORIGIN \- INDUSTRIAL](https://docs.google.com/document/d/1AI5IvhPo9JCw9O7PED9KDTJ_FCvxhQfsGo9O0CHhHsQ/edit)) \+ [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | \+2 WS; 20 SR Society Skills (Rank 11 Cap; LAW-44 WIS Perception Track on Technology; Knowledge: Physics, Science, or Any; Vocation: Any w/ LAW-12 and LAW-15); 10 Curated 1.08 Rec Features (-1 CP to 2 CP, min 1 CP); 10 Mapped [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) | Establishes foundry and manufacturing upbringing, Forge-World Gazetteer (Braken, Vulcanis, Vulcan, Dwerg Holds), Recommended Features (RIP-005), all 10 distinct industrial concepts, and 4 Persona Seeds. |
| **Part III — Unified 15-Trait Catalog and EUFT Foundry / Exo-Loader Kit** | Source A (6 Modernized Traits) \+ Source B (9 Codex Narrative Traits) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (LAW-02, LAW-03, LAW-13, LAW-19, LAW-35) | Select 2 Free Origin Traits (0 CP) from 15 Unified Options; \+1 CP per Extra Trait; LAW-05, LAW-19, Productivity Point (PP), and Non-Stacking Guardrails; 6-Row CR 10–30 Industrial Gear Table | Preserves 100% of all 15 Source A and Source B Industrial traits sequentially (1–15) alongside deterministic EUFT arc-welders, visors, CNC rigs, servo-arms, smelter carapaces, and exo-loaders. |
| **Part IV — Layer-2 Tri-Modal HI-FI Environmental Scenery Matrix (11 Polities)** | Source B ([1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit)) \+ Source A (Kitin Hatchery-Foundry) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (LAW-36–LAW-42) | 11 Major Polities (10 Core Factions \+ Kitin Collective) Modular Layer-2 (GUIDANCE PROMPT) Blocks | Pure Tangent CONTEXT, SETTING STYLE, PALETTE, and ATMOSPHERE / TOKENS across all 11 polities (state manufactories, lights-out clean-rooms, tectonic magma forges, zero-organic Mekan autofoundries), linked to [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). |

# ***PART II — PLANETARY PROFILE, SOCIETY SKILLS, RECOMMENDED FEATURES AND PLAYABLE ARCHETYPES***

## ***1\. EXECUTIVE SUMMARY, SOCIOLOGICAL PROFILE AND FORGE-WORLD GAZETTEER***

* **Origin Classification:** 06\. Industrial (Foundry Worlds, Orbital Shipyards, Chemical Refineries and Automated Manufacturing Hives)  
* **EUFT Starting Wealth Score Modifier: \+2 WS** (Manufacturing powerhouse baseline under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit): steady industrial wages, hazard-shift bonuses, union solidarity funds, and ready access to commercial hardware, stacking with \+1 WS per 5-Rank Vocation stage per LAW-15)  
* **Planetary Upbringing Overview:** Industrial worlds are developed systematically to exploit available mineral and energetic resources and are designed from bedrock to orbit for maximum throughput efficiency. Buildings and manufactories are often reinforced or mobile, with simple, utilitarian modular designs built to endure vibration, slag heat, and heavy cargo traffic. Most Industrial worlds operate under a starkly non-green operating philosophy that prioritizes output quotas and corporate or imperial profit margins over ecological preservation—forging inhabitants who are tough, practical, mechanically fluent, and fiercely loyal to their shift crews.  
* **Canonical Exemplar Forge Worlds and Manufacturing Enclaves (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)):  
  * **Braken** ([1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) and [1.04.Corporate](https://docs.google.com/document/d/1FGzrxBOHeg5L-s7r-bL1dsjOkhk9-WDEp0cc_G4PWcc/edit)): A soot-crowned heavy-industry and chemical-refinery powerhouse of continent-spanning stamping mills, fractionating towers, and fiercely organized dockyard trade unions operating at uniform **TL 3** industrial scale (LAW-35).  
  * **Vulcanis** ([1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit), [1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit), and [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit)): A tapped tectonic crucible world whose magma-fed planetary crust-forges, armored state tank-armories, and shielded geothermal plants turn out dreadnought hull plates and heavy siege walkers around the clock.  
  * **Vulcan and Autonomous Autofactory Hubs** ([1.03.Synthetics.Android](https://docs.google.com/document/d/1lZck65G_BzTMm-hE3wmFx6n--Tq81tRToyYs1kFmrRU/edit), [1.04.ArtificialLife](https://docs.google.com/document/d/1vE6CNDwu3UbxdnsNYF9F3eR-JUorRjJ_RJ0msOWXTvE/edit), and [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit)): Lights-out clean-room autofactories and the emancipated Synthetic industrial commonwealth of *Vulcan* (0 Synthetic Stigma locally; Narrative TL 4 / ML 0 context where Operators begin at personal **TL 3 / ML 3** at 0 CP per LAW-32, with optional *High Tech* \+10 CP to TL 4 and cap-exempt *Low Meta* \+10 CP per \-1 step refunds under LAW-34, and *Vocation: Engineer* Rank 6+ Structure repair per LAW-12).  
  * **Subterranean Dwerg Forge-Holds and Orbital Shipbreaker Yards** ([1.03.Humans.Dwerg](https://docs.google.com/document/d/1pmJtfGXuW_0r9KvXYZ_sX2A2YybEroiNpjr87wjJM8E/edit), [1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit), and [1.04.Technological](https://docs.google.com/document/d/19jGS6Gr_3b7VcIZDxoHBC4xGieZl4MRP48mY9NYIe4o/edit)): Deep-crust metallurgical holds, zero-G orbital drydocks, and canyon-deep starship reclamation graveyards cutting apart decommissioned cruisers into raw alloy and refurbished drives.

## ***2\. CANONICAL SOCIETY SKILLS (20 SR ALLOCATION AT 0 CP — RANK 11 CREATION CAP)***

Characters raised in an **Industrial** environment receive **20 Skill Ranks (SR)** at **0 CP** to distribute across the curated primary manufacturing skill pool and full Codex *Knowledge (Any)* and *Vocation (Any)* scope below ([1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)). While players commonly spread 1 to 5 SR per skill within this step for shop-floor breadth, ranks from Origin, Faction, Occupation, Species, Archetype, and 70-CP Customization stack freely up to the **Base Skill Rank 11 Character Creation Cap** ([1.01.PipelineCapabilities](https://docs.google.com/document/d/1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw/edit), LAW-05). Purchasing any 1-SR **Skill Specialization** (Ranks 1–10) requires **Base Skill Rank 6+ (Trained)** in the parent skill (LAW-05), practiced **Vocations** grant **\+1 WS per 5-Rank Stage** (LAW-15), and any Awakened **Metafocus Discipline Focus Ranks** remain capped at **2 x Personal ML** (LAW-15):

| Eligible Society Skill | Governing Attribute / Base | Industrial Upbringing Application |
| :---- | :---- | :---- |
| **Athletics** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) (Source A) | Strength (STR) or Agility (AGI) | Hauling heavy hull components, climbing refinery gantries and crane rigging, and muscling industrial exo-frames. |
| **Computers** ([1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)) (Source A) | Intellect (INT) | Programming CNC fabrication lines, diagnostic terminals, automated assembly arms, and smelter telemetry. |
| **Technology** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | **LAW-44 WIS Perception Track (WIS \+ Skill Rank \+ INT bonus/penalty)** | Diagnosing industrial automation, power-grid schematics, robotics, cybernetic hardware, and multi-TL machinery. |
| [**Knowledge (Physics) & Knowledge (Science) — or Knowledge: Any**](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit) | Intellect (INT) | Structural physics, thermodynamics, Material Science & Metallurgy, Nanotechnology, and chemical process theory (LAW-43), with full Codex eligibility across Knowledge (Any) (such as Business, Logistics, or Appraisal) tied to plant operations. |
| **Vocation (Engineer, Mechanic, Electrician — or Vocation: Any)** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) | Intellect (INT) or Wisdom (WIS) (+1 WS per 5-Rank stage per LAW-15) | Hands-on industrial trades including Engineer (unlocking Synthetic and Construct Structure repair at Rank 6+ against CR \= 15 \+ Area Damage per LAW-12), Mechanic, Electrician, Fabrication, Machinist, Welder, Miner, Salvager, Demolitionist, Foreman, and Security. |

## ***3\. CURATED ORIGIN RECOMMENDED FEATURES (-1 CP DISCOUNT: 2 CP INSTEAD OF 3 CP, MIN 1 CP FLOOR)***

Per **LAW-04** and **RIP-005**, selecting **Industrial** (as Primary or Secondary Origin) grants **\-1 CP Recommended Feature discount eligibility** across the curated [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) roster below—reducing standard 3-CP Features to **2 CP** and stacking with overlapping Species, Faction, or Occupation discounts down to a hard **1 CP minimum floor** (all standard 1.08 prerequisites apply; invasive cybernetic and bioware augmentations use straight CP plus mandatory EUFT Ꞓ/WS hardware cost per **LAW-13**):

1. 

| Recommended Feature | Source Module | Discounted Cost | Foundry, Shipyard and Heavy-Manufacturing Synergy |
| :---- | :---- | :---- | :---- |
| **Benefit (Equipment)** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | 2 CP (min 1 CP) | Grants \+4 effective Wealth Score per rank strictly for personal tools, protective rigs, and industrial hardware acquisition. |
| **Computer Specialist** (→ Digital Expert) | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | 2 CP (min 1 CP) | Accelerates CNC automation programming, industrial PLC overrides, and diagnostic terminal operations. |
| **Coordinated Assist** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | 2 CP (min 1 CP) | Synchronized shift-crew teamwork amplifying Aid Another support across fabrication, repair, and tactical drills. |
| **Endurance** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | 2 CP (min 1 CP) | Sustained Fortitude stamina across grueling double shifts, smelter heat, and heavy exo-loader operation. |
| **Gearhead** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | 2 CP (min 1 CP) | Natural mechanical fluency when diagnosing, jury-rigging, and tuning vehicles, walkers, and plant machinery. |
| **Master Craftsman** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | 2 CP (min 1 CP) | Boosts Productivity Point (PP) output and masterwork fabrication quality in [2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit). |
| **Potent Might** (→ Mighty Surge — Codex: Brawny) | [1.08.AbilityFeatures](https://docs.google.com/document/d/1A_Bnm1ysgoS7iDRv2WN9QmZKe-SZORuzn57ENEYg-QY/edit) | 2 CP (min 1 CP) | Reinforces Might (STR) Saving Throws, heavy lifting thresholds, and raw physical leverage on the foundry floor. |
| **Skill Specialization (Vocation)** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Dedicated specialist mastery in a signature industrial trade once the parent Vocation reaches Rank 6+ (LAW-05). |
| **Stout** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Stocky structural stability resisting bull-rush knockback, crane-swing impacts, and gantry vibrations. |
| **Tough** (DR 5 vs. Non-Lethal / Stun) | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | 2 CP (min 1 CP) | Grants DR 5 against Non-Lethal / Stun Vitality damage (00.02 and LAW-10), shrugging off concussive shop-floor jolts and fatigue. |
| **Open Engineering / Crafting / Heavy-Labor Slot** | [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | \-1 CP (min 1 CP) | Any 1 Engineering, Crafting, or Heavy-Labor Feature suited to the Operator's industrial homeworld (cybernetics use straight CP \+ Ꞓ/WS per LAW-13). |

## ***4\. TYPICAL PLAYABLE ARCHETYPES (ALL 10 CANONICAL CONCEPTS) AND LAYER-1 PERSONA SEEDS***

Uniting 100% of Source A ([1.05.Industrial.md](https://drive.google.com/file/d/1fMLHdWGkluCT288PiL3GsiOSFcKQoV7N/view)) and Source B ([1.05 ORIGIN \- INDUSTRIAL](https://docs.google.com/document/d/1AI5IvhPo9JCw9O7PED9KDTJ_FCvxhQfsGo9O0CHhHsQ/edit)) industrial rosters without merging distinct foundry and assembly roles (LAW-27), mapped to Optional 80-CP Suggested Archetype Guidance Packages (LAW-58) ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit); \+ 70 CP Customization, or 150 CP Concept-Driven Free-Build) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit):

2. **Foundry Worker** *(Source A)*: High-heat smelter, blast-furnace, and crucible operator pouring molten alloys and forging heavy hull plates amid city-sized furnaces — pairs with [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#21 *The Stalwart* / \#05 *The Brute*).  
3. **Factory Worker** *(Source A and Codex)*: Precision assembly-line, CNC fabrication, and automated-plant specialist keeping high-quota production cells calibrated and moving — pairs with [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) or [1.06.Citizen](https://docs.google.com/document/d/1gJ_gXlmyKmUCvF-vDRHaF4kPj85i393ZkuGpCcTTfcQ/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#81 *The Maker*).  
4. **Miner** *(Source A and Codex)*: Deep-crust extractor, plasma-drill operator, or strip-mine blaster pulling raw ore and volatile crystals from unforgiving planetary seams — pairs with [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) or [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#43 *The Prospector*).  
5. **Mecha Tech** *(Source A)*: Hangar and drydock specialist calibrating hydraulic actuators, armor plating, and fusion cores on industrial exo-loaders and war-frames — pairs with [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) or [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#85 *The Mechanic* / \#80 *The Machinist*).  
6. **Engineer** *(Source A and Codex)*: Structural, power-grid, metallurgical, or chemical systems architect designing refineries, starship hulls, and automated production lines — pairs with [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) or [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#78 *The Engineer*).  
7. **Union Organizer** *(Source A)*: Charismatic shop-floor advocate rallying shift crews, negotiating hazard pay, and coordinating dockyard strikes or resistance cells — pairs with [1.06.Representative](https://docs.google.com/document/d/18Th6c3uUK3GgElYQzU868Dfb7dGZlJufGZ9dAI0XBf0/edit) and [1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit) (\#51 *The Advocate* / \#69 *The Rebel*).  
8. **Demolitionist** *(Source A)*: Controlled-explosives expert clearing collapsed mine shafts, scuttling derelict hulls in orbital scrapyards, and breaching reinforced bulkheads — pairs with [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) or [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#07 *The Demolisher*).  
9. **Shift Foreman** *(Source A and Codex: Foreman)*: Veteran floor boss orchestrating multi-species work crews, quota schedules, heavy lifts, and emergency shutdown drills — pairs with [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) or [1.06.Citizen](https://docs.google.com/document/d/1gJ_gXlmyKmUCvF-vDRHaF4kPj85i393ZkuGpCcTTfcQ/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#06 *The Commander* / \#16 *The Overseer*).  
10. **Security Officer** *(Source A and Codex)*: Plant enforcer, union marshal, or corporate asset guard patrolling refineries, freight yards, and volatile storage vaults — pairs with [1.06.Agent](https://docs.google.com/document/d/1532u6XlW2cQF5h_abQM0N3PppHxp1Ow8DaH3y2w24-k/edit) or [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#10 *The Enforcer* / \#12 *The Guardian*).  
11. **Corporate Executive** *(Source A and Codex)*: Plant director, logistics comptroller, or guild factor managing supply chains, raw feedstock quotas, and export contracts from upper-gantry offices — pairs with [1.06.Representative](https://docs.google.com/document/d/18Th6c3uUK3GgElYQzU868Dfb7dGZlJufGZ9dAI0XBf0/edit) or [1.06.Citizen](https://docs.google.com/document/d/1gJ_gXlmyKmUCvF-vDRHaF4kPj85i393ZkuGpCcTTfcQ/edit) (*Corporate*) and [1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit) (\#58 *The Executive*).  
* **Composable Layer-1 (CONTENT PROMPT) Operator Persona Seeds (Paired at Runtime with Part IV and** [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)):  
  * **1\. Braken Refinery Union Foreman:** Broad-shouldered [1.03.Humans.Dwerg](https://docs.google.com/document/d/1pmJtfGXuW_0r9KvXYZ_sX2A2YybEroiNpjr87wjJM8E/edit)[1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) in soot-streaked hazard-yellow coveralls and refractory slag apron, wearing a flip-down auto-darkening welding visor and carrying a heavy magnetic torque-wrench over one shoulder.  
  * **2\. Vulcan Precision Autofactory Mecha-Tech:** Composed [1.03.Synthetics.Android](https://docs.google.com/document/d/1lZck65G_BzTMm-hE3wmFx6n--Tq81tRToyYs1kFmrRU/edit)[1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) in clean matte-white diagnostic jumpsuit with an articulated shoulder-mounted industrial servo-arm, forearm CNC telemetry slate, and micro-laser calibration probe.  
  * **3\. Vulcanis Crust-Forge Crucible Master:** Heat-tempered [1.03.Humans.Draconic](https://docs.google.com/document/d/1igjQi0uv36BUgOAjVBbH-NDlOXOhzNik2bxBoUS45T8/edit)[1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) clad in quenched-iron smelter heat-carapace with glowing thermal deflector seams, holding a plasma-lance slag cutter above molten crucible channels.  
  * **4\. Outworld Shipbreaker Demolition Rigger:** Agile [1.03.Synthetics.Scraps](https://docs.google.com/document/d/1eFd2KByj48KAikPZzlq-6CCA1OqyJiP9EFKtL_XgW1U/edit)[1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) in grease-stained salvage harness strapped with shaped bulkhead-cutting charges, magnetic grapple tethers, and a high-output plasma torch.

# ***PART III — UNIFIED NARRATIVE AND MECHANICAL ORIGIN TRAITS (ALL 15 CANONICAL OPTIONS) AND EUFT INDUSTRIAL KIT***

* **Selection and Non-Stacking Guardrail (**[1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) Sec. IV): Select **2 Origin Traits** at **0 CP** from the unified 15-trait catalog below (preserving 100% of all 6 modernized BASTION foundry traits from Source A and all 9 Codex Industrial heritage traits from Source B in sequential alphabetical order (1–15) per LAW-27). Additional Origin Traits (or interchangeable Occupation Traits) may be purchased for **1 CP each** during character creation. **Background Traits never double-stack numerical bonuses to the same Skill, Saving Throw, Initiative score, or Wealth Score**—for example, *Heavy Lifter* (+1 effective Strength for lifting, carry capacity, and exo-frame operation) and *Physical Strength* (+2 to Might checks and saves) govern distinct mechanical scopes, whereas if *Machine Affinity* (+1 with Vocation Tool Kits) and *Mechanical Aptitude* (+1 to Vocation: Mechanic, Electrician, and Engineer) apply to the same tool-assisted Vocation roll, only the single \+1 Background Trait bonus applies alongside the \+2 *Technology* bonus.

## ***1\. ADAPTABILITY (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** The ability to adapt to new environments, reconfigured assembly lines, and unexpected plant emergencies is second nature to an industrial character facing sudden obstacles.  
* **Canonical Mechanical Benefit:** **\+2 bonus to one chosen Skill Check** (may reassign the chosen skill daily after a Full Rest).

## ***2\. ASSEMBLY EFFICIENCY (SOURCE A)***

* **Narrative Upbringing:** Raised around relentless quota clocks and streamlined fabrication jigs, eliminating wasted motion at the workbench.  
* **Canonical Mechanical Benefit:** **Reduces item crafting and repair target Productivity Points (PP) / time by 10 percent** in [2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit) *(synergizing with Tier 3 Industrial x200 tool multipliers under LAW-35)* **OR grants a \+2 bonus to Vocation crafting/fabrication checks** *(chosen at character creation)*.

## ***3\. HAZARD CONDITIONING (SOURCE A)***

* **Narrative Upbringing:** Lungs, skin, and nerves acclimatized through years of sulfur exhaust, arc-welding glare, furnace heat, and deafening stamping-press thunder.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Fortitude (STA) Saving Throws against smoke, chemical fumes, and industrial heat or noise.**

## ***4\. HEAVY LIFTER (SOURCE A)***

* **Narrative Upbringing:** Conditioned core strength and practiced mechanical leverage honed by muscling hull plates, ore crates, and powered cargo rigs.  
* **Canonical Mechanical Benefit:** **Counts as \+1 higher Strength score for lifting, hauling, carrying capacity, and operating industrial exo-frames.**

## ***5\. MACHINE AFFINITY (SOURCE A)***

* **Narrative Upbringing:** Intuitive diagnostic rapport with engines, servos, and calibration tools—hearing a misaligned bearing before an alarm trips.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Technology** *(LAW-44 WIS Perception Track: WIS \+ Skill Rank \+ INT bonus/penalty)* **checks and \+1 additional bonus whenever using Vocation Tool Kits** *(non-stacking with Mechanical Aptitude on the same Vocation check)*.

## ***6\. MECHANICAL APTITUDE (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Natural hands-on talent for working with machines and heavy industrial technology, allowing the character to repair, modify, and operate complex plant equipment.  
* **Canonical Mechanical Benefit:** **\+1 bonus to Vocation (Mechanic), Vocation (Electrician), and Vocation (Engineer)** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) **skill checks** *(synergizing with Vocation (Engineer) Rank 6+ Synthetic and Construct Structure repair under LAW-12)*.

## ***7\. PHYSICAL STRENGTH (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Industrial work can be physically demanding, building above-average muscular power and endurance across years of foundry, mining, or dockyard labor.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Might (STR) Saving Throws and raw Might / Strength checks.**

## ***8\. PRACTICALITY (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Focused on concrete, workable engineering solutions rather than abstract academic speculation or theoretical concepts.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Reason (INT) Saving Throws and analytical troubleshooting checks.**

## ***9\. PROBLEM-SOLVING SKILLS (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Excels at rapid problem-solving and clear-headed critical thinking when assembly lines jam, pressure valves spike, or structural supports buckle.  
* **Canonical Mechanical Benefit:** **Once per day, reroll any one failed Mental Skill Check.**

## ***10\. RESOURCEFULNESS (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Accustomed to working with limited spare parts and finding creative shop-floor solutions to keep machines running.  
* **Canonical Mechanical Benefit:** **Once per day, roll any one Skill Check of choice at Advantage.**

## ***11\. RISK-TAKING (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Working daily alongside molten metal, high-pressure steam, and orbital cranes is dangerous, breeding bold nerve and willingness to take risks and face challenges head-on.  
* **Canonical Mechanical Benefit:** **Grants \+1 to Maximum Karma Pool** *(stacking with Karmic Blessing up to the global LAW-19 Karma Ceiling in* [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit)).

## ***12\. SHIFT ENDURANCE (SOURCE A)***

* **Narrative Upbringing:** Hardened by grueling double shifts on round-the-clock foundry lines where exhaustion gets crewmates crushed.  
* **Canonical Mechanical Benefit:** **Roll Fortitude (STA) checks and Saving Throws against Fatigue from extended work shifts or sustained labor at Advantage.**

## ***13\. SPECIALIZED KNOWLEDGE (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Deep trade expertise cultivated in a signature industrial discipline such as structural engineering, metallurgy, chemical refining, or automated manufacturing.  
* **Canonical Mechanical Benefit:** **\+2 check bonus to one chosen Vocation specialty domain** *(applies immediately to checks within that industrial specialty and stacks with formal 1-SR Specialization Ranks unlocked at Base Vocation Rank 6+ per LAW-05)*.

## ***14\. TEAMWORK (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Industrial operations involve constant synchronized collaboration across shift crews to achieve common production goals safely.  
* **Canonical Mechanical Benefit:** **Grants \+1 additional bonus whenever providing Aid Another bonuses to allies.**

## ***15\. UNION SOLIDARITY (SOURCE A)***

* **Narrative Upbringing:** Speaks the unmistakable shop-floor vernacular of calloused hands, earning rapid trust among dockworkers, mechanics, and guild crews across any port.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Social skill checks when interacting with working-class laborers, mechanics, and trade guild members.**

## ***16\. FOUNDRY, SHIPYARD AND EXO-LOADER EUFT EQUIPMENT REFERENCE ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), LAW-13 AND LAW-35)***

* *(With **\+2 WS** from the Industrial Origin stacking atop Occupation, Faction, and LAW-15 Vocation WS, many industrial Operators auto-acquire personal tools up to Starting WS at **0 liquid Credits (Ꞓ)** per* [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)*. Under **LAW-35**, TL 3 machinists suffer **0 unfamiliarity penalty** on rugged lower-TL tools and enjoy full **Tier 3 Industrial (x200)** PP output when fabricating **Clean Down-Tier (-1 TL)** gear at **\-5 CR** (25% Credit (Ꞓ) value, 0 Flaw), whereas hastily cobbled **Jury-Rigged** yard salvage drops **\-5 CR** with **Unreliable** on a Natural 2–3 on 2d10.)*

| Industrial / Foundry Asset | TL | Purchase CR | Exact EUFT Value | UDU / Scale and Operational Profile |
| :---- | :---- | :---- | :---- | :---- |
| **Arc-Welder and Multi-Spanner Fabrication Kit** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | CR 10 | 160 Ꞓ | 1 Socket; standard plasma-arc torch, torque-driver, and multimeter roll satisfying tool requirements for Vocation (Mechanic / Welder / Electrician) (TL 2 Clean Down-Tier heavy wrench and oxy-torch kit: CR 5 / 40 Ꞓ, 0 Flaw per LAW-35). |
| **Auto-Darkening Welding Visor and Particulate Respirator** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | CR 14 | 480 Ꞓ | 1 Socket; Base 15 (640 Ꞓ) x 0.75 (-1 CR); polarized arc-flash optics and sulfur-fume scrubber granting \+2 equipment bonus against flash-blindness and inhaled industrial fumes. |
| **Portable Structural Assay and CNC Diagnostic Rig** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | CR 16 | 832 Ꞓ | 1 Socket; Base 15 (640 Ꞓ) x 1.30 (+1 CR); ultrasonic weld-flaw scanner and PLC interface granting \+2 tool bonus to Vocation (Engineer) (including Rank 6+ Synthetic SP repair per LAW-12) and Technology (LAW-44). |
| **Industrial Servo-Arm or Neural Tool-Jack Implant** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | TL 3 | CR 19 | 1,920 Ꞓ | Base 20 (2,560 Ꞓ) x 0.75 (-1 CR); invasive articulated third work-arm (2 CP, 12 Torso Nodes) or direct machine-diagnostic jack (1 CP, 2 Head Nodes) carrying mandatory EUFT Ꞓ/WS hardware cost per LAW-13 (+2 to heavy rigging or PLC diagnostics). |
| **Smelter Heat-Carapace and Refractory Slag Apron** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | TL 3 | CR 20 | 2,560 Ꞓ | Wearable Domain (DR 11 \+ 10 MP thermal/slag deflector screen recharging 5 MP/round per LAW-02); Base 20 (2,560 Ꞓ); aluminized ceramic foundry rig resisting molten splash and radiant furnace heat (stacks \+1 DR per 5-point secondary layer per LAW-03). |
| **Bipedal Cargo and Shipbreaker Exo-Loader** ([2.00.Mecha.NauticalAndWalkers](https://docs.google.com/document/d/1kz9VmwOS-vnAjwM7Ah4Lj4D50BWpVz4Ypwa39S-v2Gc/edit)) | TL 3 | CR 30 | 40,960 Ꞓ | Large Industrial Walker (4 Mounts, 240 SP, DR 13); Base 30 (40,960 Ꞓ); hydraulic cargo claws (2d10 Kinetic/Concussive, \+4 effective frame STR; Jury-Rigged LAW-35 dockyard salvage loader: CR 25 / 10,240 Ꞓ, Unreliable on Natural 2–3). |

# ***PART IV — ORIGIN SCENERY: LAYER-2 TRI-MODAL HI-FI ENVIRONMENTAL GUIDANCE MATRIX (06. INDUSTRIAL — 11 POLITIES)***

* Per **LAW-42 (RIP-079)**, all static rendering engine tokens, camera/framing templates (FORM 1 through 6), and NEGATIVE PROMPT guardrails reside **exclusively** in [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). Combine **(Layer 1\)** (CONTENT PROMPT) (e.g., an Operator Persona Seed from Part II.4 or foundry/shipyard scene) \+ **(Layer 2\)** (GUIDANCE PROMPT) (the matching Polity x Industrial habitat block below, synchronized 100% with [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) Sec. VI.6 under LAW-36, LAW-37, LAW-39, and LAW-40) \+ **(Layer 3\)** (RENDERING PROMPT) from [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit):  
* **Origin Scenery Core Essence:** *Planet-spanning manufactories, orbital shipyards, mining, refineries, and heavy assembly.*

## ***1\. IMPYRIUM DOMINION ([1.04.IMPYRIUM.DOMINION](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit))***

* **CONTEXT:** Continent-scale state armories turning out armored walkers and siege hulls beneath vaulted ferrocrete arches, colossal civic monuments of labor-guild foundrymen wielding hammers, and blast furnaces the size of city blocks.  
* **SETTING STYLE:** Imperial State Manufactory, Monumental Heavy-Foundry World.  
* **PALETTE:** Soot Black, Blast-Furnace Orange, Forged Iron Grey, Burnished Brass.  
* **ATMOSPHERE / TOKENS:** Towering exhaust stacks, molten metal pours, civic labor monuments, overhead crane gantries, immense industrial scale.

## ***2\. INCORPORATED PLANETARY SYNDICATION ([1.04.SYNDICATE](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit))***

* **CONTEXT:** Horizon-spanning sterile white clean-room autofactories where thousands of articulated robotic arms assemble micro-cybernetics and starship modules in silent millisecond synchronization without a single human worker on the floor.  
* **SETTING STYLE:** Lights-Out Clean-Room Autofactory, High-Precision Corporate Fab.  
* **PALETTE:** Clean-Room White, Manipulator-Arm Safety Orange, Telemetry LED Cyan, Mirror Chrome.  
* **ATMOSPHERE / TOKENS:** Synchronized multi-axis robot arms, magnetic transfer tracks, micro-laser sparks, sterile glass galleries, relentless speed.

## ***3\. THE DRACON DYNASTY ([1.04.DRACONDYNASTY](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit))***

* **CONTEXT:** Planetary crust-forges channeling tapped tectonic magma rivers directly beneath titanic drop-hammers to temper starship prows and Dragoon battle-plate amidst showers of golden sparks and roaring bellows.  
* **SETTING STYLE:** Tectonic Magma Great-Forge, Dynastic Crucible Armory.  
* **PALETTE:** Molten Magma Red, Quenched Iron Black, Hammer-Spark Gold, Shimmering Heat-Haze.  
* **ATMOSPHERE / TOKENS:** Titanic power-anvils, channeled lava troughs, heavy hoist chains, rhythmic drop-hammers, searing radiant heat.

## ***4\. OUTWORLD ALLIANCES ([1.04.OUTWORLDS](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit))***

* **CONTEXT:** Canyon-deep ship-breaking graveyards stacked with hulls of decommissioned cruisers where heavy crawler-cranes hoist rusted drive sections amidst plasma-torch showers, grease slicks, and open-air parts auctions.  
* **SETTING STYLE:** Starship Breaker Graveyard, Heavy Salvage Reclamation Yard.  
* **PALETTE:** Oxidized Rust Orange, Hydraulic-Grease Black, Pale Desert Sky Blue, Raw Cut Steel.  
* **ATMOSPHERE / TOKENS:** Towering hull ribs, gantry cranes, plasma cutting arcs, stripped drive coils, industrial dismantling.

## ***5\. COALITION OF INDEPENDENT WORLDS ([1.04.COALITION](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit))***

* **CONTEXT:** A labyrinthine chemical-and-fuel refinery sprawl of fractionating towers, high-pressure pipeline catwalks, roaring burn-off flares, and venting steam where shift crews in oil-stained coveralls monitor gauges in acrid yellow haze.  
* **SETTING STYLE:** Frontier Fuel-Refinery Sprawl, Heavy Chemical-Processing Complex.  
* **PALETTE:** Hazard Yellow, Weathered Pipe Grey, Venting Steam White, Sulfurous Rust.  
* **ATMOSPHERE / TOKENS:** Tangled pipeline gantries, gas burn-off flares, hissing steam valves, grated steel catwalks, sulfur haze.

## ***6\. THE AULURAN CLANS ([1.04.AULURANCLANS](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit))***

* **CONTEXT:** Warm, humid bio-cultivation caverns lined with towering translucent gestation pods bubbling with emerald nutrient medium where living starship hulls, symbiotic chitin plate, and Biode war-frames are grown to maturity.  
* **SETTING STYLE:** Biomorphic Gestation Vat-Complex, Living-Tech Cultivation Cavern.  
* **PALETTE:** Nutrient-Vat Emerald, Bio-Membrane Rose, Translucent Sap Amber, Loam Umber.  
* **ATMOSPHERE / TOKENS:** Translucent growth vats, vascular feeder tubes, maturing bio-hulls, warm humid mist, rhythmic organic pulse.

## ***7\. ALTERIAN ENCLAVE ([1.04.AELDPROVIDENCE.ALTERIANENCLAVE](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit))***

* **CONTEXT:** Sunlit crystal-molding ateliers where levitating Aetherite focusing prisms weave coherent threads of golden light and harmonic sound into seamless, jointless starship spars and enchanted ceramic armor.  
* **SETTING STYLE:** Harmonic Crystal-Molding Atelier, Aether-Loom Artifice Hall.  
* **PALETTE:** Woven-Light Gold, Refracted Crystal Cyan, Polished Heartwood, Pearl White.  
* **ATMOSPHERE / TOKENS:** Coherent light-looms, levitating focusing prisms, harmonic standing waves, jointless artisan grace.

## ***8\. IMPYRIUM ASCENDANCY ([1.04.IMPYRIUM.ASCENDANCY](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit))***

* **CONTEXT:** Immaculate molecular-assembly bays where finished starship components and Psycholith frames rise smoothly out of shimmering silver picotech suspension baths guided by blue coherent-light arrays.  
* **SETTING STYLE:** Molecular Picotech Foundry, Smart-Matter Assembly Hall.  
* **PALETTE:** Liquid-Mercury Silver, Smart-Matter Neutral Grey, Psycholith White, Coherent Laser Blue.  
* **ATMOSPHERE / TOKENS:** Shimmering smart-matter baths, atomic laser lattices, rising seamless hulls, dustless precision.

## ***9\. ENTARI COMBINE ([1.04.ENTARICOMBINE](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit))***

* **CONTEXT:** Interconnected master-artisan guildhalls linked by sunlit sky-bridges where bespoke precision instruments, luxury star-yachts, and custom arms are crafted one masterpiece at a time alongside illuminated showcase galleries.  
* **SETTING STYLE:** Master-Artisan Guildhall Spire, Bespoke Precision Manufactory.  
* **PALETTE:** Warm Polished Hardwood, Burnished Brass, Golden Task-Lighting, Mirror-Polished Alloy.  
* **ATMOSPHERE / TOKENS:** Precision jeweler-lathes, masterwork workbenches, illuminated showcase vaults, zero-emission craft pride.

## ***10\. MEKAN COLLECTIVE ([1.04.MEKANCOLLECTIVE](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit))***

* **CONTEXT:** A planetoid-scale Autofoundry where the architecture itself is a single kinetic mechanism—interlocking magnetic gear-walls, multi-axis conveyor floors, polymatter extrusion looms, and thousands of synchronized assembly drones with zero organic lubricants or materials (LAW-39).  
* **SETTING STYLE:** Planetoid Autofoundry Mechanism, Kinetic Machine-Interior.  
* **PALETTE:** Matte Gunmetal, Bronze-Tinted Actuator Alloy, Calibration-Laser Red, Quenched Alloy void black, Dielectric Coolant Cyan.  
* **ATMOSPHERE / TOKENS:** Interlocking kinetic walls, magnetic conveyors, polymatter extruders, ceaseless synchronized motion.

## ***11\. KITIN COLLECTIVE — THE STAR HIVE ([1.04.KITINCOLLECTIVE](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit))***

* **CONTEXT:** A colossal Hatchery-Foundry where biological war-frames (Apex-Cutters and Koleo-Primes) are grown in vertical Proto-Flux gestation vats while Murex weavers graft Syndess pilot cores into living chitin chassis amidst rhythmic hydraulic pulses.  
* **SETTING STYLE:** Biomorphic Bio-Foundry, Accelerated Organogenesis Complex.  
* **PALETTE:** Glossy Obsidian, Vat Emerald, Arterial Green, Translucent Amber Resin.  
* **ATMOSPHERE / TOKENS:** Vertical gestation vats, vein-piping cranes, Syndess integration pods, living mecha hulls, biological steam.  
* **BASTION SOCRATIC CO-DESIGN PROMPT:**  
  1. **1\.** Did your Industrial Operator come up pouring slag on *Vulcanis*, running union refinery shifts on *Braken*, calibrating clean-room frames on *Vulcan*, or cutting cruiser hulls in an Outworld breaker yard—and how did you invest their **20 SR** across *Vocation (Engineer / Mechanic / Electrician)*, *Computers*, and *Technology and Knowledge (Physics / Science)*?  
  2. **2\.** *What industrial disaster, wildcat strike, corporate patent lock, or salvage windfall pushed them from the shop floor into an Operator crew?*
