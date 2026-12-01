---
id: "doc-operator-1-07-mechanics-skillchecks"
name: "1.07 Mechanics: Skill Checks"
fileName: "1.07.Mechanics.SkillChecks.md"
relPath: "operator/skills/1.07.Mechanics.SkillChecks.md"
driveDocId: "1dDxJBkVnF9-8xqAb0Vg9I5HHP6DMe80ymbeCqk2xUGs"
isMasterDoc: false
masterDocId: "doc-operator-1-07-skills"
category: "operator_rule"
parent: "doc-operator-1-07-skills"
order: 201
perspective: "operator"
entry_type: "Skill Mechanics"
tl: 3
ml: 0
cost: 0
tags: ["operator","core-rules","modular-rule","skills","1.07.mechanics.skillchecks","mechanics"]
updatedAt: "2026-12-01T21:51:54.411Z"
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

# **1.07.Mechanics.SkillChecks — Skill Checks, Challenge Rating Ladder & Opposed Resolution**

* **Queue ID & Roster Classification:** Q-187 — CORE SKILL MECHANICS MODULE — CLEAN EDITION (Child Skill Module 01 of 20 in [operator/skills/](https://drive.google.com/drive/folders/1oQeSYK39A4p8ZSu-LHbwwk4Mnkcoyzre) — Volume I: The Operator's Manual, Chapter 1.07 SKILLS across the 309 Active Native Google Documents of [TANGENT\_RP\_CONSOLIDATED\_COMPENDIUM](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** TANGENT\_RP\_CONSOLIDATED\_COMPENDIUM/operator/skills/1.07.Mechanics.SkillChecks  
* **Breadcrumb & Canonical Skill Authority (LAW-01 through LAW-45):** Governed by parent chapter hub [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit) (Q-186), pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (Q-001), [1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit) (Q-008), [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) (Q-009), [1.01.Experience](https://docs.google.com/document/d/1PbEsE6e45XxDinb2L7x-W3DK4cD9JBuklv2BM2sg-uU/edit) (Q-010), and [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) (Q-011). Enforces 2d10 bell-curve resolution vs. Challenge Rating (CR), Defender Wins All Opposed Combat Ties & flat \-10 die replacement on Fumbles (LAW-06), universal straight 1 CP \= 1 Skill Rank pricing across Operators and all 83 Species (LAW-05; 1 AP \= 1 CP post-creation per LAW-24), symmetrical 0-CP 60-SP \+ 6 Free Background Traits \+ Dual-Access Recommended Features foundation (LAW-04 & RIP-006), Vocation (Engineer) Rank 6+ Synthetic/Vehicle Structure Point repair against CR \= 15 \+ Area Structure Damage (LAW-12), Active \+1 per 5 over CR 10 Skill Synergy (LAW-16), Single-Attribute Skill Governance & WIS-Based Perception Track with point-for-point INT bonus/penalty on Alertness, Insight, and Tech Perception and pure WIS on Attune (LAW-44), 0 KP Essence-only Metaphysics (LAW-20), CR 15 Knowledge (Medicine) trauma stabilization (LAW-21), strict 27-Vocation vs. 20-Knowledge skill taxonomy (LAW-43), and the 7-action successive skill and combat action line with Athletics-checked intertwined move actions (LAW-45).  
* **Archive Provenance:** Synthesized 100% unabridged from Source A ([1.07.Mechanics.SkillChecks.md](https://drive.google.com/file/d/15lqdVb31GUxsdg9HwHjjWLTxh0YM4uFm/view)) and Source B ([Codex 1.07 SKILLS](https://docs.google.com/document/d/1mjixv5rlRqd68R0LWOG806G_b3kWx-ofhkxDNhk-ZCE/edit) — SKILL CHECKS & ARBITRATION OF REALITY, lines 2452–2526), with resolved Stage-2 discrepancies archived in [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) and indexed in [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Focus Statement:** Complete core resolution rules governing 2d10 bell-curve Skill Checks, adding Skill Ranks and Ability Score modifiers (with single-stat skill governance and the LAW-44 WIS-based Perception Track), situational modifier categories and single-bonus-per-category stacking, the 8-tier Challenge Rating (CR 0 to CR 35+) difficulty ladder, Patience vs. Haste time adjudication (4-step \+2 / \+4 / \+6 / \+8 Meticulous vs. \-2 / \-4 / \-8 Rushed), Non-Combat vs. Combat Opposed Check tie-breaking, Critical Success (Rolled Dice \+ 10\) and Fumble (Flat \-10 replacing rolled dice \= Base Score \- 10\) outcomes on skill checks, and worked examples.

# **Part I — Skill Check Resolution & Challenge Rating Matrix**

## **Section 1\. Canonical 8-Tier Challenge Rating (CR) Ladder**

| Difficulty Tier | Challenge Rating (CR) | Operational Benchmark & Competency Standard |
| :---- | :---- | :---- |
| **Simple** | **CR 0** | Routine everyday actions (walking on level ground, breathing) — automatic success under normal conditions. |
| **Very Easy** | **CR 5** | Minimal chance of failure (climbing a knotted ladder, spotting a conspicuous landmark). |
| **Easy** | **CR 10** | Standard baseline competency (driving in normal traffic, recalling common regional facts, active auxiliary Skill Synergy base target per LAW-16). |
| **Average** | **CR 15** | Professional standard (repairing a common device, bypassing a commercial lock, CR 15 Knowledge \[Medicine\] Mortality stabilization & Long-Term Care per LAW-21, base Vocation \[Engineer\] Rank 6+ Structure repair threshold CR 15 \+ Area SP Damage per LAW-12) — baseline target for **Trained** (Rank 6–10) individuals. |
| **Difficult** | **CR 20** | Expert standard (hacking a secure corporate server, performing complex field trauma surgery on Disabled limbs per LAW-10). |
| **Very Difficult** | **CR 25** | Master standard (tracking a cautious quarry across bare stone, navigating an uncharted hyperspace eddy). |
| **Nearly Impossible** | **CR 30** | Heroic or Grand Master feat (leaping a wide chasm, disarming a quantum-encrypted warhead in seconds). |
| **Miraculous** | **CR 35+** | Legendary or Pinnacle feat defying normal probability (persuading a fanatical zealot to stand down, rewriting sentient AI core logic live). |

## **Section 2\. Skill Check Resolution Modes & 2d10 Extremes Summary (LAW-06 & LAW-44)**

* **Bell-Curve Probability Distribution (2d10):** Rolling two 10-sided dice produces results from 2 to 20 centered around an average of 11 (with 19% of outcomes landing on 10, 11, or 12), rewarding trained competence while preserving dramatic variance at the extremes (1% chance of Natural 20; 1% chance of Natural 2).  
* **Single-Stat Skills & WIS-Based Perception Track (LAW-44):** Every skill uses a single governing Ability Score—**Alertness** (WIS), **Insight** (WIS), **Knowledge (Technology)** (INT on general checks), and **Attune** (WIS). On the [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) Track, all four modes use **WIS \+ Appropriate Skill Rank** as their base: **Perception (Alertness)**, **Social (Insight)**, and **Tech (Knowledge \[Technology\])** gain a point-for-point **INT bonus or penalty** (Active \= 2d10 \+ WIS \+ Skill Rank \+ INT Mod \+ Mods; Passive \= 10 \+ WIS \+ Skill Rank \+ INT Mod), while **Meta (Attune)** uses pure **WIS \+ Attune Rank** (0 INT modifier; applying \-1 per 10 ft distance, \-2 to \-5 in Dim Light, automatic visual failure in Total Darkness without specialized senses, and \-5 while Distracted or in a Focused Task).

| Check Mode | Dice & Target Formula | Tie-Breaking & Canonical Governance (LAW-06, LAW-44) |
| :---- | :---- | :---- |
| **Standard Unopposed Check** | 2d10 \+ Skill Rank \+ Attr Mod \+ Modifiers \>= Fixed CR | Total meeting or exceeding CR succeeds (Equal \= Success). |
| **Active vs. Passive Opposed Check (Non-Combat)** | 2d10 \+ Active Skill \+ Attr Mod \+ Mods \>= 10 \+ Passive Skill \+ Attr Mod \+ Mods | Used against unalerted/routine opposition (for example, Stealth vs. Passive Alertness \[10 \+ WIS \+ Alertness \+ INT Mod\] or Bluff vs. Passive Social Perception \[10 \+ WIS \+ Insight \+ INT Mod\]); meeting or exceeding Passive CR succeeds. |
| **Active vs. Active Skill Contest (Non-Combat)** | 2d10 \+ Actor A Modifiers vs. 2d10 \+ Actor B Modifiers | Higher total wins; non-combat ties resolve in favor of the participant with the higher Skill Rank \+ Governing Attribute total, or maintain the status quo if still tied. |
| **Opposed Combat Roll (LAW-06)** | 2d10 \+ Attack Skill \+ Attr Mod \+ Mods \> Defense Score / Opposed Defense Roll | **Defender Wins All Opposed Combat Ties**: in all combat attack vs. Defense resolutions ([1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit)), the attacker must **strictly exceed** the defender's score. |
| **Critical Skill Check (Natural 20 / Expanded 19, 18\)** | Rolled Dice \+ 10 (20 \-\> 30, 19 \-\> 29, 18 \-\> 28\) \+ Skill Rank \+ Attr Mod \+ Modifiers | Triggered on natural double-10s (\[10,10\]) on the kept 2d10 (or expanded threat 19, 18 via Features), granting \+10 to the rolled dice plus an exceptional narrative or operational breakthrough when plausible. |
| **Fumble Skill Check (Natural 2 / Expanded 3, 4\)** | Flat \-10 (Replaces Rolled Dice) \+ Skill Rank \+ Attr Mod \+ Modifiers (Base Score \- 10\) | Triggered on natural double-1s (\[1,1\]) on the kept 2d10 (or expanded fumble 3, 4); replaces the rolled 2d10 result with a **flat \-10** (LAW-06 — NOT automatic failure if a master's Base Score \- 10 still meets the CR), accompanied by a minor situational complication adjudicated by the Architect. |
| **Successive Skill & Combat Actions (LAW-45)** | 1st (+0), 2nd (-5), 3rd (-10), 4th (-15), 5th (-20), 6th (-25), 7th Max (-30) | 1st (+0) & 2nd (-5) are open to anyone across repeated or unassociated skills (distinct from LAW-16 Skill Synergy); 3rd–7th actions require Effective Rank **10+ / 15+ / 20+ / 25+ / 30** in **ALL skills used** across the coupled sequence (intertwined extra move actions check **Athletics** per [1.01.Movement](https://docs.google.com/document/d/1F4he4gJcp_QWzAaVg-7B-MijuBaOI_T9Awobs56X9xo/edit)). |

# **Part II — Complete Unabridged Skill Check Rules & Adjudication Procedures**

## **Section 1\. Skill Checks Overview**

In Tangent, when a character takes an action that relies on a particular skill, they must make a Skill Check to determine their success. This involves a simple but versatile process that takes into account both the character's competence in the skill and the difficulty of the task at hand (1 Base Skill Rank \= 1 CP universally across Operators and Species per LAW-05, 1 AP \= 1 CP post-creation per LAW-24, built atop the symmetrical 0-CP 60-SP \+ 6 Free Background Traits \+ Dual-Access Recommended Features sociological foundation per LAW-04).

### **Adding Skill Rank**

The character's Skill Rank in the relevant skill (plus up to 1 applicable Rank 1–10 Skill Specialization at Base Skill Rank 6+ per LAW-05 and [1.07.Mechanics.Specialization](https://docs.google.com/document/d/17eBeZumKO-iLADA-ULiT74NWRQMXr96pq2kdTDK1afM/edit)) is added to the 2d10 roll. This represents their level of training, experience, and expertise in that skill. A higher Skill Rank provides a larger bonus, increasing the character's chances of success.

### **Adding Ability Score**

The Ability Score modifier associated with the skill is also added to the total. This reflects the character's natural aptitude and talent in the area covered by the skill. For example, a character with a high Agility (AGI) score has a bonus to their Legerdemain skill checks when picking mechanical locks or performing sleight of hand, as Agility governs fine motor skills and manual precision, whereas bypassing electronic security or diagnosing schematics with **Knowledge (Technology)** adds the character's single governing **Intellect (INT)** modifier (or **WIS \+ Knowledge \[Technology\] Rank \+ INT Mod** when sweeping sensors on the Tech Perception Track per LAW-44 — unless the Architect authorizes an AGI-based Transposed Skill Base for delicate physical micro-manipulation per [1.07.Mechanics.TimeAndFocus](https://docs.google.com/document/d/1roCsGGlpQGo-Czpxv8SzjRZ_WXnmuQdF8Kut58QU3nM/edit)).

### **Adding Other Modifiers**

The Architect may apply additional modifiers to the skill check based on various situational factors (subject to the single-most-impactful-modifier-per-category stacking law in [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)), such as:

* **Environmental Conditions:** Difficult terrain, poor lighting, extreme weather, zero-gravity, or other environmental factors can make a task more challenging, resulting in a penalty to the skill check.

### **Tools and Equipment**

The use of specialized tools or high-grade equipment can sometimes provide a Gear bonus to the skill check. For example, using a crowbar or reinforced pry-bar might grant a bonus to a Strength (Athletics) check for forcing open a jammed door or bulkhead, while a masterwork diagnostic scanner aids Knowledge (Technology) analysis or Vocation (Engineer) repairs (LAW-12).

### **Assistance or Hindrance**

Other characters can help (via Aid Another / Competence bonuses per [1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)) or actively hinder the character attempting the skill check, leading to bonuses or penalties.

### **Skill Synergy (LAW-16)**

Using a different but logically related secondary skill to aid in a primary check ([1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)): either **Passive Synergy** (+2 Competence/Synergy bonus at 5–9 Ranks, or \+4 at 10+ Ranks in a complementary skill) or **Active Skill Synergy** (LAW-16 — rolling a logically connected auxiliary skill against **CR 10**, granting **\+1 per full 5 points scored over CR 10**: 15 \= \+1, 20 \= \+2, 25 \= \+3, 30 \= \+4). *\*(Note: **Skill Synergy** boosts a single primary check using a logically related auxiliary skill, whereas executing a separate secondary or multi-action check during or after an unassociated skill—such as Piloting, Athletics, Combat, Vocation \[Engineer\], or Knowledge \[Navigation\]—uses the **LAW-45 Successive Action Line**: 1st at \+0 and 2nd at \-5 open to anyone, and 3rd–7th at \-10 / \-15 / \-20 / \-25 / \-30 gated by Effective Rank 10+ / 15+ / 20+ / 25+ / 30 across all coupled skills.)\**

### **Special Abilities, Features, Karma (KP) & Essence (LAW-19 & LAW-20)**

Some characters might have special abilities, innate species traits, background traits, cyberware, or purchased Features ([1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit)) that grant them bonuses or impose penalties on specific skill checks. Mundane physical, mental, social, and combat checks may also benefit from **Karma Points (KP)** ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit), such as spending 1 KP on "I Got This" for Advantage before rolling or "Not What I Meant" to reroll a failed non-combat check), whereas **Metaphysics (Attune and Discipline Focus Invocations) may NEVER spend Karma (0 KP)** and instead spend **Essence only** (or 2 direct Health damage per 1 Essence via The Burn at 0 Essence per LAW-20).

### **Rolling 2d10**

The core mechanic of a Skill Check involves rolling two 10-sided dice (2d10). This introduces an element of chance along a natural bell curve centered on 11, reflecting the unpredictability of real-world actions and the possibility of unexpected successes or failures while reliably rewarding trained specialists.

## **Section 2\. Arbitration of Reality (Setting Difficulty)**

*(Cross-Reference: Q-188 — [1.07.Mechanics.SkillUse](https://docs.google.com/document/d/1IUsnz0FDch7CyMX7FeLDUlExPMOkcz-rODp1r0x-NtY/edit))*  
To adjudicate actions consistently across technological and metaphysical eras, the Architect sets a **Challenge Rating (CR)**:

* **Simple (CR 0):** Routine actions (walking, breathing). Automatic Success.  
* **Very Easy (CR 5):** Minimal chance of failure (climbing a ladder).  
* **Easy (CR 10):** Standard competency (driving in traffic; active Skill Synergy base threshold per LAW-16).  
* **Average (CR 15):** Professional standard (repairing a common device; CR 15 Knowledge \[Medicine\] stabilization per LAW-21). The baseline for **Trained** (Rank 6–10) individuals.  
* **Difficult (CR 20):** Expert level (hacking a secure server; complex field trauma surgery on Disabled limbs per LAW-10).  
* **Very Difficult (CR 25):** Master level (tracking across stone).  
* **Nearly Impossible (CR 30):** Heroic feat (leaping a canyon).  
* **Miraculous (CR 35+):** Defying probability (persuading a zealot).

## **Section 3\. The Time Factor (Adjudicating Patience vs. Haste)**

*(Cross-Reference: Q-193 — [1.07.Mechanics.TimeAndFocus](https://docs.google.com/document/d/1roCsGGlpQGo-Czpxv8SzjRZ_WXnmuQdF8Kut58QU3nM/edit))*

* **Meticulous (+Bonus — 4-Step Progression):** Characters who deliberately take extra time gain precision (scaling to \+3 per step at **Expert** Rank 11–15 and x1.5 \= \+3 / \+6 / \+9 / \+12 at **Master** Rank 16–20):  
  * **\+50% Time:** \+2 Bonus.  
  * **\+100% Time:** \+4 Bonus.  
  * **\+150% Time:** \+6 Bonus.  
  * **\+200% Time:** \+8 Bonus *(with \+50% \= \+2, \+100% \= \+4, and \+200% \= \+6 serving as the 3-step quick-play field summary in [Codex 1.07 SKILLS](https://docs.google.com/document/d/1mjixv5rlRqd68R0LWOG806G_b3kWx-ofhkxDNhk-ZCE/edit))*.  
* **Rushed (-Penalty):** Characters forcing a result in less time suffer accuracy penalties (reduced by \-3 at **Expert**, \-4 at **Master**, and halved to \-1 / \-2 / \-4 at **Grand Master** Rank 21–25):  
  * **\-25% Time (3/4 Time):** \-2 Penalty.  
  * **\-50% Time (1/2 Time):** \-4 Penalty.  
  * **\-75% Time (1/4 Time):** \-8 Penalty.

## **Section 4\. Comparing to the Target Number & Worked Resolution Examples**

The final sum of the 2d10 roll, Skill Rank, Ability Score modifier, and any other applicable situational modifiers is then compared to the target number set by the Architect. This target number, referred to canonically as the **Challenge Rating (CR)**, represents the difficulty of the task being attempted. If the character's total equals or exceeds the target number, they succeed in the action. If their total falls below the target number, they fail (except in **Opposed Combat Rolls**, where the **Defender Wins All Ties** and the attacker must strictly exceed the defender's score per LAW-06).

* **Worked Example (Unopposed / Passive Stealth vs. Guard Patrol):** A character with a Stealth skill of 12 and an Agility (AGI) modifier of \+3 attempts to sneak past a group of guards. The Architect sets the CR for this Stealth check at CR 15, considering the passive Alertness (10 \+ WIS \+ Alertness \+ INT Mod per LAW-44) of the guards and the ambient environmental conditions. The character rolls a 10 on their 2d10, adds their Stealth rank (+12) and their Agility modifier (+3), resulting in a total of 25\. Since 25 exceeds the CR of 15, the character successfully sneaks past the guards undetected.  
* **Worked Example (Opposed Social Contest — Bluff vs. LAW-44 Social Perception \[Insight\]):** An undercover [1.06.Agent](https://docs.google.com/document/d/1532u6XlW2cQF5h_abQM0N3PppHxp1Ow8DaH3y2w24-k/edit) with Bluff Rank 8 and Charisma \+3 (+11 total) presents forged docking credentials to a customs officer with Insight Rank 6, Wisdom \+2 (Perception Base), and Intellect \+1 (point-for-point INT bonus per LAW-44, yielding \+2 \+ 6 \+ 1 \= \+9 total Social Perception and Passive Insight CR 19). Against routine inspection, the Agent rolls 2d10 (11) \+ 11 \= 22 against Passive Insight 19 and succeeds. Under heightened alert where the officer actively interrogates the Agent, both roll 2d10: the Agent rolls 9 \+ 11 \= 20, while the officer rolls 13 \+ 9 \= 22, spotting a subtle discrepancy in the transit seal.

Skill Checks are a fundamental mechanic in Tangent, used to resolve a wide range of actions and challenges throughout the game. They provide a structured and transparent way to determine success or failure, while also allowing for flexibility and customization based on the character's abilities, the difficulty of the task, and the Architect's discretion. This system ensures that skill checks are both engaging and fair, reflecting the character's capabilities and the inherent risks and rewards of their actions.  

