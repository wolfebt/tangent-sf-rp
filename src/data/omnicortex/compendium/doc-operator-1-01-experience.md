---
id: "doc-operator-1-01-experience"
name: "1.01 Experience"
fileName: "1.01.Experience.md"
relPath: "operator/character_creation/1.01.Experience.md"
driveDocId: "1PbEsE6e45XxDinb2L7x-W3DK4cD9JBuklv2BM2sg-uU"
isMasterDoc: false
masterDocId: "doc-operator-1-01-character-creation"
category: "operator_rule"
parent: "doc-operator-1-01-character-creation"
order: 14
perspective: "operator"
entry_type: "Character Creation Rule"
tl: 3
ml: 0
cost: 0
tags: ["operator","core-rules","modular-rule","character_creation","1.01.experience","mechanics"]
updatedAt: "2026-12-20T07:56:34.523Z"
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



# ***1.01.10 EXPERIENCE & ADVANCEMENT (1.01.EXPERIENCE)***

* **Consolidation Queue ID:** Q-014 (`[CORE MODULE — CLEAN EDITION]` — `Tangent SFRP v1.0/operator/character_creation/1.01.Experience`)  
* **Parent Chapter Hub:** [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit)  
* **Canonical Formula & Errata Authority:** [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) and [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) (309 Active Compendium Modules \| 83 Playable Species \+ 12 Lineage Hubs \| 100 Optional 80-CP Suggested Archetypes)  
* **Companion Cross-References:** [1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit) · [1.01.VitalityHealthStructure](https://docs.google.com/document/d/1Lc0Ss-SZLnwu29d23cx89NXtzux5YLjzxdU0ONnRS5Q/edit) · [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) · [1.01.RestAndDying](https://docs.google.com/document/d/1LJBq1SH3t6UBCiYZ9r_GcCZN1oq9KXhQk885HOpuZbA/edit) · [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit) · [1.07.Mechanics.Specialization](https://docs.google.com/document/d/17eBeZumKO-iLADA-ULiT74NWRQMXr96pq2kdTDK1afM/edit) · [1.07.Mechanics.Learning](https://docs.google.com/document/d/1SwyIvn0Hs_HhRUtWe_MAoVPC6m6CpDp-3gJ7dbMBdDw/edit) · [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) · [99\. MODULAR CHARACTER MATRIX](https://docs.google.com/document/d/1MleFCRMsm2K2wolfasOz7aJDduDK124m4WUgw8h-aNc/edit) · [99.Character.ModuleA.TierChassis](https://docs.google.com/document/d/1NAaSiijXqoawBd7jWFOQLvga7S6FFLX2AfKEqG5fgbk/edit)  
* **Focus Statement:** Complete campaign progression rules for **Award Points (`1 AP = 1 CP`)**, the **`+1` Increment & AP Banking Rule**, **Downtime Study Period Integration**, **Story Awards (Chapter Completion & Worthy Goals/Villains)**, **Session Awards (Focused on Game & Roleplaying in Character)**, **Epic Actions (1–5 AP)**, and the **Unified 21-Tier (Tiers 0–20) Power Scale & Tier Chassis Table (Under 50 CP to 525+ CP, Tier 5 Operator Baseline at 150 CP, Tier 9 Vanguard at 250 CP)**.

# ***OVERVIEW & MECHANICAL AUTHORITY BLOCK***

Every rule, formula, and character creation procedure in **Volume I: The Operator's Manual** (`operator/`) is governed by these canonical mechanical invariants ([00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) and [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit)):

* **Core Resolution & Opposed Ties (LAW-06):** `2d10 + Skill Rank + Attribute Modifier + Situational Modifiers vs. Challenge Rating (CR)`. Unopposed checks meet-or-beat static CR; in opposed combat rolls, **Defender Wins All Ties** (attacker must strictly exceed Defense). the WIS Perception Track (LAW-44) uses WIS \+ Skill Rank (+INT bonus/penalty on Alertness, Insight, and standalone Technology; pure WIS \+ Attune on Meta Perception), and active Skill Synergy grants `+1` per full 5 points over CR 10 on Attribute Checks and Saving Throws (LAW-16).  
* **Advantage & Disadvantage:** Roll \+1d10 per stack of Advantage (keep the highest 2 dice) or Disadvantage (keep the lowest 2 dice). Opposing stacks cancel 1-for-1.  
* **Critical Hit & Flat \-10 Fumble Resolution (LAW-06):**  
  * **Critical Hit (Natural 20 / double-10s on 2d10, or expanded threat range 19, 18):** `Attack Roll Total = Rolled Dice + 10` (`Natural 20` becomes `30`, `19` becomes `29`, `18` becomes `28`) \+ Base Attack Score, dealing `2x Base Weapon Damage Dice + Static Modifiers (rolled once) + Weapon/Elemental Critical Effect` and Hit Location Impediment (lethal weapon strikes already target Health directly, whereas non-lethal stun/subdual crits target Vitality).  
  * **Fumble (Natural 2 / double-1s on 2d10, or expanded fumble range 3, 4):** Replaces the rolled 2d10 dice total with a **`flat -10`** (`Total Score = Base Attack/Check Score - 10` across all fumble thresholds) \+ Situational Complication.  
* **Character Point (CP), Award Point (AP) & 21-Tier Economy (LAW-02, LAW-05 & LAW-24):** Starting Operators receive **150 Character Points (CP)** (**Threat Tier 5: Professional** on the unified **21-Tier (Tiers 0–20) Power Scale**), allocated either via 150-CP Concept-Driven Free-Build or optionally guided by an 80-CP Suggested Archetype Guidance Package (100 Canonical Archetypes: `+3` Primary Attribute 15 CP, `+2` Secondary Attribute 10 CP, 4 Essential Skills at Rank 6 24 CP, 6 Supporting Skills at Rank 3 18 CP, 2 Signature Traits 2 CP \+ 3 Recommended Core Features 9 CP or 6 CP discounted with 3 CP flex \= 13 CP) plus 70-CP Customization (LAW-58). Post-creation advancement uses **Award Points (AP)** (`1 AP = 1 CP`); **AP stands exclusively for Award Points**, while Force Field shield pools use **Matrix Points (MP)** and armor-piercing uses **Weapon Penetration**.  
* **Symmetrical 3-Pillar Sociological Backgrounds (60 SR \+ 6 Free Traits at 0 CP — LAW-04 & LAW-14):** Each of **Factions** ([1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit)), **Origins** ([1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)), and **Occupations** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit)) grants **20 Skill Ranks (20 SR) \+ 2 Free Traits \+ Pillar Recommended Features** (-1 CP discount: 2 CP instead of 3 CP, minimum 1 CP), totaling **60 Background Skill Ranks \+ 6 Free Background Traits** (1 CP per extra trait). Practiced Vocations grant \+1 WS per 5-Rank Stage (+1 to \+6 WS, LAW-15).  
* **Universal 1-for-1 Pricing, Personal TL/ML Shifts & Augmentation Law (LAW-05, LAW-11, LAW-13, LAW-22):** `+5 CP` per `+1` Attribute, `-5 CP` per `-1` Attribute, 1 CP per 1 Base Skill Rank (Ranks 0–20, Creation Cap Rank 11; Starting Metafocus Discipline Focus Cap \= 2 x Personal ML, Attune exempt, LAW-15), 1 CP per 1 Specialization Rank (Ranks 1–10 at Base 6+ after acquiring Skill Specialization), and 1 CP per \+1 Skill Check or Save Modifier (Medicine preserved with First Aid Specialty, LAW-21; Movement Features unified per LAW-22). Standard Operators begin at **Baseline TL 3 & ML 3** (+10 CP per \+1 up to Max Playable Operator TL 5 & ML 5; \+10 CP downgrade refund per \-1 below 3, 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34; Non-Player TL 6 Progenitor / ML 6 Cosmic). All augmentations carry straight CP pricing plus a mandatory EUFT Credit (Ꞓ) / Wealth Score (WS) hardware cost (LAW-13).  
* **Dual-Track Pools, Mitigation, Rest & Mortality (LAW-03, LAW-09, LAW-10, LAW-12, LAW-18–LAW-20, LAW-23):** Biological characters start with **Base 30 Vitality** (non-lethal endurance/buildup; overflows only at 0 Vitality; Rapid Recovery 10 \+ STA (min 5\) Light Rest / 100% Full Rest) and **Base 30 Health** (direct lethal trauma; Slow Recovery 0 Light Rest / 5 \+ STA (min 1\) Full Rest, 2x under CR 15 Medicine Long-Term Care); Synthetics/Constructs start with **Base 60 Structure Points (SP)** (repaired via Vocation (Engineer) Rank 6+ and comparable TL/ML equipment vs. CR \= 15 \+ Area Structure Damage). Pools scale strictly at **`+5 points per 1 CP`** (Standard Creation Cap: 60 Vitality / 60 Health / 120 SP, zero Stamina scaling); Biological Concussive damage splits 50% Vitality / 50% Health (100% SP on Synthetics). Damage resolves via (1) Force Field Matrix Points (MP), then (2) **Cross-Domain Diminishing Returns Armor Stacking** (Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5))) minus Weapon Penetration, then (3) STA Base Toughness (0 floor). At 0 Health, Stability \= STA \+ 5 (WIS \+ 5 non-corporeal), escalating Fortitude Save CR 10 \+ 1/round (self-stabilize by 5+, external CR 15 Medicine), death at 0 Stability or single hit equal to or exceeding STA, and revivification restores 1 Health (1/Stage via *Revivify*) \+ *Exhausted*, 0 Karma, and **`-5 Award Points (AP) Debt`**. Karma Pool \= Base 3 KP (+2 Max KP per *Karmic Blessing* up to Base 3 \+ max(0, Sum of 6 Attributes), LAW-19), and **Essence Pool \= Sum(6 Attributes) \+ Attune Rank** (+5/CP; Light Rest restores Key Attr min 1 per completed rest, LAW-23), with all Metaphysical amplifications paid in **Essence** (0 KP, LAW-20).  
* **Personal Hindrance Cap (+10 CP Maximum):** Personal character Hindrances grant at most **\+10 CP** during creation. Innate Species disadvantages, Non-Attribute (-25 CP) structural flaws, Stigmas, and voluntary personal TL/ML downgrade refunds per LAW-34 are 100% exempt.

# ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE***

| *Award Category / Tier Stratum* | *AP Grant / CP Threshold* | *Frequency / Tier Band* | *Primary Mechanical & Campaign Purpose* |
| :---- | :---- | :---- | :---- |
| ***Exchange Rate & Increment*** | ***1 AP \= 1 CP (Max \+1 / Award)*** | ***Every Award Window*** | ***Spends banked AP 1-for-1 like CP; caps any single Attribute/Skill/Spec/Save/Trait at \+1 (+5 per pool) per award.*** |
| ***Story: Chapter Completion*** | ***5 to 10 AP*** | ***End of Chapter / Arc*** | ***Rewards arc completion by length and complexity; pairs naturally with downtime Study Periods (](https://docs.google.com/document/d/1SwyIvn0Hs_HhRUtWe_MAoVPC6m6CpDp-3gJ7dbMBdDw/edit)*[1.07.Mechanics.Learning](https://docs.google.com/document/d/1SwyIvn0Hs_HhRUtWe_MAoVPC6m6CpDp-3gJ7dbMBdDw/edit)***).*** |
| ***Story: Worthy Goal / Villain*** | ***1, 2, or 3 AP*** | ***Per Villain / Plot Goal*** | ***Rewards defeating major antagonists or resolving critical sub-plots (1 minor, 2 major, 3 arc).*** |
| ***Session: Focused on Game*** | ***0, 1, or 2 AP*** | ***Post-Session*** | ***Rewards constructive engagement with mechanics, tactics, puzzles, and squad teamwork.*** |
| ***Session: Roleplaying*** | ***0, 1, or 2 AP*** | ***Post-Session*** | ***Rewards embodying the Operator's personality, culture, hindrances, and interpersonal bonds.*** |
| ***Ad-Hoc: Epic Actions*** | ***1 to 5 AP*** | ***Immediate / Post-Scene*** | ***Rewards extraordinary heroism, brilliant lateral plans, or stumping the Architect.*** |
| ***Tiers 0–2: Civilian to Militia*** | ***Under 50 to 75 CP*** | ***Pre-Operator / Cohort*** | ***Everyday citizens, entry grunts, and 40–75 CP bound Companions (Ranks 5–7; 1–2 Actions).*** |
| ***Tiers 3–5: Trooper to Professional*** | ***100 to 150 CP*** | ***Starting Operator (Tier 5\)*** | ***Trained frontline forces (Ranks 8–10; 2 Actions); Tier 5 Professional (150 CP) is the starting PC baseline.*** |
| ***Tiers 6–9: Veteran to Vanguard*** | ***175 to 250 CP*** | ***Expert Campaign Stratum*** | ***Hardened veterans, specialists, elites, and Tier 9 Vanguards (Ranks 11–14; 3 Actions).*** |
| ***Tiers 10–13: Champion to General*** | ***275 to 350 CP*** | ***Master / Boss Stratum*** | ***Sector champions, warlords, commanders, and generals (Ranks 16–19; 4 Actions; NPC Boss x2 threshold).*** |
| ***Tiers 14–16: Paragon to Heroic*** | ***375 to 425 CP*** | ***Grand Master Stratum*** | ***Strategic-grade paragons, high lords, and heroic figures (Ranks 21–23; 5 Actions).*** |
| ***Tiers 17–20: Legend to Cosmic / Mythic*** | ***450 to 525+ CP*** | ***Pinnacle / Mythic Stratum*** | ***Living legends, ascendants, demigods, and cosmic paragons (Ranks 24–30+; 5–6 Actions).*** |

# ***PART II — COMPLETE UNABRIDGED PROFILES & RULES ENTRIES***

## ***1\. AWARD POINTS (AP), EXCHANGE RATE & THE INCREMENT RULE***

**Award Points (AP)** are awarded for the outstanding actions and achievements of characters and their players during the game. These points serve as a way to recognize and reward exceptional gameplay, encouraging players to engage in creative and immersive role-playing experiences.

Award Points are spent in the exact same manner as **Character Points (CP)** in [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit), on a **1-for-1 basis (1 AP \= 1 CP)**, except that **Attributes, Skills, Specializations, Saves, or Traits may ONLY HAVE A \+1 POINT INCREMENT OF ANY SINGLE SCORE PER EXPERIENCE AWARD** (and pools a single \+5 increment per award):

* **Standard Award Pacing:** **1 to 3 Award Points (AP) per Session** based on pacing and achievements, supplemented by Story Awards (5–10 AP) at chapter conclusions and Epic Action awards (1–5 AP).  
* **Canonical 1 AP \= 1 CP Post-Creation Purchase Menu (LAW-02, LAW-04, LAW-05, LAW-09, LAW-11, LAW-13, LAW-18–LAW-23):**  
  * **Attribute Score Increase (+1):** **`5 AP`** ([1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit)).  
  * **Base Skill Rank Increase (+1):** **`1 AP`** ([1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit); campaign advancement unlocks Ranks 12–20 past the Rank 11 Character Creation Cap).  
  * **Skill Specialization Rank Increase (+1):** **`1 AP`** (Ranks 1–10 in a chosen specialty once the parent Base Skill is Rank 6+ *Trained* and the **Skill Specialization** Feature has been acquired in [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) and [1.07.Mechanics.Specialization](https://docs.google.com/document/d/17eBeZumKO-iLADA-ULiT74NWRQMXr96pq2kdTDK1afM/edit), unlocking combined Ranks 21–30).  
  * **Feature Purchase:** **`3 AP Standard / 2 AP Recommended (1 AP minimum)`** across [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit)—including **Karmic Blessing** (+2 Maximum KP per purchase up to Base 3 \+ max(0, Sum of 6 Permanent Attributes) in [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit), LAW-19), *Awakened* Metafocus access, and **Companion** Rank upgrades (+10 Cohort CP per rank in [99\. MODULAR COMPANION MATRIX](https://docs.google.com/document/d/1jmy9uGcsr76XemeTP69VNgkjrIaCPy5KH6Qk74WpBM8/edit)).  
  * **Additional Sociological Background Trait (+1 Trait):** **`1 AP`** across **Factions** ([1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit)), **Origins** ([1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)), or **Occupations** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit)) (LAW-04).  
  * **Independent Specific Attribute Save Bonus (+1):** **`1 AP`** (Might, Reflex, Fortitude, Reason, Willpower, or Etiquette).  
  * **Vitality, Health, Structure (SP), or Essence Pool Increase (+5 Points):** **`1 AP`** ([1.01.VitalityHealthStructure](https://docs.google.com/document/d/1Lc0Ss-SZLnwu29d23cx89NXtzux5YLjzxdU0ONnRS5Q/edit) and [4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit); post-creation AP investment advances pools past the 60 Vitality / 60 Health / 120 SP Standard Creation Cap, LAW-09 & LAW-18).  
  * **Invasive Cybernetic, Bioware, or Meta-Tech Augmentations:** **`1 AP / 2 AP / 5 AP / 10 AP`** straight cost (200-Node capacity & Stigma thresholds) **plus mandatory EUFT Credit (Ꞓ) / Wealth Score (WS) hardware cost** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit), LAW-13).  
  * **Personal TL or ML Advancement (+1 Level):** **`10 AP`** per \+1 shift above Baseline 3 up to the **Maximum Playable Operator Cap of TL 5 & ML 5** when narratively justified by deep study, faction immersion, or resonance attunement (LAW-11).  
  * **Revivification \-5 AP Debt Repayment & Approved Hindrance Buy-Off:** Earned AP repays **`-5 Award Points (AP) Debt`** incurred via Revivification ([1.01.RestAndDying](https://docs.google.com/document/d/1LJBq1SH3t6UBCiYZ9r_GcCZN1oq9KXhQk885HOpuZbA/edit), LAW-02 & LAW-23) 1-for-1, and—with explicit **Architect** approval following in-story resolution—may buy off a resolvable personal Hindrance ([1.09 HINDRANCES](https://docs.google.com/document/d/1jK0tndd2EEV4XZRosTg6Ke2QPzlkhvxUHAuz2rxrVU8/edit)) at its CP value.  
* **The Increment Rule, AP Banking & Downtime Study Periods (CRITICAL):**  
  * **Banking AP Across Sessions:** Because session awards typically grant 1 to 3 AP while multi-point upgrades cost 2 to 10 AP, players **may freely bank unspent AP across sessions** to save toward 2–3 AP Features, 5 AP Attribute increases, or 10 AP TL/ML shifts.  
  * **Single-Step Ceiling per Award Cycle:** Regardless of how many AP an Operator has banked or receives from a Story Award, **any single Attribute, Base Skill, Specialization, Save, or Trait may increase by at most \+1 point—and any Vitality, Health, SP, or Essence pool by at most one \+5 (1 AP) increment—per Experience Award / Advancement Window**. A player cannot hoard AP and dump 10 AP into a single skill instantly; surplus AP must either be diversified across distinct abilities/features or held for subsequent award windows.  
  * **Downtime Study Period Integration ([1.07.Mechanics.Learning](https://docs.google.com/document/d/1SwyIvn0Hs_HhRUtWe_MAoVPC6m6CpDp-3gJ7dbMBdDw/edit)):** Incremental \+1 refinements to skills, saves, or pools actively exercised during missions take effect between sessions or scene breaks, whereas acquiring **brand-new untrained disciplines, complex Features, or major chapter-arc breakthroughs** pairs naturally with Chapter Completion downtime Study Periods (1d4 \+ 1 days for a new skill, 1 day per current rank for an existing skill, or 1 week per CP for a Feature against a CR 10 Intellect check) as paced by the **Architect** ([00.00 GM GUIDELINES](https://docs.google.com/document/d/1-KmtQDR3bLcS5a3Vrqai6mvQbcj8xmFqmee3G4Krpus/edit)).

## ***2\. STORY AWARDS (CHAPTER & ARC MILESTONES)***

### ***A. CHAPTER COMPLETION (5 TO 10 AP)***

* **Award:** **5 to 10 AP** (based on the steps and the level of complexity involved, with longer and more complex chapters awarding more points).  
* **Description:** This award is given when a chapter or major story arc is completed. It acknowledges the players' progress in the narrative and provides an opportunity for character development and reflection during downtime. This is usually a major **STORY transition** and likely marks a **downtime** period for the characters.

### ***B. OVERCOMING EACH WORTHY GOAL, VILLAIN, OR PLOT (1, 2, OR 3 AP)***

* **Award:** **1, 2, or 3 AP** (depending on the level of difficulty; these are storyline elements, but may be awarded by session).  
* **Description:** This award recognizes players' achievements in overcoming significant obstacles, defeating powerful villains, or unraveling complex plots. It highlights the importance of character growth and the resolution of conflicts.  
* **Example:** For example, the **Architect** might award **5 AP** at the end of a short chapter for its completion and **2 AP** for defeating a major villain, which could be awarded at the chapter's end and/or at the end of individual sessions depending on the number of villains the Architect sends.

## ***3\. SESSION AWARDS (POST-SESSION PERFORMANCE)***

### ***A. PROPER GAME SESSION & FOCUSED ON GAME (0, 1, OR 2 AP)***

* **Award:** **0, 1, or 2 AP**.  
* **Description:** This award recognizes players who approach the game with a constructive focus on gameplay mechanics and strategy. It encourages players to engage actively in combat encounters, puzzles, or other game-related challenges.

### ***B. ROLEPLAYING IN CHARACTER (0, 1, OR 2 AP)***

* **Award:** **0, 1, or 2 AP**.  
* **Description:** This award is given to players who immerse themselves in their characters' personalities and motivations, actively embodying them during roleplaying interactions. It encourages players to develop their characters' backstories and explore their relationships with other characters.  
* **Example:** For instance, a player might receive **2 AP** for strategically leading the party in battle and **1 AP** for a memorable roleplaying interaction. These points are awarded once each post-session regardless of overall story progression.

## ***4\. EPIC ACTIONS, GOOD IDEAS & STUMPING THE ARCHITECT (1 TO 5 AP)***

* **Award:** **1 to 5 AP** (Ad-hoc with an award determined by the **Architect** based on each situation; Session Award or possibly Scenario-awarded).  
* **Description:** These awards are given for exceptional moments during gameplay, such as epic actions that turn the tide of battle, creative solutions to complex problems, or surprising the Architect with unexpected twists. They encourage players to think outside the box and bring their imaginations to life.  
* **Example:** Such as when a player comes up with a complicated, ingenious idea that saves the city, the party, and the plot while making the Architect figure out how to adjudicate the rolls on the fly. Consider granting the character **5 AP** right after the dust settles. It happens.

The number of Award Points awarded may vary depending on the game or campaign and the desired pace of character progression. The experience system is designed to enhance the gaming experience by incentivizing players to engage in meaningful and immersive gameplay. By rewarding players for their efforts, the system fosters a sense of accomplishment and encourages players to continue exploring the Tangent universe.

## ***5\. THE UNIFIED 21-TIER POWER SCALE & TIER CHASSIS (TIERS 0–20 — LAW-24)***

In **Tangent SF RP**, Player Operators, Independent Allies, Bound Companions, and Adversaries share a single deterministic **21-Tier (Tiers 0–20) Power Scale** ([99\. MODULAR CHARACTER MATRIX](https://docs.google.com/document/d/1MleFCRMsm2K2wolfasOz7aJDduDK124m4WUgw8h-aNc/edit) and [99.Character.ModuleA.TierChassis](https://docs.google.com/document/d/1NAaSiijXqoawBd7jWFOQLvga7S6FFLX2AfKEqG5fgbk/edit)), scaling in **25-CP (25-AP) increments**. A newly created **150-CP Player Operator** enters play at **Tier 5: Professional**, advancing smoothly across the exact same 0–20 competency benchmarks used by the Architect to calibrate galactic threats:

| *Tier* | *Narrative Rank* | *Primary / Secondary Attributes* | *Primary / Secondary Skill Ranks (Stage)* | *Actions / Round* | *Biological Vit / Hea Bonus (Total Pool)* | *Synthetic Structure (SP)* | *Expected Base Armor DR* | *Equivalent CP (AP) Budget* |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| ***0*** | ***Civilian / Minion*** | ***\+0 / \+0*** | ***Rank 5 (Stage 1 Novice) / Rank 3*** | ***1*** | ***\+0 (30 / 30 or NPC 1 HP Minion)*** | ***60 SP (or 1 HP)*** | ***0*** | ***Under 50 CP*** |
| ***1*** | ***Adept*** | ***\+0 / \+0*** | ***Rank 6 (Stage 2 Trained) / Rank 3*** | ***2*** | ***\+5 (35 / 35 or NPC 1 HP Minion)*** | ***70 SP*** | ***2*** | ***50 CP*** |
| ***2*** | ***Militia*** | ***\+1 / \+0*** | ***Rank 7 (Stage 2 Trained) / Rank 4*** | ***2*** | ***\+10 (40 / 40 or NPC 1 HP Minion)*** | ***80 SP*** | ***5*** | ***75 CP*** |
| ***3*** | ***Trooper*** | ***\+1 / \+1*** | ***Rank 8 (Stage 2 Trained) / Rank 4*** | ***2*** | ***\+15 (45 / 45\)*** | ***90 SP*** | ***8*** | ***100 CP*** |
| ***4*** | ***Standard*** | ***\+2 / \+1*** | ***Rank 9 (Stage 2 Trained) / Rank 5*** | ***2*** | ***\+20 (50 / 50\)*** | ***100 SP*** | ***10*** | ***125 CP*** |
| ***5*** | ***Professional (Operator Base)*** | ***\+2 / \+2*** | ***Rank 10 (Stage 2 Trained) / Rank 5*** | ***2*** | ***\+25 (55 / 55\)*** | ***110 SP*** | ***12*** | ***150 CP*** |
| ***6*** | ***Veteran*** | ***\+3 / \+2*** | ***Rank 11 (Stage 3 Expert) / Rank 6*** | ***3*** | ***\+30 (60 / 60\)*** | ***120 SP*** | ***15*** | ***175 CP*** |
| ***7*** | ***Specialist*** | ***\+3 / \+2*** | ***Rank 12 (Stage 3 Expert) / Rank 7*** | ***3*** | ***\+35 (65 / 65\)*** | ***130 SP*** | ***18*** | ***200 CP*** |
| ***8*** | ***Elite*** | ***\+4 / \+3*** | ***Rank 13 (Stage 3 Expert) / Rank 8*** | ***3*** | ***\+40 (70 / 70\)*** | ***140 SP*** | ***20*** | ***225 CP*** |
| ***9*** | ***Vanguard*** | ***\+4 / \+3*** | ***Rank 14 (Stage 3 Expert) / Rank 9*** | ***3*** | ***\+45 (75 / 75\)*** | ***150 SP*** | ***22*** | ***250 CP*** |
| ***10*** | ***Champion*** | ***\+5 / \+4*** | ***Rank 16 (Stage 4 Master) / Rank 11*** | ***4*** | ***\+50 (80 / 80\)*** | ***160 SP*** | ***25*** | ***275 CP*** |
| ***11*** | ***Warlord*** | ***\+5 / \+4*** | ***Rank 17 (Stage 4 Master) / Rank 12*** | ***4*** | ***\+55 (85 / 85\)*** | ***170 SP*** | ***28*** | ***300 CP*** |
| ***12*** | ***Commander*** | ***\+6 / \+4*** | ***Rank 18 (Stage 4 Master) / Rank 13*** | ***4*** | ***\+60 (90 / 90\)*** | ***180 SP*** | ***30*** | ***325 CP*** |
| ***13*** | ***General*** | ***\+6 / \+5*** | ***Rank 19 (Stage 4 Master) / Rank 14*** | ***4*** | ***\+65 (95 / 95\)*** | ***190 SP*** | ***32*** | ***350 CP*** |
| ***14*** | ***Paragon*** | ***\+7 / \+5*** | ***Rank 21 (Stage 5 Grand Master) / Rank 16*** | ***5*** | ***\+70 (100 / 100\)*** | ***200 SP*** | ***35*** | ***375 CP*** |
| ***15*** | ***High Lord*** | ***\+7 / \+6*** | ***Rank 22 (Stage 5 Grand Master) / Rank 17*** | ***5*** | ***\+75 (105 / 105\)*** | ***210 SP*** | ***38*** | ***400 CP*** |
| ***16*** | ***Heroic*** | ***\+8 / \+6*** | ***Rank 23 (Stage 5 Grand Master) / Rank 18*** | ***5*** | ***\+80 (110 / 110\)*** | ***220 SP*** | ***40*** | ***425 CP*** |
| ***17*** | ***Legend*** | ***\+8 / \+7*** | ***Rank 24 (Stage 5 Grand Master) / Rank 19*** | ***5*** | ***\+85 (115 / 115\)*** | ***230 SP*** | ***42*** | ***450 CP*** |
| ***18*** | ***Ascendant*** | ***\+9 / \+7*** | ***Rank 26 (Stage 6 Pinnacle) / Rank 21*** | ***6*** | ***\+90 (120 / 120\)*** | ***240 SP*** | ***45*** | ***475 CP*** |
| ***19*** | ***Demigod*** | ***\+9 / \+8*** | ***Rank 28 (Stage 6 Pinnacle) / Rank 23*** | ***6*** | ***\+95 (125 / 125\)*** | ***250 SP*** | ***48*** | ***500 CP*** |
| ***20*** | ***Cosmic / Mythic*** | ***\+10 / \+8*** | ***Rank 30+ (Stage 6 Pinnacle) / Rank 26*** | ***6*** | ***\+100 (130 / 130\)*** | ***260+ SP*** | ***50+*** | ***525+ CP*** |

### ***OPERATIONAL STRATA & POST-CREATION PROGRESSION BENCHMARKS***

* **Tiers 0–2 (Civilian / Adept / Militia — Under 50 to 75 CP):** Everyday galactic citizens, frontier wildlife, garrison recruits, and newly bonded 40–75 CP Companions (Ranks 5–7; NPC Minions invoke the 1 HP Rule when net damage exceeds Effective Armor DR \+ STA Base Toughness).  
* **Tiers 3–5 (Trooper / Standard / Professional — 100 to 150 CP):** Career planetary soldiers, licensed bounty hunters, starship crews, and **Starting 150-CP Player Operators (Tier 5 Professional)** handling localized planetary, station, or shipboard crises (Ranks 8–10; 2 Actions per Round).  
* **Tiers 6–9 (Veteran / Specialist / Elite / Vanguard — 175 to 250 CP):** Hardened campaign veterans, strike-team specialists, covert infiltrators, and **Tier 9 Vanguards** (250 CP) whose **Expert-stage (Ranks 11–14)** skills, 3 Actions per Round, and advanced augmentations or masterwork TL 3–4 gear shape planetary politics and system-wide conflicts.  
* **Tiers 10–13 (Champion / Warlord / Commander / General — 275 to 350 CP):** Sector champions and high commanders wielding **Master-stage (Ranks 16–19)** precision and 4 Actions per Round (marking the **Boss x2 pool** threshold for major Volume II antagonists).  
* **Tiers 14–16 (Paragon / High Lord / Heroic — 375 to 425 CP):** Strategic-scale exemplars and **Grand Masters (Ranks 21–23, unlocked via Skill Specializations)** commanding 5 Actions per Round and altering the balance of power across entire star clusters.  
* **Tiers 17–20 (Legend / Ascendant / Demigod / Cosmic-Mythic — 450 to 525+ CP):** Living myths, incarnate avatars, and **Pinnacle (Ranks 24–30+)** sovereigns (5 to 6 Actions per Round; NPC Mastermind x3 to x5 multipliers) confronting existential threats on a galactic or cosmic scale.  
* **Operator Point-Buy Freedom & Companion Sync:** For Player Operators, the Tiers 0–20 table serves as a **campaign competency and encounter-matching benchmark** rather than a rigid class lock—Operators allocate earned AP freely (1 AP \= 1 CP) while unlocking post-creation ceilings (Ranks 12–20 Base Skills, Ranks 21–30 Specializations, and Vitality/Health/SP pools above 60/60/120 SP), and bound Companions ([99\. MODULAR COMPANION MATRIX](https://docs.google.com/document/d/1jmy9uGcsr76XemeTP69VNgkjrIaCPy5KH6Qk74WpBM8/edit)) automatically inherit the Actions, Pool Bonuses, and Base Armor DR of the Tier row matching their total invested CP.  
* 
