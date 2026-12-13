---
id: "doc-operator-1-01-restanddying"
name: "1.01 Rest & Dying"
fileName: "1.01.RestAndDying.md"
relPath: "operator/character_creation/1.01.RestAndDying.md"
driveDocId: "1LJBq1SH3t6UBCiYZ9r_GcCZN1oq9KXhQk885HOpuZbA"
isMasterDoc: false
masterDocId: "doc-operator-1-01-character-creation"
category: "operator_rule"
parent: "doc-operator-1-01-character-creation"
order: 13
perspective: "operator"
entry_type: "Character Creation Rule"
tl: 3
ml: 0
cost: 0
tags: ["operator","core-rules","modular-rule","character_creation","1.01.restanddying","mechanics"]
updatedAt: "2026-12-13T11:10:30.638Z"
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



# ***1.01.09 REST, DEATH & DYING (1.01.RESTANDDYING)***

* **Consolidation Queue ID:** Q-013 (\[CORE MODULE — CLEAN EDITION\] — Tangent SFRP v1.0/operator/character\_creation/1.01.RestAndDying)  
* **Parent Chapter Hub:** [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit)  
* **Canonical Formula & Errata Authority:** [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) and [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) (309 Active Compendium Modules \| 83 Playable Species \+ 12 Lineage Hubs \| 100 Optional 80-CP Suggested Archetypes)  
* **Companion Cross-References:** [1.01.VitalityHealthStructure](https://docs.google.com/document/d/1Lc0Ss-SZLnwu29d23cx89NXtzux5YLjzxdU0ONnRS5Q/edit) · [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) · [1.01.Experience](https://docs.google.com/document/d/1PbEsE6e45XxDinb2L7x-W3DK4cD9JBuklv2BM2sg-uU/edit) · [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) · [3.00 COMBAT](https://docs.google.com/document/d/1AAzeqnC2sjISentMrVmij0L4fpakQVwJ5LrCLrkWV14/edit) · [3.00.StatusEffects](https://docs.google.com/document/d/1M8Km3rzQpADuziB4IJN8dyxJ8PA4IgRq8zyL1DPtS5Q/edit) · [4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit) · [4.00.Entropy](https://docs.google.com/document/d/1H7gHdN-YBSQ3Ur-Ex_9_C7Ru1uuCk3dGgTxkr5tmJ14/edit)  
* **Focus Statement:** Complete rules for **Resource Management**, **Full Rest (6–8 Hours, CR 15 Medicine 2x Long-Term Care, LAW-12 Synthetic SP Repair, and 1/Day Species Physiological Exceptions)**, **Light Rest (Nap, Lounging, Light Duty up to 4/Day with per-rest Essence recovery)**, **Dual-Track 0 Vitality Non-Lethal Knock-Out vs. 0 Health Mortality State (Stability Points \= STA \+ 5, escalating CR 10 \+ 1/round Fortitude Save)**, and **Revivification (1 Health / 1 Health per Stage \+ Exhausted, 0 Karma, and \-5 Award Points (AP) Debt)**.

# ***OVERVIEW & MECHANICAL AUTHORITY BLOCK***

Every rule, formula, and character creation procedure in **Volume I: The Operator's Manual** (operator/) is governed by these canonical mechanical invariants ([00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) and [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit)):

* **Core Resolution & Opposed Ties (LAW-06):** 2d10 \+ Skill Rank \+ Attribute Modifier \+ Situational Modifiers vs. Challenge Rating (CR). Unopposed checks meet-or-beat static CR; in opposed combat rolls, **Defender Wins All Ties** (attacker must strictly exceed Defense). the WIS Perception Track (LAW-44) uses WIS \+ Skill Rank (+INT bonus/penalty on Alertness, Insight, and standalone Technology; pure WIS \+ Attune on Meta Perception), and active Skill Synergy grants \+1 per full 5 points over CR 10 on Attribute Checks and Saving Throws (LAW-16).  
* **Advantage & Disadvantage:** Roll \+1d10 per stack of Advantage (keep the highest 2 dice) or Disadvantage (keep the lowest 2 dice). Opposing stacks cancel 1-for-1.  
* **Critical Hit & Flat \-10 Fumble Resolution (LAW-06):**  
  * **Critical Hit (Natural 20 / double-10s on 2d10, or expanded threat range 19, 18):** Attack Roll Total \= Rolled Dice \+ 10 (Natural 20 becomes 30, 19 becomes 29, 18 becomes 28\) \+ Base Attack Score, dealing 2x Base Weapon Damage Dice \+ Static Modifiers (rolled once) \+ Weapon/Elemental Critical Effect and Hit Location Impediment (lethal weapon strikes already target Health directly, whereas non-lethal stun/subdual crits target Vitality).  
  * **Fumble (Natural 2 / double-1s on 2d10, or expanded fumble range 3, 4):** Replaces the rolled 2d10 dice total with a **flat \-10** (Total Score \= Base Attack/Check Score \- 10 across all fumble thresholds) \+ Situational Complication.  
* **Character Point (CP) & Award Point (AP) Economy (LAW-02 & LAW-05):** Starting Operators receive **150 Character Points (CP)**, allocated either via 150-CP Concept-Driven Free-Build or optionally guided by an 80-CP Suggested Archetype Guidance Package (+3 Primary Attribute 15 CP, \+2 Secondary Attribute 10 CP, 4 Essential Skills at Rank 6 24 CP, 6 Supporting Skills at Rank 3 18 CP, 2 Signature Traits 2 CP \+ 3 Recommended Core Features 9 CP or 6 CP discounted with 3 CP flex \= 13 CP) plus 70-CP Customization (LAW-58). Post-creation advancement uses **Award Points (AP)** (1 AP \= 1 CP); **AP stands exclusively for Award Points**, while Force Field shield pools use **Matrix Points (MP)** and armor-piercing uses **Weapon Penetration**.  
* **Symmetrical 3-Pillar Sociological Backgrounds (60 SR \+ 6 Free Traits at 0 CP — LAW-04 & LAW-14):** Each of **Factions** ([1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit)), **Origins** ([1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)), and **Occupations** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit)) grants **20 Skill Ranks (20 SR) \+ 2 Free Traits \+ Pillar Recommended Features** (-1 CP discount: 2 CP instead of 3 CP, minimum 1 CP), totaling **60 Background Skill Ranks \+ 6 Free Background Traits** (1 CP per extra trait). Practiced Vocations grant \+1 WS per 5-Rank Stage (+1 to \+6 WS, LAW-15).  
* **Universal 1-for-1 Pricing, Personal TL/ML Shifts & Augmentation Law (LAW-05, LAW-11, LAW-13, LAW-22):** \+5 CP per \+1 Attribute, \-5 CP per \-1 Attribute, 1 CP per 1 Base Skill Rank (Ranks 0–20, Creation Cap Rank 11; Starting Metafocus Discipline Focus Cap \= 2 x Personal ML, Attune exempt, LAW-15), 1 CP per 1 Specialization Rank (Ranks 1–10 at Base 6+), and 1 CP per \+1 Skill Check or Save Modifier (Medicine preserved with First Aid Specialty, LAW-21; Movement Features unified per LAW-22). Standard Operators begin at **Baseline TL 3 & ML 3** (+10 CP per \+1 up to Max Playable Operator TL 5 & ML 5; \+10 CP downgrade refund per \-1 below 3, 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34; Non-Player TL 6 Progenitor / ML 6 Cosmic). All augmentations carry straight CP pricing plus a mandatory EUFT Credit (Ꞓ) / Wealth Score (WS) hardware cost (LAW-13).  
* **Dual-Track Pools, Mitigation, Synthetic Repair & Mortality (LAW-03, LAW-09, LAW-10, LAW-12, LAW-18–LAW-20):** Biological characters start with **Base 30 Vitality** (non-lethal endurance/buildup; overflows only at 0 Vitality; Rapid Recovery 10 \+ STA (min 5\) Light Rest / 100% Full Rest) and **Base 30 Health** (direct lethal trauma; Slow Recovery 0 Light Rest / 5 \+ STA (min 1\) Full Rest, 2x under CR 15 Medicine Long-Term Care); Synthetics/Constructs start with **Base 60 Structure Points (SP)** (repaired via Vocation (Engineer) Rank 6+ and comparable TL/ML equipment vs. CR \= 15 \+ Area Structure Damage). Pools scale strictly at **\+5 points per 1 CP** (Standard Creation Cap: 60 Vitality / 60 Health / 120 SP, zero Stamina scaling); Biological Concussive damage splits 50% Vitality / 50% Health (100% SP on Synthetics). Damage resolves via (1) Force Field Matrix Points (MP), then (2) **Cross-Domain Diminishing Returns Armor Stacking** (Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5))) minus Weapon Penetration, then (3) STA Base Toughness (0 floor). At 0 Health, Stability \= STA \+ 5 (WIS \+ 5 non-corporeal), escalating Fortitude Save CR 10 \+ 1/round (self-stabilize by 5+, external CR 15 Medicine), death at 0 Stability or a single hit of at least STA, and revivification incurs **\-5 Award Points (AP) Debt** and 0 Karma. Karma Pool \= Base 3 KP (+2 Max KP per Karmic Blessing up to Base 3 \+ max(0, Sum of 6 Attributes), LAW-19), and **Essence Pool \= Sum(6 Attributes) \+ Attune Rank** (+5/CP), with all Metaphysical amplifications paid in **Essence** (0 KP, LAW-20).  
* **Personal Hindrance Cap (+10 CP Maximum):** Personal character Hindrances grant at most **\+10 CP** during creation. Innate Species disadvantages, Non-Attribute (-25 CP) structural flaws, Stigmas, and voluntary personal TL/ML downgrade refunds per LAW-34 are 100% exempt.

# ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE***

| Rest / Trauma State | Duration / Entry Threshold | Mechanical Recovery / Resolution | Interruption / Failure Consequence |
| :---- | :---- | :---- | :---- |
| Full Rest (Biological) | 6–8 Hours Sleep (1/Day) | 100% Vitality & Essence; \+5 \+ STA (min 1\) Health (2x w/ CR 15 Medicine Long-Term Care); resets 1/Day features | Interrupted by combat; Karma never resets via rest ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit)). |
| Full Rest (Species Exceptions) | 1 Designated Light Rest or 4-Hr Trance (1/Day) | Synthetics, Fey, & Kitin (1–3 hr cycle) and Alterians, Mondi, & Short Sleeper (4-hr trance/sleep) claim Full Rest 1/24 hrs | Synthetics restore 0 physical SP via rest (Vocation (Engineer) 6+ vs. CR 15 \+ Area Damage required). |
| Light Rest: Nap / Meditation | 1 Hour (Up to 4/Day) | Restores 10 \+ STA (min 5\) Vitality, Key Attr (min 1\) Essence per completed rest, clears exertion Fatigue/Exhausted, resets encounter cooldowns; 0 Health / 0 SP | Strenuous activity degrades Nap to Lounging. |
| Light Rest: Lounging | 2 Hours (Up to 4/Day) | Exact same per-rest recovery as Nap while permitting casual observation, light recreation, and eating | Strenuous activity degrades Lounging to Light Duty. |
| Light Rest: Light Duty | 3 Hours (Up to 4/Day) | Exact same per-rest recovery as Nap while permitting routine watch, light recreation, and minimal labor | Strenuous activity degrades Light Duty to Not Rested. |
| Non-Lethal Knock-Out | 0 Vitality (1+ Health Remaining) | Unconscious & Prone without bleeding out; recovers upon regaining 1+ Vitality | Excess non-lethal damage past 0 Vitality overflows 1-for-1 into lethal Health. |
| Mortality State (Death's Door) | 0 Health (Direct Lethal) | Unconscious, Prone, Comatose; Stability \= STA \+ 5 (WIS \+ 5 non-corporeal); Fortitude CR 10 \+ 1/rd (0–4 holds, 5+ self-stabilizes; CR 15 Medicine stabilizes) | Permanent death at 0 Stability or a single hit equal to or exceeding STA Score while at 0 Health. |
| Revivification | TL 5 Tech / Order: Revivify | Returns from clinical death at 1 Health (1 Health / Stage via Revivify) with Exhausted condition | Loses ALL Karma (0 KP) \+ incurs \-5 Award Points (AP) Debt (-5 CP trait or \-5 AP award repayment). |

# ***PART II — COMPLETE UNABRIDGED PROFILES & RULES ENTRIES***

## ***1\. REST & RESOURCE MANAGEMENT***

In-game features, stamina pools, and metaphysical conduits that require deliberate downtime add a vital layer of operational strategy and resource management to Tangent SF RP. Operators must balance expending limited reserves in the heat of an engagement against securing safe windows to recover—a trade-off that grows especially sharp during time-critical boarding actions, covert infiltrations, and multi-wave firefights.  
Choosing whether to burn a daily capability or push deep into Vitality and Essence reserves carries immediate tactical weight. Finding defensible quarters—such as sealed starship berths, frontier safe houses, or fortified field camps—also creates natural roleplaying beats where squadmates debrief, tend injuries, interface with local contacts, and plan the next leg of an operation while respecting their characters' physiological and cognitive limits.

## ***2\. FULL REST (6 TO 8 HOURS / LONG-TERM CARE / SPECIES & SYNTHETIC EXCEPTIONS)***

The standard diurnal sleep cycle for most sentient biological species spans **6 to 8 uninterrupted hours** (capped at **1 Full Rest per 24-hour day**):

* **Standard Biological Full Rest Recovery (LAW-10):** Completing a Full Rest restores **100% of Maximum Vitality**, restores **100% of Maximum Essence** ([4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit)), recovers **5 \+ Stamina Score Health (minimum 1 Health)**, clears systemic Exhausted (provided the character also has adequate food and water per [3.00.StatusEffects](https://docs.google.com/document/d/1M8Km3rzQpADuziB4IJN8dyxJ8PA4IgRq8zyL1DPtS5Q/edit)), and resets all **1/Day features and abilities**. *(Karma Points never regenerate via rest and reset only at the start of a game session; see [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit).)*  
* **Supervised Medical Long-Term Care & Accelerated Healing (LAW-10 & LAW-21):** A patient receiving dedicated clinical care from a medic who succeeds on a **CR 15 Medicine** check ([1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)) doubles (**2x**) their natural Full Rest Health recovery to **2 \* (5 \+ Stamina Score) Health (minimum 2\)**. Operators possessing **Fast Heal** (2x / 3x / 4x natural rest recovery) or **Regeneration** (1 Health per hour automatically and limb regrowth in 1d4 weeks) in [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) accelerate recovery further, whereas Disabled or Destroyed limbs otherwise require clinical surgery or Entropy: Order — Regenerate ([4.00.Entropy](https://docs.google.com/document/d/1H7gHdN-YBSQ3Ur-Ex_9_C7Ru1uuCk3dGgTxkr5tmJ14/edit)).  
* **Physiological Species Exceptions (1/Day Full-Rest Cycle Cap — LAW-23):** Several lineages and mutations function without 6–8 hours of unconscious sleep while remaining bound to the universal limit of **one (1) Full Rest per 24-hour day**:  
  * **Synthetics, Fey, and Insectoid (Kitin) Species:** **Synthetics** ([1.03.Synthetics](https://docs.google.com/document/d/16gwxtuBDsZEc0shPDl3mYRCxnyCvQMNxTxgly2alNQo/edit)), **Fey** ([1.03.Asi.Fey](https://docs.google.com/document/d/1QQ8VF9qshI87dcIy-l7rYGrTsHTTlt50cd-hJnXPWBA/edit)), and **Kitin** ([1.03.Kitin](https://docs.google.com/document/d/1XL2My_bSMN32fBQQK7ztWTlZ1V7Unvd2YtdI9h5OoxQ/edit)) do not require traditional unconscious sleep; **once per 24-hour day**, they may designate one completed **Light Rest** maintenance/torpor period (1 to 3 hours) as their daily **Full Rest** (resetting 1/Day abilities and, for biological Fey and Kitin, restoring 100% Vitality/Essence and 5 \+ STA Health).  
  * **Synthetic & Construct Physical Structure (SP) Repair (LAW-12):** While Synthetics and Constructs refresh operational energy states, Essence (if Awakened), and 1/Day system cooldowns via their daily rest cycle, **rest restores 0 physical Structure Points (SP)**. Restoring damaged **Structure (SP)** requires **Vocation (Engineer) Skill Rank 6+ (Trained)** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) and **equipment/tools of the comparable Tech Level (TL) and, where applicable, Metafocus Level (ML) of the Synthetic** against **Repair Check CR \= 15 \+ Structure Damage Taken to Target Area**.  
  * **Alterians, Mondi, and Short Sleeper (4-Hour Meditative Trance / Sleep):** **Alterians** ([1.03.Aeld.Alterian](https://docs.google.com/document/d/1mb92HVgtL3Ssl_gdeRhdQ7AblfDp20NZDhKM1UFqEsI/edit)) and **Mondi** ([1.03.Mondi](https://docs.google.com/document/d/1d5Bx0RjDUQ9Xj2ZFfgnuc9hxYy3X3SU-aG8_tBkqAjo/edit)) enter a lucid **4-hour meditative trance** once per 24-hour day in place of unconscious sleep—maintaining dim environmental alertness while receiving full daily **Full Rest** benefits (matched by biological Operators with the **Short Sleeper** mutation in [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit), who achieve Full Rest in 4 hours of sleep). Shorter 1-hour meditations during the day count as standard **Light Rests**.

## ***3\. LIGHT REST (UP TO 4 TIMES PER DAY — LAW-10 & LAW-23)***

A **Light Rest** is a short period of low or zero exertion that resets encounter/short-cooldown traits and features, restores **10 \+ Stamina Score Vitality (minimum 5\)**, restores **Key Attribute Modifier Essence (minimum 1\) per completed Light Rest** (regardless of whether taken as a 1-hour, 2-hour, or 3-hour mode), refreshes Synthetic operational energy states, and clears temporary exertion *Fatigued / Exhausted* (starvation, dehydration, or prolonged sleep-deprivation Exhausted requires a Full Rest with food and water per [3.00.StatusEffects](https://docs.google.com/document/d/1M8Km3rzQpADuziB4IJN8dyxJ8PA4IgRq8zyL1DPtS5Q/edit)). Light Rest restores **0 lethal Health** and **0 physical SP**, and may be performed **up to four (4) times per 24-hour day** (plus any 1-KP **Second Wind** activation in [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit)).  
The required duration of a Light Rest scales with the Operator's activity level during the window:

1. **Nap or Meditation (1 Hour):**  
   * The deepest, fastest Light Rest mode, ideal for rapidly resetting features and centering reserves.  
   * The character must do nothing more taxing than sleep, meditate, or lie quietly at rest.  
2. **Lounging (2 Hours):**  
   * A relaxed recovery window that grants the exact same per-rest recovery upon completion (10 \+ STA Vitality, Key Attr Essence, cooldown resets).  
   * Permits casual observation, conversation, eating, reading, and non-laborious cabin recreation.  
3. **Light Duty (3 Hours):**  
   * The lightest recovery pace, still granting the standard single Light Rest benefit once all 3 hours conclude.  
   * Permits routine sensor/perimeter watch duty, light recreation, basic kit cleaning, and minimal non-strenuous labor.  
* **Activity Degradation Rule:** Performing any strenuous action—including combat, running, heavy physical labor, intense exercise, or high-stress technical/metaphysical tasks—interrupts recovery. Each strenuous interruption **worsens the active Light Rest tier by one step** (**Nap to Lounging, Lounging to Light Duty, Light Duty to Not Rested**).

## ***4\. DEATH & DYING (DUAL-TRACK COLLAPSE & THE MORTALITY STATE)***

In Tangent SF RP, biological survival is governed by the **Dual-Track Pool Architecture** ([1.01.VitalityHealthStructure](https://docs.google.com/document/d/1Lc0Ss-SZLnwu29d23cx89NXtzux5YLjzxdU0ONnRS5Q/edit) and [3.00 COMBAT](https://docs.google.com/document/d/1AAzeqnC2sjISentMrVmij0L4fpakQVwJ5LrCLrkWV14/edit)), cleanly separating non-lethal endurance exhaustion (Vitality) from direct lethal structural trauma (Health).

### ***1\. DUAL-TRACK VITALITY VS. HEALTH (LAW-10 & LAW-18)***

* **Vitality (Base 30 \+ 5 per 1 CP, Standard Creation Cap 60, Zero Stamina Scaling):** Represents non-lethal physical endurance, breath, minor bruising, and systemic resilience. Absorbs stun/subdual attacks, movement fatigue, non-lethal toxins, diseases, metaphysical channeling strain, Essence Overchannel Burn (2 unmitigated Vitality per 1 Essence past 0, overflowing to Health only at 0 Vitality per LAW-54), and **50% of net Concussive damage** on biological targets, overflowing into Health **only once Vitality reaches 0**.  
* **Health (Base 30 \+ 5 per 1 CP, Standard Creation Cap 60, Zero Stamina Scaling):** Represents direct physical trauma tolerance, organ integrity, and life force. Depleted **directly** by lethal weapon attacks, severe environmental trauma, ongoing Bleeding, **50% of net Concussive damage**, and 0 Vitality overflow—never buffered by remaining Vitality on lethal strikes. *(Synthetics and Constructs combine both tracks into unified **Structure Points (Base 60 SP)**, collapsing incapacitated or destroyed at 0 SP per [1.01.VitalityHealthStructure](https://docs.google.com/document/d/1Lc0Ss-SZLnwu29d23cx89NXtzux5YLjzxdU0ONnRS5Q/edit).)*

### ***2\. NON-LETHAL KNOCK-OUT (0 VITALITY) VS. THE MORTALITY STATE (0 HEALTH — LAW-09)***

1. **0 Vitality with 1+ Health Remaining (Non-Lethal Knock-Out):** When non-lethal damage reduces a biological character to **0 Vitality** while at least 1 Health remains, the character collapses **Unconscious / Incapacitated** and falls **Prone** ([3.00.StatusEffects](https://docs.google.com/document/d/1M8Km3rzQpADuziB4IJN8dyxJ8PA4IgRq8zyL1DPtS5Q/edit)), dropping held items, but is **stable and not bleeding out**. Any excess non-lethal damage beyond 0 Vitality carries 1-for-1 directly into Health (potentially driving Health to 0 and triggering the Mortality State below).  
2. **0 Health (Immediate Mortality State / Death's Door):** Whenever lethal trauma (or 0 Vitality overflow) reduces a character to **0 Health**—regardless of how many Vitality Points remain—the character immediately enters the **Mortality State (Death's Door)**:  
   * **Condition:** The character drops held items, falls **Prone**, and is **Comatose / Unconscious** and critically wounded. *(Exception: Operators possessing the **Diehard** Feature in [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) automatically stabilize upon reaching 0 Health and remain conscious to take partial single actions.)*  
* **Stability Points (Stamina Score \+ 5 / Wisdom Score \+ 5):** Upon entering the Mortality State, the dying character's bleed-out reserve equals **Stability Points \= Stamina Score \+ 5** (for example, 5 Stability at STA 0), or **Wisdom Score \+ 5** for non-corporeal entities.  
  * **Escalating Fortitude Stabilization Save (CR 10 \+ 1 per Dying Round):** At the start of each of their turns while dying, the character rolls a **Fortitude Save** against **CR \= 10 \+ 1 per round spent dying** (CR 11 on dying round 1, CR 12 on round 2, CR 13 on round 3, and upward):  
    * **Failure:** Lose **1 Stability Point** (-1 Stability).  
    * **Success by 0 to 4 Points:** Hold steady for that round (0 Stability lost, though still in the Mortality State).  
    * **Success by 5 or More Points (CR \+ 5):** The character **self-stabilizes** immediately—halting the Mortality clock while remaining unconscious at 0 Health until restored to 1+ Health.  
  * **External Medical or Metaphysical Stabilization (CR 15 Medicine):** An ally or medic who succeeds on a **CR 15 Medicine** check (a Full-Round Action by default, or a **Standard Action** with the **Medic** Feature in [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit)), applies advanced trauma hardware, or manifests healing Metaphysics (*Entropy: Order — Stabilize* or *Cure* in [4.00.Entropy](https://docs.google.com/document/d/1H7gHdN-YBSQ3Ur-Ex_9_C7Ru1uuCk3dGgTxkr5tmJ14/edit)) immediately stabilizes the character (or restores them directly to 1+ Health if healed).  
  * **Clinical Death (0 Stability or Massive Damage at or Above STA):** If **Stability Points reach 0**, OR if the character suffers damage **equal to or greater than their Stamina (STA) Score in a single hit** while at 0 Health (minimum 1 damage at STA 0 or lower), the character **dies immediately**.

## ***5\. REVIVIFICATION & THE HIGH COST OF DYING (LAW-02, LAW-09 & LAW-23)***

**Revivification** returns a clinically deceased biological character from death before irreversible cellular breakdown sets in. It is exceedingly rare, requiring either apex **Tech Level 5 (TL 5\) medical resuscitation** or high-order Metaphysics (**Entropy: Order — Revivify**, CR 30, within 1 Round per Stage of clinical death in [4.00.Entropy](https://docs.google.com/document/d/1H7gHdN-YBSQ3Ur-Ex_9_C7Ru1uuCk3dGgTxkr5tmJ14/edit)), and exacts **"The High Cost of Dying"**:

* **Post-Resuscitation Condition (1 Health Baseline / 1 Health per Stage \+ Exhausted):** Upon successful Revivification, the character returns to life at **1 Health baseline** (or **1 Health per Effect Stage** achieved when revived via higher-stage *Entropy: Order — Revivify*) and suffers the **Exhausted** condition ([3.00.StatusEffects](https://docs.google.com/document/d/1M8Km3rzQpADuziB4IJN8dyxJ8PA4IgRq8zyL1DPtS5Q/edit)).  
* **Mandatory Penalties of Revivification:**  
  * **Total Karma Loss (0 KP):** The revived character immediately **loses ALL remaining Karma Points** (current Karma Pool drops to 0 KP; see [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit)).  
  * **\-5 Award Points (AP) Debt:** Profound neurological and metaphysical shock inflicts a **\-5 Award Points (AP) Debt** ([1.01.Experience](https://docs.google.com/document/d/1PbEsE6e45XxDinb2L7x-W3DK4cD9JBuklv2BM2sg-uU/edit)). At the player's and Architect's election, this \-5 penalty is resolved either as an **immediate \-5 CP reduction** in owned character trait(s)/rank(s) OR recorded as a **\-5 AP debt** deducted directly from accumulated and future Award Point awards (1 AP \= 1 CP) until repaid in full.


