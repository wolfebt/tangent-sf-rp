---
id: occupation-representative
v6_id: occupation_representative
queue_id: Q-181
name: Representative
category: occupations
field: Politics & Diplomacy
base_ws: 6
starting_wealth: 6
wealth_modifier: Base WS 6
economic_context: Apex political/diplomatic standing
overview: ''
recommended_feature_category: Skill Features
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
professional_skills: &ref_0
  - Social (Any)
  - Knowledge (Business)
  - Knowledge (Culture)
  - Knowledge (History)
  - Knowledge (Language)
  - Knowledge (Nobility)
  - Vocation (Ambassador)
  - Vocation (Administrator)
  - Vocation (Constable)
recommended_skills: *ref_0
archetypes:
  - The Envoy
  - The Arbitrator
  - The Operative
  - The Bureaucrat
traits:
  - Background
  - Trade Tools
  - High Pay
  - Professionalism
  - Analytical
  - Conflict Resolution
  - Creativity
  - Emotional Intelligence
  - Flexibility
  - Integrity
  - Languages
  - Negotiation
  - Networking
  - Time Management
traits_detail:
  - id: trait-background
    name: Background
    tier: Common
    classification: Occupational Trait
    description: >-
      Prior career as a military officer, legal advocate, intelligence agent, or
      merchant factor prior to assuming diplomatic or executive office.
    desc: >-
      Prior career as a military officer, legal advocate, intelligence agent, or
      merchant factor prior to assuming diplomatic or executive office.
    mechanic: >-
      Gain 1 Occupational Trait from a chosen Secondary Occupation** (and unlock
      that Secondary Occupation's trait roster and Curated Recommended Features
      at -1 CP for subsequent 1-CP / 1-AP customization; does not grant a second
      20-SP pool or second Base WS). May be taken multiple times, selecting a
      different trait each time.
    mechanics: >-
      Gain 1 Occupational Trait from a chosen Secondary Occupation** (and unlock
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
      Encrypted diplomatic pouches, signet seals of office, protocol translation
      arrays, holo-briefing suites, or personal security fields.
    desc: >-
      Encrypted diplomatic pouches, signet seals of office, protocol translation
      arrays, holo-briefing suites, or personal security fields.
    mechanic: >-
      +2 Equipment bonus** for occupational gear requisition and job-specific
      diplomatic, administrative, or protective tool checks
      (2.00.CraftingAndValuation).
    mechanics: >-
      +2 Equipment bonus** for occupational gear requisition and job-specific
      diplomatic, administrative, or protective tool checks
      (2.00.CraftingAndValuation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-high-pay
    name: High Pay
    tier: Common
    classification: Occupational Trait
    description: >-
      Dynastic treasury access, megacorporate board compensation, or
      plenipotentiary discretionary funds.
    desc: >-
      Dynastic treasury access, megacorporate board compensation, or
      plenipotentiary discretionary funds.
    mechanic: >-
      +2 Starting Wealth Score (WS) bonus(raising unadorned Representative Base
      WS 6 to WS 8, subject to the global Max +2 WS Background Trait Cap across
      all Faction, Origin, and Occupation Traits combined; further starting
      Wealth increases use Benefit [Wealth] in 1.08.GeneralFeatures or EUFT
      CP-to-WS tiers in 2.00.WealthAndLiquidity).
    mechanics: >-
      +2 Starting Wealth Score (WS) bonus(raising unadorned Representative Base
      WS 6 to WS 8, subject to the global Max +2 WS Background Trait Cap across
      all Faction, Origin, and Occupation Traits combined; further starting
      Wealth increases use Benefit [Wealth] in 1.08.GeneralFeatures or EUFT
      CP-to-WS tiers in 2.00.WealthAndLiquidity).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-professionalism
    name: Professionalism
    tier: Common
    classification: Occupational Trait
    description: >-
      Recognized diplomatic credentials, parliamentary prestige, and formal
      standing across foreign courts and ministries.
    desc: >-
      Recognized diplomatic credentials, parliamentary prestige, and formal
      standing across foreign courts and ministries.
    mechanic: >-
      +2 Reputation bonus** within relevant governmental, noble, union, or
      corporate hierarchies.
    mechanics: >-
      +2 Reputation bonus** within relevant governmental, noble, union, or
      corporate hierarchies.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-analytical
    name: Analytical
    tier: Basic
    classification: Occupational Trait
    description: Ability to analyze data and information to make informed decisions.
    desc: Ability to analyze data and information to make informed decisions.
    mechanic: >-
      +2 bonus to Alertness (INT + WIS Perception Base) checks**
      (1.01.Perception & 1.07.Mental.Core).
    mechanics: >-
      +2 bonus to Alertness (INT + WIS Perception Base) checks**
      (1.01.Perception & 1.07.Mental.Core).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-conflict-resolution
    name: Conflict Resolution
    tier: Basic
    classification: Occupational Trait
    description: >-
      Ability to resolve conflicts effectively and find solutions that satisfy
      all parties involved.
    desc: >-
      Ability to resolve conflicts effectively and find solutions that satisfy
      all parties involved.
    mechanic: +2 bonus to Diplomacy checks** (1.07.Social.Manipulation).
    mechanics: +2 bonus to Diplomacy checks** (1.07.Social.Manipulation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-creativity
    name: Creativity
    tier: Basic
    classification: Occupational Trait
    description: >-
      Ability to think creatively and develop innovative solutions to complex
      problems.
    desc: >-
      Ability to think creatively and develop innovative solutions to complex
      problems.
    mechanic: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1* above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; stacks with Integrity if both
      distinct statecraft traits are purchased; 0 KP may ever be spent on
      Metaphysics per LAW-20*).
    mechanics: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1* above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; stacks with Integrity if both
      distinct statecraft traits are purchased; 0 KP may ever be spent on
      Metaphysics per LAW-20*).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-emotional-intelligence
    name: Emotional Intelligence
    tier: Basic
    classification: Occupational Trait
    description: >-
      Ability to understand and manage their own emotions effectively, and read
      the emotions of others and respond appropriately to different emotional
      states.
    desc: >-
      Ability to understand and manage their own emotions effectively, and read
      the emotions of others and respond appropriately to different emotional
      states.
    mechanic: >-
      +2 bonus to Insight (INT + WIS Perception Base) checks** (1.01.Perception
      & 1.07.Mental.Core).
    mechanics: >-
      +2 bonus to Insight (INT + WIS Perception Base) checks** (1.01.Perception
      & 1.07.Mental.Core).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-flexibility
    name: Flexibility
    tier: Basic
    classification: Occupational Trait
    description: >-
      Ability to adapt to changing circumstances and adjust plans and strategies
      as needed.
    desc: >-
      Ability to adapt to changing circumstances and adjust plans and strategies
      as needed.
    mechanic: >-
      +2 bonus to one specific Skill Check; may reassign the chosen Skill daily
      after a Full Rest.**
    mechanics: >-
      +2 bonus to one specific Skill Check; may reassign the chosen Skill daily
      after a Full Rest.**
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-integrity
    name: Integrity
    tier: Basic
    classification: Occupational Trait
    description: >-
      Honest and trustworthy, able to maintain a high level of integrity in
      their work.
    desc: >-
      Honest and trustworthy, able to maintain a high level of integrity in
      their work.
    mechanic: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1* above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP on Metaphysics per LAW-20*).
    mechanics: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1* above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP on Metaphysics per LAW-20*).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-languages
    name: Languages
    tier: Basic
    classification: Occupational Trait
    description: >-
      Ability to speak multiple languages and communicate effectively with
      people from different cultures and backgrounds.
    desc: >-
      Ability to speak multiple languages and communicate effectively with
      people from different cultures and backgrounds.
    mechanic: +2 bonus to Knowledge (Language) checks** (1.07.Mental.Knowledge).
    mechanics: +2 bonus to Knowledge (Language) checks** (1.07.Mental.Knowledge).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-negotiation
    name: Negotiation
    tier: Basic
    classification: Occupational Trait
    description: >-
      Skilled negotiator, able to find common ground with others and reach
      mutually beneficial agreements.
    desc: >-
      Skilled negotiator, able to find common ground with others and reach
      mutually beneficial agreements.
    mechanic: >-
      +1 bonus to all Social Manipulation Skills* (1.07.Social.Manipulation;
      obeys Cross-Pillar Non-Stacking with identical +1 Social Manipulation
      background traits, while stacking normally with Conflict Resolution's
      targeted +2 Diplomacy*).
    mechanics: >-
      +1 bonus to all Social Manipulation Skills* (1.07.Social.Manipulation;
      obeys Cross-Pillar Non-Stacking with identical +1 Social Manipulation
      background traits, while stacking normally with Conflict Resolution's
      targeted +2 Diplomacy*).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-networking
    name: Networking
    tier: Basic
    classification: Occupational Trait
    description: >-
      Ability to build strong relationships with others, including politicians,
      businesspeople, and other diplomats.
    desc: >-
      Ability to build strong relationships with others, including politicians,
      businesspeople, and other diplomats.
    mechanic: >-
      Roll Gather Information (Diplomacy / Streetwise) checks at Advantage**
      (+1d10, keep highest 2 dice; 1.07.Mechanics.SynergyAndAdvantage).
    mechanics: >-
      Roll Gather Information (Diplomacy / Streetwise) checks at Advantage**
      (+1d10, keep highest 2 dice; 1.07.Mechanics.SynergyAndAdvantage).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-time-management
    name: Time Management
    tier: Basic
    classification: Occupational Trait
    description: >-
      Ability to manage time effectively and prioritize tasks to ensure that
      they are completed on time.
    desc: >-
      Ability to manage time effectively and prioritize tasks to ensure that
      they are completed on time.
    mechanic: >-
      Reduces Rushed time-stage penalties on Skill Checks by 2** (mitigating a
      standard -5 single-stage Rush penalty to -3, or -10 two-stage Rush penalty
      to -8, under 1.07.Mechanics.TimeAndFocus).
    mechanics: >-
      Reduces Rushed time-stage penalties on Skill Checks by 2** (mitigating a
      standard -5 single-stage Rush penalty to -3, or -10 two-stage Rush penalty
      to -8, under 1.07.Mechanics.TimeAndFocus).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
recommended_features: &ref_1
  - Skill Features
  - Educated
  - Golden Smile
  - Influence
  - Linguist
  - Persuasive
  - Silver Tongue
  - Trustworthy
  - Benefit (Authority)
  - Benefit (Immunity)
  - Born Leader / Natural Leader
features: *ref_1
recommended_species:
  - Alterian
  - Manelli (Cerebral Expression)
  - Human (Base)
  - Argynt Human
  - Draconian (Scaled Aeld)
  - Frellin
  - Ila (Progenitor Archon)
  - U’Nonn (Progenitor Sovereign)
  - Changeling (Doppelganger Hybrid)
  - Gen-E (Base Engineered Human)
  - Impyrium Psion (Gen-E)
  - Impyrium Regi (Gen-E)
  - Danai (Davae Hybrid)
  - Draconic Human
  - Kheen Human
  - Premian Human
  - Mondi
  - Praeti
  - Protocol (Task Automaton)
recommended_factions:
  - Interstellar Diplomats Faction Template
  - Political Faction Template
  - The Entari Combine
  - The Alterian Enclave
  - The Ascendancy
  - Dracon Dynasty
  - Impyrium Dominion
  - Aeld Providence
  - Kitin Collective (The Star Hive)
  - Radiant Impyrium
  - Corporate Faction Template
  - Cosmic Justice Faction Template
  - Military Faction Template
  - Planetary Faction Template
  - Religious Cult Faction Template
  - Space Religion Faction Template
recommended_origins:
  - Urban
  - Enlightened
  - Leisure
  - Research
keywords: >-
  plenipotentiary, diplomatic-envoy, legislative-chamber, state-summit,
  parliamentary-procedure, treaty-ratification, statesman, sovereign-mandate,
  court-etiquette, ambassadorial-seal, orator, policy-memo, executive-decree,
  consular-immunity
negative_keywords: >-
  feral-wildsman, vulgar-street-brawler, lawless-bandit, inarticulate-grunt,
  chaotic-rioter, mud-scavenger, reclusive-hermit, reckless-provocateur
description: >-
  The complete interstellar statecraft, parliamentary governance, sovereign
  treaty diplomacy, corporate boardroom representation, and civil arbitration
  career module for 09. Representative (Base WS 6 — Highest Career Wealth Tier)
  in Tangent SF RP, uniting 100% of dual-archive Governmental and Corporate
  Representative lore, the 5-Hub Senate Rotundas, Treaty Summits & Executive
  Boardrooms Gazetteer, 20-SP Social Manipulation, Statecraft Knowledge
  (Business, Culture [incl. Law], History, Language, Nobility) & Diplomatic
  Vocation (Ambassador, Administrator, Constable) Professional Skill rules,
  Dual-Access Recommended Features (100% Skill Features + 10 Curated Signature
  1.08 Features), 6 Playable Career Archetypes + 4 Layer-1 Persona Seeds, 14
  Unified Occupational Traits (4 Universal + 10 Specialized), a deterministic
  6-Row CR 14–35 EUFT Statecraft, Protocol & Diplomatic Security Kit Table, and
  the 11-Polity Composable Layer-1 + Layer-2 HI-FI CHROMA Character Visual
  Matrix.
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

***1.06.09. OCCUPATION***

***REPRESENTATIVE (BASE WS 6\)***

* **Queue ID and Roster Classification:** **`Q-181 — BACKGROUND MODULE — CLEAN EDITION`** (Playable Occupation `09` of `13` in [operator/occupations/](https://drive.google.com/drive/folders/1uR5yP70lOAPrCYZit442Dw5-wju4DANc) within the `309` Active Native Google Documents of [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** `Tangent SFRP v1.0/operator/occupations/1.06.Representative`  
* **Breadcrumb and Symmetrical Background Authority (`LAW-01` through `LAW-43`):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (`Q-001`), standalone aesthetic engine [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`00.03`), [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (`Q-004`), [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) (`Q-007`), [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) (`Q-009`), [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) (`Q-011`), adjacent background hubs [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) (`Q-117`) and [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (`Q-160`), and parent career hub [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) (`Q-172`). Every Operator receives **`60 Background Skill Ranks`** at `0 CP` (`20 SR` Faction \+ `20 SR` Origin \+ `20 SR` Occupation; `Rank 11` Base Skill Creation Cap, `Rank 6+` Spec prerequisite per `LAW-05`, **`+1 WS` per `5-Rank` practiced Vocation stage** across Stages `1–6`, and **`2 x Personal ML` starting cap on Metafocus Discipline Focus Skills** per `LAW-15`), **`6 Free Background Traits`** at `0 CP` (`2` Faction \+ `2` Origin \+ `2` Occupation; `+1 CP / 1 AP` per extra trait, governed by Cross-Pillar Non-Stacking and **Max `+2 WS` total** across all Background Traits per `LAW-04`), and **Dual-Access Recommended Features** (`-1 CP` discount to `2 CP`, minimum `1 CP` floor per `RIP-006`). Enforces `2d10` Defender Wins All Ties, `Base Score - 10` fumble, & `0` Vitality-to-Health critical bypass (`LAW-06`, `LAW-10`), `AP` \= Award Points vs. `MP` \= Matrix Points & Weapon Penetration (`LAW-02`), Cross-Domain Diminishing Returns Armor DR (`LAW-03`), **`Vocation (Engineer) Rank 6+` Synthetic/Vehicle Structure Point repair** (`CR = 15 + Area Structure Damage` per `LAW-12`), **LAW-44 WIS Perception Track** (`WIS + Skill Rank + INT bonus/penalty` for Alertness, Insight, and Technology), **`0 KP` Essence-only Metaphysics** (`LAW-20`), mandatory EUFT `Ꞓ / WS` hardware cost on all augmentations (`LAW-13`), Personal **`TL 3 / ML 3` at `0 CP` baseline** (`LAW-32`, `LAW-34`, `LAW-35`), and strict `27`\-Vocation vs. `20`\-Knowledge skill taxonomy (`LAW-43`).  
* **Archive Provenance:** Synthesized `100%` unabridged from Source A ([1.06.Representative.md](https://drive.google.com/file/d/1MRXWr9fm9HsYav5JtaGnp_efQiiAmr5Z/view)) and Source B ([1.06 OCCUPATION \- REPRESENTATIVE](https://docs.google.com/document/d/12WEZ90lnqTVlRx-SGxJlTBklPeuBWmBjjGuNLh2b8D0/edit) & [1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit)), with resolved Stage-2 discrepancies archived in [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) and indexed in [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Focus Statement:** The complete interstellar statecraft, parliamentary governance, sovereign treaty diplomacy, corporate boardroom representation, and civil arbitration career module for **09\. Representative (`Base WS 6` — Highest Career Wealth Tier)** in **Tangent SF RP**, uniting `100%` of dual-archive Governmental and Corporate Representative lore, the `5`\-Hub Senate Rotundas, Treaty Summits & Executive Boardrooms Gazetteer, `20-SR` Social Manipulation, Statecraft Knowledge (`Business, Culture [incl. Law], History, Language, Nobility`) & Diplomatic Vocation (`Ambassador, Administrator, Constable`) Professional Skill rules, Dual-Access Recommended Features (`100%` `Skill Features` \+ `10` Curated Signature `1.08` Features), `6` Playable Career Archetypes \+ `4` Layer-1 Persona Seeds, `14` Unified Occupational Traits (`4` Universal \+ `10` Specialized), a deterministic `6`\-Row `CR 14–35` EUFT Statecraft, Protocol & Diplomatic Security Kit Table, and the `11`\-Polity Composable Layer-1 \+ Layer-2 **Tri-Modal HI-FI** Character Visual Matrix.

## ***PART I — ALIGNMENT AND SUMMARY MATRIX***

* **Personal Hindrance Cap:** Maximum `+10 CP` gained from personal Hindrances during character creation; Species-level disadvantages, cultural Stigmas, and voluntary downward TL/ML refunds (`+10 CP` per `-1` step below 3 per **`LAW-34`**) are 100% exempt.

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Career Lore, Diplomatic Assemblies Gazetteer, Skills, Features & Archetypes** | Source A ([1.06.Representative.md](https://drive.google.com/file/d/1MRXWr9fm9HsYav5JtaGnp_efQiiAmr5Z/view)) \+ Source B ([1.06 OCCUPATION \- REPRESENTATIVE](https://docs.google.com/document/d/12WEZ90lnqTVlRx-SGxJlTBklPeuBWmBjjGuNLh2b8D0/edit)) \+ [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **`Base WS 6`** (`52 Ꞓ` apex career baseline); `20 SR` Professional Skills (`Social Manipulation`, `Knowledge [Business, Culture incl. Law, History, Language, Nobility]`, & `Vocation [Ambassador, Administrator, Constable]` to `Rank 11` per `LAW-15` & `LAW-43`); Dual-Access `-1 CP` Features (`RIP-006`) | Establishes Governmental & Corporate Representative statecraft, `5` canonical Senate Rotundas & Executive Boardrooms, `100%` `Skill Features` \+ `10` Curated `1.08` Features, and `6` Career Tracks \+ `4` Layer-1 Persona Seeds. |
| **Part III — Unified 14-Trait Catalog & EUFT Statecraft / Protocol / Security Kit** | Source A (`4` Universal \+ `10` Specialized) \+ Source B ([1.06 OCCUPATION \- REPRESENTATIVE](https://docs.google.com/document/d/12WEZ90lnqTVlRx-SGxJlTBklPeuBWmBjjGuNLh2b8D0/edit)) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (`LAW-02`, `LAW-03`, `LAW-04`, `LAW-13`, `LAW-44`, `LAW-19`, `LAW-20`, `LAW-43`) | Select `2` Free Occupational Traits (`0 CP`) from `14` Unified Options; `+1 CP / 1 AP` per Extra Trait; `LAW-44 WIS Perception Track` *Analytical / Emotional Intelligence*, `LAW-19` `+1 Max KP` *Creativity / Integrity*, `LAW-04` Max `+2 WS` Cap, & *Time Management* Rush `-2` | Preserves `100%` of Source A and Source B Representative traits sequentially (`1`–`14`) with zero double-printing alongside deterministic `CR 14–35` EUFT diplomatic pouches, polyglot drones, `DR 4` vestments of state, subdermal envoy links, `20 MP` signet brooches, and embassy suites. |
| **Part IV — Composable Layer-1 \+ Layer-2 TRI-MODAL HI-FI Matrix (`11` Polities)** | Source B ([1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit) — `09. REPRESENTATIVE`) \+ Source A (*Manelli* Diplomatic Interface) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`LAW-36`–`LAW-43`) | `11` Major Polities (`10` Core Factions \+ [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) Composable Layer-1 (`[CONTENT PROMPT]`) \+ Layer-2 (`[GUIDANCE PROMPT]`) Profiles | Pure Tangent statecraft silhouettes, secular [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) High Senator & [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) Directorate Chair, [1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) Star-Envoy, [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) *Psycholith* Councillor, zero-organic [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) *Consensus Diplomatic Projection-Interface*, and *Manelli* Chorus Envoys paired with `00.03`. |

# ***PART II — SOCIOLOGICAL CAREER PROFILE, DIPLOMATIC ASSEMBLIES GAZETTEER, PROFESSIONAL SKILLS, RECOMMENDED FEATURES AND PLAYABLE ARCHETYPES***

## ***1\. SOCIOLOGICAL CAREER LORE, APEX WEALTH STANDING AND DIPLOMATIC ASSEMBLIES GAZETTEER***

* **Occupation Designation:** **09\. Representative** (`Q-181` — Diplomacy, Legislative & Executive Governance, Corporate Boardroom Representation, Treaty Negotiation, and Statecraft)  
* **EUFT Base Wealth Score (Apex Career Tier):** **`Base WS 6`** (`52 Ꞓ` \= `Base 5 [40 Ꞓ] x 1.30` unadorned senatorial stipend, noble estate allowance, or executive representation baseline — the highest starting `Base WS` among all `13` playable Occupations in [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit), governed by [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit); combines with Origin WS Mod, Faction WS Mod, **`+1 WS` per `5-Rank` practiced `Vocation` stage** across Stages `1–6` per `LAW-15`, and Background Trait adjustments up to the global **Max `+2 WS` Background Trait Cap** per `LAW-04`)  
* **Sociological Career Overview (`LAW-27` Verbatim Four-Paragraph Restoration):**  
  * A Representative's occupation could involve diplomacy, negotiation, and communication between various factions, planets, or organizations. They might be responsible for maintaining relationships, resolving conflicts, and advocating for their constituents' interests whether they are in a governmental or corporate arena.  
  * A Governmental Representative might be responsible for representing the interests of their constituents in the legislative branch of government. They would do this by drafting and voting on legislation, and by participating in committee hearings and floor debates. They would also be responsible for communicating with their constituents and keeping them updated on the legislative process.  
  * A Corporate Representative might be responsible for representing the interests of their company in dealings with other companies, government agencies, and the public. They would do this by negotiating contracts, resolving disputes, and providing information about the company. They would also be responsible for communicating with the company's employees and keeping them updated on the company's activities.  
  * Representatives play an important role in maintaining order and cooperation between different groups. They use their skills in diplomacy, negotiation, and communication to build relationships, resolve conflicts, and advocate for the interests of their constituents. Across executive ministries, interstellar treaty summits, and boardroom directorates, accredited Representatives draft binding accords, defuse armed flashpoints, and project institutional authority across star systems.  
* **Canonical Exemplar Senate Rotundas, Treaty Summits and Executive Boardrooms (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)**):**  
  * **Aurelia Imperial Senate Dome & Ascendancy Consensus Rotundas (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **&** [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit)**):** Secular alabaster-and-purple patrician senate chambers (`LAW-37`) where High Senators debate sector decrees, contrasted with sunlit circular *Psycholith* assemblies (`LAW-40`) where Ascendancy Councillors deliberate as equals.  
  * **Premius 500-Story Directorate Boardrooms (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) **&** [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)**):** Strictly secular obsidian-glass penthouse council suites (`LAW-37`) where Corporate Administrators and Board Chairs arbitrate inter-conglomerate mergers, labor pacts, and planetary charters.  
  * **Entari Chandelier Diplomatic Salons & Alterian Star-Courts (**[1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) **&** [1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit)**):** Opulent orbital reception halls (`LAW-39`) hosted by Combine Trade-Barons and starlit crystal spire-balconies where [1.03.Aeld.Alterian (Celestine)](https://docs.google.com/document/d/1mb92HVgtL3Ssl_gdeRhdQ7AblfDp20NZDhKM1UFqEsI/edit) Star-Envoys broker centuries-long accords.  
  * **Copia Dockworker Solidarity Halls & Outworld Charter-Town Verandas (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) **&** [1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit)**):** `TL 3` industrial union assemblies (`LAW-35`) rallied by elected Labor Tribunes alongside timber-and-alloy frontier town halls stewarded by Chartered Settlement Mayors.  
  * **Mekan Consensus Projection Daises & Manelli Chorus Treaty Chambers (**[1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) **&** [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)**):** Zero-organic monolithic obsidian-and-alloy vector projection halls (`LAW-39`) and Star-Hive diplomatic sanctums voiced by [1.03.Kitin.Manelli](https://docs.google.com/document/d/1HiCjPprZmtlP1D2eCzyLqG9vO8YfpuiAdgEmest5uu8/edit) Diplomatic Interfaces.

## ***2\. CANONICAL PROFESSIONAL SKILLS (20 SR ALLOCATION AT 0 CP — RANK 11 CREATION CAP, LAW-05, LAW-15, LAW-44 & LAW-43 GOVERNANCE)***

Operators selecting **Representative** receive **`20 Skill Ranks (SR)`** at `0 CP` to distribute across **Social Manipulation Skills**, **Knowledge (Business, Culture \[incl. Law\], History, Language, Nobility)**, and **Vocation (Ambassador, Administrator, Constable)** (`1 SR = 1 Skill Rank`; `Rank 11` Base Skill Creation Cap across combined background and customization points, `Rank 6` Trained recommended operational baseline):

* 

| Eligible Professional Skill | Governing Base & Creation Cap | Statecraft, Governance & Executive Application (`LAW-43`) |
| :---- | :---- | :---- |
| **All Social Manipulation Skills** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)) | **Charisma (`CHA`)** \| **`Rank 11` Cap** | `Diplomacy` (treaty drafting, floor debate, ceasefire mediation, and court protocol), `Leadership` (directing staffs, committees, and constituencies), `Barter`, `Bluff`, `Intimidate`, and `Streetwise`. |
| **Knowledge (Business, Culture \[incl. Law\], History, Language, Nobility)** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit) & [1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | **Intellect (`INT`)** \| **`Rank 11` Cap** | Corporate governance and macro-policy (`Knowledge [Business]`); customs, civic jurisprudence, treaty statutes, and parliamentary law (`Knowledge [Culture]` — *Law* resides under `Knowledge [Culture]` rather than a standalone `Knowledge [Law]` skill per **`LAW-43`**); precedent (`Knowledge [History]`); unmediated polyglot negotiation (`Knowledge [Language]`); and dynastic peerage (`Knowledge [Nobility]`). |
| **Vocation (Ambassador, Administrator, Constable)** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) | **CHA / INT** or **WIS** \| **`Rank 11` Cap** (**`+1 WS` per `5-Rank` practiced stage** across Stages `1–6` per `LAW-15`) | Accredited foreign-service plenipotentiary protocol (`Vocation [Ambassador]`), ministry/corporate executive management (`Vocation [Administrator]`), and civil magistrate or charter-town law enforcement (`Vocation [Constable]`) per `LAW-43`. |

* Specializations & Diplomatic Perception Synergies (LAW-05, LAW-44): Purchasing any 1-SR Skill Specialization (Ranks 1–10, 1.07.Mechanics.Specialization) — such as Interstellar Treaty & Parliamentary Law (under Knowledge \[Culture\]), Armistice Mediation (under Diplomacy), or First-Contact Protocol (under Vocation \[Ambassador\]) — requires Base Skill Rank 6+ in the parent skill. Representatives pairing statecraft with Analytical (Alertness) or Emotional Intelligence (Insight) roll both skills on the LAW-44 WIS Perception Track (WIS \+ Skill Rank \+ INT bonus/penalty for Alertness, Insight, and Technology; 1.01.Perception), while floor speeches and public rallies frequently cross-pair with Oratory (1.07.Social.Expression).

### ***3\. DUAL-ACCESS RECOMMENDED FEATURES (-1 CP DISCOUNT: 2 CP INSTEAD OF 3 CP, MIN 1 CP FLOOR — RIP-006)***

Per **`LAW-04`** and **`RIP-006`** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) Sec. III), selecting **Representative** (as Primary Occupation, or Secondary Occupation via *Background*) grants **`-1 CP` Recommended Feature discount eligibility** (`2 CP` instead of `3 CP`, stacking with Species, Faction, and Origin discounts down to a **`1 CP` minimum floor**) across **100% of** [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) **and** [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit)**PLUS** the **`10` Curated Signature Representative Features** below:

| Recommended Feature | Compendium Module | Discounted Cost | Statecraft, Governance & Diplomatic Synergy |
| :---- | :---- | :---- | :---- |
| **All Skill Features (Full Category)** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) & [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Complete category access across diplomatic persuasion, legal scholarship, multilingual fluency, and executive command. |
| **Educated** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Broadens `Knowledge` mastery across `Culture` (jurisprudence), `History`, `Business`, and `Nobility`. |
| **Golden Smile** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Disarms hostile chambers, press briefings, and summit counterparts through polished diplomatic poise. |
| **Influence** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Converts senatorial, union, or corporate office into concrete political leverage and institutional backing. |
| **Linguist** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Accelerates `Knowledge (Language)` fluency for unmediated summit statecraft and *Cultural Ambassadors*. |
| **Persuasive** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Core bonus to `Diplomacy` and `Barter` during treaty drafting, coalition-whipping, and commercial accords. |
| **Silver Tongue** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Sustains rapid-fire parliamentary rebuttal, crisis spin, and back-channel `Bluff` / `Diplomacy` maneuvers. |
| **Trustworthy** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Establishes neutral arbiter credibility for *Peace Negotiators* and armistice guarantors. |
| **Benefit (Authority)** *(Cross-Category Staple)* | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Confers recognized legislative, magisterial, or corporate directorate jurisdiction within the character's polity. |
| **Benefit (Immunity)** *(Cross-Category Staple)* | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Grants accredited diplomatic immunity for *Interstellar Diplomats* and sovereign plenipotentiaries. |
| **Born Leader / Natural Leader** *(Cross-Category Staple)* | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) & [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Amplifies `Leadership` command over delegations, union rank-and-file, and crisis staffs. |

### ***4\. PLAYABLE REPRESENTATIVE CAREER ARCHETYPES (ALL 6 CANONICAL SPECIALIZATIONS) AND LAYER-1 PERSONA SEEDS***

Uniting `100%` of Source A ([1.06.Representative.md](https://drive.google.com/file/d/1MRXWr9fm9HsYav5JtaGnp_efQiiAmr5Z/view)), Source B ([1.06 OCCUPATION \- REPRESENTATIVE](https://docs.google.com/document/d/12WEZ90lnqTVlRx-SGxJlTBklPeuBWmBjjGuNLh2b8D0/edit)), and live Compendium career descriptions without omission (`LAW-27`), mapped to Optional `80-CP` Suggested Archetype Guidance Packages ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit), **`LAW-58`**):

1. **Interstellar Diplomat:** Accredited plenipotentiaries, imperial senators, and treaty envoys empowered to speak with sovereign immunity at galactic summits — pairs with `#53 The Envoy` and `#58 The Senator` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)), `Vocation (Ambassador)`, and *Benefit (Immunity)*.  
2. **Trade Envoy:** Sovereign commercial legates and combine emissaries who negotiate tariff accords, jump-gate transit rights, and resource concessions — pairs with `#09 The Broker` ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)) and `#57 The Aristocrat` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)), `Knowledge (Business)`, and *Negotiation*.  
3. **Peace Negotiator:** Crisis mediators and armistice arbiters dispatched into active flashpoints, blockades, and labor uprisings to broker ceasefires before fleets open fire — pairs with `#67 The Peacekeeper` and `#74 The Arbitrator` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)), *Conflict Resolution*, and *Trustworthy*.  
4. **Intelligence Liaison:** Diplomatic attachés and consular officers who bridge state ministries and intelligence directorates, managing back-channel exchanges and asset protections — pairs with `#38 The Operative` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)) and `#53 The Envoy` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)), *Analytical* (`Alertness`), and *Emotional Intelligence* (`Insight`).  
5. **Cultural Ambassador:** First-contact specialists, Enclave emissaries, and inter-species protocol experts entrusted with bridging alien customs, creeds, and communication modes — pairs with `#95 The Xenologist` and `#99 The Linguist` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Knowledge (Culture)`, and *Languages*.  
6. **Corporate Administrator:** Board directors, colonial governors-general, and senior syndicate executives wielding institutional authority over planetary divisions and mega-projects — pairs with `#01 The Bureaucrat` and `#06 The Company Man` ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), `Vocation (Administrator)`, and *Benefit (Authority)*.  
* **Composable Layer-1 (`[CONTENT PROMPT]`) Representative Persona Seeds (`LAW-42`):**  
  * **Aurelia Patrician High Senator (**`LAW-37`**):** Commanding [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) Representative (`#58 The Senator`) standing in a towering shaft of senate-dome sunlight, wearing a tiered burnished-gold state headdress and heavy alabaster-and-Tyrian-purple robes with a sovereign signet ring gleaming on one hand.  
  * **Premius 500th-Floor Directorate Chair (**`LAW-37`**):** Razor-composed [1.03.Humans.Premian](https://docs.google.com/document/d/16Cnj_eZxoodQMveNCzKDh2C-hy__GxGcSdeKbZt84H0/edit) Corporate Administrator (`#06 The Company Man`, [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit)) seated at the apex of a cantilevered obsidian-glass boardroom table high above an arcology skyline, hands steepled before floating sector-wide treaty and profit projections.  
  * **Copia Dockworkers' Union Tribune (**`LAW-35`**):** Gravel-voiced [1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) Peace Negotiator (`#51 The Activist`, raised in [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)) standing atop a `TL 3` cargo container in a rolled-sleeve work-denim shirt and yellow safety helmet, rallying dock crews through an acoustic hailer-megaphone.  
  * **Manelli Star-Hive Chorus Plenipotentiary:** Serene [1.03.Kitin.Manelli](https://docs.google.com/document/d/1HiCjPprZmtlP1D2eCzyLqG9vO8YfpuiAdgEmest5uu8/edit) Interstellar Diplomat (`#53 The Envoy`, [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) attired in immaculate mimetic formal vestments framed by glossy obsidian collar-plates and a subtle cyan Chorus resonance halo, holding a sealed Star-Hive treaty cylinder.

## ***PART III — UNIFIED 14-TRAIT CATALOG (4 UNIVERSAL \+ 10 SPECIALIZED) AND EUFT STATECRAFT, PROTOCOL & DIPLOMATIC SECURITY KIT***

### ***1\. UNIFIED REPRESENTATIVE OCCUPATIONAL TRAITS (SELECT 2 FREE AT 0 CP \| \+1 CP / 1 AP PER EXTRA TRAIT)***

Every **Representative** selects **2 Free Occupational Traits at `0 CP`** from the `14` unified options below (`1–4` Universal Common Traits and `5–14` Specialized Representative Traits, preserving `100%` of Source A and Source B prose without duplicate tables per `LAW-27`), and may purchase additional traits at **`1 CP` each** during creation or **`1 AP` each** in play. All selections obey the **Cross-Pillar Non-Stacking Same-Bonus Guardrail** and the **Maximum `+2 WS` Background Trait Cap** (`LAW-04`):

#### ***UNIVERSAL COMMON OCCUPATIONAL TRAITS (1–4)***

1. **Background (Secondary Occupation Access):**  
   1. **Unabridged Career Description:** Prior career as a military officer, legal advocate, intelligence agent, or merchant factor prior to assuming diplomatic or executive office.  
   2. **Canonical Mechanical Benefit:Gain `1` Occupational Trait from a chosen Secondary Occupation** (and unlock that Secondary Occupation's trait roster and Curated Recommended Features at `-1 CP` for subsequent `1-CP / 1-AP` customization; does not grant a second `20-SR` pool or second `Base WS`). May be taken multiple times, selecting a different trait each time.  
2. **Trade Tools (Universal):**  
   1. **Unabridged Career Description:** Encrypted diplomatic pouches, signet seals of office, protocol translation arrays, holo-briefing suites, or personal security fields.  
   2. **Canonical Mechanical Benefit:`+2` Equipment bonus** for occupational gear requisition and job-specific diplomatic, administrative, or protective tool checks ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit)).  
3. **High Pay (Universal — `LAW-04` Bound):**  
   1. **Unabridged Career Description:** Dynastic treasury access, megacorporate board compensation, or plenipotentiary discretionary funds.  
   2. **Canonical Mechanical Benefit (`LAW-04`):`+2` Starting Wealth Score (`WS`) bonus***(raising unadorned Representative `Base WS 6` to `WS 8`, subject to the global **Max `+2 WS` Background Trait Cap** across all Faction, Origin, and Occupation Traits combined; further starting Wealth increases use Benefit \[Wealth\] in* [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) *or EUFT CP-to-WS tiers in* [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)*)*.  
4. **Professionalism (Universal):**  
   1. **Unabridged Career Description:** Recognized diplomatic credentials, parliamentary prestige, and formal standing across foreign courts and ministries.  
   2. **Canonical Mechanical Benefit:`+2` Reputation bonus** within relevant governmental, noble, union, or corporate hierarchies.

#### ***SPECIALIZED REPRESENTATIVE CAREER TRAITS (5–14)***

5. **Analytical (Source A, Source B & `Q-172` Hub — `LAW-44` Bound):**  
   1. **Unabridged Career Description:** Ability to analyze data and information to make informed decisions.  
   2. **Canonical Mechanical Benefit (`LAW-44`):`+2` bonus to `Alertness` (`LAW-44 WIS Perception Track`) checks** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) & [1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)).  
6. **Conflict Resolution (Source A, Source B & `Q-172` Hub):**  
   1. **Unabridged Career Description:** Ability to resolve conflicts effectively and find solutions that satisfy all parties involved.  
   2. **Canonical Mechanical Benefit:`+2` bonus to `Diplomacy` checks** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)).  
7. **Creativity (Source A, Source B & `Q-172` Hub — `LAW-19` & `LAW-20` Bound):**  
   1. **Unabridged Career Description:** Ability to think creatively and develop innovative solutions to complex problems.  
   2. **Canonical Mechanical Benefit (`LAW-19` & `LAW-20`):Permanently increases Maximum Karma Pool (`Max KP`) by `+1`** above `Base 3 + max(0, Sum of 6 Attributes)` ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *stacks with Integrity if both distinct statecraft traits are purchased; `0 KP` may ever be spent on Metaphysics per `LAW-20`*).  
8. **Emotional Intelligence (Source A, Source B & `Q-172` Hub — `LAW-44` Bound):**  
   1. **Unabridged Career Description:** Ability to understand and manage their own emotions effectively, and read the emotions of others and respond appropriately to different emotional states.  
   2. **Canonical Mechanical Benefit (`LAW-44`):`+2` bonus to `Insight` (`LAW-44 WIS Perception Track`) checks** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) & [1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)).  
9. **Flexibility (Source A & Source B):**  
   1. **Unabridged Career Description:** Ability to adapt to changing circumstances and adjust plans and strategies as needed.  
   2. **Canonical Mechanical Benefit:`+2` bonus to one specific Skill Check; may reassign the chosen Skill daily after a Full Rest.**  
10. **Integrity (Source A, Source B & `Q-172` Hub — `LAW-19` & `LAW-20` Bound):**  
    1. **Unabridged Career Description:** Honest and trustworthy, able to maintain a high level of integrity in their work.  
    2. **Canonical Mechanical Benefit (`LAW-19` & `LAW-20`):Permanently increases Maximum Karma Pool (`Max KP`) by `+1`** above `Base 3 + max(0, Sum of 6 Attributes)` ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *`0 KP` on Metaphysics per `LAW-20`*).  
11. **Languages (Source A, Source B & `Q-172` Hub — `LAW-43` Bound):**  
    1. **Unabridged Career Description:** Ability to speak multiple languages and communicate effectively with people from different cultures and backgrounds.  
    2. **Canonical Mechanical Benefit (`LAW-43`):`+2` bonus to `Knowledge (Language)` checks** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit)).  
12. **Negotiation (Source A & Source B — `LAW-04` Non-Stacking Bound):**  
    1. **Unabridged Career Description:** Skilled negotiator, able to find common ground with others and reach mutually beneficial agreements.  
    2. **Canonical Mechanical Benefit (`LAW-04`):`+1` bonus to all `Social Manipulation` Skills** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit); *obeys Cross-Pillar Non-Stacking with identical `+1 Social Manipulation` background traits, while stacking normally with Conflict Resolution's targeted `+2 Diplomacy`*).  
13. **Networking (Source A & Source B):**  
    1. **Unabridged Career Description:** Ability to build strong relationships with others, including politicians, businesspeople, and other diplomats.  
    2. **Canonical Mechanical Benefit:Roll Gather Information (`Diplomacy` / `Streetwise`) checks at Advantage** (`+1d10`, keep highest `2` dice; [1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)).  
14. **Time Management (Source A & Source B):**  
    1. **Unabridged Career Description:** Ability to manage time effectively and prioritize tasks to ensure that they are completed on time.  
    2. **Canonical Mechanical Benefit:Reduces Rushed time-stage penalties on Skill Checks by `2`** (mitigating a standard `-5` single-stage Rush penalty to `-3`, or `-10` two-stage Rush penalty to `-8`, under [1.07.Mechanics.TimeAndFocus](https://docs.google.com/document/d/1roCsGGlpQGo-Czpxv8SzjRZ_WXnmuQdF8Kut58QU3nM/edit)).

### ***2\. DETERMINISTIC EUFT STATECRAFT, PROTOCOL AND DIPLOMATIC SECURITY KIT (CR 14–CR 35 — LAW-02, LAW-03, LAW-08, LAW-13, LAW-35)***

Grounded in [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), [2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit), [2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit), [2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit), and [2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit) (`Item CR <= WS` auto-buys for `0` liquid `Ꞓ`; Clean Down-Tier `-1 TL` drops `-5 CR` & `75%` `Ꞓ` with `0` Flaw vs. Jury-Rigged `-5 CR` rolling `2d10` Unreliable on Nat `2–3` per `LAW-35`):

| Diplomatic / Executive Item & Category | Tech / Meta | Crafting `CR` | Exact EUFT Value | UDU, Matrix / Armor Domain & Mechanical Utility (`LAW-02`, `LAW-03`, `LAW-13`, `LAW-35`) |
| :---- | :---- | :---- | :---- | :---- |
| **Sovereign Biometric Signet & Diplomatic Pouch** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 14`** | **`480 Ꞓ`** | `1 Socket`; `Base 10 (160 Ꞓ) x 3.00 (+4 CR)`; tamper-evident courier folio and cryptographic seal of office verifying diplomatic immunity and granting `+2` Masterwork Equipment support to official credentialing and `Vocation (Ambassador / Administrator)` filings. |
| **Hovering Polyglot Protocol & Etiquette Drone** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 18`** | **`1,472 Ꞓ`** | `2 Nodes`; `Base 15 (640 Ꞓ) x 2.30 (+3 CR)`; whisper-quiet spherical attaché drone projecting live simultaneous translation subtitles and peerage/taboo prompts, granting `+2` Equipment bonus to `Knowledge (Culture / Language / Nobility)` summit checks. |
| **Ceremonial Ballistic-Silk Vestments of State** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | `TL 4` | **`CR 25`** | **`10,240 Ꞓ`** | `1 Socket`; `Base 25 (10,240 Ꞓ) x 1.00`; **Wearable Domain `DR 4`** concealed aramid-silk senatorial robes or executive coat (`+1` Diminishing Returns bonus DR when layered across distinct domains per `LAW-03`) granting `+2` Equipment poise to formal `Diplomacy` and `Leadership` (`TL 3` Clean Down-Tier `CR 20 = 2,560 Ꞓ` per `LAW-35`). |
| **Subdermal Envoy Comms & Rhetoric Telemetry Link** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | `TL 4` | **`CR 28`** | **`23,552 Ꞓ`** | `2 Nodes` (`2 CP` Cybernetic Augmentation \+ mandatory `23,552 Ꞓ / WS 28` hardware cost per **`LAW-13`**); `Base 25 (10,240 Ꞓ) x 2.30 (+3 CR)`; encrypted bone-conduction MESH link and micro-expression cadence HUD granting `+2` Equipment bonus to `Insight` (`LAW-44`) and treaty `Diplomacy`. |
| **Concealed Personal Matrix-Field Signet Brooch** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 4` | **`CR 32`** | **`71,680 Ꞓ`** | `2 Nodes`; `Base 30 (40,960 Ꞓ) x 1.75 (+2 CR)`; discreet lapel-pin force-field emitter generating **`20 Matrix Points (MP)`** (recharges `5 MP/round`, collapses at `0 MP` per **`LAW-02`**) to intercept assassination fire during public addresses without visible armor. |
| **Accredited Plenipotentiary Embassy & Summit Suite** ([2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit)) | `TL 4` | **`CR 35`** | **`163,840 Ꞓ`** | `1 Module` (`20x20 ft` shipboard diplomatic stateroom or orbital consulate suite, `2% = 3,276.8 Ꞓ` annual upkeep); `Base 35 (163,840 Ꞓ) x 1.00`; tempest-shielded SCIF conference chamber, holographic treaty table, and sovereign vault granting `+3` Equipment support to summit `Diplomacy` and `Vocation (Ambassador)`. |

## ***PART IV — COMPOSABLE LAYER-1 \+ LAYER-2 TRI-MODAL HI-FI CHARACTER VISUAL MATRIX (11 POLITIES)***

### ***1\. MODULAR 3-LAYER TRI-MODAL HI-FI ASSEMBLY LINK (LAW-36–LAW-42 / 00.03)***

Per **`LAW-42` (`RIP-079`)**, all static rendering tokens, technical shot framing templates (**`FORM 1` through `FORM 6`**), and `NEGATIVE PROMPT` guardrails reside **exclusively** in standalone root authority [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) and are never duplicated here. Combine **(Layer 1\) `[CONTENT PROMPT]`** (`CONTEXT` persona, species anatomy from [1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit), vestments, and statecraft/protocol kit below) \+ **(Layer 2\) `[GUIDANCE PROMPT]`** (`STYLE`, `PALETTE`, and `ATMOSPHERE / TOKENS` below, plus optional habitat scenery from [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)) \+ **(Layer 3\) `[RENDERING PROMPT]`** (`1. MASTER`, `2. CLOSE-UP`, or `3. CHARACTER CONCEPT SHEET` in [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)).

* **Career Persona Spectrum:** Interstellar Ambassador, Imperial Senator, Board Chair, Union Tribune. **Core Visual Focus:** Institutional Authority, Statecraft, Commanding Presence.

### ***2\. UNABRIDGED 11-POLITY REPRESENTATIVE CHARACTER PROFILES (01–11)***

**IMPYRIUM DOMINION (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **— Imperial High Senator, `LAW-37` & `LAW-40`):**  
**CONTEXT (`[CONTENT PROMPT]`):** An Imperial High Senator framed in a towering shaft of senate-dome sunlight, wearing an intricate tiered golden headdress and heavy white-and-purple ceremonial robes of state while gazing downward with quiet, unyielding patrician authority.  
**STYLE (`[GUIDANCE PROMPT]`):** Monumental Imperial Statecraft, Patrician Senate Grandeur.  
**PALETTE:** Imperial Alabaster White, Burnished Gold, Brushed Platinum, Royal Purple Sash.  
**ATMOSPHERE / TOKENS:** Tiered state headdress, heavy signet ring, architectural sunbeam, elevated podium, patrician poise.  
**SYNDICATE (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) **— Directorate Board Chair, `LAW-37`):**  
**CONTEXT (`[CONTENT PROMPT]`):** A Directorate Board Chair seated at the apex of a sweeping obsidian-glass executive table five hundred stories above an arcology skyline, hands steepled calmly before floating sector-wide profit projections.  
**STYLE (`[GUIDANCE PROMPT]`):** Apex Corporate Directorate, Penthouse Boardroom Sovereignty.  
**PALETTE:** Smoked Obsidian Glass, Brushed Steel, Tailored Charcoal Black, High-Altitude Sky Blue.  
**ATMOSPHERE / TOKENS:** Cantilevered glass boardroom table, orbital skyline panorama, bespoke executive suit, silent leverage.  
**DRACON DYNASTY (**[1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) **— Sovereign Dragon-Lord):**  
**CONTEXT (`[CONTENT PROMPT]`):** A Sovereign Dragon-Lord seated upon a carved basalt high-seat in burnished ceremonial plate, crimson fur-trimmed mantle, and horned coronet, one gauntleted hand resting atop the pommel of an ancestral clan broadsword.  
**STYLE (`[GUIDANCE PROMPT]`):** Sovereign Draconic High-Seat, Chivalric Clan Monarchy.  
**PALETTE:** Burnished Gold, Heraldic Crimson, Carved Basalt Grey, Mirror-Polished Steel.  
**ATMOSPHERE / TOKENS:** Basalt throne, horned coronet, ancestral broadsword, hanging house banners.  
**OUTWORLDS (**[1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) **— Chartered Settlement Mayor, `LAW-36`):**  
**CONTEXT (`[CONTENT PROMPT]`):** A Chartered Settlement Mayor standing on the timber-and-alloy veranda of a frontier town hall in a wide-brimmed dust-hat and pinned silver marshal-star, double-barreled scattergun resting calmly beside a rough-hewn chair.  
**STYLE (`[GUIDANCE PROMPT]`):** Frontier Charter-Town Magistrate, Rim Civic Stewardship.  
**PALETTE:** Sun-Weathered Timber, Alkali Dust Tan, Tarnished Badge Silver, Iron.  
**ATMOSPHERE / TOKENS:** Wide-brimmed frontier hat, charter star-badge, shaded veranda, pragmatic authority.  
**COALITION (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) **— Dockworkers' Union Tribune, `LAW-35`):**  
**CONTEXT (`[CONTENT PROMPT]`):** A Dockworkers' Union Tribune standing atop a cargo container in a rolled-sleeve heavy work-shirt and yellow safety helmet, rallying hundreds of `TL 3` foundry and dock crews through an amplified hailer-horn.  
**STYLE (`[GUIDANCE PROMPT]`):** Independent Labor Tribune, Industrial Solidarity Rally.  
**PALETTE:** Safety-Helmet Yellow, Work-Denim Slate Blue, Foundry Soot Grey, Banner Red.  
**ATMOSPHERE / TOKENS:** Acoustic hailer-megaphone, raised calloused fist, assembled dockworkers, industrial grit.  
**AULURAN CLANS (**[1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit) **— Revered Clan Root-Speaker):**  
**CONTEXT (`[CONTENT PROMPT]`):** A Revered Clan Root-Speaker seated calmly within a naturally grown throne of intertwined ancient canopy-roots, silver-streaked mane framed by resting forest fauna and a living blossom-staff held across their lap.  
**STYLE (`[GUIDANCE PROMPT]`):** Venerable Canopy Council-Elder, Symbiotic Clan Stewardship.  
**PALETTE:** Ancient Root Umber, Canopy Leaf Green, Silver-Grey Mane, Soft Spore Gold.  
**ATMOSPHERE / TOKENS:** Living root-seat, tame forest fauna, gnarled blossom-staff, patient wisdom.  
**ALTERIAN ENCLAVE (**[1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) **— Alterian Star-Envoy, `LAW-36`):**  
**CONTEXT (`[CONTENT PROMPT]`):** An Alterian Star-Envoy standing upon a high arched crystal spire-balcony beneath a river of stars, wearing a slender silver starlight-circlet and cascading white-and-silver vestments of timeless diplomatic poise.  
**STYLE (`[GUIDANCE PROMPT]`):** High Alterian Star-Court, Luminous Aeld Statecraft.  
**PALETTE:** Star-Silver, Iridescent Pearl White, Deep Celestial Indigo.  
**ATMOSPHERE / TOKENS:** Crystal spire-balcony, starfield horizon, filigree circlet, long-memoried composure.  
**IMPYRIUM ASCENDANCY (**[1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) **— Assembly Councillor, `LAW-40`):**  
**CONTEXT (`[CONTENT PROMPT]`):** An Ascendancy Assembly Councillor standing within a sunlit circular *Psycholith* rotunda of equal seats, palms open in measured deliberative cadence beside shared holographic consensus metrics.  
**STYLE (`[GUIDANCE PROMPT]`):** Deliberative Civic Rotunda, Enlightened Assembly Governance.  
**PALETTE:** Pristine Psycholith White, Consensus Cyan-Blue, Warm Natural Daylight.  
**ATMOSPHERE / TOKENS:** Resonance voting-token, transparent briefing slate, circular amphitheater, attentive dialogue.  
**ENTARI COMBINE (**[1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) **— Merchant-House Trade-Baron, `LAW-36` & `LAW-39`):**  
**CONTEXT (`[CONTENT PROMPT]`):** A Merchant-House Trade-Baron hosting an opulent orbital chandelier reception in a bespoke gold-piped evening coat, raising a fluted crystal glass in a warm, charismatic toast amid diplomatic dignitaries.  
**STYLE (`[GUIDANCE PROMPT]`):** Opulent Diplomatic Salon, Grand Mercantile Patronage.  
**PALETTE:** Sparkling Amber-Gold, Formal Midnight Black, Combine Teal Accents, Crystal Light.  
**ATMOSPHERE / TOKENS:** Fluted crystal stemware, suspended prism-chandeliers, diplomatic reception, infectious charm.  
**MEKAN COLLECTIVE (**[1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) **— Consensus Diplomatic Projection-Interface, `LAW-36` & `LAW-39`):**  
**CONTEXT (`[CONTENT PROMPT]`):** A Consensus Diplomatic Projection-Interface — a towering, zero-organic monolithic obsidian-and-alloy dais projecting a serene, geometrically faceted golden light-visage synchronized to voice the unified mathematical will of the Collective.  
**STYLE (`[GUIDANCE PROMPT]`):** Zero-Organic Consensus Diplomatic Interface, Faceted Light-Avatar.  
**PALETTE:** Luminous Vector Gold, Matte void black Monolith, Subtle Data-Grid Cyan.  
**ATMOSPHERE / TOKENS:** Faceted volumetric visage, harmonic acoustic emitters, monolithic dais, millions-in-one precision.  
**KITIN COLLECTIVE — THE STAR HIVE (**[1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit) **— Manelli Diplomatic Interface):**  
**CONTEXT (`[CONTENT PROMPT]`):** A *Manelli* Diplomatic Interface attired in immaculate mimetic formal vestments framed by glossy obsidian collar-plates, speaking with the calm, unshakeable unison of a billion synchronized minds in the Star-Hive Chorus.  
**STYLE (`[GUIDANCE PROMPT]`):** Voice of the Star Hive, Psionic Chorus Envoy.  
**PALETTE:** Glossy Obsidian Black, Proto-Flux Emerald Trim, Pulsating Cyan Halo, Pale Mimetic Dermis.  
**ATMOSPHERE / TOKENS:** Poised cranial antennae, serene unblinking composure, Chorus resonance halo, Star-Hive treaty seal.
