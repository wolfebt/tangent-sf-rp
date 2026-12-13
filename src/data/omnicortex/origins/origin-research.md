---
id: origin-research
v6_id: origin_research
queue_id: Q-169
name: Research
category: origins
habitat: Science & Laboratory
ws_modifier: 2
wealth_modifier: +2 WS
economic_context: >-
  High-tech academic and laboratory enclave prosperity under
  1.01.StartingWealthAndMeta and 2.00.WealthAndLiquidity: lucrative corporate
  R&D budgets, university fellowships, patent royalties, state science grants,
  and specialized instrumentation access, stacking with +1 WS per 5-Rank
  Vocation stage per LAW-15
overview: >-
  A Research complex, station, or world is dedicated from its charter to the
  pursuit of empirical knowledge and the systematic scientific investigation of
  specialized phenomena. Depending on the subject studied and institutional
  resources, structures range from rugged prefabricated or mobile xeno-survey
  camps on uncharted moons to planet-spanning university campuses, zero-G
  containment rings, and sprawling subterranean laboratory complexes. Citizens
  raised in Research enclaves absorb peer-review rigor, statistical literacy,
  containment discipline, and mainframe fluency as everyday habits, frequently
  entering 1.06.Scholar or 1.06.Specialist careers.
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
society_skills: &ref_0
  - Academics
  - Computers
  - Alertness
  - Knowledge (Investigation)
  - Medicine
  - Knowledge (Physics)
  - Knowledge (Science)
  - Technology
  - Mental (Any)
recommended_skills: *ref_0
archetypes:
  - The Biologist
  - The Theoretician
  - The Archivist
  - The Technician
  - The Security Officer
traits:
  - Adaptability
  - Analytical Mind
  - Analytical Thinking
  - Attention to Detail
  - Collaboration
  - Curiosity
  - Data Synthesis
  - Intellectualism
  - Laboratory Safety
  - Methodical
  - Peer Network
  - Persistence
  - Problem-Solving
  - Studious
  - Tech Savant
traits_detail:
  - id: trait-adaptability
    name: Adaptability
    tier: Basic
    classification: Origin Trait
    description: >-
      The ability to adapt to unfamiliar environments, pivot hypotheses, and
      adjust to unexpected experimental obstacles is vital for a researcher
      confronting the unknown.
    desc: >-
      The ability to adapt to unfamiliar environments, pivot hypotheses, and
      adjust to unexpected experimental obstacles is vital for a researcher
      confronting the unknown.
    mechanic: >-
      +2 bonus to one specific Skill Check of choice; may reassign the chosen
      skill daily after a Full Rest (non-stacking if assigned to a skill already
      boosted by another Background Trait).
    mechanics: >-
      +2 bonus to one specific Skill Check of choice; may reassign the chosen
      skill daily after a Full Rest (non-stacking if assigned to a skill already
      boosted by another Background Trait).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-analytical-mind
    name: Analytical Mind
    tier: Basic
    classification: Origin Trait
    description: >-
      Conditioned by rigorous peer review to re-examine flawed assumptions and
      isolate the missing variable when a forensic or scientific inquiry stalls.
    desc: >-
      Conditioned by rigorous peer review to re-examine flawed assumptions and
      isolate the missing variable when a forensic or scientific inquiry stalls.
    mechanic: >-
      Once per day, reroll a failed Knowledge (Investigation) or Knowledge
      (Science) check (a single failed check may only be rerolled once; pairs
      with Problem-Solving as a separate daily reroll on another check).
    mechanics: >-
      Once per day, reroll a failed Knowledge (Investigation) or Knowledge
      (Science) check (a single failed check may only be rerolled once; pairs
      with Problem-Solving as a separate daily reroll on another check).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-analytical-thinking
    name: Analytical Thinking
    tier: Basic
    classification: Origin Trait
    description: >-
      Skilled at analyzing dense empirical data, drawing sound conclusions, and
      identifying subtle statistical patterns and trends in complex information.
    desc: >-
      Skilled at analyzing dense empirical data, drawing sound conclusions, and
      identifying subtle statistical patterns and trends in complex information.
    mechanic: >-
      +2 bonus to Reason (Intellect) Saving Throws and raw Intellect analytical
      deduction checks.
    mechanics: >-
      +2 bonus to Reason (Intellect) Saving Throws and raw Intellect analytical
      deduction checks.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-attention-to-detail
    name: Attention to Detail
    tier: Basic
    classification: Origin Trait
    description: >-
      Possesses a keen eye for detail and small nuances in experimental data,
      ensuring observations and measurements remain meticulous, accurate, and
      precise.
    desc: >-
      Possesses a keen eye for detail and small nuances in experimental data,
      ensuring observations and measurements remain meticulous, accurate, and
      precise.
    mechanic: >-
      +2 bonus to Alertness checks (1.01.Perception, governed by INT + WIS per
      LAW-17).
    mechanics: >-
      +2 bonus to Alertness checks (1.01.Perception, governed by INT + WIS per
      LAW-17).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-collaboration
    name: Collaboration
    tier: Basic
    classification: Origin Trait
    description: >-
      Accustomed to working effectively with fellow researchers and
      non-specialists alike, communicating complex findings clearly to achieve
      common goals.
    desc: >-
      Accustomed to working effectively with fellow researchers and
      non-specialists alike, communicating complex findings clearly to achieve
      common goals.
    mechanic: >-
      Grants +1 additional bonus to Aid Another bonuses both received from
      allies and granted to allies.
    mechanics: >-
      Grants +1 additional bonus to Aid Another bonuses both received from
      allies and granted to allies.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-curiosity
    name: Curiosity
    tier: Basic
    classification: Origin Trait
    description: >-
      Driven by a natural scientific curiosity about the cosmos to explore and
      catalog uncharted phenomena, ecosystems, and relics.
    desc: >-
      Driven by a natural scientific curiosity about the cosmos to explore and
      catalog uncharted phenomena, ecosystems, and relics.
    mechanic: >-
      Regain 1 spent Karma Point on the first encounter each session when
      dealing with something genuinely novel—such as an uncataloged creature,
      uncharted location, anomaly, or unfamiliar technology (up to the
      character's Maximum KP ceiling per 1.01.Karma and LAW-19).
    mechanics: >-
      Regain 1 spent Karma Point on the first encounter each session when
      dealing with something genuinely novel—such as an uncataloged creature,
      uncharted location, anomaly, or unfamiliar technology (up to the
      character's Maximum KP ceiling per 1.01.Karma and LAW-19).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-data-synthesis
    name: Data Synthesis
    tier: Basic
    classification: Origin Trait
    description: >-
      Raised navigating vast university stacks, holo-archives, and indexed
      scientific journals at speed.
    desc: >-
      Raised navigating vast university stacks, holo-archives, and indexed
      scientific journals at speed.
    mechanic: >-
      Roll standalone Academics (Research / Archivist) checks made inside
      libraries, archives, or data networks at Advantage (1.07.Mental.Core).
    mechanics: >-
      Roll standalone Academics (Research / Archivist) checks made inside
      libraries, archives, or data networks at Advantage (1.07.Mental.Core).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-intellectualism
    name: Intellectualism
    tier: Basic
    classification: Origin Trait
    description: >-
      Knowledgeable and formally educated, possessing high-level academic
      training and deep theoretical expertise in a specialized field of study.
    desc: >-
      Knowledgeable and formally educated, possessing high-level academic
      training and deep theoretical expertise in a specialized field of study.
    mechanic: >-
      +2 bonus to standalone Academics checks and +2 check bonus to one chosen
      Mental Skill Specialization (1-SP Specialization Ranks unlock at Base
      Skill Rank 6+ per LAW-05; non-stacking with Adaptability, Studious, or
      Tech Savant on the same roll).
    mechanics: >-
      +2 bonus to standalone Academics checks and +2 check bonus to one chosen
      Mental Skill Specialization (1-SP Specialization Ranks unlock at Base
      Skill Rank 6+ per LAW-05; non-stacking with Adaptability, Studious, or
      Tech Savant on the same roll).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-laboratory-safety
    name: Laboratory Safety
    tier: Basic
    classification: Origin Trait
    description: >-
      Drilled from youth in clean-room containment protocols, blast-baffle
      shielding, and volatile reagent or pathogen handling.
    desc: >-
      Drilled from youth in clean-room containment protocols, blast-baffle
      shielding, and volatile reagent or pathogen handling.
    mechanic: >-
      Grants a +4 bonus to prototyping and laboratory checks made to avoid or
      mitigate chemical, biological, or technological mishaps.
    mechanics: >-
      Grants a +4 bonus to prototyping and laboratory checks made to avoid or
      mitigate chemical, biological, or technological mishaps.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-methodical
    name: Methodical
    tier: Basic
    classification: Origin Trait
    description: >-
      Patient, unhurried precision that yields superior accuracy whenever time
      permits careful calibration.
    desc: >-
      Patient, unhurried precision that yields superior accuracy whenever time
      permits careful calibration.
    mechanic: >-
      Increases the bonus gained from Meticulous time investment on skill checks
      by +1 per step (1.07.Mechanics.TimeAndFocus).
    mechanics: >-
      Increases the bonus gained from Meticulous time investment on skill checks
      by +1 per step (1.07.Mechanics.TimeAndFocus).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-peer-network
    name: Peer Network
    tier: Basic
    classification: Origin Trait
    description: >-
      Connected to an interstellar web of former classmates, faculty chairs,
      journal editors, and clinic directors willing to take a colleague's call.
    desc: >-
      Connected to an interstellar web of former classmates, faculty chairs,
      journal editors, and clinic directors willing to take a colleague's call.
    mechanic: >-
      Roll Gather Information (Diplomacy or Academics) checks within academic,
      scientific, or medical communities at Advantage.
    mechanics: >-
      Roll Gather Information (Diplomacy or Academics) checks within academic,
      scientific, or medical communities at Advantage.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-persistence
    name: Persistence
    tier: Basic
    classification: Origin Trait
    description: >-
      Tenacious in the pursuit of knowledge and discovery—refusing to give up
      easily and willing to invest the time and effort required after
      ninety-nine failed trials.
    desc: >-
      Tenacious in the pursuit of knowledge and discovery—refusing to give up
      easily and willing to invest the time and effort required after
      ninety-nine failed trials.
    mechanic: >-
      Grants +1 to Maximum Karma Pool (governed by the LAW-19 Maximum KP ceiling
      in 1.01.Karma).
    mechanics: >-
      Grants +1 to Maximum Karma Pool (governed by the LAW-19 Maximum KP ceiling
      in 1.01.Karma).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-problem-solving
    name: Problem-Solving
    tier: Basic
    classification: Origin Trait
    description: >-
      Adept at thinking creatively around experimental obstacles and devising
      innovative solutions to technical or analytical challenges.
    desc: >-
      Adept at thinking creatively around experimental obstacles and devising
      innovative solutions to technical or analytical challenges.
    mechanic: >-
      Once per day, reroll a failed Mental Skill Check (a single failed check
      may only be rerolled once).
    mechanics: >-
      Once per day, reroll a failed Mental Skill Check (a single failed check
      may only be rerolled once).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-studious
    name: Studious
    tier: Basic
    classification: Origin Trait
    description: >-
      Gained deep, systematic mastery over a specialized subject through years
      of diligent monograph research.
    desc: >-
      Gained deep, systematic mastery over a specialized subject through years
      of diligent monograph research.
    mechanic: >-
      +2 bonus to one Knowledge skill of choice (1.07.Mental.Knowledge)
      (non-stacking with Tech Savant if Knowledge: Technology is chosen).
    mechanics: >-
      +2 bonus to one Knowledge skill of choice (1.07.Mental.Knowledge)
      (non-stacking with Tech Savant if Knowledge: Technology is chosen).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-tech-savant
    name: Tech Savant
    tier: Basic
    classification: Origin Trait
    description: >-
      Grew up surrounded by diagnostic terminals, sensor arrays, and prototype
      hardware before ever leaving the campus habitat.
    desc: >-
      Grew up surrounded by diagnostic terminals, sensor arrays, and prototype
      hardware before ever leaving the campus habitat.
    mechanic: >-
      +2 bonus to Computers checks and +2 bonus to Technology checks
      (Knowledge: Technology governed by INT + WIS per LAW-17).
    mechanics: >-
      +2 bonus to Computers checks and +2 bonus to Technology checks
      (Knowledge: Technology governed by INT + WIS per LAW-17).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
recommended_features:
  - Analytical Sense
  - Computer Specialist
  - Educated
  - Eidetic Memory
  - Insightful Reason
  - Investigator
  - Lightning Calculator
  - Logical
  - Researcher / Scholar
  - Technologist
recommended_species:
  - Sigal
  - Alterian
  - Nian Human
  - Intellect Construct (Pure AI)
  - Android
  - Manelli (Cerebral Expression)
  - Prokos (Auluran Biform)
  - Impyrium Psion (Gen-E)
  - Gen-E (Base Engineered Human)
  - Swarm (Micro-Drone Synthetic)
  - Dar (Auluran Hunter)
  - Aquatican (Gen-E)
  - Chimera (Gen-E)
  - Davae (Gen-E)
  - Janissary (Gen-E)
  - Cyberform Human
  - Danai (Davae Hybrid)
  - Varen (Gatekeeper)
  - Kizin
  - Mondi
  - Ila (Progenitor Archon)
  - Sefalin
  - Aetherion (Progenitor Construct)
  - Biomechanical Synthetic
  - Eidolon (Aetherion Specialist)
  - Mekan (Assimilation Unit)
  - Protocol (Task Automaton)
  - Shell (Transferred Organic)
  - Skin (Infiltrator Synthetic)
recommended_factions:
  - The Ascendancy
  - Technological Faction Template
  - The Mekan Collective
  - Sentient Intelligence Faction Template
  - Genetic Engineering Faction Template
  - The Alterian Enclave
  - Aeld Providence
  - Kitin Collective (The Star Hive)
  - Radiant Impyrium
  - Incorporated Planetary Syndication (The Syndicate)
  - Alien Faction Template
  - Artificial Life Faction Template
  - Cosmic Horror Faction Template
  - Space Exploration Faction Template
  - Space Religion Faction Template
  - Supernatural Faction Template
recommended_occupations:
  - Scholar
  - Specialist
  - Builder
  - Agent
  - Scout
  - Representative
keywords: >-
  research-facility, cleanroom-laboratory, supercomputer-array,
  particle-accelerator, observational-dome, genetic-sequencing,
  quantum-analysis, test-chambers, data-servers, scientific-method,
  academic-archive, prototyping, telemetry, whiteboard-hypotheses
negative_keywords: >-
  anti-intellectualism, feudal-superstition, primitive-mud-hut,
  unregulated-street-riot, lawless-mercenary-den, slag-heavy-smelting,
  decadent-carefree-party, trench-mud-war
description: >-
  A Research complex, station, or world is dedicated from its charter to the
  pursuit of empirical knowledge and the systematic scientific investigation of
  specialized phenomena. Depending on the subject studied and institutional
  resources, structures range from rugged prefabricated or mobile xeno-survey
  camps on uncharted moons to planet-spanning university campuses, zero-G
  containment rings, and sprawling subterranean laboratory complexes. Citizens
  raised in Research enclaves absorb peer-review rigor, statistical literacy,
  containment discipline, and mainframe fluency as everyday habits, frequently
  entering 1.06.Scholar or 1.06.Specialist careers.
costs:
  cp: 0
  bp: 0
modifiers: []
---

# ***1.05.09. ORIGIN***

## ***RESEARCH (+2 WS)***

* **Queue ID and Roster Classification:** Q-169 — BACKGROUND MODULE — CLEAN EDITION (Playable Planetary and Habitat Upbringing 09 of 11 in [operator/origins/](https://drive.google.com/drive/folders/1pdE0APVXM7OjVbBaekKhVGXtBm3GVWH1) within [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** Tangent SFRP v1.0/operator/origins/1.05.Research  
* **Breadcrumb and Symmetrical Background Authority (LAW-01 through LAW-42):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit), standalone visual authority [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit), creation pipeline [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit), and parent chapter hub [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (Q-160). Under **LAW-04 and RIP-005**, **Origin** forms one-third of the symmetrical **0-CP 3-Pillar Sociological Background** alongside [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit): granting **20 Society Skill Ranks (20 SR at 0 CP)** toward the **60-SR** background total (stacking across creation pillars up to the **Base Skill Rank 11 Cap**, with 1-SR Specializations unlocking at **Base Skill Rank 6+** per LAW-05), **2 Free Origin Traits (0 CP)** toward the **6 Free Background Traits** total (+1 CP per extra trait, subject to the Non-Stacking Same-Bonus and Max \+1 WS Guardrail), **Curated Recommended Features** (-1 CP discount: **2 CP instead of 3 CP**, minimum **1 CP** floor), and **\+2 WS** EUFT Origin Wealth Score modifier (+1 WS per 5-Rank Vocation stage per LAW-15; personal **TL 3 / ML 3** Operator default at 0 CP per LAW-32).  
* **Archive Provenance:** Synthesized 100% unabridged from Source A ([1.05.Research.md](https://drive.google.com/file/d/1H1jz8vIw8xan9GaU9ACxltfVIfZw9GOd/view)) and Source B ([1.05 ORIGIN \- RESEARCH](https://docs.google.com/document/d/1yd8VdHZspY5jDJrW_i9wJ00S4ydUoRR2u6dwlAZYgeM/edit) and [1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit)), synchronized with [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit).  
* **Focus Statement:** The complete university-world, deep-space observatory, xeno-survey camp, archeotech dig, and black-site laboratory upbringing, Society Skill (20 SR at 0 CP across standalone Core Mental Skill *Academics*, *Computers*, *Alertness*, *Knowledge* disciplines, and open Codex *Mental: Any* study), Curated Recommended Feature (-1 CP discount), Unified 15-Option Origin Trait (2 Free at 0 CP), Research-World Gazetteer (*New Aurelia*, *Seventh-Reach*, *Altheria*, *Bastion Atheneum*, and Orbital Black-Sites), EUFT Laboratory and Survey Kit (+2 WS grant baseline), and 11-Polity Layer-2 Tri-Modal HI-FI Environmental Scenery module for **Research** worlds in **Tangent SF RP**.

# ***PART I — ALIGNMENT AND SUMMARY MATRIX***

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Research-World Profile, Gazetteer, Society Skills and Recommended Features** | Source A (Sec. I) \+ Source B ([1.05 ORIGIN \- RESEARCH](https://docs.google.com/document/d/1yd8VdHZspY5jDJrW_i9wJ00S4ydUoRR2u6dwlAZYgeM/edit)) \+ [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | \+2 WS; 20 SR Society Skills (Rank 11 Cap; standalone Core Mental Skill Academics; LAW-44 WIS Perception Track on Alertness and Technology; standalone Medicine per LAW-21; Mental: Any w/ LAW-12 and LAW-15); 10 Curated 1.08 Rec Features (-1 CP to 2 CP, min 1 CP); 10 Mapped [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) | Establishes campus/lab upbringing, Research-World Gazetteer (New Aurelia, Seventh-Reach, Altheria, Bastion Atheneum, Black-Sites), Recommended Features (RIP-005), all 10 distinct scientific concepts, and 4 Persona Seeds. |
| **Part III — Unified 15-Trait Catalog and EUFT Laboratory / Survey Kit** | Source A (6 Modernized Traits) \+ Source B (9 Codex Narrative Traits) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (LAW-02, LAW-03, LAW-13, LAW-19, LAW-21, LAW-35) | Select 2 Free Origin Traits (0 CP) from 15 Unified Options; \+1 CP per Extra Trait; LAW-05 Intellectualism, LAW-44 Attention to Detail and Tech Savant, LAW-19 Persistence, TimeAndFocus Methodical, and Non-Stacking Guardrails; 6-Row CR 12–34 Laboratory Gear Table | Preserves 100% of all 15 Source A and Source B Research traits sequentially (1–15) alongside deterministic EUFT assay kits, archival slates, med-rigs, neural co-processors, hazmat suits, and mobile lab modules. |
| **Part IV — Layer-2 Tri-Modal HI-FI Environmental Scenery Matrix (11 Polities)** | Source B ([1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit) — 09\. RESEARCH) \+ Source A (Kitin Genomatrix Lab) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (LAW-36–LAW-42) | 11 Major Polities (10 Core Factions \+ Kitin Collective) Modular Layer-2 (GUIDANCE PROMPT) Blocks | Pure Tangent CONTEXT, SETTING STYLE, PALETTE, and ATMOSPHERE / TOKENS across all 11 polities (secular Imperial archeotech vaults, corporate R\&D black-sites, royal xenobiology halls, celestial orreries, quantum mainframes), linked to [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). |

# ***PART II — PLANETARY PROFILE, SOCIETY SKILLS, RECOMMENDED FEATURES AND PLAYABLE ARCHETYPES***

## ***1\. EXECUTIVE SUMMARY, SOCIOLOGICAL PROFILE AND RESEARCH-WORLD GAZETTEER***

* **Origin Classification:** 09\. Research *(University Worlds, Deep-Space Observatories, Xeno-Survey Field Camps, Archeotech Excavations and Classified Black-Site Laboratories)*  
* **EUFT Starting Wealth Score Modifier: \+2 WS** (High-tech academic and laboratory enclave prosperity under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit): lucrative corporate R\&D budgets, university fellowships, patent royalties, state science grants, and specialized instrumentation access, stacking with \+1 WS per 5-Rank Vocation stage per LAW-15)  
* **Planetary Upbringing Overview:** A **Research** complex, station, or world is dedicated from its charter to the pursuit of empirical knowledge and the systematic scientific investigation of specialized phenomena. Depending on the subject studied and institutional resources, structures range from rugged prefabricated or mobile xeno-survey camps on uncharted moons to planet-spanning university campuses, zero-G containment rings, and sprawling subterranean laboratory complexes. Citizens raised in Research enclaves absorb peer-review rigor, statistical literacy, containment discipline, and mainframe fluency as everyday habits, frequently entering [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) or [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) careers.  
* **Canonical Exemplar Research Worlds and Scientific Enclaves (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)**):**  
  * **New Aurelia and Seventh-Reach Innovation Campuses** ([1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) and [1.04.Technological](https://docs.google.com/document/d/19jGS6Gr_3b7VcIZDxoHBC4xGieZl4MRP48mY9NYIe4o/edit)): Gleaming open-atrium research worlds where Baseline Human savants, prominent [1.03.Humans.ImpyriumPsion](https://docs.google.com/document/d/1yFOVpEJWxmOQY6iXmc1Nqr0Fehju0aKH8I6a6NIVKXk/edit) theorists (LAW-40), and [1.03.Synthetics.IntellectConstruct](https://docs.google.com/document/d/1s65yN772JKpSytkNqLg1ykffAQZ5vLdtm9g3NDV-XKA/edit) sub-minds advance *TL 4* particle physics and Psycholith resonance *(Operators begin at personal **TL 3 / ML 3** at 0 CP per LAW-32, with optional **High Tech** \+10 CP to TL 4 and cap-exempt **Low Meta** \+10 CP/+20 CP Choice-Bank calibration per LAW-34)*.  
  * **Altheria Celestial Orreries and Arcane-Physics Conservatories** ([1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) and [1.03.Aeld.Alterian](https://docs.google.com/document/d/1mb92HVgtL3Ssl_gdeRhdQ7AblfDp20NZDhKM1UFqEsI/edit)): Vaulted crystal-and-silver observatories charting deep-space ley-currents, dimensional geometry, and stellar drift across centuries-long longitudinal studies.  
  * **Bastion Atheneum and Sanctuary Xeno-Archives** ([1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit)): Neutral interstellar archival nodes and non-invasive xenology museums preserving endangered languages, Precursor stelae, and treaty-shared scientific monographs (LAW-39).  
  * **Orbital R\&D Black-Sites and Genomatrix Sanctums** ([1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit), [1.04.GeneticEngineering](https://docs.google.com/document/d/1HJKqIwyTlyqhSrW7MBwDT--6y1XbGMasOUoduuKQCHQ/edit), [1.04.SentientIntelligence](https://docs.google.com/document/d/1wUTvG-XovAP2PXegLG9x43w_2c8CJVLTUzdpIPRp7sM/edit), and [1.03.Kitin.Manelli](https://docs.google.com/document/d/1HiCjPprZmtlP1D2eCzyLqG9vO8YfpuiAdgEmest5uu8/edit)): High-security zero-G corporate containment rings, rogue-moon quantum simulation vaults, secular Imperial archeotech digs (LAW-37), and *Manelli* embryonic steering laboratories.

## ***2\. CANONICAL SOCIETY SKILLS (20 SR ALLOCATION AT 0 CP — RANK 11 CREATION CAP)***

Characters raised in a **Research** environment receive **20 Skill Points (SR)** at **0 CP** to distribute across the curated primary laboratory/campus skill pool and full Codex *Mental (Any)* category scope below ([1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)). While players commonly spread 1 to 5 SR per skill within this step for interdisciplinary breadth, ranks from Origin, Faction, Occupation, Species, Archetype, and 70-CP Customization stack freely up to the **Base Skill Rank 11 Character Creation Cap** ([1.01.PipelineCapabilities](https://docs.google.com/document/d/1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw/edit), LAW-05). Purchasing any 1-SR **Skill Specialization** (Ranks 1–10, such as *Research* under standalone *Academics* or *First Aid* under standalone *Medicine*) requires **Base Skill Rank 6+ (Trained)** in the parent skill (LAW-05), practiced **Vocations** grant **\+1 WS per 5-Rank Stage** (LAW-15), and any Awakened **Metafocus Discipline Focus Ranks** remain capped at **2 x Personal ML** (LAW-15):

| Eligible Society Skill | Governing Attribute / Base | Research Upbringing Application |
| :---- | :---- | :---- |
| **Academics***(standalone Core Mental Skill)* ([1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)) | Intellect (INT) | Archival methodology, literature synthesis, statistical modeling, peer-reviewed publishing, and institutional administration (Research / Archivist spec at Rank 6+). |
| **Computers** ([1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)) | Intellect (INT) | Operating research mainframes, running quantum simulation clusters, compiling telemetry datasets, and securing laboratory networks. |
| **Alertness** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)) | **LAW-44 WIS Perception Track (WIS \+ Skill Rank \+ INT bonus/penalty)** | Spotting minute experimental anomalies, containment pressure drops, specimen behavior shifts, and clean-room hazards. |
| **Knowledge (Investigation)** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit)) | Intellect (INT) | Forensic trace analysis, empirical hypothesis testing, root-cause diagnostics, and xeno-archaeological survey deduction. |
| **Medicine***(standalone Core Mental Skill)* ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit)) (LAW-21) | Intellect (INT) | Clinical trials, xenobiology dissection, pharmacology, pathology containment, and CR 15 Mortality stabilization / Long-Term Care (First Aid spec at Rank 6+). |
| **Knowledge (Physics, Science)** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | Intellect (INT) | Hard-science foundations across astrophysics, chemistry, genetics, ecology, geology, and materials theory. |
| **Technology***(standalone Core Mental Skill)* ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | **LAW-44 WIS Perception Track (WIS \+ Skill Rank \+ INT bonus/penalty)** | Calibrating particle colliders, stasis pods, sensor arrays, cybernetic rigs, and experimental prototype apparatus. |
| **Mental (Any)***(Codex Full Category Scope)* ([1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)) | Intellect (INT) or Wisdom (WIS) (+1 WS per 5-Rank Vocation stage per LAW-15) | Full Codex eligibility across **any Mental Skill**—including all Knowledge fields and Vocations (such as Vocation: Scientist or Vocation: Engineer Rank 6+ Synthetic/instrumentation SP repair per LAW-12)—matching the facility's research focus. |

## ***3\. CURATED ORIGIN RECOMMENDED FEATURES (-1 CP DISCOUNT: 2 CP INSTEAD OF 3 CP, MIN 1 CP FLOOR)***

Per **LAW-04** and **RIP-005**, selecting **Research** (as Primary or Secondary Origin) grants **\-1 CP Recommended Feature discount eligibility** across the curated [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) roster below—reducing standard 3-CP Features to **2 CP** and stacking with overlapping Species, Faction, or Occupation discounts down to a hard **1 CP minimum floor** (all standard 1.08 prerequisites apply):

| Recommended Feature | Source Module | Discounted Cost | Laboratory, Observatory and Field-Survey Synergy |
| :---- | :---- | :---- | :---- |
| **Analytical Sense** | [1.08.SpecialFeatures](https://docs.google.com/document/d/1pLY8QKc1mc3TaLAEi2Ox_6UfppOd6OfzgzkMrBKrK7c/edit) | 2 CP (min 1 CP) | Rapid quantitative evaluation of structural weaknesses, chemical compositions, and anomalous energy signatures. |
| **Computer Specialist** (→ Digital Expert) | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | 2 CP (min 1 CP) | Mastery over research mainframes, telemetry encryption, heuristic AI training, and rapid data extraction. |
| **Educated** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | 2 CP (min 1 CP) | Broad university grounding across multiple Knowledge disciplines and formal academic methodologies. |
| **Eidetic Memory** (→ Photographic Memory) | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | 2 CP (min 1 CP) | Total recall of peer-reviewed journals, star charts, chemical formulas, and classified schematics seen even briefly. |
| **Insightful Reason** | [1.08.AbilityFeatures](https://docs.google.com/document/d/1A_Bnm1ysgoS7iDRv2WN9QmZKe-SZORuzn57ENEYg-QY/edit) | 2 CP (min 1 CP) | Permanent Reason (Intellect) Saving Throw reinforcement when deducing complex puzzles, illusions, and logic traps. |
| **Investigator** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | 2 CP (min 1 CP) | Accelerated forensic evidence collection, root-cause failure analysis, and empirical scene reconstruction. |
| **Lightning Calculator** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | 2 CP (min 1 CP) | Instantaneous mental math for orbital trajectories, reactor yields, statistical probabilities, and dosage ratios. |
| **Logical** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | 2 CP (min 1 CP) | Disciplined deductive methodology insulating analytical skill checks against emotional bias and distraction. |
| **Researcher / Scholar** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Deep archival and monograph mastery slashing research time and boosting standalone Academics and Knowledge checks. |
| **Technologist** | [1.08.SpecialFeatures](https://docs.google.com/document/d/1pLY8QKc1mc3TaLAEi2Ox_6UfppOd6OfzgzkMrBKrK7c/edit) | 2 CP (min 1 CP) | \+1 effective Tech Level mastery within 1 chosen technological specialization when designing or operating prototypes. |
| **Open Scientific / Medical / Archival Affinity Slot** | [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | \-1 CP (min 1 CP) | Any 1 Scientific, Medical (such as [Medic](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) or [Biotechnologist](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit)), or Archival Skill Feature suited to the facility's charter. |

## ***4\. TYPICAL PLAYABLE ARCHETYPES (ALL 10 CANONICAL CONCEPTS) AND LAYER-1 PERSONA SEEDS***

Uniting 100% of Source A ([1.05.Research.md](https://drive.google.com/file/d/1H1jz8vIw8xan9GaU9ACxltfVIfZw9GOd/view)) and Source B ([1.05 ORIGIN \- RESEARCH](https://docs.google.com/document/d/1yd8VdHZspY5jDJrW_i9wJ00S4ydUoRR2u6dwlAZYgeM/edit)) scientific rosters without merging distinct bench-experimental and general-investigator roles (LAW-27), mapped to Optional 80-CP Suggested Archetype Guidance Packages (LAW-58) ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) \+ 70 CP Customization, or 150 CP Concept-Driven Free-Build) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit):

1. **Lab Scientist** *(Source A)*: Bench-level experimental specialist conducting controlled clean-room trials in chemistry, pharmacology, bio-synthesis, or high-energy materials — pairs with [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#95 *The Scientist* / \#77 *The Chemist*).  
2. **Scientist** *(Source A and Codex)*: Broad interdisciplinary investigator formulating testable hypotheses, leading grant expeditions, and synthesizing discoveries across multiple sciences — pairs with [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#95 *The Scientist* / \#92 *The Polymath*).  
3. **Xenologist** *(Source A)*: Specialist studying alien biospheres, xeno-archaeological relics, and non-humanoid physiology, linguistics, or cultural adaptations — pairs with [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) or [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#100 *The Xenologist* / \#76 *The Archaeologist*).  
4. **Field Researcher** *(Source A)*: Rugged survey scientist hauling armored sample cases and portable spectrometers into uncharted wildernesses, anomalous zones, and Precursor ruins — pairs with [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) or [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#32 *The Explorer*) or [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#93 *The Researcher*).  
5. **AI Programmer** *(Source A)*: Cognitive systems architect training heuristic models, autonomous drone logic, and synthetic consciousness frameworks — pairs with [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) or [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#80 *The Hacker* / \#91 *The Programmer*).  
6. **Archivist** *(Source A and Codex)*: Keeper of irreplaceable planetary data vaults, Precursor stelae, and cross-sector scientific repositories — pairs with [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#94 *The Scholar* / \#82 *The Historian*).  
7. **Analyst** *(Source A and Codex)*: Quantitative data-science specialist extracting actionable intelligence, threat forecasts, and hidden correlations from massive sensor telemetry streams — pairs with [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) or [1.06.Agent](https://docs.google.com/document/d/1532u6XlW2cQF5h_abQM0N3PppHxp1Ow8DaH3y2w24-k/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#79 *The Forensics Specialist* / \#83 *The Logistician*).  
8. **Theorist** *(Source A and Codex)*: Pure mathematician, dimensional physicist, or Aether-cosmologist modeling unified equations and FTL geometries across holo-boards — pairs with [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#85 *The Mathematician* / \#99 *The Theorist*).  
9. **Technician** *(Source A and Codex)*: Hands-on laboratory instrumentation specialist calibrating particle beams, cryo-stasis pods, and clean-room robotics (LAW-12) — pairs with [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) or [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#78 *The Engineer* / \#88 *The Cyberneticist*).  
10. **Security Officer** *(Source A and Codex)*: Cleared black-site warden or containment tactical specialist protecting classified prototypes and hazardous xeno-specimens from corporate espionage or breach — pairs with [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) or [1.06.Agent](https://docs.google.com/document/d/1532u6XlW2cQF5h_abQM0N3PppHxp1Ow8DaH3y2w24-k/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#04 *The Protector* / \#24 *The Warden*).  
* **Composable Layer-1 (CONTENT PROMPT) Operator Persona Seeds (Paired at Runtime with Part IV and** [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)**):**  
  * **1\. New Aurelia High-Energy Particle Theorist:** Focused [1.03.Humans.ImpyriumPsion](https://docs.google.com/document/d/1yFOVpEJWxmOQY6iXmc1Nqr0Fehju0aKH8I6a6NIVKXk/edit) [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) in a smart-glass white and cyan-piped Ascendancy lab coat with a subtle cortical co-processor temple node, projecting multi-layered dimensional equations from a wrist holo-slate.  
  * **2\. Altheria Celestial Orrery Astromancer:** Serene [1.03.Aeld.Alterian](https://docs.google.com/document/d/1mb92HVgtL3Ssl_gdeRhdQ7AblfDp20NZDhKM1UFqEsI/edit) [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) draped in nebula-violet and silver observatory robes, cradling a levitating golden calculation prism beside an archival star-chart cylinder.  
  * **3\. Outworld Ruin-Zone Xeno-Biologist:** Weather-worn [1.03.Humans.Kheen](https://docs.google.com/document/d/1tYdEdkPa0V0ANg8XyBhRYpeJ5iVQo_zejAQHtmtjk-M/edit) [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) in a mud-streaked high-vis orange positive-pressure hazard suit, carrying an amber-lit cryo-specimen canister and handheld mass-spectrometer wand.  
  * **4\. Orbital Black-Site Containment Warden:** Vigilant [1.03.Synthetics.Android](https://docs.google.com/document/d/1lZck65G_BzTMm-hE3wmFx6n--Tq81tRToyYs1kFmrRU/edit) [1.06.Agent](https://docs.google.com/document/d/1532u6XlW2cQF5h_abQM0N3PppHxp1Ow8DaH3y2w24-k/edit) in clinical-white and matte void-black corporate security carapace with bio-hazard telemetry visor, magnetic containment shackles, and a non-lethal neural stun carbine.

# ***PART III — UNIFIED NARRATIVE AND MECHANICAL ORIGIN TRAITS (ALL 15 CANONICAL OPTIONS) AND EUFT LABORATORY KIT***

* **Selection and Non-Stacking Guardrail (**[1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) **Sec. IV):** Select **2 Origin Traits** at **0 CP** from the unified 15-trait catalog below (uniting 100% of all 6 modernized BASTION laboratory traits from Source A and all 9 Codex Research traits from Source B in sequential alphabetical order (1–15) per LAW-27). Additional Origin Traits (or interchangeable Occupation Traits) may be purchased for **1 CP each** during character creation. **Background Traits never double-stack numerical bonuses to the same Skill, Saving Throw, Initiative score, or Wealth Score, and no single failed check may be rerolled more than once**—if an Operator selects overlapping skill traits (*Adaptability*, *Intellectualism*, *Studious*, or *Tech Savant* assigned to the same skill) or both daily reroll traits (*Analytical Mind* and *Problem-Solving*), only the single highest Background Trait bonus applies on any shared roll and each daily reroll applies to a separate failed check across the day.

## ***1\. ADAPTABILITY (SOURCE B CODEX HERITAGE)***

1. **Narrative Upbringing:** The ability to adapt to unfamiliar environments, pivot hypotheses, and adjust to unexpected experimental obstacles is vital for a researcher confronting the unknown.  
2. **Canonical Mechanical Benefit:** **\+2 bonus to one specific Skill Check of choice; may reassign the chosen skill daily after a Full Rest** *(non-stacking if assigned to a skill already boosted by another Background Trait)*.

## ***2\. ANALYTICAL MIND (SOURCE A)***

3. **Narrative Upbringing:** Conditioned by rigorous peer review to re-examine flawed assumptions and isolate the missing variable when a forensic or scientific inquiry stalls.  
4. **Canonical Mechanical Benefit:** **Once per day, reroll a failed Knowledge (Investigation) or Knowledge (Science) check** *(a single failed check may only be rerolled once; pairs with Problem-Solving as a separate daily reroll on another check)*.

## ***3\. ANALYTICAL THINKING (SOURCE B CODEX HERITAGE)***

5. **Narrative Upbringing:** Skilled at analyzing dense empirical data, drawing sound conclusions, and identifying subtle statistical patterns and trends in complex information.  
6. **Canonical Mechanical Benefit:** **\+2 bonus to Reason (Intellect) Saving Throws and raw Intellect analytical deduction checks.**

## ***4\. ATTENTION TO DETAIL (SOURCE B CODEX HERITAGE)***

7. **Narrative Upbringing:** Possesses a keen eye for detail and small nuances in experimental data, ensuring observations and measurements remain meticulous, accurate, and precise.  
8. **Canonical Mechanical Benefit:** **\+2 bonus to Alertness checks** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit), governed by **LAW-44 WIS Perception Track (WIS \+ Skill Rank \+ INT bonus/penalty)**).

## ***5\. COLLABORATION (SOURCE B CODEX HERITAGE)***

9. **Narrative Upbringing:** Accustomed to working effectively with fellow researchers and non-specialists alike, communicating complex findings clearly to achieve common goals.  
10. **Canonical Mechanical Benefit:** **Grants \+1 additional bonus to Aid Another bonuses both received from allies and granted to allies.**

## ***6\. CURIOSITY (SOURCE B CODEX HERITAGE)***

11. **Narrative Upbringing:** Driven by a natural scientific curiosity about the cosmos to explore and catalog uncharted phenomena, ecosystems, and relics.  
12. **Canonical Mechanical Benefit:** **Regain 1 spent Karma Point on the first encounter each session when dealing with something genuinely novel**—such as an uncataloged creature, uncharted location, anomaly, or unfamiliar technology *(up to the character's Maximum KP ceiling per* [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) *and LAW-19)*.

## ***7\. DATA SYNTHESIS (SOURCE A)***

13. **Narrative Upbringing:** Raised navigating vast university stacks, holo-archives, and indexed scientific journals at speed.  
14. **Canonical Mechanical Benefit:** **Roll standalone Academics (Research / Archivist) checks made inside libraries, archives, or data networks at Advantage** ([1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)).

## ***8\. INTELLECTUALISM (SOURCE B CODEX HERITAGE)***

15. **Narrative Upbringing:** Knowledgeable and formally educated, possessing high-level academic training and deep theoretical expertise in a specialized field of study.  
16. **Canonical Mechanical Benefit:** **\+2 bonus to standalone Academics checks and \+2 check bonus to one chosen Mental Skill Specialization** *(1-SR Specialization Ranks unlock at Base Skill Rank 6+ per LAW-05; non-stacking with Adaptability, Studious, or Tech Savant on the same roll)*.

## ***9\. LABORATORY SAFETY (SOURCE A)***

17. **Narrative Upbringing:** Drilled from youth in clean-room containment protocols, blast-baffle shielding, and volatile reagent or pathogen handling.  
18. **Canonical Mechanical Benefit:** **Grants a \+4 bonus to prototyping and laboratory checks made to avoid or mitigate chemical, biological, or technological mishaps.**

## ***10\. METHODICAL (SOURCE A)***

19. **Narrative Upbringing:** Patient, unhurried precision that yields superior accuracy whenever time permits careful calibration.  
20. **Canonical Mechanical Benefit:** **Increases the bonus gained from Meticulous time investment on skill checks by \+1 per step** ([1.07.Mechanics.TimeAndFocus](https://docs.google.com/document/d/1roCsGGlpQGo-Czpxv8SzjRZ_WXnmuQdF8Kut58QU3nM/edit)).

## ***11\. PEER NETWORK (SOURCE A)***

21. **Narrative Upbringing:** Connected to an interstellar web of former classmates, faculty chairs, journal editors, and clinic directors willing to take a colleague's call.  
22. **Canonical Mechanical Benefit:** **Roll Gather Information (Diplomacy or Academics) checks within academic, scientific, or medical communities at Advantage.**

## ***12\. PERSISTENCE (SOURCE B CODEX HERITAGE)***

23. **Narrative Upbringing:** Tenacious in the pursuit of knowledge and discovery—refusing to give up easily and willing to invest the time and effort required after ninety-nine failed trials.  
24. **Canonical Mechanical Benefit:** **Grants \+1 to Maximum Karma Pool** *(governed by the LAW-19 Maximum KP ceiling in* [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit)*)*.

## ***13\. PROBLEM-SOLVING (SOURCE B CODEX HERITAGE)***

25. **Narrative Upbringing:** Adept at thinking creatively around experimental obstacles and devising innovative solutions to technical or analytical challenges.  
26. **Canonical Mechanical Benefit:** **Once per day, reroll a failed Mental Skill Check** *(a single failed check may only be rerolled once)*.

## ***14\. STUDIOUS (SOURCE B CODEX HERITAGE)***

27. **Narrative Upbringing:** Gained deep, systematic mastery over a specialized subject through years of diligent monograph research.  
28. **Canonical Mechanical Benefit:** **\+2 bonus to one Knowledge skill of choice** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit)) *(non-stacking with Tech Savant if standalone Technology is referenced)*.

## ***15\. TECH SAVANT (SOURCE A)***

29. **Narrative Upbringing:** Grew up surrounded by diagnostic terminals, sensor arrays, and prototype hardware before ever leaving the campus habitat.  
30. **Canonical Mechanical Benefit:** **\+2 bonus to Computers checks and \+2 bonus to Technology checks** *(Technology governed by* **LAW-44 WIS Perception Track (WIS \+ Skill Rank \+ INT bonus/penalty)***)*.

## ***16\. LABORATORY, XENO-SURVEY AND CONTAINMENT EUFT EQUIPMENT REFERENCE ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), LAW-13, LAW-21 AND LAW-35)***

* *(At **\+2 WS** Origin baseline, Research Operators enjoy strong institutional purchasing power for scientific instruments, medical diagnostics, and clean-room protection under [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit). Under **LAW-35**, TL 3 researchers suffer **0 unfamiliarity penalty** when fielding rugged lower-TL mechanical/optical instruments in harsh or high-interference survey zones: **Clean Down-Tier (-1 TL)** drops **\-5 CR** (25% Credit (Ꞓ) value, 0 Flaw), whereas **Jury-Rigged** clandestine rigs drop **\-5 CR** with **Unreliable** on a Natural 2–3 on 2d10.)*

| Scientific / Survey Asset | TL | Purchase CR | Exact EUFT Value | UDU / Scale and Operational Profile |
| :---- | :---- | :---- | :---- | :---- |
| **Multi-Spectrum Xeno-Assay and Sample Kit** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | CR 12 | 280 Ꞓ | 1 Socket; Base 10 (160 Ꞓ) x 1.75 (+2 CR); handheld mass spectrometer, sterile bio-stasis vials, and reagent strips (+2 tool bonus to field Knowledge: Science and Investigation sample assays; TL 2 Clean Down-Tier optical microscope and glass case: CR 7 / 70 Ꞓ, 0 Flaw per LAW-35). |
| **Portable Archival Holo-Slate and Datacore** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | CR 15 | 640 Ꞓ | 1 Socket; Base 15 (640 Ꞓ); encrypted peer-review monograph library, offline xeno-taxonomy index, and statistical solver (+2 tool bonus to standalone Academics and Computers data modeling). |
| **Field Pathology and Clinical Med-Rig** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | CR 17 | 1,120 Ꞓ | 1 Socket; Base 15 (640 Ꞓ) x 1.75 (+2 CR); cellular scanner, pathogen sequencer, and sterile surgical kit granting \+2 tool bonus to Medicine (LAW-21) CR 15 clinical diagnostics, toxin neutralization, and Long-Term Care. |
| **Analytical Co-Processor Neural Link** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | TL 3 | CR 20 | 2,560 Ꞓ | Base 20 (2,560 Ꞓ); invasive cortical math and telemetry co-processor (2 CP invasive, 1 Head Node) carrying mandatory EUFT Ꞓ/WS hardware cost per LAW-13 (+1 equipment bonus to Computers and Knowledge: Physics / Science calculations). |
| **Clean-Room Bio-Hazard and Containment Exo-Suit** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | TL 3 | CR 21 | 3,328 Ꞓ | Wearable Domain (DR 10 \+ 15 MP Matrix Point electrostatic/radiation barrier recharging 5 MP/round per LAW-02; stacks \+1 DR per 5-point secondary domain layer per LAW-03); Base 20 (2,560 Ꞓ) x 1.30 (+1 CR); positive-pressure NBC seal (+2 vs. airborne toxins/pathogens; Jury-Rigged LAW-35 Coalition chem-suit: CR 16 / 832 Ꞓ, Unreliable seal on Natural 2–3). |
| **Prefabricated Mobile Xeno-Survey Lab Module** ([99.Tech.Architecture.ForgeProtocol](https://docs.google.com/document/d/1DfiM1iYUM9jvME2YPSU7trqsgoEGCkD2UQOrfys171s/edit)) | TL 3 | CR 34 | 122,880 Ꞓ | Air-Droppable 4-Bench Field Module (380 SP, DR 13, 30 MP quarantine containment field per LAW-02); Base 35 (163,840 Ꞓ) x 0.75 (-1 CR); clean-room airlock, cryo-specimen freezer, and micro-fusion power unit. |

# ***PART IV — ORIGIN SCENERY: LAYER-2 TRI-MODAL HI-FI ENVIRONMENTAL GUIDANCE MATRIX (09. RESEARCH — 11 POLITIES)***

* Per **LAW-42 (RIP-079)**, all static rendering engine tokens, camera/framing templates (FORM 1 through 6), and NEGATIVE PROMPT guardrails reside **exclusively** in [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). Combine **(Layer 1\)** (CONTENT PROMPT) (e.g., an Operator Persona Seed from Part II.4 or laboratory/survey scene) \+ **(Layer 2\)** (GUIDANCE PROMPT) (the matching Polity x Research habitat block below, synchronized 100% with [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) Sec. VI.9 under LAW-02, LAW-36, LAW-37, LAW-39, and LAW-40) \+ **(Layer 3\)** (RENDERING PROMPT) from [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit):  
  * **Origin Scenery Core Essence:** *Scientific discovery, laboratories, deep-space observatories, archeotech digs, and archival scholarship.*

## ***1\. IMPYRIUM DOMINION ([1.04.IMPYRIUM.DOMINION](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit))***

* **CONTEXT:** Guarded archeotech excavation vaults and towering scroll-and-datacore archives where secular Imperial antiquarians and compliance savants (LAW-37) catalog Precursor and Radiant-era relics beneath warm brass lamps and green phosphor terminals.  
* **SETTING STYLE:** Secular Imperial Archeotech Vault, Monumental Antiquities Archive.  
* **PALETTE:** Vellum Gold, Excavation Dust Umber, Warm Brass Lamplight, Terminal Phosphor Green.  
* **ATMOSPHERE / TOKENS:** Sealed archival scrolls, cataloged Precursor shards, terraced dig trenches, compliance savants, optical loupes.

## ***2\. INCORPORATED PLANETARY SYNDICATION ([1.04.SYNDICATE](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit))***

* **CONTEXT:** Windowless orbital R\&D black-sites behind triple biometric airlocks where corporate bio-cyberneticists test classified prototype implants (LAW-13) inside triple-walled glass containment bays.  
* **SETTING STYLE:** Classified Corporate R\&D Black-Site, Sterile Prototype Containment Lab.  
* **PALETTE:** Clinical White, Surgical Stainless Steel, Bio-Containment Hazard Orange, Cold Cyan.  
* **ATMOSPHERE / TOKENS:** Triple-paned isolation glass, surgical cyber-rigs, classified hardware prototypes, biometric airlocks, cold clinical detachment.

## ***3\. THE DRACON DYNASTY ([1.04.DRACONDYNASTY](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit))***

* **CONTEXT:** Vaulted stone xenobiology menageries and war-alchemy halls where court savants study captured megafauna and draconic bloodline genetics amidst reinforced iron cages, anatomical holo-charts, and amber specimen cylinders.  
* **SETTING STYLE:** Royal Xenobiology Menagerie, Dynastic War-Genetics Laboratory.  
* **PALETTE:** Arterial Crimson, Specimen-Fluid Amber, Forged Iron void black, Parchment Cream.  
* **ATMOSPHERE / TOKENS:** Reinforced megafauna cages, anatomical holo-plates, heavy restraint chains, preserved xeno-specimens.

## ***4\. OUTWORLD ALLIANCES ([1.04.OUTWORLDS](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit))***

* **CONTEXT:** A weather-beaten geodesic survey tent pitched beside glowing alien ruins, crowded with mud-caked boots, foam-lined sample hard-cases, tape-patched field terminals, and portable solar generators.  
* **SETTING STYLE:** Rugged Frontier Xeno-Survey Camp, Field-Expedition Tent Lab.  
* **PALETTE:** High-Vis Survey Orange, Mud Brown, Bioluminescent Xeno-Flora Teal, Weathered Aluminum.  
* **ATMOSPHERE / TOKENS:** Geodesic field tents, armored sample cases, ruggedized terminals, mud-streaked hazard boots.

## ***5\. COALITION OF INDEPENDENT WORLDS ([1.04.COALITION](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit))***

* **CONTEXT:** A cramped, off-grid sub-street synthesis lab humming with Jury-Rigged weapon overchargers, bubbling combat-stim condensers, rattling exhaust fans, and flickering fluorescent strips in green-tinted chemical vapor.  
* **SETTING STYLE:** Off-Grid Clandestine Chem-Tech Lab, Back-Alley Prototype Workshop.  
* **PALETTE:** Reagent Green, Sodium-Vapor Yellow, Deep Structural Shadow, Flickering Neon Cyan.  
* **ATMOSPHERE / TOKENS:** Glass reflux coils, rattling exhaust louvers, braided jumper cables, chemical haze, illicit ingenuity.

## ***6\. THE AULURAN CLANS ([1.04.AULURANCLANS](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit))***

* **CONTEXT:** Sunlit canopy conservatories where Scholar-caste botanists cross-pollinate living tools across living root-tables while helical genome sequences bloom in midair as glowing bioluminescent vine-projections.  
* **SETTING STYLE:** Canopy Genome Conservatory, Symbiotic Botanical Research Grove.  
* **PALETTE:** Sprout Emerald, Luminous Pollen Gold, Genome-Projection Cyan, Living Wood Brown.  
* **ATMOSPHERE / TOKENS:** Living grafting benches, glowing helical vine-holograms, filtered canopy sunbeams, patient biological mastery.

## ***7\. ALTERIAN ENCLAVE ([1.04.AELDPROVIDENCE.ALTERIANENCLAVE](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit))***

* **CONTEXT:** Vaulted celestial observatories housing room-spanning golden holophotonic orreries that chart deep-space ley-currents and stellar drift through unified arcane-astrophysical equations.  
* **SETTING STYLE:** Celestial Astromancy Orrery, Grand Stellar Cartography Dome.  
* **PALETTE:** Deep void black, Nebula Violet, Orrery-Light Gold, Polished Silver.  
* **ATMOSPHERE / TOKENS:** Rotating stellar orreries, holographic sector star-maps, levitating calculation crystals, hushed cosmic contemplation.

## ***8\. IMPYRIUM ASCENDANCY ([1.04.IMPYRIUM.ASCENDANCY](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit))***

* **CONTEXT:** Sunlit, open-atrium research campuses with transparent smart-glass walls where human savants, Impyrium Psions, and autonomous lab-drones collaborate around floating holotables and terraced roast-brew and herbal-tea gardens.  
* **SETTING STYLE:** Seventh-Reach Collaborative Research Atrium, Open-Glass Innovation Campus.  
* **PALETTE:** Smart-Glass White, Holo-Diagram Cyan and Amber, Roasted-Bean Umber, Daylight Sky Blue.  
* **ATMOSPHERE / TOKENS:** Transparent smart-glass walls, human-automata collaboration, floating schematics, sunlit atrium commons.

## ***9\. ENTARI COMBINE ([1.04.ENTARICOMBINE](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit))***

* **CONTEXT:** Tranquil xeno-linguistic and cultural research libraries connected to **Bastion**'s archival nodes, where multi-species scholars decipher ancient stelae inside warm timber-and-glass study halls (LAW-39).  
* **SETTING STYLE:** Xeno-Linguistic Sanctuary Library, Bastion-Linked Cultural Athenaeum.  
* **PALETTE:** Aged Codex Umber, Warm Gallery Gold, Frosted Glass, Sandstone Cream.  
* **ATMOSPHERE / TOKENS:** Illuminated stelae, multi-species translation desks, archival data-slates, respectful academic calm.

## ***10\. MEKAN COLLECTIVE ([1.04.MEKANCOLLECTIVE](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit))***

* **CONTEXT:** A cavernous Dyson-Ring sub-vault that is itself a single cryogenic quantum supercomputer—miles of zero-organic obsidian processor blades, frosted liquid-helium conduits, and cascading telemetry status lights running trillions of physics simulations (LAW-39).  
* **SETTING STYLE:** Cryogenic Quantum-Simulation Vault, Monolithic Mainframe Core.  
* **PALETTE:** Processor void black, Status-LED Emerald and Crimson, Frosted Conduit Silver, Violet Arc-Glow.  
* **ATMOSPHERE / TOKENS:** Endless server monoliths, frosted cryo-pipes, cascading status LEDs, low sub-audible hum.

## ***11\. KITIN COLLECTIVE — THE STAR HIVE ([1.04.KITINCOLLECTIVE](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit))***

* **CONTEXT:** A Genomatrix Evolutionary Laboratory where Manelli geneticists steer real-time embryonic adaptations inside translucent amber stasis cysts while sensory pit arrays and living neural wetware sequence captured xeno-DNA.  
* **SETTING STYLE:** Genetic Steering Sanctum, Biomorphic Wetware Lab.  
* **PALETTE:** Stasis Amber, Proto-Flux Green, Synaptic Cyan, Glossy Carapace void black.  
* **ATMOSPHERE / TOKENS:** Pre-hatch stasis pods, DNA helix projections, Manelli brood-scientists, living optical arrays, neural wetware.  
* **BASTION SOCRATIC CO-DESIGN PROMPT:**  
  * **1\.** Did your Research Operator earn their credentials at a sunlit *New Aurelia* innovation atrium, an *Altheria* celestial orrery, a *Bastion*\-linked xeno-archive, or an off-grid frontier survey tent—and did they focus on standalone **Academics**, **Computers**, or **Knowledge (Science), Medicine, or Technology**?  
  * **2\.** *What suppressed discovery, containment breach, revoked grant charter, or anomalous Precursor artifact pulled them out of institutional research and into active field operations?*
