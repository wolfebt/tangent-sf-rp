---
id: "doc-operator-1-07-mechanics-skilluse"
name: "1.07 Mechanics: Skill Use"
fileName: "1.07.Mechanics.SkillUse.md"
relPath: "operator/skills/1.07.Mechanics.SkillUse.md"
driveDocId: "1IUsnz0FDch7CyMX7FeLDUlExPMOkcz-rODp1r0x-NtY"
isMasterDoc: false
masterDocId: "doc-operator-1-07-skills"
category: "operator_rule"
parent: "doc-operator-1-07-skills"
order: 203
perspective: "operator"
entry_type: "Skill Mechanics"
tl: 3
ml: 0
cost: 0
tags: ["operator","core-rules","modular-rule","skills","1.07.mechanics.skilluse","mechanics"]
updatedAt: "2026-12-01T21:51:54.413Z"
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

# **1.07.Mechanics.SkillUse — Skill Use, Challenge Ratings, Taking 10/20, Untrained Checks & EUFT Crafting**

* **Queue ID & Roster Classification:** Q-188 — CORE SKILL MECHANICS MODULE — CLEAN EDITION (Child Skill Module 02 of 20 in [operator/skills/](https://drive.google.com/drive/folders/1oQeSYK39A4p8ZSu-LHbwwk4Mnkcoyzre) — Volume I: The Operator's Manual, Chapter 1.07 SKILLS across the 309 Active Native Google Documents of [TANGENT\_RP\_CONSOLIDATED\_COMPENDIUM](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** TANGENT\_RP\_CONSOLIDATED\_COMPENDIUM/operator/skills/1.07.Mechanics.SkillUse  
* **Breadcrumb & Canonical Skill Authority (LAW-01 through LAW-45):** Governed by parent chapter hub [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit) (Q-186), pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (Q-001), [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) (Q-009), [1.01.Experience](https://docs.google.com/document/d/1PbEsE6e45XxDinb2L7x-W3DK4cD9JBuklv2BM2sg-uU/edit) (Q-010), [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) (Q-011), [1.01.Movement](https://docs.google.com/document/d/1F4he4gJcp_QWzAaVg-7B-MijuBaOI_T9Awobs56X9xo/edit) (Q-012), and [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (Q-223). Enforces 2d10 bell-curve resolution vs. Challenge Rating (CR), Defender Wins All Opposed Combat Ties & flat \-10 die replacement on Fumbles (LAW-06), universal straight 1 CP \= 1 Skill Rank pricing across Operators and all 83 Playable Species (LAW-05; 1 AP \= 1 CP post-creation per LAW-24), symmetrical 0-CP 60-SP \+ 6 Free Background Traits \+ Dual-Access Recommended Features foundation (LAW-04 & RIP-006), EUFT Base-5 Credit valuation & Productivity Point (PP) fabrication (LAW-08, LAW-15, LAW-35), Vocation (Engineer) Rank 6+ Synthetic/Vehicle Structure Point (SP) repair against CR \= 15 \+ Area Structure Damage (LAW-12), Active \+1 per 5 over CR 10 Skill Synergy (LAW-16), Single-Stat Skill Governance & WIS-Based Perception Track (LAW-44), 0 KP Essence-only Metaphysics (LAW-20), CR 15 Knowledge (Medicine) trauma stabilization (LAW-21), Swimmer / Climber / Advanced Sense duress Take 10 rules (LAW-22, LAW-28), strict 27-Vocation vs. 20-Knowledge skill taxonomy (LAW-43), and the 7-action successive skill and combat action line with Athletics-checked intertwined move actions (LAW-45).  
* **Archive Provenance:** Synthesized 100% unabridged from Source A ([1.07.Mechanics.SkillUse.md](https://drive.google.com/file/d/1-BnWmqkqezxPrgWmmqig845k2LSdJ183/view)) and Source B ([Codex 1.07 SKILLS](https://docs.google.com/document/d/1mjixv5rlRqd68R0LWOG806G_b3kWx-ofhkxDNhk-ZCE/edit) — SKILL USE, Challenge Ratings, Taking 10/20, and Crafting CRs, lines 2532–2614), with resolved Stage-2 discrepancies archived in [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) and indexed in [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Focus Statement:** Complete practical adjudication rules governing Skill Use, the 8-tier Challenge Rating (CR 0 to CR 35+) task difficulty scale and CR 0 to CR 60 EUFT fabrication span, Task Complexity and Environmental/Opposing CR adjustments, EUFT Productivity Point (PP) Crafting CRs, Taking 10, Taking 20, Untrained (Rank 0\) vs. Trained-Only (Rank 1+ / Rank 6+) Skill Checks, and Retry / Failure Consequences in Tangent SF RP.

# **Part I — Skill Use, Taking 10/20, Untrained & EUFT Crafting Summary Matrix**

# 

| Skill Use Mechanic | Resolution Formula | Operational Constraints & Canonical Governance |
| :---- | :---- | :---- |
| Standard Skill Check | 2d10 \+ Skill Rank \+ Attr Mod \+ Modifiers \>= CR | Used whenever the outcome is uncertain, time-critical, hazardous, or actively contested (single-stat skills & LAW-44 WIS-based Perception Track with \+INT bonus/penalty on Alertness, Insight, & Tech and pure WIS on Attune; Defender Wins Opposed Combat Ties per LAW-06). |
| Taking 10 (Routine Competence) | 10 \+ Skill Rank \+ Attr Mod \+ Modifiers \>= CR | Requires non-threatening, low-stress conditions free of immediate distraction — unlocked under duress/simultaneous action by qualifying Traits/Features (Skill Mastery, Advanced Sense per LAW-28, Swimmer / Climber per LAW-22, Keen Observation, Observant, Stalker, Stage Presence) or high mastery (Grand Master under pressure; Pinnacle in any situation including active combat). |
| Taking 20 (Exhaustive Execution) | 20 \+ Skill Rank \+ Attr Mod \+ Modifiers \>= CR | Requires completely safe conditions where failure carries zero penalty, hazard, alarm, or ruined materials; consumes 20x base time and expendable test resources; assumes preliminary failures and never triggers Natural 20 (+10) Critical effects. |
| Untrained Check (Rank 0\) | 2d10 \+ Attr Mod \+ Modifiers \>= CR | Allowed only on general/intuitive tasks; barred from Trained-Only procedures (Rank 1+ Novice elementary / Rank 6+ Trained professional); Rushed (-4 / \-8 / barred) and Meticulous (+0 / \+2 / \+4 / \+6) time shifts are 1 step worse; Untrained Rank 0 combat attacks incur a \-2 Unskilled penalty, while anyone may still attempt a 2nd successive action at \-5 on Trained-permissible skills per LAW-45 (3rd–7th actions require Effective Rank 10+ / 15+ / 20+ / 25+ / 30 across all coupled skills). |
| Retries After Failure | Subsequent 2d10 check (+0 or \+2 to \+5 escalated CR) | Permitted only when failure leaves the task repeatable; barred when failure destroys materials, triggers alarms, detonates ordnance, loses a social/ledge window, or reflects pure Knowledge/Academics recall without new study sources. |
| EUFT Crafting CRs (27 Vocations) | 2d10 \+ Vocation Rank \+ Attr Mod \+ Mods \>= Craft CR (CR 0–60) | Governs both fabrication difficulty and work-shift completion (Target PP \= Item Credit Value; Daily PP \= \[Vocation Check \- 10\] \* Tool Tier Mult \* Crew Size; Tier 3/5 solo cap \= Vocation Rank \* 100 PP/day per LAW-08, LAW-15, LAW-35, & LAW-43). |

Part II — Complete Unabridged Skill Use Rules & Adjudication Framework

# 

## **Section 1\. Skill Use & Task Difficulty Table**

*(Cross-Reference: Q-187 —* [1.07.Mechanics.SkillChecks](https://docs.google.com/document/d/1dDxJBkVnF9-8xqAb0Vg9I5HHP6DMe80ymbeCqk2xUGs/edit)*)*  
In Tangent, the success of actions and tasks attempted by characters is determined through Skill Checks. These checks involve rolling 2d10 and adding relevant modifiers (1 CP \= 1 Skill Rank universally across Operators and Species per LAW-05; 1 AP \= 1 CP post-creation per LAW-24; 60 SP \+ 6 Free Background Traits \+ Dual-Access Recommended Features at 0 CP per LAW-04) to determine if the character succeeds in their endeavors.

| Task Difficulty Tier | Challenge Rating (CR) | Typical Operational Standard |
| :---- | :---- | :---- |
| Simple | CR 0 | Routine uncontested actions; automatic success unless impaired (EUFT Scrap tier \= 10 Cr). |
| Very Easy | CR 5 | Elementary actions with minimal risk of error (EUFT Simple tier \= 40 Cr). |
| Easy | CR 10 | Standard baseline task that a competent individual can reliably accomplish (EUFT Standard tier \= 160 Cr; active Skill Synergy threshold per LAW-16). |
| Average | CR 15 | Professional standard requiring formal training (Rank 6+ Trained benchmark; CR 15 Knowledge \[Medicine\] stabilization per LAW-21; EUFT Advanced tier \= 640 Cr). |
| Difficult | CR 20 | Demanding challenge requiring Rank 11+ Expert proficiency or specialized gear (EUFT Masterwork tier \= 2,560 Cr). |
| Very Difficult | CR 25 | Formidable feat testing Rank 16+ Master specialists (EUFT Master tier \= 10,240 Cr). |
| Nearly Impossible | CR 30 | Extraordinary achievement testing Rank 21+ Grand Master virtuosos (EUFT Grandmaster tier \= 40,960 Cr). |
| Miraculous | CR 35+ | Legendary feat pushing the limits of mortal or Rank 26+ Pinnacle capability (EUFT Heroic CR 35 \= 163,840 Cr up to Precursor/Sovereign CR 60 \= 167,772,160 Cr). |

Section 2\. Challenge Rating (CR) & Dynamic Architect Adjustments

## 

The core mechanic of Skill Checks revolves around the **Challenge Rating (CR)**, a numerical value representing the difficulty of the task at hand. The base CR for most standard everyday Skill Checks is CR 10 (with CR 15 serving as the professional **Trained** benchmark), signifying an average difficulty that a trained individual could reasonably accomplish. However, the Architect can adjust the CR based on various operational factors, including:

### **Task Complexity**

More complex or multi-stage tasks naturally warrant a higher CR, reflecting the increased technical skill, precision, and effort required for success.

### **Environmental Factors**

Adverse conditions, such as poor lighting, hard-vacuum exposure, extreme weather, electromagnetic interference, or hazardous terrain, can elevate the CR (or impose a single Environmental penalty per [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)), making the task more challenging.

### **Opposing Forces (LAW-06 & LAW-44)**

If the character's action is directly opposed by another character's skill, security protocol, or ability, the effective CR is modified to reflect the competition — either against a target's Passive Score (10 \+ Skill Rank \+ Attr Mod \+ Mods, using the LAW-44 WIS-based Perception Track: WIS \+ Skill Rank \+ INT bonus/penalty on Alertness, Insight, and Tech, and pure WIS \+ Attune on Meta) or an active 2d10 vs. 2d10 contest (where higher Skill \+ Attr breaks non-combat ties, whereas in **Opposed Combat Rolls** the **Defender Wins All Ties** and the attacker must strictly exceed Defense per LAW-06).

### **Task Difficulty Table**

A general guideline for CRs and their corresponding task difficulties is provided in the eight-tier Task Difficulty Table in Section 1 above, calibrating checks consistently across pre-industrial, starfaring, and high-metaphysical campaigns ([1.07.Mechanics.SkillGroups](https://docs.google.com/document/d/1NvRg937Asu-cz5ubKoovmrW22zsBMS--ZBqUJVYv2gk/edit)).

### **Crafting CRs (EUFT Productivity Engine, LAW-08, LAW-12, LAW-15, LAW-35, & LAW-43)**

Crafting tasks use CRs in a slightly different, dual manner under the **Economic Unified Field Theory (EUFT)** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit) and [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit)). All fabrication and trade production is governed strictly by the 27 canonical **Vocation** skills (LAW-43, granting \+1 WS to \+6 WS across Stages 1–6 per LAW-15). In addition to indicating overall engineering or artisanal difficulty (CR 0 to CR 60), the Craft CR determines the degree of completion achieved with each work-shift check, allowing structured incremental progress in crafting projects where higher CRs represent more significant milestones:

* **Target Productivity Points (PP) & Feedstock (LAW-08):** Target PP \= Item Credit Value \= round(10 \* 4^(Base\_5\_CR / 5\) \* MicroMod) (+1 CR x1.30, \+2 CR x1.75, \+3 CR x2.30, \+4 CR x3.00, \-1 CR Flaw x0.75), requiring 50% of Credit Value in pristine materials (or 5x Item Credit Value in unrefined 10%-value scavenged scrap mass).  
* **Daily Work-Shift Output & Solitary Crafter Cap (00.02):** Each successful daily Vocation check generates Daily PP \= (Vocation Check Result \- 10\) \* Tool Tier Multiplier \* Crew Size across Tool Tiers 0–5 (Tier 0 Improvised x1, Tier 1 Basic x10, Tier 2 Advanced x50, Tier 3 Industrial x200 \[minimum 10-worker crew\], Tier 4 Nanoforge / Bio Cultivation x1,000, Tier 5 Genesis x5,000 \[minimum 100-worker crew\]). Operating a **Tier 3 (x200)** or **Tier 5 (x5,000)** facility solo without its minimum labor pool caps progress at **Vocation Skill Rank \* 100 PP per day**.  
* **Down-Tier Fabrication vs. Jury-Rigged Salvage (LAW-35) & Synthetic SP Repair (LAW-12):** Deliberately fabricating lower-TL hardware incurs 0 unfamiliarity penalty and steps down \-5 Crafting CR per \-1 TL (25% Credit Value and 25% Target PP per \-1 TL with 0 Fumble flaw, while retaining full higher-TL Tool Tier Multipliers), whereas hastily cobbled same-tier **Jury-Rigged** salvage (-5 CR) carries the Unreliable flaw (Fumbling on natural 2–3 on 2d10). Restoring physical Structure Points (SP) on Synthetic Operators, mecha, or vehicles uses **Vocation (Engineer) at Rank 6+** with comparable TL/ML tools against **Repair CR \= 15 \+ Structure Damage Taken to Target Area** (LAW-12).

## **Section 3\. Other Skill Use Mechanics**

### **Taking 10 (LAW-22, LAW-28, & LAW-44)**

In non-threatening or low-stress situations, characters can choose to take a fixed value of 10 for their Skill Check instead of rolling 2d10 (Total \= 10 \+ Skill Rank \+ Governing Attribute Modifier \+ Applicable Modifiers, applying single-stat skill attributes or the LAW-44 WIS-based Perception Track). This represents a conservative approach, relying on consistent professional competence rather than risking a failed low roll on a routine procedure. Characters threatened by active combat, hazardous environmental collapse, or intense distraction cannot Take 10 unless they possess a qualifying Species Trait, Background Trait, Feature, or high-tier Skill Stage:

* **Feature & Trait Exceptions Under Duress:** Skill Mastery ([1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit)), Advanced Sense (Take 10 on Alertness during simultaneous physical or combat actions per LAW-28), Swimmer (Take 10 on Athletics swim checks in stormy water per LAW-22), Climber (Take 10 on Athletics climb checks under stress per LAW-22), and occupational traits such as Keen Observation, Observant, Stalker (Stealth under pressure), and Stage Presence ([1.06.Entertainer](https://docs.google.com/document/d/1HGcCR3GGL67jOOuOc5Qw4s--6CyNYCa2Pm9-yWm0ahc/edit)).  
* **High-Tier Skill Stage Mastery: Grand Master (Rank 21–25)** characters may Take 10 under pressure, and **Pinnacle (Rank 26+)** characters may Take 10 in **any** situation, including active combat (Golden Rule).

### **Taking 20 (LAW-21 & LAW-44)**

In completely safe and low-stress environments where failure carries zero penalty, damage, alarm, or ruined materials, characters can opt to take a fixed value of 20 for their Skill Check (Total \= 20 \+ Skill Rank \+ Governing Attribute Modifier \+ Applicable Modifiers, applying single-stat skill attributes or the LAW-44 WIS-based Perception Track), simulating multiple attempts and careful, exhaustive execution. However, this consumes significantly more time and resources — specifically **20 times the standard task duration** (and 20x any expendable test reagents or power cells) — and assumes the character fails several preliminary attempts along the way. Consequently, Taking 20 can never be used to disarm live explosives or ordnance, bypass an intrusion system that triggers an alarm on failure, or perform time-critical **CR 15 Knowledge (Medicine) Mortality stabilization** on a dying patient (LAW-09 & LAW-21, though unhurried diagnostic research may Take 20 when safe). Because Taking 20 represents a methodical flat 20 rather than natural double-10s, it never triggers the \+10 Critical Skill Check bonus.

### **Untrained Skill Use (Rank 0), Trained-Only Tasks & Retries (LAW-15, LAW-20, & LAW-44)**

* **Untrained Skill Checks (Skill Rank 0):** Characters with 0 ranks in a skill may still attempt general, intuitive uses of that skill (such as climbing a rough slope with Athletics, listening at a bulkhead with WIS Alertness (+INT Perception Track bonus/penalty per LAW-44), or telling a simple lie with Bluff) by rolling 2d10 \+ Governing Attribute Modifier \+ Situational Modifiers. Because they lack formal technique, Untrained characters incur a \-2 Unskilled penalty on Rank 0 combat attacks (though per **LAW-45** in [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit), anyone may still take an ungated 2nd successive action at \-5 on Trained-permissible skills, while 3rd–7th actions require Effective Rank 10+ / 15+ / 20+ / 25+ / 30 in all coupled skills) and suffer **1 step worse** time modifiers ([1.07.Mechanics.TimeAndFocus](https://docs.google.com/document/d/1roCsGGlpQGo-Czpxv8SzjRZ_WXnmuQdF8Kut58QU3nM/edit)): **Rushed** shifts to \-4 at \-25% time (3/4 time), \-8 at \-50% time (1/2 time), and cannot be attempted at \-75% time (1/4 time); **Meticulous** shifts across all 4 steps to \+0 at \+50% time, \+2 at \+100% time, \+4 at \+150% time, and \+6 at \+200% time.  
* **Trained-Only Restrictions:** Tasks requiring specialized technical education, formal doctrine, or esoteric study — such as performing trauma surgery with Knowledge (Medicine), programming or decrypting networks with Computers, disarming demolition charges with Vocation (Demolitionist), repairing Synthetic/Vehicle Structure with Vocation (Engineer) (Rank 6+ per LAW-12), astrogating hyperspace jumps with Knowledge (Navigation), or channeling Attune and Metaphysical Discipline skills (requiring Awakened, starting Focus Ranks capped at 2 x Personal ML per LAW-15, and spending Essence only with 0 KP Karma per LAW-20) — require formal ranks (Rank 1+ **Novice** for elementary procedures; Rank 6+ **Trained** for professional-grade operations) and cannot be attempted Untrained without a qualifying Feature or skillsoft implant.  
* **Retries & Consequences of Failure:** Whether a failed Skill Check can be retried depends directly on the fictional and physical nature of the task:  
  * **Repeatable Physical / Technical Tasks:** Forcing a jammed hatch or repairing an unpowered mechanism can generally be retried on subsequent actions or work shifts unless the failure caused structural jamming or component burnout (in which case the Architect may increase the CR by \+2 to \+5 or require replacement parts).  
  * **Single-Chance High-Stakes Tasks:** Disarming volatile ordnance, bluffing a suspicious sentry, or catching oneself before plunging off a ledge carry immediate consequences on failure that preclude an identical retry.  
  * **Pure Recall & Analytical Checks:** Failing a Knowledge or Academics check to recognize an obscure alien dialect or historical crest reflects the limit of what the character currently knows; a retry is permitted only after gaining access to a new archive, study aid, specimen, or mentor.

### **Skill Synergy (LAW-16)**

Characters can sometimes use multiple logically connected skills in conjunction to improve their chances of success ([1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)): either **Passive Synergy** (+2 at 5–9 Ranks or \+4 at 10+ Ranks in a complementary secondary skill) or **Active Skill Synergy** (LAW-16 — \+1 per full 5 points by which a supporting auxiliary check exceeds CR 10). The Architect determines which skills can synergize and the resulting bonus to the primary Skill Check.

### **Modifiers (LAW-19 & LAW-20)**

Various factors can influence the outcome of Skill Checks through modifiers. These can include the character's Ability Scores (single governing attribute per skill, with WIS Perception Base \+ INT bonus/penalty on Alertness, Insight, & Tech and pure WIS on Attune per LAW-44), Skill Ranks (plus up to 1 Rank 1–10 Specialization at Base Rank 6+ per LAW-05), situational bonuses or penalties (Competence, Environmental, Gear, and Luck / Karma Points on mundane checks per LAW-19), and the use of special Features or Metaphysical abilities (Essence-only with **0 KP Karma** per LAW-20), governed by the single-most-impactful-modifier-per-category stacking law in [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit). The Architect has the final say on applying modifiers and their effects.


