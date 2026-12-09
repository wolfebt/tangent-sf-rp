---
id: occupation-specialist
v6_id: occupation_specialist
queue_id: Q-185
name: Specialist
category: occupations
field: High-Tech & Tactics
base_ws: 3
starting_wealth: 3
wealth_modifier: Base WS 3
economic_context: >-
  23 Cr = Base 0 [10 Cr] x 2.30 skilled professional consulting,
  medical/technical retainer, and specialized hazard-pay baseline under
  1.01.StartingWealthAndMeta and 2.00.WealthAndLiquidity; combines with Origin
  WS Mod, Faction WS Mod, +1 WS per 5-Rank practiced Vocation stage across
  Stages 1–6 per LAW-15, and Background Trait adjustments up to the global Max
  +2 WS Background Trait Cap per LAW-04
overview: ''
recommended_feature_category: Skill Features
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
professional_skills: &ref_0
  - Physical (Any)
  - Knowledge (Any)
  - Vocation (Any)
  - Computers
  - Expression (Any)
recommended_skills: *ref_0
archetypes:
  - The Field Medic
  - The Technician
  - The Roboticist
  - The Slicer
  - The Geneticist
  - The Ace
  - The Pioneer
  - The Smuggler
  - The Manhunter
  - The Racer
  - The Daredevil
  - The Decker
  - The Virtuoso
traits:
  - Background
  - Trade Tools
  - High Pay
  - Professionalism
  - Adaptability
  - Expertise
  - Leadership
  - Physical and Mental Resilience
  - Problem-Solving
  - Resourcefulness
  - Team Player
  - Technological Proficiency
  - Versatility
traits_detail:
  - id: trait-background
    name: Background
    tier: Common
    classification: Occupational Trait
    description: >-
      Prior career as an academic scholar, builder, military corpsman, or covert
      agent before focusing on an elite niche specialty.
    desc: >-
      Prior career as an academic scholar, builder, military corpsman, or covert
      agent before focusing on an elite niche specialty.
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
      Masterwork surgical kits, custom neural-slicing decks, multi-spectrum
      diagnostic scanners, precision calibration rigs, or high-G flight
      harnesses.
    desc: >-
      Masterwork surgical kits, custom neural-slicing decks, multi-spectrum
      diagnostic scanners, precision calibration rigs, or high-G flight
      harnesses.
    mechanic: >-
      +2 Equipment bonus toward career-appropriate diagnostic, technical,
      medical, artisanal, or piloting gear checks (2.00.CraftingAndValuation;
      stacks with Technological Proficiency's explicit +1 additional Equipment
      modifier when operating specialized advanced-tech tools).
    mechanics: >-
      +2 Equipment bonus toward career-appropriate diagnostic, technical,
      medical, artisanal, or piloting gear checks (2.00.CraftingAndValuation;
      stacks with Technological Proficiency's explicit +1 additional Equipment
      modifier when operating specialized advanced-tech tools).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-high-pay
    name: High Pay
    tier: Common
    classification: Occupational Trait
    description: >-
      Retained on top-tier surgical fellowships, corporate
      research-and-development contracts, or bespoke test-pilot hazard
      retainers.
    desc: >-
      Retained on top-tier surgical fellowships, corporate
      research-and-development contracts, or bespoke test-pilot hazard
      retainers.
    mechanic: >-
      +2 Starting Wealth Score (WS) bonus (raising Specialist's Base WS 3 to WS
      5 = 40 Cr before Faction/Origin/Vocation modifiers, subject to the global
      Max +2 WS Background Trait Cap across all Faction, Origin, and Occupation
      Traits combined; further starting Wealth increases use Benefit [Wealth] in
      1.08.GeneralFeatures or EUFT CP-to-WS tiers in 2.00.WealthAndLiquidity).
    mechanics: >-
      +2 Starting Wealth Score (WS) bonus (raising Specialist's Base WS 3 to WS
      5 = 40 Cr before Faction/Origin/Vocation modifiers, subject to the global
      Max +2 WS Background Trait Cap across all Faction, Origin, and Occupation
      Traits combined; further starting Wealth increases use Benefit [Wealth] in
      1.08.GeneralFeatures or EUFT CP-to-WS tiers in 2.00.WealthAndLiquidity).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-professionalism
    name: Professionalism
    tier: Common
    classification: Occupational Trait
    description: >-
      Certified credentials and peer recognition across medical boards, pilots'
      guilds, conservation fellowships, and technical societies.
    desc: >-
      Certified credentials and peer recognition across medical boards, pilots'
      guilds, conservation fellowships, and technical societies.
    mechanic: >-
      +2 Reputation bonus within relevant professional, scientific, clinical, or
      technical circles.
    mechanics: >-
      +2 Reputation bonus within relevant professional, scientific, clinical, or
      technical circles.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-adaptability
    name: Adaptability
    tier: Basic
    classification: Occupational Trait
    description: >-
      Ability to quickly learn and adapt to new technologies, environments, or
      situations.
    desc: >-
      Ability to quickly learn and adapt to new technologies, environments, or
      situations.
    mechanic: >-
      +2 bonus to one specific Skill Check; may reassign the chosen Skill daily
      after a Full Rest.
    mechanics: >-
      +2 bonus to one specific Skill Check; may reassign the chosen Skill daily
      after a Full Rest.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-expertise
    name: Expertise
    tier: Basic
    classification: Occupational Trait
    description: In-depth knowledge and experience in a particular area.
    desc: In-depth knowledge and experience in a particular area.
    mechanic: >-
      +2 bonus to one chosen Skill Specialization (requires Base Skill Rank 6+
      [Trained] in the parent skill and at least 1 purchased Rank in that
      Specialization per LAW-05 and 1.07.Mechanics.Specialization; obeys LAW-04
      Cross-Pillar Non-Stacking).
    mechanics: >-
      +2 bonus to one chosen Skill Specialization (requires Base Skill Rank 6+
      [Trained] in the parent skill and at least 1 purchased Rank in that
      Specialization per LAW-05 and 1.07.Mechanics.Specialization; obeys LAW-04
      Cross-Pillar Non-Stacking).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-leadership
    name: Leadership
    tier: Basic
    classification: Occupational Trait
    description: Ability to lead a team or make critical decisions.
    desc: Ability to lead a team or make critical decisions.
    mechanic: >-
      +2 bonus to Leadership checks (1.07.Social.Manipulation; obeys LAW-04
      Cross-Pillar Non-Stacking).
    mechanics: >-
      +2 bonus to Leadership checks (1.07.Social.Manipulation; obeys LAW-04
      Cross-Pillar Non-Stacking).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-physical-and-mental-resilience
    name: Physical and Mental Resilience
    tier: Basic
    classification: Occupational Trait
    description: Ability to endure harsh conditions or high-stress situations.
    desc: Ability to endure harsh conditions or high-stress situations.
    mechanic: >-
      +1 bonus to Fortitude (Stamina) Saving Throws and Checks and +1 bonus to
      Willpower (Wisdom) Saving Throws and Checks (1.01.Attributes; obeys
      Cross-Pillar Non-Stacking with identical +1 Fortitude or +1 Willpower
      background traits).
    mechanics: >-
      +1 bonus to Fortitude (Stamina) Saving Throws and Checks and +1 bonus to
      Willpower (Wisdom) Saving Throws and Checks (1.01.Attributes; obeys
      Cross-Pillar Non-Stacking with identical +1 Fortitude or +1 Willpower
      background traits).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-problem-solving
    name: Problem-Solving
    tier: Basic
    classification: Occupational Trait
    description: Ability to solve complex problems and overcome obstacles.
    desc: Ability to solve complex problems and overcome obstacles.
    mechanic: >-
      Once per day (recharging on a Full Rest), may reroll one Mental Skill
      Check (Academics, Alertness, Computers, any Knowledge, or any Vocation
      check).
    mechanics: >-
      Once per day (recharging on a Full Rest), may reroll one Mental Skill
      Check (Academics, Alertness, Computers, any Knowledge, or any Vocation
      check).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-resourcefulness
    name: Resourcefulness
    tier: Basic
    classification: Occupational Trait
    description: Ability to make the most out of limited resources.
    desc: Ability to make the most out of limited resources.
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
  - id: trait-team-player
    name: Team Player
    tier: Basic
    classification: Occupational Trait
    description: Ability to communicate effectively and collaborate with others.
    desc: Ability to communicate effectively and collaborate with others.
    mechanic: >-
      Grants an additional +1 to Aid Another bonuses granted to allies on
      cooperative surgical, engineering, flight-crew, or tactical checks
      (1.07.Mechanics.SynergyAndAdvantage).
    mechanics: >-
      Grants an additional +1 to Aid Another bonuses granted to allies on
      cooperative surgical, engineering, flight-crew, or tactical checks
      (1.07.Mechanics.SynergyAndAdvantage).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-technological-proficiency
    name: Technological Proficiency
    tier: Basic
    classification: Occupational Trait
    description: Proficiency in advanced technology.
    desc: Proficiency in advanced technology.
    mechanic: >-
      +2 bonus to Knowledge (Technology) (INT + WIS Perception Base) checks
      (1.01.Perception & 1.07.Mental.Knowledge.N_T) and an additional +1
      Equipment bonus when operating specialized professional tools.
    mechanics: >-
      +2 bonus to Knowledge (Technology) (INT + WIS Perception Base) checks
      (1.01.Perception & 1.07.Mental.Knowledge.N_T) and an additional +1
      Equipment bonus when operating specialized professional tools.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-versatility
    name: Versatility
    tier: Basic
    classification: Occupational Trait
    description: Ability to fulfill multiple roles within a team.
    desc: Ability to fulfill multiple roles within a team.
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
recommended_features: &ref_1
  - Skill Features
  - Biotechnologist
  - Computer Specialist
  - Digital Expert
  - Gifted Pilot
  - Medic
  - Skill Focus
  - Skill Mastery
  - Skill Specialization
  - Augmented
  - Technologist
features: *ref_1
recommended_species:
  - Sigal
  - Cyberform Human
  - Nian Human
  - Intellect Construct (Pure AI)
  - Android
  - Dwerg Human
  - Prokos (Auluran Biform)
  - Skin (Infiltrator Synthetic)
  - Swarm (Micro-Drone Synthetic)
  - Human (Base)
  - Alterian
  - Draconian (Scaled Aeld)
  - Kovian
  - Dar (Auluran Hunter)
  - Koda (Auluran Worker)
  - Caprian
  - Aquatican (Gen-E)
  - Gen-E (Base Engineered Human)
  - Davae (Gen-E)
  - Digon (Gen-E)
  - Janissary (Gen-E)
  - Aquarian Human
  - B’Dren Human
  - Danai (Davae Hybrid)
  - Draconic Human
  - Varen (Gatekeeper)
  - Maantene (Recon Expression)
  - Manelli (Cerebral Expression)
  - Murex (Foundation Expression)
  - Rakne (Infiltration Expression)
  - Syndess (Pilot Expression)
  - Mobula
  - Plasm
  - U’Nonn (Progenitor Sovereign)
  - Sefalin
  - Aetherion (Progenitor Construct)
  - Biomechanical Synthetic
  - Eidolon (Aetherion Specialist)
  - Mekan (Assimilation Unit)
  - Protocol (Task Automaton)
  - Shell (Transferred Organic)
  - Weti
recommended_factions:
  - Technological Faction Template
  - The Ascendancy
  - The Mekan Collective
  - Genetic Engineering Faction Template
  - Incorporated Planetary Syndication (The Syndicate)
  - The Alterian Enclave
  - Auluran Clans
  - Kitin Collective (The Star Hive)
  - The Silvermoon Vanguard
  - Alien Faction Template
  - Artificial Life Faction Template
  - Corporate Faction Template
  - Environmental Faction Template
  - Hive Mind Faction Template
  - Industrial Faction Template
  - Mercenary Faction Template
  - Military Faction Template
  - Sentient Intelligence Faction Template
  - Space Exploration Faction Template
  - Space Tourism Faction Template
recommended_origins:
  - Research
  - Industrial
  - Urban
  - Spacer
  - Hostile
keywords: >-
  diagnostic-scanner, surgical-scalpel, terminal-debugger, flight-avionics,
  cyber-deck, technical-niche, calibration-matrix, specialist-rig,
  precision-telemetry, expert-system, protocol-analyzer, forensic-kit,
  field-medic-trauma
negative_keywords: >-
  jack-of-all-trades-master-of-none, crude-brute-force, unscientific-guesswork,
  superstitious-ritual, careless-operator, sloppy-execution, blunt-force
description: >-
  The complete elite niche mastery, trauma surgery, starship engineering,
  robotics, cybersecurity, biotechnology, high-G test piloting, blockade
  running, forensic bounty hunting, extreme kinetics, simulation rigging, and
  master conservation career module for 13. Specialist (Base WS 3) in Tangent SF
  RP, uniting 100% of dual-archive career lore, the 5-Hub Surgical Theaters,
  Orbital Test-Ranges & Conservation Ateliers Gazetteer, 20-SP 5-Skill
  Specialist Selection Matrix (Physical [7], Knowledge [20], Vocation [27], plus
  declared niche Computers / Expression), Dual-Access Recommended Features (100%
  Skill Features + 10 Curated Signature 1.08 Features), 13 Playable Career
  Archetypes + 4 Layer-1 Persona Seeds, 13 Unified Occupational Traits (4
  Universal + 9 Specialized), a deterministic 6-Row CR 14–34 EUFT Surgical,
  Cyber-Diagnostic & Precision Flight Kit Table, and the 11-Polity Composable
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

# **1.06.13. OCCUPATION: SPECIALIST (BASE WS 3\)**

* **Queue ID and Roster Classification: Q-185 — BACKGROUND MODULE — CLEAN EDITION** (Playable Occupation **13** of **13** in [operator/occupations/](https://drive.google.com/drive/folders/1uR5yP70lOAPrCYZit442Dw5-wju4DANc) within the **309** Active Native Google Documents of [TANGENT\_RP\_CONSOLIDATED\_COMPENDIUM](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3) — **Final Document 14 of 14 in Chapter 1.06 OCCUPATIONS**)  
* **Compendium Path:** TANGENT\_RP\_CONSOLIDATED\_COMPENDIUM/operator/occupations/1.06.Specialist  
* **Breadcrumb and Symmetrical Background Authority (LAW-01 through LAW-43):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (Q-001), standalone aesthetic engine [00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (00.03), [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (Q-004), [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) (Q-007), [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) (Q-009), [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) (Q-011), adjacent background hubs [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) (Q-117) and [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (Q-160), and parent career hub [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) (Q-172). Every Operator receives **60 Background Skill Ranks** at 0 CP (20 SP Faction \+ 20 SP Origin \+ 20 SP Occupation; Rank 11 Base Skill Creation Cap, Rank 6+ Spec prerequisite per LAW-05, **\+1 WS per 5-Rank practiced Vocation stage** across Stages 1–6, and **2 x Personal ML starting cap on Metafocus Discipline Focus Skills** per LAW-15), **6 Free Background Traits** at 0 CP (2 Faction \+ 2 Origin \+ 2 Occupation; \+1 CP / 1 AP per extra trait, governed by Cross-Pillar Non-Stacking and **Max \+2 WS total** across all Background Traits per LAW-04), and Dual-Access Recommended Features (-1 CP discount to 2 CP, minimum 1 CP floor per RIP-006). Enforces 2d10 Defender Wins All Ties, Base Score \- 10 fumble, & 0 Vitality-to-Health critical bypass (LAW-06, LAW-10), AP \= Award Points vs. MP \= Matrix Points & Weapon Penetration (LAW-02), Cross-Domain Diminishing Returns Armor DR (LAW-03), **Vocation (Engineer) Rank 6+ Synthetic/Vehicle Structure Point repair** (CR \= 15 \+ Area Structure Damage per LAW-12), **INT \+ WIS Perception Base** (LAW-17), **0 KP Essence-only Metaphysics** (LAW-20), **CR 15 Knowledge (Medicine) trauma stabilization** (LAW-21), Swim speed standardization (LAW-22), mandatory EUFT Cr / WS hardware cost on all augmentations (LAW-13), Personal **TL 3 / ML 3 at 0 CP** baseline (LAW-32, LAW-34, LAW-35), and strict 27-Vocation vs. 20-Knowledge skill taxonomy (LAW-43).  
* **Archive Provenance:** Synthesized 100% unabridged from Source A ([1.06.Specialist.md](https://drive.google.com/file/d/11ELU9REb-ENRV0I6W27xyBeyxG3-bA76/view)) and Source B ([1.06 OCCUPATION \- SPECIALIST](https://docs.google.com/document/d/1DlvEpYdmlGjJaLybxBqEUs_4VxWvPiLh-NNl7XHE734/edit) & [1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit)), with resolved Stage-2 discrepancies archived in [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) and indexed in [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Focus Statement:** The complete elite niche mastery, trauma surgery, starship engineering, robotics, cybersecurity, biotechnology, high-G test piloting, blockade running, forensic bounty hunting, extreme kinetics, simulation rigging, and master conservation career module for **13\. Specialist (Base WS 3\)** in **Tangent SF RP**, uniting 100% of dual-archive career lore, the 5-Hub Surgical Theaters, Orbital Test-Ranges & Conservation Ateliers Gazetteer, 20-SP 5-Skill Specialist Selection Matrix (Physical \[7\], Knowledge \[20\], Vocation \[27\], plus declared niche Computers / Expression), Dual-Access Recommended Features (100% Skill Features \+ 10 Curated Signature 1.08 Features), 13 Playable Career Archetypes \+ 4 Layer-1 Persona Seeds, 13 Unified Occupational Traits (4 Universal \+ 9 Specialized), a deterministic 6-Row CR 14–34 EUFT Surgical, Cyber-Diagnostic & Precision Flight Kit Table, and the 11-Polity Composable Layer-1 \+ Layer-2 HI-FI INK Character Visual Matrix.

## **Part I — Alignment and Summary Matrix**

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Career Lore, Surgical/Test-Range Gazetteer, Skills, Features & Archetypes** | Source A ([1.06.Specialist.md](https://drive.google.com/file/d/11ELU9REb-ENRV0I6W27xyBeyxG3-bA76/view)) \+ Source B ([1.06 OCCUPATION \- SPECIALIST](https://docs.google.com/document/d/1DlvEpYdmlGjJaLybxBqEUs_4VxWvPiLh-NNl7XHE734/edit)) \+ [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **Base WS 3** (23 Cr skilled consulting & hazard retainer baseline); 20 SP across **Any 5 Physical, Knowledge, or Vocation Skills** in specialized field (plus declared Computers / Expression niche routing to Rank 11 per LAW-12, LAW-15, LAW-17, LAW-21, & LAW-43); Dual-Access \-1 CP Features (RIP-006) | Establishes pinnacle single-domain expertise, 5 canonical Surgical Theaters, Test-Ranges & Ateliers, 100% Skill Features \+ 10 Curated 1.08 Features, and 13 Career Tracks \+ 4 Layer-1 Persona Seeds. |
| **Part III — Unified 13-Trait Catalog & EUFT Surgical / Cyber-Diagnostic / Flight Kit** | Source A (4 Universal \+ 9 Specialized) \+ Source B ([1.06 OCCUPATION \- SPECIALIST](https://docs.google.com/document/d/1DlvEpYdmlGjJaLybxBqEUs_4VxWvPiLh-NNl7XHE734/edit)) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (LAW-03, LAW-04, LAW-05, LAW-13, LAW-17, LAW-19, LAW-20) | Select 2 Free Occupational Traits (0 CP) from 13 Unified Options; \+1 CP / 1 AP per Extra Trait; LAW-05 Expertise (Base Rank 6+ Spec), LAW-17 Technological Proficiency (INT \+ WIS Knowledge \[Technology\] \+ \+1 Equip), LAW-19 \+1 Max KP Versatility, & LAW-04 Max \+2 WS Cap | Preserves 100% of Source A and Source B Specialist traits sequentially (1–13) with zero double-printing alongside deterministic CR 14–34 EUFT photonic surgical rigs, slicing decks, DR 4 high-G flight suits, quad-arm harnesses, synaptic links, and surgical theater modules. |
| **Part IV — Composable Layer-1 \+ Layer-2 HI-FI INK Matrix (11 Polities)** | Source B ([1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit) — 13\. SPECIALIST) \+ Source A (Syndess-Linked Bio-Surgeon / Apex Pilot) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (LAW-36–LAW-43) | 11 Major Polities (10 Core Factions \+ [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) Composable Layer-1 (\[CONTENT PROMPT\]) \+ Layer-2 (\[GUIDANCE PROMPT\]) Profiles | Pure Tangent specialist silhouettes, secular [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) Master Bio-Sculptor, [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) Cyber-Implant Surgeon, [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) Psycholith Anomaly Specialist, zero-organic [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) Micro-Hull Maintenance Unit, and Syndess Bio-Surgeons paired with 00.03. |

## **Part II — Sociological Career Profile, Surgical/Test-Range Gazetteer, Professional Skills, Recommended Features and Playable Archetypes**

### **1\. Sociological Career Lore, Operational Identity and Surgical/Test-Range Gazetteer**

* **Occupation Designation:** **13\. Specialist** (Q-185 — Elite Niche Mastery: Trauma Surgery, Systems Engineering, Robotics, Cybersecurity, Biotechnology, Precision Piloting, Forensics, Extreme Athletics, and Master Restoration)  
* **EUFT Base Wealth Score:** **Base WS 3** (23 Cr \= Base 0 \[10 Cr\] x 2.30 skilled professional consulting, medical/technical retainer, and specialized hazard-pay baseline under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit); combines with Origin WS Mod, Faction WS Mod, **\+1 WS per 5-Rank practiced Vocation stage** across Stages 1–6 per LAW-15, and Background Trait adjustments up to the global **Max \+2 WS Background Trait Cap** per LAW-04)  
* **Sociological Career Overview (LAW-27 Verbatim Restoration):**  
  * A Specialist focuses on a specific area of expertise, providing unique skills and abilities that make them valuable to their team in various situations. A specialist's expertise can range from technology and engineering to psychic powers and artistic expression.  
  * These characters often excel in their chosen field, allowing them to tackle challenges and solve problems that other characters might struggle with. Their specialized knowledge and skills can be crucial in overcoming obstacles, gathering information, or supporting the team in combat and non-combat situations.  
* **Canonical Exemplar Surgical Theaters, Orbital Test-Ranges and Conservation Ateliers (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)):  
  * **Aurelia Patrician Bio-Sculpting Clinics & Ascendancy Anomaly-Response Suites (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) & [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit)): Secular alabaster-and-gold dermal restoration theaters (LAW-37) pursuing classical anatomical symmetry, paired with cobalt Ascendancy field laboratories calibrating handheld Psycholith multi-spectrum diagnostic scanners (LAW-40).  
  * **Premius Corporate Augmentation Suites & Entari Antiquities Conservation Ateliers (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) & [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit)): Secular gleaming-white trauma bays (LAW-37) where four-arm surgical rigs install neural prosthetics, and sunlit Combine conservation studios (LAW-39) where master restorers clean priceless relics with ultrasonic micro-brushes.  
  * **Draconis Guild Apothecary Vaults & Alterian Harmonic Life-Sanctums (**[1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) & [1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit)): Stone-arched alchemical laboratories distilling volatile restorative elixirs over blue spirit-flames and crystalline resonance chambers where [1.03.Aeld.Alterian (Celestine)](https://docs.google.com/document/d/1mb92HVgtL3Ssl_gdeRhdQ7AblfDp20NZDhKM1UFqEsI/edit) Life-Singers restore damaged tissue through sustained acoustic chords.  
  * **Copia Under-Spire Street Cyber-Clinics & Outworld Canyon Test-Tracks (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) & [1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit)): Gritty TL 3 basement cyber-surgery chairs (LAW-35) wiring unindexed surplus optics alongside alkali-dust trauma stations and outlaw grav-racing canyons.  
  * **Auluran Root-Mender Groves, Mekan Hard-Vacuum Drydocks & Syndess Neural Cradles (**[1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit), [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit), & [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)): Living bryophyte healing sanctuaries, zero-organic Consensus exterior hull-welding berths (LAW-39), and zero-latency [1.03.Kitin.Syndess](https://docs.google.com/document/d/1R91TiFduNutCAoQQlbuqc3NlKM_MQxM0bnCW5MmX_QQ/edit) synaptic surgical and interceptor-pilot immersion pods.

### **2\. Canonical Professional Skills (20 SP Allocation at 0 CP — Rank 11 Creation Cap, LAW-05, LAW-12, LAW-15, LAW-17, LAW-20, LAW-21, LAW-22 & LAW-43 Governance)**

Operators selecting **Specialist** receive **20 Skill Points (SP)** at 0 CP to distribute across **Any 5 Physical, Knowledge, or Vocation Skills within the Operator's declared specialized training field** (1 SP \= 1 Skill Rank; Rank 11 Base Skill Creation Cap across combined background and customization points, Rank 6 Trained recommended operational baseline):

| Eligible Specialist Skill Pillar (5 Chosen Skills Total) | Governing Base & Creation Cap | Niche Mastery, Trauma, Engineering & Piloting Governance (LAW-43) |
| :---- | :---- | :---- |
| **Physical Skills (7 Canonical Skills)** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) | **STR or AGI \| Rank 11 Cap** | Select from Acrobatics, Athletics (LAW-22 Swim speed), Escape Artist, Legerdemain, Piloting, Ride, or Stealth for *Space Pilots*, *Racing Pilots*, *Smugglers*, *Extreme Athletes*, *Explorers*, and surgical manual precision. |
| **Knowledge Skills (20 Theoretical Domains)** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit) & [1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | **INT (INT \+ WIS for Knowledge \[Technology\] per LAW-17) \| Rank 11 Cap** | Theoretical mastery across Knowledge (Medicine) (**CR 15 Mortality-State trauma stabilization** & 2x Long-Term Care per LAW-10 & LAW-21), Knowledge (Technology) (INT \+ WIS per LAW-17), Knowledge (Science, Physics, Ecology, Investigation, Navigation, Arcana, Psionics) per LAW-43. |
| **Vocation Skills (27 Practiced Careers)** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) | **INT / WIS / CHA \| Rank 11 Cap (+1 WS per 5-Rank practiced stage across Stages 1–6 per LAW-15)** | Applied trade execution across Vocation (Engineer) (**Rank 6+ Synthetic/Vehicle Structure Point repair vs. CR \= 15 \+ Area Structure Damage** per LAW-12), Electrician, Mechanic, Researcher, Alchemist, Artificer, Artist, Constable, Salvager, and Transporter (LAW-43). |
| **Declared Cyber / Media Niche Routing (Computers & Expression)** ([1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit) & [1.07.Social.Expression](https://docs.google.com/document/d/1mJbUSNe8oIMs5VHG1IuysXGxhK5ZZ7vZscQLBM370bo/edit)) | **INT (Computers) or CHA / AGI (Expression) \| Rank 11 Cap** | Specialists declaring *Cybersecurity Expert*, *Roboticist*, or *Gamer* may include standalone Core Mental Skill **Computers** as 1 of their 5 specialized-field skills; *Artist* Specialists may pair Vocation (Artist) with 1 **Expression** discipline. |

* **Specializations (LAW-05) & Psychic / Metafocus Specialists (LAW-15, LAW-20):** Purchasing any 1-SP Skill Specialization (Ranks 1–10, [1.07.Mechanics.Specialization](https://docs.google.com/document/d/17eBeZumKO-iLADA-ULiT74NWRQMXr96pq2kdTDK1afM/edit)) — such as *Neurosurgery* (First Aid and surgical specialties under Knowledge \[Medicine\]), *Starship Fusion Drives* (Vocation \[Engineer\]), *Zero-G Interceptor Helm* (Piloting), or *Neural Intrusion Countermeasures* (Computers) — requires **Base Skill Rank 6+** in the parent skill (and is required before applying the Expertise trait bonus below). Specialists whose niche encompasses psychic or metaphysical research (LAW-27 lore) require *Awakened* to channel [4.00.Mental](https://docs.google.com/document/d/1HjcBpX83gSPxpQHwMsAXhyf8v8q6w2zBq7dG39CqFd0/edit) or sister disciplines, strictly obeying the **2 x Personal ML starting Focus cap** (LAW-15) and **0 KP Essence-only Metaphysics** (LAW-20).

### **3\. Dual-Access Recommended Features (-1 CP Discount: 2 CP Instead of 3 CP, Min 1 CP Floor — RIP-006)**

Per **LAW-04** and **RIP-006** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) Sec. III), selecting **Specialist** (as Primary Occupation, or Secondary Occupation via *Background*) grants **\-1 CP Recommended Feature discount eligibility** (**2 CP** instead of **3 CP**, stacking with Species, Faction, and Origin discounts down to a **1 CP minimum floor**) across **100% of** [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) and [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) **PLUS** the **10 Curated Signature Specialist Features** below:

| Recommended Feature | Compendium Module | Discounted Cost | Precision Mastery, Surgical, Cyber & Piloting Synergy |
| :---- | :---- | :---- | :---- |
| **All Skill Features (Full Category)** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) & [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **2 CP** (min **1 CP**) | Complete category access across surgical, technical, vehicular, forensic, athletic, and artisanal skill enhancers. |
| **Biotechnologist** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | **2 CP** (min **1 CP**) | Accelerates bioware grafting, genetic diagnostics, and wetware synthesis for *Biotechnologists* and *Doctors*. |
| **Computer Specialist** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | **2 CP** (min **1 CP**) | Enhances Computers intrusion, cryptographic defense, and drone/simulation telemetry for *Cybersecurity Experts* and *Gamers*. |
| **Digital Expert** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | **2 CP** (min **1 CP**) | Sharpens rapid system diagnostics, sensor spoofing, and electronic warfare across networked hardware. |
| **Gifted Pilot** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | **2 CP** (min **1 CP**) | Elevates Piloting across high-G interceptors, blockade runners, and experimental canyon racers. |
| **Medic** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **2 CP** (min **1 CP**) | Boosts **CR 15 Knowledge (Medicine)** trauma triage, surgical recovery, and battlefield stabilization (**LAW-21**). |
| **Skill Focus** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **2 CP** (min **1 CP**) | Signature competence bonus to the Specialist's defining career skill. |
| **Skill Mastery** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **2 CP** (min **1 CP**) | Enables reliable Take 10 execution under crisis pressure across mastered professional skills. |
| **Skill Specialization** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **2 CP** (min **1 CP**) | Unlocks pinnacle narrow-domain focus (**Base Rank 6+** prerequisite per **LAW-05**, pairing with *Expertise*). |
| **Augmented** *(Cross-Category Staple)* | [1.08.SpecialFeatures](https://docs.google.com/document/d/1pLY8QKc1mc3TaLAEi2Ox_6UfppOd6OfzgzkMrBKrK7c/edit) | **2 CP** (min **1 CP**) | Integrates cybernetic surgical arms, neural rig links, or optic suites (mandatory EUFT **Cr / WS** hardware cost per **LAW-13**). |
| **Technologist** *(Cross-Category Staple)* | [1.08.SpecialFeatures](https://docs.google.com/document/d/1pLY8QKc1mc3TaLAEi2Ox_6UfppOd6OfzgzkMrBKrK7c/edit) | **2 CP** (min **1 CP**) | Streamlines Knowledge (Technology) (**INT \+ WIS** per **LAW-17**) and Vocation (Engineer) prototype integration. |

### **4\. Playable Specialist Career Archetypes (All 13 Canonical Specializations) and Layer-1 Persona Seeds**

Uniting **100%** of Source A ([1.06.Specialist.md](https://drive.google.com/file/d/11ELU9REb-ENRV0I6W27xyBeyxG3-bA76/view)), Source B ([1.06 OCCUPATION \- SPECIALIST](https://docs.google.com/document/d/1DlvEpYdmlGjJaLybxBqEUs_4VxWvPiLh-NNl7XHE734/edit)), and live Compendium career descriptions without omission (**LAW-27**), mapped to canonical **80-CP** [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) (**LAW-25**):

1. **Doctor:** Trauma surgeons, cyber-physicians, xenobiological healers, and emergency field medics capable of saving lives (**CR 15 Knowledge \[Medicine\]** per **LAW-21**) under extreme conditions — pairs with \#05 The Field Medic ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)) and \#88 The Cyberneticist and \#89 The Forensic Pathologist ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), *Medic*, and *Physical and Mental Resilience*.  
2. **Engineer:** Chief starship drive engineers, reactor diagnosticians, and precision systems architects keeping complex hardware and Synthetic/Vehicle Structure (**Vocation \[Engineer\] Rank 6+** per **LAW-12**) operational — pairs with \#24 The Maintenance Chief ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)) and \#81 The Maker and \#94 The Technician ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), and *Technological Proficiency*.  
3. **Roboticist:** Automata designers, drone-swarm programmers, and synthetic-chassis technicians building and maintaining intelligent machines — pairs with \#92 The Roboticist ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), Vocation (Engineer), Computers, and *Technologist*.  
4. **Cybersecurity Expert:** Intrusion specialists, white-hat cryptographic defenders, and neural-net deckers breaching or fortifying digital networks — pairs with \#43 The Slicer ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)) and \#82 The Decker, \#87 The Cryptographer, and \#98 The Net-Architect ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), *Computer Specialist*, and *Problem-Solving*.  
5. **Biotechnologist:** Gene-splicers, bioware sculptors, cloning specialists, and wetware integration experts — pairs with \#80 The Geneticist and \#97 The Biologist ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), Knowledge (Medicine, Science), Vocation (Researcher, Alchemist), and *Biotechnologist*.  
6. **Space Pilot:** Ace helm officers, orbital shuttle captains, and deep-void intercept pilots mastering high-G and microgravity flight — pairs with \#34 The Ace ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), \#18 The Shipmaster ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), and \#90 The Navigator ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), Piloting, Knowledge (Navigation), and *Gifted Pilot*.  
7. **Explorer:** Technical xeno-surveyors, anomaly analysts, and deep-ruin expedition specialists equipped for hazardous scientific discovery — pairs with \#33 The Pioneer and \#35 The Pathfinder ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)) and \#77 The Relic Hunter, \#91 The Planetologist, and \#95 The Xenologist ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), and *Adaptability*.  
8. **Smuggler:** Blockade runners, sensor-spoofing cargo pilots, and covert logistics specialists slipping high-value payloads past customs cordons — pairs with \#44 The Smuggler and \#39 The Privateer ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), Piloting, Stealth, Vocation (Transporter), and *Resourcefulness*.  
9. **Bounty Hunter:** Licensed skip-tracers, forensic manhunters, and precision capture specialists tracking elusive fugitives across star systems — pairs with \#28 The Manhunter ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), \#23 The Bailiff ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), and \#84 The Detective ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), Knowledge (Investigation), and Vocation (Constable).  
10. **Racing Pilot:** Grav-racer champions, atmospheric canyon flyers, and experimental test pilots pushing propulsion frames beyond factory tolerances — pairs with \#40 The Racer and \#37 The Daredevil ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), Piloting, Vocation (Mechanic), and *Expertise*.  
11. **Extreme Athlete:** Zero-G competitors, high-altitude free-climbers, and peak-conditioning physical prodigies performing extraordinary kinetic feats — pairs with \#36 The Acrobat, \#37 The Daredevil, and \#49 The Escapologist ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), Acrobatics, Athletics (**LAW-22**), and Escape Artist.  
12. **Gamer:** Professional simulation tacticians, competitive VR arena champions, and remote drone-rig prodigies with lightning-fast reflexes — pairs with \#43 The Slicer ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)) and \#82 The Decker and \#93 The Tactician ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), Computers, Piloting, and *Digital Expert*.  
13. **Artist:** Master restorers, holo-sculptors, precision calligraphers, and technical artisans whose craft demands surgical manual precision and eye for detail — pairs with \#32 The Virtuoso ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)) and \#81 The Maker ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), Vocation (Artist), Knowledge (Appraisal), and *Expertise*.  
* **Composable Layer-1 (\[CONTENT PROMPT\]) Specialist Persona Seeds (LAW-42):**  
  * **Premius Quad-Arm Cyber-Implant Surgeon (LAW-37):** Composed [1.03.Humans.Premian](https://docs.google.com/document/d/16Cnj_eZxoodQMveNCzKDh2C-hy__GxGcSdeKbZt84H0/edit) Doctor (\#88 The Cyberneticist, [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit)) inside a gleaming white corporate surgical suite flanked by four ceiling-suspended chrome micro-manipulator arms, calibrating an emerald laser-osteotome over an open neural socket.  
  * **Ascendancy Field-Anomaly Analyst (LAW-40):** Focused [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) Explorer (\#91 The Planetologist, raised in [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)) in a fitted cobalt-and-white technical tunic crouched beside a shimmering spatial distortion, taking multi-band telemetry on a compact handheld *Psycholith* diagnostic scanner.  
  * **Entari Master Antiquities Restorer (LAW-39):** Steady-handed [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) Artist (\#32 The Virtuoso, raised in [1.05.Leisure](https://docs.google.com/document/d/1fEvVkCSLTl66kXXiKhLGmVlaUI4jdnLHZ8sYAPeCw0o/edit)) wearing flip-down binocular magnifier loupes in a sunlit conservation atelier, lifting mineral encrustation from an ancient painted amphora with an ultrasonic micro-brush.  
  * **Syndess Zero-Latency Apex Pilot / Bio-Surgeon:** Immersed [1.03.Kitin.Syndess](https://docs.google.com/document/d/1R91TiFduNutCAoQQlbuqc3NlKM_MQxM0bnCW5MmX_QQ/edit)\-linked Space Pilot (\#34 The Ace, [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) interfaced directly into a living *Vespid*\-Razorwing neural cockpit via glistening emerald synaptic filaments with instantaneous reflex feedback.

# **Part III — Unified 13-Trait Catalog (4 Universal \+ 9 Specialized) and EUFT Surgical, Cyber-Diagnostic & Precision Flight Kit**

## **1\. Unified Specialist Occupational Traits (Select 2 Free at 0 CP \| \+1 CP / 1 AP per Extra Trait)**

Every **Specialist** selects **2 Free Occupational Traits at 0 CP** from the 13 unified options below (1–4 Universal Common Traits and 5–13 Specialized Specialist Traits, preserving 100% of Source A and Source B prose without duplicate tables per **LAW-27**), and may purchase additional traits at **1 CP each** during creation or **1 AP each** in play. All selections obey the **Cross-Pillar Non-Stacking Same-Bonus Guardrail** and the **Maximum \+2 WS Background Trait Cap** (**LAW-04**):

### **Universal Common Occupational Traits (1–4)**

1. **Background (Secondary Occupation Access):**  
   1. **Unabridged Career Description:** Prior career as an academic scholar, builder, military corpsman, or covert agent before focusing on an elite niche specialty.  
   2. **Canonical Mechanical Benefit:** **Gain 1 Occupational Trait from a chosen Secondary Occupation** (and unlock that Secondary Occupation's trait roster and Curated Recommended Features at \-1 CP for subsequent 1-CP / 1-AP customization; does not grant a second 20-SP pool or second Base WS). May be taken multiple times, selecting a different trait each time.  
2. **Trade Tools (Universal — LAW-04 & LAW-36 Bound):**  
   1. **Unabridged Career Description:** Masterwork surgical kits, custom neural-slicing decks, multi-spectrum diagnostic scanners, precision calibration rigs, or high-G flight harnesses.  
   2. **Canonical Mechanical Benefit (LAW-04):** **\+2 Equipment bonus** toward career-appropriate diagnostic, technical, medical, artisanal, or piloting gear checks ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit); *stacks with Technological Proficiency's explicit \+1 additional Equipment modifier when operating specialized advanced-tech tools*).  
3. **High Pay (Universal — LAW-04 Bound):**  
   1. **Unabridged Career Description:** Retained on top-tier surgical fellowships, corporate research-and-development contracts, or bespoke test-pilot hazard retainers.  
   2. **Canonical Mechanical Benefit (LAW-04):** **\+2 Starting Wealth Score (WS) bonus** *(raising Specialist's Base WS 3 to WS 5 \= 40 Cr before Faction/Origin/Vocation modifiers, subject to the global* **Max \+2 WS Background Trait Cap** *across all Faction, Origin, and Occupation Traits combined; further starting Wealth increases use Benefit \[Wealth\] in* [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) *or EUFT CP-to-WS tiers in* [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)*)*.  
4. **Professionalism (Universal):**  
   1. **Unabridged Career Description:** Certified credentials and peer recognition across medical boards, pilots' guilds, conservation fellowships, and technical societies.  
   2. **Canonical Mechanical Benefit:** **\+2 Reputation bonus** within relevant professional, scientific, clinical, or technical circles.

### **Specialized Specialist Career Traits (5–13)**

5. **Adaptability (Source A & Source B):**  
   1. **Unabridged Career Description:** Ability to quickly learn and adapt to new technologies, environments, or situations.  
   2. **Canonical Mechanical Benefit:** **\+2 bonus to one specific Skill Check; may reassign the chosen Skill daily after a Full Rest.**  
6. **Expertise (Source A, Source B & Q-172 Hub — LAW-05 Bound):**  
   1. **Unabridged Career Description:** In-depth knowledge and experience in a particular area.  
   2. **Canonical Mechanical Benefit (LAW-05):** **\+2 bonus to one chosen Skill Specialization** *(requires* **Base Skill Rank 6+ \[Trained\]** *in the parent skill and at least 1 purchased Rank in that Specialization per LAW-05 and* [1.07.Mechanics.Specialization](https://docs.google.com/document/d/17eBeZumKO-iLADA-ULiT74NWRQMXr96pq2kdTDK1afM/edit)*; obeys LAW-04 Cross-Pillar Non-Stacking)*.  
7. **Leadership (Source A, Source B & Q-172 Hub):**  
   1. **Unabridged Career Description:** Ability to lead a team or make critical decisions.  
   2. **Canonical Mechanical Benefit:** **\+2 bonus to Leadership checks** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit); *obeys LAW-04 Cross-Pillar Non-Stacking*).  
8. **Physical and Mental Resilience (Source A, Source B & Q-172 Hub — LAW-04 Bound):**  
   1. **Unabridged Career Description:** Ability to endure harsh conditions or high-stress situations.  
   2. **Canonical Mechanical Benefit (LAW-04):** **\+1 bonus to Fortitude (Stamina) Saving Throws and Checks and \+1 bonus to Willpower (Wisdom) Saving Throws and Checks** ([1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit); *obeys Cross-Pillar Non-Stacking with identical \+1 Fortitude or \+1 Willpower background traits*).  
9. **Problem-Solving (Source A & Source B):**  
   1. **Unabridged Career Description:** Ability to solve complex problems and overcome obstacles.  
   2. **Canonical Mechanical Benefit:** **Once per day (recharging on a Full Rest), may reroll one Mental Skill Check** (Academics, Alertness, Computers, any Knowledge, or any Vocation check).  
10. **Resourcefulness (Source A & Source B):**  
    1. **Unabridged Career Description:** Ability to make the most out of limited resources.  
    2. **Canonical Mechanical Benefit:** **Once per day (recharging on a Full Rest), roll one Skill Check of your choice at Advantage** (+1d10, keep highest 2 dice; [1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)).  
11. **Team Player (Source A & Source B):**  
    1. **Unabridged Career Description:** Ability to communicate effectively and collaborate with others.  
    2. **Canonical Mechanical Benefit:** **Grants an additional \+1 to Aid Another bonuses** granted to allies on cooperative surgical, engineering, flight-crew, or tactical checks ([1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)).  
12. **Technological Proficiency (Source A, Source B & Q-172 Hub — LAW-17 Bound):**  
    1. **Unabridged Career Description:** Proficiency in advanced technology.  
    2. **Canonical Mechanical Benefit (LAW-17):** **\+2 bonus to Knowledge (Technology) (INT \+ WIS Perception Base) checks** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) & [1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) **and an additional \+1 Equipment bonus when operating specialized professional tools.**  
13. **Versatility (Source A, Source B & Q-172 Hub — LAW-19 & LAW-20 Bound):**  
    1. **Unabridged Career Description:** Ability to fulfill multiple roles within a team.  
    2. **Canonical Mechanical Benefit (LAW-19 & LAW-20):** **Permanently increases Maximum Karma Pool (Max KP) by \+1** above Base 3 \+ max(0, Sum of 6 Attributes) ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *0 KP may ever be spent on Metaphysics per LAW-20*).

### **2\. Deterministic EUFT Surgical, Cyber-Diagnostic and Precision Specialist Kit (CR 14–CR 34 — LAW-03, LAW-08, LAW-12, LAW-13, LAW-35)**

Grounded in [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), [2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit), [2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit), [2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit), and [2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit) (Item CR \<= WS auto-buys for 0 liquid Cr; Clean Down-Tier \-1 TL drops \-5 CR & 75% Cr with 0 Flaw vs. Jury-Rigged \-5 CR rolling 2d10 Unreliable on Nat 2–3 per LAW-35):

| Specialist / Precision Niche Item & Category | Tech / Meta | Crafting CR | Exact EUFT Value | UDU, Armor Domain & Mechanical Utility (LAW-03, LAW-12, LAW-13, LAW-35) |
| :---- | :---- | :---- | :---- | :---- |
| **Photonic Micro-Surgical & Ultrasonic Conservation Rig** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 14** | **480 Cr** | 2 Sockets; Base 10 (160 Cr) x 3.00 (+4 CR); coherent light-scalpel, binocular magnifier loupes, and ultrasonic micro-brush case granting \+2 Masterwork Equipment bonus to CR 15 Knowledge (Medicine) surgery (LAW-21) or Vocation (Artist) conservation. |
| **Custom Neural-Slicing & Multi-Spectrum Diagnostics Deck** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 18** | **1,472 Cr** | 2 Sockets; Base 15 (640 Cr) x 2.30 (+3 CR); hardened intrusion deck and field anomaly analyzer granting \+2 Equipment bonus to Computers cybersecurity checks and Knowledge (Technology) (INT \+ WIS per LAW-17) diagnostics. |
| **High-G Interceptor & Hard-Vacuum EVA Flight Suit** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | TL 4 | **CR 22** | **4,480 Cr** | 3 Sockets; Base 20 (2,560 Cr) x 1.75 (+2 CR); **Wearable Domain DR 4** pressure-compensated flight and EVA repair suit (+1 Diminishing Returns bonus DR across domains per LAW-03), anti-G bladders (+2 Fortitude vs. high-G blackout), and 8-hour vacuum life support (TL 3 Clean Down-Tier CR 17 \= 1,120 Cr per LAW-35). |
| **Quad-Arm Micro-Manipulator Surgical & Engineering Harness** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 4 | **CR 26** | **13,312 Cr** | 4 Sockets; Base 25 (10,240 Cr) x 1.30 (+1 CR); four articulated servo-stabilized chrome micro-arms with laser-osteotome and plasma micro-torch, granting \+3 Equipment bonus to cyber-implant surgery and Vocation (Engineer) Rank 6+ Synthetic/Vehicle SP repair (LAW-12). |
| **Zero-Latency Synaptic Reflex & Rig Interface** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | TL 4 | **CR 30** | **40,960 Cr** | 2 Nodes (2 CP Cybernetic/Bioware Augmentation \+ mandatory 40,960 Cr / WS 30 hardware cost per **LAW-13**); Base 30 (40,960 Cr) x 1.00; direct neural cradle/helm interface granting \+2 Equipment bonus to Piloting or remote drone/VR Computers rigs and \+1 Initiative while linked. |
| **Sterile Bio-Sculpting & Cyber-Surgical Theater Module** ([2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit)) | TL 4 | **CR 34** | **122,880 Cr** | 1 Module (20x20 ft shipboard or clinic bay; 2% \= 2,457.6 Cr annual upkeep); Base 30 (40,960 Cr) x 3.00 (+4 CR); positive-pressure sterile operating theater, biometric vitals holo-arch, and bioware/prosthetic fabrication cradle supporting Tier 3 Industrial (x200 PP) medical/cybernetic work. |

# **Part IV — Composable Layer-1 \+ Layer-2 HI-FI INK Character Visual Matrix (11 Polities)**

## **1\. Modular 3-Layer HI-FI INK Assembly Link (LAW-36–LAW-42 / 00.03)**

Per **LAW-42 (RIP-079)**, all static rendering tokens, technical shot framing templates (**FORM 1 through FORM 6**), and NEGATIVE PROMPT guardrails reside **exclusively** in standalone root authority [00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) and are never duplicated here. Combine **(Layer 1\) \[CONTENT PROMPT\]** (CONTEXT persona, species anatomy from [1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit), surgical/technical attire, and precision instruments below) \+ **(Layer 2\) \[GUIDANCE PROMPT\]** (STYLE, PALETTE, and ATMOSPHERE / TOKENS below, plus optional habitat scenery from [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)) \+ **(Layer 3\) \[RENDERING PROMPT\]** (1. MASTER, 2\. CLOSE-UP, or 3\. CHARACTER CONCEPT SHEET in [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)).

* **Career Persona Spectrum:** Trauma Surgeon, Cyber-Doc, Test Pilot, Anomaly Analyst, Master Restorer. **Core Visual Focus:** Pinnacle Niche Mastery, Surgical Precision, High-Stakes Execution.

## **2\. Unabridged 11-Polity Specialist Character Profiles (01–11)**

14. **IMPYRIUM DOMINION (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) — Imperial Master Bio-Sculptor, LAW-36, LAW-37 & LAW-40):  
    1. **CONTEXT (\[CONTENT PROMPT\]):** An Imperial Master Bio-Sculptor in gold-trimmed white clinical vestments guiding a coherent photonic dermal-regenerator to erase every trace of a dueling scar from a reclining patrician — pursuing flawless civic symmetry alongside anatomical health (LAW-37 secular perfectionism).  
    2. **STYLE (\[GUIDANCE PROMPT\]):** Patrician Bio-Sculpting Clinic, Classical Anatomical Perfectionism.  
    3. **PALETTE:** Clinical Alabaster White, Soft Gold Trim, Photonic Scalpel Rose-Pink.  
    4. **ATMOSPHERE / TOKENS:** Coherent light-scalpel, flawless dermal restoration, marble-and-glass surgical theater, serene mastery.  
15. **SYNDICATE (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) — Corporate Cyber-Implant Surgeon, LAW-36 & LAW-37):  
    1. **CONTEXT (\[CONTENT PROMPT\]):** A Corporate Cyber-Implant Surgeon flanked by four ceiling-suspended micro-jointed chrome surgical manipulators inside a gleaming white trauma suite, calibrating a green laser-osteotome over an open neural-prosthetic socket.  
    2. **STYLE (\[GUIDANCE PROMPT\]):** High-Tier Cybernetic Surgery, Sterile Corporate Augmentation Suite.  
    3. **PALETTE:** Surgical Suite White, Precision Laser Emerald-Green, Mirror Chrome, Instrument Housing Void Black.  
    4. **ATMOSPHERE / TOKENS:** Multi-jointed surgical arms, laser-osteotome, biometric vitals holo-arch, clinical exactitude.  
16. **DRACON DYNASTY (**[1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) — Guild Master Apothecary-Alchemist):  
    1. **CONTEXT (\[CONTENT PROMPT\]):** A Guild Master Apothecary-Alchemist in a scorched leather apron and brass multi-lens magnifier goggles, decanting luminous crimson and cerulean restorative elixirs between blown-glass retorts over a blue spirit-flame.  
    2. **STYLE (\[GUIDANCE PROMPT\]):** Draconic Guild Apothecary, Volatile Elixir Mastery.  
    3. **PALETTE:** Luminous Elixir Crimson and Cerulean, Blown-Glass Clear, Brazier Flame Amber.  
    4. **ATMOSPHERE / TOKENS:** Graduated glass vials, aromatic vapor curls, stone mortar-and-pestle, meticulous measure.  
17. **OUTWORLDS (**[1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) — Frontier Trauma-Corpsman, LAW-36):  
    1. **CONTEXT (\[CONTENT PROMPT\]):** A Frontier Trauma-Corpsman kneeling in blasted red dirt beside a wounded settler, snapping shut a pneumatic pressure-tourniquet with practiced urgency beside a splayed-open armored trauma case marked with a crimson triage emblem.  
    2. **STYLE (\[GUIDANCE PROMPT\]):** Dust-Line Combat Triage, Frontier Emergency Medicine.  
    3. **PALETTE:** Crimson Triage Emblem, Alkali Dirt Brown, Arterial Red, Sterile Gauze White.  
    4. **ATMOSPHERE / TOKENS:** Armored trauma-kit, auto-injector, battlefield urgency, steady hands under fire.  
18. **COALITION (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) — Back-Alley Street-Clinic Cyber-Doc, LAW-35 & LAW-36):  
    1. **CONTEXT (\[CONTENT PROMPT\]):** A Back-Alley Street-Clinic Cyber-Doc leaning over a battered TL 3 hydraulic dental-style operating chair beneath a flickering neon surgical lamp, wiring an unindexed military-surplus optic into a client's socket with worn micro-forceps.  
    2. **STYLE (\[GUIDANCE PROMPT\]):** Under-Spire Street Cyber-Clinic, Gritty Black-Market Surgery.  
    3. **PALETTE:** Oxidized Tray-Rust, Flickering Neon Cyan-White, Deep Basement Shadow.  
    4. **ATMOSPHERE / TOKENS:** Surplus cyber-optic, micro-solder forceps, reclined operating chair, raw survival medicine.  
19. **AULURAN CLANS (**[1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit) — Auluran Symbiotic Flesh-Mender):  
    1. **CONTEXT (\[CONTENT PROMPT\]):** An Auluran Symbiotic Flesh-Mender pressing warm, luminous emerald healing-bryophytes onto a lacerated shoulder inside a tranquil root-sanctuary as soothing bio-regenerative light knits tissue together.  
    2. **STYLE (\[GUIDANCE PROMPT\]):** Symbiotic Bio-Regeneration, Living Poultice Medicine.  
    3. **PALETTE:** Bioluminescent Bryophyte Green, Soft Healing Gold-White, Warm Natural Skin.  
    4. **ATMOSPHERE / TOKENS:** Glowing medicinal moss, gentle healing hands, living sanctuary glow, visible relief.  
20. **ALTERIAN ENCLAVE (**[1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) — Alterian Harmonic Life-Singer, LAW-36):  
    1. **CONTEXT (\[CONTENT PROMPT\]):** An Alterian Harmonic Life-Singer intoning pure, sustained vocal chords into a suspended focal healing-prism, bathing a resting patient in shimmering concentric waves of cellular-restorative light.  
    2. **STYLE (\[GUIDANCE PROMPT\]):** Acoustic-Aether Cellular Restoration, Sanctum Resonance Healing.  
    3. **PALETTE:** Prismatic Sound-Wave Cyan and Gold, Clear Quartz White, Soft Violet Aura.  
    4. **ATMOSPHERE / TOKENS:** Suspended focal crystal, visible harmonic ripples, luminous restoration aura, serene sanctuary.  
21. **IMPYRIUM ASCENDANCY (**[1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) — Anomaly-Response Specialist, LAW-36 & LAW-40):  
    1. **CONTEXT (\[CONTENT PROMPT\]):** An Ascendancy Anomaly-Response Specialist in a fitted cobalt technical uniform crouched beside a shimmering spatial distortion, taking real-time multi-band readings on a compact handheld Psycholith diagnostic scanner with concentrated intensity.  
    2. **STYLE (\[GUIDANCE PROMPT\]):** Clean Field-Anomaly Diagnostics, High-Precision Scientific Triage.  
    3. **PALETTE:** Specialist Tunic Cobalt-Blue, Diagnostic Indicator Cyan-Amber, Crisp Psycholith White Trim.  
    4. **ATMOSPHERE / TOKENS:** Handheld multi-spectrum scanner, focused brow, shimmering field-anomaly, calibrated composure.  
22. **ENTARI COMBINE (**[1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) — Master Combine Conservation Specialist, LAW-39):  
    1. **CONTEXT (\[CONTENT PROMPT\]):** A Master Combine Conservation Specialist wearing precision flip-down binocular magnifiers inside a sunlit atelier, delicately lifting centuries of mineral encrustation from a priceless painted ceramic amphora with an ultrasonic micro-brush.  
    2. **STYLE (\[GUIDANCE PROMPT\]):** High-Antiquity Conservation Atelier, Ultrasonic Fine-Art Restoration.  
    3. **PALETTE:** Terracotta Clay Ochre, Fine Sable-Brush Gold, Crisp Daylight White.  
    4. **ATMOSPHERE / TOKENS:** Ancient painted vessel, ultrasonic micro-brush, binocular loupe-glasses, breathless steadiness.  
23. **MEKAN COLLECTIVE (**[1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) — Zero-G Micro-Hull Maintenance Unit, LAW-39):  
    1. **CONTEXT (\[CONTENT PROMPT\]):** A Zero-G Micro-Hull Maintenance Unit — a compact, zero-organic spherical Consensus repair-chassis clinging magnetically to an exterior starship hull in hard vacuum, sealing a micrometeorite breach with a focused blue plasma-welding beam.  
    2. **STYLE (\[GUIDANCE PROMPT\]):** Zero-Organic EVA Damage-Control Unit, Vacuum Hull-Sealing Precision.  
    3. **PALETTE:** Plasma-Arc Cyan-Blue, Brushed Hull Alloy, White-Hot Weld Sparks, Deep Space Void Black.  
    4. **ATMOSPHERE / TOKENS:** Precision plasma-torch, alloy hull-patch, hard-vacuum starfield, tireless autonomous repair.  
24. **KITIN COLLECTIVE — THE STAR HIVE (**[1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit) — Syndess-Linked Bio-Surgeon / Apex Interceptor Pilot):  
    1. **CONTEXT (\[CONTENT PROMPT\]):** A [1.03.Kitin.Syndess](https://docs.google.com/document/d/1R91TiFduNutCAoQQlbuqc3NlKM_MQxM0bnCW5MmX_QQ/edit)\-Linked Bio-Surgeon or Apex Interceptor Pilot interfaced directly into a living surgical cradle or Vespid-Razorwing neural cockpit through glistening emerald synaptic filaments with zero input latency.  
    2. **STYLE (\[GUIDANCE PROMPT\]):** Direct Synaptic Wetware Integration, Zero-Latency Bio-Specialist.  
    3. **PALETTE:** Emerald Synaptic Dermis, Glossy Obsidian Chitin Rings, Pulsating Cyan Filaments, Hive-Amber.  
    4. **ATMOSPHERE / TOKENS:** Synaptic interface cords, living micro-surgical tendrils, neural immersion pod, instantaneous reflex link.
