---
id: "doc-operator-1-01-movement"
name: "1.01 Movement"
fileName: "1.01.Movement.md"
relPath: "operator/character_creation/1.01.Movement.md"
driveDocId: "1F4he4gJcp_QWzAaVg-7B-MijuBaOI_T9Awobs56X9xo"
isMasterDoc: false
masterDocId: "doc-operator-1-01-character-creation"
category: "operator_rule"
parent: "doc-operator-1-01-character-creation"
order: 12
perspective: "operator"
entry_type: "Character Creation Rule"
tl: 3
ml: 0
cost: 0
tags: ["operator","core-rules","modular-rule","character_creation","1.01.movement","mechanics"]
updatedAt: "2026-12-20T10:55:49.226Z"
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



# ***1.01.08 MOVEMENT MODES (1.01.MOVEMENT)***

* **Consolidation Queue ID:** Q-012 (\[CORE MODULE — CLEAN EDITION\] — Tangent SFRP v1.0/operator/character\_creation/1.01.Movement)  
* **Parent Chapter Hub:** [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit)  
* **Canonical Formula & Errata Authority:** [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) and [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) (310 Active Compendium Modules \| 83 Playable Species \+ 12 Lineage Hubs \| 100 Optional 80-CP Suggested Archetypes)  
* **Companion Cross-References:** [1.01.RestAndDying](https://docs.google.com/document/d/1LJBq1SH3t6UBCiYZ9r_GcCZN1oq9KXhQk885HOpuZbA/edit) · [1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit) · [1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit) · [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) · [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) · [3.00 COMBAT](https://docs.google.com/document/d/1AAzeqnC2sjISentMrVmij0L4fpakQVwJ5LrCLrkWV14/edit) · [3.00.Edge](https://docs.google.com/document/d/1FVlWHcDfXX0eQb2PWLZkd84X8tJmrQFwqbjJcF95kRk/edit)  
* **Focus Statement:** Complete tactical and overland rules for all six movement modes (**Ground**, **Flying**, **Swimming**, **Climbing**, **Burrowing**, and **Flicker**), including pace multipliers, subtlety penalties, unified movement Feature upgrades (**Quick / Quicker / Quickest**, **Runner**, **Soar**, **Swimmer**, **Climber**), the 5-tier **Aerial Maneuverability Scale**, aerial ramming velocity damage, two-tier **Movement Fatigue Rules** (CR 15 Fortitude burst/forced-march save and 1-minute sustained maneuvering strain), and commitment-based movement actions with Athletics-checked intertwined move actions along the 7-action successive line (LAW-45).

# ***OVERVIEW & MECHANICAL AUTHORITY BLOCK***

Every rule, formula, and character creation procedure in **Volume I: The Operator's Manual** (operator/) is governed by these canonical mechanical invariants ([00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) and [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit)):

* **Core Resolution & Opposed Ties (LAW-06):** 2d10 \+ Skill Rank \+ Attribute Modifier \+ Situational Modifiers vs. Challenge Rating (CR). Unopposed checks meet-or-beat static CR; in opposed combat rolls, **Defender Wins All Ties** (attacker must strictly exceed Defense). **Single-Stat Skills & WIS-Based Perception Track (LAW-44):** Zero double-statted skills (Alertness \[WIS\], Insight \[WIS\], Technology \[INT on general checks\], Attune \[WIS\]); the Perception Track ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)) uses **WIS \+ Appropriate Skill Rank** as its base, gaining a point-for-point **INT bonus or penalty** on Perception (Alertness), Social (Insight), and Tech (Technology), and pure **WIS \+ Attune Rank** on Meta (Attune), and active Skill Synergy grants \+1 per full 5 points over CR 10 on Attribute Checks and Saving Throws (LAW-16).  
* **Advantage & Disadvantage:** Roll \+1d10 per stack of Advantage (keep the highest 2 dice) or Disadvantage (keep the lowest 2 dice). Opposing stacks cancel 1-for-1.  
* **Critical Hit & Flat \-10 Fumble Resolution (LAW-06):**  
  * **Critical Hit (Natural 20 / double-10s on 2d10, or expanded threat range 19, 18):** Attack Roll Total \= Rolled Dice \+ 10 (Natural 20 becomes 30, 19 becomes 29, 18 becomes 28\) \+ Base Attack Score, dealing 2x Base Weapon Damage Dice \+ Static Modifiers (rolled once) \+ Weapon/Elemental Critical Effect and Hit Location Impediment (lethal weapon strikes already target Health directly, whereas non-lethal stun/subdual crits target Vitality).  
  * **Fumble (Natural 2 / double-1s on 2d10, or expanded fumble range 3, 4):** Replaces the rolled 2d10 dice total with a **flat \-10** (Total Score \= Base Attack/Check Score \- 10 across all fumble thresholds) \+ Situational Complication.  
* **Character Point (CP) & Award Point (AP) Economy (LAW-02 & LAW-05):** Starting Operators receive **150 Character Points (CP)**, allocated either via 150-CP Concept-Driven Free-Build or optionally guided by an 80-CP Suggested Archetype Guidance Package (100 Canonical Archetypes: \+3 Primary Attribute 15 CP, \+2 Secondary Attribute 10 CP, 4 Essential Skills at Rank 6 24 CP, 6 Supporting Skills at Rank 3 18 CP, 2 Signature Traits 2 CP \+ 3 Recommended Core Features 9 CP or 6 CP discounted with 3 CP flex \= 13 CP) plus 70-CP Customization (LAW-58). Post-creation advancement uses **Award Points (AP)** (1 AP \= 1 CP); **AP stands exclusively for Award Points**, while Force Field shield pools use **Matrix Points (MP)** and armor-piercing uses **Weapon Penetration**.  
* **Symmetrical 3-Pillar Sociological Backgrounds (60 SR \+ 6 Free Traits at 0 CP — LAW-04 & LAW-14):** Each of **Factions** ([1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit)), **Origins** ([1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)), and **Occupations** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit)) grants **20 Skill Ranks (20 SR) \+ 2 Free Traits \+ Pillar Recommended Features** (-1 CP discount: 2 CP instead of 3 CP, minimum 1 CP), totaling **60 Background Skill Ranks \+ 6 Free Background Traits** (1 CP per extra trait). Practiced Vocations grant \+1 WS per 5-Rank Stage (+1 to \+6 WS, LAW-15).  
* **Universal 1-for-1 Pricing, Personal TL/ML Shifts & Augmentation Law (LAW-05, LAW-11, LAW-13):** \+5 CP per \+1 Attribute, \-5 CP per \-1 Attribute, 1 CP per 1 Base Skill Rank (Ranks 0–20, Creation Cap Rank 11; Starting Metafocus Discipline Focus Cap \= 2 x Personal ML, Attune exempt, LAW-15), 1 CP per 1 Specialization Rank (Ranks 1–10 at Base 6+), and 1 CP per \+1 Skill Check or Save Modifier (Medicine preserved with *First Aid* Specialty, LAW-21). Standard Operators begin at **Baseline TL 3 & ML 3** (+10 CP per \+1 up to Max Playable Operator TL 5 & ML 5; \+10 CP downgrade refund per \-1 below 3, 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34; Non-Player TL 6 Progenitor / ML 6 Cosmic). All augmentations carry straight CP pricing plus a mandatory EUFT Credit (Ꞓ) / Wealth Score (WS) hardware cost (LAW-13).  
* **Dual-Track Pools, Mitigation, Synthetic Repair & Mortality (LAW-03, LAW-09, LAW-10, LAW-12, LAW-18–LAW-20):** Biological characters start with **Base 30 Vitality** (non-lethal endurance/buildup; overflows only at 0 Vitality; Rapid Recovery 10 \+ STA (min 5\) Light Rest / 100% Full Rest) and **Base 30 Health** (direct lethal trauma; Slow Recovery 0 Light Rest / 5 \+ STA (min 1\) Full Rest, 2x under CR 15 Medicine Long-Term Care); Synthetics/Constructs start with **Base 60 Structure Points (SP)** (repaired via Vocation (Engineer) Rank 6+ and comparable TL/ML equipment vs. CR \= 15 \+ Area Structure Damage). Pools scale strictly at **\+5 points per 1 CP** (Standard Creation Cap: 60 Vitality / 60 Health / 120 SP, zero Stamina scaling); Biological Concussive damage splits 50% Vitality / 50% Health (100% SP on Synthetics). Damage resolves via (1) Force Field Matrix Points (MP) \-\> (2) **Cross-Domain Diminishing Returns Armor Stacking** (Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5))) minus Weapon Penetration \-\> (3) STA Base Toughness (0 floor). At 0 Health, Stability \= STA \+ 5 (WIS \+ 5 non-corporeal), escalating Fortitude Save CR 10 \+ 1/round (self-stabilize by 5+, external CR 15 Medicine), death at 0 Stability or single hit \>= STA, and revivification incurs **\-5 Award Points (AP) Debt** and 0 Karma. Karma Pool \= Base 3 KP (+2 Max KP per *Karmic Blessing* up to Base 3 \+ max(0, Sum of 6 Attributes), LAW-19), and **Essence Pool \= Sum(6 Attributes) \+ Attune Rank** (+5/CP), with all Metaphysical amplifications paid in **Essence** (0 KP, LAW-20).  
* **Personal Hindrance Cap (+10 CP Maximum):** Personal character Hindrances grant at most **\+10 CP** during creation. Innate Species disadvantages, Non-Attribute (-25 CP) structural flaws, Stigmas, and voluntary personal TL/ML downgrade refunds per LAW-34 are 100% exempt.

# ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE***

| Movement Mode | Base Speed Benchmark (Medium) | Paces & Multipliers | Governing Fatigue Skill & CR | Unified Feature Enhancement (LAW-22) |
| :---- | :---- | :---- | :---- | :---- |
| 1\. Ground | 30 ft / round (3.72 mph / 6 kph) | Slow Crawl (1/4x), Crawl (1/2x), Walk (1x), Jog (2x), Running (4x), Sprinting (6x) | Athletics (CR 10+ Run / CR 15+ Sprint per min; CR 15 Fortitude burst/march) | Runner (STR 1, AGI 1, STA 1): Running 5x, Sprinting 7x, and \+2 Athletics running endurance. Quick / Quicker / Quickest (AGI 1 / 2 / 3, LAW-29): \+10 / \+20 / \+30 ft Base Speed and \+1 / \+2 / \+3 Initiative. |
| 2\. Flying | 60 ft / round (2x Walk Speed) | Hover (\<= 1/2x), Gliding (1x), Flight (1x), Sail (2x), Surge (4x), Diving (2x Current) | Acrobatics (CR 10+ Surge/Glide / CR 15+ Dive/Hover per min) | Soar (Flight & Acrobatics 1): Surge 5x, Diving 9x, and \+2 Acrobatics flight endurance. |
| 3\. Swimming | 15 ft / round (1/2x Walk / 1.83 mph) | Treading (\<= 1/2x), Swimming (1x Swim \= 1/2x Walk), Glide (2x Swim), Stroke (4x Swim) | Athletics (Swimming) (CR 5+ Tread / CR 10+ Glide / CR 15+ Stroke per min) | Swimmer (Athletics 1): Swim 1x Walk (30 ft), Glide 2x (60 ft), Stroke 3x (90 ft), Take 10 in stormy water, breath 3x STA rounds. |
| 4\. Climbing | 15 ft / 7.5 ft / 3 ft (1/2x, 1/4x, 1/10x) | Climbing (1/2x Easy, 1/4x Mod., 1/10x Diff.), Scaling (1x), Fast Ascent (2x), Fast Descent (4x) | Athletics (Climbing) (CR 10/15/20+; \-5 Scaling; \-10 Fast per min) | Climber (Athletics 1): Climb 1x Walk (30 ft), Scaling 2x (60 ft), Fast Ascent 3x (90 ft), Fast Descent 6x (180 ft), Take 10 under stress, keep AGI to Defense. |
| 5\. Burrowing | 7.5 ft / round (1/4x Walk Speed) | Excavation (1/8x Walk), Burrowing (1/4x Walk), Tunneling (1/2x Walk) | Athletics / Vocation (Laborer / Salvager) (Strata-dependent CR per min) | Requires excavating claws, burrowing limbs, construct drills, or [4.00.Matter](https://docs.google.com/document/d/1rfSba79Vovc2D7CAe5PYsuL4IY0aFxEo07bDBf4mMKQ/edit) Invocations. |
| 6\. Flicker | 30 ft / round (1x Walk Distance) | Flicker (1x Walk Distance), Rush (2x Walk Distance) | Fortitude Save (or Athletics if momentum-based, CR 10+ on Rush) | Instantaneous short-range teleportation bypassing intervening space ([4.00.Dimension](https://docs.google.com/document/d/1yf96dNIA328BVldDGHuSzVd0gJ789iSjQJT9oCNRmGg/edit)). |

# ***PART II — COMPLETE UNABRIDGED PROFILES & RULES ENTRIES***

## ***1\. OVERVIEW OF MOVEMENT MODES***

A character's baseline movement type (most commonly **Ground**) and base movement speed are determined by their **Species** ([1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit)), while Features ([1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) and [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit)), Traits, Augmentations, worn Armor encumbrance, and terrain conditions further modify effective speed. Across the species, technologies, and disciplines of Tangent, six canonical movement modes govern tactical and overland positioning: **Ground**, **Flying**, **Swimming**, **Climbing**, **Burrowing**, and **Flicker**.

* **Full-Round Movement Commitment vs. Split-Action Rounds (LAW-22 & LAW-45):** A persona's tactical displacement in a 6-second round depends on whether they commit the entire round to movement or split the round across different actions. If a character is **fully committed to movement for the round** (taking no other separate skill or combat actions), they use **Accelerated Movement paces as usual** under Sections 2 through 8 below (ground *Jog* 2x, *Running* 4x \[5x w/ *Runner*\], and *Sprinting* 6x \[7x w/ *Runner*\]; aerial *Sail* 2x, *Surge* 4x \[5x w/ *Soar*\], and *Diving* 2x Current \[up to 8x / 9x w/ *Soar*\]; aquatic *Glide* 2x and *Stroke* 4x \[2x / 3x Walk w/ *Swimmer*\]; climbing *Scaling* 1x \[2x\], *Fast Ascent* 2x \[3x\], and *Fast Descent* 4x \[6x w/ *Climber*\]; *Tunneling* 1/2x Walk; or *Flicker Rush* 2x Walk), governed by their standard pace checks and Two-Tier Movement Fatigue rules rather than successive action split penalties. Conversely, when a character **splits the round across different actions**, the **LAW-45 successive action split rules** ([1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)) apply across the different actions of the round, using **1x Base Movement Speed** (standard **Walk** speed of 30 ft / 10 m for a Medium humanoid on ground, or the equivalent 1x base speed for **Flying**, **Swimming**, **Climbing**, **Burrowing**, or **Flicker**) per movement action.  
* **Scope of Split-Round Movement Actions:** Dedicated or coupled movement actions in a split-action round include **direct walking speed** (or the equivalent 1x base speed for the active movement type), **acrobatic maneuvers** (**Acrobatics** in [1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit): tumbling through threatened spaces, vaulting obstacles, tight-beam balancing, breakfalling, or microgravity propulsion), **using or snapping into cover**, and **evasive actions** (*Evasive Movement*, *Subtle Movement*, and blast-radius dives in [3.00.Edge](https://docs.google.com/document/d/1FVlWHcDfXX0eQb2PWLZkd84X8tJmrQFwqbjJcF95kRk/edit)).  
* **Athletics-Checked Intertwined Move Actions Across Split-Action Rounds (LAW-45, RIP-084):** When a persona splits the round across different combat or skill actions, weaving **additional move actions intertwined during or between other actions** is checked with **Athletics** (or **Acrobatics** when executing an acrobatic movement maneuver) along the round's universal successive action penalty track: **1st Action at \+0** and **2nd Action at \-5** are open to anyone (Effective Rank 0+, ungated—distinct from **LAW-16 Skill Synergy** in [1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit), which boosts a single related check rather than executing a separate action). Expanding to **3rd (-10)**, **4th (-15)**, **5th (-20)**, **6th (-25)**, and **7th \[Absolute Maximum\] (-30)** actions requires **ALL skills used across the coupled sequence** (including **Athletics** / **Acrobatics** on intertwined move actions) to have Effective Skill Ranks (Base \+ applicable Specialization) of **10+**, **15+**, **20+**, **25+**, and **30** each, respectively.

## ***2\. GROUND MOVEMENT***

Ground movement in Tangent scales from a character's **Base Walk Speed**. Operators may shift across six ground paces, trading stealth and fine motor precision for velocity:

* **Walk (1x Base Speed):** Standard baseline movement pace, modified by size category and terrain. A Medium humanoid moves at **30 ft per 6-second round** (3.72 mph / 6 kph).  
* **Jog (2x Walk Speed):** A hurried tactical pace at twice base walk speed (60 ft), incurring a **\-2 penalty** to actions requiring subtlety, stealth, or fine precision.  
* **Running (4x Walk Speed):** A rapid pace at four times base walk speed (120 ft), incurring a **\-4 penalty** to subtle or precision actions and requiring a successful **Athletics check (CR 10+)** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) each minute to ward off sustained maneuvering strain.  
* **Sprinting (6x Walk Speed):** All-out burst velocity at six times base walk speed (180 ft), incurring a **\-8 penalty** to subtle or precision actions and requiring a **CR 15+ Athletics check** each minute (plus the 5-round tactical Sprint burst check in Section 8).  
* **Crawl (1/2x Walk Speed):** Moving low-profile along the deck or ground at half walk speed (15 ft), granting a **\+2 bonus to Stealth** while imposing the **Prone** condition ([3.00.Edge](https://docs.google.com/document/d/1FVlWHcDfXX0eQb2PWLZkd84X8tJmrQFwqbjJcF95kRk/edit) and [3.00 COMBAT](https://docs.google.com/document/d/1AAzeqnC2sjISentMrVmij0L4fpakQVwJ5LrCLrkWV14/edit): while Prone, standing Melee and Point Blank foes gain High Ground against the character, the character gains \+2 Defense per Range Category beyond Point Blank against ranged fire, and a successful Active Defense check behind low cover grants Full Cover).  
* **Slow Crawl (1/4x Walk Speed):** Ultra-low-signature ground creeping at one-quarter walk speed (7.5 ft, rounded down to 5 ft on 5-ft tactical grids), granting a **\+4 bonus to Stealth** while imposing the **Prone** condition ([3.00.Edge](https://docs.google.com/document/d/1FVlWHcDfXX0eQb2PWLZkd84X8tJmrQFwqbjJcF95kRk/edit)).  
* **Ground Strain, Subtlety & Feature Rules:**  
  * **Sustained Minute-by-Minute Athletics Checks:** During sustained *Running* or *Sprinting* across consecutive minutes, roll **Athletics** (CR 10+ Running / CR 15+ Sprinting) **each minute** (or faster in hostile terrain) with a **cumulative \-1 penalty per check**. On a failure, the character suffers **1 point of non-lethal Vitality damage per 5 points missed** (or fraction thereof) and may maintain that pace only by passing a **Willpower Save** against the same CR.  
  * **Subtlety & Precision Modifiers:** Listed pace penalties (-2, \-4, \-8) apply to any check or action demanding subtlety, stealth, fine aim, or delicate manipulation.  
  * **Runner Feature (STR 1, AGI 1, STA 1 —** [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit)**):** Increases **Running** from 4x to **5x Walk Speed** (150 ft) and **Sprinting** from 6x to **7x Walk Speed** (210 ft) with no additional subtlety penalty, and grants a **\+2 bonus** to **Athletics** checks for running endurance.  
  * **Quick \-\> Quicker \-\> Quickest Feature Chain (AGI 1 / AGI 2 / AGI 3 —** [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit)**, LAW-29):** Each stage adds **\+10 ft to Base Movement Speed** and **\+1 to Initiative** (*Quick* \[AGI 1\]: \+10 ft Base Speed & \+1 Initiative; *Quicker* \[Quick, AGI 2\]: \+20 ft total Base Speed & \+2 total Initiative; *Quickest* \[Quicker, AGI 3\]: \+30 ft total Base Speed & \+3 total Initiative; tactical grid metric equivalents: 30 ft \= 10 m, 40 ft \= 13 m, 50 ft \= 17 m, 60 ft \= 20 m per LAW-25).

| Ground Pace | Speed Multiplier | Medium Speed (30 ft Base) | Subtlety / Action Modifier | Fatigue Check & Condition Notes |
| :---- | :---- | :---- | :---- | :---- |
| Slow Crawl | 1/4x Walk | 7.5 ft (5 ft grid) | \+4 bonus to Stealth | Character is Prone ([3.00.Edge](https://docs.google.com/document/d/1FVlWHcDfXX0eQb2PWLZkd84X8tJmrQFwqbjJcF95kRk/edit)). |
| Crawl | 1/2x Walk | 15 ft | \+2 bonus to Stealth | Character is Prone ([3.00.Edge](https://docs.google.com/document/d/1FVlWHcDfXX0eQb2PWLZkd84X8tJmrQFwqbjJcF95kRk/edit)). |
| Walk | 1x Walk | 30 ft | \+0 | Baseline movement (3.72 mph / 6 kph). |
| Jog | 2x Walk | 60 ft | \-2 to subtle/precision actions | Hurried tactical pace (10-min overland check in Sec. 8). |
| Running | 4x Walk (5x w/ Runner) | 120 ft (150 ft) | \-4 to subtle/precision actions | Athletics CR 10+ per minute (-1 cumulative). |
| Sprinting | 6x Walk (7x w/ Runner) | 180 ft (210 ft) | \-8 to subtle/precision actions | Athletics CR 15+ per minute (-1 cumulative); 5-round burst check in Sec. 8\. |

## ***3\. FLYING MOVEMENT***

Flying movement grants three-dimensional positioning, velocity surges, and vertical dive kinetics across six aerial paces:

* **Flight (1x Flight Speed \= 2x Walk Speed):** Standard cruising flight speed, typically **double (2x) a character's base walking speed** (60 ft per round for a Medium flyer). Serves as the default aerial pace for winged species, grav-harnesses, and metaphysical flight.  
* **Sail (2x Flight Speed):** Accelerated aerial cruising at double Flight speed (120 ft), incurring a **\-2 penalty** to actions requiring subtlety, stealth, or precision.  
* **Surge (4x Flight Speed):** High-velocity aerial pursuit or breakaway flight at four times Flight speed (240 ft), incurring a **\-4 penalty** to subtle actions and requiring a successful **Acrobatics check (CR 10+)** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) each minute to avoid strain.  
* **Diving (2x Current Flying Speed):** Steep high-velocity descent at double the flyer's current aerial pace (reaching up to **8x Flight Speed / 480 ft** when diving out of a 4x Surge, or **9x / 540 ft** with the *Soar* Feature), incurring a **\-4 penalty** to subtle actions and requiring a **CR 15+ Acrobatics check**. Ideal for initiating elevated strike runs or breaking ranged locks.  
* **Gliding (1x Flight Speed Descending):** Controlled unpowered or low-effort descent that maintains 1x forward Flight speed (60 ft) while steadily losing altitude. Grants a **\+2 stability bonus** to actions and requires a **CR 10+ Acrobatics check**.  
* **Hover / Controlled Descent (\<= 1/2x Flight Speed):** Stationary station-keeping or precision vertical landing at half Flight speed or less (30 ft or less), requiring a **CR 15+ Acrobatics check** (unless exempted by *Good* or *Perfect* Aerial Maneuverability below).  
* **Flying Strain, High Ground, Soar & Aerial Ramming Rules:**  
  * **Sustained Minute-by-Minute Acrobatics Checks:** Roll **Acrobatics** **each minute** (with a **cumulative \-1 penalty per check**) to ward off wing/thruster strain during sustained maneuvering (CR 10+ Surge/Glide; CR 15+ Dive/Hover). On a failure, the flyer suffers **1 point of non-lethal Vitality damage per 5 points missed** and must pass a **Willpower Save** of the same CR to hold formation. If flight cannot be maintained, the flyer must succeed on a **Controlled Descent (CR 15+ Acrobatics)** check or plummet from their current altitude.  
  * **Subtlety & Precision Modifiers:** Pace penalties (-2, \-4) apply to actions involving subtlety, stealth, fine precision, or delicate aim.  
  * **Soar Feature (Flight Capability & Acrobatics 1 —** [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit)**):** Increases **Surge** from 4x to **5x Flight Speed** (300 ft) and **Diving** up to **9x Flight Speed** (540 ft) without increasing subtlety penalties, and grants a **\+2 bonus** to **Acrobatics** checks made for sustained flight endurance.  
  * **High Ground Tactical Bonus (**[3.00.Edge](https://docs.google.com/document/d/1FVlWHcDfXX0eQb2PWLZkd84X8tJmrQFwqbjJcF95kRk/edit)**):** Any flying combatant attacking a target at lower elevation claims the **High Ground Bonus**: **\+2 to Strike** and **\+2 expansion to Critical Threat Range** (Natural 20 expands to 18–20 on 2d10).  
  * **Aerial Ramming (LAW-18 Concussive Impact):** A flyer executing a high-velocity aerial ram inflicts **\+1 base weapon, natural weapon, or unarmed damage die (+1d, defaulting to 1d6 Concussive impact if unarmed without natural weapons) per Flight Stage** (*Flight* \+1d, *Sail* \+2d, *Surge* \+3d, *Dive* \+4d) **plus \+1 flat Concussive Impact Damage per 10 ft of Speed traveled**, applied simultaneously to **ALL participants involved** (both the ramming Attacker and the struck Target or Targets; compare ground *Charge* in [3.00.Edge](https://docs.google.com/document/d/1FVlWHcDfXX0eQb2PWLZkd84X8tJmrQFwqbjJcF95kRk/edit), which caps ground momentum bonus damage at \+100% of base weapon damage). Per LAW-18 ([3.00.DamageTypes](https://docs.google.com/document/d/17_xB95aH0vBngdAURcSMF9mpaPx_Ja1MQWm2RiTVvpg/edit)), net Concussive impact damage automatically divides **50% Vitality / 50% Health** on biological targets and applies **100% to Structure Points (SP)** on Synthetics and Constructs.

### ***AERIAL MANEUVERABILITY TIERS (5-TIER SCALE)***

Every biological flyer, winged companion, grav-pack, and atmospheric craft operates at one of five canonical **Aerial Maneuverability Tiers**:

* **Clumsy (-8 Acrobatics / Flight Maneuvering):** Minimum forward speed equals 1/2 Flight Speed to remain airborne; cannot Hover; each 45-degree turn costs 10 ft of movement.  
* **Poor (-4 Acrobatics / Flight Maneuvering):** Minimum forward speed equals 1/2 Flight Speed to remain airborne; cannot Hover; each 45-degree turn costs 5 ft of movement.  
* **Average (+0 Acrobatics / Flight Maneuvering):** Can **Hover** with a successful **CR 15 Acrobatics** check; each 45-degree turn costs 5 ft of movement.  
* **Good (+4 Acrobatics / Flight Maneuvering):** Can **Hover freely** (no check required in calm air) and fly backward at 1/2 Flight Speed; each 90-degree turn costs 5 ft of movement.  
* **Perfect (+8 Acrobatics / Flight Maneuvering):** Can **Hover freely**, fly backward at full control, and reverse vector instantaneously at 0 ft turning cost.

## ***4\. SWIMMING MOVEMENT***

Baseline untrained swimming speed for terrestrial species equals **half (1/2x) Base Walk Speed**, scaling across four aquatic paces:

* **Swimming (1x Swim Speed \= 1/2x Walk Speed):** Standard aquatic pace at half base walk speed (15 ft per round / 1.83 mph / 3 kph for a Medium humanoid) with \+0 subtlety modifier (CR 10 calm water to CR 20 stormy water in [1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)).  
* **Glide (2x Swim Speed \= 1x Walk Speed):** Hurried aquatic pace at double Swim speed (30 ft), incurring a **\-2 penalty** to actions requiring subtlety, stealth, or precision and requiring an **Athletics (Swimming) check (CR 10+)**.  
* **Stroke (4x Swim Speed \= 2x Walk Speed):** All-out sprint swimming at four times Swim speed (60 ft), incurring a **\-4 penalty** to subtle actions and requiring an **Athletics (Swimming) check (CR 15+)**.  
* **Treading (\<= 1/2x Swim Speed):** Holding position or drifting slowly at half Swim speed or less (7.5 ft or stationary), granting up to a **\+2 stability bonus** to stationary actions and requiring an **Athletics (Swimming) check (CR 5+)**.  
* **Swimming Strain, Submerging & Feature Rules:**  
* **Sustained Minute-by-Minute Athletics Checks & Submerging:** Roll **Athletics (Swimming)** **each minute** (or faster in rough currents) with a **cumulative \-1 penalty per check**. On a failure, suffer **1 point of non-lethal Vitality damage per 5 points missed**, followed by a **Willpower Save** of the same CR. If forward Swimming cannot be maintained, the character must pass a **Treading (CR 5+)** check (modified by water turbulence; failure by 5+ in rough water initiates submerging and drowning risk per [1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)).  
  * **Subtlety & Precision Modifiers:** Listed pace penalties (-2, \-4) apply to actions involving stealth, subtlety, or fine precision.  
  * **Swimmer Feature (Athletics 1 —** [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit)**):** Upgrades **Swimming** to full **1x Base Walk Speed (30 ft)**, **Glide** to **2x Walk Speed (60 ft)**, and **Stroke** to **3x Walk Speed (90 ft)** without extra subtlety penalties; allows the character to **Take 10** on **Athletics (Swimming)** checks even in turbulent or stormy water; and extends underwater breath-holding duration to **3x Stamina Score** in combat rounds (minimum 3 rounds).

## ***5\. CLIMBING MOVEMENT***

Climbing governs vertical ascent and descent across rock faces, urban facades, rigging, and starship hulls, scaled by surface sheer and grip availability:

* **Climbing (Standard Surface-Scaled Pace):**  
  * **Easy Climb (CR 10+):** **1/2x Base Walk Speed** (15 ft per round — knotted rope, ladder-like bracing, or abundant ledges).  
  * **Moderate Climb (CR 15+):** **1/4x Base Walk Speed** (7.5 ft per round, 5 ft grid — rough cliff, masonry seam, or structural conduit).  
  * **Difficult Climb (CR 20+):** **1/10x Base Walk Speed** (3 ft per round — sheer wet stone, hull plating, or overhang).  
* Climbing kits, mag-clamps, pitons, and weather conditions modify surface CR. Requires **Athletics (Climbing)** checks ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) to advance and avoid falling.  
* **Scaling (1x Base Walk Speed):** Rapid vertical ascent at full base walk speed (30 ft), incurring a **\-2 penalty** to subtle/precision actions and imposing a **\-5 penalty** on the governing **Athletics (Climbing)** check.  
* **Fast Ascent (2x Base Walk Speed):** Lunging upward at double base walk speed (60 ft), incurring a **\-4 penalty** to subtle actions and imposing a **\-10 penalty** on the governing **Athletics (Climbing)** check.  
* **Fast Descent (4x Base Walk Speed):** Controlled rappel or rapid slide-down at quadruple base walk speed (120 ft) without falling injury, incurring a **\-4 penalty** to subtle actions and requiring either a **CR 20 Athletics (Climbing)** check or accepting a **\-10 penalty** on the surface Climbing check.  
* **Climbing Strain, Holding On & Feature Rules:**  
  * **Sustained Minute-by-Minute Athletics Checks & Holding On:** During continuous vertical climbs, roll **Athletics (Climbing)** **each minute** with a **cumulative \-1 penalty per check**. On a failure, take **1 point of non-lethal Vitality damage per 5 points missed**, followed by a **Willpower Save** of the same CR. Losing pace requires an immediate **Holding On** check (Athletics (Climbing)) or the climber loses purchase and begins falling (or controlled sliding if anchored).  
  * **Subtlety & Precision Modifiers:** Pace penalties (-2, \-4) apply to stealth, subtlety, and precision actions while on the wall.  
  * **Climber Feature (Athletics 1 —** [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit)**):** Upgrades standard **Climbing** to full **1x Base Walk Speed (30 ft)** (ignoring Easy/Moderate surface speed reductions), **Scaling** to **2x Walk Speed (60 ft)**, **Fast Ascent** to **3x Walk Speed (90 ft)**, and **Fast Descent** to **6x Walk Speed (180 ft)** without extra subtlety penalties; allows the character to **Take 10** on **Athletics (Climbing)** checks even when rushed or threatened; and allows the climber to **retain their Agility bonus to Defense** while climbing.

## ***6\. BURROWING MOVEMENT***

**Burrowing** allows specialized species, subterranean constructs, and geomancers to bore directly through loose soil, sand, regolith, or solid strata:

* **Burrowing (1/4x Base Walk Speed):** Standard subterranean transit at **one-fourth (1/4x) Base Walk Speed** (7.5 ft per round, 5 ft grid), displacing material behind the burrower without leaving a permanent reinforced passageway.  
* **Tunneling (1/2x Base Walk Speed \= 2x Burrowing Speed):** Hurried subterranean boring at half base walk speed (15 ft), incurring a **\-2 penalty** to subtle, stealth, or precision actions. Ideal for rapid breach entry or escaping surface fire.  
* **Excavation (1/8x Base Walk Speed \= 1/2x Burrowing Speed):** Deliberate engineering movement at **one-eighth (1/8x) Base Walk Speed** (3.75 ft per round), shoring up walls and compacting overhead load to leave a stable, reusable tunnel, chamber, bunker, or subterranean pit trap behind.  
* **Required Adaptations & Checks:** Burrowing requires dedicated anatomical or technological capability—such as chitinous digging claws ([1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit)), industrial construct bore-drills, or *Matter* Invocations ([4.00.Matter](https://docs.google.com/document/d/1rfSba79Vovc2D7CAe5PYsuL4IY0aFxEo07bDBf4mMKQ/edit)). Navigating dense bedrock, shoring unstable fault lines, or avoiding cave-ins calls for **Athletics** or **Vocation (Laborer / Salvager)** checks ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) at strata-dependent CRs (subject to 1-minute cumulative \-1 sustained strain checks in dense rock).

## ***7\. FLICKER (SHORT-RANGE TELEPORTATION MOVEMENT)***

**Flicker** is an innate, technological, or dimensional short-range blink movement mode ([4.00.Dimension](https://docs.google.com/document/d/1yf96dNIA328BVldDGHuSzVd0gJ789iSjQJT9oCNRmGg/edit)) that relocates the user across local space without traversing the intervening physical squares. It replaces conventional running multipliers with two phase-displacement paces:

* **Flicker (1x Base Walk Speed Distance):** Standard phase-step equal to the character's Base Walk Speed distance (30 ft), instantaneously bypassing intervening terrain, ground hazards, and linear obstacles along the skipped path.  
* **Rush (2x Base Walk Speed Distance):** Rapid double-range phase-stepping covering **twice (2x) Base Walk Speed distance** (60 ft). Attempting a *Flicker Rush* requires an immediate **CR 10+ Fortitude Save** (or **CR 10+ Athletics check** when bounding via physical momentum-assisted phase gear) to withstand spatial-disorientation strain.  
* **Spatial Strain & Focus Retention:** During rapid or consecutive *Flicker Rush* maneuvers (checked immediately on tactical *Rush* bursts and each minute with a cumulative \-1 penalty if sustained), failing the CR 10+ **Fortitude Save** (or **Athletics** check) inflicts **1 point of non-lethal Vitality damage per 5 points missed**, and the character must immediately succeed on a **Willpower Save** against the same CR to maintain spatial lock and continue phase-stepping.

## ***8\. MOVEMENT FATIGUE RULES (TWO-TIER TACTICAL BURST & SUSTAINED STRAIN SYSTEM)***

Movement exertion in Tangent operates cleanly across two non-overlapping operational timescales—**Tactical Sprint Bursts / Overland Forced Marches** (governed by systemic **Fortitude Saves** below) and **Sustained High-Pace Maneuvering** (governed by the 1-minute cumulative \-1 **Athletics** / **Acrobatics** checks in Sections 2–7):

* **Tier 1 — Tactical Sprint Burst & Overland Forced-March Fatigue (CR 15 Fortitude Save):**  
  * **Trigger:** A biological character must roll a Stamina-based **Fortitude Save (CR 15\)** immediately after **Sprinting (6x / 7x) for 5 consecutive combat rounds (30 seconds)**, or after **10 minutes of hurried overland travel** (*Jog* or faster forced march).  
  * **Failure Consequence (LAW-10 Dual-Track Overflow & Exhausted):** On a failed CR 15 Fortitude Save, the character suffers **5 points of non-lethal Vitality damage** (overflowing point-for-point into lethal Health trauma if that damage reduces Vitality to 0). If the character's Vitality Pool is **already depleted (0 Vitality)** when they fail this save, they suffer **2 points of direct physical Health damage** and gain the **Exhausted** condition ([3.00.StatusEffects](https://docs.google.com/document/d/1M8Km3rzQpADuziB4IJN8dyxJ8PA4IgRq8zyL1DPtS5Q/edit): **\-2 penalty to all active checks** and **half (50%) movement speed**) until they complete any **Light Rest** ([1.01.RestAndDying](https://docs.google.com/document/d/1LJBq1SH3t6UBCiYZ9r_GcCZN1oq9KXhQk885HOpuZbA/edit)) or expend 1 KP on **Second Wind** ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit)).  
* **Tier 2 — Sustained High-Pace Maneuvering Strain (1-Minute Cumulative \-1 Skill Checks):**  
  * **Trigger & Resolution:** Whenever an Operator sustains an elevated technical pace beyond 1 minute (*Running*, *Sprinting*, aerial *Surge/Dive/Hover*, aquatic *Glide/Stroke*, continuous *Climbing*, dense *Burrowing*, or continuous *Flicker Rush*), resolve the mode-specific **Athletics**, **Acrobatics**, or **Fortitude** check **once per minute** with a **cumulative \-1 penalty per consecutive check** (1 non-lethal Vitality damage per 5 points missed \+ matching-CR **Willpower Save** to hold pace). *(Note: Characters with congenital **Lactate Immunity** in* [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) *or sleepless **Synthetic/Construct** chassis in* [1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit) *bypass biological lactic muscle fatigue as specified in their chassis rules.)*


