---
id: occupation-agent
v6_id: occupation_agent
queue_id: Q-174
name: Agent
category: occupations
field: Covert & Espionage
base_ws: 2
starting_wealth: 2
wealth_modifier: Base WS 2
economic_context: >-
  17 Cr unadorned compartmentalized expense-account and badge-salary baseline
  under 1.01.StartingWealthAndMeta and 2.00.WealthAndLiquidity; combines with
  Origin WS Mod, Faction WS Mod, +1 WS per 5-Rank practiced Vocation stage per
  LAW-15, and Background Trait adjustments up to the global Max +2 WS trait cap
overview: >-
  An agent is a skilled operative who specializes in espionage, intelligence
  gathering, and covert missions. They often work for governments, corporations,
  or other powerful organizations. Agents are typically highly trained in a
  variety of skills, including infiltration, surveillance, and interrogation.
  They may also be experts in foreign languages, cultures, and technologies.
  Agents often work in dangerous and high-pressure environments, and they must
  be able to think quickly and make sound decisions under pressure. They must
  also be able to maintain their cover identities and blend in with their
  surroundings. Agents play a vital role in gathering intelligence and carrying
  out covert operations. They can help to prevent terrorist attacks, protect
  national security, and advance the interests of their employers. Overall,
  agents are versatile and adaptable, making them valuable assets in any
  organization or team.
recommended_feature_category: General Features
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
professional_skills: &ref_0
  - Insight
  - Alertness
  - Bluff
  - Stealth
  - Social (Any)
  - Vocation (Any)
  - Knowledge (Investigation)
recommended_skills: *ref_0
archetypes:
  - The Operative
  - The Ghost
  - The Peacekeeper
  - The Manhunter
traits:
  - Background
  - Trade Tools
  - High Pay
  - Professionalism
  - Adaptability
  - Combat Skills
  - Deception
  - Guile
  - Investigation
  - Languages
  - Mental Resilience
  - Networking
  - Persuasion
  - Physical Fitness
  - Quick Thinking
  - Stealth
  - Survival Skills
  - Technology
  - Travel
traits_detail:
  - id: trait-background
    name: Background
    tier: Common
    classification: Occupational Trait
    description: >-
      Prior service in military recon, underworld circles, diplomatic attachés,
      or technical trades before recruitment into intelligence or enforcement
      work.
    desc: >-
      Prior service in military recon, underworld circles, diplomatic attachés,
      or technical trades before recruitment into intelligence or enforcement
      work.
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
      Agency-issued surveillance kits, chameleon suits, tracking fobs,
      suppressed sidearms, badge credentials, or disguise prosthetics.
    desc: >-
      Agency-issued surveillance kits, chameleon suits, tracking fobs,
      suppressed sidearms, badge credentials, or disguise prosthetics.
    mechanic: >-
      +2 Equipment bonus toward career-appropriate covert, investigative, or
      enforcement gear requisition and tool-assisted checks (non-stacking with
      other +2 Equipment Background Traits on the same check).
    mechanics: >-
      +2 Equipment bonus toward career-appropriate covert, investigative, or
      enforcement gear requisition and tool-assisted checks (non-stacking with
      other +2 Equipment Background Traits on the same check).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-high-pay
    name: High Pay
    tier: Common
    classification: Occupational Trait
    description: >-
      Retained on lucrative corporate liquidator contracts, imperial compliance
      magistrate stipends, or high-tier bounty retainers.
    desc: >-
      Retained on lucrative corporate liquidator contracts, imperial compliance
      magistrate stipends, or high-tier bounty retainers.
    mechanic: >-
      +2 Starting Wealth Score (WS) bonus (raising unadorned Agent Base WS 2 to
      WS 4; subject to the global Max +2 WS cap across all Background Traits
      combined).
    mechanics: >-
      +2 Starting Wealth Score (WS) bonus (raising unadorned Agent Base WS 2 to
      WS 4; subject to the global Max +2 WS cap across all Background Traits
      combined).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-professionalism
    name: Professionalism
    tier: Common
    classification: Occupational Trait
    description: >-
      Verified clearance, agency commendations, or respected standing among
      intelligence directorates, marshals' guilds, and bounty boards.
    desc: >-
      Verified clearance, agency commendations, or respected standing among
      intelligence directorates, marshals' guilds, and bounty boards.
    mechanic: >-
      +2 Reputation bonus within relevant law-enforcement, intelligence,
      judicial, or professional institutions.
    mechanics: >-
      +2 Reputation bonus within relevant law-enforcement, intelligence,
      judicial, or professional institutions.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-adaptability
    name: Adaptability
    tier: Basic
    classification: Occupational Trait
    description: 'Improvisation, problem-solving, and quick thinking.'
    desc: 'Improvisation, problem-solving, and quick thinking.'
    mechanic: >-
      +2 bonus to one specific chosen Skill Check; the Agent may reassign the
      chosen Skill once per day after a Full Rest (non-stacking if another
      Background Trait already grants a bonus to that currently assigned skill).
    mechanics: >-
      +2 bonus to one specific chosen Skill Check; the Agent may reassign the
      chosen Skill once per day after a Full Rest (non-stacking if another
      Background Trait already grants a bonus to that currently assigned skill).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-combat-skills
    name: Combat Skills
    tier: Basic
    classification: Occupational Trait
    description: Combat and proficiency with firearms and weapons.
    desc: Combat and proficiency with firearms and weapons.
    mechanic: +2 bonus to one Combat Skill of choice (1.07.Combat).
    mechanics: +2 bonus to one Combat Skill of choice (1.07.Combat).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-deception
    name: Deception
    tier: Basic
    classification: Occupational Trait
    description: 'Disguise, impersonation, and deception.'
    desc: 'Disguise, impersonation, and deception.'
    mechanic: >-
      +2 bonus to Disguise checks (1.07.Social.Manipulation) and +2 bonus to
      Cover Identity maintenance checks.
    mechanics: >-
      +2 bonus to Disguise checks (1.07.Social.Manipulation) and +2 bonus to
      Cover Identity maintenance checks.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-guile
    name: Guile
    tier: Basic
    classification: Occupational Trait
    description: Good at devising clever solutions.
    desc: Good at devising clever solutions.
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
  - id: trait-investigation
    name: Investigation
    tier: Basic
    classification: Occupational Trait
    description: 'Gathering information, analyzing data, and conducting surveillance.'
    desc: 'Gathering information, analyzing data, and conducting surveillance.'
    mechanic: >-
      +2 bonus to Knowledge (Investigation) checks (1.07.Mental.Knowledge) and
      +2 bonus to Gather Information checks (1.07.Social.Manipulation).
    mechanics: >-
      +2 bonus to Knowledge (Investigation) checks (1.07.Mental.Knowledge) and
      +2 bonus to Gather Information checks (1.07.Social.Manipulation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-languages
    name: Languages
    tier: Basic
    classification: Occupational Trait
    description: Fluency in multiple languages.
    desc: Fluency in multiple languages.
    mechanic: +2 bonus to Knowledge (Language) checks (1.07.Mental.Knowledge).
    mechanics: +2 bonus to Knowledge (Language) checks (1.07.Mental.Knowledge).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-mental-resilience
    name: Mental Resilience
    tier: Basic
    classification: Occupational Trait
    description: Withstand psychological challenges.
    desc: Withstand psychological challenges.
    mechanic: +2 bonus to Willpower Saving Throws (1.01 CHARACTER CREATION).
    mechanics: +2 bonus to Willpower Saving Throws (1.01 CHARACTER CREATION).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-networking
    name: Networking
    tier: Basic
    classification: Occupational Trait
    description: 'Gathering information, acquiring resources, and gaining assistance.'
    desc: 'Gathering information, acquiring resources, and gaining assistance.'
    mechanic: >-
      Gather Information checks (1.07.Social.Manipulation) are rolled at
      Advantage (+1d10, keep highest 2 dice).
    mechanics: >-
      Gather Information checks (1.07.Social.Manipulation) are rolled at
      Advantage (+1d10, keep highest 2 dice).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-persuasion
    name: Persuasion
    tier: Basic
    classification: Occupational Trait
    description: 'Convincing others to cooperate, negotiation, deception, and diplomacy.'
    desc: 'Convincing others to cooperate, negotiation, deception, and diplomacy.'
    mechanic: >-
      +1 bonus to all Social Manipulation Skills (Bluff, Diplomacy, Intimidate,
      Streetwise in 1.07.Social.Manipulation) and +1 bonus to Etiquette checks
      (1.07.Social.Expression).
    mechanics: >-
      +1 bonus to all Social Manipulation Skills (Bluff, Diplomacy, Intimidate,
      Streetwise in 1.07.Social.Manipulation) and +1 bonus to Etiquette checks
      (1.07.Social.Expression).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-physical-fitness
    name: Physical Fitness
    tier: Basic
    classification: Occupational Trait
    description: Endurance and strength.
    desc: Endurance and strength.
    mechanic: >-
      +1 bonus to Might checks and saves (1.07.Physical) and +1 bonus to
      Fortitude Saving Throws.
    mechanics: >-
      +1 bonus to Might checks and saves (1.07.Physical) and +1 bonus to
      Fortitude Saving Throws.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-quick-thinking
    name: Quick Thinking
    tier: Basic
    classification: Occupational Trait
    description: >-
      Think on their feet, make split-second decisions, and adapt to rapidly
      changing situations.
    desc: >-
      Think on their feet, make split-second decisions, and adapt to rapidly
      changing situations.
    mechanic: >-
      +2 bonus to Initiative checks (non-stacking with other Background Traits
      granting an Initiative bonus).
    mechanics: >-
      +2 bonus to Initiative checks (non-stacking with other Background Traits
      granting an Initiative bonus).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-stealth
    name: Stealth
    tier: Basic
    classification: Occupational Trait
    description: 'Operating covertly, sneaking, hiding, and remaining undetected.'
    desc: 'Operating covertly, sneaking, hiding, and remaining undetected.'
    mechanic: +2 bonus to Stealth checks (1.07.Physical).
    mechanics: +2 bonus to Stealth checks (1.07.Physical).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-survival-skills
    name: Survival Skills
    tier: Basic
    classification: Occupational Trait
    description: >-
      Scavenging for resources, navigating dangerous environments, and adapting
      to harsh conditions.
    desc: >-
      Scavenging for resources, navigating dangerous environments, and adapting
      to harsh conditions.
    mechanic: +2 bonus to Knowledge (Survival) checks (1.07.Mental.Knowledge.N_T).
    mechanics: +2 bonus to Knowledge (Survival) checks (1.07.Mental.Knowledge.N_T).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-technology
    name: Technology
    tier: Basic
    classification: Occupational Trait
    description: >-
      Familiarity with advanced technologies, including hacking, surveillance
      equipment, and advanced weapons.
    desc: >-
      Familiarity with advanced technologies, including hacking, surveillance
      equipment, and advanced weapons.
    mechanic: >-
      +2 bonus to Knowledge (Technology) checks (governed by Perception Base INT
      + WIS per 1.01.Perception and 1.07.Mental.Knowledge.N_T).
    mechanics: >-
      +2 bonus to Knowledge (Technology) checks (governed by Perception Base INT
      + WIS per 1.01.Perception and 1.07.Mental.Knowledge.N_T).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-travel
    name: Travel
    tier: Basic
    classification: Occupational Trait
    description: >-
      Piloting spacecraft, driving ground vehicles, and navigating through
      unfamiliar terrain.
    desc: >-
      Piloting spacecraft, driving ground vehicles, and navigating through
      unfamiliar terrain.
    mechanic: >-
      +2 bonus to Piloting checks (1.07.Physical) and +2 bonus to Knowledge
      (Navigation) checks (1.07.Mental.Knowledge.N_T).
    mechanics: >-
      +2 bonus to Piloting checks (1.07.Physical) and +2 bonus to Knowledge
      (Navigation) checks (1.07.Mental.Knowledge.N_T).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
recommended_features: &ref_1
  - General Features
  - Assessment
  - Benefit (Security Clearance)
  - Benefit (Alternate Identity)
  - Connected
  - Contacts
  - Well Informed
  - Deceitful
  - Investigator
  - Stealthy
  - Danger Sense
features: *ref_1
recommended_species:
  - Doppelganger (Shifter)
  - Changeling (Doppelganger Hybrid)
  - Skin (Infiltrator Synthetic)
  - Kovian
  - Android
  - Cyberform Human
  - Danai (Davae Hybrid)
  - Kannid
  - Human (Base)
  - Whisper
  - Aquatican (Gen-E)
  - Impyrium Psion (Gen-E)
  - Janissary (Gen-E)
  - B’Dren Human
  - Rautha Human
  - Maantene (Recon Expression)
  - Rakne (Infiltration Expression)
  - Riezen (Divergent Swarm)
  - Syndess (Pilot Expression)
  - Kizin
  - Plasm
  - Sha'nor
  - Intellect Construct (Pure AI)
  - Shell (Transferred Organic)
  - Swarm (Micro-Drone Synthetic)
  - Truldan
recommended_factions:
  - Incorporated Planetary Syndication (The Syndicate)
  - Kovian Tribunal
  - Corporate Faction Template
  - Criminal Faction Template
  - Interstellar Diplomats Faction Template
  - Political Faction Template
  - The Alterian Enclave
  - Impyrium Dominion
  - The Silvermoon Vanguard
  - Cosmic Justice Faction Template
  - Mercenary Faction Template
  - Military Faction Template
  - Rebel Faction Template
recommended_origins:
  - Urban
  - Spacer
  - Hostile
  - Research
keywords: >-
  covert-operative, espionage, infiltration, intelligence-handler,
  surveillance-rig, classified-dossier, suppressed-sidearm, wiretap, disguise,
  shadow-stealth, false-identity, tactical-hud, asset-extraction, counter-intel,
  dead-drop, encrypted-comm
negative_keywords: >-
  loud-heavy-artillery, obvious-presence, careless-brawler, primitive-mud-hut,
  flamboyant-circus-performer, transparent-honesty, naive-idealism,
  static-sentry, clumsy-laborer
description: >-
  An agent is a skilled operative who specializes in espionage, intelligence
  gathering, and covert missions. They often work for governments, corporations,
  or other powerful organizations. Agents are typically highly trained in a
  variety of skills, including infiltration, surveillance, and interrogation.
  They may also be experts in foreign languages, cultures, and technologies.
  Agents often work in dangerous and high-pressure environments, and they must
  be able to think quickly and make sound decisions under pressure. They must
  also be able to maintain their cover identities and blend in with their
  surroundings. Agents play a vital role in gathering intelligence and carrying
  out covert operations. They can help to prevent terrorist attacks, protect
  national security, and advance the interests of their employers. Overall,
  agents are versatile and adaptable, making them valuable assets in any
  organization or team.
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

# **1.06.02. OCCUPATION: AGENT (BASE WS 2\)**

* **Queue ID and Roster Classification:** **Q-174 — BACKGROUND MODULE — CLEAN EDITION** (Playable Occupation `02` of `13` in [operator/occupations/](https://drive.google.com/drive/folders/1uR5yP70lOAPrCYZit442Dw5-wju4DANc) within the `309` Active Native Google Documents of [TANGENT\_RP\_CONSOLIDATED\_COMPENDIUM](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** `TANGENT_RP_CONSOLIDATED_COMPENDIUM/operator/occupations/1.06.Agent`  
* **Breadcrumb and Symmetrical Background Authority (`LAW-01` through `LAW-43`):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (`Q-001`), standalone aesthetic engine [00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`00.03`), [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (`Q-004`), [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) (`Q-007`), [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) (`Q-009`), [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) (`Q-011`), adjacent background hubs [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) (`Q-117`) and [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (`Q-160`), and parent career hub [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) (`Q-172`). Every Operator receives **60 Background Skill Ranks** at `0 CP` (`20 SP` Faction \+ `20 SP` Origin \+ `20 SP` Occupation; `Rank 11` Base Skill Creation Cap, `Rank 6+` Spec prerequisite per `LAW-05`, **\+1 WS per 5-Rank practiced Vocation stage** across Stages `1–6`, and **2 x Personal ML starting cap on Metafocus Discipline Focus Skills** per `LAW-15`), **6 Free Background Traits** at `0 CP` (`2` Faction \+ `2` Origin \+ `2` Occupation; `+1 CP / 1 AP` per extra trait, governed by Cross-Pillar Non-Stacking and **Max \+2 WS total** across all Background Traits per `LAW-04`), and **Dual-Access Recommended Features** (`-1 CP` discount to `2 CP`, minimum `1 CP` floor per `RIP-006`). Enforces `2d10` Defender Wins All Ties & `0` Vitality-to-Health critical bypass (`LAW-06`, `LAW-10`), `AP` \= Award Points vs. `MP` \= Matrix Points & Weapon Penetration (`LAW-02`), Cross-Domain Diminishing Returns Armor DR (`LAW-03`), **INT \+ WIS Perception Base** (`LAW-17`), **0 KP Essence-only Metaphysics** (`LAW-20`), mandatory EUFT `Cr / WS` hardware cost on all augmentations (`LAW-13`), Personal **TL 3 / ML 3 at 0 CP** baseline (`LAW-32`, `LAW-34`, `LAW-35`), and strict 27-Vocation vs. 20-Knowledge skill taxonomy (LAW-43).  
* **Archive Provenance:** Synthesized `100%` unabridged from Source A ([1.06.Agent.md](https://drive.google.com/file/d/110bumqACCikWJwyVp_nddOyFFCrn5QFZ/view)) and Source B ([1.06 OCCUPATION \- AGENT](https://docs.google.com/document/d/1nOtCLqUYeadGDnt59pdUvbCdcmwselD9az4tobt_nxE/edit) & [1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit)), with resolved Stage-2 discrepancies archived in [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) and indexed in [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Focus Statement:** The complete espionage, intelligence-gathering, counter-espionage, law-enforcement, and licensed manhunting career module for **02\. Agent (Base WS 2\)** in **Tangent SF RP**, uniting `100%` of dual-archive career lore, the `5`\-Agency Covert Directorates, Tribunals & Marshal Guilds Gazetteer, `20-SP` Tradecraft & Enforcement Professional Skill rules, Dual-Access Recommended Features (`100% General Features` \+ `10` Curated Signature `1.08` Features), `6` Playable Career Archetypes \+ `4` Layer-1 Persona Seeds, `19` Unified Occupational Traits (`4` Universal \+ `15` Specialized), a deterministic `6`\-Row `CR 12–30` EUFT Tradecraft, Camo & Surveillance Kit Table, and the `11`\-Polity Composable Layer-1 \+ Layer-2 `HI-FI INK` Character Visual Matrix.

# **Part I — Alignment and Summary Matrix**

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Career Lore, Covert Directorates Gazetteer, Skills, Features & Archetypes** | Source A ([1.06.Agent.md](https://drive.google.com/file/d/110bumqACCikWJwyVp_nddOyFFCrn5QFZ/view)) \+ Source B ([1.06 OCCUPATION \- AGENT](https://docs.google.com/document/d/1nOtCLqUYeadGDnt59pdUvbCdcmwselD9az4tobt_nxE/edit)) \+ [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **Base WS 2**; `20 SP` Professional Skills (`Insight` \[`INT + WIS`\], `Alertness` \[`INT + WIS`\], `Bluff`, `Stealth`, & `1` Social, `Vocation`, or `Knowledge [Investigation]` Skill to `Rank 11` per `LAW-15`, `LAW-17`, & `LAW-43`); Dual-Access `-1 CP` Features (`RIP-006`) | Establishes covert/enforcement identity, `5` canonical Directorates & Marshal Guilds, `100% General Features` \+ `10` Curated `1.08` Features, and `6` Career Tracks \+ `4` Layer-1 Persona Seeds. |
| **Part III — Unified 19-Trait Catalog & EUFT Tradecraft / Surveillance Kit** | Source A (`4` Universal \+ `15` Specialized) \+ Source B ([1.06 OCCUPATION \- AGENT](https://docs.google.com/document/d/1nOtCLqUYeadGDnt59pdUvbCdcmwselD9az4tobt_nxE/edit)) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (`LAW-02`, `LAW-03`, `LAW-10`, `LAW-13`, `LAW-17`, `LAW-19`, `LAW-35`) | Select **2 Free Occupational Traits** (`0 CP`) from **19 Unified Options**; `+1 CP / 1 AP` per Extra Trait; `LAW-19` *Guile* **\+1 Max KP**, Saving Throw calibration, & Non-Stacking / Max **\+2 WS Cap** | Preserves `100%` of Source A and Source B Agent traits sequentially (`1`–`19`) with zero double-printing alongside deterministic `CR 12–30` EUFT ID-slates, suppressed stun/flechette sidearms, bug-rigs, chameleon suits, cipher-implants, and recon drones. |
| **Part IV — Composable Layer-1 \+ Layer-2 HI-FI INK Matrix (11 Polities)** | Source B ([1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit) — `02. AGENT`) \+ Source A (*Manelli Mimic / Rakne Infiltrator*) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`LAW-36`–`LAW-43`) | **11 Major Polities** (`10` Core Factions \+ [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) Composable Layer-1 (`[CONTENT PROMPT]`) \+ Layer-2 (`[GUIDANCE PROMPT]`) Profiles | Pure Tangent covert silhouettes, secular [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) *Compliance Magistrate* & [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) *Liquidator*, `TL 3` [1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) Noir Investigator, zero-organic [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) *Pursuit Frame*, and Star-Hive Mimics paired with `00.03`. |

# **Part II — Sociological Career Profile, Covert Directorates Gazetteer, Professional Skills, Recommended Features and Playable Archetypes**

## **1\. Sociological Career Lore, Operational Identity and Covert Directorates Gazetteer**

* **Occupation Designation:** **02\. Agent** (`Q-174` — Espionage, Intelligence Gathering, Counter-Intelligence, Law Enforcement, and Licensed Manhunting)  
* **EUFT Base Wealth Score:** **Base WS 2** (`17 Cr` unadorned compartmentalized expense-account and badge-salary baseline under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit); combines with Origin WS Mod, Faction WS Mod, `+1 WS` per `5-Rank` practiced Vocation stage per `LAW-15`, and Background Trait adjustments up to the global Max `+2 WS` trait cap)  
* **Sociological Career Overview:** An agent is a skilled operative who specializes in espionage, intelligence gathering, and covert missions. They often work for governments, corporations, or other powerful organizations. Agents are typically highly trained in a variety of skills, including infiltration, surveillance, and interrogation. They may also be experts in foreign languages, cultures, and technologies. Agents often work in dangerous and high-pressure environments, and they must be able to think quickly and make sound decisions under pressure. They must also be able to maintain their cover identities and blend in with their surroundings. Agents play a vital role in gathering intelligence and carrying out covert operations. They can help to prevent terrorist attacks, protect national security, and advance the interests of their employers. Overall, agents are versatile and adaptable, making them valuable assets in any organization or team.  
* **Canonical Exemplar Intelligence Directorates, Tribunals and Marshal Guilds (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)**):**  
  * **Kovian Umbra Tribunal Watch-Directorates (**[1.04.AeldProvidence.KovianTribunal](https://docs.google.com/document/d/18b5CFifd_C68EcLBAUXFd0mvaXM8NA-XjVB6UzLR7Xs/edit) **&** [1.03.Aeld.Kovian (Nocturne)](https://docs.google.com/document/d/1-UHwlHPsHbIfa7NyhACK5oTo-qLNvkW1N39oNJB2JYw/edit)**):** Shadow-citadel counter-intelligence cells (`+3 WS`, civilizational `TL 3 / ML 4`) where Nocturne operatives combine surgical surveillance with relentless anti-corruption tribunals.  
  * **Silvermoon Whisper-Broker Cells (**[1.04.AeldProvidence.SilvermoonVanguard](https://docs.google.com/document/d/1tHE9W-exdRo_QRcb-ehiIsWLg8L91SNX8qpBVqdQic4/edit) **&** [1.03.Aeld.Doppelganger (Silvermoon)](https://docs.google.com/document/d/16veHxGOSZoB9ptsz3K2Hh4XT0Ehs4U8Mu7Db5kL92ug/edit)**):** Deep-cover espionage rings embedded inside diplomatic and corporate courts; per **`LAW-38`**, Silvermoon Doppelganger operatives execute all morphic identity shifts strictly off-camera in sealed safe-rooms, presenting composed, seamless civilian cover in public.  
  * **Premius Secular Corporate Risk & Asset-Recovery Divisions (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) **&** [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)**):** Strictly secular high-spire counter-espionage bureaus (`LAW-37`) deploying active-camo Liquidators, MESH intrusion analysts, and patent-enforcement investigators across Syndicate arcologies.  
  * **Aurelia Secular Compliance Prefectures & Ascendancy Liaison Bureaus (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **&** [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit)**):** Strictly secular Imperial state compliance courts (`LAW-37`) whose porcelain-masked Compliance Magistrates enforce civic decree without religious dogma, contrasted against Ascendancy civilian counter-intelligence liaisons equipped with *Psycholith* wrist-terminals (`LAW-40`).  
  * **Copia Precinct Inquiries & Outworld Bail-Enforcement Registries (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) **&** [1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit)**):** Rain-slicked `TL 3` metropolitan detective precincts (`LAW-35`) and frontier skip-tracer bounty boards issuing cross-sector apprehension warrants from Hub Station to the Outer Rim.

## **2\. Canonical Professional Skills (20 SP Allocation at 0 CP — Rank 11 Creation Cap, LAW-15, LAW-17 & LAW-43 Governance)**

Operators selecting **Agent** receive **20 Skill Points (SP)** at `0 CP` to distribute across the **5 Career Skill Slots** below (`1 SP = 1 Skill Rank`; `Rank 11` Base Skill Creation Cap across combined background and customization points, `Rank 6` Trained recommended operational baseline):

| Eligible Professional Skill | Governing Base & Creation Cap | Agent Tradecraft & Enforcement Application |
| :---- | :---- | :---- |
| **Insight** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) & [1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)) | **Perception Base (`INT + WIS`)** (`LAW-17`) \| **Rank 11 Cap** | Reading micro-expressions during interrogation, detecting `Bluff` cover stories, profiling suspects, and spotting coerced witnesses. |
| **Alertness** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) & [1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)) | **Perception Base (`INT + WIS`)** (`LAW-17`) \| **Rank 11 Cap** | Spotting tail teams, concealed optic bugs, ambush sightlines, dead-drop markers, and hidden weapons before weapons clear leather. |
| **Bluff** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)) | **Charisma (`CHA`)** \| **Rank 11 Cap** | Sustaining deep-cover legends under scrutiny, passing security checkpoints, fast-talking guards, and planting false intelligence. |
| **Stealth** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) | **Agility (`AGI`)** \| **Rank 11 Cap** | Shadow tailing, black-bag vault infiltration, acoustic discipline, and bypassing patrol grids unseen. |
| **1 Social, Vocation, or Investigation Skill of Choice** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit), [1.07.Social.Expression](https://docs.google.com/document/d/1mJbUSNe8oIMs5VHG1IuysXGxhK5ZZ7vZscQLBM370bo/edit), [1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit), or [1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit)) | **`CHA` or `INT / WIS` \| Rank 11 Cap** (`+1 WS` per `5-Rank` practiced `Vocation` stage across Stages `1–6` per `LAW-15`) | Tailors the operative's specialty (`LAW-43`): `Diplomacy` (covering formal *Gather Information* & *High-Society Etiquette*), `Streetwise` (informal *Gather Information*), `Intimidate`, `Disguise`, `Acting`, or `Legerdemain` for undercover handlers, `Vocation (Constable, Administrator, Archivist, Ambassador, or Courtesan)` for salaried careerists, or `Knowledge (Investigation)` for forensic detectives. |

* **Specializations & Psionic Operative Discipline Caps (`LAW-05`, `LAW-15`, `LAW-20`):** Purchasing any `1-SP` Skill Specialization (`Ranks 1–10`, [1.07.Mechanics.Specialization](https://docs.google.com/document/d/17eBeZumKO-iLADA-ULiT74NWRQMXr96pq2kdTDK1afM/edit)) requires **Base Skill Rank 6+** in the parent skill. Agents pursuing the *Psionic Operative* track who unlock [4.00.Mental](https://docs.google.com/document/d/1HjcBpX83gSPxpQHwMsAXhyf8v8q6w2zBq7dG39CqFd0/edit) or [4.00.Illusion](https://docs.google.com/document/d/1RiBfbS8GmPC-bvM93JSr7irxyTbjVjSPIWWXkIlH9mc/edit) via *Awakened* remain governed by the **2 x Personal ML starting Focus cap** (`Rank 6` at default `ML 3`, `Attune` exempt to `Rank 11` per `LAW-15`) and **0 KP Essence-only Metaphysics** (`LAW-20`).

## **3\. Dual-Access Recommended Features (-1 CP Discount: 2 CP Instead of 3 CP, Min 1 CP Floor — RIP-006)**

Per **`LAW-04`** and **`RIP-006`** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) Sec. III), selecting **Agent** (as Primary Occupation, or Secondary Occupation via *Background*) grants **\-1 CP Recommended Feature discount eligibility** (`2 CP` instead of `3 CP`, stacking with Species, Faction, and Origin discounts down to a **1 CP minimum floor**) across **100% of** [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) **and** [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) **PLUS** the **10 Curated Signature Agent Features** below:

| Recommended Feature | Compendium Module | Discounted Cost | Agent Espionage, Investigative & Manhunting Synergy |
| :---- | :---- | :---- | :---- |
| **All General Features (Full Category)** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) & [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Complete category access across cover perks, social leverage, preparedness, endurance, quick dress/draw utility, and operational adaptability. |
| **Assessment** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Uses `Insight` (`INT + WIS`) to size up a target's combat capabilities, threat tier, and defensive vulnerabilities before engaging. |
| **Benefit (Security Clearance)** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Grants authenticated agency badge authority, classified dossier access, or licensed cross-border Bail-Enforcement jurisdiction. |
| **Benefit (Alternate Identity)** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Establishes a backstopped MESH biometric legend, clean banking trail, and verifiable diplomatic or commercial cover persona. |
| **Connected** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Calls in institutional favors, safe-house access, transport clearances, or forensic lab support via `Diplomacy` / `Gather Information`. |
| **Contacts** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Maintains an informant network of street fixers, dockside clerks, precinct insiders, and whisper-brokers for rapid `Gather Information` rolls. |
| **Well Informed** | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Triggers an immediate `Gather Information` or `Knowledge` check upon first encountering a person, cell, or syndicate to recall dossier intel. |
| **Deceitful** *(Cross-Category Staple)* | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Sharpens `Bluff` and `Disguise` synergy for deep-cover infiltration and high-stakes interrogation misdirection. |
| **Investigator** *(Cross-Category Staple)* | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Accelerates forensic crime-scene reconstruction, encrypted ledger analysis, and `Knowledge (Investigation)` evidence synthesis. |
| **Stealthy** *(Cross-Category Staple)* | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Elevates `Stealth` and `Legerdemain` execution for silent tailing, bug placement, and black-bag entry. |
| **Danger Sense** *(Cross-Category Staple)* | [1.08.SpecialFeatures](https://docs.google.com/document/d/1pLY8QKc1mc3TaLAEi2Ox_6UfppOd6OfzgzkMrBKrK7c/edit) | `2 CP` (min `1 CP`) | Prevents being caught flat-footed or surprised when counter-espionage traps, sniper ambushes, or blown covers erupt. |

## **4\. Playable Agent Career Archetypes (All 6 Canonical Specializations) and Layer-1 Persona Seeds**

Uniting `100%` of Source A ([1.06.Agent.md](https://drive.google.com/file/d/110bumqACCikWJwyVp_nddOyFFCrn5QFZ/view)) and Source B ([1.06 OCCUPATION \- AGENT](https://docs.google.com/document/d/1nOtCLqUYeadGDnt59pdUvbCdcmwselD9az4tobt_nxE/edit)) career specializations without omission (`LAW-27`), mapped to canonical **80-CP** [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) (`LAW-25`):

* **Spy:** Deep-cover intelligence assets and tradecraft specialists embedded inside rival courts, syndicates, or military commands to extract classified secrets while maintaining seamless false identities — pairs directly with *\#26 The Thespian* and *\#38 The Operative* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), *Deception*, and *Benefit (Alternate Identity)*.  
* **Intelligence Officer:** Case handlers, counter-intelligence analysts, and field directors who coordinate informant networks, decrypt intercepts, and orchestrate clandestine operations — pairs with *\#44 The Investigator* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)) and *\#76 The Strategist* ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)).  
* **Cybernetic Infiltrator:** Augmented black-bag operatives equipped with active-camo subdermals, optical suites, mono-wires, or intrusion wetware (subject to mandatory EUFT `Cr / WS` hardware valuation per `LAW-13`) to bypass high-security corporate and military vaults — pairs with *\#48 The Shadow-Stepper* and *\#42 The Saboteur* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)).  
* **Law Enforcement:** Detectives, marshals, constables, secular compliance magistrates (`LAW-37`), and federal investigators tasked with forensic reconstruction, interrogation, criminal apprehension, and civic order — pairs with *\#44 The Investigator* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)) and *\#03 The Enforcer* ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)).  
* **Psionic Operative:** Covert mind-hunters and telepathic interrogators who combine classic tradecraft with subtle sensory sweeps, memory extraction, and psychic shielding (**2 x Personal ML** starting Focus cap per `LAW-15` and **0 KP** Essence-only channeling per `LAW-20`) — pairs with *\#96 The Psion* ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)) and [4.00.Mental](https://docs.google.com/document/d/1HjcBpX83gSPxpQHwMsAXhyf8v8q6w2zBq7dG39CqFd0/edit).  
* **Bounty Hunter:** Licensed manhunters, skip-tracers, and Bail-Enforcement trackers who pursue high-value fugitives across jurisdictions, spaceports, and lawless frontier worlds — pairs with *\#39 The Bounty Hunter* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), *Survival Skills*, and *Travel*.  
* **Composable Layer-1 (`[CONTENT PROMPT]`) Agent Persona Seeds (Paired at Runtime with Part IV and** [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)**):**  
  * **Silvermoon Deep-Cover Diplomatic Attaché (`LAW-38`):** Composed [1.03.Aeld.Doppelganger (Silvermoon)](https://docs.google.com/document/d/16veHxGOSZoB9ptsz3K2Hh4XT0Ehs4U8Mu7Db5kL92ug/edit) `1.06.Agent` (*\#26 The Thespian*) in an immaculate charcoal diplomatic overcoat and subtle biometric lapel-pin, maintaining a completely fixed, natural humanoid persona in public (all morphic shifts conducted strictly off-camera behind sealed doors per `LAW-38`) while discreetly palming an encrypted micro-slate.  
  * **Premius Secular Asset-Recovery Liquidator (`LAW-37`):** Lean [1.03.Humans.Premian](https://docs.google.com/document/d/16Cnj_eZxoodQMveNCzKDh2C-hy__GxGcSdeKbZt84H0/edit) `1.06.Agent` (*\#48 The Shadow-Stepper*, raised in [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)) in a Void Black executive suit rippling with hexagonal active-camo shaders, mirror-chrome full-face visor reflecting rain-slicked spire lights, and a suppressed flechette pistol held in a two-handed center-axis stance.  
  * **Copia Precinct Noir Inquiry Detective (`LAW-35`):** Weather-worn [1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) `1.06.Agent` (*\#44 The Investigator*) in a rain-soaked `TL 3` storm-trench coat and wide-brimmed rain hat, crimson retinal scanner illuminating floating cyan forensic trajectory lines across a wet transit-platform crime scene.  
  * **Kovian Umbra Tribunal Watch-Operative:** Razor-poised [1.03.Aeld.Kovian (Nocturne)](https://docs.google.com/document/d/1-UHwlHPsHbIfa7NyhACK5oTo-qLNvkW1N39oNJB2JYw/edit) `1.06.Agent` (*\#38 The Operative*) in matte obsidian tribunal leathers and high-collared shadow-weave cloak, holding a silent neural-stunner and holo-warrant cylinder.

# **Part III — Unified Narrative and Mechanical Occupational Traits (All 19 Canonical Options) and EUFT Tradecraft Kit**

* **Selection, Non-Stacking & Max \+2 WS Guardrail (**[1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) **Sec. IV):** Select **2 Occupational Traits at 0 CP** from the unified `19`\-trait catalog below (`1`–`4` Universal Career Traits \+ `5`–`19` Specialized Agent Traits; additional traits cost `1 CP` at creation or `1 AP` in play). Identical numerical bonuses to the same Skill, Save, Initiative, or Equipment category across [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit), [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit), and `1.06 OCCUPATIONS` **do not stack**, and total starting Wealth Score bonuses from all Background Traits combined cannot exceed **Max \+2 WS**.

## **1\. Background (Universal Occupational Trait — Source A & Source B)**

* **Career Context:** Prior service in military recon, underworld circles, diplomatic attachés, or technical trades before recruitment into intelligence or enforcement work.  
* **Canonical Mechanical Benefit:** Gain `1` Occupational Trait from a chosen **Secondary Occupation** and unlock both the Primary and Secondary Occupations' trait lists (and Secondary Occupation Curated Recommended Feature discount eligibility) for additional `1-CP / 1-AP` selections (grants `0` extra free `20-SP` pools and `0` extra `Base WS`). May be taken multiple times.

## **2\. Trade Tools (Universal Occupational Trait — Source A & Source B)**

* **Career Context:** Agency-issued surveillance kits, chameleon suits, tracking fobs, suppressed sidearms, badge credentials, or disguise prosthetics.  
* **Canonical Mechanical Benefit:** **\+2 Equipment bonus** toward career-appropriate covert, investigative, or enforcement gear requisition and tool-assisted checks (non-stacking with other `+2` Equipment Background Traits on the same check).

## **3\. High Pay (Universal Occupational Trait — Source A & Source B)**

* **Career Context:** Retained on lucrative corporate liquidator contracts, imperial compliance magistrate stipends, or high-tier bounty retainers.  
* **Canonical Mechanical Benefit:** **\+2 Starting Wealth Score (WS) bonus** *(raising unadorned Agent Base WS 2 to WS 4; subject to the global Max \+2 WS cap across all Background Traits combined)*.

## **4\. Professionalism (Universal Occupational Trait — Source A & Source B)**

* **Career Context:** Verified clearance, agency commendations, or respected standing among intelligence directorates, marshals' guilds, and bounty boards.  
* **Canonical Mechanical Benefit:** **\+2 Reputation bonus** within relevant law-enforcement, intelligence, judicial, or professional institutions.

## **5\. Adaptability (Source A & Source B)**

* **Unabridged Career Description:** Improvisation, problem-solving, and quick thinking.  
* **Canonical Mechanical Benefit:** **\+2 bonus to one specific chosen Skill Check**; the Agent may reassign the chosen Skill once per day after a Full Rest (non-stacking if another Background Trait already grants a bonus to that currently assigned skill).

## **6\. Combat Skills (Source A & Source B)**

* **Unabridged Career Description:** Combat and proficiency with firearms and weapons.  
* **Canonical Mechanical Benefit:** **\+2 bonus to one Combat Skill of choice** ([1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit)).

## **7\. Deception (Source A & Source B)**

* **Unabridged Career Description:** Disguise, impersonation, and deception.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Disguise checks** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)) **and \+2 bonus to Cover Identity maintenance checks**.

## **8\. Guile (Source A & Source B — LAW-19 Bound)**

* **Unabridged Career Description:** Good at devising clever solutions.  
* **Canonical Mechanical Benefit (LAW-19):** **Permanently increases Maximum Karma Pool (Max KP) by \+1** above the `Base 3 + max(0, Sum of 6 Attributes)` ceiling ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); Karma applies strictly to non-metaphysical rolls and actions per `LAW-20`).

## **9\. Investigation (Source A & Source B)**

* **Unabridged Career Description:** Gathering information, analyzing data, and conducting surveillance.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Knowledge (Investigation) checks** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit)) **and \+2 bonus to Gather Information checks** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)).

## **10\. Languages (Source A & Source B)**

* **Unabridged Career Description:** Fluency in multiple languages.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Knowledge (Language) checks** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit)).

## **11\. Mental Resilience (Source A & Source B)**

* **Unabridged Career Description:** Withstand psychological challenges.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Willpower Saving Throws** ([1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit)).

## **12\. Networking (Source A & Source B)**

* **Unabridged Career Description:** Gathering information, acquiring resources, and gaining assistance.  
* **Canonical Mechanical Benefit:** **Gather Information checks** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)) **are rolled at Advantage** (`+1d10`, keep highest `2` dice).

## **13\. Persuasion (Source A & Source B)**

* **Unabridged Career Description:** Convincing others to cooperate, negotiation, deception, and diplomacy.  
* **Canonical Mechanical Benefit:** **\+1 bonus to all Social Manipulation Skills** (`Bluff`, `Diplomacy`, `Intimidate`, `Streetwise` in [1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)) **and \+1 bonus to Etiquette checks** ([1.07.Social.Expression](https://docs.google.com/document/d/1mJbUSNe8oIMs5VHG1IuysXGxhK5ZZ7vZscQLBM370bo/edit)).

## **14\. Physical Fitness (Source A & Source B)**

* **Unabridged Career Description:** Endurance and strength.  
* **Canonical Mechanical Benefit:** **\+1 bonus to Might checks and saves** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) **and \+1 bonus to Fortitude Saving Throws**.

## **15\. Quick Thinking (Source A & Source B)**

* **Unabridged Career Description:** Think on their feet, make split-second decisions, and adapt to rapidly changing situations.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Initiative checks** (non-stacking with other Background Traits granting an Initiative bonus).

## **16\. Stealth (Source A & Source B)**

* **Unabridged Career Description:** Operating covertly, sneaking, hiding, and remaining undetected.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Stealth checks** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)).

## **17\. Survival Skills (Source A & Source B)**

* **Unabridged Career Description:** Scavenging for resources, navigating dangerous environments, and adapting to harsh conditions.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Knowledge (Survival) checks** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)).

## **18\. Technology (Source A & Source B — LAW-17 Bound)**

* **Unabridged Career Description:** Familiarity with advanced technologies, including hacking, surveillance equipment, and advanced weapons.  
* **Canonical Mechanical Benefit (LAW-17):** **\+2 bonus to Knowledge (Technology) checks** (governed by **Perception Base INT \+ WIS** per [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) and [1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)).

## **19\. Travel (Source A & Source B)**

* **Unabridged Career Description:** Piloting spacecraft, driving ground vehicles, and navigating through unfamiliar terrain.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Piloting checks** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) **and \+2 bonus to Knowledge (Navigation) checks** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)).

## **20\. Agent Tradecraft, Camo and Surveillance EUFT Equipment Reference (CR 12–30 — [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), LAW-02, LAW-03, LAW-10, LAW-13, LAW-35)**

At **Base WS 2** (`17 Cr` unadorned baseline before Origin `+0` to `+3 WS`, Faction `+0` to `+6 WS`, Vocation stage `+1` to `+3 WS`, and *High Pay* `+2 WS`, routinely placing field Agents at **WS 6–13 \[55–368 Cr Auto-Buy\]** plus agency quartermaster issue via *Trade Tools* / *Benefit \[Security Clearance\]*), Agent Operators requisition covert tradecraft, restraint, and infiltration gear along the deterministic EUFT curve:

| Agent Career Asset & Reference | TL | Purchase CR | Exact EUFT Value | UDU / Scale, Mitigation & Operational Profile |
| :---- | :---- | :---- | :---- | :---- |
| **Multi-Cipher Comm-Bead & Forged Biometric ID-Slate** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 12`** | **`280 Cr`** | `1 Socket`; `Base 10 (160 Cr) x 1.75 (+2 CR)`; sub-vocal encrypted transceiver paired with a rotating MESH credential-slate granting `+2` tool support to `Bluff` / `Disguise` checkpoint passes. **Clean Down-Tier (LAW-35):** `TL 2` *Wax-Sealed Tribunal Writ & Disguise Kit* \= **`CR 7 (70 Cr)`** (`Base 5 [40 Cr] x 1.75`, `0` Flaw). |
| **Suppressed Holdout Stun / Flechette Pistol** ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit)) | `TL 3` | **`CR 16`** | **`832 Cr`** | `1 Socket`; `Base 15 (640 Cr) x 1.30 (+1 CR)`; palm-sized baffled sidearm cycling between `2d6` Non-Lethal neural-stun (`LAW-10` Vitality trauma for live apprehension) and `2d6` Kinetic flechette (**Weapon Penetration 2** per `LAW-02`, `+2` `Stealth` concealment). **Jury-Rigged Variant (LAW-35):** Outworlds *Filed-Serial Holdout* \= **`CR 11 (208 Cr)`** (`-5 CR`, `25%` Cr; *Unreliable* feed jam on `2d10` Natural `2–3`). |
| **Micro-Optic Bug & Intrusion Lock-Splicer Rig** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 18`** | **`1,408 Cr`** | `1 Socket`; `Base 15 (640 Cr) x 2.20 (+3 CR)`; adhesive millimeter-wave audio/visual sensors, laser-mic pickup, and mag-lock bypass deck granting `+2` Equipment support to `Knowledge (Investigation)`, `Knowledge (Technology)`, and covert entry checks. |
| **Adaptive Chameleon Infiltration Suit** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | `TL 3` | **`CR 19`** | **`1,920 Cr`** | Wearable Domain (`DR 9` matte micro-ballistic weave \+ **15 MP Matrix Point** refractive damper recharging `5 MP/round` per `LAW-02`, granting `+2` `Stealth` in dim/urban cover; secondary domain layers add `ceil(DR / 5)` under Cross-Domain Diminishing Returns `LAW-03`); `Base 15 (640 Cr) x 3.00 (+4 CR)`. |
| **Subdermal Cipher-Cortex & Retinal Forensic Optic** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | `TL 3` | **`CR 20`** | **`2,560 Cr`** | `Base 20 (2,560 Cr)`; `2 CP` / `2 Head Nodes` covert wetware buffer and multi-spectral forensic eye carrying **mandatory EUFT Cr / WS hardware cost (LAW-13)**; stores encrypted dossiers immune to pat-downs and grants `+2` `Alertness` / forensic thermal-trace reads. |
| **Stealth Recon Micro-Drone & Encrypted Relay Case** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 30`** | **`40,960 Cr`** | `2 Sockets` (`Base 30 = 40,960 Cr`); whisper-rotored insectoid surveillance remote (`15 SP`, `DR 5`, `+8` Tiny/Diminutive `Stealth` profile, `5 km` quantum-burst telemetry link) for overwatch, fugitive tracking, and remote dead-drop verification. |

# **Part IV — Agent Character Visuals: Composable Layer-1 \+ Layer-2 HI-FI INK Matrix (02. AGENT — 11 Polities)**

Per **`LAW-42`** (**`RIP-079`**), all static rendering tokens, technical shot framing templates (`FORM 1` through `FORM 6`), and `NEGATIVE PROMPT` guardrails reside exclusively in standalone root authority [00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). Combine any **Layer-1 (`[CONTENT PROMPT]`)** persona below with its **Layer-2 (`[GUIDANCE PROMPT]`)** polity style/palette/tokens and select a runtime `FORM` (`1. MASTER`, `2. CLOSE-UP`, or `3. CHARACTER CONCEPT SHEET`) from [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit):

* **Career Persona Spectrum:** Intelligence Operative, Covert Liquidator, Bounty Hunter, Precinct Investigator. **Core Visual Focus:** Stealth, State Secrets, Surgical Precision.

## **1\. IMPYRIUM DOMINION ([1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit))**

* **CONTEXT (`[CONTENT PROMPT]`):** An Imperial Compliance Magistrate (`LAW-37` strictly secular state authority) who projects judicial finality rather than brute force, wearing an immaculate white ceramic face-mask of idealized symmetry and heavy gold-embroidered white state robes while holding a ceremonial rod of office housing a concealed phase-emitter.  
* **STYLE (`[GUIDANCE PROMPT]`):** Masked Imperial Compliance, Monumental Secular Tribunal.  
* **PALETTE:** Ceramic White, Gold Embroidery, Crimson Velvet Lining, Cold Brushed Steel.  
* **ATMOSPHERE / TOKENS:** Sculpted ceramic mask, magistrate rod, silent civic authority, statuesque posture, concealed lethality.

## **2\. INCORPORATED PLANETARY SYNDICATION ([1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit))**

* **CONTEXT (`[CONTENT PROMPT]`):** A Corporate Asset-Recovery Liquidator in a tailored executive suit actively cycling adaptive optical-camouflage hexagonal shaders, wearing a featureless mirror-chrome full-face visor and drawing a suppressed ballistic sidearm (`LAW-37`).  
* **STYLE (`[GUIDANCE PROMPT]`):** Corporate Counter-Espionage, Active-Camo Executive Operative.  
* **PALETTE:** Adaptive Chameleon Grey, Mirror Chrome, Executive Void Black.  
* **ATMOSPHERE / TOKENS:** Spooling mono-wire, integral suppressor, biometric wrist-chronometer, refractive stealth shimmer.

## **3\. THE DRACON DYNASTY ([1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit))**

* **CONTEXT (`[CONTENT PROMPT]`):** A Royal House Spymaster attired in dark plum velvet layered over whisper-quiet micro-chain mesh, cradling an engraved silver goblet in one hand while a toxin-coated stiletto slides silently into their opposite cuff.  
* **STYLE (`[GUIDANCE PROMPT]`):** Draconic Courtly Intrigue, Shadow-Keep Whisperer.  
* **PALETTE:** Deep Royal Plum, Tarnished Silver, Venom Emerald Green, Torch-Shadow Black.  
* **ATMOSPHERE / TOKENS:** House signet rings, wax-sealed cipher scrolls, courtly half-masks, concealed sleeve-dagger.

## **4\. OUTWORLD ALLIANCES ([1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit))**

* **CONTEXT (`[CONTENT PROMPT]`):** A Frontier Bounty Tracker in a weather-beaten canvas duster over scarred composite plates, bandolier of stun-grenades across the chest, pulsing holographic bounty-fob in one gloved hand and heavy-frame revolver holstered low.  
* **STYLE (`[GUIDANCE PROMPT]`):** Outland Rim Manhunter, Dust-Belt Tracker.  
* **PALETTE:** Weathered Duster Tan, Oiled Gunmetal, Oxidized Rust, Faded Indigo Workwear.  
* **ATMOSPHERE / TOKENS:** Mag-restraints, heavy revolver, windblown grit, pulsing tracking beacon, hard-eyed resolve.

## **5\. COALITION OF INDEPENDENT WORLDS ([1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit))**

* **CONTEXT (`[CONTENT PROMPT]`):** A Precinct Private Inquiry Agent standing in a rain-drenched `TL 3` transit underpass (`LAW-35`) beneath flickering neon signage, wearing a soaked storm-trench coat and wide-brimmed rain hat while a red cybernetic optic scans forensic holo-stills.  
* **STYLE (`[GUIDANCE PROMPT]`):** Rain-Slicked Shadow-Metropolis Noir, Street-Level Investigator.  
* **PALETTE:** Rain Slate Grey, Neon Cyan-and-Magenta Wet Reflections, Deep Alley Black.  
* **ATMOSPHERE / TOKENS:** Brimmed rain-hat, snub ballistic revolver, amber glass flask, driving rain, wet pavement sheen.

## **6\. THE AULURAN CLANS ([1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit))**

* **CONTEXT (`[CONTENT PROMPT]`):** A Canopy Silent-Stalker whose chromatophore skin and mossy pelage melt seamlessly into towering rain-forest bark, poised motionless on an upper bough with a living thorn-dart blowgun raised and only slit amber eyes visible.  
* **STYLE (`[GUIDANCE PROMPT]`):** Biomorphic Canopy Stalker, Apex Ambush Operative.  
* **PALETTE:** Dappled Canopy Green, Deep Moss Shadow, Bark Loam Brown, Slit Amber.  
* **ATMOSPHERE / TOKENS:** Neuro-toxin thorn darts, braided lianas, absolute stillness, faint bioluminescent spore-motes.

## **7\. ALTERIAN ENCLAVE ([1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit))**

* **CONTEXT (`[CONTENT PROMPT]`):** An Alterian Veil-Watcher wrapped in a hooded cloak of *Night-Weave* star-silk that drinks ambient light like deep space, drifting soundlessly above crystal walkways with a drawn harmonic energy bow.  
* **STYLE (`[GUIDANCE PROMPT]`):** Astral Aeld Overwatch, Starlight Shadow-Operative.  
* **PALETTE:** Deep Void Midnight Blue, Starlight White, Moon-Silver Filigree.  
* **ATMOSPHERE / TOKENS:** Harmonic energy bow, starfield cloak lining, zero-footfall glide, poised vigilance.

## **8\. IMPYRIUM ASCENDANCY ([1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit))**

* **CONTEXT (`[CONTENT PROMPT]`):** An Ascendancy Field Intelligence Liaison dressed in understated civilian transit attire accented with sleek augmented-reality spectacles and a slim *Psycholith* wrist-terminal (`LAW-40`), blending effortlessly into a bustling concourse crowd while an insect-sized micro-drone orbits overhead.  
* **STYLE (`[GUIDANCE PROMPT]`):** Clean Civic Counter-Intelligence, Subtle High-Tech Tradecraft.  
* **PALETTE:** Concourse Dove Grey, Telemetry HUD Blue, Crisp White.  
* **ATMOSPHERE / TOKENS:** Sub-dermal comm-bead, slim wrist-comp, micro-recon drone, unassuming crowd posture.

## **9\. ENTARI COMBINE ([1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit))**

* **CONTEXT (`[CONTENT PROMPT]`):** A Chartered Combine Trade-Port Constable in a crisp, tailored teal-and-white dress uniform with a mirror-polished guild badge, carrying a calibrated non-lethal arc-baton in one hand and a tariff-citation datapad in the other.  
* **STYLE (`[GUIDANCE PROMPT]`):** Chartered Mercantile Peacekeeper, Orderly Concourse Inspector.  
* **PALETTE:** Combine Teal, Burnished Gold Buttons, Crisp White Trousers, Polished Black Boots.  
* **ATMOSPHERE / TOKENS:** Guild badge, non-lethal stun baton, acoustic signal-whistle, polite civic authority.

## **10\. MEKAN COLLECTIVE ([1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit))**

* **CONTEXT (`[CONTENT PROMPT]`):** An Autonomous Pursuit-and-Interdiction Frame — a sleek, non-humanoid razor-angled metallic chassis with zero organic components (`LAW-39`), multi-spectral red optical sensor clusters, and a spinal-integrated long-range railgun.  
* **STYLE (`[GUIDANCE PROMPT]`):** Zero-Organic Autonomous Pursuit Frame, Consensus Interdiction Unit.  
* **PALETTE:** Non-Reflective Void Black, Sensor Crimson, Brushed Titanium Chrome.  
* **ATMOSPHERE / TOKENS:** Integrated dorsal rail-lance, triangulation laser grid, silent servo-stalking, cold mathematical precision.

## **11\. KITIN COLLECTIVE — THE STAR HIVE ([1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit))**

* **CONTEXT (`[CONTENT PROMPT]`):** A [1.03.Kitin.Manelli](https://docs.google.com/document/d/1HiCjPprZmtlP1D2eCzyLqG9vO8YfpuiAdgEmest5uu8/edit) Deep-Cover Mimic or [1.03.Kitin.Rakne](https://docs.google.com/document/d/1wh3JPGwd64IaVLFbwml2xgR177OVaMgRwIQHxsGXhBE/edit) Shadow-Infiltrator melting into structural shadows, cycling active chitin camouflage and subtle pheromonal emitters to extract intelligence without a whisper.  
* **STYLE (`[GUIDANCE PROMPT]`):** Mimetic Hive Espionage, Biomorphic Chitin Stealth.  
* **PALETTE:** Shadow Obsidian, Chameleon Iridescence, Emerald Vein Glow, Cyan Sensory Pits.  
* **ATMOSPHERE / TOKENS:** Active chitin camouflage, thermal sensory pits, venom needle-fangs, organic acoustic suppressor.  
* **BASTION Socratic Co-Design Prompts:**  
  * **1\.** Who holds your Agent's true operational leash—a sovereign counter-intelligence tribunal, a secular Premian risk-liquidation board, a licensed frontier bounty guild, or an off-books handler whose real identity even you have never verified?  
  * **2\.** When a deep-cover legend begins to fracture mid-mission, does your Agent talk through the breach with `Bluff` and *Benefit (Alternate Identity)*, vanish into the ductwork behind `Stealth` and an *Adaptive Chameleon Suit*, or draw a suppressed stun-sidearm for immediate live extraction?
