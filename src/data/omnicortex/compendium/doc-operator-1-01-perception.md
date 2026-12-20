---
id: "doc-operator-1-01-perception"
name: "1.01 Perception"
fileName: "1.01.Perception.md"
relPath: "operator/character_creation/1.01.Perception.md"
driveDocId: "1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA"
isMasterDoc: false
masterDocId: "doc-operator-1-01-character-creation"
category: "operator_rule"
parent: "doc-operator-1-01-character-creation"
order: 9
perspective: "operator"
entry_type: "Character Creation Rule"
tl: 3
ml: 0
cost: 0
tags: ["operator","core-rules","modular-rule","character_creation","1.01.perception","mechanics"]
updatedAt: "2026-12-20T07:56:34.515Z"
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



# ***1.01.05 PERCEPTION & DETECTION (1.01.PERCEPTION)***

* **Queue ID & Roster Tag:** Q-009 \| \[CORE MODULE — CLEAN EDITION\]  
* **Compendium Location:**[Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3) / [operator/](https://drive.google.com/drive/folders/109K_I7o5DR2hs828GwaiDMdxCcEPpr0m) / [character\_creation/](https://drive.google.com/drive/folders/1BHoc07oUDNnTeNg_Ij-y2Mu9cPZahDia) (309 Active Compendium Modules \| 83 Playable Species \+ 12 Lineage Hubs \| 100 Optional 80-CP Suggested Archetypes)  
* **Parent Chapter Hub & Baseline Authority:** [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (Q-004) \| [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (Q-001) \| [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit)  
* **Focus Statement:** Complete canonical rules for the Wisdom (WIS)-based Perception Track (LAW-44), single-attribute skill governance with zero double-statted skills across Alertness (WIS), Insight (WIS), Technology (INT), and Attune (WIS), point-for-point Intellect (INT) bonus or penalty scaling on Perception (Alertness), Social (Insight), and Tech (Technology), pure WIS \+ Attune Meta Perception, Active and Passive detection thresholds, and standardized environmental detection modifiers.

# ***OVERVIEW & MECHANICAL AUTHORITY BLOCK***

Every rule, formula, and character creation procedure in **Volume I: The Operator's Manual** ([operator/](https://drive.google.com/drive/folders/109K_I7o5DR2hs828GwaiDMdxCcEPpr0m)) is governed by these canonical mechanical invariants:

* **Core Resolution Roll & Combat Ties:** 2d10 \+ Skill Rank \+ Attribute Modifier \+ Situational Modifiers vs. Challenge Rating (CR). Unopposed checks meet-or-beat static CR; in opposed combat rolls, **Defender Wins All Ties** (attacker must strictly exceed Defense).  
* **Advantage & Disadvantage:** Roll `+1d10` per stack of Advantage (keep the highest 2 dice) or Disadvantage (keep the lowest 2 dice). Opposing stacks cancel 1-for-1.  
* **Critical Hit Resolution (Natural 20 or expanded threat range 19, 18 on 2d10):** Rolled Dice \+ 10 (20 becomes 30, 19 becomes 29, 18 becomes 28\) \+ 2x Base Weapon Damage Dice \+ Static Modifiers \+ Weapon/Elemental Critical Effect & Hit Location Impediment (there is **NO Vitality-to-Health bypass**: lethal weapon attacks already strike Health directly, whereas non-lethal stun/subdual crits strike Vitality).  
* **Fumble Resolution (Natural 2 or expanded fumble range 3, 4 on 2d10):** Replaces rolled dice with a flat \-10 (Base Score \- 10\) \+ Situational Complication.  
* **Character Point (CP) Economy (150 CP Starting Budget):** Starting Operators receive **150 Character Points (CP)**, allocated either via 150-CP Concept-Driven Free-Build or optionally guided by an **80-CP Suggested Archetype Guidance Package** ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit): Primary Attribute at \+3 \= 15 CP; Secondary Attribute at \+2 \= 10 CP; 4 Essential Skills at Rank 6 \= 24 CP; 6 Supporting Skills at Rank 3 \= 18 CP; 2 Signature Traits at 1 CP each \+ 3 Recommended Core Features at 9 CP, or 6 CP discounted with 3 CP flex \= 13 CP) plus **70-CP Customization (LAW-58)**.  
* **Symmetrical 3-Pillar Sociological Background Allocations (0 CP Baseline):** [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit), [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit), and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) each grant **20 Skill Ranks (20 SR) \+ 2 Free Traits \+ Recommended Features discount eligibility** (-1 CP discount: 2 CP instead of 3 CP Standard, minimum 1 CP, covering several curated features or a feature group), totaling **60 Background Skill Ranks \+ 6 Free Background Traits** at 0 CP (Extra Traits \= 1 CP each).  
* **Universal 1-for-1 CP Pricing, Advancement (AP) & Personal TL / ML Cap:** \+5 CP per \+1 Attribute, \-5 CP refund per \-1 Attribute penalty, 1 CP per 1 Base Skill Rank (Ranks 0–20, Creation Cap Rank 11), 1 CP per 1 Specialization Rank (Ranks 1–10 at Base 6+, unlocking Ranks 21–30), and **\+1 Skill Check or Specific Save Modifier \= 1 CP** across Operators, all 83 Species, Companions, Bestiary, and Cosmic Entities. Post-creation advancement uses **Award Points (AP)** exclusively (1 AP \= 1 CP; Force Field shields use **Matrix Points (MP)**, and weapon armor-piercing uses **Weapon Penetration**). Personal Tech and Metafocus Levels default to **Baseline TL 3 & Baseline ML 3** (+10 CP per \+1 up to **Maximum Playable Operator TL 5 & ML 5 at \+20 CP**; Non-Player TL 6 Progenitor / ML 6 Cosmic plot-device/artifact tiers; \+10 CP downgrade refund per \-1 step below 3, 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34).  
* **Dual-Track Vitality vs. Health, Synthetic Structure (SP) Repair, Force Field MP & Cross-Domain Armor Stacking:** Biological characters start with **Base 30 Vitality** (non-lethal endurance and buildup, overflowing to Health **only at 0 Vitality**; **Rapid Recovery:** 10 \+ STA (min 5\) Light Rest or 100% Full Rest) and **Base 30 Health** (direct lethal weapon and high-trauma tolerance; **Slow Recovery:** 0 Light Rest or 5 \+ STA (min 1\) Full Rest, doubled 2x under CR 15 Medicine Long-Term Care). Synthetics ([1.03.Synthetics](https://docs.google.com/document/d/16gwxtuBDsZEc0shPDl3mYRCxnyCvQMNxTxgly2alNQo/edit)) and Constructs combine both into **Base 60 Structure Points (SP)** (restoring SP requires **Structure Repair** via [1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit) at **Vocation (Engineer) Rank 6+** and comparable TL and ML equipment against **Base CR \= 15 \+ Structure Damage Taken to Target Area**). All pools scale strictly at **\+5 points per 1 CP** spent (Suggested Max: 60 each or 120 SP; **NEVER scaled by Stamina**). Incoming damage resolves across (1) Outer Force Field (Field DR into **Matrix Points (MP)**), (2) **Cross-Domain Diminishing Returns Armor Stacking** (Effective Stacked DR \= Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5))) minus **Weapon Penetration**, and (3) **Stamina (STA) Base Toughness** down to a 0 damage floor.  
* **Personal Hindrance Cap (+10 CP Maximum), Mandatory Augmentation Credit Cost (LAW-13) & Active Save Synergy (LAW-16):** Personal character Hindrances ([1.09 HINDRANCES](https://docs.google.com/document/d/1jK0tndd2EEV4XZRosTg6Ke2QPzlkhvxUHAuz2rxrVU8/edit)) grant at most **\+10 CP** during creation (**innate Species disadvantages, Non-Attribute \= \-25 CP, Stigmas, and voluntary personal TL/ML downgrade refunds per LAW-34 are 100% exempt**). Per **LAW-13**, all augmentations ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) carry straight CP costs **and a mandatory EUFT Credit (Ꞓ) / Wealth Score (WS) hardware cost** whether paid or indebted. Per **LAW-16**, Attribute Checks and Saving Throws ([1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit)) gain **\+1 per full 5 points over CR 10** from a logically connected auxiliary Skill Check.

# ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE***

| *Perception Track Mode* | *Paired Skill (Single-Stat Base)* | *Active Perception Check Formula* | *Passive Detection Threshold* | *Primary Observational & Operational Domain* |
| :---- | :---- | :---- | :---- | :---- |
| ***Perception (Default)*** | ***Alertness (WIS)*** | ***2d10 \+ WIS \+ Alertness Rank \+ INT Bonus/Penalty \+ Mods*** | ***10 \+ WIS \+ Alertness Rank \+ INT Bonus/Penalty*** | ***General environmental vigilance, spotting traps, ambushes, and sensory cues (+INT point-for-point bonus or penalty).*** |
| ***Social Perception*** | ***Insight (WIS)*** | ***2d10 \+ WIS \+ Insight Rank \+ INT Bonus/Penalty \+ Mods*** | ***10 \+ WIS \+ Insight Rank \+ INT Bonus/Penalty*** | ***Reading body language, vocal cadence, emotional subtext, hidden motives, and lies (+INT point-for-point bonus or penalty).*** |
| ***Tech Perception*** | ***Technology (INT)*** | ***2d10 \+ WIS \+ Technology Rank \+ INT Bonus/Penalty \+ Mods*** | ***10 \+ WIS \+ Technology Rank \+ INT Bonus/Penalty*** | ***Operating sensor arrays, scanning electronics, and spotting structural/technical anomalies (+INT bonus/penalty; non-Perception theory checks roll single-stat 2d10 \+ INT \+ Rank).*** |
| ***Meta Perception*** | ***Attune (WIS)*** | ***2d10 \+ WIS \+ Attune Rank \+ Mods*** | ***10 \+ WIS \+ Attune Rank*** | ***Detecting Resonance phenomena, arcane weaves, psionic activity, and dimensional rifts (pure WIS \+ Attune Rank; 0 INT bonus or penalty).*** |

# ***PART II — COMPLETE UNABRIDGED PROFILES & RULES ENTRIES***

## ***1\. WISDOM (WIS) PERCEPTION BASE & SINGLE-STAT SKILL GOVERNANCE (LAW-44)***

Perception in Tangent uses a character's **Wisdom (WIS)** score ([1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit)) as its foundational base attribute, paired directly with the ranks of the appropriate observational skill—eliminating double-attribute base stats across the entire [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit) roster:

* **Zero Double-Statted Skills:** Every skill in [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit) is governed by a single canonical Ability Score—**Alertness** (WIS), **Insight** (WIS), **Technology** (INT), and **Attune** (WIS). No skill carries two base attributes attached to the skill itself.  
* **Perception Track Base & Intellect Bonus/Penalty:** All four modes on the Persona Folio's **Perception Track** start from **Wisdom (WIS) \+ Appropriate Skill Rank**. To reflect analytical pattern-recognition and cognitive processing, the three mundane/analytical Perception Track scores—**Perception (Alertness)**, **Social (Insight)**, and **Tech (Technology)**—gain a **point-for-point Bonus (or Penalty) equal to the character's Intellect (INT) score**, whereas **Meta Perception (Attune)** relies purely on intuitive Resonance (**WIS \+ Attune Rank**, with zero Intellect bonus or penalty).

## ***2\. DEFAULT ENVIRONMENTAL PERCEPTION (ALERTNESS)***

In standard situations where a character is scanning their surroundings or attempting to notice anything out of the ordinary, their **Wisdom (WIS)** Perception base is combined with their **Alertness** skill ranks ([1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)) and their point-for-point **Intellect (INT)** bonus (or penalty):

* **Active Perception (Alertness) Check:** 2d10 \+ WIS \+ Alertness Skill Rank \+ INT Bonus/Penalty \+ Modifiers vs. CR (or Opposed Stealth)  
* **Passive Perception (Alertness) CR:** 10 \+ WIS \+ Alertness Skill Rank \+ INT Bonus/Penalty

This represents general environmental vigilance and the ability to spot visual, auditory, olfactory, or tactile sensory cues indicating concealed threats, hidden mechanisms, or unusual activity.

## ***3\. FOCUSED PERCEPTION TRACKS: SOCIAL, TECH & META (LAW-44)***

Three specialized skills—**Insight**, **Technology**, and **Attune**—pair with the **Wisdom (WIS)** Perception base across interpersonal, technological, and metaphysical detection domains:

* **Social Perception (Insight — WIS Skill \+ INT Bonus/Penalty):** Governed by [1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit) (single-stat governing attribute WIS), Social Perception adds **Insight** ranks to the **WIS** Perception base plus a point-for-point **INT** bonus or penalty (Active: 2d10 \+ WIS \+ Insight Rank \+ INT Bonus/Penalty \+ Modifiers; Passive: 10 \+ WIS \+ Insight Rank \+ INT Bonus/Penalty)—picking up subtle social cues, micro-expressions, body language, and vocal cadence to discern hidden emotions, motivations, and deceptions (typically opposed by a target's **Bluff** check).  
* **Tech Perception (Technology — INT Skill on WIS Perception Base \+ INT Bonus/Penalty):** Governed by [1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit) (single-stat governing attribute INT on general non-Perception academic/schematic recall checks: 2d10 \+ INT \+ Technology Rank), **Tech Perception** uses the **WIS** Perception base \+ **Technology** ranks \+ a point-for-point **INT** bonus or penalty (Active: 2d10 \+ WIS \+ Technology Rank \+ INT Bonus/Penalty \+ Modifiers; Passive: 10 \+ WIS \+ Technology Rank \+ INT Bonus/Penalty)—operating technological sensory devices and diagnostic arrays, sweeping sensor telemetry, and spotting concealed electronic traps or structural weak points.  
* **Meta Perception (Attune — Pure WIS \+ Attune Rank):** Governed by [1.07.Metaphysics](https://docs.google.com/document/d/1-eH-k69QEo-yrA8YljpoBAKFOiPkEFniH_FgzO4y9IY/edit) (single-stat governing attribute WIS), **Meta Perception** adds **Attune** ranks directly to the **WIS** Perception base with **zero Intellect bonus or penalty** (Active: 2d10 \+ WIS \+ Attune Rank \+ Modifiers; Passive: 10 \+ WIS \+ Attune Rank)—detecting Resonance signatures, reading arcane weaves or psionic activity, and sensing dimensional rifts through pure intuitive attunement.

## ***4\. ENVIRONMENTAL & SITUATIONAL MODIFIERS***

The Architect may apply situational modifiers to Perception checks based on ambient visibility, range, sensor interference, and operational focus. The following standardized benchmarks guide table adjudication alongside Architect discretion ([3.00 COMBAT](https://docs.google.com/document/d/1AAzeqnC2sjISentMrVmij0L4fpakQVwJ5LrCLrkWV14/edit), [1.07.Mechanics.TimeAndFocus](https://docs.google.com/document/d/1roCsGGlpQGo-Czpxv8SzjRZ_WXnmuQdF8Kut58QU3nM/edit)):

* **Distance:** \-1 penalty per 10 feet of distance (or per sensor range increment in vehicular and starship scanning).  
* **Dim Light / Partial Concealment:** \-2 to \-5 penalty on visual detection checks (mitigated or negated by *Low-Light Vision* or *Darksight*).  
* **Total Darkness / Blinded:** Visual detection checks fail automatically unless the character possesses *Darksight*, *Blindsight*, *Echolocation*, *Thermal Sight*, or an equivalent non-visual sensory mode.  
* **Distracted / Focused Task:** \-5 penalty to both passive and active Perception checks while absorbed in a demanding Focused Task ([1.07.Mechanics.TimeAndFocus](https://docs.google.com/document/d/1roCsGGlpQGo-Czpxv8SzjRZ_WXnmuQdF8Kut58QU3nM/edit)) or stationary deep sniper concentration.

## ***WALKTHROUGH EXAMPLE: MULTI-MODAL PERCEPTION TRACK (LAW-44)***

An Operator with **Wisdom \+1** and **Intellect \+2** uses **WIS (+1)** as their Perception Base and applies **\+2 INT** point-for-point to Perception, Social, and Tech (while Meta uses pure WIS):

* **Default Perception (Alertness):** To spot a concealed mechanical trap, they roll 2d10 \+ 1 (WIS) \+ Alertness Rank \+ 2 (INT Bonus) \= 2d10 \+ 3 \+ Alertness Rank (Passive CR \= 13 \+ Alertness Rank).  
* **Social Perception (Insight):** To read hidden tension during a parley, they roll 2d10 \+ 1 (WIS) \+ Insight Rank \+ 2 (INT Bonus) \= 2d10 \+ 3 \+ Insight Rank (Passive CR \= 13 \+ Insight Rank).  
* **Tech Perception (Technology):** To sweep sensor telemetry or scan unfamiliar precursor circuitry, they roll 2d10 \+ 1 (WIS) \+ Technology Rank \+ 2 (INT Bonus) \= 2d10 \+ 3 \+ Technology Rank (Passive CR \= 13 \+ Technology Rank; whereas a non-Perception Technology theory check rolls single-stat 2d10 \+ 2 \[INT\] \+ Technology Rank).  
* **Meta Perception (Attune):** To locate a cloaked Resonance weave, they roll pure 2d10 \+ 1 (WIS) \+ Attune Rank (Passive CR \= 11 \+ Attune Rank, with zero INT modifier). Conversely, a feral scout with **Wisdom \+3** and **Intellect \-1** applies the **\-1 INT penalty** to Perception (+2 \+ Alertness), Social (+2 \+ Insight), and Tech (+2 \+ Technology), while retaining their full **\+3 \+ Attune** on Meta Perception.


