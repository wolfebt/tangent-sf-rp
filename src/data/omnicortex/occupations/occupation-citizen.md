---
id: occupation-citizen
v6_id: occupation_citizen
queue_id: Q-176
name: Citizen
category: occupations
field: Civil & Domestic
base_ws: 2
starting_wealth: 2
wealth_modifier: Base WS 2
economic_context: >-
  17 Cr unadorned municipal wage, corporate associate salary, or steady
  working-class trade baseline under 1.01.StartingWealthAndMeta and
  2.00.WealthAndLiquidity; combines with Origin WS Mod, Faction WS Mod, +1 WS
  per 5-Rank practiced Vocation stage across Stages 1–6 per LAW-15, x2
  High-Demand Knowledge [Medicine] scaling per LAW-21 where applicable, and
  Background Trait adjustments up to the global Max +2 WS Background Trait Cap
  per LAW-04
overview: ''
recommended_feature_category: General Features
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
professional_skills: &ref_0
  - Vocation (Any)
  - Knowledge (Any)
  - Social (Any)
  - Expression (Any)
  - Physical (Any)
  - Attune
recommended_skills: *ref_0
archetypes:
  - The Activist
  - The Virtuoso
  - The Broker
  - The Chronicler
  - The Biologist
  - The Muscle
  - The Field Medic
  - The Ace
  - The Technician
  - The Bureaucrat
  - The Company Man
traits:
  - Background
  - Trade Tools
  - High Pay
  - Professionalism
  - Adaptability
  - Communication
  - Ethical Alertness
  - Financial Expertise
  - High Social Standing
  - Management
  - Negotiation
  - Networking
  - Problem-Solving
  - Strategic Thinking
  - Hands-On Experience
  - Low Social Standing
  - Loyalty
  - Physical Strength
  - Practical
  - Resilience
  - Resourcefulness
  - Safety-Conscious
  - Teamwork
  - Technical
traits_detail:
  - id: trait-background
    name: Background
    tier: Common
    classification: Occupational Trait
    description: >-
      As a Citizen can be from any background, the Background Trait is often
      used to flesh them out and to assist in their trade (such as militia
      service, medical training, piloting, or shopkeeping), though the training
      will not be as dedicated as a true professional in the Secondary
      Occupation.
    desc: >-
      As a Citizen can be from any background, the Background Trait is often
      used to flesh them out and to assist in their trade (such as militia
      service, medical training, piloting, or shopkeeping), though the training
      will not be as dedicated as a true professional in the Secondary
      Occupation.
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
      Personal comm-links, diagnostic tablets, press recorders, farming
      implements, union toolbelts, or commercial vehicle kits appropriate to the
      Citizen's exact civilian role.
    desc: >-
      Personal comm-links, diagnostic tablets, press recorders, farming
      implements, union toolbelts, or commercial vehicle kits appropriate to the
      Citizen's exact civilian role.
    mechanic: >-
      +2 Equipment bonus for occupational gear requisition and job-specific
      civilian or trade tool checks (2.00.CraftingAndValuation).
    mechanics: >-
      +2 Equipment bonus for occupational gear requisition and job-specific
      civilian or trade tool checks (2.00.CraftingAndValuation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-high-pay
    name: High Pay
    tier: Common
    classification: Occupational Trait
    description: >-
      Senior salaried corporate appointment, thriving local business ownership,
      or hazardous-duty union overtime scale.
    desc: >-
      Senior salaried corporate appointment, thriving local business ownership,
      or hazardous-duty union overtime scale.
    mechanic: >-
      +2 Starting Wealth Score (WS) bonus (subject to the global Max +2 WS
      Background Trait Cap across all Faction, Origin, and Occupation Traits
      combined; does not stack above +2 WS with Corporate Financial Expertise).
    mechanics: >-
      +2 Starting Wealth Score (WS) bonus (subject to the global Max +2 WS
      Background Trait Cap across all Faction, Origin, and Occupation Traits
      combined; does not stack above +2 WS with Corporate Financial Expertise).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-professionalism
    name: Professionalism
    tier: Common
    classification: Occupational Trait
    description: >-
      Good standing with municipal guilds, corporate compliance boards, labor
      unions, or civic associations.
    desc: >-
      Good standing with municipal guilds, corporate compliance boards, labor
      unions, or civic associations.
    mechanic: >-
      +2 Reputation bonus within relevant civic, corporate, guild, or labor
      institutions.
    mechanics: >-
      +2 Reputation bonus within relevant civic, corporate, guild, or labor
      institutions.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-adaptability
    name: Adaptability
    tier: Basic
    classification: Occupational Trait
    description: Can adapt to changing circumstances and environments.
    desc: Can adapt to changing circumstances and environments.
    mechanic: >-
      +2 bonus to one chosen Skill Check; may reassign the chosen Skill daily
      after a Full Rest.
    mechanics: >-
      +2 bonus to one chosen Skill Check; may reassign the chosen Skill daily
      after a Full Rest.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-communication
    name: Communication
    tier: Basic
    classification: Occupational Trait
    description: >-
      Effective communicators, able to convey complex ideas and information
      clearly and persuasively.
    desc: >-
      Effective communicators, able to convey complex ideas and information
      clearly and persuasively.
    mechanic: +2 bonus to Diplomacy checks (1.07.Social.Manipulation).
    mechanics: +2 bonus to Diplomacy checks (1.07.Social.Manipulation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-ethical-alertness
    name: Ethical Alertness
    tier: Basic
    classification: Occupational Trait
    description: May have a strong sense of ethics and corporate responsibility.
    desc: May have a strong sense of ethics and corporate responsibility.
    mechanic: >-
      +2 bonus to Social Manipulation checks when advocating a genuine ethical
      position.
    mechanics: >-
      +2 bonus to Social Manipulation checks when advocating a genuine ethical
      position.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-financial-expertise
    name: Financial Expertise
    tier: Basic
    classification: Occupational Trait
    description: >-
      Strong understanding of financial management, budgeting, and investment
      strategies.
    desc: >-
      Strong understanding of financial management, budgeting, and investment
      strategies.
    mechanic: >-
      +2 Starting Wealth Score (WS) bonus (subject to the global Max +2 WS
      Background Trait Cap across all Background Traits combined; non-stacking
      with High Pay — further starting Wealth increases use Benefit [Wealth] in
      1.08.GeneralFeatures or EUFT CP-to-WS tiers in 2.00.WealthAndLiquidity).
    mechanics: >-
      +2 Starting Wealth Score (WS) bonus (subject to the global Max +2 WS
      Background Trait Cap across all Background Traits combined; non-stacking
      with High Pay — further starting Wealth increases use Benefit [Wealth] in
      1.08.GeneralFeatures or EUFT CP-to-WS tiers in 2.00.WealthAndLiquidity).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-high-social-standing
    name: High Social Standing
    tier: Basic
    classification: Occupational Trait
    description: >-
      Often have a high social standing, which grants them access to better
      resources, connections, and opportunities.
    desc: >-
      Often have a high social standing, which grants them access to better
      resources, connections, and opportunities.
    mechanic: +2 bonus to Social Manipulation checks when dealing with the Upper Class.
    mechanics: +2 bonus to Social Manipulation checks when dealing with the Upper Class.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-management
    name: Management
    tier: Basic
    classification: Occupational Trait
    description: 'Experienced in managing teams, projects, and resources.'
    desc: 'Experienced in managing teams, projects, and resources.'
    mechanic: >-
      +2 bonus to Vocation (Administrator) checks (1.07.Mental.Vocation; or
      Knowledge (Business) checks in 1.07.Mental.Knowledge when auditing
      corporate ledgers and project budgets; non-stacking on the same check).
    mechanics: >-
      +2 bonus to Vocation (Administrator) checks (1.07.Mental.Vocation; or
      Knowledge (Business) checks in 1.07.Mental.Knowledge when auditing
      corporate ledgers and project budgets; non-stacking on the same check).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-negotiation
    name: Negotiation
    tier: Basic
    classification: Occupational Trait
    description: 'Adept at negotiating deals, contracts, and agreements.'
    desc: 'Adept at negotiating deals, contracts, and agreements.'
    mechanic: >-
      +1 bonus to all Social Manipulation Skills (Barter, Bluff, Diplomacy,
      Intimidate, Leadership, and Streetwise in 1.07.Social.Manipulation).
    mechanics: >-
      +1 bonus to all Social Manipulation Skills (Barter, Bluff, Diplomacy,
      Intimidate, Leadership, and Streetwise in 1.07.Social.Manipulation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-networking
    name: Networking
    tier: Basic
    classification: Occupational Trait
    description: Wide network of contacts and connections within their industry and beyond.
    desc: Wide network of contacts and connections within their industry and beyond.
    mechanic: >-
      Roll Gather Information (Diplomacy / Streetwise) checks at Advantage
      (+1d10, keep highest 2 dice per 1.07.Mechanics.SynergyAndAdvantage).
    mechanics: >-
      Roll Gather Information (Diplomacy / Streetwise) checks at Advantage
      (+1d10, keep highest 2 dice per 1.07.Mechanics.SynergyAndAdvantage).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-problem-solving
    name: Problem-Solving
    tier: Basic
    classification: Occupational Trait
    description: >-
      Skilled at identifying problems, analyzing their root causes, and
      developing creative solutions.
    desc: >-
      Skilled at identifying problems, analyzing their root causes, and
      developing creative solutions.
    mechanic: >-
      Once per day (refreshing on a Full Rest), reroll a failed Mental Skill
      Check.
    mechanics: >-
      Once per day (refreshing on a Full Rest), reroll a failed Mental Skill
      Check.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-strategic-thinking
    name: Strategic Thinking
    tier: Basic
    classification: Occupational Trait
    description: >-
      Skilled at developing long-term plans and strategies to achieve their
      goals.
    desc: >-
      Skilled at developing long-term plans and strategies to achieve their
      goals.
    mechanic: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; Karma applies strictly to mundane
      rolls and actions — 0 KP may ever be spent on Metaphysics per LAW-20).
    mechanics: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; Karma applies strictly to mundane
      rolls and actions — 0 KP may ever be spent on Metaphysics per LAW-20).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-hands-on-experience
    name: Hands-On Experience
    tier: Basic
    classification: Occupational Trait
    description: 'Practical, hands-on experience in their field.'
    desc: 'Practical, hands-on experience in their field.'
    mechanic: +2 bonus to one chosen Vocation Skill (1.07.Mental.Vocation).
    mechanics: +2 bonus to one chosen Vocation Skill (1.07.Mental.Vocation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-low-social-standing
    name: Low Social Standing
    tier: Basic
    classification: Occupational Trait
    description: >-
      Lower social standing compared to other professions, fostering solidarity
      among working-class communities.
    desc: >-
      Lower social standing compared to other professions, fostering solidarity
      among working-class communities.
    mechanic: >-
      +2 bonus to Social Manipulation checks when dealing with the Working /
      Lower Class.
    mechanics: >-
      +2 bonus to Social Manipulation checks when dealing with the Working /
      Lower Class.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-loyalty
    name: Loyalty
    tier: Basic
    classification: Occupational Trait
    description: 'Strong sense of loyalty to their employer, coworkers, or community.'
    desc: 'Strong sense of loyalty to their employer, coworkers, or community.'
    mechanic: >-
      Roll Willpower Saving Throws and Resistance Checks against Domination and
      Mind-Control effects at Advantage (+1d10, keep highest 2 dice).
    mechanics: >-
      Roll Willpower Saving Throws and Resistance Checks against Domination and
      Mind-Control effects at Advantage (+1d10, keep highest 2 dice).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-physical-strength
    name: Physical Strength
    tier: Basic
    classification: Occupational Trait
    description: Above-average strength and endurance.
    desc: Above-average strength and endurance.
    mechanic: >-
      +1 bonus to Might (Strength) checks and Saving Throws, and +1 bonus to
      Fortitude (Stamina) Saving Throws and checks (1.01.Attributes; does not
      stack its +1 Fortitude bonus with Resilience per the Non-Stacking
      Same-Bonus Guardrail).
    mechanics: >-
      +1 bonus to Might (Strength) checks and Saving Throws, and +1 bonus to
      Fortitude (Stamina) Saving Throws and checks (1.01.Attributes; does not
      stack its +1 Fortitude bonus with Resilience per the Non-Stacking
      Same-Bonus Guardrail).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-practical
    name: Practical
    tier: Basic
    classification: Occupational Trait
    description: Pragmatic and focused on getting the job done.
    desc: Pragmatic and focused on getting the job done.
    mechanic: +2 bonus to Reason (Intellect) checks (1.01.Attributes).
    mechanics: +2 bonus to Reason (Intellect) checks (1.01.Attributes).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-resilience
    name: Resilience
    tier: Basic
    classification: Occupational Trait
    description: >-
      Accustomed to working long hours and dealing with physically demanding
      tasks.
    desc: >-
      Accustomed to working long hours and dealing with physically demanding
      tasks.
    mechanic: >-
      +1 bonus to Fortitude (Stamina) and +1 bonus to Willpower (Wisdom) Saving
      Throws and checks (per the Non-Stacking Same-Bonus Guardrail in LAW-04,
      selecting both Physical Strength and Resilience yields +1 Might, +1
      Fortitude, and +1 Willpower total).
    mechanics: >-
      +1 bonus to Fortitude (Stamina) and +1 bonus to Willpower (Wisdom) Saving
      Throws and checks (per the Non-Stacking Same-Bonus Guardrail in LAW-04,
      selecting both Physical Strength and Resilience yields +1 Might, +1
      Fortitude, and +1 Willpower total).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-resourcefulness
    name: Resourcefulness
    tier: Basic
    classification: Occupational Trait
    description: Skilled at making the most of limited resources.
    desc: Skilled at making the most of limited resources.
    mechanic: >-
      Once per day (refreshing on a Full Rest), roll any one Skill Check of
      choice at Advantage.
    mechanics: >-
      Once per day (refreshing on a Full Rest), roll any one Skill Check of
      choice at Advantage.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-safety-conscious
    name: Safety-Conscious
    tier: Basic
    classification: Occupational Trait
    description: Well-versed in safety protocols and procedures.
    desc: Well-versed in safety protocols and procedures.
    mechanic: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP on Metaphysics per LAW-20).
    mechanics: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP on Metaphysics per LAW-20).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-teamwork
    name: Teamwork
    tier: Basic
    classification: Occupational Trait
    description: >-
      Used to working in teams and has strong collaboration and communication
      skills.
    desc: >-
      Used to working in teams and has strong collaboration and communication
      skills.
    mechanic: >-
      Grants an additional +1 bonus when using the Aid Another action
      (1.07.Mechanics.SynergyAndAdvantage).
    mechanics: >-
      Grants an additional +1 bonus when using the Aid Another action
      (1.07.Mechanics.SynergyAndAdvantage).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-technical
    name: Technical
    tier: Basic
    classification: Occupational Trait
    description: Expertise in specific technical areas.
    desc: Expertise in specific technical areas.
    mechanic: >-
      +2 bonus to one chosen Specialized Vocation sub-trade check
      (1.07.Mental.Vocation; purchasing formal Skill Specialization ranks 1–10
      still requires Base Skill Rank 6+ in the parent Vocation per LAW-05 &
      1.07.Mechanics.Specialization).
    mechanics: >-
      +2 bonus to one chosen Specialized Vocation sub-trade check
      (1.07.Mental.Vocation; purchasing formal Skill Specialization ranks 1–10
      still requires Base Skill Rank 6+ in the parent Vocation per LAW-05 &
      1.07.Mechanics.Specialization).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
recommended_features: &ref_1
  - General Features
  - Benefit (Status)
  - Benefit (Wealth)
  - Connected
  - Contacts
  - Coordinated Assist
  - Endurance
  - Tough
  - Well Informed
  - Skill Focus
  - Versatile Professional
features: *ref_1
recommended_species:
  - Human (Base)
  - Lin Human
  - Premian Human
  - Argynt Human
  - Nian Human
  - Dwerg Human
  - Kheen Human
  - Kannid
  - Android
  - Awakened Animal
  - Gen-E (Base Engineered Human)
  - Impyrium Regi (Gen-E)
  - Aquarian Human
  - Protocol (Task Automaton)
  - Shell (Transferred Organic)
recommended_factions:
  - Planetary Faction Template
  - Coalition of Independent Worlds
  - Impyrium Dominion
  - Political Faction Template
  - The Entari Combine
  - Corporate Faction Template
  - Artificial Life Faction Template
  - Industrial Faction Template
  - Interstellar Diplomats Faction Template
  - Space Religion Faction Template
  - Space Tourism Faction Template
recommended_origins:
  - Urban
  - Agricultural
  - Colony
  - Industrial
keywords: >-
  civic-minded, municipal-records, neighborhood-cooperative, public-transit,
  daily-commute, civil-servant, town-hall, local-commerce, community-solidarity,
  law-abiding, family-homestead, storefront, census-registry,
  civic-infrastructure
negative_keywords: >-
  bloodthirsty-berserker, eldritch-cultist, covert-assassin, rogue-warlord,
  deep-abyss-monstrosity, outlaw-raider, lone-wolf-vigilante,
  nihilistic-anarchist
description: >-
  The complete everyday societal backbone career module — spanning the Corporate
  White-Collar Track (administration, finance, negotiation, and civic
  governance) and the Working-Class Blue-Collar Track (industrial labor, grid
  maintenance, transport, and community emergency care) — for 04. Citizen (Base
  WS 2) in Tangent SF RP, uniting 100% of dual-archive career lore, the 5-Hub
  Civic Ministries, Commercial Commons & Labor Unions Gazetteer, 20-SP
  Non-Combat Professional Skill rules, Dual-Access Recommended Features (100%
  General Features + 10 Curated Signature 1.08 Features), 10 Playable Career
  Archetypes + 4 Layer-1 Persona Seeds, 24 Unified Occupational Traits (4
  Universal + 10 Corporate + 10 Worker), a deterministic 6-Row CR 10–28 EUFT
  Civilian, Administrative & Municipal Trade Kit Table, and the 11-Polity
  Composable Layer-1 + Layer-2 HI-FI CHROMA Character Visual Matrix.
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

# **1.06.04. OCCUPATION: CITIZEN (BASE WS 2\)**

* **Queue ID and Roster Classification:** **Q-176 — BACKGROUND MODULE — CLEAN EDITION** (Playable Occupation `04` of `13` in [operator/occupations/](https://drive.google.com/drive/folders/1uR5yP70lOAPrCYZit442Dw5-wju4DANc) within the `309` Active Native Google Documents of [TANGENT\_RP\_CONSOLIDATED\_COMPENDIUM](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** `TANGENT_RP_CONSOLIDATED_COMPENDIUM/operator/occupations/1.06.Citizen`  
* **Breadcrumb and Symmetrical Background Authority (`LAW-01` through `LAW-43`):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (`Q-001`), standalone aesthetic engine [00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`00.03`), [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (`Q-004`), [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) (`Q-007`), [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) (`Q-009`), [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) (`Q-011`), adjacent background hubs [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) (`Q-117`) and [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (`Q-160`), and parent career hub [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) (`Q-172`). Every Operator receives **60 Background Skill Ranks** at `0 CP` (`20 SP` Faction \+ `20 SP` Origin \+ `20 SP` Occupation; `Rank 11` Base Skill Creation Cap, `Rank 6+` Spec prerequisite per `LAW-05`, **\+1 WS per 5-Rank practiced Vocation stage** across Stages `1–6`, and **2 x Personal ML starting cap on Metafocus Discipline Focus Skills** per `LAW-15`), **6 Free Background Traits** at `0 CP` (`2` Faction \+ `2` Origin \+ `2` Occupation; `+1 CP / 1 AP` per extra trait, governed by Cross-Pillar Non-Stacking and **Max \+2 WS total** across all Background Traits per `LAW-04`), and **Dual-Access Recommended Features** (`-1 CP` discount to `2 CP`, minimum `1 CP` floor per `RIP-006`). Enforces `2d10` Defender Wins All Ties, `Base Score - 10` fumble, & `0` Vitality-to-Health critical bypass (`LAW-06`, `LAW-10`), `AP` \= Award Points vs. `MP` \= Matrix Points & Weapon Penetration (`LAW-02`), Cross-Domain Diminishing Returns Armor DR (`LAW-03`), **Vocation (Engineer) Rank 6+ Synthetic/Vehicle Structure Point repair** (`CR = 15 + Area Structure Damage` per `LAW-12`), **INT \+ WIS Perception Base** (`LAW-17`), **0 KP Essence-only Metaphysics** (`LAW-20`), clinical trauma care via `Knowledge (Medicine)` (`LAW-21`), mandatory EUFT `Cr / WS` hardware cost on all augmentations (`LAW-13`), Personal **TL 3 / ML 3 at 0 CP** baseline (`LAW-32`, `LAW-34`, `LAW-35`), and strict `27`\-Vocation vs. `20`\-Knowledge skill taxonomy (`LAW-43`).  
* **Archive Provenance:** Synthesized `100%` unabridged from Source A ([1.06.Citizen.md](https://drive.google.com/file/d/162reTNvNMGt0tGAm65ApqjBJgFDjprtZ/view)) and Source B ([1.06 OCCUPATION \- CITIZEN](https://docs.google.com/document/d/14HOzR1l6vmEcOi8JrjXZYTzhyM5dvpgFGxZPUQ4C-pc/edit) & [1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit)), with resolved Stage-2 discrepancies archived in [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) and indexed in [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Focus Statement:** The complete everyday societal backbone career module — spanning the **Corporate White-Collar Track** (administration, finance, negotiation, and civic governance) and the **Working-Class Blue-Collar Track** (industrial labor, grid maintenance, transport, and community emergency care) — for **04\. Citizen (`Base WS 2`)** in **Tangent SF RP**, uniting `100%` of dual-archive career lore, the `5`\-Hub Civic Ministries, Commercial Commons & Labor Unions Gazetteer, `20-SP` Non-Combat Professional Skill rules, Dual-Access Recommended Features (`100%` `General Features` \+ `10` Curated Signature `1.08` Features), `10` Playable Career Archetypes \+ `4` Layer-1 Persona Seeds, `24` Unified Occupational Traits (`4` Universal \+ `10` Corporate \+ `10` Worker), a deterministic `6`\-Row `CR 10–28` EUFT Civilian, Administrative & Municipal Trade Kit Table, and the `11`\-Polity Composable Layer-1 \+ Layer-2 `HI-FI INK` Character Visual Matrix.

# **Part I — Alignment and Summary Matrix**

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Career Lore, Civic Gazetteer, Skills, Features & Archetypes** | Source A ([1.06.Citizen.md](https://drive.google.com/file/d/162reTNvNMGt0tGAm65ApqjBJgFDjprtZ/view)) \+ Source B ([1.06 OCCUPATION \- CITIZEN](https://docs.google.com/document/d/14HOzR1l6vmEcOi8JrjXZYTzhyM5dvpgFGxZPUQ4C-pc/edit)) \+ [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **Base WS 2**; `20 SP` Professional Skills (`Any Non-Combat Skills` across Corporate & Worker tracks to `Rank 11` per `LAW-05`, `LAW-12`, `LAW-15`, `LAW-17`, `LAW-21`, & `LAW-43`); Dual-Access `-1 CP` Features (`RIP-006`) | Establishes everyday civilian career identity, `5` canonical Civic Ministries, Unions & Commercial Commons, `100%` `General Features` \+ `10` Curated `1.08` Features, and `10` Career Tracks \+ `4` Layer-1 Persona Seeds. |
| **Part III — Unified 24-Trait Dual-Track Catalog & EUFT Civilian / Trade Kit** | Source A (`4` Universal \+ `10` Corporate \+ `10` Worker) \+ Source B ([1.06 OCCUPATION \- CITIZEN](https://docs.google.com/document/d/14HOzR1l6vmEcOi8JrjXZYTzhyM5dvpgFGxZPUQ4C-pc/edit)) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (`LAW-03`, `LAW-04`, `LAW-05`, `LAW-13`, `LAW-19`, `LAW-20`, `LAW-43`) | Select **2 Free Occupational Traits (`0 CP`)** from `24` Unified Options; `+1 CP / 1 AP` per Extra Trait; `LAW-43` Management, `LAW-04` Max `+2 WS` & Non-Stacking Guardrails, `LAW-05` Technical `Rank 6+`, & `LAW-19` `+1 Max KP` | Preserves `100%` of Source A and Source B Citizen traits sequentially (`1`–`24`) with zero double-printing alongside deterministic `CR 10–28` EUFT civic slates, hazard coveralls, paramedic rigs, comm implants, hover-skiffs, and utility loader exosuits. |
| **Part IV — Composable Layer-1 \+ Layer-2 HI-FI INK Matrix (11 Polities)** | Source B ([1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit) — `04. CITIZEN`) \+ Source A (*Murex* / *Manelli* Star Hive) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`LAW-36`–`LAW-43`) | `11` Major Polities (`10` Core Factions \+ [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) Composable Layer-1 (`[CONTENT PROMPT]`) \+ Layer-2 (`[GUIDANCE PROMPT]`) Profiles | Pure Tangent civilian silhouettes, secular [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) & [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit), [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) *Psycholith* parkways (`LAW-40`), zero-organic [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) *Consensus Civic Node* (`LAW-39`), and *Star Hive* workers paired with `00.03`. |

# **Part II — Sociological Career Profile, Civic Ministries and Unions Gazetteer, Professional Skills, Recommended Features and Playable Archetypes**

## **1\. Sociological Career Lore, Operational Identity and Civic Gazetteer**

* **Occupation Designation:** **04\. Citizen** (`Q-176` — Everyday Societal Backbone: Corporate White-Collar & Working-Class Blue-Collar Tracks)  
* **EUFT Base Wealth Score:** **Base WS 2** (`17 Cr` unadorned municipal wage, corporate associate salary, or steady working-class trade baseline under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit); combines with Origin WS Mod, Faction WS Mod, **\+1 WS per 5-Rank practiced Vocation stage** across Stages `1–6` per `LAW-15`, `x2` High-Demand `Knowledge [Medicine]` scaling per `LAW-21` where applicable, and Background Trait adjustments up to the global **Max \+2 WS Background Trait Cap** per `LAW-04`)  
* **Sociological Career Overview:**  
  * A Citizen is an individual living within a diverse and interconnected society, spanning multiple planets or star systems. They may have various roles and occupations, such as traders, workers, scientists, or artists, contributing to the overall functioning of their community. They are likely to be familiar with customs, languages, and technologies, allowing them to navigate the complexities of their society. They may be part of various factions, organizations, or social groups, each with their own goals and motivations.  
  * Some work directly for the numerous corporations, governments, or similar levels of power, but with most of all Citizens being from the Working Class.  
  * As a Citizen can be from any background, the *Background* Trait is often used to flesh them out and to assist in their trade, though the training will not be as dedicated as a true professional in the Occupation.  
* **Canonical Exemplar Civic Ministries, Commercial Commons and Labor Unions (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)**):**  
  * **Premius & Vulcan Mid-Spire Corporate Concourses (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) **&** [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)**):** Strictly secular high-density arcology offices, logistics clearinghouses, and compliance departments (`LAW-37`) where salaried Corporate Associates manage planetary supply ledgers, quarterly KPIs, and inter-corporate service accords.  
  * **Copia Metro Transit & Free-Port Dockworkers' Locals (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) **&** [1.05.Industrial](https://docs.google.com/document/d/1U9VWcOGEz8zQKBKxOrK4E-DENCyt9tT0jLSW04yFnhQ/edit)**):** Rain-swept `TL 3` metropolitan union halls, maglev maintenance depots, and independent newsroom presses (`LAW-35`) where blue-collar technicians, transit pilots, paramedics, and investigative journalists keep sprawling industrial cities functioning.  
  * **Aurelia Secular Municipal Forums & Ascendancy Psycholith Parkways (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **&** [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit)**):** Stratified secular Dominion census registries and public colonnades (`LAW-37`), contrasted against high-wellness Ascendancy civic commons sculpted in white *Psycholith* (`LAW-40`).  
  * **Entari Sky-Concourse Guilds & Outworld Homestead Co-Ops (**[1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) **&** [1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit)**):** Cosmopolitan Combine retail promenades practicing sustainable zero-strip-logging commerce (`LAW-39`) alongside dusty Outer Rim moisture-condenser collectives and frontier colony clinics.  
  * **Auluran Canopy Commons, Murex Hive-Spires & Mekan Standby Grids (**[1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit)**,** [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)**, &** [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit)**):** Symbiotic living-bough neighborhoods, synchronized [1.03.Kitin.Murex](https://docs.google.com/document/d/1eJebBVlpreOCYCcCn6mEwvpakz0Oys-lCfM9OojOIHU/edit) and [1.03.Kitin.Manelli](https://docs.google.com/document/d/1HiCjPprZmtlP1D2eCzyLqG9vO8YfpuiAdgEmest5uu8/edit) *Chorus* resource spires, and zero-organic non-humanoid [1.03.Synthetics.Mekan](https://docs.google.com/document/d/1hzglf011Ae2mHxUPKQjCOBBSac5V1Vy5H3CSzEZmfBU/edit) Consensus utility alcoves (`LAW-39`).

## **2\. Canonical Professional Skills (`20 SP` Allocation at `0 CP` — `Any Non-Combat Skills`, `Rank 11` Creation Cap & `LAW-05` / `LAW-12` / `LAW-15` / `LAW-17` / `LAW-21` / `LAW-43` Governance)**

Operators selecting **Citizen** receive **20 Skill Points (SP)** at `0 CP` to distribute across **Any Non-Combat Skills** in [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit) (`1 SP = 1 Skill Rank`; `Rank 11` Base Skill Creation Cap across combined background and customization points, `Rank 6` Trained recommended operational baseline), making Citizen the most flexible civilian skill package in **Tangent SF RP**:

| Eligible Non-Combat Skill Domain | Governing Base & Creation Cap | Corporate & Worker Civilian Track Applications (LAW-43) |
| :---- | :---- | :---- |
| All 27 Canonical Vocations (1.07.Mental.Vocation) | INT, WIS, or CHA \| Rank 11 Cap (+1 WS per 5-Rank practiced stage across Stages 1–6 per LAW-15) | Corporate Vocation (Administrator, Archivist, Broker, Politician, Researcher) or Worker Vocation (Laborer, Mechanic, Electrician, Engineer, Transporter, Farmer, Miner, Colonist, Tailor, Artist, Artificer, Handler, Salvager). Per LAW-12, Vocation (Engineer) Rank 6+ repairs Synthetic/Vehicle Structure (SP) vs. CR \= 15 \+ Area Structure Damage. |
| Core Mental & 20 Canonical Knowledges (1.07.Mental.Core, 1.07.Mental.Knowledge, & 1.07.Mental.Knowledge.N\_T) | INT or Perception Base (INT \+ WIS) (LAW-17) \| Rank 11 Cap | Standalone Academics and Computers; Alertness, Insight, and Knowledge (Technology) roll on INT \+ WIS (LAW-17); Knowledge (Business, Culture \[incl. Law\], Language, Logistics, Trade) for clerks/advocates; Knowledge (Ecology, Physics, Science, Navigation, Survival) for scientists/pilots; and Knowledge (Medicine) (CR 15 trauma care & High-Demand x2 WS scaling per LAW-21) for civilian medics. |
| Social Manipulation & Expression (1.07.Social.Manipulation & 1.07.Social.Expression) | Charisma (CHA) \| Rank 11 Cap | Diplomacy (formal Gather Information & civic advocacy), Barter, Bluff, Intimidate, Leadership, and Streetwise (working-class & neighborhood Gather Information), plus Acting, Comedy, Dance, Music, Oratory, and Writing for journalists and independent artists. |
| Non-Combat Physical Skills (1.07.Physical) | STR or AGI \| Rank 11 Cap | Athletics (heavy dock/construction labor), Piloting (shuttle, hover-taxi, and freight-barge operation), Acrobatics, Escape Artist, Legerdemain, Ride, and Stealth. |
| Awakened Civic Metaphysics (Optional) (1.07.Metaphysics) | INT \+ WIS (Attune) or INT / WIS / CHA \| 2 x Personal ML Focus Cap (LAW-15) | Attune (up to Rank 11); allocating SP into any Metafocus Discipline Focus Skill requires the Awakened Feature and cannot exceed 2 x Personal ML at creation (Rank 6 at default ML 3; 0 KP Essence-only channeling per LAW-20). |

* Excluded Combat Skills & Rank 6+ Specialization Gate (LAW-05): The 8 Combat skills in 1.07.Combat (Defense, Melee, Ranged, Unarmed, Ballistic, Heavy Weapons, Energy, Heavy Energy) cannot be purchased with Citizen's 20-SP Occupational pool (though Citizens with militia history may acquire combat ranks via Faction/Origin pools, 80-CP Archetypes, 70-CP Customization, or Background \[Soldier\]). Any 1-SP Skill Specialization (Ranks 1–10, 1.07.Mechanics.Specialization) requires Base Skill Rank 6+ (Trained) in the parent skill.

## **3\. Dual-Access Recommended Features (-1 CP Discount: 2 CP Instead of 3 CP, Min 1 CP Floor — RIP-006)**

Per **LAW-04** and **RIP-006** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) Sec. III), selecting **Citizen** (as Primary Occupation, or Secondary Occupation via *Background*) grants **\-1 CP Recommended Feature discount eligibility** (`2 CP` instead of `3 CP`, stacking with Species, Faction, and Origin discounts down to a **1 CP minimum floor**) across **100% of** [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) **and** [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) **PLUS** the **10 Curated Signature Citizen Features** below:

| Recommended Feature | Compendium Module | Discounted Cost | Citizen Corporate & Working-Class Synergy |
| :---- | :---- | :---- | :---- |
| **All General Features (Full Category)** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) & [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Complete category access across civic status, wealth, endurance, resilience, contacts, teamwork, and everyday survivability. |
| **Benefit (Status)** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Formal municipal office, bar license, press credential, union steward charter, or corporate managerial rank. |
| **Benefit (Wealth)** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Expands starting EUFT Wealth Score beyond the Max `+2 WS` Background Trait Cap for thriving entrepreneurs and executives. |
| **Connected** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Calls in municipal permits, union labor crews, corporate favors, or neighborhood support via `Diplomacy`. |
| **Contacts** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Establishes reliable local informants across city halls, newsrooms, clinics, dockyards, and trade exchanges. |
| **Coordinated Assist** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Amplifies *Aid Another* crew synergy alongside the Worker Track's *Teamwork* trait. |
| **Endurance** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Sustains double-shift laborers, disaster responders, and homestead colonists through grueling environmental fatigue. |
| **Tough** | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Hardens physical durability for dockhands, miners, construction riggers, and frontier settlers. |
| **Well Informed** | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Grants immediate civic, corporate, or neighborhood intelligence checks upon encountering local figures or institutions. |
| **Skill Focus** *(Cross-Category Staple)* | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Elevates mastery in the Citizen's primary civilian trade (*Vocation*, *Diplomacy*, *Piloting*, or *Knowledge \[Medicine\]*). |
| **Versatile Professional** *(Cross-Category Staple)* | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Broadens multi-disciplinary civilian competence across administrative, technical, and community roles. |

## **4\. Playable Citizen Career Archetypes (All 10 Canonical Specializations) and Layer-1 Persona Seeds**

Uniting `100%` of Source A ([1.06.Citizen.md](https://drive.google.com/file/d/162reTNvNMGt0tGAm65ApqjBJgFDjprtZ/view)) and Source B ([1.06 OCCUPATION \- CITIZEN](https://docs.google.com/document/d/14HOzR1l6vmEcOi8JrjXZYTzhyM5dvpgFGxZPUQ4C-pc/edit)) career specializations without omission (`LAW-27`), mapped to canonical `80-CP` [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) (`LAW-25`):

* **1\. Advocate:** Public defenders, civil-rights attorneys, union stewards, and community ombudsmen navigating municipal and corporate courts — pairs with `#51 The Advocate` and `#53 The Envoy` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)), `Diplomacy`, `Knowledge (Culture [Law])`, and *Ethical Alertness*.  
* **2\. Artist:** Independent painters, holographic designers, ceramicists, and street muralists shaping local culture outside elite entertainment syndicates — pairs with `#61 The Virtuoso` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)) and `Vocation (Artist)`.  
* **3\. Entrepreneur:** Small-business founders, shopkeepers, cantina proprietors, and independent startup operators building livelihoods from the ground up — pairs with `#14 The Broker` and `#03 The Quartermaster` ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), `Vocation (Broker)`, `Knowledge (Business / Trade)`, and *Financial Expertise*.  
* **4\. Journalist:** Investigative reporters, holo-feed correspondents, and underground news-sheet editors chasing truth across megacities and frontier colonies — pairs with `#52 The Journalist` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)) and `#44 The Investigator` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Writing`, `Knowledge (Investigation)`, and *Well Informed*.  
* **5\. Scientist:** Municipal lab technicians, agricultural researchers, environmental monitors, and civil science staff keeping everyday worlds habitable — pairs with `#91 The Planetologist` and `#86 The Bio-Engineer` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Vocation (Researcher)`, and `Knowledge (Ecology / Science)`.  
* **6\. Laborer:** Dockhands, miners, moisture-farmers, freight loaders, and construction crews whose physical grit powers interstellar infrastructure — pairs with `#19 The Muscle` ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), `Vocation (Laborer / Miner / Farmer)`, *Physical Strength*, and *Resilience*.  
* **7\. Medic:** Clinic nurses, paramedic responders, neighborhood physicians, and colony health officers tending civilian populations — pairs with `#05 The Field Medic` ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), `Knowledge (Medicine)` (`LAW-21`), and *Safety-Conscious*.  
* **8\. Pilot:** Commercial shuttle drivers, hover-taxi operators, cargo-barge helmsmen, and commuter ferry pilots — pairs with `#29 The Ace Pilot` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Piloting`, and `Vocation (Transporter)`.  
* **9\. Technician:** Grid-maintenance mechanics, comm-relay repairers, sanitation techs, and domestic droid servicers — pairs with `#24 The Maintenance Chief` ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), `Vocation (Electrician / Mechanic / Engineer)` (`LAW-12`), and *Technical*.  
* **10\. Bureaucrat:** Civil clerks, customs registrars, logistics auditors, and corporate middle-managers administering institutional workflows — pairs with `#01 The Bureaucrat` ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), `Vocation (Administrator)` (`LAW-43`), and *Management*.  
* **Composable Layer-1 (`[CONTENT PROMPT]`) Citizen Persona Seeds (`LAW-42`):**  
  * **1\. Premius Spire Logistics Auditor (`LAW-37`):** Composed [1.03.Humans.Premian](https://docs.google.com/document/d/16Cnj_eZxoodQMveNCzKDh2C-hy__GxGcSdeKbZt84H0/edit) Corporate Citizen (`#01 The Bureaucrat`, raised in [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)) in tailored navy-and-white Syndicate office attire wearing frameless AR spectacles, holographic clearance lanyard, and an encrypted MESH ledger-slate.  
  * **2\. Copia Metro Investigative Correspondent (`LAW-35`):** Rain-drenched Coalition Citizen (`#52 The Journalist`, raised in [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)) in a translucent polymer trench-slicker holding a rugged `TL 3` optical press-recorder and encrypted whistleblower data-spindle beneath maglev viaduct lights.  
  * **3\. Outer-Hab Paramedic Responder (`LAW-21`):** Steadfast Working-Class Citizen (`#05 The Field Medic`, raised in [1.05.Industrial](https://docs.google.com/document/d/1U9VWcOGEz8zQKBKxOrK4E-DENCyt9tT0jLSW04yFnhQ/edit)) in high-visibility amber-and-charcoal municipal responder coveralls carrying a hard-shell `CR 15` trauma kit and handheld bioscanner through a smoky corridor.  
  * **4\. Outworld Homestead Condenser Rigger:** Weather-tanned [1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) Citizen (`#24 The Maintenance Chief`, raised in [1.05.Colony](https://docs.google.com/document/d/1iDwe2-hk6rz_RTwN_kh5e3nvTe6xOdPueU3QW6XeCYQ/edit)) in a sun-bleached utility jumpsuit, brass dust-goggles, and heavy insulated work gloves calibrating an arid-basin moisture vaporator mast.

# **Part III — Unified 24-Trait Dual-Track Catalog (4 Universal \+ 10 Corporate \+ 10 Worker) and EUFT Civilian / Municipal Trade Kit**

## **1\. Unified Citizen Occupational Traits (Select 2 Free at 0 CP \| \+1 CP / 1 AP per Extra Trait)**

Every **Citizen** selects **2 Free Occupational Traits at 0 CP** from the `24` unified options below (`1–4` Universal Common Traits, `5–14` Track A Corporate Traits, and `15–24` Track B Worker Traits, preserving `100%` of Source A and Source B prose without duplicate tables per `LAW-27`), and may purchase additional traits at **1 CP each** during creation or **1 AP each** in play. All selections obey the **Cross-Pillar Non-Stacking Same-Bonus Guardrail** and the **Maximum \+2 WS Background Trait Cap** (`LAW-04`):

### **Universal Common Occupational Traits (1–4)**

* **1\. Background (Secondary Occupation Access — Highlighted Citizen Staple):**  
  * **Unabridged Career Description:** As a Citizen can be from any background, the *Background* Trait is often used to flesh them out and to assist in their trade (such as militia service, medical training, piloting, or shopkeeping), though the training will not be as dedicated as a true professional in the Secondary Occupation.  
  * **Canonical Mechanical Benefit:** **Gain 1 Occupational Trait from a chosen Secondary Occupation** (and unlock that Secondary Occupation's trait roster and Curated Recommended Features at `-1 CP` for subsequent `1-CP / 1-AP` customization; does not grant a second `20-SP` pool or second `Base WS`). May be taken multiple times, selecting a different trait each time.  
* **2\. Trade Tools (Universal):**  
  * **Unabridged Career Description:** Personal comm-links, diagnostic tablets, press recorders, farming implements, union toolbelts, or commercial vehicle kits appropriate to the Citizen's exact civilian role.  
  * **Canonical Mechanical Benefit:** **\+2 Equipment bonus** for occupational gear requisition and job-specific civilian or trade tool checks ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit)).  
* **3\. High Pay (Universal — LAW-04 Bound):**  
  * **Unabridged Career Description:** Senior salaried corporate appointment, thriving local business ownership, or hazardous-duty union overtime scale.  
  * **Canonical Mechanical Benefit (LAW-04):** **\+2 Starting Wealth Score (WS) bonus** *(subject to the global **Max \+2 WS Background Trait Cap** across all Faction, Origin, and Occupation Traits combined; does not stack above \+2 WS with Corporate Financial Expertise)*.  
* **4\. Professionalism (Universal):**  
  * **Unabridged Career Description:** Good standing with municipal guilds, corporate compliance boards, labor unions, or civic associations.  
  * **Canonical Mechanical Benefit:** **\+2 Reputation bonus** within relevant civic, corporate, guild, or labor institutions.

### **Track A — Corporate Citizen Traits (5–14 — White-Collar Career Track)**

* **Corporate Track Overview:** Your character may have a background in the corporate world, giving them skills in negotiation, finance, and management. They will be used to working within a hierarchy and following orders from superiors.  
* **5\. Adaptability (Corporate — Source A & Source B):**  
  * **Unabridged Career Description:** Can adapt to changing circumstances and environments.  
  * **Canonical Mechanical Benefit:** **\+2 bonus to one chosen Skill Check; may reassign the chosen Skill daily after a Full Rest.**  
* **6\. Communication (Corporate — Source A & Source B):**  
  * **Unabridged Career Description:** Effective communicators, able to convey complex ideas and information clearly and persuasively.  
  * **Canonical Mechanical Benefit:** **\+2 bonus to Diplomacy checks** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)).  
* **7\. Ethical Alertness (Corporate — Source A, Source B & Q-172 Hub):**  
  * **Unabridged Career Description:** May have a strong sense of ethics and corporate responsibility.  
  * **Canonical Mechanical Benefit:** **\+2 bonus to Social Manipulation checks when advocating a genuine ethical position.**  
* **8\. Financial Expertise (Corporate — Source A & Source B, LAW-04 Bound):**  
  * **Unabridged Career Description:** Strong understanding of financial management, budgeting, and investment strategies.  
  * **Canonical Mechanical Benefit (LAW-04):** **\+2 Starting Wealth Score (WS) bonus** *(subject to the global **Max \+2 WS Background Trait Cap** across all Background Traits combined; non-stacking with High Pay — further starting Wealth increases use Benefit \[Wealth\] in* [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) *or EUFT CP-to-WS tiers in* [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)*)*.  
* **9\. High Social Standing (Corporate — Source A & Source B):**  
  * **Unabridged Career Description:** Often have a high social standing, which grants them access to better resources, connections, and opportunities.  
  * **Canonical Mechanical Benefit:** **\+2 bonus to Social Manipulation checks when dealing with the Upper Class.**  
* **10\. Management (Corporate — Source A & Source B, LAW-43 Calibrated):**  
  * **Unabridged Career Description:** Experienced in managing teams, projects, and resources.  
  * **Canonical Mechanical Benefit (LAW-43):** **\+2 bonus to Vocation (Administrator) checks** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit); *or Knowledge (Business) checks in* [1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit) *when auditing corporate ledgers and project budgets; non-stacking on the same check*).  
* **11\. Negotiation (Corporate — Source A & Source B):**  
  * **Unabridged Career Description:** Adept at negotiating deals, contracts, and agreements.  
  * **Canonical Mechanical Benefit:** **\+1 bonus to all Social Manipulation Skills** (*Barter*, *Bluff*, *Diplomacy*, *Intimidate*, *Leadership*, and *Streetwise* in [1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)).  
* **12\. Networking (Corporate — Source A & Source B):**  
  * **Unabridged Career Description:** Wide network of contacts and connections within their industry and beyond.  
  * **Canonical Mechanical Benefit:** **Roll Gather Information (Diplomacy / Streetwise) checks at Advantage** (`+1d10`, keep highest `2` dice per [1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)).  
* **13\. Problem-Solving (Corporate — Source A & Source B):**  
  * **Unabridged Career Description:** Skilled at identifying problems, analyzing their root causes, and developing creative solutions.  
  * **Canonical Mechanical Benefit:** **Once per day (refreshing on a Full Rest), reroll a failed Mental Skill Check.**  
* **14\. Strategic Thinking (Corporate — Source A & Source B, LAW-19 & LAW-20 Bound):**  
  * **Unabridged Career Description:** Skilled at developing long-term plans and strategies to achieve their goals.  
  * **Canonical Mechanical Benefit (LAW-19 & LAW-20):** **Permanently increases Maximum Karma Pool (Max KP) by \+1** above *Base 3 \+ max(0, Sum of 6 Attributes)* ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *Karma applies strictly to mundane rolls and actions — 0 KP may ever be spent on Metaphysics per LAW-20*).

### **Track B — Worker Citizen Traits (15–24 — Blue-Collar Career Track)**

* **Worker Track Overview:** Alternatively, your character may be a blue-collar worker, with skills in manual labor, repair work, and maintenance. They will be used to working long hours and facing physical challenges.  
* **15\. Hands-On Experience (Worker — Source A & Source B):**  
  * **Unabridged Career Description:** Practical, hands-on experience in their field.  
  * **Canonical Mechanical Benefit:** **\+2 bonus to one chosen Vocation Skill** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)).  
* **16\. Low Social Standing (Worker — Source A & Source B):**  
  * **Unabridged Career Description:** Lower social standing compared to other professions, fostering solidarity among working-class communities.  
  * **Canonical Mechanical Benefit:** **\+2 bonus to Social Manipulation checks when dealing with the Working / Lower Class.**  
* **17\. Loyalty (Worker — Source A & Source B):**  
  * **Unabridged Career Description:** Strong sense of loyalty to their employer, coworkers, or community.  
  * **Canonical Mechanical Benefit:** **Roll Willpower Saving Throws and Resistance Checks against Domination and Mind-Control effects at Advantage** (`+1d10`, keep highest `2` dice).  
* **18\. Physical Strength (Worker — Source A & Source B, LAW-04 & LAW-27 Restored):**  
  * **Unabridged Career Description:** Above-average strength and endurance.  
  * **Canonical Mechanical Benefit (LAW-04):** **\+1 bonus to Might (Strength) checks and Saving Throws, and \+1 bonus to Fortitude (Stamina) Saving Throws and checks** ([1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit); *does not stack its \+1 Fortitude bonus with Resilience per the Non-Stacking Same-Bonus Guardrail*).  
* **19\. Practical (Worker — Source A & Source B):**  
  * **Unabridged Career Description:** Pragmatic and focused on getting the job done.  
  * **Canonical Mechanical Benefit:** **\+2 bonus to Reason (Intellect) checks** ([1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit)).  
* **20\. Resilience (Worker — Source A & Source B, LAW-04 & LAW-27 Restored):**  
  * **Unabridged Career Description:** Accustomed to working long hours and dealing with physically demanding tasks.  
  * **Canonical Mechanical Benefit (LAW-04):** **\+1 bonus to Fortitude (Stamina) and \+1 bonus to Willpower (Wisdom) Saving Throws and checks** *(per the Non-Stacking Same-Bonus Guardrail in LAW-04, selecting both Physical Strength and Resilience yields \+1 Might, \+1 Fortitude, and \+1 Willpower total)*.  
* **21\. Resourcefulness (Worker — Source A & Source B):**  
  * **Unabridged Career Description:** Skilled at making the most of limited resources.  
  * **Canonical Mechanical Benefit:** **Once per day (refreshing on a Full Rest), roll any one Skill Check of choice at Advantage.**  
* **22\. Safety-Conscious (Worker — Source A & Source B, LAW-19 & LAW-20 Bound):**  
  * **Unabridged Career Description:** Well-versed in safety protocols and procedures.  
  * **Canonical Mechanical Benefit (LAW-19 & LAW-20):** **Permanently increases Maximum Karma Pool (Max KP) by \+1** above *Base 3 \+ max(0, Sum of 6 Attributes)* ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *0 KP on Metaphysics per LAW-20*).  
* **23\. Teamwork (Worker — Source A & Source B):**  
  * **Unabridged Career Description:** Used to working in teams and has strong collaboration and communication skills.  
  * **Canonical Mechanical Benefit:** **Grants an additional \+1 bonus when using the Aid Another action** ([1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)).  
* **24\. Technical (Worker — Source A & Source B, LAW-05 & LAW-43 Bound):**  
  * **Unabridged Career Description:** Expertise in specific technical areas.  
  * **Canonical Mechanical Benefit (LAW-05 & LAW-43):** **\+2 bonus to one chosen Specialized Vocation sub-trade check** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit); *purchasing formal Skill Specialization ranks 1–10 still requires Base Skill Rank 6+ in the parent Vocation per LAW-05 &* [1.07.Mechanics.Specialization](https://docs.google.com/document/d/17eBeZumKO-iLADA-ULiT74NWRQMXr96pq2kdTDK1afM/edit)).

## **2\. Deterministic EUFT Civilian, Administrative and Municipal Trade Kit (CR 10–CR 28 — LAW-08, LAW-13, LAW-35)**

Grounded in [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), [2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit), [2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit), and [2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit) (`Item CR <= WS` auto-buys for `0` liquid `Cr`; Clean Down-Tier `-1 TL` drops `-5 CR` & `75%` `Cr` with `0` Flaw vs. Jury-Rigged `-5 CR` rolling `2d10` Unreliable on Nat `2–3` per `LAW-35`):

| Civilian / Trade Item & Category | Tech / Meta | Crafting CR | Exact EUFT Value | UDU, Armor Domain & Mechanical Utility (LAW-03, LAW-12, LAW-13, LAW-21) |
| :---- | :---- | :---- | :---- | :---- |
| **Civic Registry, Press & Ledger Holo-Slate** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **CR 10** | **160 Cr** | `2 Nodes`; *Base 10 (160 Cr) x 1.00*; encrypted civilian datapad with municipal law/ledger templates and optical audio-video recorder granting `+1` Equipment support to *Vocation (Administrator)*, *Knowledge (Business)*, and *Writing*. |
| **Union Heavy-Duty Hazard & Shift Coveralls** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | `TL 3` | **CR 13** | **368 Cr** | `2 Sockets`; *Base 10 (160 Cr) x 2.30 (+3 CR)*; **Wearable Domain DR 3** flame- and arc-resistant industrial weave (`+1` Diminishing Returns bonus DR when layered beneath or over cross-domain protection per `LAW-03`) with integrated high-lumen shoulder lamp and tool loops. |
| **Municipal Paramedic Trauma Responder Kit** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **CR 15** | **640 Cr** | `1 Socket`; *Base 15 (640 Cr) x 1.00*; sterile coagulant injectors, airway pack, and handheld bioscanner providing standard professional tools (`+2` Equipment with *Trade Tools*) for `CR 15 Knowledge (Medicine)` Mortality stabilization and `2x` Long-Term Care recovery (`LAW-21`). |
| **Corporate Executive Subdermal MESH & ID Link** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | `TL 3` | **CR 18** | **1,472 Cr** | `1 Node` (`1 CP` Cybernetic Augmentation \+ mandatory `1,472 Cr` / `WS 18` hardware cost per **LAW-13**; basic non-encrypted civilian comm-stud is `0 CP / 0 Nodes` at `CR 10` `160 Cr`); silent subvocal MESH link, encrypted biometric corporate passkey, and `+2` Equipment support to *Computers* and *Vocation (Administrator)* data-triage. |
| **Licensed Commuter & Light-Cargo Hover-Skiff Rig** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **CR 22** | **4,480 Cr** | `2 Mounts` (*Large x2* civilian utility skiff); *Base 20 (2,560 Cr) x 1.75 (+2 CR)*; enclosed `4`\-passenger or `1`\-ton parcel air-taxi/barge cab granting `+2` Equipment support to *Piloting* and *Vocation (Transporter)* urban/frontier delivery runs. |
| **Municipal Utility & Dockyard Loader Exosuit** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | `TL 3` | **CR 28** | **23,552 Cr** | `5 Sockets` (open-cage industrial frame); *Base 25 (10,240 Cr) x 2.30 (+3 CR)*; **Wearable Domain DR 8**, hydraulic cargo-clamps granting `+2` Equipment bonus to *Might (Strength)* heavy-lifting checks and *Vocation (Laborer)* cargo-handling (*Repaired via Vocation \[Engineer\] Rank 6+* per `LAW-12`). |

# **Part IV — Composable Layer-1 \+ Layer-2 HI-FI INK Character Visual Matrix (11 Polities)**

## **1\. Modular 3-Layer HI-FI INK Assembly Link (LAW-36–LAW-42 / 00.03)**

Per **LAW-42 (RIP-079)**, all static rendering tokens, technical shot framing templates (**FORM 1 through FORM 6**), and `NEGATIVE PROMPT` guardrails reside **exclusively** in standalone root authority [00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) and are never duplicated here. Combine **(Layer 1\) \[CONTENT PROMPT\]** (`CONTEXT` persona, species anatomy from [1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit), wardrobe, and civic/trade kit below) \+ **(Layer 2\) \[GUIDANCE PROMPT\]** (`STYLE`, `PALETTE`, and `ATMOSPHERE / TOKENS` below, plus optional habitat scenery from [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)) \+ **(Layer 3\) \[RENDERING PROMPT\]** (*1\. MASTER*, *2\. CLOSE-UP*, or *3\. CHARACTER CONCEPT SHEET* in [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)).

* **Career Persona Spectrum:** Corporate Administrator, Municipal Clerk, Hab-Worker, Shopkeeper. **Core Visual Focus:** Everyday Civic Life, Societal Backbone, Grounded Normalcy.

## **2\. Unabridged 11-Polity Citizen Character Profiles (01–11)**

* **1\. IMPYRIUM DOMINION (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **— Secular Civic Subject, LAW-37 & LAW-40):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Lawful Imperial Citizen dressed in a clean, finely pleated white civic tunic with gilded hem-trim, strolling across a sunlit white-stone forum carrying a marble-cased slate datapad—healthy, secure, and rigidly stratified.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Ordered Imperial Civic Life, Monumental Classical Urbanism.  
  * **PALETTE:** Pleated Tunic White, Warm Tan Leather, Clear Aurelian Sky Blue, Soft Bronze Trim.  
  * **ATMOSPHERE / TOKENS:** Pleated civic tunic, stone-framed data-slate, colonnade sunlight, tranquil civic order.  
* **2\. SYNDICATE (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) **— Mid-Spire Corporate Associate, LAW-37):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Mid-Spire Corporate Associate in crisp corporate-branded smart-casual attire walking briskly along a sky-bridge concourse, eyes tracking scrolling MESH metrics across frameless AR spectacles while holding a sealed thermal nutrient tumbler.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Arcology White-Collar Commuter, Secular Corporate Meritocracy.  
  * **PALETTE:** Corporate Navy-Blue, Crisp White, Brushed Grey, Clearance-Lanyard Emerald.  
  * **ATMOSPHERE / TOKENS:** Holographic ID lanyard, thermal stimulant cup, MESH slate, hurried commuter focus.  
* **3\. DRACON DYNASTY (**[1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) **— Highland Clan Freeholder):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Clan Freeholder tending flooded highland grain terraces in durable woven work-garments and a broad rain-shedding reed hat, pausing as a patrolling noble house drake glides past distant mountain crags.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Highland Clan Agrarianism, Fortified Feudal Hearth-Life.  
  * **PALETTE:** Rich Terrace Loam Brown, Shoot Green, Mist Sky Blue, Woven Straw Ochre.  
  * **ATMOSPHERE / TOKENS:** Long-handled cultivator, flooded stone terraces, distant winged drake, rural endurance.  
* **4\. OUTWORLDS (**[1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) **— Frontier Homestead Colonist):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Frontier Homestead Colonist in a sun-faded utility jumpsuit and padded canvas vest calibrating an atmospheric moisture-condenser tower against a dry, dust-streaked horizon.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Rim Homestead Pragmatism, Arid-World Settler.  
  * **PALETTE:** Alkali Sand, Sun-Faded Apricot Orange, Pale Horizon Blue, Weathered Brass.  
  * **ATMOSPHERE / TOKENS:** Dust-goggles, calibration wrench, spinning condenser vanes, stubborn self-reliance.  
* **5\. COALITION (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) **— TL 3 Metro Hab-Resident, LAW-35):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A TL 3 Metro Hab-Resident in a translucent polymer rain-slicker waiting at a crowded maglev platform in steady night rain, illuminated by magenta-and-amber storefront signage reflecting off wet ferrocrete.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Rain-Swept Independent Metropolis, Everyday Urban Commuter.  
  * **PALETTE:** Wet Ferrocrete Grey, Neon Magenta Reflection, Translucent Polymer Clear, Sodium Amber.  
  * **ATMOSPHERE / TOKENS:** Illuminated umbrella-canopy, steaming street-noodle carton, pocket comm-handset, weary resilience.  
* **6\. AULURAN CLANS (**[1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit) **— Canopy Clan Resident):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Canopy Clan Resident resting on a woven hammock-terrace inside a living hollow bough-dwelling, dressed in breathable leaf-fiber wraps and plucking a resonant gourd-string instrument beside tame arboreal gliders.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Symbiotic Canopy Dwelling, Harmonious Bio-Communal Life.  
  * **PALETTE:** Sunlit Leaf Green, Blossom Coral and Violet, Warm Heartwood.  
  * **ATMOSPHERE / TOKENS:** Nectar fruit bowl, carved wood-harp, arboreal companions, dappled canopy serenity.  
* **7\. ALTERIAN ENCLAVE (**[1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) **— Luminous Enclave Citizen):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** An Alterian Enclave Citizen in flowing pastel Aether-linen robes strolling along a crystalline garden promenade while a silent, rune-etched grav-disc floats behind them carrying wrapped market parcels.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Luminous Enclave Promenade, Serene Aeld Civic Life.  
  * **PALETTE:** Iridescent Pastels, Pearl White, Spun Gold, Clear Azure.  
  * **ATMOSPHERE / TOKENS:** Filigree jewelry, hovering cargo-disc, bound crystal-codex, unhurried poise.  
* **8\. IMPYRIUM ASCENDANCY (**[1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) **— Psycholith Parkway Resident, LAW-40):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** An Ascendancy Civic Resident in sleek, breathable activewear jogging along a sunlit white Psycholith parkway path accompanied by a hovering spherical companion-automaton.  
  * **STYLE (\[GUIDANCE PROMPT\]):** High-Wellness Civic Harmony, Clean Stellar-Age Parkland.  
  * **PALETTE:** Crisp Psycholith White, Parkland Emerald Green, Sky Cyan.  
  * **ATMOSPHERE / TOKENS:** Biometric wrist-band, hydration flask, hovering companion-drone, warm open expression.  
* **9\. ENTARI COMBINE (**[1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) **— Cosmopolitan Concourse Patron, LAW-39):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Cosmopolitan Combine Concourse Patron carrying embossed boutique parcels, dressed in vibrant cross-polity layered silks while hailing a streamlined air-taxi from a sky-plaza balustrade.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Bustling Free-Port Concourse, Cosmopolitan Mercantile Fashion.  
  * **PALETTE:** Geometric Bright Weaves, Burnished Gold, Combine Teal, Warm Sandstone.  
  * **ATMOSPHERE / TOKENS:** Boutique parcel-totes, layered cosmopolitan textiles, wrist-comm hail, vibrant sky-traffic.  
* **10\. MEKAN COLLECTIVE (**[1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) **— Consensus Civic Node, LAW-39):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Standard Consensus Civic Node — a zero-organic, non-humanoid geometric utility chassis docked upright inside a hexagonal induction-charging alcove with status optics dimmed in synchronized standby (LAW-39).  
  * **STYLE (\[GUIDANCE PROMPT\]):** Zero-Organic Consensus Alcove, Synchronized Standby Grid.  
  * **PALETTE:** Brushed Gunmetal Grey, Matte Void Black, Dim Standby Amber.  
  * **ATMOSPHERE / TOKENS:** Magnetic power-conduits, absolute mechanical stillness, tessellated charging bays, uniform order.  
* **11\. KITIN COLLECTIVE — THE STAR HIVE (**[1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit) **— Murex Worker & Manelli Coordinator):**  
  * **CONTEXT (\[CONTENT PROMPT\]):** A Murex Foundation Worker-Drone hauling sealed amber nutrient canisters in rhythmic lockstep, paired with a Manelli Brood-Coordinator regulating Hive-Spire logistics effortlessly through the continuous telepathic Chorus.  
  * **STYLE (\[GUIDANCE PROMPT\]):** Synchronized Hive-State Logistics, Pragmatic Biocracy.  
  * **PALETTE:** Glossy Obsidian Black, Proto-Flux Emerald Green, Hive-Amber, Synaptic Cyan.  
  * **ATMOSPHERE / TOKENS:** Segmented carapace plating, amber nutrient pods, compound sensory arrays, harmonious lockstep.
