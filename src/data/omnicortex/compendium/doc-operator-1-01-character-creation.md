---
id: "doc-operator-1-01-character-creation"
name: "1.01 CHARACTER CREATION"
fileName: "1.01 CHARACTER CREATION.md"
relPath: "operator/1.01 CHARACTER CREATION.md"
driveDocId: "1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM"
isMasterDoc: true
masterDocId: "doc-operator-1-01-character-creation"
category: "operator_rule"
parent: "1.00 OPERATOR CORE RULES (SOURCE OF TRUTH)"
order: 4
perspective: "operator"
entry_type: "Core Rulebook"
tl: 3
ml: 0
cost: 0
tags: ["operator","core-rules","source-of-truth","1.01 character creation","mechanics"]
updatedAt: "2026-12-20T07:56:34.506Z"
costs:
  bp: 0
  credits: 0
  nodes: 0
  sockets: 0
  strain: 0
  focus: 0
  ap: 0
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



# ***1.01 CHARACTER CREATION***

* **Queue ID & Roster Tag:** Q-004 \| \[CHAPTER HUB — CLEAN EDITION\]  
* **Compendium Location:** [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3) / [operator/](https://drive.google.com/drive/folders/109K_I7o5DR2hs828GwaiDMdxCcEPpr0m) (309 Active Compendium Modules \| 83 Playable Species \+ 12 Lineage Hubs \| 100 Optional 80-CP Suggested Archetypes)  
* **Baseline Mathematical Authority:** [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (Q-001) \| [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) \| [1.00 INTRODUCTION](https://docs.google.com/document/d/1xlMcxhyrf1KL8R5ruEvQA2V6roc72k73GakMYqYluuM/edit) (Q-002) \| [1.00.Glossary](https://docs.google.com/document/d/1-f3RAns1CeMgQ0kG4GxlJfQ_2kp-6pFOOKNrQzeB3q8/edit) (Q-003)  
* **Focus Statement:** The master index, foundational overview, and complete Operator Persona Template of the **Tangent SF RP** creation pipeline, establishing the three-part Character Concept framework, the **150 Character Point (CP)** starting budget (Optional 80-CP Suggested Archetype Guidance (+ 70-CP Customization) OR 150-CP Concept-Driven Free-Build (LAW-58)), the **60 Background Skill Ranks \+ 6 Free Background Traits \+ Pillar Recommended Features** (across Faction, Origin, and Occupation), the `./character_creation/` directory index, and the unabridged Persona Folio template and Quick Start Chassis rules.

# ***OVERVIEW & MECHANICAL AUTHORITY BLOCK***

Every rule, formula, and character creation procedure in **Volume I: The Operator's Manual** (`operator/`) is governed by these canonical mechanical invariants:

* **Core Resolution Roll & Combat Ties:** `2d10 + Skill Rank + Attribute Modifier + Situational Modifiers vs. Challenge Rating (CR)`. Unopposed checks meet-or-beat static CR; in opposed combat rolls, **Defender Wins All Ties** (attacker must strictly exceed Defense).  
* **Advantage & Disadvantage:** Roll `+1d10` per stack of Advantage (keep the highest 2 dice) or Disadvantage (keep the lowest 2 dice). Opposing stacks cancel 1-for-1.  
* **Critical Hit & Fumble Resolution (`00.02` Canonical Formula):**  
  * **Critical Hit (Natural 20 or expanded threat range 19, 18 on 2d10):** Rolled Dice \+ 10 (20 becomes 30, 19 becomes 29, 18 becomes 28\) \+ 2x Base Weapon Damage Dice \+ Static Modifiers \+ Weapon/Elemental Critical Effect & Hit Location Impediment (there is **NO Vitality-to-Health bypass**: lethal weapon attacks already strike Health directly, whereas non-lethal stun/subdual crits strike Vitality).  
  * **Fumble (Natural 2 or expanded fumble range 3, 4 on 2d10):** Replaces rolled dice with a flat \-10 (Base Score \- 10\) \+ Situational Complication.  
* **Character Point (CP) Economy (150 CP Starting Budget):** Starting Operators receive **150 Character Points (CP)**, structured as Optional 80-CP Suggested Archetype Guidance (+ 70-CP Customization) OR 150-CP Concept-Driven Free-Build (LAW-58) ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit)):  
  * **Primary Attribute at `+3`:** `15 CP` (`+5 CP` per `+1`)  
  * **Secondary Attribute at `+2`:** `10 CP` (`+5 CP` per `+1`)  
  * **4 Essential Skills at Rank 6 (Trained):** `24 CP` (`1 CP` per Rank)  
  * **6 Supporting Skills at Rank 3 (Novice):** `18 CP` (`1 CP` per Rank)  
  * **2 Signature Traits (1 CP each) \+ 3 Recommended Core Features (9 CP — or 6 CP discounted with 3 CP flex):** 13 CP  
  * **Customization Budget:** `70 CP`  
* **Symmetrical 3-Pillar Sociological Background Allocations (0 CP Baseline):** [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit), [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit), and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) each grant **20 Skill Ranks (20 SR) \+ 2 Free Traits \+ Recommended Features discount eligibility** (-1 CP discount: 2 CP instead of 3 CP Standard, minimum 1 CP, covering several curated features or a feature group), totaling **60 Background Skill Ranks \+ 6 Free Background Traits** at 0 CP (Extra Traits \= 1 CP each).  
* **Universal 1-for-1 CP Pricing & Advancement (AP):** \+5 CP per \+1 Attribute, \-5 CP refund per \-1 Attribute penalty, 1 CP per 1 Base Skill Rank (Ranks 0–20, Creation Cap Rank 11), 1 CP per 1 Specialization Rank (Ranks 1–10 at Base 6+, unlocking Ranks 21–30), and **\+1 Skill Check or Specific Save Modifier \= 1 CP** across Operators, all 83 Species, Companions, Bestiary, and Cosmic Entities. Post-creation advancement uses **Award Points (AP)** exclusively (1 AP \= 1 CP; Force Field shields use **Matrix Points (MP)**, and weapon armor-piercing uses **Weapon Penetration**).  
* **Dual-Track Vitality vs. Health, Synthetic Structure (SP) Repair, Force Field MP & Cross-Domain Armor Stacking:** Biological characters start with **Base 30 Vitality** (non-lethal endurance and systemic buildup: subdual blows, exhaustion, fatigue, infections, diseases, non-lethal toxins, environmental stress, channeling strain, and 50% Concussive; overflows to Health **only at 0 Vitality**; **Rapid Recovery:** 10 \+ STA (min 5\) Light Rest or 100% Full Rest) and **Base 30 Health** (direct lethal weapon and high-trauma tolerance; **Slow Recovery:** 0 Light Rest or 5 \+ STA (min 1\) Full Rest, doubled 2x under CR 15 Medicine Long-Term Care). Synthetics ([1.03.Synthetics](https://docs.google.com/document/d/16gwxtuBDsZEc0shPDl3mYRCxnyCvQMNxTxgly2alNQo/edit)) and Constructs combine both into **Base 60 Structure Points (SP)** (restoring SP requires **Structure Repair** via [1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit) **(Engineer) Rank 6+** and equipment of the comparable Tech Level (TL) and, where applicable, Metafocus Level (ML) of the Synthetic against **Base CR \= 15 \+ Structure Damage Taken to Target Area**). All pools scale strictly at  **\+5 points per 1 CP** spent (Suggested Max: 60 each or 120 SP; **NEVER scaled by Stamina**). Incoming damage resolves across (1) Outer Force Field (Field DR into **Matrix Points (MP)**), (2) **Cross-Domain Diminishing Returns Armor Stacking** (Effective Stacked DR \= Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5))) minus **Weapon Penetration**, and (3) **Stamina (STA) Base Toughness** down to a 0 damage floor.  
* **Personal Hindrance Cap (+10 CP Maximum):** Personal character Hindrances ([1.09 HINDRANCES](https://docs.google.com/document/d/1jK0tndd2EEV4XZRosTg6Ke2QPzlkhvxUHAuz2rxrVU8/edit)) grant at most **\+10 CP** during creation. **Innate Species-level disadvantages (including Non-Attribute \= \-25 CP per missing attribute on Constructs and Entities) and Stigmas are exempt from this 10-point cap.**

# ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE***

| Pipeline Stage / Subsystem | Canonical Module Reference | Core Allocation / Formula | Primary Role in Operator Creation |
| :---- | :---- | :---- | :---- |
| 1\. Concept & Identity | [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) | Narrative Background, Personality, and Operational Role | Defines the Operator's dramatic premise, squad niche, and factional anchor. |
| 2\. Character Points (CP) | [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) | 150 CP (Optional 80-CP Suggested Archetype Guidance (+ 70-CP Customization) OR 150-CP Concept-Driven Free-Build (LAW-58)) | Establishes the universal point-buy currency across all creation stages. |
| 3\. Pipeline I: Identity | [1.01.PipelineIdentity](https://docs.google.com/document/d/1VbbE0iTE7svdiHpk3NFC4kKhHbUR_bgrzj81L9qWA3w/edit) | Ability Scores (5 CP per \+1), Species, Faction (20 SR), Origin (20 SR), Occupation (20 SR) | Locks in biological heritage and grants 60 Background SR, 6 Free Traits (2+2+2), and Pillar Recommended Features (-1 CP discount) at 0 CP. |
| 4\. Pipeline II: Capabilities | [1.01.PipelineCapabilities](https://docs.google.com/document/d/1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw/edit) | Tech & Meta Levels (Baseline TL 3 & ML 3 \= 0 CP, max Operator TL 5 & ML 5), Pools (+5 per CP), Hindrances (+10 CP cap), Features (3 or 2 CP), Skills (1 CP per Rank), Augmentations | Configures technological and metaphysical baseline, survivability capacities, flaws, talents, and cybernetics. |
| 5\. Pipeline III: Wealth & Meta | [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) | Starting WS, Golden Rule (CR at or below WS), Liquidity Gap, Awakened & Invocations | Equips the Operator via EUFT Wealth leverage and unlocks Metaphysic Disciplines. |
| 6\. Attributes & Saves | [1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit) | STR (Might), AGI (Reflex), STA (Fortitude), INT (Reason), WIS (Willpower), CHA (Etiquette) | Governs raw capability checks, active and passive Saving Throws (2d10 \+ 2 \+ 2\*Attr), and Skill Synergy. |
| 7\. Perception & Detection | [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) | LAW-44 WIS Perception Track (2d10 \+ WIS \+ Rank \+ INT Mod for Alertness, Insight, Technology; pure 2d10 \+ WIS \+ Attune with 0 INT) | Resolves environmental awareness, metaphysical sensing, social reading, and technical scanning. |
| 8\. Vitality, Health & Structure | [1.01.VitalityHealthStructure](https://docs.google.com/document/d/1Lc0Ss-SZLnwu29d23cx89NXtzux5YLjzxdU0ONnRS5Q/edit) | Base 30 Vitality / 30 Health (60 SP) \+ 5 per 1 CP; STA \= Base Toughness | Tracks non-lethal endurance/buildup (Vitality, fast recovery) vs. direct lethal weapon trauma (Health, slow recovery) and Synthetic Structure Repair (zero Stamina pool scaling). |
| 9\. Karma & Plot Points | [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) | Base 3 Karma Points (Session Reset); Negative Karma Limit \= CHA \+ 1 | Provides meta-currency for Advantage (I Got This), rerolls, condition relief, and heroic feats. |
| 10\. Movement Modes | [1.01.Movement](https://docs.google.com/document/d/1F4he4gJcp_QWzAaVg-7B-MijuBaOI_T9Awobs56X9xo/edit) | Ground (30 ft), Flying (2x), Swimming (0.5x), Climbing, Burrowing, Flicker | Standardizes tactical paces, subtlety penalties, aerial maneuverability, and fatigue checks. |
| 11\. Rest, Death & Dying | [1.01.RestAndDying](https://docs.google.com/document/d/1LJBq1SH3t6UBCiYZ9r_GcCZN1oq9KXhQk885HOpuZbA/edit) | Full Rest (6–8 hrs), Light Rest (1–3 hrs), Stability \= STA \+ 5 (CR 10 \+ 1 per round), Revivification (-5 AP Debt & 0 Karma) | Manages differential recovery, Synthetic Structure Repair, the Mortality State at 0 Health, and resuscitation penalties. |
| 12\. Experience & Tiers | [1.01.Experience](https://docs.google.com/document/d/1PbEsE6e45XxDinb2L7x-W3DK4cD9JBuklv2BM2sg-uU/edit) | 1 AP \= 1 CP (+1 Increment Rule); Tier 1 (150–199 CP) to Tier 4 (450+ CP) | Tracks Session and Story Awards and long-term progression across the four Power Scale Tiers. |

# ***PART II — COMPLETE UNABRIDGED PROFILES & RULES ENTRIES***

## ***1\. INTRODUCTION TO CHARACTER CREATION***

Players embark on a thrilling, customizable adventure across the Tangent universe where they hold the power to shape their character's capabilities, allegiances, and destiny. This customization system grants players the freedom to craft unique and unforgettable characters that resonate with their playstyles and preferences.

A diverse range of species awaits players, each possessing distinct attributes and abilities that influence the course of their journey. From Humans, known for their adaptability and resilience, to mystical Alterian Elves with an innate affinity for magic and the Resonance, the choice of species sets the biological and cultural foundation for a character's strengths and weaknesses.

Furthermore, players can delve into a rich array of planetary and habitat origins, uncovering the profound impact of their character's past on their present and guiding their future. Whether raised in a bustling urban metropolis, a serene agricultural village, a nomadic spacer flotilla, or an enlightened enclave, each origin bestows unique advantages, formative traits, recommended features, and skills that shape a character's journey.

The game further immerses players in a vibrant galaxy populated by various competing factions and diverse occupations. Aligning with a faction grants access to exclusive resources, cultural aesthetics, training, and missions, allowing players to forge alliances and shape the interstellar political landscape. Additionally, choosing an occupation provides specialized skills, career traits, and baseline wealth tailored to specific playstyles. From skilled warriors to cunning covert operatives and wise scholars, each occupation offers a distinct path toward character development.

Players have the ability to create characters that are not only powerful and effective in the field but also possess intriguing personalities and captivating backstories. Every decision made during character creation has a lasting mechanical and narrative impact, ensuring that each character is truly unique and memorable. Every character is a reflection of the player's creativity and strategic thinking, making the journey through this immersive world a truly personal and unforgettable experience.

## ***2\. CONCEPT***

To start the character creation process, players should first envision a general concept for their character. This involves thinking about several key aspects that will shape their character's identity and operational role in the game:

* **Background:** What is the character's background and upbringing? This includes their family, social status, education, and life experiences. Background will shape the character's personality, skills, and worldview.  
* **Personality:** What kind of person is the character? Are they brave, analytical, cunning, compassionate, or something else entirely? Personality traits will guide the character's decisions and interactions with others.  
* **Role:** What role will the character play in the game world and within their squad? Will they be a hero, a villain, a supporting specialist, a diplomat, a front-line vanguard, a technomancer, or something else? This will influence the character's goals, motivations, and the types of challenges they will face.  
* **Walkthrough Example (Concept):***Xy'larra is from a merchant clan of Alterian Elves; she is a seasoned diplomat with a thirst for exploration. She is driven by a deep curiosity about the vastness of the galaxy and a desire to forge connections with newly contacted cultures.*

## ***3\. CHARACTER POINTS (150 CP STARTING BUDGET)***

Players are given **150 Character Points (CP)** at the start of character creation—which may be allocated via Optional 80-CP Suggested Archetype Guidance (+ 70-CP Customization) OR 150-CP Concept-Driven Free-Build (LAW-58) ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit))—in addition to the foundational **60 Background Skill Ranks, 6 Free Background Traits (2 Faction \+ 2 Origin \+ 2 Occupation), and Pillar Recommended Features discount eligibility (-1 CP)** gained at **0 CP** from the character's Faction, Origin, and Occupation packages. These points are used to purchase various aspects of their character from any section they choose, including:

* **Ability Scores (5 CP per \+1 or \-5 CP per \-1):** The six basic ability scores (*Strength, Agility, Stamina, Intellect, Wisdom, Charisma*), with human averages of \+0. Both inside a **Species Package** ([1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit)) and during post-species customization, raising an Ability Score costs a straight **5 CP per \+1** and penalties refund **\-5 CP per \-1** (zero package discount; maximum starting raw score of \+4 before species or augmentation modifiers; racial paragon ceiling is 5 \+ Species Modifier).  
* **Vitality, Health & Structure (1 CP per \+5 Points — Dual-Track Integrity & Zero Stamina Scaling):** Biological characters begin with **Base 30 Vitality** (non-lethal endurance and buildup, overflowing to Health **only at 0 Vitality**; **Rapid Recovery:** 10 \+ STA (min 5\) Light Rest or 100% Full Rest) and **Base 30 Health** (direct lethal weapon and high-trauma tolerance; **Slow Recovery:** 0 Light Rest or 5 \+ STA (min 1\) Full Rest, doubled 2x under CR 15 Medicine Long-Term Care). Synthetics ([1.03.Synthetics](https://docs.google.com/document/d/16gwxtuBDsZEc0shPDl3mYRCxnyCvQMNxTxgly2alNQo/edit)) and Constructs combine both into **Base 60 Structure Points (SP)** (restoring SP requires **Structure Repair** via [1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit) **(Engineer) Rank 6+** and equipment of the comparable Tech Level (TL) and, where applicable, Metafocus Level (ML) of the Synthetic against **Base CR \= 15 \+ Structure Damage Taken to Target Area**). Pools scale strictly at **\+5 points per 1 CP spent** (Suggested Starting Maximum: **60 Vitality and 60 Health**, or **120 SP**). **Stamina NEVER increases Vitality or Health pools;** instead, the Stamina Modifier subtracts point-for-point from incoming wound damage as **Base Toughness** after Force Field Matrix Points (MP) and Cross-Domain Diminishing Returns Armor DR.  
* **Species Package (Variable CP):** This includes the base species and any associated biological abilities, traits, attribute adjustments (+5 CP per \+1 or \-5 CP per \-1), and species skill ranks (1 CP per 1 Rank, 5 CP per 5 Ranks) ([1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit)). CP cost of a Species package is variable.  
* **Faction, Origin and Occupation (0 CP):** These do not cost Character Points, but grant foundational skills, recommended features, and traits ([1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit), [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit), and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit)). In total, they grant **60 Skill Ranks** (20 SR Faction \+ 20 SR Origin \+ 20 SR Occupation), **6 Free Traits** (2 Faction \+ 2 Origin \+ 2 Occupation), and **Pillar Recommended Features discount eligibility** (-1 CP discount: 2 CP instead of 3 CP Standard, minimum 1 CP, covering several curated features or a feature group) at **0 CP** to ground the character with baseline competencies. Extra traits beyond the six free selections cost **1 CP each**.  
* **Technology (TL) & Metafocus (ML) Levels (0 CP at Baseline TL 3 & ML 3 — Maximum Playable Operator Cap TL 5 & ML 5):** Zero CP cost at the galactic personal baselines of **Tech Level 3 (Space Age)** and **Metafocus Level 3 (Standard Resonance Integration)**. Increasing personal TL (High Tech) or personal ML (High Meta) above 3 costs **\+10 CP per \+1 level** up to a strict **maximum playable Operator level of TL 5 and ML 5** (+10 CP for TL 4 or ML 4; \+20 CP maximum for TL 5 or ML 5). Anything from **TL 6 Progenitor / ML 6 Cosmic (Non-Player)** represents hyper-experimental, theoretical, ancient precursor artifact, or cosmic plot-device phenomena—generally incomprehensible, dangerous, and unstable, with strictly limited Operator use, access, or possession. Reducing personal TL (*Technologically Impaired*) or personal ML (*Metaphysically Impaired*) below 3 grants a **10 CP Hindrance per \-1 level** (-10 CP at Level 2, \-20 CP at Level 1, \-30 CP at Level 0; 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34, whereas innate Species shifts are exempt; distinct from EUFT hardware \+/-5 Crafting CR per 1 TL).  
* **Skills (1 CP per 1 Rank, 5 CP per 5 Ranks):** These represent a character's learned abilities and expertise ([1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)). Skills cost a straight **1 CP per 1 Base Skill Rank** (Ranks 0–20, maximum starting rank at creation is **Rank 11 \[Expert\]**) and **1 CP per 1 Specialization Rank** (Ranks 1–10 at Base Rank 6+, unlocking Ranks 21–30).  
* **Features (3 CP Standard or 2 CP Recommended):** These are special abilities, talents, or enhancements that can be acquired through various means ([1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit)). Features have a base cost of **3 CP**, adjusted by \-1 CP (to **2 CP**) when listed as a **Recommended Feature** by the character's Species, Faction, Origin, Occupation, or Archetype (minimum cost of **1 CP** per feature).  
* **Hindrances (Up to \+10 CP Maximum):** Personal flaws and drawbacks of a character ([1.09 HINDRANCES](https://docs.google.com/document/d/1jK0tndd2EEV4XZRosTg6Ke2QPzlkhvxUHAuz2rxrVU8/edit)) taken to gain bonus Character Points, up to a strict maximum of **\+10 CP** during creation. **Innate Species-level disadvantages (including Non-Attribute \= \-25 CP per missing attribute on Constructs and Entities) and Xeno/Cybernetic Stigmas are exempt from this 10-point cap.**  
* **Augmentations (Straight CP \+ Anatomical Nodes \+ Mandatory EUFT Credit/Wealth Cost \+ Stigma):** Enhanced with permanent cybernetic, bioware, or meta-tech modifications ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)). Commonplace civilian utility implants (TL 3+) cost **0 CP**, **0 Nodes**, and **0 Stigma**, whereas invasive augmentations cost straight **Character Points** (**2 CP** standard limbs, organs, neuralware, and subdermal armor; **1 CP** limb or sensory sub-options and TL 5 half-CP apex mods; **10 CP** Full Body Conversion, or **5 CP** at TL 5—with zero discounted bundle feature) alongside **Anatomical Node Capacity** (200 Nodes or 20 Sockets humanoid chassis: 10 Head, 50 Torso, 30 each Arm, 40 each Leg) and **Augmentation Stigma Thresholds** (1–3 Invasive Mods \= Minor \-2, 4–6 Mods \= Moderate \-4, 7+ Mods or FBC \= Severe \-6). **Mandatory EUFT Hardware Cost:** Every augmentation—both 0-CP civilian ware and CP-purchased invasive implants—carries a mandatory **Credit (Ꞓ) / Wealth Score (WS) cost** just like all physical gear ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit)), whether covered via WS auto-buy (Item CR at or below WS), paid in liquid Credits via the Liquidity Gap, or financed through debt (such as the *Indebted* Hindrance or factional/corporate sponsorship).  
* **Meta Discipline (Awakened Feature \+ Skill/Invocation CP):** Developing metaphysical capabilities, such as magic or psychic powers ([4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit)). The **Awakened** Feature is required to access **Attune** and the Metafocus Disciplines, while the **Special Ability** Feature allows a character to use specific invocation effects without deep discipline training (regardless of the source).  
* **Property (Wealth Score, Credits, Crafting, Conjuration, or Benefit):** Equipped with essential tools and belongings ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit)). Property is obtained via the **Wealth Score (WS)** (secured auto-buy transaction against the character's worth when Item CR is at or below WS), **Credits** for paying the Liquidity Gap \= Value(Item CR) \- Value(WS), **Crafting** items with the character's or allies' skills and materials via the Productivity Engine, **Conjuration** using Metafocus arts to create a temporary or permanent item (if temporary, there is 0 CP cost and it fades away at the end of the scene or sooner; permanent conjured items kept on the character folio require CP purchase), or the **Benefit** Feature.  
* **Walkthrough Example (Character Points):** *Xy'larra has **150 CP** to spend throughout the character creation pipeline, alongside her 60 free Background Skill Ranks, 6 Free Background Traits (2 Faction \+ 2 Origin \+ 2 Occupation), and Pillar Recommended Features discount eligibility.*

## ***4\. CHARACTER CREATION & CORE STATS DIRECTORY INDEX***

* **Pipeline Part I: Identity & Background** ([1.01.PipelineIdentity](https://docs.google.com/document/d/1VbbE0iTE7svdiHpk3NFC4kKhHbUR_bgrzj81L9qWA3w/edit), Q-005) — *Ability Scores, Species Package, Faction (**20 SR \+ 2 Traits**), Origin (**20 SR \+ 2 Traits**), and Occupation (**20 SR \+ 2 Traits**) Selection (with full Xy'larra walkthrough)*  
* **Pipeline Part II: Capabilities, Vitality & Loadout** ([1.01.PipelineCapabilities](https://docs.google.com/document/d/1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw/edit), Q-006) — *Tech & Meta Levels (**Baseline TL 3 & ML 3**, max Operator TL 5 & ML 5), CP-Scaled Vitality, Health & Structure Pools (**Base 30 \+ 5 per CP**), Personal Hindrances (**\+10 CP** cap), Recommended Features, Skills, and Augmentations*  
* **Pipeline Part III: Property, Starting Wealth & Meta** ([1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit), Q-007) — *Property Acquisition, Starting Wealth Score, The Golden Rule, Liquidity Gap, Financial Status Hierarchy, and Meta Awakening*

Detailed rules and reference tables for Attributes, Saving Throws, Perception, Vitality, Health, Structure, Karma, Movement Modes, Rest, Dying, and Award Point Advancement are organized in `./character_creation/`:

* **Attributes & Saving Throws** ([1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit), Q-008) — *Attribute costs (**5 CP** per **\+1**), general checks, active and passive saving throws (**2d10 \+ 2 \+ 2\*Attr** and **CR 12 \+ 2\*Attr**), all 5 Skill Synergy examples (**\+1** per **5** points over **CR 10**), and full unabridged profiles for Strength (Might), Agility (Reflex), Stamina (Fortitude), Intellect (Reason), Wisdom (Willpower), and Charisma (Etiquette)*  
* **Perception & Detection** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit), Q-009) — *LAW-44 Wisdom Perception Track (**INT \+ WIS** Mod \+ Rank; 0 INT on Attune), default **Alertness** detection checks, focused sensory types (**Attune**, **Insight**, **Technology**), and environmental modifiers*  
* **Vitality, Health & Structure** ([1.01.VitalityHealthStructure](https://docs.google.com/document/d/1Lc0Ss-SZLnwu29d23cx89NXtzux5YLjzxdU0ONnRS5Q/edit), Q-010) — *Dual-Track CP-scaled pools (**Base 30 Vitality** non-lethal buildup vs. **Base 30 Health** direct lethal trauma; **Base 60 SP** Constructs, **\+5** per **1 CP**, suggested max **60 or 120 SP**, zero Stamina pool scaling), Synthetic Structure Repair (**Vocation (Engineer) 6+**, comparable TL and ML tools, **CR 15 \+ Area Damage**), Stamina Base Toughness, and 50/50 Concussive damage splitting*  
* **Karma & Plot Points** ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit), Q-011) — *Karma Pool basics, session reset, spending the 5 canonical 1-KP actions (**I Got This**, **Not What I Meant**, **Shake it Off**, **Second Wind**, By Will Alone — 0 KP on Metaphysics per LAW-20), Plot Points, and Negative Karma (**CHA \+ 1** debt limit)*  
* **Movement Modes** ([1.01.Movement](https://docs.google.com/document/d/1F4he4gJcp_QWzAaVg-7B-MijuBaOI_T9Awobs56X9xo/edit), Q-012) — *Ground (**Walk**, **Jog**, **Running**, **Sprinting**, **Crawl**, **Slow Crawl**), Flying (**Flight**, **Sail**, **Surge**, **Diving**, **Gliding**, **Hover**), Swimming (**Swimming**, **Glide**, **Stroke**, **Treading**), Climbing (**Climbing**, **Scaling**, **Fast Ascent**, **Fast Descent**), Burrowing, Flicker, and Movement Fatigue rules*  
* **Rest, Death & Dying** ([1.01.RestAndDying](https://docs.google.com/document/d/1LJBq1SH3t6UBCiYZ9r_GcCZN1oq9KXhQk885HOpuZbA/edit), Q-013) — *Full Rest (**100% Vit**, **5 \+ STA Health**), Light Rest tiers (**Nap**, **Lounging**, **Light Duty**: **10 \+ STA Vit**, **0 Health**), Synthetic Structure Repair (**Vocation (Engineer) 6+**, **CR 15 \+ Area Damage**), The Unified Mortality State at 0 Health (**Stability Points \= STA \+ 5** or **WIS \+ 5** non-corporeal; escalating **Fortitude Save CR 10 \+ 1 per round**, self-stabilize by 5+, external **CR 15 Medicine**, instant death at 0 Stability or **single hit at or above STA**), and Revivification (**\-5 Award Points (AP) Debt** and 0 Karma)*  
* **Experience & Advancement** ([1.01.Experience](https://docs.google.com/document/d/1PbEsE6e45XxDinb2L7x-W3DK4cD9JBuklv2BM2sg-uU/edit), Q-014) — *Story Awards, Session Awards (**1–3 AP**), Epic Actions, **Award Points (1 AP \= 1 CP)**, the **\+1** Increment Rule, and The Power Scale Table (Tiers 1–4)*

## ***5\. OFFICIAL OPERATOR PERSONA TEMPLATE, FOLIO SHEET REFERENCE & QUICK START CHASSIS***

### ***5.01. OPERATOR PERSONA DOSSIER & SHEET FIELDS***

* **Core Identity Block:**  
  * **Name:** Operator full name / callsign  
  * **Concept:** Three-part Background, Personality, and Operational Role summary  
  * **Archetype Chassis *(80-CP Optional Template)*:** Sentinel / Operative / Visionary / Savant selection ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit))  
  * **Species:** Playable Species or Sub-Species ([1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit))  
  * **Faction:** Cultural or political allegiance ([1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit))  
  * **Origin:** Planetary or habitat upbringing ([1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit))  
  * **Occupation:** Career and vocational background ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit))  
* **Biometrics & Background Block:**  
  * **Age:** Chronological / physiological age  
  * **Gender:** Operator gender / pronouns  
  * **Height:** Stature (`ft/in` or `cm`)  
  * **Weight:** Mass (`lbs` or `kg`)  
  * **Personality / Motive:** Core temperament, drives, and bonds  
  * **Description / Style:** Physical appearance, clothing, and factional HI-FI visual style profile (00.03)  
* **Attributes & Derived Saving Throws Block:**  
  * *Sheet Rule Note: Base human score is 0\. Cost is **5 CP** per \+1 (-5 CP refund per \-1). Secondary attributes (**Active Saves \= 2d10 \+ Base**; **Passive Save CR \= 10 \+ Base**) derive from their parent Attribute as **Base \= 2 \+ (Attribute \* 2\)** and may be increased independently at **1 CP** per \+1 point:*  
    * **Strength (`STR`)** \-\> **Might (Save)**  
    * **Agility (`AGI`)** \-\> **Reflex (Save)**  
    * **Stamina (`STA`)** \-\> **Fortitude (Save)**  
    * **Intellect (`INT`)** \-\> **Reason (Save)**  
    * **Wisdom (`WIS`)** \-\> **Willpower (Save)**  
    * **Charisma (`CHA`)** \-\> **Etiquette (Save)**  
* **Derived Stats & Integrity Block:**  
  * **Initiative:** Base is `Reflex Save` (`2d10 + Reflex Save + Modifiers`)  
  * **Perception (LAW-44 WIS Perception Track):** Standard Perception checks roll **2d10 \+ WIS \+ Skill Rank \+ INT Mod** across **Alertness** (Sensory), **Insight** (Social), and **Technology** (Technical), or pure **2d10 \+ WIS \+ Attune Rank** (Meta Perception with 0 INT)  
  * **Vitality:** **Base 30** (+5 per 1 CP spent; Suggested Max 60; non-lethal endurance and buildup, overflows only at 0 Vitality; Rapid Recovery: 10 \+ STA Light Rest or 100% Full Rest; never scaled by Stamina)  
  * **Health:** **Base 30** (+5 per 1 CP spent; Suggested Max 60; direct lethal weapon and trauma tolerance; Slow Recovery: 0 Light Rest or 5 \+ STA Full Rest, doubled 2x under CR 15 Medicine Long-Term Care; never scaled by Stamina)  
  * **OR Structure (SP):** Combined Vitality \+ Health (**Base 60 SP**, \+5 SP per 1 CP, Suggested Max 120 SP) for Synthetics and Construct anatomies (restoring SP requires **Vocation (Engineer) Rank 6+** and comparable TL and ML equipment against **CR \= 15 \+ Area Damage**)  
  * **Force Field Matrix Points (MP) & Base Toughness:** Active Field Generators absorb incoming damage via Pre-Matrix Field DR and temporary **Matrix Points (MP)** (20 MP personal TL 4 baseline, recharging 5 MP/round while unbreached) before physical Armor DR ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)); **Stamina (STA) Modifier** then subtracts point-for-point down to a 0 minimum damage floor.  
  * **Karma:** **3 (Base)** — refreshes at the start of every session (*Karmic Blessing (3 CP Standard / 2 CP Recommended) \= \+2 Max KP*)  
  * **Plot Points:** Awarded per scenario/story arc at Architect discretion  
  * **Tech Level (TL):** Baseline TL 3 (0 CP; \+10 CP TL 4, \+20 CP max Operator TL 5; 10 CP Hindrance per \-1 TL below 3, 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34; TL 6 Progenitor / ML 6 Cosmic (Non-Player))  
  * **Meta Level (ML):** Baseline ML 3 (0 CP; \+10 CP ML 4, \+20 CP max Operator ML 5; 10 CP Hindrance per \-1 ML below 3, 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34; TL 6 Progenitor / ML 6 Cosmic (Non-Player))  
  * **Essence:** STR \+ AGI \+ STA \+ INT \+ WIS \+ CHA \+ Attune Rank (+5 Essence per 1 CP direct pool upgrade; Overchannel Burn inflicts 2 unmitigated Vitality per 1 Essence past 0 (overflowing to Health only at 0 Vitality per LAW-54))  
  * **Wealth Rating (`WS`):** EUFT Wealth Score (`Auto-Buy` personal gear where `Item CR <= WS`)  
  * **Movement Speeds:**  
    * **Walk:** Typically base speed of `30 ft` per `6-second` round  
    * **Swim:** Typically `1/2` Walk speed (`15 ft`)  
    * **Climb:** Typically `1/2` Walk speed on Easy surfaces (`15 ft`)  
    * **Fly:** Typically `2x` Walk speed (`60 ft`) when flight-capable  
* **Complete Master Skill Roster on the Operator Persona Sheet:**  
  * *Sheet Rule Note: Skills cost 1 CP per rank. Characters receive \+20 SR from Faction, \+20 SR from Origin, and \+20 SR from Occupation (60 SR at 0 CP), plus any specific Species skill ranks. Persona Sheet columns track SKILL RANK \| ATT/BASE MOD \| TTL.*  
*   
* 

| Skill Category | Sub-Group | Canonical Skills (88 Canonical Skills / 94 Foci-Expanded Tracks — [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)) |
| :---- | :---- | :---- |
| **1\. Physical** | Core Physical (4) | Acrobatics, Athletics, Piloting, Stealth |
| **2\. Mental** | Core Mental (4) | Academics, Alertness, Medicine, Technology |
| **2\. Mental** | Knowledge (19) | Appraisal, Business, Computers, Culture, History, Investigation, Language, Logistics, Metaphysics, Nature, Navigation, Nobility, Physics, Religion, Sabotage, Science, Survival, Tactics, Trade |
| **2\. Mental** | Vocation (27) | Administrator, Alchemist, Ambassador, Architect, Archivist, Armorer, Artist, Artificer, Broker, Celebrity, Constable, Courtesan, Culinarian, Demolitionist, Electrician, Engineer, Farmer, Groundskeeper, Handler, Laborer, Mechanic, Researcher, Salvager, Soldier, Tailor, Transporter, Weaponsmith |
| **3\. Social** | Manipulation (7) | Barter, Bluff, Diplomacy, Insight, Intimidate, Leadership, Streetwise |
| **3\. Social** | Expression (12) | Acting, Comedy, Dancing, Disguise, Keyboard, Legerdemain, Oratory, Percussion, Singing, String, Style, Wind |
| **4\. Combat** | Archaic (4), Modern (2), Advanced (2) | **Archaic:** Defense, Melee, Ranged, Unarmed; **Modern:** Ballistic, Heavy Weapons; **Advanced:** Energy, Heavy Energy |
| **5\. Metafocus** | Conduit & 6 Disciplines (1 \+ 12 Foci) | **Conduit:** Attune (requires **Awakened**). **Dimension:** Summoning, Teleport. **Energy:** Elemental, Force. **Entropy:** Chaos, Order. **Illusion:** Phantasm, Shadow. **Matter:** Enhancement, Transmutation. **Mental:** Projection, Sense. |

* **Metafocus, Invocations & Special Abilities Sheet Block:**  
  * *Sheet Rule Note: Accessing Discipline skills and `Attune` requires the* **`Awakened`** ***Feature** (taken per Discipline) and/or the* **`Special Ability`** ***Feature**. Once unlocked, `Attune`, Discipline skills, Invocations, and Special Abilities advance at `1 CP` per rank, governed by the character's aligned key attribute score.*  
  * **Invocations:** Specific spells/powers added as a Specialization to Discipline Skill checks involving that effect.  
  * **Special Abilities:** Abilities built as Invocations but independent of Discipline Skills (requires the `Special Ability` Feature; neither `Awakened` nor Discipline skill ranks are required).  
* **Hindrances / Disadvantages, Traits, Features, Augmentations & Loadout Blocks:**  
  * **Personal Hindrances:** Personal flaws and drawbacks granting bonus CP up to **\+10 CP maximum** (innate Species disadvantages, Non-Attribute \-25 CP, and Stigmas are exempt). Record: Hindrance Name \| Granted CP \| Mechanical Effect.  
  * **Traits:** Record **Species Traits**, **Faction, Origin & Occupation Free Traits (6 total: 2 \+ 2 \+ 2 at 0 CP)**, and **Purchased Additional Traits (1 CP each)**.  
  * **Features:** Standard cost 3 CP each; **Recommended Features** (by Species, Faction, Origin, Occupation, or Archetype) cost 2 CP (-1 CP discount, minimum 1 CP).  
  * **Augmentations:** Commonplace civilian utility implants (TL 3+) cost **0 CP**, **0 Nodes**, and **0 Stigma**; invasive augmentations cost straight **CP** (**2 CP** standard major implants, **1 CP** limb/sensory sub-options or TL 5 half-CP apex mods, **10 CP** Full Body Conversion or **5 CP** at TL 5\) plus **Anatomical Node Capacity** (200-Node humanoid chassis) and **Augmentation Stigma** (1–3 Minor \-2, 4–6 Moderate \-4, 7+ or FBC Severe \-6) ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)). **All augmentations carry a mandatory EUFT Credit (Ꞓ) / Wealth Score (WS) hardware cost** (whether covered via WS auto-buy, paid in liquid Credits, or financed through debt/sponsorship). Record: Augmentation Name \| CP Cost \| Node Cost \| Credit/WS Cost \| Effect.  
  * **Combat Attacks (`Weapon 1`, `Weapon 2`, `Weapon 3` \+ `Attack Notes`):** Track `Weapon Name | Attack Score | Damage | Penetration / Range / Critical Notes`.  
  * **Armor Location & Effective Stacked DR (6 Hit Locations \+ Armor Notes):** Track Defense Type, Force Field MP, and **Cross-Domain Diminishing Returns Armor DR** (Effective Stacked DR \= Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5)) across *Biological/Natural*, *Cybernetic/Subdermal*, *Metaphysical*, and *Wearable/Exosuit* domains—+1 DR per 5-point stage on each secondary domain layer; same-domain worn garments non-stacking) across **Head**, **Torso**, **Right Arm**, **Left Arm**, **Right Leg**, and **Left Leg**.  
  * **Property & Assets:** Separate ledger sections for **Gear**, **Mecha** (vehicles/walkers), **MetaTech** (Resonance-powered devices), **Other Property** (bases/real estate/trade cargo), and **Notes / Miscellaneous**.  
* **Character Point (CP) Expenditure Tracker:**  
  * **Starting CP:** `150 CP` (Optional 80-CP Suggested Archetype Guidance (+ 70-CP Customization) OR 150-CP Concept-Driven Free-Build (LAW-58))  
  * **Personal Hindrances CP (+):** \+0 to \+10 CP maximum *(Species disadvantages, Non-Attribute \-25 CP, and Stigmas tracked inside Species Package)*  
  * **Total CP Available:** `150 + Personal Hindrances CP` (up to `160 CP` personal ceiling)  
  * **Species Package Cost (-):** Variable CP (straight `5 CP` per `+1` Attr, `-5 CP` per `-1`, `1 CP` per Skill Rank, plus Species Traits/Features)  
  * **Attributes & Saves Cost (-):** Purchased raw Attribute increases (`5 CP` per `+1`) and direct Save increases (`1 CP` per `+1`)  
  * **Vitality / Health / Structure Pool Cost (-):** `1 CP` per `+5` points above Base `30 / 30` (`60 SP`)  
  * **Tech & Meta Level Adjustment:** 0 CP at Baseline TL 3 and ML 3 (+10 CP Level 4, \+20 CP max Operator Level 5; 10 CP Hindrance per \-1 below 3, 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34; TL 6 Progenitor / ML 6 Cosmic (Non-Player))  
  * **Skills Cost (-):** Purchased Skill, Specialization, and Invocation ranks (`1 CP` per rank) beyond the `60` free Background SR  
  * **Features & Augmentations Cost (-):** Purchased Features (3 CP base or 2 CP Recommended, min 1 CP) and direct invasive Augmentation CP (0 CP civilian; 2 CP standard / 1 CP sub-option or TL 5 / 10 CP FBC or 5 CP TL 5; hardware Credit/WS cost tracked separately under Property & Wealth)  
  * **Additional Traits Cost:** 1 CP per extra Trait beyond the 6 free Background Traits  
  * **Total CP Spent & Remaining CP:** Must balance cleanly to `Total CP Available`.

### ***5.02. QUICK START RULES FOR CHARACTER BUILDING ("THE CHASSIS")***

This rapid-reference summary outlines the core baseline ("The Chassis") for constructing a mathematically balanced Operator:

1. **1\. The Resource Pool (Character Points):**  
   * **Starting Base:** Every character begins with exactly **`150 CP`** (Optional 80-CP Suggested Archetype Guidance (+ 70-CP Customization) OR 150-CP Concept-Driven Free-Build (LAW-58)).  
   * **Hindrances:** Players may select personal flaws or disadvantages to increase their pool up to **`+10 CP maximum`**.  
2. **2\. Attributes & Saves:**  
   * **Base Value:** Human baseline is `0`.  
   * **Cost:** Attributes cost **`5 CP`** for every `+1` (`-5 CP` per `-1`).  
   * **Maximums:** Suggested starting raw maximum is **`+4`** (adjusted by specific Species modifiers; paragon ceiling `5 + Species Mod`).  
   * **Saves:** Secondary attributes (**Might, Reflex, Fortitude, Reason, Willpower, Etiquette**) derive directly from their parent attribute as **`2 + (2 * Parent Attribute)`** and may be increased independently at **`1 CP per +1 point`**.  
3. **3\. The Sociological Chassis (Free Skill Packages — `60 SR` at `0 CP`):**  
   * Instead of purchasing every skill from zero, characters inherit foundational training from their lifepath:  
     * **Origin *(Where you are from)*:** Grants **`+20 Skill Ranks (20 SR)`** (distributed among listed Origin Skills).  
     * **Faction *(Who you align with)*:** Grants **`+20 Skill Ranks (20 SR)`** (distributed among Faction Skills).  
     * **Occupation *(What you do)*:** Grants **`+20 Skill Ranks (20 SR)`** (distributed among Professional Skills).  
4. **4\. Skills & Benchmark Competency Titles:**  
   * **Cost:** Purchasing additional skills outside the free packages costs **`1 CP per rank`** (starting creation cap: **Rank 11 \[Expert\]**).  
   * **Ranks Scale (Benchmarked Competency Titles):**  
     * **Novice:** Ranks `1–5`  
     * **Trained:** Ranks `6–10`  
     * **Expert:** Ranks `11–15`  
     * **Master:** Ranks `16–20`  
     * **Grand Master:** Ranks `21–25`  
     * **Pinnacle:** Ranks `26–30`  
     * *(Note: Grand Master and Pinnacle ranks denote an advanced specialist, representing combined skill and specialization ranks.)*  
5. **5\. Traits:**  
   * **Definition:** Minor benefits or specific narrative variations (e.g., Trade Tools, Cultural/Professional Background).  
   * **Free Allotment:** Players receive **6 Free Background Traits at 0 CP** (**2 Faction \+ 2 Origin \+ 2 Occupation**).  
   * **Cost:** Additional traits may be purchased for **`1 CP each`**.  
6. **6\. Features:**  
   * **Definition:** Special abilities, profound training, or mechanical advantages (e.g., *Lightning Reflexes*, *Skill Specialization*, *Awakened*).  
   * **Cost & Discount Rule:** Standard Features cost **`3 CP`** each. If a Feature is explicitly listed as **Recommended** by the character's Species, Faction, Origin, Occupation, or Archetype, its cost is reduced by **`1 CP`** to **`2 CP`** (minimum cost is always `1 CP`).  
7. **7\. Metaphysics (Magic & Psionics):**  
   * **Prerequisite:** To access Metafocus Disciplines (Magic, Psionics, Divine), a character **MUST** possess the **`Awakened`** Feature.  
   * **The Metafocus Triad Mechanic:** You purchase ranks in **`Attune`** (the channel/accuracy check), a specific **`Discipline Skill`** (the domain/power check), and optionally acquire **`Invocations`** (specific spells/abilities added as a specialization of the discipline—possessing the Invocation as a Specialization also allows taking **10** on the Discipline check, though **Attune** is rolled as normal).  
8. **8\. Derived Vitality, Health & Structure:**  
   * **Vitality (Non-Lethal Endurance & Buildup):** Tracks subdual and stun blows, exhaustion, movement fatigue, infections, diseases, non-lethal toxins, environmental stress, channeling strain, Essence Overchannel Burn (2 unmitigated Vitality per 1 Essence past 0, overflowing to Health only at 0 Vitality), and 50% of Concussive shockwaves; overflows into Health **only at 0 Vitality**. **Rapid Recovery:** 10 \+ STA (min 5\) per Light Rest (max 4 per day) or 1-KP Second Wind; 100% on Full Rest (6–8 hrs).  
   * **Health (Direct Lethal Trauma Tolerance):** Tracks direct weapon damage, severe injuries, ongoing Bleed, 50% of Concussive impacts, and 0 Vitality overflow (never buffered by Vitality first). **Slow Recovery:** 0 on Light Rest; 5 \+ STA (min 1\) per Full Rest (doubled 2x under CR 15 Medicine Long-Term Care).  
   * **Structure (SP) & Synthetic Repair:** Synthetics and Construct anatomies combine both into **Base 60 SP** (+5 SP per 1 CP, Suggested Max 120 SP; zero Stamina pool scaling). Restoring physical SP damage requires **Vocation (Engineer) Skill Rank 6+** and equipment of the comparable Tech Level (TL) and, where applicable, Metafocus Level (ML) of the Synthetic against **Base Repair CR \= 15 \+ Structure Damage Taken to Target Area**.

   * **Canonical Base & Scaling:** Both Vitality and Health have a canonical base of **30** (60 SP combined) and increase separately at **\+5 points per 1 CP** spent (Suggested Max 60 each or 120 SP; never scaled by Stamina).


