---
id: "doc-operator-1-01-karma"
name: "1.01 Karma"
fileName: "1.01.Karma.md"
relPath: "operator/character_creation/1.01.Karma.md"
driveDocId: "17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc"
isMasterDoc: false
masterDocId: "doc-operator-1-01-character-creation"
category: "operator_rule"
parent: "doc-operator-1-01-character-creation"
order: 11
perspective: "operator"
entry_type: "Character Creation Rule"
tl: 3
ml: 0
cost: 0
tags: ["operator","core-rules","modular-rule","character_creation","1.01.karma","mechanics"]
updatedAt: "2026-12-13T11:10:30.628Z"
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



# ***1.01.07 KARMA & PLOT POINTS (1.01.KARMA)***

* **Consolidation Queue ID:** Q-011 (\[CORE MODULE — CLEAN EDITION\] — Tangent SFRP v1.0/operator/character\_creation/1.01.Karma)  
* **Parent Chapter Hub:** [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit)  
* **Canonical Formula & Errata Authority:** [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) and [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) (309 Active Compendium Modules \| 83 Playable Species \+ 12 Lineage Hubs \| 100 Optional 80-CP Suggested Archetypes)  
* **Companion Cross-References:** [1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit) · [1.01.RestAndDying](https://docs.google.com/document/d/1LJBq1SH3t6UBCiYZ9r_GcCZN1oq9KXhQk885HOpuZbA/edit) · [1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit) · [1.08.KarmaFeatures](https://docs.google.com/document/d/12_sILRWMfyyu4z_Om2C8CNAYMdFJtnPKSO2ujZLpji0/edit) · [1.08.DisciplineFeatures](https://docs.google.com/document/d/1hAHkjJhz7ROlK6A704qTUn_W-3nFtEqDi4VI7rxJY8s/edit) · [4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit)  
* **Focus Statement:** Complete rules for the **Karma Pool (Base 3 KP)**, Session Reset restoration, **Karmic Blessing (+2 Max KP, capped at Base 3 \+ max(0, Sum of All 6 Permanent Attribute Scores))**, all five universal 1 KP expenditure options (**I Got This**, **Not What I Meant**, **Shake it Off**, **Second Wind**, **By Will Alone**), the **Essence-Gated Metaphysical Amplification Rule** (replacing legacy Karma spending on Metaphysics), **Plot Points**, and **Negative Karma (Charisma Score \+ 1 Karmic Debt Limit)**.

# ***OVERVIEW & MECHANICAL AUTHORITY BLOCK***

Every rule, formula, and character creation procedure in **Volume I: The Operator's Manual** (operator/) is governed by these canonical mechanical invariants ([00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) and [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit)):

* **Core Resolution & Opposed Ties (LAW-06):** 2d10 \+ Skill Rank \+ Attribute Modifier \+ Situational Modifiers vs. Challenge Rating (CR). Unopposed checks meet-or-beat static CR; in opposed combat rolls, **Defender Wins All Ties** (attacker must strictly exceed Defense). the WIS Perception Track (LAW-44) uses WIS \+ Skill Rank (+INT bonus/penalty on Alertness, Insight, and standalone Technology; pure WIS \+ Attune on Meta Perception), and active Skill Synergy grants \+1 per full 5 points over CR 10 on Attribute Checks and Saving Throws (LAW-16).  
* **Advantage & Disadvantage:** Roll \+1d10 per stack of Advantage (keep the highest 2 dice) or Disadvantage (keep the lowest 2 dice). Opposing stacks cancel 1-for-1.  
* **Critical Hit & Flat \-10 Fumble Resolution (LAW-06):**  
  * **Critical Hit (Natural 20 / double-10s on 2d10, or expanded threat range 19, 18):** Attack Roll Total \= Rolled Dice \+ 10 (Natural 20 becomes 30, 19 becomes 29, 18 becomes 28\) \+ Base Attack Score, dealing 2x Base Weapon Damage Dice \+ Static Modifiers (rolled once) \+ Weapon/Elemental Critical Effect and Hit Location Impediment (lethal weapon strikes already target Health directly, whereas non-lethal stun/subdual crits target Vitality).  
  * **Fumble (Natural 2 / double-1s on 2d10, or expanded fumble range 3, 4):** Replaces the rolled 2d10 dice total with a **flat \-10** (Total Score \= Base Attack/Check Score \- 10 across all fumble thresholds) \+ Situational Complication.  
* **Character Point (CP) & Award Point (AP) Economy (LAW-02 & LAW-05):** Starting Operators receive **150 Character Points (CP)**, allocated either via 150-CP Concept-Driven Free-Build or optionally guided by an 80-CP Suggested Archetype Guidance Package (100 Canonical Archetypes: \+3 Primary Attribute 15 CP, \+2 Secondary Attribute 10 CP, 4 Essential Skills at Rank 6 24 CP, 6 Supporting Skills at Rank 3 18 CP, 2 Signature Traits 2 CP \+ 3 Recommended Core Features 9 CP or 6 CP discounted with 3 CP flex \= 13 CP) plus 70-CP Customization (LAW-58). Post-creation advancement uses **Award Points (AP)** (1 AP \= 1 CP); **AP stands exclusively for Award Points**, while Force Field shield pools use **Matrix Points (MP)** and armor-piercing uses **Weapon Penetration**.  
* **Symmetrical 3-Pillar Sociological Backgrounds (60 SR \+ 6 Free Traits at 0 CP — LAW-04 & LAW-14):** Each of **Factions** ([1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit)), **Origins** ([1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)), and **Occupations** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit)) grants **20 Skill Ranks (20 SR) \+ 2 Free Traits \+ Pillar Recommended Features** (-1 CP discount: 2 CP instead of 3 CP, minimum 1 CP), totaling **60 Background Skill Ranks \+ 6 Free Background Traits** (1 CP per extra trait). Practiced Vocations grant \+1 WS per 5-Rank Stage (+1 to \+6 WS, LAW-15).  
* **Universal 1-for-1 Pricing, Personal TL/ML Shifts & Augmentation Law (LAW-05, LAW-11, LAW-13):** \+5 CP per \+1 Attribute, \-5 CP per \-1 Attribute, 1 CP per 1 Base Skill Rank (Ranks 0–20, Creation Cap Rank 11; Starting Metafocus Discipline Focus Cap \= 2 x Personal ML, Attune exempt, LAW-15), 1 CP per 1 Specialization Rank (Ranks 1–10 at Base 6+), and 1 CP per \+1 Skill Check or Save Modifier. Standard Operators begin at **Baseline TL 3 & ML 3** (+10 CP per \+1 up to Max Playable Operator TL 5 & ML 5; \+10 CP downgrade refund per \-1 below 3, 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34; Non-Player TL 6 Progenitor / ML 6 Cosmic). All augmentations carry straight CP pricing plus a mandatory EUFT Credit (Ꞓ) / Wealth Score (WS) hardware cost (LAW-13).  
* **Dual-Track Pools, Mitigation, Synthetic Repair & Mortality (LAW-03, LAW-09, LAW-10, LAW-12, LAW-18):** Biological characters start with **Base 30 Vitality** (non-lethal endurance/buildup; overflows only at 0 Vitality; Rapid Recovery 10 \+ STA (min 5\) Light Rest / 100% Full Rest) and **Base 30 Health** (direct lethal trauma; Slow Recovery 0 Light Rest / 5 \+ STA (min 1\) Full Rest, 2x under CR 15 Medicine Long-Term Care); Synthetics/Constructs start with **Base 60 Structure Points (SP)** (repaired via Vocation (Engineer) Rank 6+ and comparable TL/ML equipment vs. CR \= 15 \+ Area Structure Damage). Pools scale strictly at **\+5 points per 1 CP** (Standard Creation Cap: 60 Vitality / 60 Health / 120 SP, zero Stamina scaling); Biological Concussive damage splits 50% Vitality / 50% Health (100% SP on Synthetics). Damage resolves via (1) Force Field Matrix Points (MP) \-\> (2) **Cross-Domain Diminishing Returns Armor Stacking** (Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5))) minus Weapon Penetration \-\> (3) STA Base Toughness (0 floor). At 0 Health, Stability \= STA \+ 5 (WIS \+ 5 non-corporeal), escalating Fortitude Save CR 10 \+ 1/round (self-stabilize by 5+, external CR 15 Medicine), death at 0 Stability or single hit \>= STA, and revivification incurs **\-5 Award Points (AP) Debt** and 0 Karma. **Essence Pool \= Sum(6 Attributes) \+ Attune Rank** (+5/CP), and all Metaphysical amplifications spend **Essence** rather than Karma (LAW-20).  
* **Personal Hindrance Cap (+10 CP Maximum):** Personal character Hindrances grant at most **\+10 CP** during creation. Innate Species disadvantages, Non-Attribute (-25 CP) structural flaws, Stigmas, and voluntary personal TL/ML downgrade refunds per LAW-34 are 100% exempt.

# ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE***

| *Karma / Narrative Resource* | *Cost / Limit* | *Activation Timing* | *Primary Mechanical & Narrative Effect* |
| :---- | :---- | :---- | :---- |
| ***Karma Pool Baseline*** | ***Base 3 KP*** | ***Session Start Reset*** | ***Resets to maximum at the start of each game session (never via rest); \+1 KP awarded immediately for Heroic actions; \+2 Max KP per Karmic Blessing purchase (up to Base 3 \+ max(0, Sum of 6 Attributes)).*** |
| ***1\. I Got This*** | ***1 KP*** | ***Declared Before Roll*** | ***Grants Advantage (+1d10, keep highest 2 dice on 2d10; or roll weapon damage dice twice and take the higher total) on any single roll.*** |
| ***2\. Not What I Meant*** | ***1 KP*** | ***Immediately After Roll*** | ***Rerolls a failed Attribute Check or non-combat Skill Check (excludes combat attack and damage rolls; must accept second roll).*** |
| ***3\. Shake it Off*** | ***1 KP*** | ***Anytime While Affected*** | ***Reduces the severity of a temporary condition (Poisoned, Stunned, Blinded, Exhausted, Frightened) by 1 stage (or clears a single-stage condition).*** |
| ***4\. Second Wind*** | ***1 KP*** | ***1 Full Minute Focus (10 Rounds)*** | ***Grants full Light Rest benefits (10 \+ STA (min 5\) Vitality, Key Attribute Modifier (min 1\) Essence, clears Fatigue/Exhausted, refreshes Synthetic operational energy and encounter features; 0 Health / 0 physical SP).*** |
| ***5\. By Will Alone*** | ***1 KP*** | ***Proposed to Architect*** | ***Attempts a theoretically possible heroic action, one-time rule nudge, or temporary basic Feature emulation at the Architect's discretion.*** |
| ***Metaphysical Amplification (Essence Domain)*** | ***1+ Essence (0 KP)*** | ***Simultaneous w/ Casting*** | ***Metaphysic Discipline and Invocation boosts (potency, range, 1 Round/Stage \-\> 1 Minute/Stage duration, and metaphysical Feature enhancements) spend Essence under](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit)* [4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit)***, never Karma.*** |
| ***Plot Points*** | ***Scenario-Bound*** | ***Anytime in Scenario*** | ***Temporary Architect-awarded narrative resource tracked separately from the Karma Pool maximum for the current scenario or story arc.*** |
| ***Negative Karma*** | ***Max CHA \+ 1 (min 1\)*** | ***When at 0 KP*** | ***Allows spending into Karmic Debt; Architect calls in debt (1 point cleared per backlash) as Disadvantage, Forced Rerolls, or NPC Benefits.*** |

# ***PART II — COMPLETE UNABRIDGED PROFILES & RULES ENTRIES***

## ***1\. KARMA POOL BASICS***

**Karma** is a foundational aspect of the Tangent SF RP system that provides players with a limited probability-shaping and narrative resource they can strategically use to influence pivotal moments in play. It serves as a pool of points spent to sway dice rolls, push past physical limits, and shape dramatic outcomes, while general Operator Karma specializations reside in [1.08.KarmaFeatures](https://docs.google.com/document/d/12_sILRWMfyyu4z_Om2C8CNAYMdFJtnPKSO2ujZLpji0/edit).

* **Default Pool (3 KP):** Characters begin play with **3 Karma Points (3 KP)** by default.  
* **Session Reset:** Karma resets to maximum (Default 3 KP, or the character's modified Maximum Karma Pool) at the start of every game session. It does **not** regenerate via Light Rest or Full Rest.  
* **Heroic Gain:** The Architect may award **1 Karma Point (1 KP)** immediately for exceptional "Heroic" or "Awesome" actions during play.  
* **Restoration & Revivification Drain:** All Karma Points are fully restored at the start of each game session, and characters may also regain Karma Points through significant story moments (chapters or campaign milestones) or heroic actions. Karma Points are never recovered by Light or Full Rest. Upon **Revivification** from clinical death ([1.01.RestAndDying](https://docs.google.com/document/d/1LJBq1SH3t6UBCiYZ9r_GcCZN1oq9KXhQk885HOpuZbA/edit)), the character immediately loses all remaining Karma Points (**Karma Pool drops to 0**) alongside incurring **\-5 Award Points (AP) Debt**.  
  **Increasing Maximum Karma (Karmic Blessing & Background Traits):**  
  1. **Karmic Blessing Feature (+2 Max KP per Purchase):** Purchasing the **Karmic Blessing** Feature (\[Multiple\], 3 CP Standard / 2 CP Recommended in [1.08.KarmaFeatures](https://docs.google.com/document/d/12_sILRWMfyyu4z_Om2C8CNAYMdFJtnPKSO2ujZLpji0/edit)) permanently increases the character's **Maximum Karma Pool by \+2 Karma Points** per purchase (for example, raising Default 3 KP to 5 KP on the first purchase and unlocking 4+ Max KP prerequisites such as *Charmed*). Feature purchases of *Karmic Blessing* cannot raise a character's Maximum Karma Pool above **Base 3 \+ max(0, Sum of All 6 Permanent Attribute Scores)** (minimum ceiling of 5 KP on the first purchase; see [1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit)).  
  2. **Background Traits & Milestones (+1 Max KP):** Qualifying Sociological Background Traits (*Versatility, Guile, Critical Thinking, Risk-Taking, Self-Sufficiency*) grant **\+1 Maximum Karma Point**, and the pool may also be permanently increased through campaign storyline milestones and Architect prerogative.

## ***2\. USING KARMA POINTS (1 KP UNIVERSAL EXPENDITURES)***

Karma Points can be spent by any Operator to activate the five universal 1 KP effects below, though spending Karma never guarantees an automatic success unless paired with a specific Feature such as *Ultimate Effort* ([1.08.KarmaFeatures](https://docs.google.com/document/d/12_sILRWMfyyu4z_Om2C8CNAYMdFJtnPKSO2ujZLpji0/edit)). These effects apply in addition to other valid modifiers and stack accordingly ([1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)). Critical failures (Natural 2 / double-1s on 2d10, flat \-10 replacement) and critical successes (Natural 20 / double-10s on 2d10, Rolled Dice \+ 10\) resolve according to standard core resolution rules ([3.00 COMBAT](https://docs.google.com/document/d/1AAzeqnC2sjISentMrVmij0L4fpakQVwJ5LrCLrkWV14/edit)). General Operator **Karma Features** in [1.08.KarmaFeatures](https://docs.google.com/document/d/12_sILRWMfyyu4z_Om2C8CNAYMdFJtnPKSO2ujZLpji0/edit) (*Beginner's Luck, Believer, Devout, True Faith, Charmed, Inspiration, Seize Initiative, Surge, Ultimate Effort*) are likewise open to all qualifying Operators under their own listed 0 KP, 1 KP, or 2 KP costs and timing windows.

### ***1\. I GOT THIS (ROLL WITH ADVANTAGE — 1 KP)***

This Karma Point expenditure option allows players to gain **Advantage** on any single roll:

* **Declaration:** The player must declare they are using *"I Got This"* **before** making the roll.  
* **Any Single Roll:** It can be used on any dice roll, including Attribute Checks, Skill Checks, Attack Rolls, Saving Throws, and Weapon Damage Rolls. This versatility makes it valuable across every operational situation.  
* **Advantage Mechanics:** On a 2d10 check, gaining Advantage means rolling an extra **\+1d10** (3d10 total) and keeping the **highest 2 dice**; on a weapon damage roll, it means rolling the weapon's damage dice twice and taking the higher total ([3.00 COMBAT](https://docs.google.com/document/d/1AAzeqnC2sjISentMrVmij0L4fpakQVwJ5LrCLrkWV14/edit)).

### ***2\. NOT WHAT I MEANT (NON-COMBAT REROLL — 1 KP)***

This Karma expenditure allows a player to reroll a failed Attribute Check or non-combat Skill Check:

* **Timing:** The player must declare they are using *"Not What I Meant"* **immediately after** the initial roll.  
* **Scope:** It applies strictly to **Attribute Checks and Saving Throws** (*Strength/Might, Agility/Reflex, Stamina/Fortitude, Intellect/Reason, Wisdom/Willpower, Charisma/Etiquette* — [1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit)) and **non-combat Skill Checks** (*Technology, Medicine, Knowledge (Computers), Diplomacy*, and other non-combat skills — [1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit)). This **excludes** combat attack rolls, damage rolls, and active combat defense rolls.  
* **Acceptance:** The second roll's result must be accepted, even if it is lower than the first.

### ***3\. SHAKE IT OFF (CONDITION SEVERITY REDUCTION — 1 KP)***

This Karma Point expenditure option allows characters to reduce the severity of temporary conditions affecting them ([3.00.StatusEffects](https://docs.google.com/document/d/1M8Km3rzQpADuziB4IJN8dyxJ8PA4IgRq8zyL1DPtS5Q/edit)):

* **Temporary Conditions:** Applies to short-term debilitating effects that hinder a character's abilities or actions, including *Poisoned*, *Stunned*, *Blinded*, *Exhausted*, or *Frightened*.  
* **Severity Stages:** Many conditions progress across severity tiers, such as *Poisoned (Minor, Major, Critical)*.  
* **One Stage Reduction:** Spending **1 Karma Point (1 KP)** reduces the condition's severity by **one stage**. For example, a character suffering from *Major Poisoning* reduces it to *Minor Poisoning*, while a single-stage temporary condition is shaken off completely.  
* **Timing:** May be declared anytime while the character is suffering from a qualifying temporary condition.

### ***4\. SECOND WIND (INSTANT LIGHT REST — 1 KP)***

This Karma Point expenditure option allows a character to rapidly refresh their non-lethal reserves and encounter cooldowns, bypassing the multi-hour duration of a standard Light Rest:

* **Replaces Light Rest (1 to 3 Hours):** A standard **Light Rest** ([1.01.RestAndDying](https://docs.google.com/document/d/1LJBq1SH3t6UBCiYZ9r_GcCZN1oq9KXhQk885HOpuZbA/edit)) requires 1 to 3 hours of low-intensity downtime (Nap, Lounging, or Light Duty, up to 4/day). *"Second Wind"* grants the exact recovery benefits of a completed Light Rest without requiring hours of downtime.  
* **1 Full Minute (10 Rounds):** Using *"Second Wind"* requires the character to spend **1 full minute (10 combat rounds)** focusing inward on breathing, equilibrium, and willpower.  
* **Exact Pool & Feature Recovery (LAW-10 & LAW-12):** Completing *"Second Wind"* restores **10 \+ Stamina Score Vitality (minimum 5\)**, restores **Key Attribute Modifier Essence (minimum 1\)**, clears Fatigue / *Exhausted*, refreshes Synthetic and Construct operational energy states, and resets traits or features keyed to an encounter or Light Rest cooldown. In accordance with Dual-Track trauma and construct repair laws, *"Second Wind"* restores **0 lethal Health** and **0 physical Structure Points (SP)** (which require Full Rest / medical care or Vocation (Engineer) Rank 6+ physical repair respectively).

### ***5\. BY WILL ALONE (HEROIC RULE-BENDING — 1 KP)***

This expenditure allows characters to attempt extraordinary, narrative-defining actions that push past the boundaries of their normal capabilities:

* **Architect's Discretion:** Players propose an exceptional action, and the Architect adjudicates whether it is plausible within the physics, stakes, and tone of the scene and the character's potential.  
* **Possible but Challenging:** The proposed feat must be theoretically achievable through extreme effort, improvisation, or situational leverage even if not covered by an existing skill or owned Feature. Valid applications include a one-time situational rule nudge for a single action, temporary one-scene emulation of a basic Feature, or utilizing an environmental detail in an unexpected heroic way.  
* **Karma Point Cost:** Attempting the action costs **1 Karma Point (1 KP)** upfront, regardless of whether the subsequent roll succeeds or fails.  
* **No Automatic Success:** Spending the Karma Point unlocks the attempt rather than guaranteeing the outcome; the Architect may require an Attribute Check, Skill Check, or elevated CR challenge to resolve execution.

### ***METAPHYSICAL AMPLIFICATION DOMAIN BOUNDARY (ESSENCE REPLACES KARMA ON METAPHYSICS)***

Metaphysical manifestations, Discipline enhancements, and Invocation boosts are governed exclusively by the **Essence Pool** (STR \+ AGI \+ STA \+ INT \+ WIS \+ CHA \+ Attune Rank) rather than the Karma Pool:

* **Zero Karma Expenditure on Metaphysic Boosts:** Practitioners with *Awakened* or *Special Ability* ([1.08.DisciplineFeatures](https://docs.google.com/document/d/1hAHkjJhz7ROlK6A704qTUn_W-3nFtEqDi4VI7rxJY8s/edit)) do **not** spend Karma Points to activate metaphysical boosts or Invocation extensions (replacing legacy *"So Mote it Be"* / *"Karma Feat"* spending).  
* **Simultaneous Essence Amplification:** Whenever an Awakened practitioner amplifies a metaphysical manifestation—such as extending Invocation duration from 1 Round per Stage to 1 Minute per Stage (for example, *Summon Creature* or *Create Object* in [4.00.Dimension](https://docs.google.com/document/d/1yf96dNIA328BVldDGHuSzVd0gJ789iSjQJT9oCNRmGg/edit) and umbral manifestations in [4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit)), boosting Discipline potency/range, or fueling metaphysical Feature enhancements—that amplification is paid in **Essence** (1 Essence simultaneous surcharge in addition to any environmental activation Essence cost, or via 2 unmitigated Vitality per 1 Essence under The Burn when at 0 Essence, overflowing to Health only at 0 Vitality per LAW-54), declared **simultaneously** when casting. *(Note: Awakened Operators may still use universal Karma options such as **Second Wind** to recover Key Attribute Modifier (min 1\) Essence via a 1-minute Light Rest, or **I Got This** prior to a roll.)*

## ***3\. PLOT POINTS***

**Plot Points** are a scenario-specific narrative resource awarded by the Architect to players who actively lean into dramatic complications and story challenges:

* **Separate from Karma Pool:** Plot Points spend just like Karma Points (1 Plot Point for any standard 1 KP expenditure), but they are tracked separately and **do not count toward or against the character's Maximum Karma Pool**.  
* **Temporary and Scenario-Bound:** Plot Points are temporary and expire at the conclusion of the specific scenario, mission, or story arc in which they were awarded, encouraging immediate tactical and dramatic use rather than hoarding.  
* **Compensation and Narrative Balance:** Architects frequently award Plot Points when characters endure unavoidable plot setbacks beyond their control—such as narrative ambushes, capture, equipment loss, or scripted emergencies—ensuring every Operator retains meaningful agency in pivotal scenes.

## ***4\. NEGATIVE KARMA (KARMIC DEBT)***

**Negative Karma** allows desperate Operators to push their fortune below zero at the price of binding future adversity:

* **Architect's Discretion:** Allowing Negative Karma in a campaign or scene rests with the Architect, who determines when and how accumulated Karmic Debt comes due. Entering Karmic Debt is always initiated voluntarily by the player.  
* **Spending into Karmic Debt (Charisma Score \+ 1 Limit):** When at **0 KP**, a character may continue spending Karma Points into negative values ("Karmic Debt") up to a maximum debt ceiling equal to **Charisma Score \+ 1 (minimum 1 point of debt capacity at CHA 0 or lower)**.  
* **Karmic Backlash Effects (1-for-1 Debt Clearing):** Each time the Architect triggers one of the following narrative or mechanical backlash effects against an indebted Operator, **1 point of Negative Karma debt is cleared**:  
  * **Disadvantage on Rolls:** The Architect imposes **Disadvantage** on a critical 2d10 check (rolling \+1d10 and keeping the **lowest 2 dice**), sharply increasing failure risk at a decisive moment.  
  * **Forced Rerolls:** The Architect forces the indebted character to **reroll a successful check or attack**, potentially turning a narrow triumph into a setback.  
  * **Opposition Benefits:** Fortune swings directly in favor of an opposing NPC or hazard—granting an adversary Advantage, a sudden tactical opening, or an unexpected environmental break against the character.


