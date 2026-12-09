---
id: occupation-adept
v6_id: occupation_adept
queue_id: Q-173
name: Adept
category: occupations
field: Arcane & Psionic
base_ws: 4
starting_wealth: 4
wealth_modifier: Base WS 4
economic_context: >-
  Upper-tier consulting retainers, collegium fellowships, and monastic order
  stipends under 1.01.StartingWealthAndMeta and 2.00.WealthAndLiquidity;
  combines with Origin WS Mod, Faction WS Mod, +1 WS per 5-Rank practiced
  Vocation stage per LAW-15, and Background Trait adjustments up to the global
  Max +2 WS trait cap
overview: >-
  An adept is a person who has developed their skills and abilities to a high
  level in a particular area. This can be achieved through a combination of
  innate talent, training, and experience. Adepts may possess unique powers or
  abilities that set them apart from others in their field, making them valuable
  assets in various situations. These abilities could include mental abilities,
  arcane study, or some other source. Adepts are often sought after for their
  expertise and skills, and they can play a vital role in many different areas.
  For example, they may be used as consultants, trainers, or even soldiers.
  Adepts can be found in all walks of life, and they can use their skills for
  good or evil. Some adepts choose to use their powers to help others, while
  others use them for personal gain or to harm others. Adepts are often seen as
  mysterious and powerful figures, and they can be both feared and respected.
  Though many may have Awakened various Metafocus Skills and Abilities, an Adept
  has a true understanding of the arts.
recommended_feature_category: Discipline Features
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
professional_skills: &ref_0
  - Attune
  - 'Discipline: Mental'
  - 'Discipline: Energy'
  - 'Discipline: Matter'
  - 'Discipline: Dimension'
  - 'Discipline: Entropy'
  - 'Discipline: Illusion'
recommended_skills: *ref_0
archetypes:
  - The Shock Trooper
  - The Mystic
  - The Magus
  - The Priest
  - The Spirit-walker
traits:
  - Background
  - Trade Tools
  - High Pay
  - Professionalism
  - Enhanced Abilities
  - Heightened Senses
  - Martial Arts Mastery
  - Mastery of a Discipline
  - Mystical or Spiritual Connection
  - Resourcefulness
  - Special Ability
  - Special Equipment
  - Specialized Skills
  - Versatility
traits_detail:
  - id: trait-background
    name: Background
    tier: Common
    classification: Occupational Trait
    description: >-
      Prior cross-disciplinary apprenticeship or dual-career service—such as
      military service, academic research, or covert agency work—before
      dedicating fully to the Adept arts.
    desc: >-
      Prior cross-disciplinary apprenticeship or dual-career service—such as
      military service, academic research, or covert agency work—before
      dedicating fully to the Adept arts.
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
      Custom resonance foci, neural-amplifier headsets, ritual implements,
      Psycholith tuning rods, or calibrated vestments issued for professional
      practice.
    desc: >-
      Custom resonance foci, neural-amplifier headsets, ritual implements,
      Psycholith tuning rods, or calibrated vestments issued for professional
      practice.
    mechanic: >-
      +2 Equipment bonus toward career-appropriate metaphysical or professional
      gear requisition and tool-assisted checks (non-stacking with Special
      Equipment on the same check).
    mechanics: >-
      +2 Equipment bonus toward career-appropriate metaphysical or professional
      gear requisition and tool-assisted checks (non-stacking with Special
      Equipment on the same check).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-high-pay
    name: High Pay
    tier: Common
    classification: Occupational Trait
    description: >-
      Retained status as a sanctioned Solar Centurion, senior corporate Psi-Ops
      consultant, collegium chair, or sought-after Combine Trade-Seer.
    desc: >-
      Retained status as a sanctioned Solar Centurion, senior corporate Psi-Ops
      consultant, collegium chair, or sought-after Combine Trade-Seer.
    mechanic: >-
      +2 Starting Wealth Score (WS) bonus (subject to the global Max +2 WS cap
      across all Background Traits combined).
    mechanics: >-
      +2 Starting Wealth Score (WS) bonus (subject to the global Max +2 WS cap
      across all Background Traits combined).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-professionalism
    name: Professionalism
    tier: Common
    classification: Occupational Trait
    description: >-
      Recognized standing and ethical track record within sanctioned collegia,
      monastic orders, psi-divisions, or guild registries.
    desc: >-
      Recognized standing and ethical track record within sanctioned collegia,
      monastic orders, psi-divisions, or guild registries.
    mechanic: >-
      +2 Reputation bonus within relevant professional, collegium, monastic, or
      polity institutions.
    mechanics: >-
      +2 Reputation bonus within relevant professional, collegium, monastic, or
      polity institutions.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-enhanced-abilities
    name: Enhanced Abilities
    tier: Basic
    classification: Occupational Trait
    description: >-
      Adepts may be able to temporarily enhance their physical or mental
      abilities to go beyond what is considered normal for their species or
      race.
    desc: >-
      Adepts may be able to temporarily enhance their physical or mental
      abilities to go beyond what is considered normal for their species or
      race.
    mechanic: >-
      Spend 1 Essence (or suffer 2 direct Health damage via The Burn at 0
      Essence — 0 KP spent on Metaphysics per LAW-20; non-metaphysical
      martial/savant Adepts may instead spend 1 KP as a strictly mundane
      personal grit/adrenaline surge) to increase any one chosen Attribute Score
      by +1 for 1 Minute. Multiple points spent may increase different
      Attributes or the same Attribute, up to a maximum +2 temporary boost on
      any single Attribute at one time.
    mechanics: >-
      Spend 1 Essence (or suffer 2 direct Health damage via The Burn at 0
      Essence — 0 KP spent on Metaphysics per LAW-20; non-metaphysical
      martial/savant Adepts may instead spend 1 KP as a strictly mundane
      personal grit/adrenaline surge) to increase any one chosen Attribute Score
      by +1 for 1 Minute. Multiple points spent may increase different
      Attributes or the same Attribute, up to a maximum +2 temporary boost on
      any single Attribute at one time.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-heightened-senses
    name: Heightened Senses
    tier: Basic
    classification: Occupational Trait
    description: >-
      Adepts may have enhanced senses, allowing them to perceive the world in
      ways that others cannot. This could include heightened vision, hearing,
      smell, or even the ability to sense energy or auras.
    desc: >-
      Adepts may have enhanced senses, allowing them to perceive the world in
      ways that others cannot. This could include heightened vision, hearing,
      smell, or even the ability to sense energy or auras.
    mechanic: >-
      Unlocks Sensory Features in 1.08.SpecialFeatures — Low Light Vision,
      Darksight, Scent, Acute Sense, Analytical Sense, Uncanny Sense, and Sense
      — as Recommended Features (-1 CP discount: 2 CP instead of 3 CP, minimum 1
      CP floor; still purchased with CP / AP).
    mechanics: >-
      Unlocks Sensory Features in 1.08.SpecialFeatures — Low Light Vision,
      Darksight, Scent, Acute Sense, Analytical Sense, Uncanny Sense, and Sense
      — as Recommended Features (-1 CP discount: 2 CP instead of 3 CP, minimum 1
      CP floor; still purchased with CP / AP).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-martial-arts-mastery
    name: Martial Arts Mastery
    tier: Basic
    classification: Occupational Trait
    description: >-
      Many adepts are highly skilled in martial arts, using their physical
      prowess and combat techniques to overcome opponents. They may have trained
      in various styles and have a deep understanding of the body's mechanics.
    desc: >-
      Many adepts are highly skilled in martial arts, using their physical
      prowess and combat techniques to overcome opponents. They may have trained
      in various styles and have a deep understanding of the body's mechanics.
    mechanic: +2 bonus to Unarmed Combat checks (1.07.Combat).
    mechanics: +2 bonus to Unarmed Combat checks (1.07.Combat).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-mastery-of-a-discipline
    name: Mastery of a Discipline
    tier: Basic
    classification: Occupational Trait
    description: >-
      Adepts may specialize in a specific discipline or school of thought. They
      have honed their abilities within this discipline and can apply them more
      effectively.
    desc: >-
      Adepts may specialize in a specific discipline or school of thought. They
      have honed their abilities within this discipline and can apply them more
      effectively.
    mechanic: >-
      +2 bonus to one chosen Metafocus Discipline Focus Skill
      (1.07.Metaphysics).
    mechanics: >-
      +2 bonus to one chosen Metafocus Discipline Focus Skill
      (1.07.Metaphysics).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-mystical-or-spiritual-connection
    name: Mystical or Spiritual Connection
    tier: Basic
    classification: Occupational Trait
    description: >-
      Adepts may have a deep connection to mystical or spiritual forces. They
      may draw power from these sources, having a heightened awareness of the
      unseen world.
    desc: >-
      Adepts may have a deep connection to mystical or spiritual forces. They
      may draw power from these sources, having a heightened awareness of the
      unseen world.
    mechanic: >-
      +1 bonus to Attune checks and +1 bonus to Insight checks (both governed by
      Perception Base INT + WIS per 1.01.Perception).
    mechanics: >-
      +1 bonus to Attune checks and +1 bonus to Insight checks (both governed by
      Perception Base INT + WIS per 1.01.Perception).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-resourcefulness
    name: Resourcefulness
    tier: Basic
    classification: Occupational Trait
    description: >-
      Adepts are often resourceful characters who can think on their feet and
      find creative solutions to problems. They may have a knack for
      improvisation and using their environment to their advantage.
    desc: >-
      Adepts are often resourceful characters who can think on their feet and
      find creative solutions to problems. They may have a knack for
      improvisation and using their environment to their advantage.
    mechanic: >-
      Once per day, roll any one Skill Check of choice at Advantage (+1d10, keep
      highest 2 dice).
    mechanics: >-
      Once per day, roll any one Skill Check of choice at Advantage (+1d10, keep
      highest 2 dice).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-special-ability
    name: Special Ability
    tier: Basic
    classification: Occupational Trait
    description: >-
      Adepts may have access to unique powers or techniques that set them apart
      from other characters. These could include energy manipulation,
      telekinesis, elemental control, or advanced hacking abilities. May be
      taken multiple times for a different Special Ability.
    desc: >-
      Adepts may have access to unique powers or techniques that set them apart
      from other characters. These could include energy manipulation,
      telekinesis, elemental control, or advanced hacking abilities. May be
      taken multiple times for a different Special Ability.
    mechanic: >-
      Prerequisite: Awakened Feature in the parent Metafocus Discipline. Grants
      Rank 1 in one eligible Tier-1 Special Ability / Invocation (4.00
      METAPHYSICS) within the Operator's 2 x Personal ML starting Focus cap,
      which is afterward improved as a skill at 1 CP / 1 AP per rank (up to the
      Rank 11 creation cap / 2 x Personal ML). May be selected multiple times,
      choosing a different Special Ability each time.
    mechanics: >-
      Prerequisite: Awakened Feature in the parent Metafocus Discipline. Grants
      Rank 1 in one eligible Tier-1 Special Ability / Invocation (4.00
      METAPHYSICS) within the Operator's 2 x Personal ML starting Focus cap,
      which is afterward improved as a skill at 1 CP / 1 AP per rank (up to the
      Rank 11 creation cap / 2 x Personal ML). May be selected multiple times,
      choosing a different Special Ability each time.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-special-equipment
    name: Special Equipment
    tier: Basic
    classification: Occupational Trait
    description: >-
      Adepts may have access to specialized equipment or tools that enhance
      their abilities. This could include advanced weapons, cybernetic
      enhancements, or artifacts with unique properties.
    desc: >-
      Adepts may have access to specialized equipment or tools that enhance
      their abilities. This could include advanced weapons, cybernetic
      enhancements, or artifacts with unique properties.
    mechanic: >-
      +2 Equipment bonus for specialized Adept foci, cyber-mystic hardware, or
      relic implements (non-stacking with Trade Tools on the same check;
      cybernetic augmentations retain their mandatory EUFT Cr / WS hardware cost
      per LAW-13).
    mechanics: >-
      +2 Equipment bonus for specialized Adept foci, cyber-mystic hardware, or
      relic implements (non-stacking with Trade Tools on the same check;
      cybernetic augmentations retain their mandatory EUFT Cr / WS hardware cost
      per LAW-13).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-specialized-skills
    name: Specialized Skills
    tier: Basic
    classification: Occupational Trait
    description: >-
      Adepts are often highly skilled in specific areas, such as combat,
      technology, or mystical arts. They may have extensive training and
      knowledge in their chosen field, allowing them to excel in their
      profession.
    desc: >-
      Adepts are often highly skilled in specific areas, such as combat,
      technology, or mystical arts. They may have extensive training and
      knowledge in their chosen field, allowing them to excel in their
      profession.
    mechanic: >-
      +2 bonus to one chosen Skill within the Adept's specialized art (assigned
      at selection; non-stacking if another Background Trait already grants a
      bonus to that exact skill).
    mechanics: >-
      +2 bonus to one chosen Skill within the Adept's specialized art (assigned
      at selection; non-stacking if another Background Trait already grants a
      bonus to that exact skill).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-versatility
    name: Versatility
    tier: Basic
    classification: Occupational Trait
    description: >-
      Adepts are often versatile characters who can adapt to different
      situations. They may have a wide range of skills and abilities that allow
      them to handle various challenges and tasks.
    desc: >-
      Adepts are often versatile characters who can adapt to different
      situations. They may have a wide range of skills and abilities that allow
      them to handle various challenges and tasks.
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
recommended_features: &ref_1
  - Discipline Features
  - Awakened
  - Aptitude
  - Centering
  - Discipline Focus
  - Discipline Empower
  - Empowered Strike
  - Focused Center
  - Special Ability
  - Combat Casting
  - Trance
features: *ref_1
recommended_species:
  - Alterian
  - Whisper
  - Fey (Base)
  - Sigal
  - Draconian (Scaled Aeld)
  - Impyrium Psion (Gen-E)
  - Ila (Progenitor Archon)
  - Eidolon (Aetherion Specialist)
  - Tenen (Sha’nor Spectral)
  - Golem (Arcane Construct)
  - Kovian
  - Vajar (Wilder)
  - Frellin
  - Dar (Auluran Hunter)
  - Davae (Gen-E)
  - Lin Human
  - Varen (Gatekeeper)
  - Riezen (Divergent Swarm)
  - Mondi
  - Gra'or
  - U’Nonn (Progenitor Sovereign)
  - Sha'nor
  - Aetherion (Progenitor Construct)
  - Mekan (Assimilation Unit)
  - Thorn
  - Vassoth
recommended_factions:
  - The Alterian Enclave
  - The Ascendancy
  - Aeld Providence
  - Dracon Dynasty
  - Supernatural Faction Template
  - Space Religion Faction Template
  - Religious Cult Faction Template
  - Auluran Clans
  - Draconian Order
  - Impyrium Dominion
  - Kitin Collective (The Star Hive)
  - Kovian Tribunal
  - The Mekan Collective
  - Radiant Impyrium
  - Incorporated Planetary Syndication (The Syndicate)
  - Vajar Tribes
  - Artificial Life Faction Template
  - Cosmic Horror Faction Template
  - Cosmic Justice Faction Template
  - Environmental Faction Template
  - Genetic Engineering Faction Template
  - Sentient Intelligence Faction Template
  - Technological Faction Template
recommended_origins:
  - Enlightened
  - Research
  - Hostile
  - Urban
keywords: >-
  psionic, metaphysical, attunement, arcane-focus, mystic-ritual,
  inner-discipline, mind-over-matter, halo-interface, telekinesis, telepathy,
  essence-surge, channeled-power, meditative-stance, astral-projection,
  spiritual-resonance, esoteric-arts
negative_keywords: >-
  mundane-bureaucracy, anti-magic, brute-force-only, crude-industrial-welding,
  corporate-spreadsheet, pure-mechanical-drone, soulless-assembly-line,
  low-tech-peasant, illiterate-scavenger
description: >-
  An adept is a person who has developed their skills and abilities to a high
  level in a particular area. This can be achieved through a combination of
  innate talent, training, and experience. Adepts may possess unique powers or
  abilities that set them apart from others in their field, making them valuable
  assets in various situations. These abilities could include mental abilities,
  arcane study, or some other source. Adepts are often sought after for their
  expertise and skills, and they can play a vital role in many different areas.
  For example, they may be used as consultants, trainers, or even soldiers.
  Adepts can be found in all walks of life, and they can use their skills for
  good or evil. Some adepts choose to use their powers to help others, while
  others use them for personal gain or to harm others. Adepts are often seen as
  mysterious and powerful figures, and they can be both feared and respected.
  Though many may have Awakened various Metafocus Skills and Abilities, an Adept
  has a true understanding of the arts.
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

# **1.06.01. OCCUPATION: ADEPT (BASE WS 4\)**

* **Queue ID and Roster Classification:** **Q-173 — BACKGROUND MODULE — CLEAN EDITION** (Playable Occupation `01` of `13` in [operator/occupations/](https://drive.google.com/drive/folders/1uR5yP70lOAPrCYZit442Dw5-wju4DANc) within the `309` Active Native Google Documents of [TANGENT\_RP\_CONSOLIDATED\_COMPENDIUM](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** `TANGENT_RP_CONSOLIDATED_COMPENDIUM/operator/occupations/1.06.Adept`  
* **Breadcrumb and Symmetrical Background Authority (`LAW-01` through `LAW-42`):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (`Q-001`), standalone aesthetic engine [00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`00.03`), [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (`Q-004`), [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) (`Q-007`), [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) (`Q-009`), [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) (`Q-011`), adjacent background hubs [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) (`Q-117`) and [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (`Q-160`), and parent career hub [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) (`Q-172`). Every Operator receives **60 Background Skill Ranks** at `0 CP` (`20 SP` Faction \+ `20 SP` Origin \+ `20 SP` Occupation; `Rank 11` Base Skill Creation Cap, `Rank 6+` Spec prerequisite per `LAW-05`, and **2 x Personal ML starting cap on Metafocus Discipline Focus Skills** with `Attune` exempt to `Rank 11` per `LAW-15`), **6 Free Background Traits** at `0 CP` (`2` Faction \+ `2` Origin \+ `2` Occupation; `+1 CP / 1 AP` per extra trait, governed by Cross-Pillar Non-Stacking and **Max \+2 WS total** across all Background Traits per `LAW-04`), and **Dual-Access Recommended Features** (`-1 CP` discount to `2 CP`, minimum `1 CP` floor per `RIP-006`). Enforces `2d10` Defender Wins All Ties & `0` Vitality-to-Health critical bypass (`LAW-06`, `LAW-10`), `AP` \= Award Points vs. `MP` \= Matrix Points & Weapon Penetration (`LAW-02`), Cross-Domain Diminishing Returns Armor DR (`LAW-03`), **0 KP Essence-only Metaphysics** (`LAW-20`), mandatory EUFT `Cr / WS` hardware cost on all augmentations (`LAW-13`), and Personal **TL 3 / ML 3 at 0 CP** baseline (`LAW-32`, `LAW-34`, `LAW-35`).  
* **Archive Provenance:** Synthesized `100%` unabridged from Source A ([1.06.Adept.md](https://drive.google.com/file/d/1D0SGRc2Yhf5z7ZDdz28sJWf-HHSjj1sE/view)) and Source B ([1.06 OCCUPATION \- ADEPT](https://docs.google.com/document/d/1pnoV4BuzX2Vn5QDncZZQLS3DrJ2446BYR2DJsNo-7ek/edit) & [1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit)), with resolved Stage-2 discrepancies archived in [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) and indexed in [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Focus Statement:** The complete metaphysical, psionic, arcane, liturgical, and monastic martial-arts career module for **01\. Adept (Base WS 4\)** in **Tangent SF RP**, uniting `100%` of dual-archive career lore, the Adept Sanctums & Collegia Gazetteer, `20-SP` Metafocus Professional Skill rules, Dual-Access Recommended Features (`100%` `Discipline Features` \+ `10` Curated Signature `1.08` Features), `8` Playable Career Archetypes \+ `4` Layer-1 Persona Seeds, `14` Unified Occupational Traits (`4` Universal \+ `10` Specialized), a deterministic `6`\-Row `CR 12–32` EUFT Resonance, Neural-Amp & Monastic Kit Table, and the `11`\-Polity Composable Layer-1 \+ Layer-2 `HI-FI INK` Character Visual Matrix.

# **Part I — Alignment and Summary Matrix**

Every rule, background package, and sociological career profile in **Volume I: The Operator's Manual** adheres to these canonical mechanical laws established in [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) and [operator/occupations/1.06.Adept.md](https://drive.google.com/file/d/1D0SGRc2Yhf5z7ZDdz28sJWf-HHSjj1sE/view):

* **Core Resolution Roll:** `2d10 + Skill Rank + Attribute Modifier + Situational Modifiers vs. Challenge Rating (CR)`.  
* **Advantage & Disadvantage:** Roll `+1d10` per stack of Advantage (keep the highest `2` dice) or Disadvantage (keep the lowest `2` dice). Opposing stacks cancel 1-for-1.  
* **Critical Hit & Fumble Math:** Critical Hit (`Natural 20` / double-10s on `2d10`) equals `Rolled Dice + 10` (`20 -> 30`) \+ `2x Base Weapon Damage Dice` \+ `Weapon or Elemental Critical Effect`. Fumble (`Natural 2` / double-1s on `2d10`) equals `-10 to Attack or Check Score` \+ `Situational Complication`.  
* **Character Point (CP) Economy:** `150 CP` starting Operator budget divided into an **80-CP Archetype Chassis** and a **70-CP Customization Budget**.  
* **Background Allocations (0 CP Baseline):** `60 Background Skill Ranks` allocated at `0 CP` across **Faction (`20 SP`) \+ Origin (`20 SP`) \+ Occupation (`20 SP`)**, alongside **4 Recommended Features** (`-1 CP` discount: `2 CP` instead of `3 CP`, minimum `1 CP`) and **4 Background Traits** at `0 CP` (`2 Origin Traits` \+ `2 Occupation Traits`; **Extra Traits cost `1 CP` each**).  
* **Skill Rank Caps at Creation:** Maximum **Rank 11** (`11 SP` ceiling) at character creation across combined background and customization allocations; **Rank 6** recommended baseline for primary professional competencies.  
* **EUFT Starting Wealth Score Integration:** Total starting **Wealth Score (WS)** equals `Occupation Base WS (1 to 6) + Faction WS Modifier + Origin WS Modifier + Trait/Feature Modifiers`. Each integer step represents an exponential purchasing-power tier denominated in **Credits (Cr)** under the Economic Unified Field Theory (EUFT) Economatrix. The **Adept** establishes a **Base WS of 4** prior to Faction, Origin, and Trait adjustments (`High Pay` grants `+2 Wealth`).  
* **Standardized Faction Wealth & Lore Anchors:** The **Kovian Tribunal (Nocturne Aeld)** is standardized at **`+3 WS`** (`TL 3 / ML 4`), and the **Radiant Impyrium** includes the canonical **Psycholith** psycho-reactive Aetherite-ceramic mineral codex (`+5 WS`, `TL 4+ / ML 4`).  
* **Vitality, Health & Structure Pools (Zero Stamina Scaling):** Biological characters start with Base `30 Vitality` and Base `30 Health`; Synthetic and Construct characters combine both into Base `60 Structure Points (SP)`. Pools scale strictly at `+5 points per 1 CP` spent (Suggested Maximum: `60` each / `120 SP`; **NEVER** scaled by Stamina). Stamina Modifier subtracts point-for-point from incoming damage as **Base Toughness** after Armor Damage Reduction (DR).  
* **Personal Hindrance Cap:** Maximum `+10 CP` gained from personal Hindrances during character creation; Species-level disadvantages and cultural Stigmas are exempt.

# **Part II — Sociological Career Profile, Sanctums Gazetteer, Professional Skills, Recommended Features and Playable Archetypes**

* 

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Career Lore, Sanctums Gazetteer, Skills, Features & Archetypes** | Source A ([1.06.Adept.md](https://drive.google.com/file/d/1D0SGRc2Yhf5z7ZDdz28sJWf-HHSjj1sE/view)) \+ Source B ([1.06 OCCUPATION \- ADEPT](https://docs.google.com/document/d/1pnoV4BuzX2Vn5QDncZZQLS3DrJ2446BYR2DJsNo-7ek/edit)) \+ [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **Base WS 4**; `20 SP` Professional Skills (`Attune` \[`INT + WIS`\] to `Rank 11` \+ known `Metafocus Discipline Focus Skills` capped at `2 x Personal ML` per `LAW-15`); Dual-Access `-1 CP` Features (`RIP-006`) | Establishes Adept training identity, `5` canonical Sanctums & Collegia, Metafocus skill caps, `100%` `Discipline Features` \+ `10` Curated `1.08` Features, and `8` Career Tracks \+ `4` Layer-1 Persona Seeds. |
| **Part III — Unified 14-Trait Catalog & EUFT Resonance / Monastic Kit** | Source A (`4` Universal \+ `10` Specialized) \+ Source B ([1.06 OCCUPATION \- ADEPT](https://docs.google.com/document/d/1pnoV4BuzX2Vn5QDncZZQLS3DrJ2446BYR2DJsNo-7ek/edit)) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (`LAW-02`, `LAW-03`, `LAW-10`, `LAW-13`, `LAW-19`, `LAW-20`, `LAW-35`) | Select `2` Free Occupational Traits (`0 CP`) from `14` Unified Options; `+1 CP / 1 AP` per Extra Trait; `LAW-20` *Enhanced Abilities*, `LAW-05`/`LAW-15` *Special Ability*, & Non-Stacking / Max `+2 WS` Cap | Preserves `100%` of Source A and Source B Adept traits sequentially (`1`–`14`) with zero double-printing alongside deterministic `CR 12–32` EUFT kata wraps, Aetherite foci, vestments, neural-amps, force-staves, and *Psycholith* Halo-Crowns. |
| **Part IV — Composable Layer-1 \+ Layer-2 HI-FI INK Matrix (11 Polities)** | Source B ([1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit) — `01. ADEPT`) \+ Source A (*Manelli Chorus-Weaver*) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`LAW-36`–`LAW-42`) | `11` Major Polities (`10` Core Factions \+ [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) Composable Layer-1 (`[CONTENT PROMPT]`) \+ Layer-2 (`[GUIDANCE PROMPT]`) Profiles | Pure Tangent persona silhouettes, secular [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) & [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) framing, [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) *Psycholith* Mind-Walkers, zero-organic [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) *Algorithm*, and Star-Hive *Chorus-Weavers* paired with `00.03`. |

## **1\. Sociological Career Lore, Operational Identity and Sanctums Gazetteer**

* **Occupation Designation:** **01\. Adept** (`Q-173` — Metaphysical Mastery: Psionics, Arcane Resonance, Liturgical Channeling, and Monastic Martial Arts)  
* **EUFT Base Wealth Score:** **Base WS 4** (Upper-tier consulting retainers, collegium fellowships, and monastic order stipends under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit); combines with Origin WS Mod, Faction WS Mod, `+1 WS` per `5-Rank` practiced Vocation stage per `LAW-15`, and Background Trait adjustments up to the global Max `+2 WS` trait cap)  
* **Sociological Career Overview:** An adept is a person who has developed their skills and abilities to a high level in a particular area. This can be achieved through a combination of innate talent, training, and experience. Adepts may possess unique powers or abilities that set them apart from others in their field, making them valuable assets in various situations. These abilities could include mental abilities, arcane study, or some other source. Adepts are often sought after for their expertise and skills, and they can play a vital role in many different areas. For example, they may be used as consultants, trainers, or even soldiers. Adepts can be found in all walks of life, and they can use their skills for good or evil. Some adepts choose to use their powers to help others, while others use them for personal gain or to harm others. Adepts are often seen as mysterious and powerful figures, and they can be both feared and respected. Though many may have Awakened various Metafocus Skills and Abilities, an Adept has a true understanding of the arts.  
* **Canonical Exemplar Adept Sanctums, Academies and Collegia (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)**):**  
  * **Altheria Celestial Arcanist Spires (**[1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) & [1.05.Enlightened](https://docs.google.com/document/d/1rnIDic4jWECUW5ffeUGOZX0VRwGMHEWf-4pxlUD6Csg/edit)**):** Crystalline high-altitude collegia (`ML 4–5` civilizational heritage; Operators purchase *High Meta* at `+10 CP` per `+1 ML` above baseline `ML 3` per `LAW-32`) where [1.03.Aeld.Alterian (Celestine)](https://docs.google.com/document/d/1mb92HVgtL3Ssl_gdeRhdQ7AblfDp20NZDhKM1UFqEsI/edit) Arcanists codify geometric Aetherite mandalas and harmonic invocation matrices.  
  * **Impyrium Ascendancy Psycholith Mind-Walk Sanctums (**[1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit)**):** Sunlit curvilinear white **Psycholith** academies where prominent *Impyrium Psions* (`LAW-40`) cultivate telepathic consensus, telekinetic poise, and restorative psycho-physical harmony.  
  * **Premius Secular Corporate Psi-Ops Divisions (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) & [1.03.Humans.Premian](https://docs.google.com/document/d/16Cnj_eZxoodQMveNCzKDh2C-hy__GxGcSdeKbZt84H0/edit)**):** Strictly secular high-spire neural laboratories (`LAW-37`) where licensed Psi-Ops Consultants pair clean neuro-amplifier headsets with predictive telemetry for executive security and market risk analysis.  
  * **Draconis Elemental Totem-Keeps & Imperial Solar Scholae (**[1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) & [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit)**):** Highland basalt keeps where Dragon-Clan Shamans bind primal storm-and-magma currents through draconic bone foci, contrasted against Aurelia's strictly secular state academies where rare sanctioned *Impyrium Psions* train beneath golden *Halo-Interface* crowns (`LAW-37` & `LAW-40`).  
  * **Manelli Star-Hive Chorus-Cradles (**[1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit) & [1.03.Kitin.Manelli](https://docs.google.com/document/d/1HiCjPprZmtlP1D2eCzyLqG9vO8YfpuiAdgEmest5uu8/edit)**):** Resonant obsidian Hive-Resin chambers deep within Primary Hive-Spires where Chorus-Weavers synchronize harmonic telepathic waves across millions of linked minds.

## **2\. Canonical Professional Skills (20 SP Allocation at 0 CP — Rank 11 Cap & 2 x Personal ML Governance)**

Operators selecting **Adept** receive **20 Skill Points (SP)** at `0 CP` to distribute across `Attune` and any known **Metafocus Discipline Focus Skills** ([1.07.Metaphysics](https://docs.google.com/document/d/1-eH-k69QEo-yrA8YljpoBAKFOiPkEFniH_FgzO4y9IY/edit) & [4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit)), unlocked via the *Awakened* or *Special Ability* Feature (`1 SP = 1 Skill Rank`; `Rank 6` Trained recommended operational baseline):

* **Specialization & Essence-Only Amplification Rules (`LAW-05` & `LAW-20`):** Purchasing any `1-SP` Skill Specialization (`Ranks 1–10`, [1.07.Mechanics.Specialization](https://docs.google.com/document/d/17eBeZumKO-iLADA-ULiT74NWRQMXr96pq2kdTDK1afM/edit)) requires **Base Skill Rank 6+** in the parent skill. All Metaphysical Invocations and discipline amplifications spend **Essence** (or suffer `2` direct Health damage per `1` overchanneled Essence via *The Burn* at `0` Essence, bypassing Vitality; **0 KP Karma is ever spent on Metaphysics per LAW-20**).

| Eligible Professional Skill | Governing Base & Creation Cap | Adept Career Application |
| :---- | :---- | :---- |
| **Attune** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) & [1.07.Metaphysics](https://docs.google.com/document/d/1-eH-k69QEo-yrA8YljpoBAKFOiPkEFniH_FgzO4y9IY/edit)) | **Perception Base (`INT + WIS`)** (`LAW-17`) \| **Exempt up to Rank 11** (`LAW-15`) | Sensing active resonance, reading ambient Aetherite or psionic signatures, centering Essence (`STR+AGI+STA+INT+WIS+CHA+Attune`), and maintaining concentration under fire. |
| **Discipline: Mental** ([4.00.Mental](https://docs.google.com/document/d/1HjcBpX83gSPxpQHwMsAXhyf8v8q6w2zBq7dG39CqFd0/edit)) | Key Mental Attribute \| **Capped at 2 x Personal ML** (`Rank 6` at default `ML 3`; `Rank 8` at `ML 4`; `Rank 10` at `ML 5` per `LAW-15`) | Telepathy, mind-shielding, precognitive *Sense*, empathic reading, and psychic compulsion (requires *Awakened: Mental*). |
| **Discipline: Energy** ([4.00.Energy](https://docs.google.com/document/d/1WR41BEHeW9OG5SEILC89YNYMwAJi0QhTINHHhyXtBsk/edit)) | Key Attribute \| **Capped at 2 x Personal ML** (`LAW-15`) | Pyro, Cryo, Voltic, Radiant, Sonic, and Force-Pulse projection, kinetic barriers, and *Channel Smite* weapon imbuement (requires *Awakened: Energy*). |
| **Discipline: Matter** ([4.00.Matter](https://docs.google.com/document/d/1rfSba79Vovc2D7CAe5PYsuL4IY0aFxEo07bDBf4mMKQ/edit)) | Key Attribute \| **Capped at 2 x Personal ML** (`LAW-15`) | Cellular bio-regeneration, metabolic reinforcement, elemental shaping, and transmutation of physical substrates (requires *Awakened: Matter*). |
| **Discipline: Dimension** ([4.00.Dimension](https://docs.google.com/document/d/1yf96dNIA328BVldDGHuSzVd0gJ789iSjQJT9oCNRmGg/edit)) | Key Attribute \| **Capped at 2 x Personal ML** (`LAW-15`) | Spatial fold-stepping, telekinetic vector manipulation, gravity pockets, and phase-shifting (requires *Awakened: Dimension*). |
| **Discipline: Entropy** ([4.00.Entropy](https://docs.google.com/document/d/1H7gHdN-YBSQ3Ur-Ex_9_C7Ru1uuCk3dGgTxkr5tmJ14/edit)) | Key Attribute \| **Capped at 2 x Personal ML** (`LAW-15`) | Probability nudging, entropic decay, protective ward-nullification, and disruption currents (requires *Awakened: Entropy*). |
| **Discipline: Illusion** ([4.00.Illusion](https://docs.google.com/document/d/1RiBfbS8GmPC-bvM93JSr7irxyTbjVjSPIWWXkIlH9mc/edit)) | Key Attribute \| **Capped at 2 x Personal ML** (`LAW-15`) | Coherent light-and-sound phantasms, veil-cloaking, and cognitive misdirection (requires *Awakened: Illusion*). |

## **3\. Dual-Access Recommended Features (-1 CP Discount: 2 CP Instead of 3 CP, Min 1 CP Floor — RIP-006)**

Per **`LAW-04`** and **`RIP-006`** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) Sec. III), selecting **Adept** (as Primary Occupation, or Secondary Occupation via *Background*) grants **\-1 CP Recommended Feature discount eligibility** (`2 CP` instead of `3 CP`, stacking with Species, Faction, and Origin discounts down to a **1 CP minimum floor**; prerequisite: *Awakened* or *Special Ability* Feature required for Discipline training) across **100% of** [1.08.DisciplineFeatures](https://docs.google.com/document/d/1hAHkjJhz7ROlK6A704qTUn_W-3nFtEqDi4VI7rxJY8s/edit) **PLUS** the **10 Curated Signature Adept Features** below:

| Recommended Feature | Compendium Module | Discounted Cost | Adept Metaphysical & Monastic Synergy |
| :---- | :---- | :---- | :---- |
| **All 16 Discipline Features (Full Category)** | [1.08.DisciplineFeatures](https://docs.google.com/document/d/1hAHkjJhz7ROlK6A704qTUn_W-3nFtEqDi4VI7rxJY8s/edit) | `2 CP` (min `1 CP`) | Complete category access across *Aptitude*, *Awakened*, *Centering* (`1–3`), *Discipline Focus / Expertise / Mastery*, *Discipline Empower*, *Empowered Strike*, *Focused / Balanced / Harmonious Center*, *Special Ability*, *Tech Interface*, and *Versatile Source*. |
| **Awakened** | [1.08.DisciplineFeatures](https://docs.google.com/document/d/1hAHkjJhz7ROlK6A704qTUn_W-3nFtEqDi4VI7rxJY8s/edit) | `2 CP` (min `1 CP`) | Foundational spark unlocking a chosen Metafocus Discipline (*Mental*, *Energy*, *Matter*, *Dimension*, *Entropy*, or *Illusion*) for `20-SP` career training. |
| **Aptitude** | [1.08.DisciplineFeatures](https://docs.google.com/document/d/1hAHkjJhz7ROlK6A704qTUn_W-3nFtEqDi4VI7rxJY8s/edit) | `2 CP` (min `1 CP`) | Expands innate Essence efficiency and broadens early Tier-1 Invocation mastery within the Adept's primary school. |
| **Centering** | [1.08.DisciplineFeatures](https://docs.google.com/document/d/1hAHkjJhz7ROlK6A704qTUn_W-3nFtEqDi4VI7rxJY8s/edit) | `2 CP` (min `1 CP`) | Raises Resistance Check Challenge Ratings (`CR`) against the Adept's channeled Invocations and anchors meditative poise. |
| **Discipline Focus** | [1.08.DisciplineFeatures](https://docs.google.com/document/d/1hAHkjJhz7ROlK6A704qTUn_W-3nFtEqDi4VI7rxJY8s/edit) | `2 CP` (min `1 CP`) | Enhances check severity and reliability with one signature Metafocus Discipline (`+2` focus tier progression). |
| **Discipline Empower** | [1.08.DisciplineFeatures](https://docs.google.com/document/d/1hAHkjJhz7ROlK6A704qTUn_W-3nFtEqDi4VI7rxJY8s/edit) | `2 CP` (min `1 CP`) | Scales raw metaphysical output through controlled Essence expenditure (`0 KP` per `LAW-20`). |
| **Empowered Strike** | [1.08.DisciplineFeatures](https://docs.google.com/document/d/1hAHkjJhz7ROlK6A704qTUn_W-3nFtEqDi4VI7rxJY8s/edit) | `2 CP` (min `1 CP`) | Imbues unarmed martial kata or melee weapon strikes with channeled Essence resonance for Combatant Adepts. |
| **Focused Center** | [1.08.DisciplineFeatures](https://docs.google.com/document/d/1hAHkjJhz7ROlK6A704qTUn_W-3nFtEqDi4VI7rxJY8s/edit) | `2 CP` (min `1 CP`) | Sustains active concentration effects cleanly while moving or weaving defensive stances in tactical engagements. |
| **Special Ability** | [1.08.DisciplineFeatures](https://docs.google.com/document/d/1hAHkjJhz7ROlK6A704qTUn_W-3nFtEqDi4VI7rxJY8s/edit) | `2 CP` (min `1 CP`) | Acquires additional standalone Invocations or signature metaphysical techniques beyond initial *Awakened* unlocks. |
| **Combat Casting** *(Cross-Category Staple)* | [1.08.CombatFeatures](https://docs.google.com/document/d/1EVVITcnpyDTn-zFQ3ZSxIRLyBvWfu7vHrIxf6dMtrMw/edit) | `2 CP` (min `1 CP`) | Grants `+4` Defense against Attacks of Opportunity and `+4` to `Attune` concentration checks when channeling in close combat. |
| **Trance** *(Cross-Category Staple)* | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | `2 CP` (min `1 CP`) | Deep meditative recovery state compressing rest focus and sharpening contemplative mental discipline *(plus Sensory Features in* [1.08.SpecialFeatures](https://docs.google.com/document/d/1pLY8QKc1mc3TaLAEi2Ox_6UfppOd6OfzgzkMrBKrK7c/edit) *unlocked at `-1 CP` when selecting the Heightened Senses trait)*. |

## **4\. Playable Adept Career Archetypes (All 8 Canonical Specializations) and Layer-1 Persona Seeds**

Uniting `100%` of Source A ([1.06.Adept.md](https://drive.google.com/file/d/1D0SGRc2Yhf5z7ZDdz28sJWf-HHSjj1sE/view)) and Source B ([1.06 OCCUPATION \- ADEPT](https://docs.google.com/document/d/1pnoV4BuzX2Vn5QDncZZQLS3DrJ2446BYR2DJsNo-7ek/edit)) career specializations without omission (`LAW-27`), mapped to canonical `80-CP` [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) (`LAW-25`) and [4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit):

1. **Combatant:** Martial-metaphysical practitioners who fuse physical combat conditioning, weapon kata, or `Unarmed` strikes ([1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit)) with internally channeled bio-essence, kinetic reinforcement, or combat-precognitive focus — pairs directly with *Martial Arts Mastery*, *Empowered Strike*, and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) / [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) martial chassis.  
2. **Psionic:** Disciplined mentalists trained through structured neural academies, Ascendancy *Psycholith* sanctums, or secular corporate psi-ops divisions to project telekinetic force, telepathic command, and psychometabolic control — pairs with `#96 The Psion` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)) and [4.00.Mental](https://docs.google.com/document/d/1HjcBpX83gSPxpQHwMsAXhyf8v8q6w2zBq7dG39CqFd0/edit).  
3. **Psychic:** Intuitive sensitives, seers, empaths, and precognitive readers whose heightened perception (`INT + WIS` per `LAW-17`) pierces concealment, reads resonant imprints, and anticipates imminent danger — pairs with `#59 The Oracle` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)) and *Heightened Senses*.  
4. **Mystic:** Contemplative seekers and ascetic philosophers who cultivate inner harmony with cosmic, dimensional, or resonant currents, transcending mundane bodily limitations through meditation and insight — pairs with `#65 The Mystic` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)) and *Trance*.  
5. **Magician:** Formulaic practitioners of structured arcane, technomantic, or geometric traditions who study codified laws of Aetherite resonance, sigil circuitry, and ritual invocation (*Tech Interface* / *Mastery of a Discipline*) to shape reality reliably — pairs with `#97 The Arcanist` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)).  
6. **Sorcerer:** Innate conduits of raw metaphysical, elemental, or bloodline-awakened power ([4.00.Energy](https://docs.google.com/document/d/1WR41BEHeW9OG5SEILC89YNYMwAJi0QhTINHHhyXtBsk/edit)) who channel high-intensity Essence surges through personal willpower and instinct rather than purely academic notation — pairs with *Discipline Empower* and *Enhanced Abilities*.  
7. **Priest:** Liturgical conduits, covenant ministers, and philosophical celebrants who channel protective wards, communal resolve, and cellular restoration ([4.00.Matter](https://docs.google.com/document/d/1rfSba79Vovc2D7CAe5PYsuL4IY0aFxEo07bDBf4mMKQ/edit)) in service to non-Dominion spiritual covenants, ancestral traditions, or civic ideals *(per **`LAW-37`**,* [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit)*,* [1.04.Impyrium.Radiant](https://docs.google.com/document/d/1uTaQ2aTh3vPRFR2BiL0J4JDsLRoQnDPrcj8zhPGIf1M/edit)*, and* [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) *are strictly secular polities whose state and corporate Adepts operate as civic Solar Centurions or clinical Psi-Ops Consultants rather than clergy)* — pairs with [1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit).  
8. **Shaman:** Intermediaries between the material world and primal, elemental, ancestral, biospheric, or totemic currents—from Draconic storm-callers to Auluran Canopy Grove-Tenders—calling upon living worlds and elemental pacts — pairs with [1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit) and [1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) traditions.  
* **Composable Layer-1 (`` `[CONTENT PROMPT]` ``) Adept Persona Seeds (Paired at Runtime with Part IV and** [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)**):**  
  1. **Ascendancy Psycholith Mind-Walker:** Serene `Impyrium Psion` (`1.06.Adept` / `#65 The Mystic`) in minimalist pleated white-and-dove-grey vestments accented with a smooth white *Psycholith* collar-node, suspended six inches above the deck in calm telekinetic equilibrium.  
  2. **Premius Secular Psi-Ops Consultant:** Sharp-featured [1.03.Humans.Premian](https://docs.google.com/document/d/16Cnj_eZxoodQMveNCzKDh2C-hy__GxGcSdeKbZt84H0/edit) `1.06.Adept` (`#96 The Psion`, raised in [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)) in a tailored stark-white executive suit, wearing sleek brushed-silver temple neural-amplifiers and haptic data-gloves as cyan telemetry matrices reflect across glowing blue irises.  
  3. **Altheria Harmonic Crystal-Arcanist:** Poised [1.03.Aeld.Alterian (Celestine)](https://docs.google.com/document/d/1mb92HVgtL3Ssl_gdeRhdQ7AblfDp20NZDhKM1UFqEsI/edit) `1.06.Adept` (`#97 The Arcanist`, raised in [1.05.Enlightened](https://docs.google.com/document/d/1rnIDic4jWECUW5ffeUGOZX0VRwGMHEWf-4pxlUD6Csg/edit)) in layered royal-sapphire and pearl Aether-silk robes with floating hard-light pauldrons, rotating a three-ring crystalline invocation mandala between gloved hands.  
  4. **Outworlds Salvage-Conduit Mystic:** Weather-beaten frontier `1.06.Adept` (raised in [1.05.Hostile](https://docs.google.com/document/d/1tnlu4cQWKzlmrtmMT-xZLiv4EYZ9INCGctee5IYR5Mg/edit)) in a sun-faded rust poncho over scarred leather-and-alloy survival kit, gripping an unstable yellow-green xeno-capacitor resonance rod patch-strapped to a salvaged titanium shaft.

# **Part III — Unified Narrative and Mechanical Occupational Traits (All 14 Canonical Options) and EUFT Resonance Kit**

* **Selection, Non-Stacking & Max `+2 WS` Guardrail (**[1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) **Sec. IV):** Select **2 Occupational Traits at 0 CP** from the unified `14`\-trait catalog below (`1`–`4` Universal Career Traits \+ `5`–`14` Specialized Adept Traits; additional traits cost `1 CP` at creation or `1 AP` in play). Identical numerical bonuses to the same Skill, Save, or Equipment category across [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit), [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit), and `1.06 OCCUPATIONS` (including *Trade Tools* `+2` Equipment and *Special Equipment* `+2` Equipment on the same check) **do not stack**, and total starting Wealth Score bonuses from all Background Traits combined cannot exceed **Max \+2 WS**.

### **1\. Background (Universal Occupational Trait — Source A & Source B)**

* **Career Context:** Prior cross-disciplinary apprenticeship or dual-career service—such as military service, academic research, or covert agency work—before dedicating fully to the Adept arts.  
* **Canonical Mechanical Benefit:** Gain `1` Occupational Trait from a chosen **Secondary Occupation** and unlock both the Primary and Secondary Occupations' trait lists (and Secondary Occupation Curated Recommended Feature discount eligibility) for additional `1-CP / 1-AP` selections (grants `0` extra free `20-SP` pools and `0` extra `Base WS`). May be taken multiple times.

### **2\. Trade Tools (Universal Occupational Trait — Source A & Source B)**

* **Career Context:** Custom resonance foci, neural-amplifier headsets, ritual implements, *Psycholith* tuning rods, or calibrated vestments issued for professional practice.  
* **Canonical Mechanical Benefit:** `+2` Equipment bonus toward career-appropriate metaphysical or professional gear requisition and tool-assisted checks (non-stacking with *Special Equipment* on the same check).

### **3\. High Pay (Universal Occupational Trait — Source A & Source B)**

* **Career Context:** Retained status as a sanctioned Solar Centurion, senior corporate Psi-Ops consultant, collegium chair, or sought-after Combine Trade-Seer.  
* **Canonical Mechanical Benefit:** `+2` Starting Wealth Score (`WS`) bonus *(subject to the global Max `+2 WS` cap across all Background Traits combined)*.

### **4\. Professionalism (Universal Occupational Trait — Source A & Source B)**

* **Career Context:** Recognized standing and ethical track record within sanctioned collegia, monastic orders, psi-divisions, or guild registries.  
* **Canonical Mechanical Benefit:** `+2` Reputation bonus within relevant professional, collegium, monastic, or polity institutions.

### **5\. Enhanced Abilities (Source A & Source B — LAW-20 Calibrated)**

* **Unabridged Career Description:** Adepts may be able to temporarily enhance their physical or mental abilities to go beyond what is considered normal for their species or race.  
* **Canonical Mechanical Benefit (LAW-20):** Spend **1 Essence** (or suffer `2` direct Health damage via *The Burn* at `0` Essence — **0 KP spent on Metaphysics per LAW-20**; non-metaphysical martial/savant Adepts may instead spend **1 KP** as a strictly mundane personal grit/adrenaline surge) to increase any one chosen Attribute Score by **`+1` for 1 Minute**. Multiple points spent may increase different Attributes or the same Attribute, up to a maximum **`+2` temporary boost** on any single Attribute at one time.

### **6\. Heightened Senses (Source A & Source B)**

* **Unabridged Career Description:** Adepts may have enhanced senses, allowing them to perceive the world in ways that others cannot. This could include heightened vision, hearing, smell, or even the ability to sense energy or auras.  
* **Canonical Mechanical Benefit:** Unlocks Sensory Features in [1.08.SpecialFeatures](https://docs.google.com/document/d/1pLY8QKc1mc3TaLAEi2Ox_6UfppOd6OfzgzkMrBKrK7c/edit) — **Low Light Vision**, **Darksight**, **Scent**, **Acute Sense**, **Analytical Sense**, **Uncanny Sense**, and **Sense** — as **Recommended Features** (`-1 CP` discount: `2 CP` instead of `3 CP`, minimum `1 CP` floor; still purchased with `CP / AP`).

### **7\. Martial Arts Mastery (Source A & Source B)**

* **Unabridged Career Description:** Many adepts are highly skilled in martial arts, using their physical prowess and combat techniques to overcome opponents. They may have trained in various styles and have a deep understanding of the body's mechanics.  
* **Canonical Mechanical Benefit:** **`+2` bonus to Unarmed Combat checks** ([1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit)).

### **8\. Mastery of a Discipline (Source A & Source B)**

* **Unabridged Career Description:** Adepts may specialize in a specific discipline or school of thought. They have honed their abilities within this discipline and can apply them more effectively.  
* **Canonical Mechanical Benefit:** **`+2` bonus to one chosen Metafocus Discipline Focus Skill** ([1.07.Metaphysics](https://docs.google.com/document/d/1-eH-k69QEo-yrA8YljpoBAKFOiPkEFniH_FgzO4y9IY/edit)).

### **9\. Mystical or Spiritual Connection (Source A & Source B)**

* **Unabridged Career Description:** Adepts may have a deep connection to mystical or spiritual forces. They may draw power from these sources, having a heightened awareness of the unseen world.  
* **Canonical Mechanical Benefit (LAW-17):** **`+1` bonus to Attune checks and `+1` bonus to Insight checks** (both governed by **Perception Base INT \+ WIS** per [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)).

### **10\. Resourcefulness (Source A & Source B)**

* **Unabridged Career Description:** Adepts are often resourceful characters who can think on their feet and find creative solutions to problems. They may have a knack for improvisation and using their environment to their advantage.  
* **Canonical Mechanical Benefit:** **Once per day, roll any one Skill Check of choice at Advantage** (`+1d10`, keep highest `2` dice).

### **11\. Special Ability (Source A & Source B — LAW-05 & LAW-15 Bound)**

* **Unabridged Career Description:** Adepts may have access to unique powers or techniques that set them apart from other characters. These could include energy manipulation, telekinesis, elemental control, or advanced hacking abilities. May be taken multiple times for a different Special Ability.  
* **Canonical Mechanical Benefit (LAW-05 & LAW-15):** Prerequisite: *Awakened* Feature in the parent Metafocus Discipline. Grants **Rank 1 in one eligible Tier-1 Special Ability / Invocation** ([4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit)) within the Operator's `2 x Personal ML` starting Focus cap, which is afterward improved as a skill at `1 CP / 1 AP` per rank (up to the `Rank 11` creation cap / `2 x Personal ML`). May be selected multiple times, choosing a different Special Ability each time.

### **12\. Special Equipment (Source B Codex Heritage)**

* **Unabridged Career Description:** Adepts may have access to specialized equipment or tools that enhance their abilities. This could include advanced weapons, cybernetic enhancements, or artifacts with unique properties.  
* **Canonical Mechanical Benefit:** **`+2` Equipment bonus** for specialized Adept foci, cyber-mystic hardware, or relic implements (non-stacking with *Trade Tools* on the same check; cybernetic augmentations retain their mandatory EUFT `Cr / WS` hardware cost per `LAW-13`).

### **13\. Specialized Skills (Source B Codex Heritage)**

* **Unabridged Career Description:** Adepts are often highly skilled in specific areas, such as combat, technology, or mystical arts. They may have extensive training and knowledge in their chosen field, allowing them to excel in their profession.  
* **Canonical Mechanical Benefit:** **`+2` bonus to one chosen Skill** within the Adept's specialized art (assigned at selection; non-stacking if another Background Trait already grants a bonus to that exact skill).

### **14\. Versatility (Source A & Source B — LAW-19 Bound)**

* **Unabridged Career Description:** Adepts are often versatile characters who can adapt to different situations. They may have a wide range of skills and abilities that allow them to handle various challenges and tasks.  
* **Canonical Mechanical Benefit (LAW-19):** **Permanently increases Maximum Karma Pool (Max KP) by \+1** above the `Base 3 + max(0, Sum of 6 Attributes)` ceiling ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); Karma applies strictly to non-metaphysical rolls and actions per `LAW-20`).

### **15\. Adept Resonance, Neural-Amp and Monastic EUFT Equipment Reference (CR 12–32 — [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), LAW-02, LAW-03, LAW-10, LAW-13, LAW-35)**

At **Base WS 4** (`30 Cr` unadorned baseline before Origin `+0` to `+3 WS`, Faction `+0` to `+6 WS`, Vocation stage `+1` to `+3 WS`, and *High Pay* `+2 WS`, routinely placing starting Adepts at **WS 8–15 \[100–640 Cr Auto-Buy\]**), Adept Operators requisition resonance foci, protective vestments, and neural-amplification kit along the deterministic EUFT curve:

| Adept Career Asset & Reference | TL | Purchase CR | Exact EUFT Value | UDU / Scale, Mitigation & Operational Profile |
| :---- | :---- | :---- | :---- | :---- |
| **Monastic Kata Wraps & Attunement Rod** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 12`** | **`280 Cr`** | `1 Socket`; `Base 10 (160 Cr) x 1.75 (+2 CR)`; conductive alloy palm-wraps (`2d6` Non-Lethal Vitality stun trauma per `LAW-10`, `+1` `Unarmed` kata balance) & pocket harmonic rod. **Clean Down-Tier (LAW-35):** `TL 2` *Carved Heartwood / Bone Totem Focus* \= **`CR 7 (70 Cr)`** (`Base 5 [40 Cr] x 1.75`, `0` Flaw). |
| **Aetherite Ritual Focus Matrix** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 16`** | **`832 Cr`** | `1 Socket`; `Base 15 (640 Cr) x 1.30 (+1 CR)`; stabilized geometric Aetherite-quartz prism or hard-light augury deck granting a `+2` tool bonus to `Attune` centering and *Meticulous* ritual invocations. |
| **Silk-Weave Adept Vestments & Deflector Sash** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | `TL 3` | **`CR 19`** | **`1,920 Cr`** | Wearable Domain (`DR 8` ballistic-weave robes \+ **`15 MP Matrix Point`** harmonic screen recharging `5 MP/round` per `LAW-02`; stacks `+1 DR` per `5`\-point secondary domain layer under Cross-Domain Diminishing Returns `LAW-03` with `0` Agility/channeling penalty); `Base 15 (640 Cr) x 3.00 (+4 CR)`. |
| **Cranial Neural-Resonance Amplifier** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | `TL 3` | **`CR 20`** | **`2,560 Cr`** | `Base 20 (2,560 Cr)`; `2 CP` / `1 Node` subdermal or temple-shunt neural headset carrying **mandatory EUFT Cr / WS hardware cost (LAW-13)**; grants `+2` `Attune` telemetry stability and hands-free MESH/psi-ops monitoring (`LAW-37` secular Syndicate standard). |
| **Harmonic Force-Conduit Staff** ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit)) | `TL 3` | **`CR 22`** | **`4,480 Cr`** | `2 Sockets`; `Base 20 (2,560 Cr) x 1.75 (+2 CR)`; two-handed resonance quarterstaff (`2d8` Kinetic/Force direct Health damage per `LAW-10`, **Weapon Penetration 2** per `LAW-02`, seamless *Channel Smite* & *Empowered Strike* conduit). **Jury-Rigged Variant (LAW-35):** Outworlds *Scrap-Conduit Rod* \= **`CR 17 (1,120 Cr)`** (`-5 CR`, `25%` Cr; *Unreliable* discharge stall on `2d10` Natural `2–3`). |
| **Masterwork Psycholith Halo-Crown** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit) & [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit)) | `TL 4` | **`CR 32`** | **`71,680 Cr`** | `1 Socket`; `Base 30 (40,960 Cr) x 1.75 (+2 CR)`; hovering psycho-reactive Aetherite-ceramic **Psycholith** crown (`LAW-40`) projecting **`35 MP Matrix Points`** (`10 MP/round` recharge) \+ `DR 10` Metaphysical domain ward (`+2` Cross-Domain DR when layered over `DR 8` vestments \= `DR 12` total per `LAW-03`) and `+2` Concentration (`Attune`). |

# **Part IV — Adept Character Visuals: Composable Layer-1 \+ Layer-2 HI-FI INK Matrix (01. ADEPT — 11 Polities)**

Per **`LAW-42`** (**`RIP-079`**), all static rendering tokens, technical shot framing templates (`FORM 1` through `FORM 6`), and `NEGATIVE PROMPT` guardrails reside exclusively in standalone root authority [00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). Combine any **Layer-1 (\[CONTENT PROMPT\])** persona below with its **Layer-2 (\[GUIDANCE PROMPT\])** polity style/palette/tokens and select a runtime `FORM` (`1. MASTER`, `2. CLOSE-UP`, or `3. CHARACTER CONCEPT SHEET`) from [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit):

* **Career Persona Spectrum:** Psionic, Arcanist, Mystic, Shaman, Monastic Martial Artist. **Core Visual Focus:** Power, Ritual Discipline, Inner Strength.

### **1\. IMPYRIUM DOMINION ([1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit))**

* **CONTEXT (\[CONTENT PROMPT\]):** A sanctioned `Impyrium Psion` Centurion floating slightly above the stone floor, wearing pristine white state robes over gilded ceramic plate armor. No blindfolds; they regulate their `ML 3` mental discipline through sheer composure and a golden *Halo-Interface* crown hovering behind their head (`LAW-37` & `LAW-40`).  
* **STYLE (\[GUIDANCE PROMPT\]):** Secular Imperial Grandeur, Solar Psionic Discipline.  
* **PALETTE:** White Silk, Burnished Gold, Psionic Cyan-White.  
* **ATMOSPHERE / TOKENS:** Hovering Halo-Interface, levitation, serene expression, immaculate grooming, disciplined power.

### **2\. INCORPORATED PLANETARY SYNDICATION ([1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit))**

* **CONTEXT (\[CONTENT PROMPT\]):** A Corporate Psi-Ops Consultant in a bespoke white executive suit (`LAW-37` secular transhumanism). Zero superstitious trappings—only sleek neural-amplifier temple headsets and luminous cyan-blue eyes projecting telemetry.  
* **STYLE (\[GUIDANCE PROMPT\]):** Corporate Transhumanism, Clinical Secular Psionics.  
* **PALETTE:** Stark White, Hologram Blue, Brushed Silver, Slate Grey.  
* **ATMOSPHERE / TOKENS:** Haptic data-gloves, smart-glass displays, floating market charts, cold analytical efficiency.

### **3\. THE DRACON DYNASTY ([1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit))**

* **CONTEXT (\[CONTENT PROMPT\]):** A Dragon-Clan Shaman clad in overlapping scale-mail and heavy highland furs, channeling elemental fire and arc-lightning through a carved draconic bone-and-crystal totemic staff.  
* **STYLE (\[GUIDANCE PROMPT\]):** Elemental Draconic Feudalism, Primal Resonance.  
* **PALETTE:** Charred Obsidian Black, Magma Red, Ash Grey, Burnished Bronze.  
* **ATMOSPHERE / TOKENS:** Rising smoke, drifting embers, draconic scales, heavy totemic staff, raw elemental discharge.

### **4\. OUTWORLD ALLIANCES ([1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit))**

* **CONTEXT (\[CONTENT PROMPT\]):** A Wasteland Mystic wrapped in sun-bleached tattered ponchos and salvaged environmental gear, wielding a resonance staff jury-rigged from repurposed xeno-relic hardware patch-strapped to an alloy rod.  
* **STYLE (\[GUIDANCE PROMPT\]):** Outland Dust-Frontier Mysticism, Salvage-Conduit Savant.  
* **PALETTE:** Dust Brown, Oxidized Rust, Faded Turquoise, Unstable Yellow-Green Energy.  
* **ATMOSPHERE / TOKENS:** Scrap-metal talismans, wind-whipped hair, luminescent skin circuit-tattoos, frontier grit.

### **5\. COALITION OF INDEPENDENT WORLDS ([1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit))**

* **CONTEXT (\[CONTENT PROMPT\]):** An Under-Spire Conduit in `TL 3` urban tactical streetwear—layered utility hoodies and harness straps (`LAW-35`)—tracing neon sigil-arrays in hard-light graffiti while dosing alchemical neuro-stimulants in a rain-slicked alley.  
* **STYLE (\[GUIDANCE PROMPT\]):** Shadow-Metropolis Occultism, Neon-Grid Street Mysticism.  
* **PALETTE:** Neon Magenta-Pink, Wet Asphalt Black, Rain Slate Grey, Chemical Green.  
* **ATMOSPHERE / TOKENS:** Glowing irises, reagent vials, etched ritual blades, rain-drenched alleyway reflections.

### **6\. THE AULURAN CLANS ([1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit))**

* **CONTEXT (\[CONTENT PROMPT\]):** A Canopy Grove-Tender with symbiotic bark-textured dermal plates and flowering vines woven through living carapace armor, surrounded by drifting clouds of golden-cyan bioluminescent spores.  
* **STYLE (\[GUIDANCE PROMPT\]):** Biomorphic Canopy Resonance, Symbiotic Bio-Mysticism.  
* **PALETTE:** Living Canopy Green, Heartwood Brown, Spore Gold, Bioluminescent Cyan.  
* **ATMOSPHERE / TOKENS:** Living heartwood staff, blooming symbiotes, gentle spore-glow, ecological harmony.

### **7\. ALTERIAN ENCLAVE ([1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit))**

* **CONTEXT (\[CONTENT PROMPT\]):** An Alterian High Arcanist draped in levitating, multi-layered Aether-silk vestments of intricate geometric weave with floating pauldrons of hard light, weaving rotating crystalline mandalas in mid-air.  
* **STYLE (\[GUIDANCE PROMPT\]):** High Aether-Technomancy, Alterian Aeld Elegance.  
* **PALETTE:** Royal Sapphire Blue, Pearl White, Gold Filigree, Arcane Violet.  
* **ATMOSPHERE / TOKENS:** Levitating grimoire-crystals, resonance diadems, exact geometric mandalas, effortless grace.

### **8\. IMPYRIUM ASCENDANCY ([1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit))**

* **CONTEXT (\[CONTENT PROMPT\]):** An Ascendancy Mind-Walker (`Impyrium Psion`) in clean, minimalist pleated vestments of white and soft dove-grey accented by a smooth *Psycholith* collar-node, meditating suspended in mid-air through pure telekinetic equilibrium without weapons (`LAW-40`).  
* **STYLE (\[GUIDANCE PROMPT\]):** Contemplative Psycho-Physical Harmony, Ascendancy Psionic Asceticism.  
* **PALETTE:** Pristine Psycholith White, Soft Grey, Sky Blue, Brushed Silver.  
* **ATMOSPHERE / TOKENS:** Effortless levitation, telekinetic poise, calm focus, curvilinear minimalism.

### **9\. ENTARI COMBINE ([1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit))**

* **CONTEXT (\[CONTENT PROMPT\]):** A Combine Trade-Seer dealing in probability and market precognition, dressed in layered saffron-and-teal merchant finery and fanning floating augury cards formed of refractive hard-light holograms.  
* **STYLE (\[GUIDANCE PROMPT\]):** Mercantile Augury, Cosmopolitan Diviner.  
* **PALETTE:** Saffron Yellow, Combine Teal, Burnished Gold, Refractive Prism Light.  
* **ATMOSPHERE / TOKENS:** Mint trade-coins, hard-light augury cards, filigree jewelry, welcoming smile, opulent bazaar poise.

### **10\. MEKAN COLLECTIVE ([1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit))**

* **CONTEXT (\[CONTENT PROMPT\]):** *The Algorithm* — a zero-organic, multi-ringed geometric Consensus machine chassis (`LAW-39`) surrounded by orbiting mathematical fractals and phase-lattice equations, directly editing local dimensional variables.  
* **STYLE (\[GUIDANCE PROMPT\]):** Zero-Organic Algorithmic Metaphysics, Fractal Reality Compilation.  
* **PALETTE:** Matte Titanium Grey, Data-Lattice Violet, Void Grid Black, Coolant Cyan.  
* **ATMOSPHERE / TOKENS:** Phase-shifted local geometry, orbiting polyhedra, suspended numerical matrices, absolute machine logic.

### **11\. KITIN COLLECTIVE — THE STAR HIVE ([1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit))**

* **CONTEXT (\[CONTENT PROMPT\]):** A Manelli Chorus-Weaver with twin cranial antennae pulsing luminous cyan, clad in sleek glossy obsidian Hive-Resin vestments threaded with emerald hemocyanin conduits, projecting harmonic psionic shockwaves.  
* **STYLE (\[GUIDANCE PROMPT\]):** Psionic Biocracy, Star-Hive Chorus Conduit.  
* **PALETTE:** Glossy Obsidian Black, Pulsating Cyan, Proto-Flux Emerald Green, Hive-Amber.  
* **ATMOSPHERE / TOKENS:** Cranial antennae, cyan psi-corona, living resin vestments, telepathic harmonic ripples.  
* **BASTION Socratic Co-Design Prompts:**  
  5. Did your Adept awaken their discipline inside an institutional crucible—such as an Altherian crystal spire, an Ascendancy *Psycholith* sanctum, or a Premian corporate psi-ops lab—or through raw, untutored survival amid Outworld anomalies?  
  6. When Essence runs dry mid-engagement (`0` Essence), do they hold disciplined meditative reserve behind *Centering* and *Combat Casting*, or push straight into *The Burn* (`2` direct Health per `1` Essence per `LAW-20`) to turn the tide?
