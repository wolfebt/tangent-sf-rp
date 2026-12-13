---
id: occupation-builder
v6_id: occupation_builder
queue_id: Q-175
name: Builder
category: occupations
field: Engineering & Crafting
base_ws: 3
starting_wealth: 3
wealth_modifier: Base WS 3
economic_context: >-
  23 Cr unadorned guild-journeyman and shipyard-retainer baseline under
  1.01.StartingWealthAndMeta and 2.00.WealthAndLiquidity; combines with Origin
  WS Mod, Faction WS Mod, +1 WS per 5-Rank practiced Vocation stage across
  Stages 1–6 per LAW-15, and Background Trait adjustments up to the global Max
  +2 WS trait cap
overview: >-
  A builder character would be responsible for creating, repairing, and
  modifying various items, equipment, and structures. This character would have
  a diverse set of skills and knowledge in various fields, such as engineering,
  materials science, and technology. They would need to be able to understand
  and work with a variety of materials, and be able to design and build
  structures that are both functional and aesthetically pleasing. They would
  also need to be able to troubleshoot problems and make repairs when necessary.
  Builder characters are often essential to the success of any group or
  community. They can provide the tools and structures that are necessary for
  survival, and they can help to improve the quality of life for everyone.
recommended_feature_category: Skill Features
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
professional_skills: &ref_0
  - Vocation (Any)
  - Knowledge (Physics)
  - Knowledge (Science)
  - Technology
recommended_skills: *ref_0
archetypes:
  - The Maintenance Chief
  - The Cyberneticist
  - The Maker
  - The Architect
  - The Armorer
  - The Roboticist
  - The Magus
traits:
  - Background
  - Trade Tools
  - High Pay
  - Professionalism
  - Adaptability
  - Attention to Detail
  - Attention to Safety
  - Business Acumen
  - Creativity
  - Environmental Alertness
  - Mecha-Physics
  - Machine Affinity
  - Patience
  - Persistence
  - Problem-Solving Skills
  - Teamwork
  - Technical Knowledge
  - Technological Aptitude
  - Time Management
traits_detail:
  - id: trait-background
    name: Background
    tier: Common
    classification: Occupational Trait
    description: >-
      Prior service as a military sapper, salvage drifter, scholar-researcher,
      or guild merchant before focusing on full-time fabrication.
    desc: >-
      Prior service as a military sapper, salvage drifter, scholar-researcher,
      or guild merchant before focusing on full-time fabrication.
    mechanic: >-
      Gain 1 Occupational Trait from a chosen Secondary Occupation and unlock
      both the Primary and Secondary Occupations' trait lists (and Secondary
      Occupation Curated Recommended Feature discount eligibility) for
      additional 1-CP / 1-AP selections (grants 0 extra free 20-SP pools and 0
      extra Base WS). May be taken multiple times.
    mechanics: >-
      Gain 1 Occupational Trait from a chosen Secondary Occupation and unlock
      both the Primary and Secondary Occupations' trait lists (and Secondary
      Occupation Curated Recommended Feature discount eligibility) for
      additional 1-CP / 1-AP selections (grants 0 extra free 20-SP pools and 0
      extra Base WS). May be taken multiple times.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-trade-tools
    name: Trade Tools
    tier: Common
    classification: Occupational Trait
    description: >-
      Personal mobile workshop rigs, plasma cutters, diagnostic drones, harmonic
      tuning forks, or masterwork hydro-spanners.
    desc: >-
      Personal mobile workshop rigs, plasma cutters, diagnostic drones, harmonic
      tuning forks, or masterwork hydro-spanners.
    mechanic: >-
      +2 Equipment bonus toward career-appropriate engineering, repair, or
      fabrication gear requisition and tool-assisted checks (stacks with Machine
      Affinity's explicit additional +1 from Equipment Bonus, but does not stack
      with duplicate base +2 Equipment Background Traits).
    mechanics: >-
      +2 Equipment bonus toward career-appropriate engineering, repair, or
      fabrication gear requisition and tool-assisted checks (stacks with Machine
      Affinity's explicit additional +1 from Equipment Bonus, but does not stack
      with duplicate base +2 Equipment Background Traits).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-high-pay
    name: High Pay
    tier: Common
    classification: Occupational Trait
    description: >-
      Retained as a chief imperial restorer, senior syndicate fab-director,
      luxury starship artisan, or master siege-smith.
    desc: >-
      Retained as a chief imperial restorer, senior syndicate fab-director,
      luxury starship artisan, or master siege-smith.
    mechanic: >-
      +2 Starting Wealth Score (WS) bonus (raising unadorned Builder Base WS 3
      to WS 5 before LAW-15 Vocation stages; subject to the global Max +2 WS cap
      across all Background Traits combined).
    mechanics: >-
      +2 Starting Wealth Score (WS) bonus (raising unadorned Builder Base WS 3
      to WS 5 before LAW-15 Vocation stages; subject to the global Max +2 WS cap
      across all Background Traits combined).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-professionalism
    name: Professionalism
    tier: Common
    classification: Occupational Trait
    description: >-
      Chartered guild master credentials, safety-board certification, and
      recognized craftsmanship across industrial sectors.
    desc: >-
      Chartered guild master credentials, safety-board certification, and
      recognized craftsmanship across industrial sectors.
    mechanic: >-
      +2 Reputation bonus within relevant engineering guilds, shipyards,
      fabrication bureaus, or polity institutions.
    mechanics: >-
      +2 Reputation bonus within relevant engineering guilds, shipyards,
      fabrication bureaus, or polity institutions.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-adaptability
    name: Adaptability
    tier: Basic
    classification: Occupational Trait
    description: >-
      Ability to adjust their approach based on the specific needs of each
      project.
    desc: >-
      Ability to adjust their approach based on the specific needs of each
      project.
    mechanic: >-
      +2 bonus to one specific chosen Skill Check; the Builder may reassign the
      chosen Skill once per day after a Full Rest (non-stacking if another
      Background Trait already grants a bonus to that currently assigned skill).
    mechanics: >-
      +2 bonus to one specific chosen Skill Check; the Builder may reassign the
      chosen Skill once per day after a Full Rest (non-stacking if another
      Background Trait already grants a bonus to that currently assigned skill).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-attention-to-detail
    name: Attention to Detail
    tier: Basic
    classification: Occupational Trait
    description: Meticulous and detail-oriented.
    desc: Meticulous and detail-oriented.
    mechanic: >-
      Mastercrafting Checks (2.00.CraftingAndValuation) are rolled at Advantage
      (+1d10, keep highest 2 dice).
    mechanics: >-
      Mastercrafting Checks (2.00.CraftingAndValuation) are rolled at Advantage
      (+1d10, keep highest 2 dice).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-attention-to-safety
    name: Attention to Safety
    tier: Basic
    classification: Occupational Trait
    description: >-
      Alertness of safety protocols and ensuring that their creations are safe
      to use.
    desc: >-
      Alertness of safety protocols and ensuring that their creations are safe
      to use.
    mechanic: Prototyping Checks (2.00.CraftingAndValuation) gain a +4 bonus.
    mechanics: Prototyping Checks (2.00.CraftingAndValuation) gain a +4 bonus.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-business-acumen
    name: Business Acumen
    tier: Basic
    classification: Occupational Trait
    description: >-
      Ability to handle financial and administrative aspects of their
      profession.
    desc: >-
      Ability to handle financial and administrative aspects of their
      profession.
    mechanic: >-
      +2 bonus to Knowledge (Business) / Vocation (Administrator) checks
      (1.07.Mental.Knowledge & 1.07.Mental.Vocation).
    mechanics: >-
      +2 bonus to Knowledge (Business) / Vocation (Administrator) checks
      (1.07.Mental.Knowledge & 1.07.Mental.Vocation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-creativity
    name: Creativity
    tier: Basic
    classification: Occupational Trait
    description: Creative mindset and ability to think outside the box.
    desc: Creative mindset and ability to think outside the box.
    mechanic: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above the Base 3 +
      max(0, Sum of 6 Attributes) ceiling (1.01.Karma; Karma applies strictly to
      non-metaphysical rolls and actions per LAW-20).
    mechanics: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above the Base 3 +
      max(0, Sum of 6 Attributes) ceiling (1.01.Karma; Karma applies strictly to
      non-metaphysical rolls and actions per LAW-20).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-environmental-alertness
    name: Environmental Alertness
    tier: Basic
    classification: Occupational Trait
    description: Alertness of environmental factors that could impact construction.
    desc: Alertness of environmental factors that could impact construction.
    mechanic: >-
      +2 bonus to Alertness checks (governed by Perception Base INT + WIS per
      1.01.Perception).
    mechanics: >-
      +2 bonus to Alertness checks (governed by Perception Base INT + WIS per
      1.01.Perception).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-mecha-physics
    name: Mecha-Physics
    tier: Basic
    classification: Occupational Trait
    description: Comprehensive understanding of physics.
    desc: Comprehensive understanding of physics.
    mechanic: >-
      +2 bonus to Knowledge (Physics) checks (1.07.Mental.Knowledge.N_T) and +2
      bonus to Vocation (Engineer) checks (1.07.Mental.Vocation; non-stacking on
      the same check per LAW-04).
    mechanics: >-
      +2 bonus to Knowledge (Physics) checks (1.07.Mental.Knowledge.N_T) and +2
      bonus to Vocation (Engineer) checks (1.07.Mental.Vocation; non-stacking on
      the same check per LAW-04).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-machine-affinity
    name: Machine Affinity
    tier: Basic
    classification: Occupational Trait
    description: Natural aptitude for working with machinery and tools.
    desc: Natural aptitude for working with machinery and tools.
    mechanic: >-
      Grants an additional +1 from any applicable Equipment Bonus when using
      proper tools, plus a +2 bonus to Technology checks (INT + WIS
      Perception Base per 1.01.Perception; the +2 Knowledge [Technology] bonus
      does not stack with Technological Aptitude on the same check).
    mechanics: >-
      Grants an additional +1 from any applicable Equipment Bonus when using
      proper tools, plus a +2 bonus to Technology checks (INT + WIS
      Perception Base per 1.01.Perception; the +2 Knowledge [Technology] bonus
      does not stack with Technological Aptitude on the same check).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-patience
    name: Patience
    tier: Basic
    classification: Occupational Trait
    description: Patience and willingness to put in the necessary time and effort.
    desc: Patience and willingness to put in the necessary time and effort.
    mechanic: >-
      Meticulous extended-time Skill Check bonuses (1.07.Mechanics.TimeAndFocus)
      are increased by +1 per stage of extended time invested.
    mechanics: >-
      Meticulous extended-time Skill Check bonuses (1.07.Mechanics.TimeAndFocus)
      are increased by +1 per stage of extended time invested.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-persistence
    name: Persistence
    tier: Basic
    classification: Occupational Trait
    description: Ability to persevere through challenges.
    desc: Ability to persevere through challenges.
    mechanic: +1 bonus to Willpower Saving Throws (1.01 CHARACTER CREATION).
    mechanics: +1 bonus to Willpower Saving Throws (1.01 CHARACTER CREATION).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-problem-solving-skills
    name: Problem-Solving Skills
    tier: Basic
    classification: Occupational Trait
    description: Strong analytical and problem-solving skills.
    desc: Strong analytical and problem-solving skills.
    mechanic: +2 bonus to Reason (Intellect) checks (1.01.Attributes).
    mechanics: +2 bonus to Reason (Intellect) checks (1.01.Attributes).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-teamwork
    name: Teamwork
    tier: Basic
    classification: Occupational Trait
    description: Ability to work well with others.
    desc: Ability to work well with others.
    mechanic: >-
      Grants an additional +1 to Aid bonuses
      (1.07.Mechanics.SynergyAndAdvantage) when assisting or coordinating crew
      fabrication and repair checks.
    mechanics: >-
      Grants an additional +1 to Aid bonuses
      (1.07.Mechanics.SynergyAndAdvantage) when assisting or coordinating crew
      fabrication and repair checks.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-technical-knowledge
    name: Technical Knowledge
    tier: Basic
    classification: Occupational Trait
    description: >-
      Deep understanding of the technical aspects of their craft, including
      knowledge of materials, tools, and techniques.
    desc: >-
      Deep understanding of the technical aspects of their craft, including
      knowledge of materials, tools, and techniques.
    mechanic: >-
      +2 bonus to one chosen Vocation Skill (1.07.Mental.Vocation; non-stacking
      if another Background Trait already grants a +2 bonus to that exact
      Vocation).
    mechanics: >-
      +2 bonus to one chosen Vocation Skill (1.07.Mental.Vocation; non-stacking
      if another Background Trait already grants a +2 bonus to that exact
      Vocation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-technological-aptitude
    name: Technological Aptitude
    tier: Basic
    classification: Occupational Trait
    description: Natural aptitude for understanding and operating advanced technology.
    desc: Natural aptitude for understanding and operating advanced technology.
    mechanic: >-
      +2 bonus to Technology checks (governed by Perception Base INT
      + WIS per 1.01.Perception; non-stacking with Machine Affinity on the same
      check).
    mechanics: >-
      +2 bonus to Technology checks (governed by Perception Base INT
      + WIS per 1.01.Perception; non-stacking with Machine Affinity on the same
      check).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-time-management
    name: Time Management
    tier: Basic
    classification: Occupational Trait
    description: Excellent time management skills.
    desc: Excellent time management skills.
    mechanic: >-
      Reduces Rushed time-compression penalties on Skill Checks by 2
      (1.07.Mechanics.TimeAndFocus).
    mechanics: >-
      Reduces Rushed time-compression penalties on Skill Checks by 2
      (1.07.Mechanics.TimeAndFocus).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
recommended_features: &ref_1
  - Skill Features
  - Artificer
  - Gearhead
  - Master Craftsman
  - Meticulous
  - Skill Focus
  - Skill Specialization
  - Steady
  - Benefit (Equipment)
  - Eidetic Constructor
  - Technologist
features: *ref_1
recommended_species:
  - Dwerg Human
  - Cyberform Human
  - Koda (Auluran Worker)
  - Protocol (Task Automaton)
  - Scrap (Junkframe Synthetic)
  - Biomechanical Synthetic
  - Human (Base)
  - Mekan (Assimilation Unit)
  - Digon (Gen-E)
  - Orll
  - Koban
  - Argynt Human
  - Brae Human
  - Risakin (Giant Folk)
  - Murex (Foundation Expression)
  - Kongi
  - Sefalin
  - Golem (Arcane Construct)
  - Sentient Machine (Free Droid)
  - Swarm (Micro-Drone Synthetic)
  - Weti
recommended_factions:
  - The Mekan Collective
  - Coalition of Independent Worlds
  - Incorporated Planetary Syndication (The Syndicate)
  - Technological Faction Template
  - Corporate Faction Template
  - Planetary Faction Template
  - Kitin Collective (The Star Hive)
  - The Outworlds
  - Artificial Life Faction Template
  - Hive Mind Faction Template
  - Industrial Faction Template
  - Mutant Faction Template
  - Post-apocalyptic Faction Template
  - Sentient Intelligence Faction Template
recommended_origins:
  - Industrial
  - Colony
  - Spacer
  - Agricultural
keywords: >-
  fabricator, structural-engineer, heavy-welder, blueprints, pneumatic-tools,
  architectural-grid, habitat-assembly, repair-drone, hydraulic-lift, hardhat,
  high-temp-torch, reinforced-scaffolding, modular-construction,
  precision-machining, forge-craft
negative_keywords: >-
  fragile-aestheticism, theoretical-philosophy-only, careless-demolition,
  aristocratic-idleness, ungrounded-mysticism, non-technical-bureaucrat,
  frivolous-courtier, destructive-anarchy
description: >-
  A builder character would be responsible for creating, repairing, and
  modifying various items, equipment, and structures. This character would have
  a diverse set of skills and knowledge in various fields, such as engineering,
  materials science, and technology. They would need to be able to understand
  and work with a variety of materials, and be able to design and build
  structures that are both functional and aesthetically pleasing. They would
  also need to be able to troubleshoot problems and make repairs when necessary.
  Builder characters are often essential to the success of any group or
  community. They can provide the tools and structures that are necessary for
  survival, and they can help to improve the quality of life for everyone.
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

# ***1.06.03. OCCUPATION***

## ***BUILDER (BASE WS 3\)***

* **Queue ID and Roster Classification:** **Q-175 — BACKGROUND MODULE — CLEAN EDITION** (Playable Occupation `03` of `13` in [operator/occupations/](https://drive.google.com/drive/folders/1uR5yP70lOAPrCYZit442Dw5-wju4DANc) within the `309` Active Native Google Documents of [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** `Tangent SFRP v1.0/operator/occupations/1.06.Builder`  
* **Breadcrumb and Symmetrical Background Authority (`LAW-01` through `LAW-43`):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (`Q-001`), standalone aesthetic engine [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`00.03`), [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (`Q-004`), [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) (`Q-007`), [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) (`Q-009`), [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) (`Q-011`), adjacent background hubs [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) (`Q-117`) and [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (`Q-160`), and parent career hub [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) (`Q-172`). Every Operator receives **`60 Background Skill Ranks`** at `0 CP` (`20 SR` Faction \+ `20 SR` Origin \+ `20 SR` Occupation; `Rank 11` Base Skill Creation Cap, `Rank 6+` Spec prerequisite per `LAW-05`, **`+1 WS` per `5-Rank` practiced Vocation stage** across Stages `1–6`, and **`2 x Personal ML` starting cap on Metafocus Discipline Focus Skills** per `LAW-15`), **`6 Free Background Traits`** at `0 CP` (`2` Faction \+ `2` Origin \+ `2` Occupation; `+1 CP / 1 AP` per extra trait, governed by Cross-Pillar Non-Stacking and **Max `+2 WS` total** across all Background Traits per `LAW-04`), and **Dual-Access Recommended Features** (`-1 CP` discount to `2 CP`, minimum `1 CP` floor per `RIP-006`). Enforces `2d10` Defender Wins All Ties & `0` Vitality-to-Health critical bypass (`LAW-06`, `LAW-10`), `AP` \= Award Points vs. `MP` \= Matrix Points & Weapon Penetration (`LAW-02`), Cross-Domain Diminishing Returns Armor DR (`LAW-03`), **`Vocation (Engineer) Rank 6+` Synthetic/Vehicle Structure Point repair** (`CR = 15 + Area Structure Damage` per `LAW-12`), **LAW-44 WIS Perception Track** (**`WIS + Skill Rank + INT bonus/penalty` for Alertness, Insight, and Technology**), **`0 KP` Essence-only Metaphysics** (`LAW-20`), mandatory EUFT `Ꞓ / WS` hardware cost on all augmentations (`LAW-13`), Personal **`TL 3 / ML 3` at `0 CP` baseline (**`LAW-32`, `LAW-34`, `LAW-35`), and strict 27-Vocation vs. 20-Knowledge skill taxonomy (LAW-43).  
* **Archive Provenance:** Synthesized `100%` unabridged from Source A ([1.06.Builder.md](https://drive.google.com/file/d/1o9KciXS5m3w4YEHGr-gBOAWxBj4GfMZ8/view)) and Source B ([1.06 OCCUPATION \- BUILDER](https://docs.google.com/document/d/1oP9KHGw5mEnALJMzzq3ATfO-lks6UwHudO1-kAFA-Vw/edit) & [1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit)), with resolved Stage-2 discrepancies archived in [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) and indexed in [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Focus Statement:** The complete engineering, shipboard repair, cybernetics, architecture, ordnance smithing, robotics, and smart-matter fabrication career module for **03\. Builder (`Base WS 3`)** in **Tangent SF RP**, uniting `100%` of dual-archive career lore, the `5`\-Hub Shipyards, Nanoforges & Artisan Guilds Gazetteer, `20-SR` Vocation & Engineering Professional Skill rules, Dual-Access Recommended Features (`100%` `Skill Features` \+ `10` Curated Signature `1.08` Features), `7` Playable Career Archetypes \+ `4` Layer-1 Persona Seeds, `19` Unified Occupational Traits (`4` Universal \+ `15` Specialized), a deterministic `6`\-Row `CR 12–33` EUFT Fabrication, Repair & Prototyping Kit Table, and the `11`\-Polity Composable Layer-1 \+ Layer-2 `Tri-Modal HI-FI` Character Visual Matrix.

# ***PART I — ALIGNMENT & SUMMARY MATRIX***

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Career Lore, Shipyards Gazetteer, Skills, Features & Archetypes** | Source A ([1.06.Builder.md](https://drive.google.com/file/d/1o9KciXS5m3w4YEHGr-gBOAWxBj4GfMZ8/view)) \+ Source B ([1.06 OCCUPATION \- BUILDER](https://docs.google.com/document/d/1oP9KHGw5mEnALJMzzq3ATfO-lks6UwHudO1-kAFA-Vw/edit)) \+ [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **Base WS 3**; 20 SR Professional Skills (Any Vocation Skills \[+1 WS per 5-Rank practiced stage per LAW-15; Engineer Rank 6+ SP repair per LAW-12\], Knowledge \[Physics\], Knowledge \[Science\], & Technology \[LAW-44\] per LAW-43); Dual-Access \-1 CP Features (RIP-006) | Establishes Builder fabrication identity, 5 canonical Shipyards, Nanoforges & Artisan Guilds, 100% Skill Features \+ 10 Curated 1.08 Features, and 7 Career Tracks \+ 4 Layer-1 Persona Seeds. |
| **Part III — Unified 19-Trait Catalog & EUFT Fabrication / Repair Kit** | Source A (4 Universal \+ 15 Specialized) \+ Source B ([1.06 OCCUPATION \- BUILDER](https://docs.google.com/document/d/1oP9KHGw5mEnALJMzzq3ATfO-lks6UwHudO1-kAFA-Vw/edit)) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (LAW-02, LAW-03, LAW-12, LAW-13, LAW-44, LAW-19, LAW-35) | Select **2 Free Occupational Traits** (0 CP) from 19 Unified Options; \+1 CP / 1 AP per Extra Trait; LAW-19 *Creativity* \+1 Max KP, Crafting/Time stage rules, & Non-Stacking / Max \+2 WS Cap | Preserves 100% of Source A and Source B Builder traits sequentially (1–19) with zero double-printing alongside deterministic CR 12–33 EUFT diagnostic rigs, plasma-welders, rigging exosuits, cyber-arms, PR 1 repair drones, and nanoforges. |
| **Part IV — Composable Layer-1 \+ Layer-2 Tri-Modal HI-FI Matrix (11 Polities)** | Source B ([1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit) — 03\. BUILDER) \+ Source A (*Murex Resin-Shaper*) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (LAW-35–LAW-43) | **11** Major Polities (10 Core Factions \+ [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) Composable Layer-1 (\[CONTENT PROMPT\]) \+ Layer-2 (\[GUIDANCE PROMPT\]) Profiles | Pure Tangent artisan/engineer silhouettes, secular [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) & [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit), sustainable [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) cultured heartwood (LAW-39), zero-organic [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) *Constructor Unit*, and *Murex* Resin-Shapers paired with 00.03. |

# ***PART II — SOCIOLOGICAL CAREER PROFILE, SHIPYARDS AND FOUNDRIES GAZETTEER, PROFESSIONAL SKILLS, RECOMMENDED FEATURES AND PLAYABLE ARCHETYPES***

## ***1\. SOCIOLOGICAL CAREER LORE, OPERATIONAL IDENTITY AND SHIPYARDS GAZETTEER***

* **Occupation Designation:** **03\. Builder** (`Q-175` — Engineering, Fabrication, Architecture, Cybernetics, Ordnance Smithing, and Structural Repair)  
* **EUFT Base Wealth Score:** **Base WS 3** (`23 Ꞓ` unadorned guild-journeyman and shipyard-retainer baseline under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit); combines with Origin WS Mod, Faction WS Mod, **`+1 WS` per `5-Rank` practiced `Vocation` stage** across Stages `1–6` per `LAW-15`, and Background Trait adjustments up to the global Max `+2 WS` trait cap)  
* **Sociological Career Overview:** A builder character would be responsible for creating, repairing, and modifying various items, equipment, and structures. This character would have a diverse set of skills and knowledge in various fields, such as engineering, materials science, and technology. They would need to be able to understand and work with a variety of materials, and be able to design and build structures that are both functional and aesthetically pleasing. They would also need to be able to troubleshoot problems and make repairs when necessary. Builder characters are often essential to the success of any group or community. They can provide the tools and structures that are necessary for survival, and they can help to improve the quality of life for everyone.  
* **Canonical Exemplar Shipyards, Nanoforges and Artisan Guilds ([99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)):**  
  * **Vulcan & Premius Automated Clean-Room Nanoforges ([1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) & [1.05.Industrial](https://docs.google.com/document/d/1U9VWcOGEz8zQKBKxOrK4E-DENCyt9tT0jLSW04yFnhQ/edit)):** Strictly secular high-orbital assembly rings and positive-pressure cyber-labs (`LAW-37`) where Syndicate Fab-Technicians direct multi-axis robotic arms to print `TL 3–4` bionics, drones, and precision hull modules.  
  * **Hub Station & Scrapyard Drydock Rigging Berths ([1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit), [1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit), & [1.05.Spacer](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit)):** Bustling `TL 3` free-port drydocks and Outer Rim salvage yards (`LAW-35`) where Hull-Riggers and Jury-Riggers keep battered freighters, EVA skiffs, and frontier moisture-condensers running against all odds.  
  * **Entari Toroidal Ring-Gate Luxury Yacht-Guilds ([1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit)):** Chartered mastercraft ateliers inlaying spun gold and Aetherite-filigree into **sustainably vat-cultured heartwood** starship interiors (`LAW-39` zero strip-logging ecological law).  
  * **Draconis Highland Siege-Foundries & Ascendancy Smart-Matter Crucibles ([1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) & [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit)):** Roaring induction-forges where Clan Siege-Smiths temper heavy armor billets, contrasted against sunlit Ascendancy *Psycholith* basins (`LAW-40`) where Nano-Architects guide self-assembling civic pavilions.  
  * **Murex Bio-Resin Spires & Mekan Hex-Lattice Yards ([1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit) & [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit)):** Living [1.03.Kitin.Murex](https://docs.google.com/document/d/1eJebBVlpreOCYCcCn6mEwvpakz0Oys-lCfM9OojOIHU/edit) brood-foundries extruding obsidian Hive-Resin ribs alongside zero-organic [1.03.Synthetics.Mekan](https://docs.google.com/document/d/1hzglf011Ae2mHxUPKQjCOBBSac5V1Vy5H3CSzEZmfBU/edit) orbital trusses (`LAW-39`).

## ***2\. CANONICAL PROFESSIONAL SKILLS (20 SR ALLOCATION AT 0 CP — RANK 11 CREATION CAP, LAW-12, LAW-15, LAW-43 & LAW-44 GOVERNANCE)***

Operators selecting **Builder** receive **`20 Skill Ranks (SR)`** at `0 CP` to distribute across any **Vocation Skills** (`Engineer`, `Mechanic`, `Architect`, `Armorer`, `Weaponsmith`, `Electrician`, `Artificer`, `Demolitionist`, `Salvager`, `Tailor`, or `Laborer`), **Knowledge (Physics)**, **Knowledge (Science)**, and **Technology (LAW-44)** (`1 SR = 1 Skill Rank`; `Rank 11` Base Skill Creation Cap across combined background and customization points, `Rank 6` Trained recommended operational baseline):

* 

| Eligible Professional Skill | Governing Base & Creation Cap | Builder Fabrication, Repair & Prototyping Application |
| :---- | :---- | :---- |
| **Any Vocation Skills** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit) & [2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit)) | **INT or WIS** \| **Rank 11 Cap** (**\+1 WS per 5-Rank practiced stage** across Stages 1–6 per LAW-15) | Core trade execution across Vocation (Engineer, Mechanic, Architect, Armorer, Weaponsmith, Electrician, Artificer, Demolitionist, Salvager, Tailor, or Laborer) (LAW-43; sub-trades such as *Cybernetics*, *Robotics*, *Shipwright*, *Carpentry*, and *Masonry* operate as Rank 6+ Specializations under LAW-05). Per **LAW-12**, **Vocation (Engineer) Rank 6+** restores Synthetic Construct, Drone, Mecha, and Vehicle Structure Points (SP) vs. **CR \= 15 \+ Area Structure Damage**. |
| **Knowledge (Physics) & Knowledge (Science)** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | **Intellect (INT)** \| **Rank 11 Cap** | Theoretical structural load math, propulsion & reactor physics (Knowledge \[Physics\]), materials metallurgy, nanotechnology, and blueprint validation (Knowledge \[Science\]) supporting applied Vocation (Engineer) execution (LAW-43). |
| **Technology** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) & [1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | **LAW-44 WIS Perception Track** \| **Rank 11 Cap** | Identifying unfamiliar TL 1–5 hardware, diagnosing system faults, calibrating nanoforges/bionics, and safely interfacing salvaged xeno-tech. |

* **Specializations & Matter-Manipulation Discipline Caps (`LAW-05`, `LAW-15`, `LAW-20`):** Purchasing any `1-SR` Skill Specialization (`Ranks 1–10`, [1.07.Mechanics.Specialization](https://docs.google.com/document/d/17eBeZumKO-iLADA-ULiT74NWRQMXr96pq2kdTDK1afM/edit)) — such as *Starship Drives*, *Bionics*, *Mastercrafting*, or *Siege Ordnance* — requires **Base Skill Rank 6+** in the parent skill. Builders pursuing the technomantic *Matter Manipulator* track who unlock [4.00.Matter](https://docs.google.com/document/d/1rfSba79Vovc2D7CAe5PYsuL4IY0aFxEo07bDBf4mMKQ/edit) via *Awakened* remain governed by the **`2 x Personal ML` starting Focus cap** (`Rank 6` at default `ML 3` per `LAW-15`) and **`0 KP` Essence-only Metaphysics** (`LAW-20`).

## ***3\. DUAL-ACCESS RECOMMENDED FEATURES (-1 CP DISCOUNT: 2 CP INSTEAD OF 3 CP, MIN 1 CP FLOOR — RIP-006)***

Per **LAW-04** and **RIP-006** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) Sec. III), selecting **Builder** (as Primary Occupation, or Secondary Occupation via *Background*) grants **\-1 CP Recommended Feature discount eligibility** (`2 CP` instead of `3 CP`, stacking with Species, Faction, and Origin discounts down to a **`1 CP` minimum floor**) across **100% of [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) and [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit)** **PLUS** the **`10` Curated Signature Builder Features** below:

| Recommended Feature | Compendium Module | Discounted Cost | Builder Fabrication, Repair & Prototyping Synergy |
| :---- | :---- | :---- | :---- |
| **All Skill Features (Full Category)** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) & [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Complete category access across *Artificer*, *Gearhead*, *Improvised Tools*, *Inventor*, *Master Craftsman*, *Meticulous*, *Skill Focus*, *Skill Mastery*, *Skill Specialization*, and *Steady*. |
| **Artificer** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | 2 CP (min 1 CP) | Enables hybrid Aetherite-tech and resonant item crafting for Crystal-Singers and Matter Manipulators. |
| **Gearhead** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | 2 CP (min 1 CP) | Accelerates Vocation (Mechanic / Engineer) diagnostics, vehicle tuning, and LAW-12 field Structure Point restoration. |
| **Master Craftsman** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Unlocks high-tier Masterwork item refinements, superior Socket/durability tolerances, and bespoke commission valuation ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit)). |
| **Meticulous** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Amplifies extended-time precision checks ([1.07.Mechanics.TimeAndFocus](https://docs.google.com/document/d/1roCsGGlpQGo-Czpxv8SzjRZ_WXnmuQdF8Kut58QU3nM/edit)) — stacks directly with the Builder *Patience* trait. |
| **Skill Focus** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Elevates reliability in the Builder's flagship Vocation or Knowledge (Physics / Science) or Technology discipline. |
| **Skill Specialization** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Expands focused sub-trade mastery (Rank 6+ parent gate per LAW-05) across drives, weapons, cybernetics, or architecture. |
| **Steady** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Allows reliable Take 10 execution on delicate repairs, bomb/reactor stabilization, and zero-G hull patching under stress. |
| **Benefit (Equipment)** *(Cross-Category Staple)* | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | 2 CP (min 1 CP) | Provides dedicated workshop tooling, mobile diagnostic rigs, or guild-chartered fabrication bay access. |
| **Eidetic Constructor** *(Cross-Category Staple)* | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | 2 CP (min 1 CP) | Retains complete three-dimensional structural schematics, wiring harnesses, and assembly tolerances from memory without external blueprints. |
| **Technologist** *(Cross-Category Staple)* | [1.08.SpecialFeatures](https://docs.google.com/document/d/1pLY8QKc1mc3TaLAEi2Ox_6UfppOd6OfzgzkMrBKrK7c/edit) | 2 CP (min 1 CP) | Intuited mastery of complex TL 3–5 technological assemblies, experimental prototypes, and cross-polity system integration. |

## ***4\. PLAYABLE BUILDER CAREER ARCHETYPES (ALL 7 CANONICAL SPECIALIZATIONS) AND LAYER-1 PERSONA SEEDS***

Uniting `100%` of Source A ([1.06.Builder.md](https://drive.google.com/file/d/1o9KciXS5m3w4YEHGr-gBOAWxBj4GfMZ8/view)) and Source B ([1.06 OCCUPATION \- BUILDER](https://docs.google.com/document/d/1oP9KHGw5mEnALJMzzq3ATfO-lks6UwHudO1-kAFA-Vw/edit)) career specializations without omission (`LAW-27`), mapped to canonical **Optional `80-CP` Suggested Archetype Guidance Packages (LAW-58)** via [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) (`LAW-25`):

1. **Starship Engineer:** Drive-core technicians, hull-patchers, and reactor specialists who keep FTL vessels, Matrix Point shields (`LAW-02`), and life-support arrays operational under combat stress (`LAW-12` `Vocation [Engineer] Rank 6+` hull/system SP repair) — pairs directly with *\#85 The Chief Engineer* ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)) and *\#24 The Maintenance Chief* ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)).  
2. **Cybernetic Technician:** Precision augmenters, prosthetic sculptors, and wetware fabricators who build, calibrate, and repair bionics and neural interfaces (all installed augmentations carry mandatory EUFT `Ꞓ / WS` hardware valuation per `LAW-13`) — pairs with *\#88 The Cyberneticist* ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)).  
3. **Nanotechnology Specialist:** Smart-matter programmers and molecular assemblers (`TL 4` *High Tech* `+10 CP` Upgrade Suggestion per `LAW-32`) who direct programmable nanite basins for rapid field fabrication, structural restoration, and material synthesis — pairs with *\#86 The Inventor* ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)) and *Technologist*.  
4. **Habitat Architect:** Civil, ecological, and orbital engineers who design pressurized domes, arcologies, terraforming stations, and living biospheres capable of withstanding hostile worlds — pairs with *\#24 The Maintenance Chief* ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)) and *Eidetic Constructor*.  
5. **Weaponsmith:** Master armorers, siege-smiths, and ordnance designers who prototype, custom-tune, and mastercraft melee blades, ballistic firearms, and directed-energy weaponry ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit)) — pairs with *\#21 The Armorer* ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)) and *Master Craftsman*.  
6. **Robotics Engineer:** Drone constructors, automation specialists, and synthetic-frame mechanics who build autonomous servitors, combat frames, and industrial rigs (`LAW-12` Synthetic SP repair vs. `CR = 15 + Area Structure Damage`) — pairs with *\#89 The Roboticist* ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)).  
7. **Matter Manipulator:** High-tier technomantic, harmonic-crystal, or field-fabricator artisans who shape raw exotic alloys, Aetherite-ceramics, and hard-light matrices directly into finished works (`2 x Personal ML` Focus cap per `LAW-15` and `0 KP` Essence-only channeling per `LAW-20` when *Awakened* in [4.00.Matter](https://docs.google.com/document/d/1rfSba79Vovc2D7CAe5PYsuL4IY0aFxEo07bDBf4mMKQ/edit)) — pairs with *Artificer*.  
* **Composable Layer-1 (`[CONTENT PROMPT]`) Builder Persona Seeds (Paired at Runtime with Part IV and [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)):**  
  * **Hub Station Zero-G Drydock Hull-Rigger (`LAW-35`):** Gritty [1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) `1.06.Builder` (*\#24 The Maintenance Chief*, raised in [1.05.Spacer](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit)) in a scuffed hazard-yellow `TL 3` rigging exosuit with a hydraulic servo-arm braced against a scorched corvette hull, guiding a blue-white EVA plasma-welder while a `PR 1` repair drone hovers beside their shoulder.  
  * **Vulcan Clean-Room Bionics Fabricator (`LAW-37`):** Focused [1.03.Humans.Premian](https://docs.google.com/document/d/16Cnj_eZxoodQMveNCzKDh2C-hy__GxGcSdeKbZt84H0/edit) `1.06.Builder` (*\#88 The Cyberneticist*, raised in [1.05.Industrial](https://docs.google.com/document/d/1U9VWcOGEz8zQKBKxOrK4E-DENCyt9tT0jLSW04yFnhQ/edit)) in a sterile white positive-pressure suit and wrap-around AR telemetry visor, orchestrating four micro-surgical assembly arms over a brushed-chrome cybernetic arm chassis.  
  * **Entari Ring-Gate Luxury Star-Yacht Artisan (`LAW-39`):** Poised [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) `1.06.Builder` (*\#85 The Chief Engineer*) in teal-and-gold master-guild attire wearing a jeweler's optical loupe, inlaying spun-gold geometric conduits into sustainably vat-cultured heartwood bulkhead paneling (`LAW-39` zero strip-logging).  
  * **Draconis Clan Siege-Smith Armorer:** Broad-shouldered [1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) `1.06.Builder` (*\#21 The Armorer*) in a soot-darkened blast-leather apron and articulated heat-gauntlets, striking a white-hot heavy kinetic cannon barrel atop an induction-runed anvil amid showers of orange sparks.

# ***PART III — UNIFIED NARRATIVE AND MECHANICAL OCCUPATIONAL TRAITS (ALL 19 CANONICAL OPTIONS) AND EUFT FABRICATION KIT***

* **Selection, Non-Stacking & Max `+2 WS` Guardrail ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) Sec. IV):** Select **`2 Occupational Traits` at `0 CP`** from the unified `19`\-trait catalog below (`1`–`4` Universal Career Traits \+ `5`–`19` Specialized Builder Traits; additional traits cost `1 CP` at creation or `1 AP` in play). Identical numerical bonuses to the same Skill, Save, or Equipment category across [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit), [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit), and `1.06 OCCUPATIONS` (such as *Machine Affinity* `+2 Technology (LAW-44)` and *Technological Aptitude* `+2 Technology (LAW-44)` on the same check) **do not stack**, and total starting Wealth Score bonuses from all Background Traits combined cannot exceed **Max `+2 WS`**.

### ***1\. BACKGROUND (UNIVERSAL OCCUPATIONAL TRAIT — SOURCE A & SOURCE B)***

* **Career Context:** Prior service as a military sapper, salvage drifter, scholar-researcher, or guild merchant before focusing on full-time fabrication.  
* **Canonical Mechanical Benefit:** Gain `1` Occupational Trait from a chosen **Secondary Occupation** and unlock both the Primary and Secondary Occupations' trait lists (and Secondary Occupation Curated Recommended Feature discount eligibility) for additional `1-CP / 1-AP` selections (grants `0` extra free `20-SR` pools and `0` extra `Base WS`). May be taken multiple times.

### ***2\. TRADE TOOLS (UNIVERSAL OCCUPATIONAL TRAIT — SOURCE A & SOURCE B)***

* **Career Context:** Personal mobile workshop rigs, plasma cutters, diagnostic drones, harmonic tuning forks, or masterwork hydro-spanners.  
* **Canonical Mechanical Benefit:** **`+2` Equipment bonus** toward career-appropriate engineering, repair, or fabrication gear requisition and tool-assisted checks (stacks with *Machine Affinity*'s explicit `additional +1 from Equipment Bonus`, but does not stack with duplicate base `+2` Equipment Background Traits).

### ***3\. HIGH PAY (UNIVERSAL OCCUPATIONAL TRAIT — SOURCE A & SOURCE B)***

* **Career Context:** Retained as a chief imperial restorer, senior syndicate fab-director, luxury starship artisan, or master siege-smith.  
* **Canonical Mechanical Benefit:** **`+2` Starting Wealth Score (`WS`) bonus** *(raising unadorned Builder `Base WS 3` to `WS 5` before `LAW-15` Vocation stages; subject to the global Max `+2 WS` cap across all Background Traits combined)*.

### ***4\. PROFESSIONALISM (UNIVERSAL OCCUPATIONAL TRAIT — SOURCE A & SOURCE B)***

* **Career Context:** Chartered guild master credentials, safety-board certification, and recognized craftsmanship across industrial sectors.  
* **Canonical Mechanical Benefit:** **`+2` Reputation bonus** within relevant engineering guilds, shipyards, fabrication bureaus, or polity institutions.

### ***5\. ADAPTABILITY (SOURCE A & SOURCE B)***

* **Unabridged Career Description:** Ability to adjust their approach based on the specific needs of each project.  
* **Canonical Mechanical Benefit:** **`+2` bonus to one specific chosen Skill Check**; the Builder may reassign the chosen Skill once per day after a Full Rest (non-stacking if another Background Trait already grants a bonus to that currently assigned skill).

### ***6\. ATTENTION TO DETAIL (SOURCE A & SOURCE B)***

* **Unabridged Career Description:** Meticulous and detail-oriented.  
* **Canonical Mechanical Benefit:** **Mastercrafting Checks** ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit)) **are rolled at Advantage** (`+1d10`, keep highest `2` dice).

### ***7\. ATTENTION TO SAFETY (SOURCE A & SOURCE B)***

* **Unabridged Career Description:** Alertness of safety protocols and ensuring that their creations are safe to use.  
* **Canonical Mechanical Benefit:** **Prototyping Checks** ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit)) **gain a `+4` bonus**.

### ***8\. BUSINESS ACUMEN (SOURCE A & SOURCE B)***

* **Unabridged Career Description:** Ability to handle financial and administrative aspects of their profession.  
* **Canonical Mechanical Benefit:** **`+2` bonus to `Knowledge (Business)` / `Vocation (Administrator)` checks** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit) & [1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)).

### ***9\. CREATIVITY (SOURCE A & SOURCE B — LAW-19 BOUND)***

* **Unabridged Career Description:** Creative mindset and ability to think outside the box.  
* **Canonical Mechanical Benefit (LAW-19):** **Permanently increases Maximum Karma Pool (`Max KP`) by `+1`** above the `Base 3 + max(0, Sum of 6 Attributes)` ceiling ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); Karma applies strictly to non-metaphysical rolls and actions per `LAW-20`).

### ***10\. ENVIRONMENTAL ALERTNESS (SOURCE A & SOURCE B — LAW-44 BOUND)***

* **Unabridged Career Description:** Alertness of environmental factors that could impact construction.  
* **Canonical Mechanical Benefit (LAW-44):** **`+2` bonus to `Alertness` checks** (governed by **LAW-44 WIS Perception Track** \[**`WIS + Skill Rank + INT bonus/penalty` for Alertness, Insight, and Technology**\] per [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)).

### ***11\. MECHA-PHYSICS (SOURCE A & SOURCE B)***

* **Unabridged Career Description:** Comprehensive understanding of physics.  
* **Canonical Mechanical Benefit (`LAW-43`):** **`+2` bonus to `Knowledge (Physics)` checks** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) **and `+2` bonus to `Vocation (Engineer)` checks** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit); *non-stacking on the same check per `LAW-04`*).

### ***12\. MACHINE AFFINITY (SOURCE A & SOURCE B — LAW-44 BOUND)***

* **Unabridged Career Description:** Natural aptitude for working with machinery and tools.  
* **Canonical Mechanical Benefit (LAW-44):** **Grants an additional `+1` from any applicable Equipment Bonus when using proper tools, plus a `+2` bonus to `Technology (LAW-44)` checks** (governed by **LAW-44 WIS Perception Track** \[**`WIS + Skill Rank + INT bonus/penalty` for Alertness, Insight, and Technology**\] per [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit); the `+2 Technology (LAW-44)` bonus does not stack with *Technological Aptitude* on the same check).

### ***13\. PATIENCE (SOURCE A & SOURCE B)***

* **Unabridged Career Description:** Patience and willingness to put in the necessary time and effort.  
* **Canonical Mechanical Benefit:** **`Meticulous` extended-time Skill Check bonuses** ([1.07.Mechanics.TimeAndFocus](https://docs.google.com/document/d/1roCsGGlpQGo-Czpxv8SzjRZ_WXnmuQdF8Kut58QU3nM/edit)) **are increased by `+1` per stage of extended time invested**.

### ***14\. PERSISTENCE (SOURCE A & SOURCE B)***

* **Unabridged Career Description:** Ability to persevere through challenges.  
* **Canonical Mechanical Benefit:** **`+1` bonus to `Willpower` Saving Throws** ([1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit)).

### ***15\. PROBLEM-SOLVING SKILLS (SOURCE A & SOURCE B)***

* **Unabridged Career Description:** Strong analytical and problem-solving skills.  
* **Canonical Mechanical Benefit:** **`+2` bonus to `Reason (Intellect)` checks** ([1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit)).

### ***16\. TEAMWORK (SOURCE A & SOURCE B)***

* **Unabridged Career Description:** Ability to work well with others.  
* **Canonical Mechanical Benefit:** **Grants an additional `+1` to Aid bonuses** ([1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)) when assisting or coordinating crew fabrication and repair checks.

### ***17\. TECHNICAL KNOWLEDGE (SOURCE A & SOURCE B)***

* **Career Context:** Deep understanding of the technical aspects of their craft, including knowledge of materials, tools, and techniques.  
* **Canonical Mechanical Benefit:** **`+2` bonus to one chosen `Vocation` Skill** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit); non-stacking if another Background Trait already grants a `+2` bonus to that exact Vocation).

### ***18\. TECHNOLOGICAL APTITUDE (SOURCE A & SOURCE B — LAW-44 BOUND)***

* **Unabridged Career Description:** Natural aptitude for understanding and operating advanced technology.  
* **Canonical Mechanical Benefit (LAW-44):** **`+2` bonus to `Technology (LAW-44)` checks** (governed by **LAW-44 WIS Perception Track** \[**`WIS + Skill Rank + INT bonus/penalty` for Alertness, Insight, and Technology**\] per [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit); non-stacking with *Machine Affinity* on the same check).

### ***19\. TIME MANAGEMENT (SOURCE A & SOURCE B)***

* **Unabridged Career Description:** Excellent time management skills.  
* **Canonical Mechanical Benefit:** **Reduces `Rushed` time-compression penalties on Skill Checks by `2`** ([1.07.Mechanics.TimeAndFocus](https://docs.google.com/document/d/1roCsGGlpQGo-Czpxv8SzjRZ_WXnmuQdF8Kut58QU3nM/edit)).

### ***20\. BUILDER FABRICATION, REPAIR AND PROTOTYPING EUFT EQUIPMENT REFERENCE (`CR 12–33` — [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), `LAW-02`, `LAW-03`, `LAW-12`, `LAW-13`, `LAW-35`)***

At **Base WS 3** (`23 Ꞓ` unadorned baseline, scaling immediately via **`+1 WS` per `5-Rank` practiced `Vocation` stage \[`LAW-15`\]** plus Origin `+0` to `+3 WS`, Faction `+0` to `+6 WS`, and *High Pay* `+2 WS`, routinely placing starting Builders at **`WS 7–15`** **\[`75–640 Ꞓ` Auto-Buy\]**), Builder Operators requisition field-repair, rigging, and prototyping hardware along the deterministic EUFT curve:

| Builder Career Asset & Reference | TL | Purchase CR | Exact EUFT Value | UDU / Scale, Mitigation & Operational Profile |
| :---- | :---- | :---- | :---- | :---- |
| **Masterwork Diagnostic & Hydro-Spanner Rig** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 12** | **280 Ꞓ** | 1 Socket; Base 10 (160 Ꞓ) x 1.75 (+2 CR); calibrated multi-spanner, micro-welder, and circuit analyzer granting \+2 Equipment support (+3 with *Machine Affinity*) to Vocation maintenance and Technology. **Clean Down-Tier (LAW-35):** TL 2 *Master Forge-Hammer & Caliper Roll* \= **CR 7 (70 Ꞓ)** (Base 5 \[40 Ꞓ\] x 1.75, 0 Flaw). |
| **EVA Plasma-Torch & Hull-Patch Welder** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 17** | **1,120 Ꞓ** | 2 Sockets; Base 15 (640 Ꞓ) x 1.75 (+2 CR); zero-G hull cutter and sealant injector enabling **Vocation (Engineer) Rank 6+ Structure Point repair (CR \= 15 \+ Area Structure Damage per LAW-12)**, or 2d8 Thermal melee cutting arc (**Weapon Penetration 4** per LAW-02). **Jury-Rigged Variant (LAW-35):** Outworlds *Salvage Arc-Torch* \= **CR 12 (280 Ꞓ)** (-5 CR, 25% Ꞓ; *Unreliable* regulator sputter on 2d10 Natural 2–3). |
| **Hazard-Shielded Rigging Exosuit** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | TL 3 | **CR 19** | **1,920 Ꞓ** | Wearable Domain (DR 11 reinforced industrial carapace \+ **15 MP Matrix Point** thermal/arc-flash screen recharging 5 MP/round per LAW-02, \+2 Might load-bracing; secondary domain layers add ceil(DR / 5\) under Cross-Domain Diminishing Returns LAW-03); Base 15 (640 Ꞓ) x 3.00 (+4 CR). |
| **Articulated Cyber-Tool Servo-Arm** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | TL 3 | **CR 20** | **2,560 Ꞓ** | Base 20 (2,560 Ꞓ); 2 CP / 4 Torso Nodes dorsal micro-manipulator or heavy rig-arm carrying **mandatory EUFT Ꞓ / WS hardware cost (LAW-13)**; provides hands-free component stabilization and \+1 self-Aid on complex repairs. |
| **Autonomous PR 1 Repair & Assembly Servitor-Drone** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 21** | **3,328 Ꞓ** | 2 Sockets; Base 20 (2,560 Ꞓ) x 1.30 (+1 CR); hovering 25 SP, DR 6 workshop remote providing automatic Aid (+2 base, \+3 with *Teamwork*) on Vocation (Engineer / Mechanic) LAW-12 SP restoration and prototyping checks. |
| **Portable Molecular Nanoforge & Prototyping Bench** ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit)) | TL 4 | **CR 33** | **90,112 Ꞓ** | 1 Mount / 4 Sockets; Base 30 (40,960 Ꞓ) x 2.20 (+3 CR); sealed additive smart-matter crucible reducing Prototyping and Mastercrafting intervals by 1 time stage ([1.07.Mechanics.TimeAndFocus](https://docs.google.com/document/d/1roCsGGlpQGo-Czpxv8SzjRZ_WXnmuQdF8Kut58QU3nM/edit)) with \+2 fabrication precision. |

# ***PART IV — BUILDER CHARACTER VISUALS: COMPOSABLE LAYER-1 \+ LAYER-2 `TRI-MODAL HI-FI` MATRIX (`03. BUILDER` — `11` POLITIES)***

Per **`LAW-42` (`RIP-079`)**, all static rendering tokens, technical shot framing templates (`FORM 1` through `FORM 6`), and `NEGATIVE PROMPT` guardrails reside exclusively in standalone root authority [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). Combine any **Layer-1 (`[CONTENT PROMPT]`)** persona below with its **Layer-2 (`[GUIDANCE PROMPT]`)** polity style/palette/tokens and select a runtime `FORM` (`1. MASTER`, `2. CLOSE-UP`, or `3. CHARACTER CONCEPT SHEET`) from [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit):

* **Career Persona Spectrum:** Starship Engineer, Cyberneticist, Habitat Architect, Foundry Smith. **Core Visual Focus:** Fabrication, Structural Repair, Precision Tooling.

### ***1\. IMPYRIUM DOMINION ([1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit))***

* **CONTEXT (`[CONTENT PROMPT]`):** An Imperial Architect of Monumental Restoration (`LAW-37` secular civic authority) in a spotless white-and-gold civic engineering uniform, guiding a precision laser-stylus to fuse a hairline fracture in a monumental white marble colonnade while slaved hover-servitors suspend structural tools around them.  
* **STYLE (`[GUIDANCE PROMPT]`):** Monumental Civic Restoration, High-Precision Imperial Masonry.  
* **PALETTE:** Fine White Marble Dust, Alabaster White, Sandstone Beige, Calibration Laser Blue.  
* **ATMOSPHERE / TOKENS:** Precision laser-stylus, fluted marble column, projected holographic elevation plan, hover-tool caddies.

### ***2\. INCORPORATED PLANETARY SYNDICATION ([1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit))***

* **CONTEXT (`[CONTENT PROMPT]`):** A Clean-Room Nanoforge Technician sealed in a sterile white positive-pressure suit (`LAW-37`), orchestrating six multi-axis robotic assembly arms via sweeping augmented-reality glove gestures without ever touching the prototype chassis directly.  
* **STYLE (`[GUIDANCE PROMPT]`):** Corporate Automated Micro-Fabrication, Clinical Clean-Lab Engineering.  
* **PALETTE:** Sterile Clean-Room White, Nitrile Cyan-Blue, High-Visibility Safety Orange.  
* **ATMOSPHERE / TOKENS:** Wrap-around AR visor, schematic tablet, articulated assembly arms, particulate-free lighting.

### ***3\. THE DRACON DYNASTY ([1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit))***

* **CONTEXT (`[CONTENT PROMPT]`):** A Clan Siege-Smith laboring before a roaring induction-coal furnace, hammering white-hot alloy armor plate atop a runed anvil in a heavy heat-shielded leather apron and articulated gauntlets.  
* **STYLE (`[GUIDANCE PROMPT]`):** Heavy Draconic Foundry, Armored Siege-Craft.  
* **PALETTE:** Furnace Magma Orange, Soot Black, Forged Iron Grey, White-Hot Spark Showers.  
* **ATMOSPHERE / TOKENS:** Heavy power-hammer, massive anvil, tongs, glowing armor billets, riveted blast-apron.

### ***4\. OUTWORLD ALLIANCES ([1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit))***

* **CONTEXT (`[CONTENT PROMPT]`):** A Frontier Jury-Rigger streaked in thruster grease sliding out on a wheeled creeper from beneath a stripped hover-drive cowling, wearing a multi-pocket tool vest and flip-down arc-welding goggles pushed onto their forehead.  
* **STYLE (`[GUIDANCE PROMPT]`):** Salvage-Bay Mechanic, Improvised Rim Engineering.  
* **PALETTE:** Axle-Grease Black, Oxidized Rust, Patch-Tape Silver, Iridescent Coolant Sheen.  
* **ATMOSPHERE / TOKENS:** Torque-wrench, hydro-spanner, grease smudges, mismatched hull patch-plates.

### ***5\. COALITION OF INDEPENDENT WORLDS ([1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit))***

* **CONTEXT (`[CONTENT PROMPT]`):** A Dockyard Hull-Rigger with a weathered industrial cybernetic lifter-arm slicing through salvaged `TL 3` bulkhead plating (`LAW-35`) with a roaring blue plasma-torch amid cascades of white-orange sparks.  
* **STYLE (`[GUIDANCE PROMPT]`):** Gritty Drydock Heavy Industry, Working-Class Cyber-Fabrication.  
* **PALETTE:** Primer Rust Orange, Plasma-Arc Blue, Hazard Warning Yellow, Riveted Steel Grey.  
* **ATMOSPHERE / TOKENS:** Industrial plasma-cutter, hydraulic servo-arm, heavy lifting harness, drifting dockyard smoke.

### ***6\. THE AULURAN CLANS ([1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit))***

* **CONTEXT (`[CONTENT PROMPT]`):** An Auluran Bio-Shaper coaxing living ironwood boughs to braid and thicken into a load-bearing archway, palms radiating warm emerald-amber bio-morphic growth resonance.  
* **STYLE (`[GUIDANCE PROMPT]`):** Symbiotic Living Architecture, Cultivated Bio-Engineering.  
* **PALETTE:** Verdant Canopy Green, Heartwood Brown, Luminous Sap Amber.  
* **ATMOSPHERE / TOKENS:** Grafting blades, seed-pouches, glowing palms, braided living timber ribs.

### ***7\. ALTERIAN ENCLAVE ([1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit))***

* **CONTEXT (`[CONTENT PROMPT]`):** An Alterian Crystal-Singer striking an Aether-alloy tuning fork to harmonically lattice-grow a floating prism conduit into geometric perfection while wearing protective woven-silk gloves and refractive eye-lenses.  
* **STYLE (`[GUIDANCE PROMPT]`):** Harmonic Aether-Crystallography, Acoustic Resonance Craft.  
* **PALETTE:** Prismatic Crystal White, Harmonic Cyan-Blue, Star-Silver.  
* **ATMOSPHERE / TOKENS:** Harmonic tuning forks, levitating prism cores, visible standing sound-waves, delicate precision.

### ***8\. IMPYRIUM ASCENDANCY ([1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit))***

* **CONTEXT (`[CONTENT PROMPT]`):** An Ascendancy Nano-Architect directing an architectural pavilion as it self-assembles upward out of a shimmering basin of silver programmable nanite matter via a curvilinear *Psycholith* control slate (`LAW-40`).  
* **STYLE (`[GUIDANCE PROMPT]`):** Programmable Smart-Matter Architecture, Clean Nanoforge Synthesis.  
* **PALETTE:** Liquid Mercury Silver, Telemetry Blue, Pristine Psycholith White.  
* **ATMOSPHERE / TOKENS:** Programmable nanite streams, additive field-printing, seamless organic curves, sunlit clarity.

### ***9\. ENTARI COMBINE ([1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit))***

* **CONTEXT (`[CONTENT PROMPT]`):** A Master Combine Guild-Artisan detailing the grand lounge of a luxury star-yacht, inlaying delicate spun-gold geometric filigree into sustainably vat-cultured heartwood paneling (`LAW-39` zero strip-logging).  
* **STYLE (`[GUIDANCE PROMPT]`):** Bespoke Star-Yacht Artistry, Geometric Gilded Craftsmanship.  
* **PALETTE:** Burnished Gold Leaf, Warm Cultured Heartwood, Deep Teal Velvet, High-Gloss Lacquer.  
* **ATMOSPHERE / TOKENS:** Micro-engraving chisels, jeweler's optical loupe, sustainable luxury joinery, geometric inlays.

### ***10\. MEKAN COLLECTIVE ([1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit))***

* **CONTEXT (`[CONTENT PROMPT]`):** A Hex-Lattice Constructor Unit — a zero-organic, six-limbed levitating Consensus assembly frame (`LAW-39`) fitted with precision arc-welding emitters for manipulators, extruding a vast metallic orbital truss.  
* **STYLE (`[GUIDANCE PROMPT]`):** Zero-Organic Autonomous Megastructure Assembly, Tessellated Machine Industry.  
* **PALETTE:** Industrial Beacon Amber, Brushed Titanium Steel, Arc-Welder Cyan-Blue.  
* **ATMOSPHERE / TOKENS:** Arc-welding sparks, levitating multi-limb frame, hexagonal truss geometry, relentless machine precision.

### ***11\. KITIN COLLECTIVE — THE STAR HIVE ([1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit))***

* **CONTEXT (`[CONTENT PROMPT]`):** A [1.03.Kitin.Murex](https://docs.google.com/document/d/1eJebBVlpreOCYCcCn6mEwvpakz0Oys-lCfM9OojOIHU/edit) Resin-Shaper secreting and sculpting high-tensile obsidian Hive-Resin with specialized mandible tools and green vein-piping grafts to grow living structures.  
* **STYLE (`[GUIDANCE PROMPT]`):** Biomorphic Fabrication, Accelerated Cultivation.  
* **PALETTE:** Glossy Obsidian, Hive-Amber Resin, Proto-Flux Emerald, Cyan Nodes.  
* **ATMOSPHERE / TOKENS:** Resin glands, living structural ribs, vein-piping conduits, mandible welders.  
* **BASTION Socratic Co-Design Prompts:**  
  * `1.` Did your Builder earn their calluses inside a sterile Premian nanoforge, an Entari star-yacht guildhall, or the spark-choked zero-G drydocks of Hub Station—and what signature maker's mark do they leave on every hull or weapon they touch?  
  * `2.` When a critical reactor conduit or Synthetic crewmate's chassis (`LAW-12` `CR = 15 + Area Structure Damage`) ruptures mid-firefight, do they rely on *Steady* `Take 10` discipline, burn *Time Management* for a *Rushed* hot-patch, or deploy an autonomous `PR 1` servitor-drone to hold the line?
