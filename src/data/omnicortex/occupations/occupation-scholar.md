---
id: occupation-scholar
v6_id: occupation_scholar
queue_id: Q-182
name: Scholar
category: occupations
field: Science & Academics
base_ws: 3
starting_wealth: 3
wealth_modifier: Base WS 3
economic_context: >-
  23 Cr = Base 0 [10 Cr] x 2.30 unadorned university fellowship, museum
  curatorial stipend, or expeditionary research grant baseline under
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
  - Academics
  - Knowledge (Any)
  - Medicine
  - Technology
  - Vocation (Researcher)
  - Vocation (Archivist)
  - Vocation (Alchemist)
recommended_skills: *ref_0
archetypes:
  - The Xenologist
  - The Geneticist
  - The Linguist
  - The Chronicler
  - The Astromancer
  - The Cyberneticist
  - The Planetologist
  - The Academic
  - The Roboticist
  - The Biologist
  - The Relic Hunter
traits:
  - Background
  - Trade Tools
  - High Pay
  - Professionalism
  - Adaptability
  - Attention to Detail
  - Collaboration
  - Continuous Learning
  - Critical Thinking
  - Ethical Conduct
  - Metacognition
  - Patience
  - Problem-Solving
  - Technological Innovation
traits_detail:
  - id: trait-background
    name: Background
    tier: Common
    classification: Occupational Trait
    description: >-
      Prior hands-on career as a field scout, medical specialist, mystic adept,
      or corporate analyst before entering full-time scholarship.
    desc: >-
      Prior hands-on career as a field scout, medical specialist, mystic adept,
      or corporate analyst before entering full-time scholarship.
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
      Portable multi-spectral spectrometers, encrypted memory-crystal libraries,
      geological assay kits, or mobile lab benches.
    desc: >-
      Portable multi-spectral spectrometers, encrypted memory-crystal libraries,
      geological assay kits, or mobile lab benches.
    mechanic: >-
      +2 Equipment bonus** for occupational gear requisition and job-specific
      scientific, archival, or analytical tool checks
      (2.00.CraftingAndValuation).
    mechanics: >-
      +2 Equipment bonus** for occupational gear requisition and job-specific
      scientific, archival, or analytical tool checks
      (2.00.CraftingAndValuation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-high-pay
    name: High Pay
    tier: Common
    classification: Occupational Trait
    description: >-
      Endowed collegium chair, corporate chief-scientist retainer, or lucrative
      private-collector research grant.
    desc: >-
      Endowed collegium chair, corporate chief-scientist retainer, or lucrative
      private-collector research grant.
    mechanic: >-
      +2 Starting Wealth Score (WS) bonus(subject to the global Max +2 WS
      Background Trait Cap across all Faction, Origin, and Occupation Traits
      combined; further starting Wealth increases use Benefit [Wealth] in
      1.08.GeneralFeatures or EUFT CP-to-WS tiers in 2.00.WealthAndLiquidity).
    mechanics: >-
      +2 Starting Wealth Score (WS) bonus(subject to the global Max +2 WS
      Background Trait Cap across all Faction, Origin, and Occupation Traits
      combined; further starting Wealth increases use Benefit [Wealth] in
      1.08.GeneralFeatures or EUFT CP-to-WS tiers in 2.00.WealthAndLiquidity).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-professionalism
    name: Professionalism
    tier: Common
    classification: Occupational Trait
    description: >-
      Peer-reviewed renown across interstellar academies, museum boards, and
      scientific directorates.
    desc: >-
      Peer-reviewed renown across interstellar academies, museum boards, and
      scientific directorates.
    mechanic: >-
      +2 Reputation bonus** within relevant academic, research, curatorial, or
      archival institutions.
    mechanics: >-
      +2 Reputation bonus** within relevant academic, research, curatorial, or
      archival institutions.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-adaptability
    name: Adaptability
    tier: Basic
    classification: Occupational Trait
    description: 'Open to new ideas, willing to learn and adapt.'
    desc: 'Open to new ideas, willing to learn and adapt.'
    mechanic: >-
      +2 bonus to one specific Skill Check; may reassign the chosen Skill daily
      after a Full Rest.**
    mechanics: >-
      +2 bonus to one specific Skill Check; may reassign the chosen Skill daily
      after a Full Rest.**
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-attention-to-detail
    name: Attention to Detail
    tier: Basic
    classification: Occupational Trait
    description: 'Meticulous in observations, measurements, and data analysis.'
    desc: 'Meticulous in observations, measurements, and data analysis.'
    mechanic: >-
      +2 bonus to Alertness (INT + WIS Perception Base) checks**
      (1.01.Perception & 1.07.Mental.Core).
    mechanics: >-
      +2 bonus to Alertness (INT + WIS Perception Base) checks**
      (1.01.Perception & 1.07.Mental.Core).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-collaboration
    name: Collaboration
    tier: Basic
    classification: Occupational Trait
    description: Able to effectively communicate and work with colleagues.
    desc: Able to effectively communicate and work with colleagues.
    mechanic: >-
      Grants an additional +1 to Aid Another bonuses** granted to allies on
      cooperative checks (1.07.Mechanics.SynergyAndAdvantage).
    mechanics: >-
      Grants an additional +1 to Aid Another bonuses** granted to allies on
      cooperative checks (1.07.Mechanics.SynergyAndAdvantage).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-continuous-learning
    name: Continuous Learning
    tier: Basic
    classification: Occupational Trait
    description: Has a thirst for knowledge and is committed to lifelong learning.
    desc: Has a thirst for knowledge and is committed to lifelong learning.
    mechanic: >-
      Roll all Learning and Study Checks at Advantage** (+1d10, keep highest 2
      dice; 1.07.Mechanics.Learning).
    mechanics: >-
      Roll all Learning and Study Checks at Advantage** (+1d10, keep highest 2
      dice; 1.07.Mechanics.Learning).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-critical-thinking
    name: Critical Thinking
    tier: Basic
    classification: Occupational Trait
    description: Possesses strong critical thinking skills.
    desc: Possesses strong critical thinking skills.
    mechanic: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP may ever be spent on
      Metaphysics per LAW-20**).
    mechanics: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP may ever be spent on
      Metaphysics per LAW-20**).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-ethical-conduct
    name: Ethical Conduct
    tier: Basic
    classification: Occupational Trait
    description: Adheres to ethical standards in research and work.
    desc: Adheres to ethical standards in research and work.
    mechanic: >-
      +2 bonus to Social Manipulation checks when advocating an ethical,
      transparent, or evidence-backed position** (1.07.Social.Manipulation).
    mechanics: >-
      +2 bonus to Social Manipulation checks when advocating an ethical,
      transparent, or evidence-backed position** (1.07.Social.Manipulation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-metacognition
    name: Metacognition
    tier: Basic
    classification: Occupational Trait
    description: Aware of own cognitive abilities and strategies.
    desc: Aware of own cognitive abilities and strategies.
    mechanic: >-
      +1 bonus to Reason (Intellect) checks and +1 bonus to Willpower (Wisdom)
      checks and Saving Throws* (1.01.Attributes; obeys Cross-Pillar
      Non-Stacking with identical +1 Reason or +1 Willpower background traits*).
    mechanics: >-
      +1 bonus to Reason (Intellect) checks and +1 bonus to Willpower (Wisdom)
      checks and Saving Throws* (1.01.Attributes; obeys Cross-Pillar
      Non-Stacking with identical +1 Reason or +1 Willpower background traits*).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-patience
    name: Patience
    tier: Basic
    classification: Occupational Trait
    description: Understands that scientific research and discovery often require patience.
    desc: Understands that scientific research and discovery often require patience.
    mechanic: >-
      Grants an additional +1 bonus per invested stage of time on Meticulous
      Skill Checks** (1.07.Mechanics.TimeAndFocus).
    mechanics: >-
      Grants an additional +1 bonus per invested stage of time on Meticulous
      Skill Checks** (1.07.Mechanics.TimeAndFocus).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-problem-solving
    name: Problem-Solving
    tier: Basic
    classification: Occupational Trait
    description: Adept at identifying and solving problems.
    desc: Adept at identifying and solving problems.
    mechanic: >-
      Once per day (recharging on a Full Rest), may reroll one failed or
      suboptimal Mental Skill Check** (Academics, Knowledge, Vocation, or
      1.07.Mental.Core).
    mechanics: >-
      Once per day (recharging on a Full Rest), may reroll one failed or
      suboptimal Mental Skill Check** (Academics, Knowledge, Vocation, or
      1.07.Mental.Core).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-technological-innovation
    name: Technological Innovation
    tier: Basic
    classification: Occupational Trait
    description: 'Able to create, adapt, and improve technology in novel ways.'
    desc: 'Able to create, adapt, and improve technology in novel ways.'
    mechanic: >-
      Roll Technology (INT + WIS Perception Base) checks made to
      invent, adapt, or analyze technology at Advantage* (+1d10, keep highest 2
      dice; 1.07.Mental.Knowledge.N_T; physical Synthetic/Vehicle Structure
      Point repair still requires Vocation [Engineer] Rank 6+ per LAW-12*).
    mechanics: >-
      Roll Technology (INT + WIS Perception Base) checks made to
      invent, adapt, or analyze technology at Advantage* (+1d10, keep highest 2
      dice; 1.07.Mental.Knowledge.N_T; physical Synthetic/Vehicle Structure
      Point repair still requires Vocation [Engineer] Rank 6+ per LAW-12*).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
recommended_features: &ref_1
  - Skill Features
  - Biotechnologist
  - Educated
  - Investigator
  - Linguist
  - Logical
  - Researcher
  - Scholar
  - Eidetic Memory
  - Well Informed
  - Insightful Reason
features: *ref_1
recommended_species:
  - Sigal
  - Alterian
  - Nian Human
  - Intellect Construct (Pure AI)
  - Android
  - Tozen
  - Human (Base)
  - Eidolon (Aetherion Specialist)
  - Manelli (Cerebral Expression)
  - Davae (Gen-E)
  - Impyrium Regi (Gen-E)
  - Danai (Davae Hybrid)
  - Kheen Human
  - Varen (Gatekeeper)
  - Syndess (Pilot Expression)
  - Kizin
  - Mondi
  - Ila (Progenitor Archon)
  - U’Nonn (Progenitor Sovereign)
  - Sefalin
  - Tenen (Sha’nor Spectral)
  - Aetherion (Progenitor Construct)
recommended_factions:
  - The Ascendancy
  - Technological Faction Template
  - The Alterian Enclave
  - Aeld Providence
  - Sentient Intelligence Faction Template
  - The Mekan Collective
  - Dracon Dynasty
  - Draconian Order
  - The Entari Combine
  - Impyrium Dominion
  - Kitin Collective (The Star Hive)
  - Radiant Impyrium
  - Cosmic Horror Faction Template
  - Environmental Faction Template
  - Genetic Engineering Faction Template
  - Interstellar Diplomats Faction Template
  - Political Faction Template
  - Religious Cult Faction Template
  - Space Exploration Faction Template
  - Space Religion Faction Template
  - Supernatural Faction Template
recommended_origins:
  - Research
  - Enlightened
  - Urban
keywords: >-
  academic-archive, peer-review, library-stacks, ancient-scrolls, data-crystal,
  research-fellow, epistemological, historiography, dissertation, antiquarian,
  field-notes, paleontology, theoretical-framework, scholarly-symposium
negative_keywords: >-
  willful-ignorance, superstitious-fear, book-burning, illiterate-thug,
  mindless-violence, anti-intellectual-dogma, reckless-brawling,
  unverified-rumor
description: >-
  The complete academic research, empirical xenology, astrophysics, deep-archive
  historiography, cryptolinguistics, and theoretical science career module for
  10. Scholar (Base WS 3) in Tangent SF RP, uniting 100% of dual-archive career
  lore, the 5-Hub Grand Archives, Collegiums & Research Laboratories Gazetteer,
  20-SP Academics + All 20 Knowledge Skills + Vocation (Researcher, Archivist,
  Alchemist) Professional Skill rules, Dual-Access Recommended Features (100%
  Skill Features + 10 Curated Signature 1.08 Features), 12 Playable Career
  Archetypes + 4 Layer-1 Persona Seeds, 14 Unified Occupational Traits (4
  Universal + 10 Specialized), a deterministic 6-Row CR 12–34 EUFT Research,
  Assay & Archival Laboratory Kit Table, and the 11-Polity Composable Layer-1 +
  Layer-2 HI-FI CHROMA Character Visual Matrix.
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

# ***1.06.10. OCCUPATION***

## ***SCHOLAR (BASE WS 3\)***

* **Queue ID and Roster Classification:** **Q-182 — BACKGROUND MODULE — CLEAN EDITION** (Playable Occupation `10` of `13` in [operator/occupations/](https://drive.google.com/drive/folders/1uR5yP70lOAPrCYZit442Dw5-wju4DANc) within the `309` Active Native Google Documents of [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** `Tangent SFRP v1.0/operator/occupations/1.06.Scholar`  
* **Breadcrumb and Symmetrical Background Authority (`LAW-01` through `LAW-43`):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (`Q-001`), standalone aesthetic engine [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`00.03`), [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (`Q-004`), [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) (`Q-007`), [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) (`Q-009`), [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) (`Q-011`), adjacent background hubs [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) (`Q-117`) and [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (`Q-160`), and parent career hub [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) (`Q-172`). Every Operator receives **60 Background Skill Ranks** at `0 CP` (`20 SR` Faction \+ `20 SR` Origin \+ `20 SR` Occupation; `Rank 11` Base Skill Creation Cap, `Rank 6+` Spec prerequisite per `LAW-05`, **\+1 WS per 5-Rank practiced Vocation stage** across Stages `1–6`, and **2 x Personal ML starting cap on Metafocus Discipline Focus Skills** per `LAW-15`), **6 Free Background Traits** at `0 CP` (`2` Faction \+ `2` Origin \+ `2` Occupation; `+1 CP / 1 AP` per extra trait, governed by Cross-Pillar Non-Stacking and **Max \+2 WS total** across all Background Traits per `LAW-04`), and Dual-Access Recommended Features (`-1 CP` discount to `2 CP`, minimum `1 CP` floor per `RIP-006`). Enforces `2d10` Defender Wins All Ties, `Base Score - 10` fumble, & `0` Vitality-to-Health critical bypass (`LAW-06`, `LAW-10`), `AP` \= Award Points vs. `MP` \= Matrix Points & Weapon Penetration (`LAW-02`), Cross-Domain Diminishing Returns Armor DR (`LAW-03`), **Vocation (Engineer) Rank 6+ Synthetic/Vehicle Structure Point repair** (`CR = 15 + Area Structure Damage` per `LAW-12`), **LAW-44 WIS Perception Track** (`LAW-44`), **0 KP Essence-only Metaphysics** (`LAW-20`), **CR 15 Medicine trauma stabilization** (`LAW-21`), mandatory EUFT `Ꞓ / WS` hardware cost on all augmentations (`LAW-13`), Personal **TL 3 / ML 3 at 0 CP** baseline (`LAW-32`, `LAW-34`, `LAW-35`), and strict `27`\-Vocation vs. `Knowledge (with standalone Medicine & Technology)` skill taxonomy (`LAW-43`).  
* **Archive Provenance:** Synthesized `100%` unabridged from Source A ([1.06.Scholar.md](https://drive.google.com/file/d/1sk0tmAMrTXRSu5wNzz1XNSNyK6NJccT1/view)) and Source B ([1.06 OCCUPATION \- SCHOLAR](https://docs.google.com/document/d/1wor-rRrwGdnna4zaWawyugJIlbLIhiEXWeVG_iEAwRA/edit) & [1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit)), with resolved Stage-2 discrepancies archived in [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) and indexed in [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Focus Statement:** The complete academic research, empirical xenology, astrophysics, deep-archive historiography, cryptolinguistics, and theoretical science career module for **10\. Scholar (`Base WS 3`)** in **Tangent SF RP**, uniting `100%` of dual-archive career lore, the `5`\-Hub Grand Archives, Collegiums & Research Laboratories Gazetteer, `20-SR` `Academics` \+ All `Knowledge Skills + standalone Medicine & Technology` \+ `Vocation (Researcher, Archivist, Alchemist)` Professional Skill rules, Dual-Access Recommended Features (`100%` `Skill Features` \+ `10` Curated Signature `1.08` Features), `12` Playable Career Archetypes \+ `4` Layer-1 Persona Seeds, `14` Unified Occupational Traits (`4` Universal \+ `10` Specialized), a deterministic `6`\-Row `CR 12–34` EUFT Research, Assay & Archival Laboratory Kit Table, and the `11`\-Polity Composable Layer-1 \+ Layer-2 `Tri-Modal HI-FI` Character Visual Matrix.

## ***PART I — ALIGNMENT AND SUMMARY MATRIX***

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Career Lore, Grand Archives Gazetteer, Skills, Features & Archetypes** | Source A ([1.06.Scholar.md](https://drive.google.com/file/d/1sk0tmAMrTXRSu5wNzz1XNSNyK6NJccT1/view)) \+ Source B ([1.06 OCCUPATION \- SCHOLAR](https://docs.google.com/document/d/1wor-rRrwGdnna4zaWawyugJIlbLIhiEXWeVG_iEAwRA/edit)) \+ [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **Base WS 3** (`23 Ꞓ` academic stipend baseline); `20 SR` Professional Skills (`Academics`, `all Knowledge Skills, standalone Medicine & Technology`, & `Vocation [Researcher, Archivist, Alchemist]` to `Rank 11` per `LAW-15`, `LAW-21`, `LAW-43`, & `LAW-44`); Dual-Access `-1 CP` Features (`RIP-006`) | Establishes scholarly & empirical science identity, `5` canonical Grand Archives & Collegiums, `100%` `Skill Features` \+ `10` Curated `1.08` Features, and `12` Career Tracks \+ `4` Layer-1 Persona Seeds. |
| **Part III — Unified 14-Trait Catalog & EUFT Research / Assay / Archival Kit** | Source A (`4` Universal \+ `10` Specialized) \+ Source B ([1.06 OCCUPATION \- SCHOLAR](https://docs.google.com/document/d/1wor-rRrwGdnna4zaWawyugJIlbLIhiEXWeVG_iEAwRA/edit)) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (`LAW-03`, `LAW-04`, `LAW-12`, `LAW-13`, `LAW-17`, `LAW-19`, `LAW-20`, `LAW-43`) | Select **2 Free Occupational Traits** (`0 CP`) from **14 Unified Options**; `+1 CP / 1 AP` per Extra Trait; `LAW-44 WIS Perception Track` *Attention to Detail* & *Technological Innovation*, `LAW-19` `+1 Max KP` *Critical Thinking*, & `LAW-04` Max `+2 WS` Cap | Preserves `100%` of Source A and Source B Scholar traits sequentially (`1`–`14`) with zero double-printing alongside deterministic `CR 12–34` EUFT spectrometers, memory-crystal lecterns, `DR 3` survey coats, assay benches, eidetic co-processors, and archival vault modules. |
| **Part IV — Composable Layer-1 \+ Layer-2 Tri-Modal HI-FI Matrix (11 Polities)** | Source B ([1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit) — `10. SCHOLAR`) \+ Source A (*Manelli* Genetic Archivist) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`LAW-36`–`LAW-43`) | **11 Major Polities** (`10` Core Factions \+ [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) Composable Layer-1 (`[CONTENT PROMPT]`) \+ Layer-2 (`[GUIDANCE PROMPT]`) Profiles | Pure Tangent academic & scientific silhouettes, secular [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) Master Keeper of the Grand Archive, [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) *Psycholith* Research Science Fellow, zero-organic [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) *Consensus Archival Logic-Node*, and *Manelli* Archivists paired with `00.03`. |

## ***PART II — SOCIOLOGICAL CAREER PROFILE, GRAND ARCHIVES GAZETTEER, PROFESSIONAL SKILLS, RECOMMENDED FEATURES AND PLAYABLE ARCHETYPES***

### ***1\. SOCIOLOGICAL CAREER LORE, OPERATIONAL IDENTITY AND GRAND ARCHIVES GAZETTEER***

* **Occupation Designation:** **10\. Scholar** (`Q-182` — Academic Research, Xenology, Astrophysics, Historiography, Archaeology, Cryptolinguistics, and Theoretical Science)  
* **EUFT Base Wealth Score:** **Base WS 3** (`23 Ꞓ` \= `Base 0 [10 Ꞓ] x 2.30` unadorned university fellowship, museum curatorial stipend, or expeditionary research grant baseline under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit); combines with Origin WS Mod, Faction WS Mod, **\+1 WS per 5-Rank practiced Vocation stage** across Stages `1–6` per `LAW-15`, and Background Trait adjustments up to the global **Max \+2 WS Background Trait Cap** per `LAW-04`)  
* **Sociological Career Overview (`LAW-27` Verbatim Restoration):**  
  * A Scholar is a character who specializes in academic pursuits, research, and study. They possess a comprehensive education in a range of scientific skills. They are often well-read and have a deep understanding of various subjects. Scholars are typically curious and inquisitive, and they enjoy learning new things. They are also often creative and innovative, and they are able to think outside the box. Scholars can be found in a variety of settings, including universities, libraries, and research labs. Overall, scholars are intelligent, curious, and dedicated individuals who play an important role in society by advancing knowledge and understanding.  
  * Across grand planetary archives, corporate R\&D institutes, Aether collegiums, museum collections, and frontier xeno-survey camps, Scholars decode forgotten histories, analyze alien ecosystems, and model complex anomalies that puzzle laypeople and field operatives alike.  
* **Canonical Exemplar Grand Archives, Collegiums and Research Laboratories (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)**):**  
  * **Aurelia Vaulted Grand Archive & Ascendancy Psycholith Institutes (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **&** [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit)**):** Secular stone rotundas (`LAW-37`) where Master Keepers index concentric rings of hovering cyan memory-crystals, contrasted with spotless curvilinear *Psycholith* laboratories (`LAW-40`) where Ascendancy Science Fellows model volumetric genome helices.  
  * **Alterian High Collegium Conservatories (**[1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit)**):** Sunlit crystal lecture halls where [1.03.Aeld.Alterian (Celestine)](https://docs.google.com/document/d/1mb92HVgtL3Ssl_gdeRhdQ7AblfDp20NZDhKM1UFqEsI/edit) Collegium Chairs trace multi-dimensional Aether-field equations across suspended holographic lattices.  
  * **Premius Quantitative Modeling Domes & Entari Xeno-Antiquities Museums (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) **&** [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit)**):** Secular Syndicate neural-cabled telemetry hemispheres (`LAW-37`) and climate-sealed Combine museum galleries (`LAW-39`) curating pre-stellar xeno-artifacts.  
  * **Copia Sub-Level Synthesis Labs & Outworld Fissure Survey Camps (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) **&** [1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit)**):** Tile-lined `TL 3` street-chemistry basements (`LAW-35`) and rugged rim geological trenches where Field-Planetologists sample steaming mineral veins.  
  * **Mekan Zero-Entropy Data-Vaults & Manelli Proto-Flux Genomatrices (**[1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) **&** [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)**):** Towering zero-organic Consensus server-columns indexing crystalline optical cartridges (`LAW-39`) and Star-Hive bio-sanctums where [1.03.Kitin.Manelli](https://docs.google.com/document/d/1HiCjPprZmtlP1D2eCzyLqG9vO8YfpuiAdgEmest5uu8/edit) Genetic Archivists decode ancestral memory-chains.

## ***2\. CANONICAL PROFESSIONAL SKILLS (20 SKILL RANKS ALLOCATION AT 0 CP — RANK 11 CREATION CAP, LAW-05, LAW-15, LAW-21, LAW-43 & LAW-44 GOVERNANCE)***

Operators selecting **Scholar** receive **20 Skill Ranks (SR)** at `0 CP` to distribute across standalone Core Mental Skill **Academics**, **All Knowledge Skills \+ standalone Medicine & Technology**, and **Vocation (Researcher, Archivist, Alchemist)** (`1 SR = 1 Skill Rank`; `Rank 11` Base Skill Creation Cap across combined background and customization points, `Rank 6` Trained recommended operational baseline):

1.   
2. 

| Eligible Professional Skill | Governing Base & Creation Cap | Academic, Scientific & Archival Application (LAW-43) |
| :---- | :---- | :---- |
| **Academics (Core Mental Skill)** ([1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)) | **Intellect (INT)** \| **Rank 11 Cap** | Formal research methodology, bibliographic indexing, statistical analysis, peer-review synthesis, and pedagogy across any scholarly institution. |
| **All Knowledge Skills \+ Standalone Medicine & Technology** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit) & [1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | **Intellect (INT) (standalone Medicine \= INT; standalone Technology \= LAW-44 WIS Perception Track)** \| **Rank 11 Cap** | Complete theoretical mastery across `Appraisal`, `Astronomy`, `Biology` (genetics/xenobiology), `Business`, `Chemistry`, `Culture` (incl. law/archaeology), `Engineering` (theoretical structural/systems science), `Geography` (planetology), `History`, `Language`, `Logistics`, `Metaphysics`, `Navigation`, `Nobility`, `Philosophy` (cosmology), `Physics`, `Survival`, and `Trade`, alongside standalone Core Mental skills separate from Knowledge branches: `Medicine` (`CR 15` trauma stabilization & `2x` Long-Term Care per `LAW-10` & `LAW-21`) and `Technology` (`LAW-44`). |
| **Vocation (Researcher, Archivist, Alchemist)** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) | **INT or WIS** \| **Rank 11 Cap** (**\+1 WS per 5-Rank practiced stage** across Stages `1–6` per `LAW-15`) | Practiced laboratory experimentation and field-grant administration (`Vocation [Researcher]`), vault curation and relic conservation (`Vocation [Archivist]`), and reagent/compound synthesis (`Vocation [Alchemist]`) per `LAW-43`. |

3. **Specializations, Hands-On Engineering Boundary & Psionicology Caps (`LAW-05`, `LAW-12`, `LAW-15`, `LAW-20`, `LAW-43`):** Purchasing any `1-SR` Skill Specialization (`Ranks 1–10`, [1.07.Mechanics.Specialization](https://docs.google.com/document/d/17eBeZumKO-iLADA-ULiT74NWRQMXr96pq2kdTDK1afM/edit)) — such as *Pre-Collapse Epigraphy*, *Genomic Sequencing*, *Singularity Astrophysics*, or *Xeno-Ecology* — requires **Base Skill Rank 6+** in the parent skill. Per **`LAW-43`** and **`LAW-12`**, theoretical `Knowledge (Engineering / Biology) and Technology` analyzes designs and schematics, whereas hands-on hardware fabrication and **Vocation (Engineer) Rank 6+ Synthetic/Vehicle Structure Point repair** (`CR = 15 + Area Structure Damage`) reside in `Vocation (Engineer, Cyberneticist, Biotechnologist, Mechanic)` via [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit), *Background*, or `70-CP` customization. *Psionicologists* who take *Awakened* to practice [4.00.Mental](https://docs.google.com/document/d/1HjcBpX83gSPxpQHwMsAXhyf8v8q6w2zBq7dG39CqFd0/edit) obey the **2 x Personal ML starting Focus cap** (`LAW-15`) and **0 KP Essence-only Metaphysics** (`LAW-20`).

### ***3\. DUAL-ACCESS RECOMMENDED FEATURES (`-1 CP` DISCOUNT: `2 CP` INSTEAD OF `3 CP`, MIN `1 CP` FLOOR — `RIP-006`)***

Per **`LAW-04`** and **`RIP-006`** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) Sec. III), selecting **Scholar** (as Primary Occupation, or Secondary Occupation via *Background*) grants **`-1 CP` Recommended Feature discount eligibility** (`2 CP` instead of `3 CP`, stacking with Species, Faction, and Origin discounts down to a **`1 CP` minimum floor**) across **100% of [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) and [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit)PLUS** the **`10` Curated Signature Scholar Features** below:

| Recommended Feature | Compendium Module | Discounted Cost | Academic, Laboratory & Archival Synergy |
| :---- | :---- | :---- | :---- |
| **All Skill Features (Full Category)** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) & [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Complete category access across scientific analysis, polyglot translation, archival research, and interdisciplinary study. |
| **Biotechnologist** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Core synergy for *Geneticists*, *Xenology Experts*, and *Cybernetics Experts* working with living tissues and wetware. |
| **Educated** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Elevates broad `Academics` and multi-branch `Knowledge` checks across theoretical disciplines. |
| **Investigator** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Sharpens forensic deduction, ruin excavation, and anomaly reconstruction for *Archaeologists* and field scientists. |
| **Linguist** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Accelerates dead-script decipherment and alien grammar parsing for *Philologists / Cryptolinguists*. |
| **Logical** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Reinforces mathematical modeling, `Physics`, `Astronomy`, and formal deductive rigor. |
| **Researcher** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Boosts `Academics` and `Vocation (Researcher / Archivist)` deep-archive queries and laboratory trials. |
| **Scholar** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Signature capstone mastery across specialized `Knowledge` fields and peer-reviewed treatises. |
| **Eidetic Memory***(Cross-Category Staple)* | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Grants total recall of read texts, star-charts, glyphs, and experimental datasets without external slates. |
| **Well Informed***(Cross-Category Staple)* | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Provides immediate baseline recall checks on obscure organizations, worlds, and historical mysteries. |
| **Insightful Reason***(Cross-Category Staple)* | [1.08.AbilityFeatures](https://docs.google.com/document/d/1A_Bnm1ysgoS7iDRv2WN9QmZKe-SZORuzn57ENEYg-QY/edit) | `2 CP` (min `1 CP`) | Unites `Intellect` and `Wisdom` analytical clarity when interpreting alien motives or anomalous phenomena. |

### ***4\. PLAYABLE SCHOLAR CAREER ARCHETYPES (ALL `12` CANONICAL SPECIALIZATIONS) AND LAYER-1 PERSONA SEEDS***

Uniting `100%` of Source A ([1.06.Scholar.md](https://drive.google.com/file/d/1sk0tmAMrTXRSu5wNzz1XNSNyK6NJccT1/view)), Source B ([1.06 OCCUPATION \- SCHOLAR](https://docs.google.com/document/d/1wor-rRrwGdnna4zaWawyugJIlbLIhiEXWeVG_iEAwRA/edit)), and live Compendium career descriptions without omission (**`LAW-27`**), mapped to Optional **`80-CP`** Suggested Archetype Guidance Packages ([**1.02 ARCHETYPES**](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit), **`LAW-58`**):

4. **Xenology Expert:** Specialists in alien biology, behavior, and comparative xeno-sociology who advise first-contact teams and frontier expeditions — pairs with `#95 The Xenologist` and `#100 The Xeno-Surveyor` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Knowledge (Biology / Culture)`, and *Educated*.  
5. **Geneticist:** Researchers in genomic sequencing, cloning lineages, mutagenic adaptation, and biomorphic strain engineering — pairs with `#80 The Geneticist` and `#97 The Biologist` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Knowledge (Biology)`, and *Biotechnologist*.  
6. **Philologist / Cryptolinguist (`Knowledge [Language]` Specialist):** Philologists, cryptolinguists, and dead-tongue translators who decipher ancient inscriptions and alien communication protocols — pairs with `#99 The Linguist` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Knowledge (Language)`, and *Linguist*.  
7. **Historian:** Chroniclers of dynastic lineages, pre-Collapse empires, and interstellar wars whose archival command uncovers forgotten treaties and lost coordinates — pairs with `#83 The Archivist` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)) and `#60 The Chronicler` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)), `Knowledge (History)`, and `Vocation (Archivist)`.  
8. **Astrophysicist:** Investigators of stellar phenomena, gravity wells, jump-gate singularities, and anomalous radiation signatures — pairs with `#79 The Astromancer` and `#96 The Theoretician` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Knowledge (Astronomy / Physics)`, and *Logical*.  
9. **Cybernetics Expert:** Theoretical neuro-engineers studying brain-machine integration, synthetic sensory pathways, and wetware compatibility — pairs with `#88 The Cyberneticist` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Technology and Medicine`, and *Technological Innovation*.  
10. **Planetologist:** Field and orbital scientists analyzing planetary geology, atmospheric chemistry, biospheric stability, and terraforming viability — pairs with `#91 The Planetologist` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Knowledge (Geography / Chemistry)`, and *Attention to Detail*.  
11. **Psionicologist:** Researchers of metaphysical resonance, neural psi-pathways, Aetherite conductivity, and Awakened cognitive phenomena (*Awakened* \+ `2 x Personal ML` starting Focus cap per `LAW-15` when practicing) — pairs with `#85 The Academic` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)) and `#65 The Mystic` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)), `Knowledge (Metaphysics)`, and *Metacognition*.  
12. **Roboticist:** Academic designers of heuristic algorithms, synthetic cognition, and autonomous mechanical kinematics — pairs with `#92 The Roboticist` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Knowledge (Engineering) and Technology`, and *Problem-Solving*.  
13. **Scientist:** Interdisciplinary laboratory investigators grounded in chemistry, physics, biology, and empirical experimental method — pairs with `#85 The Academic` and `#96 The Theoretician` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Vocation (Researcher / Alchemist)`, and *Patience*.  
14. **Archaeologist:** Ruin-excavators and relic scholars who brave ancient tombs, precursor vaults, and dead worlds to recover material history intact — pairs with `#77 The Relic Hunter` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Knowledge (History / Appraisal)`, and *Investigator*.  
15. **Cosmologist:** Philosophers and high-energy theorists mapping the macro-structure of reality, dimensional planes, and cosmic origins — pairs with `#75 The Philosopher` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)) and `#96 The Theoretician` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Knowledge (Philosophy / Astronomy)`, and *Critical Thinking*.  
* **Composable Layer-1 (`[CONTENT PROMPT]`) Scholar Persona Seeds (`LAW-42`):**  
  * **Aurelia Grand Archive Crystal-Keeper (`LAW-37`):** Venerable [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) Historian (`#83 The Archivist`) in slate-grey curatorial vestments standing at a brass index-lectern inside a vaulted stone rotunda while concentric rings of glowing cyan memory-crystals orbit at shoulder height.  
  * **Ascendancy Psycholith Genome Fellow (`LAW-40`):** Composed [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) Geneticist (`#80 The Geneticist`) in a spotless cobalt-and-white tunic examining a rotating ten-foot volumetric triple-helix projection with a handheld multi-band assay scanner inside a curvilinear *Psycholith* laboratory.  
  * **Outworld Fissure Field-Planetologist:** Mud-streaked [1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) Planetologist (`#91 The Planetologist`) kneeling in khaki survey gear at the rim of a steaming basalt fissure, holding a glowing teal mineral core-sample up to a pocket optical spectrometer.  
  * **Manelli Genomatrix Savant:** Focused [1.03.Kitin.Manelli](https://docs.google.com/document/d/1HiCjPprZmtlP1D2eCzyLqG9vO8YfpuiAdgEmest5uu8/edit) Xenology Expert (`#95 The Xenologist`, [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) communing with a suspended sphere of emerald Proto-Flux as synaptic cyan genetic memory-strands spiral around glossy obsidian forelimbs.

# ***PART III — UNIFIED `14`\-TRAIT CATALOG (`4` UNIVERSAL \+ `10` SPECIALIZED) AND EUFT RESEARCH, ASSAY & ARCHIVAL LABORATORY KIT***

## ***1\. UNIFIED SCHOLAR OCCUPATIONAL TRAITS (SELECT 2 FREE AT 0 CP \| `+1 CP / 1 AP` PER EXTRA TRAIT)***

Every **Scholar** selects **2 Free Occupational Traits at** `0 CP` from the `14` unified options below (`1–4` Universal Common Traits and `5–14` Specialized Scholar Traits, preserving `100%` of Source A and Source B prose without duplicate tables per `LAW-27`), and may purchase additional traits at **`1 CP` each** during creation or **`1 AP` each** in play. All selections obey the **Cross-Pillar Non-Stacking Same-Bonus Guardrail** and the **Maximum `+2 WS` Background Trait Cap** (`LAW-04`):

### ***UNIVERSAL COMMON OCCUPATIONAL TRAITS (1–4)***

16. **Background (Secondary Occupation Access):**  
    * **Unabridged Career Description:** Prior hands-on career as a field scout, medical specialist, mystic adept, or corporate analyst before entering full-time scholarship.  
    * **Canonical Mechanical Benefit:Gain `1` Occupational Trait from a chosen Secondary Occupation** (and unlock that Secondary Occupation's trait roster and Curated Recommended Features at `-1 CP` for subsequent `1-CP / 1-AP` customization; does not grant a second `20-SR pool` or second `Base WS`). May be taken multiple times, selecting a different trait each time.  
17. **Trade Tools (Universal):**  
    * **Unabridged Career Description:** Portable multi-spectral spectrometers, encrypted memory-crystal libraries, geological assay kits, or mobile lab benches.  
    * **Canonical Mechanical Benefit:`+2` Equipment bonus** for occupational gear requisition and job-specific scientific, archival, or analytical tool checks ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit)).  
18. **High Pay (Universal — `LAW-04` Bound):**  
    * **Unabridged Career Description:** Endowed collegium chair, corporate chief-scientist retainer, or lucrative private-collector research grant.  
    * **Canonical Mechanical Benefit (`LAW-04`):`+2` Starting Wealth Score (`WS`) bonus***(subject to the global **Max \+2 WS Background Trait Cap** across all Faction, Origin, and Occupation Traits combined; further starting Wealth increases use* `Benefit [Wealth]` *in* [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) *or EUFT CP-to-WS tiers in* [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)*)*.  
19. **Professionalism (Universal):**  
    * **Unabridged Career Description:** Peer-reviewed renown across interstellar academies, museum boards, and scientific directorates.  
    * **Canonical Mechanical Benefit:`+2` Reputation bonus** within relevant academic, research, curatorial, or archival institutions.

### ***SPECIALIZED SCHOLAR CAREER TRAITS (5–14)***

20. **Adaptability (Source A & Source B):**  
    * **Unabridged Career Description:** Open to new ideas, willing to learn and adapt.  
    * **Canonical Mechanical Benefit:`+2` bonus to one specific Skill Check; may reassign the chosen Skill daily after a Full Rest.**  
21. **Attention to Detail (Source A, Source B & `Q-172` Hub — `LAW-44` Bound):**  
    * **Unabridged Career Description:** Meticulous in observations, measurements, and data analysis.  
    * **Canonical Mechanical Benefit (`LAW-44`):`+2` bonus to `Alertness` (`LAW-44 WIS Perception Track: WIS + Skill Rank + INT bonus/penalty`) checks** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) & [1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)).  
22. **Collaboration (Source A & Source B):**  
    * **Unabridged Career Description:** Able to effectively communicate and work with colleagues.  
    * **Canonical Mechanical Benefit:Grants an additional `+1` to Aid Another bonuses** granted to allies on cooperative checks ([1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)).  
23. **Continuous Learning (Source A, Source B & `Q-172` Hub):**  
    * **Unabridged Career Description:** Has a thirst for knowledge and is committed to lifelong learning.  
    * **Canonical Mechanical Benefit:Roll all Learning and Study Checks at Advantage** (`+1d10`, keep highest `2` dice; [1.07.Mechanics.Learning](https://docs.google.com/document/d/1SwyIvn0Hs_HhRUtWe_MAoVPC6m6CpDp-3gJ7dbMBdDw/edit)).  
24. **Critical Thinking (Source A, Source B & `Q-172` Hub — `LAW-19` & `LAW-20` Bound):**  
    * **Unabridged Career Description:** Possesses strong critical thinking skills.  
    * **Canonical Mechanical Benefit (`LAW-19` & `LAW-20`):Permanently increases Maximum Karma Pool (`Max KP`) by `+1`** above `Base 3 + max(0, Sum of 6 Attributes)` ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); ***0 KP may ever be spent on Metaphysics per LAW-20***).  
25. **Ethical Conduct (Source A, Source B & `Q-172` Hub):**  
    * **Unabridged Career Description:** Adheres to ethical standards in research and work.  
    * **Canonical Mechanical Benefit:`+2` bonus to `Social Manipulation` checks when advocating an ethical, transparent, or evidence-backed position** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)).  
26. **Metacognition (Source A, Source B & `Q-172` Hub — `LAW-04` Bound):**  
    * **Unabridged Career Description:** Aware of own cognitive abilities and strategies.  
    * **Canonical Mechanical Benefit (`LAW-04`):`+1` bonus to `Reason (Intellect)` checks and `+1` bonus to `Willpower (Wisdom)` checks and Saving Throws** ([1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit); *obeys Cross-Pillar Non-Stacking with identical `+1 Reason` or `+1 Willpower` background traits*).  
27. **Patience (Source A, Source B & `Q-172` Hub):**  
    * **Unabridged Career Description:** Understands that scientific research and discovery often require patience.  
    * **Canonical Mechanical Benefit:Grants an additional `+1` bonus per invested stage of time on Meticulous Skill Checks** ([1.07.Mechanics.TimeAndFocus](https://docs.google.com/document/d/1roCsGGlpQGo-Czpxv8SzjRZ_WXnmuQdF8Kut58QU3nM/edit)).  
28. **Problem-Solving (Source A & Source B):**  
    * **Unabridged Career Description:** Adept at identifying and solving problems.  
    * **Canonical Mechanical Benefit:Once per day (recharging on a Full Rest), may reroll one failed or suboptimal Mental Skill Check** (`Academics`, `Knowledge`, `Vocation`, or [1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)).  
29. **Technological Innovation (Source A, Source B & `Q-172` Hub — `LAW-12`, `LAW-43` & `LAW-44` Bound):**  
    * **Unabridged Career Description:** Able to create, adapt, and improve technology in novel ways.  
    * **Canonical Mechanical Benefit (`LAW-12`, `LAW-43`, `LAW-44`):Roll `Technology (LAW-44 WIS Perception Track)` checks made to invent, adapt, or analyze technology at Advantage** (`+1d10`, keep highest `2` dice; [1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit); *physical Synthetic/Vehicle Structure Point repair still requires `Vocation [Engineer] Rank 6+` per `LAW-12`*).

### ***2\. DETERMINISTIC EUFT RESEARCH, ASSAY AND ARCHIVAL LABORATORY KIT (`CR 12`–`CR 34` — `LAW-03`, `LAW-08`, `LAW-13`, `LAW-35`)***

Grounded in [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), [2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit), [2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit), [2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit), and [2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit) (`Item CR <= WS` auto-buys for `0` liquid `Ꞓ`; Clean Down-Tier `-1 TL` drops `-5 CR` & `75%` `Ꞓ` with `0` Flaw vs. Jury-Rigged `-5 CR` rolling `2d10` Unreliable on Nat `2–3` per `LAW-35`):

| Scientific / Archival Item & Category | Tech / Meta | Crafting CR | Exact EUFT Value | UDU, Armor Domain & Mechanical Utility (LAW-03, LAW-13, LAW-35) |
| :---- | :---- | :---- | :---- | :---- |
| **Handheld Multi-Band Field Spectrometer & Core-Sampler** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 12`** | **`280 Ꞓ`** | `1 Socket`; `Base 10 (160 Ꞓ) x 1.75 (+2 CR)`; pocket isotope scanner, optical hand-lens, and sterile geological/botanical sampling kit granting `+2` Masterwork Equipment bonus to field `Knowledge (Geography, Chemistry, Biology)` checks. |
| **Orbiting Crystalline Memory-Archive Lectern** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 17`** | **`1,120 Ꞓ`** | `2 Sockets`; `Base 15 (640 Ꞓ) x 1.75 (+2 CR)`; portable anti-grav data-crystal reader storing offline university lexicons, treaty corpora, and star-charts, granting `+2` Equipment support to `Academics`, `Knowledge (History / Language)`, and `Vocation (Archivist)`. |
| **Sealed Bio-Hazard & Ruin-Survey Expedition Coat** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | `TL 3` | **`CR 21`** | **`3,328 Ꞓ`** | `2 Sockets`; `Base 20 (2,560 Ꞓ) x 1.30 (+1 CR)`; **Wearable Domain DR 3** chemical-resistant field coat (`+1` Diminishing Returns bonus DR when layered across distinct domains per `LAW-03`) with twin-cartridge respirator granting `+2` Fortitude protection against lab vapors, spores, and tomb dust. |
| **Portable Triple-Helix & Isotope Assay Bench** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 4` | **`CR 25`** | **`10,240 Ꞓ`** | `4 Sockets`; `Base 25 (10,240 Ꞓ) x 1.00`; fold-out clean-room sequencer, Aether-resonance meter, and reagent centrifuge granting `+2` Equipment bonus to `Vocation (Researcher / Alchemist)` and `Knowledge (Biology, Physics, Metaphysics)` (`TL 3` Clean Down-Tier `CR 20` \= `2,560 Ꞓ` per `LAW-35`). |
| **Cranial Eidetic Co-Processor & Telemetry Shunt** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | `TL 4` | **`CR 29`** | **`30,720 Ꞓ`** | `2 Nodes` (`2 CP` Cybernetic Augmentation \+ mandatory `30,720 Ꞓ` / `WS 29` hardware cost per **`LAW-13`**); `Base 25 (10,240 Ꞓ) x 3.00 (+4 CR)`; direct neural data-jack and mathematical co-processor granting `+2` Equipment bonus to `Academics` and `Technology (LAW-44)`. |
| **Climate-Sealed Xenology & Archival Vault Laboratory** ([2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit)) | `TL 4` | **`CR 34`** | **`122,880 Ꞓ`** | `1 Module` (`20x20 ft` shipboard science bay or collegium vault, `2%` \= `2,457.6 Ꞓ` annual upkeep); `Base 30 (40,960 Ꞓ) x 3.00 (+4 CR)`; BSL-4 containment glovebox, volumetric holo-projector, and zero-entropy artifact vitrines granting `+3` Equipment support to all research and archival projects. |

## ***PART IV — COMPOSABLE LAYER-1 \+ LAYER-2 `TRI-MODAL HI-FI` CHARACTER VISUAL MATRIX (`11` POLITIES)***

### ***1\. MODULAR 3-LAYER `TRI-MODAL HI-FI` ASSEMBLY LINK (`LAW-36`–`LAW-42` / `00.03`)***

Per **`LAW-42` (`RIP-079`)**, all static rendering tokens, technical shot framing templates (**`FORM 1` through `FORM 6`**), and `NEGATIVE PROMPT` guardrails reside **exclusively** in standalone root authority [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) and are never duplicated here. Combine **(Layer 1\) `[CONTENT PROMPT]`** (`CONTEXT` persona, species anatomy from [1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit), vestments, and scientific/archival kit below) \+ **(Layer 2\) `[GUIDANCE PROMPT]`** (`STYLE`, `PALETTE`, and `ATMOSPHERE / TOKENS` below, plus optional habitat scenery from [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)) \+ **(Layer 3\) `[RENDERING PROMPT]`** (`1. MASTER`, `2. CLOSE-UP`, or `3. CHARACTER CONCEPT SHEET` in [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)).

* **Career Persona Spectrum:** Xenologist, Astrophysicist, Archival Historian, Geneticist. **Core Visual Focus:** Empirical Discovery, Deep Archives, Analytical Rigor.

### ***2\. UNABRIDGED `11`\-POLITY SCHOLAR CHARACTER PROFILES (`01`–`11`)***

30. **IMPYRIUM DOMINION (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **— Master Keeper of the Imperial Grand Archive, `LAW-36`, `LAW-37` & `LAW-40`):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** A Master Keeper of the Imperial Grand Archive surrounded by concentric rings of hovering blue memory-crystals inside a vaulted stone rotunda, meticulously indexing and preserving millennia-old dynastic records rather than chasing reckless novelty.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Monumental Imperial Vault-Archive, Classical Curatorial Reverence.  
    * **PALETTE:** Warm Vault Amber-Gold, Memory-Crystal Cyan-Blue, Archivist Slate-Grey Robes.  
    * **ATMOSPHERE / TOKENS:** Orbiting memory-crystals, index-lectern, vaulted hush, archival gravitas, deep antiquity.  
31. **SYNDICATE (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) **— Senior R\&D Quantitative Analyst, `LAW-36` & `LAW-37`):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** A Senior R\&D Quantitative Analyst in a crisp white lab-coat seated inside a wraparound hemisphere of curved blue telemetry monitors, cranial data-shunt cabled directly into live predictive modeling streams.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Corporate Quantitative Research, Neural-Linked Data Science.  
    * **PALETTE:** Monitor Telemetry Blue, Glass Specular Highlights, Clinical Coat White.  
    * **ATMOSPHERE / TOKENS:** Curved monitor array, sealed stimulant mug, streaming predictive matrices, laser-sharp focus.  
32. **DRACON DYNASTY (**[1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) **— Clan High Chronicler):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** A Clan High Chronicler seated at a carved oak scriptorium desk illuminating ancestral bloodline charters and star-maps into a heavy iron-clasped vellum tome surrounded by house heraldry.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Draconic Keep Scriptorium, Heraldic Lineage Historiography.  
    * **PALETTE:** Iron-Gall Ink Black, Warm Vellum Parchment, Tooled Oxblood Leather, Brass Candlelight.  
    * **ATMOSPHERE / TOKENS:** Clasped chronicle-tome, precision alloy stylus-pen, heraldic crests, quiet candlelight.  
33. **OUTWORLDS (**[1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) **— Frontier Field-Planetologist):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** A Frontier Field-Planetologist kneeling with mud-streaked kneepads at the rim of a steaming xeno-fissure, holding a crystalline core-sample up to a handheld pocket-spectrometer with a loaded specimen-pack strapped behind them.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Rugged Expeditionary Field-Science, Rim Geochemistry.  
    * **PALETTE:** Expedition Khaki, Fissure Mud Umber, Basalt Rock Grey, Mineral Vein Teal.  
    * **ATMOSPHERE / TOKENS:** Geological core-hammer, glowing mineral specimen, pocket optical loupe, weathered field-pack.  
34. **COALITION (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) **— Independent Sub-Level Biochem Synthesis Savant, `LAW-35`):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** An Independent Sub-Level Biochem Synthesis Savant working inside a cramped, tile-lined `TL 3` basement laboratory, wearing heavy chemical-splash goggles and a twin-cartridge respirator amid bubbling emerald distillation coils.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Underground Street-Lab Chemistry, Unlicensed Compound Synthesis.  
    * **PALETTE:** Fluorescent Reagent Green, Stained Lab-Coat Off-White, Caution Amber, Shadow Grey.  
    * **ATMOSPHERE / TOKENS:** Glass distillation coils, cartridge respirator, acrid vapor wisps, improvised precision.  
35. **AULURAN CLANS (**[1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit) **— Life-Weaver Botanist):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** An Auluran Life-Weaver Botanist cradling an unopened bioluminescent canopy orchid in gentle bare hands, recording symbiotic genome sequences onto a living leaf-slate in soft filtered grove light.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Symbiotic Canopy Xeno-Botany, Living-System Ecology.  
    * **PALETTE:** Luminous Orchid Rose-Pink, Deep Moss Green, Warm Dappled Canopy Gold.  
    * **ATMOSPHERE / TOKENS:** Glowing specimen blossom, crystal hand-lens, rich forest humus, reverent observation.  
36. **ALTERIAN ENCLAVE (**[1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) **— Collegium Chair, `LAW-36`):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** An Alterian Collegium Chair lecturing inside a sunlit crystal conservatory, tracing multi-dimensional Aether-field equations across a suspended holographic lattice with a slender resonance pointer in tailored scholar vestments.  
    * **STYLE (`[GUIDANCE PROMPT]`):** High Collegium Aether-Theory, Luminous Academic Instruction.  
    * **PALETTE:** Resonance Sapphire Blue, Luminous Equation White, Woven Slate-and-Gold Vestments.  
    * **ATMOSPHERE / TOKENS:** Resonance pointer-wand, rotating 3D field-diagram, floating lecture-slate, intellectual mastery.  
37. **IMPYRIUM ASCENDANCY (**[1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) **— Research Science Fellow, `LAW-36` & `LAW-40`):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** An Ascendancy Research Science Fellow in a clean cobalt-and-white tunic examining a rotating ten-foot volumetric triple-helix genome projection inside a spotless curvilinear *Psycholith* laboratory.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Clean Stellar-Age Research Institute, Collaborative Bio-Physics.  
    * **PALETTE:** Science Cobalt-Blue, Pristine Psycholith White, Helix Marker Crimson and Cyan.  
    * **ATMOSPHERE / TOKENS:** Volumetric helix hologram, handheld multi-band scanner, seamless lab architecture, calm curiosity.  
38. **ENTARI COMBINE (**[1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) **— Xeno-Antiquities Curator, `LAW-39`):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** A Combine Xeno-Antiquities Curator in a tailored museum conservator's suit examining an intricate pre-stellar xeno-sculpture beneath museum-grade spotlighting inside a climate-sealed gallery.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Cosmopolitan Museum Conservator, Xeno-Cultural Archival Study.  
    * **PALETTE:** Warm Gallery Track-Light, Ancient Relic Gold, Tailored Teal-Charcoal Suit.  
    * **ATMOSPHERE / TOKENS:** Pre-stellar xeno-artifact, archival cotton gloves, climate-controlled vitrine, scholarly appreciation.  
39. **MEKAN COLLECTIVE (**[1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) **— Consensus Archival Logic-Node, `LAW-39`):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** A Consensus Archival Logic-Node — a towering, zero-organic vaulted server-column fitted with high-speed multi-jointed manipulator arms indexing crystalline optical data-cartridges in silent, ceaseless mathematical order.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Zero-Organic Consensus Data-Vault, Autonomous Archival Indexing.  
    * **PALETTE:** Matte Server-Vault void black, Optical Cartridge Amber-Gold, Status LED Cyan.  
    * **ATMOSPHERE / TOKENS:** Crystalline data-cartridges, high-speed indexing arm, infinite vault stacks, zero-entropy order.  
40. **KITIN COLLECTIVE — THE STAR HIVE (**[1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit) **— Manelli Genetic Archivist):**  
    * **CONTEXT (`[CONTENT PROMPT]`):** A *Manelli* Genetic Archivist communing directly with a suspended sphere of emerald Proto-Flux, decoding ancestral genetic memory-chains and xeno-biological adaptation sequences in real time.  
    * **STYLE (`[GUIDANCE PROMPT]`):** Genomatrix Xenobiologist, Ancestral Genetic-Memory Savant.  
    * **PALETTE:** Proto-Flux Emerald Green, Synaptic Cyan, Glossy Obsidian Chitin, Hive-Amber.  
    * **ATMOSPHERE / TOKENS:** Suspended bio-holograms, luminous genetic memory strands, wetware data-scrolls, compound sensory pits.
