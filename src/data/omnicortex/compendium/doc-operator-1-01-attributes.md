---
id: "doc-operator-1-01-attributes"
name: "1.01 Attributes"
fileName: "1.01.Attributes.md"
relPath: "operator/character_creation/1.01.Attributes.md"
driveDocId: "1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc"
isMasterDoc: false
masterDocId: "doc-operator-1-01-character-creation"
category: "operator_rule"
parent: "doc-operator-1-01-character-creation"
order: 8
perspective: "operator"
entry_type: "Character Creation Rule"
tl: 3
ml: 0
cost: 0
tags: ["operator","core-rules","modular-rule","character_creation","1.01.attributes","mechanics"]
updatedAt: "2026-12-20T07:56:34.513Z"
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



# ***1.01.04 ATTRIBUTES & SAVING THROWS (1.01.ATTRIBUTES)***

* **Queue ID & Roster Tag:** Q-008 \| \[CORE MODULE — CLEAN EDITION\]  
* **Compendium Location:** [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3) / [operator/](https://drive.google.com/drive/folders/109K_I7o5DR2hs828GwaiDMdxCcEPpr0m) / [character\_creation/](https://drive.google.com/drive/folders/1BHoc07oUDNnTeNg_Ij-y2Mu9cPZahDia) (309 Active Compendium Modules \| 83 Playable Species \+ 12 Lineage Hubs \| 100 Optional 80-CP Suggested Archetypes)  
* **Parent Chapter Hub & Baseline Authority:** [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (Q-004) \| [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (Q-001) \| [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit)  
* **Focus Statement:** Complete mechanical and narrative reference for the six Primary Attributes (**Strength**, **Agility**, **Stamina**, **Intellect**, **Wisdom**, **Charisma**), straight \+5 CP / \-5 CP pricing, Non-Attribute (-25 CP) Construct/Entity flaws, General Attribute Checks, Active and Passive Saving Throws (2d10 \+ 2 \+ (2 \* Attr) / CR 12 \+ (2 \* Attr)), and the \+1 per 5 over CR 10 Skill Synergy protocol.

# ***OVERVIEW & MECHANICAL AUTHORITY BLOCK***

Every rule, formula, and character creation procedure in **Volume I: The Operator's Manual** ([operator/](https://drive.google.com/drive/folders/109K_I7o5DR2hs828GwaiDMdxCcEPpr0m)) is governed by these canonical mechanical invariants:

* **Core Resolution Roll & Combat Ties:** 2d10 \+ Skill Rank \+ Attribute Modifier \+ Situational Modifiers vs. Challenge Rating (CR). Unopposed checks meet-or-beat static CR; in opposed combat rolls, **Defender Wins All Ties** (attacker must strictly exceed Defense).  
* **Advantage & Disadvantage:** Roll \+1d10 per stack of Advantage (keep the highest 2 dice) or Disadvantage (keep the lowest 2 dice). Opposing stacks cancel 1-for-1.  
* **Critical Hit Resolution (Natural 20 or expanded threat range 19, 18 on 2d10):** Rolled Dice \+ 10 (20 becomes 30, 19 becomes 29, 18 becomes 28\) \+ 2x Base Weapon Damage Dice \+ Static Modifiers \+ Weapon/Elemental Critical Effect & Hit Location Impediment (there is **NO Vitality-to-Health bypass**: lethal weapon attacks already strike Health directly, whereas non-lethal stun/subdual crits strike Vitality).  
* **Fumble Resolution (Natural 2 or expanded fumble range 3, 4 on 2d10):** Replaces rolled dice with a flat \-10 (Base Score \- 10\) \+ Situational Complication.  
* **Character Point (CP) Economy (150 CP Starting Budget):** Starting Operators receive **150 Character Points (CP)**, allocated either via 150-CP Concept-Driven Free-Build or optionally guided by an 80-CP Suggested Archetype Guidance Package ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit): Primary Attribute at \+3 \= 15 CP; Secondary Attribute at \+2 \= 10 CP; 4 Essential Skills at Rank 6 \= 24 CP; 6 Supporting Skills at Rank 3 \= 18 CP; 2 Signature Traits at 1 CP each \+ 3 Recommended Core Features at 9 CP, or 6 CP discounted with 3 CP flex \= 13 CP) plus 70-CP Customization (LAW-58).  
* **Symmetrical 3-Pillar Sociological Background Allocations (0 CP Baseline):** [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit), [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit), and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) each grant **20 Skill Ranks (20 SR) \+ 2 Free Traits \+ Recommended Features discount eligibility** (-1 CP discount: 2 CP instead of 3 CP Standard, minimum 1 CP, covering several curated features or a feature group), totaling **60 Background Skill Ranks \+ 6 Free Background Traits** at 0 CP (Extra Traits \= 1 CP each).  
* **Universal 1-for-1 CP Pricing, Advancement (AP) & Personal TL / ML Cap:** \+5 CP per \+1 Attribute, \-5 CP refund per \-1 Attribute penalty, 1 CP per 1 Base Skill Rank (Ranks 0–20, Creation Cap Rank 11), 1 CP per 1 Specialization Rank (Ranks 1–10 at Base 6+, unlocking Ranks 21–30), and **\+1 Skill Check or Specific Save Modifier \= 1 CP** across Operators, all 83 Species, Companions, Bestiary, and Cosmic Entities. Post-creation advancement uses **Award Points (AP)** exclusively (1 AP \= 1 CP; Force Field shields use **Matrix Points (MP)**, and weapon armor-piercing uses **Weapon Penetration**). Personal Tech and Metafocus Levels default to **Baseline TL 3 & Baseline ML 3** (+10 CP per \+1 up to **Maximum Playable Operator TL 5 & ML 5 at \+20 CP**; Non-Player TL 6 Progenitor / ML 6 Cosmic plot-device/artifact tiers; \+10 CP downgrade refund per \-1 step below 3, 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34).  
* **Dual-Track Vitality vs. Health, Synthetic Structure (SP) Repair, Force Field MP & Cross-Domain Armor Stacking:** Biological characters start with **Base 30 Vitality** (non-lethal endurance and buildup, overflowing to Health **only at 0 Vitality**; **Rapid Recovery:** 10 \+ STA \[min 5\] Light Rest or 100% Full Rest) and **Base 30 Health** (direct lethal weapon and high-trauma tolerance; **Slow Recovery:** 0 Light Rest or 5 \+ STA \[min 1\] Full Rest, doubled 2x under CR 15 Medicine Long-Term Care). Synthetics ([1.03.Synthetics](https://docs.google.com/document/d/16gwxtuBDsZEc0shPDl3mYRCxnyCvQMNxTxgly2alNQo/edit)) and Constructs combine both into **Base 60 Structure Points (SP)** (restoring SP requires **Structure Repair** via [1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit) at **Vocation (Engineer) Rank 6+** and comparable TL and ML equipment against **Base CR \= 15 \+ Structure Damage Taken to Target Area**). All pools scale strictly at **\+5 points per 1 CP** spent (Suggested Max: 60 each or 120 SP; **NEVER scaled by Stamina**). Incoming damage resolves across (1) Outer Force Field (Field DR into **Matrix Points (MP)**), (2) **Cross-Domain Diminishing Returns Armor Stacking** (Effective Stacked DR \= Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5))) minus **Weapon Penetration**, and (3) **Stamina (STA) Base Toughness** down to a 0 damage floor.  
* **Personal Hindrance Cap (+10 CP Maximum) & Mandatory Augmentation Credit Cost (LAW-13):** Personal character Hindrances ([1.09 HINDRANCES](https://docs.google.com/document/d/1jK0tndd2EEV4XZRosTg6Ke2QPzlkhvxUHAuz2rxrVU8/edit)) grant at most **\+10 CP** during creation (**innate Species disadvantages, Non-Attribute \= \-25 CP, Stigmas, and voluntary personal TL/ML downgrade refunds per LAW-34 are 100% exempt**). Per **LAW-13**, all augmentations ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) carry straight CP costs (0 CP civilian; 2 CP standard, 1 CP sub-option/TL 5, 10 CP FBC or 5 CP TL 5\) **and a mandatory EUFT Credit (Ꞓ) / Wealth Score (WS) hardware cost** whether paid or indebted.

# ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE***

| *Attribute* | *Associated Check / Save* | *Active Save Formula* | *Passive Save CR* | *Core Mechanical Governance* |
| :---- | :---- | :---- | :---- | :---- |
| ***Strength (STR)*** | ***Might Check / Save*** | ***2d10 \+ 2 \+ (2 \* STR) \+ Bonus*** | ***12 \+ (2 \* STR) \+ Bonus*** | ***Lifting and carrying capacity, breaking objects, melee and unarmed damage, grappling, physical stability.*** |
| ***Agility (AGI)*** | ***Reflex Save*** | ***2d10 \+ 2 \+ (2 \* AGI) \+ Bonus*** | ***12 \+ (2 \* AGI) \+ Bonus*** | ***Ranged accuracy, Static Defense (10 \+ AGI \+ Defense \+ Mods), Initiative, balance, dodging AoEs.*** |
| ***Stamina (STA)*** | ***Fortitude Save*** | ***2d10 \+ 2 \+ (2 \* STA) \+ Bonus*** | ***12 \+ (2 \* STA) \+ Bonus*** | ***Base Toughness (point-for-point damage reduction after Force Field MP and Cross-Domain Diminishing Returns Armor DR), toxin/disease/radiation resistance, Rest Recovery bonus (10 \+ STA Light Rest Vit; 5 \+ STA Full Rest Health), Mortality threshold (Stability \= STA \+ 5; instant death on single hit \>= STA at 0 Health). Never scales Vitality, Health, or SP pools.*** |
| ***Intellect (INT)*** | ***Reason Check / Save*** | ***2d10 \+ 2 \+ (2 \* INT) \+ Bonus*** | ***12 \+ (2 \* INT) \+ Bonus*** | ***Problem-solving, deduction, codebreaking, science and tech, Arcane and Psychic Metafocus, INT bonus/penalty on Perception Track (Alertness, Insight, Technology; 0 INT mod on Meta/Attune per LAW-44).*** |
| ***Wisdom (WIS)*** | ***Willpower Save*** | ***2d10 \+ 2 \+ (2 \* WIS) \+ Bonus*** | ***12 \+ (2 \* WIS) \+ Bonus*** | ***Sensing deception (Insight), resisting fear and mental control, Divine and Primal Metafocus, WIS Perception Track base (WIS \+ Skill Rank across Alertness, Insight, Technology, and pure WIS \+ Attune on Meta Perception per LAW-44).*** |
| ***Charisma (CHA)*** | ***Etiquette Check / Save*** | ***2d10 \+ 2 \+ (2 \* CHA) \+ Bonus*** | ***12 \+ (2 \* CHA) \+ Bonus*** | ***Persuasion, leadership, social navigation, Karmic Debt Limit (CHA \+ 1), Hereditary and Bardic Metafocus.*** |

# ***PART II — COMPLETE UNABRIDGED PROFILES & RULES ENTRIES***

## ***1\. COST, STARTING MAXIMUM & TIER BENCHMARKS***

Attributes are a crucial aspect of character creation and gameplay. They represent a character's natural aptitudes and talents, influencing their success in various tasks and challenges. The six core attributes are Strength (STR), Agility (AGI), Stamina (STA), Intellect (INT), Wisdom (WIS), and Charisma (CHA). Each score modifies skill checks that use the associated attribute, providing bonuses or penalties based on the character's strengths or weaknesses. Additionally, attribute checks are used as a fallback for actions not covered by specific skills and as saving throws against harmful effects.

* **Cost and Starting Maximum (+5 CP per \+1 / \-5 CP per \-1):** Both inside a **Species Package** ([1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit)) and during post-species customization, for every \+1 point increase in an attribute, the cost is a straight **5 Character Points (CP)** (and every \-1 penalty refunds **\-5 CP**, with zero package discount). This cost reflects the significant impact that even a small improvement in an attribute has on a character's capabilities. For example, a character with a Strength of \+2 carries more weight and deals more damage in melee combat than a character with a Strength of \+1, and a character with a Charisma of \+3 is more likely to persuade others and negotiate favorable outcomes than a character with a Charisma of \+2.  
* **Balanced Starting Ceiling (+4 Raw):** The maximum raw starting attribute score of **\+4** prior to Species modifiers ensures characters are balanced at the start of play while allowing distinct strengths, weaknesses, and long-term campaign growth.  
* **Paragon Ceiling (5 \+ Species Modifier):** During Character Creation, no raw Attribute may start higher than **\+4** before Species modifiers or purchased Augmentations ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)). The natural biological upper tier of any Attribute is **5 plus the Species modifier**, indicating a biological paragon of their people.  
* **Attributes Modify Skill Checks:** Each point in a character's attributes provides a matching bonus (or penalty) to Skill Checks governed by that attribute (for example, Agility \+2 adds \+2 to ranged weapon Attack rolls).

### ***A. AVERAGE SCORE (+0)***

The average score for each attribute is **zero (`+0`)**, representing an average human with no particular strengths or weaknesses. This means that the individual possesses a balanced set of skills and abilities, without any significant advantages or disadvantages in any specific area. They are neither exceptionally gifted nor noticeably lacking in any particular domain.

This average human has a moderate level of physical strength, agility, and endurance, allowing them to perform everyday tasks and activities without difficulty. However, they may not excel in physically demanding or athletic endeavors compared to individuals with higher scores in these Abilities.

Regarding mental capabilities, the average human has a reasonable level of intelligence, memory, and problem-solving skills. They can effectively learn new information, analyze situations, and make informed decisions. Yet, they might not possess the exceptional intellectual brilliance or creative genius of individuals with higher scores in these Abilities.

In terms of social skills, the average human has a decent level of empathy, communication, and interpersonal relationships. They can interact with others effectively, build relationships, and work collaboratively. However, they may not be as charismatic or influential as individuals with higher scores in these Abilities.

It is important to note that being average does not imply mediocrity or lack of potential. The average human is capable of achieving great things through hard work, dedication, and continuous self-improvement. They can develop their skills and abilities over time, potentially surpassing those with initially higher scores through consistent effort and practice.

### ***B. EXCEPTIONAL SCORE (+5 AND ABOVE)***

An exceptional attribute grants significant bonuses to related skills and checks, empowering the individual to excel in their chosen endeavors.

With a score of **\+5** (or `5 + Species Modifier`), an individual gains a profound understanding and mastery of their attribute. They can effortlessly perform complex tasks and overcome challenging obstacles that would prove daunting to others. Their enhanced perception and coordination allow them to make split-second decisions and execute intricate maneuvers with precision and grace.

Furthermore, individuals with an exceptional attribute often inspire awe and admiration in others. Their prowess and skill captivate onlookers, leaving them in awe of the seemingly impossible feats they can accomplish. This recognition can open doors to opportunities and collaborations, enabling the individual to make a lasting impact on the galaxy at large.

### ***C. NON-ATTRIBUTE (-25 CP STRUCTURAL FLAW)***

A construct, automata core, or cosmic entity with a **Non-Attribute (—)** score in a particular attribute is fundamentally devoid of that capability. It cannot perform actions that rely on that attribute and automatically fails all unassisted checks associated with it. This is priced as a **\-25 CP structural flaw per missing attribute** in species, construct, or entity chassis design ([99.Species.TraitsAndDisadvantages](https://docs.google.com/document/d/1AVTMtjC0Rp2-nZ-6rhmFbQYHngS1D6e_0y_V_twBA60/edit), [99.Tech.Mecha.AutomataAndGear](https://docs.google.com/document/d/1sZdJYmbnbmg839308LTbrMdUV1BI6iPPfEOv_HvxzgU/edit)) and, as an innate chassis or species-level disadvantage, **is exempt from the \+10 CP personal Operator Hindrance cap**.

* **Examples:** Examples of Non-Attribute entities include a stationary Intellect Construct core lacking both **Strength (—)** and **Agility (—)**, or a Simple Automata frame running deterministic programming while lacking **Intellect (—)**, **Wisdom (—)**, and **Charisma (—)** (architectural and construct chassis examples rather than standard biological Operators).

## ***2\. ATTRIBUTE CHECKS & SAVING THROWS***

Attribute checks are a fallback for actions not covered by specific skills. They measure a character's raw capabilities and are used in general checks and saving throws, categorized into **General Checks** and **Saving Throws**.

* **Critical Adjudication Rule (Skills vs. Attribute Saves):** Attribute Checks and their **2 \+ (2 \* Attribute)** Save bonuses are **NEVER** used to replace actual Skill Checks or act as a workaround for lacking a skill ([1.07.Mechanics.SkillChecks](https://docs.google.com/document/d/1dDxJBkVnF9-8xqAb0Vg9I5HHP6DMe80ymbeCqk2xUGs/edit)). Whenever an action falls under a canonical Skill that the character lacks, the default untrained roll is simply **2d10 \+ Raw Attribute Score \+ Modifiers** (with any applicable untrained restriction or penalty)—never an Attribute Save Check.

### ***A. GENERAL CHECKS VS. SAVING THROWS***

* **General Checks:** Employed when a character attempts a raw test of innate capability not directly governed by a specific skill—for instance, making a **Strength (Might)** attribute check to break down a jammed bulkhead door or an **Agility (Reflex)** attribute check to catch a falling object.  
* **Saving Throws:** Represent a character's ability to resist harmful effects, such as invocations, toxins, traps, or environmental hazards. Each saving throw corresponds to a specific attribute score—for example, rolling a **Stamina (Fortitude)** saving throw to resist poison or a **Wisdom (Willpower)** saving throw to resist mental charm.  
* **Difficulty & Versatility:** The Challenge Rating (CR) of the check is set by the Architect based on task complexity and hazard tier. The roll determines whether the character succeeds, fails, critically succeeds (Natural 20: Rolled Dice \+ 10), or fumbles (Natural 2: replaces rolled dice with a flat \-10). Attribute checks add versatility to gameplay, encouraging players to leverage their characters' innate strengths while respecting their limitations.

### ***B. HOW ATTRIBUTE CHECKS & SAVING THROWS ARE MADE***

1. **Determine the Relevant Attribute:** Identify which Attribute Score corresponds to the raw test or resistance roll being attempted.  
2. **Calculate the Base Score:** The base score for an Attribute Check / Active Saving Throw is **2 \+ (2 \* Attribute Score)** (**Active Save Roll \= 2d10 \+ 2 \+ (2 \* Attribute Score) \+ Feature Bonus \+ Situational Modifiers vs. CR**; **Passive Save CR \= 12 \+ (2 \* Attribute Score) \+ Feature Bonus**).  
3. **Apply Modifiers:** Apply situational modifiers from task conditions, environmental factors, gear, or features.  
4. **Roll the Dice:** Roll **2d10** and add the result to the modified base score.  
5. **Compare to the Challenge Rating (CR):** If the total meets or exceeds the static **Challenge Rating (CR)** set by the Architect, the check succeeds.  
* **Attribute Score Improvements:** Whenever a character's permanent Attribute Score increases by \+1, its associated Attribute Check / Save automatically increases by **\+2** via recalculation of 2 \+ (2 \* Attribute).  
* **Independent Save Cost (1 CP per \+1):** Increasing the score of a specific Attribute Check / Save independently costs **1 Character Point (CP) per \+1 point**, without needing to raise the underlying Attribute Score.

### ***C. TYPES OF CHALLENGES***

6. **Targeted Challenge (vs. Static CR):** Success or failure is determined by comparing the character's 2d10 roll to a static target **Challenge Rating (CR)** representing the task's difficulty or the harmful effect's intensity. Meeting or exceeding the CR resists or overcomes the effect; falling below the CR incurs its consequences.  
7. **Example — Poison Gas (Targeted Challenge):** A character exposed to poisonous gas rolls a **Fortitude** saving throw against **CR 15**, rolling **2d10 \+ 2 \+ (2 \* Stamina) \+ applicable bonuses**. A total of 15 or higher resists the toxin; a total below 15 incurs poison damage or the *Poisoned* condition.  
8. **Opposed Challenge (Direct Contest):** Two characters roll competing 2d10 checks directly against one another rather than a static target number (such as arm wrestling, raw physical contests, or battles of will). The higher total wins, and **the defender wins ties**.  
9. **Example — Heated Debate (Opposed Challenge):** Two speakers engage in a public contest of social poise using Charisma-based **Etiquette** checks. Both roll **2d10 \+ Etiquette Save Score**, and the higher total sways the audience (with ties favoring the defending stance).

## ***3\. SKILL SYNERGY ON ATTRIBUTE CHECKS & SAVES (+1 PER 5 OVER CR 10\)***

**Skill Synergy** allows characters to apply formal skill training to bolster innate capability during saving throws and complex raw attribute challenges.  
When a character is subjected to a harmful effect requiring a saving throw (or attempts a complex raw attribute challenge), they may roll a logically relevant skill against **CR 10** prior to resolving the Attribute Check or Save. For every **5 full points** scored over CR 10 on that auxiliary skill check (15 \= \+1, 20 \= \+2, 25 \= \+3, 30 \= \+4), a **\+1 synergy bonus** is added to the Attribute Check or Save, whose final total is then compared against the Architect's target CR.  
The Architect adjudicates which skills have a clear, logical, and justifiable connection to the saving throw or attribute check being attempted:

10. **Knowledge (Language) and Reason (Intellect):** Roll **Knowledge (Language)** vs. CR 10 first; every 5 full points over CR 10 grants a **\+1** synergy bonus to the **Reason Check** when deciphering ancient inscriptions or alien syntax.  
11. **Alertness (Perception) and Willpower (Wisdom):** Keen **Alertness** helps pierce sensory trickery, granting **\+1 per 5 full points over CR 10** to a **Willpower Save** against illusions or mind-bending deceptions.  
12. **Technology and Fortitude (Stamina):** Understanding reactor physics or malfunctioning machinery via **Technology** grants **\+1 per 5 full points over CR 10** to a **Fortitude Save** against radiation leaks or technological hazards.  
13. **Medicine and Fortitude (Stamina):** Understanding pathology via **Medicine** grants **\+1 per 5 full points over CR 10** to a **Fortitude Save** against diseases or toxins.  
14. **Athletics and Reflex (Agility):** Physical conditioning via **Athletics** sharpens sudden evasive reactions, granting **\+1 per 5 full points over CR 10** to a **Reflex Save** against collapsing hazards or sudden physical danger.  
* **Relevant Skills Rule:** Any auxiliary skill used for Synergy must be logically connected to the saving throw or attribute check as approved by the Architect (for example, **Alertness** aiding a **Willpower** Save against an illusion, or **Technology** aiding a **Fortitude** Save against a technological hazard).

## ***4\. DETAILED PROFILES OF THE SIX PRIMARY ATTRIBUTES***

### ***I. STRENGTH (STR) — MIGHT***

**Strength** measures a character's physical power, force, and stability. It is a crucial ability for tasks that involve lifting heavy objects, breaking things, and engaging in melee combat ([3.00 COMBAT](https://docs.google.com/document/d/1AAzeqnC2sjISentMrVmij0L4fpakQVwJ5LrCLrkWV14/edit)). A character with high Strength can wield heavier weapons, grapple with opponents, and resist attempts to push or knock them down.

* **Lifting and Carrying:** Strength determines how much weight a character can lift, carry, and manipulate when moving obstacles, hauling heavy equipment, or grappling opponents.  
* **Breaking Objects:** Strength is used to force doors, snap restraints, or sunder barriers when opening passages or overcoming physical obstacles.  
* **Melee Combat:** Strength adds directly to melee and unarmed weapon damage and governs close-quarters grappling, shoving, and overpowering foes.

#### ***MIGHT (STRENGTH) CHECK / SAVE (2D10 \+ 2 \+ \[2 \* STR\])***

This check is used to resolve actions that involve tests of raw physical power:

* **Lifting Heavy Objects:** Lifting blast gates, shifting boulders, or carrying incapacitated allies (heavier loads increase the Might CR).  
* **Bending Bars:** Bending prison bars, prying open unpowered bulkhead doors, or deforming structural metal.  
* **Breaking Things:** Snapping chains, breaching walls, or smashing durable barriers.  
* **Task Difficulty & Modifiers:** The Architect sets the CR based on weight, material strength, and environment; modifiers from exo-frames, leverage tools, equipment, or features apply.  
* **Example:** A character with **Strength \+3** attempts to bend a reinforced metal bar (**CR 15**). Their Might base score is **\+8** (2 \+ (2 \* 3)). With no other modifiers, they need to roll **7 or higher on 2d10** to succeed.

### ***II. AGILITY (AGI) — REFLEX***

**Agility** measures a character's balance, coordination, and nimbleness. It is a crucial attribute for tasks that involve dodging attacks, performing acrobatic feats, and engaging in ranged combat. A character with high Agility can move swiftly, react quickly to danger, and accurately target opponents with ranged weapons.

* **Dodging:** Agility anchors **Static Defense (10 \+ AGI \+ Defense Skill \+ Armor/Size Modifiers)** against melee and ranged attacks.  
* **Acrobatics:** Governs jumping, balancing, tumbling, navigating treacherous terrain, and escaping grapples ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)).  
* **Ranged Combat & Initiative:** Governs ranged weapon accuracy, combat **Initiative**, rapid weapon readying/reloading, and firing stability.

#### ***REFLEX (AGILITY) CHECK / SAVE (2D10 \+ 2 \+ \[2 \* AGI\])***

This check measures a character's ability to react swiftly and precisely to unexpected events or sudden changes in their environment:

* **Avoiding Attacks:** Diving clear of area-of-effect blasts such as grenades, plasma vents, or dragon breath (halving damage on a successful Reflex save, or negating it entirely with *Evasiveness*).  
* **Catching Objects:** Catching thrown items, grabbing a ledge mid-fall, or intercepting fast-moving objects.  
* **Performing Agility Feats:** Sudden reactive maneuvers such as leaping collapsing chasms or retaining footing during deck tremors.  
* **Task Difficulty & Modifiers:** The Architect sets the CR based on blast speed, target size, and terrain complexity; modifiers from cover, features, skills, or environment apply.  
* **Example:** A character with **Agility \+3** attempts to dive clear of a fiery explosion (**CR 15**). Their Reflex base score is **\+8** (2 \+ (2 \* 3)). With no other modifiers, they need to roll **7 or higher on 2d10** to evade the blast.

### ***III. STAMINA (STA) — FORTITUDE***

**Stamina** measures a character's endurance, systemic resistance, and physical toughness. A character with high Stamina can endure prolonged exertion, tolerate more damaging injuries, and resist the effects of fatigue, poison, radiation, and other debilitating conditions.

* **Enduring Physical Hardship:** Governs sustained running, swimming, climbing, forced marches, and resistance to extreme temperatures, hunger, thirst, and sleep deprivation.  
* **Resistances:** Anchors resistance against diseases, infections, radiation, and biological hazards across harsh frontier worlds.  
* **Base Toughness, Rest Recovery & Mortality Threshold (Zero Stamina Pool Scaling):** A character's Stamina score serves as their **Base Toughness**, reducing incoming damage point-for-point down to a 0 floor after Outer Force Field **Matrix Points (MP)** and **Cross-Domain Diminishing Returns Armor DR** (minus **Weapon Penetration**). **Stamina NEVER increases Vitality, Health, or Structure pools** ([1.01.VitalityHealthStructure](https://docs.google.com/document/d/1Lc0Ss-SZLnwu29d23cx89NXtzux5YLjzxdU0ONnRS5Q/edit): biological Base 30 Vitality and Base 30 Health, or Synthetic Base 60 SP, scaling strictly at \+5 points per 1 CP). Stamina also adds directly to **Rest Recovery** (10 \+ STA \[min 5\] Light Rest Vitality; 5 \+ STA \[min 1\] Full Rest Health) and governs the **Mortality State** ([1.01.RestAndDying](https://docs.google.com/document/d/1LJBq1SH3t6UBCiYZ9r_GcCZN1oq9KXhQk885HOpuZbA/edit): **Stability Points \= STA \+ 5**, with instant death occurring at 0 Stability or upon taking a **single hit dealing damage \>= Stamina Score while at 0 Health**).

#### ***FORTITUDE (STAMINA) CHECK / SAVE (2D10 \+ 2 \+ \[2 \* STA\])***

This check measures a character's ability to endure and resist physical hardships, toxins, and other debilitating effects:

* **Resisting Poison and Disease:** Withstanding neurotoxins, venoms, pathogens, radiation, and bio-hazards.  
* **Enduring Extreme Environments:** Coping with extreme heat or cold, corrosive atmospheres, high gravity, and vacuum exposure.  
* **Pushing Through Exhaustion and Fatigue:** Sustaining extended physical or operational exertion and resisting pain, interrogation, and mortal shock (including the escalating CR 10 \+ 1/round Dying Fortitude Save).  
* **Challenge Difficulty & Modifiers:** The Architect sets the CR based on toxin potency, environmental severity, or exertion duration; modifiers from sealed hard-suits, med-stims, and features apply.  
* **Example:** A character with **Stamina \+4** is exposed to a potent neurotoxin (**CR 18**). Their Fortitude base score is **\+10** (2 \+ (2 \* 4)). With no other modifiers, they need to roll **8 or higher on 2d10** to resist the toxin.

### ***IV. INTELLECT (INT) — REASON***

**Intellect** measures a character's reason, logic, and analytical wits. A character with high Intellect analyzes situations rapidly, devises inventive solutions, and excels in technical engineering, scientific research, and Arcane or Psychic metaphysics ([4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit)).

* **Problem-Solving:** Analyzing tactical or engineering problems, recognizing patterns, and formulating effective strategies.  
* **Deduction:** Drawing logical conclusions from forensic evidence, sensor logs, and behavioral clues.  
* **Understanding Complex Information:** Comprehending technical schematics, scientific theories, computer code, and precursor texts, while contributing a point-for-point INT bonus/penalty on the WIS Perception Track (Alertness, Insight, Technology; 0 INT mod on Meta/Attune per LAW-44) ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)).

#### ***REASON (INTELLECT) CHECK / SAVE (2D10 \+ 2 \+ \[2 \* INT\])***

This check assesses a character's capacity for logical thinking, problem-solving, and comprehension of complex information. Reason checks are called for in situations where a character must analyze a problem, identify patterns, deduce solutions, or understand intricate concepts. High Intellect scores significantly enhance a character's performance in these checks:

* **Puzzles and Riddles:** Solving algorithmic locks, spatial puzzles, or logic gates under time pressure.  
* **Deciphering Codes and Linguistic Structures:** Cracking encrypted transmissions, decoding cryptic ciphers, and analyzing unfamiliar linguistic structures.  
* **Understanding Complex Information:** Assimilating dense precursor blueprints, theoretical physics data, or arcane treatises.  
* **Task Difficulty & Modifiers:** The Architect sets the CR based on cipher intricacy, information density, and available clues; modifiers from skills, processor cores, databases, and features apply.  
* **Example:** A character with **Intellect \+4** attempts to solve a logic riddle guarding a hidden precursor vault (**CR 20**). Their Reason base score is **\+10** (2 \+ (2 \* 4)). With no other modifiers, they need to roll **10 or higher on 2d10** to solve the riddle.

### ***V. WISDOM (WIS) — WILLPOWER***

**Wisdom** measures a character's insight, intuition, and inner determination. A character with high Wisdom perceives hidden motives, remains composed under fire, and anchors Divine and Primal metaphysical traditions ([4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit)).

* **Sensing Deception:** Detecting lies, behavioral inconsistencies, and hidden agendas ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)).  
* **Resisting Fear:** Resisting panic, intimidation, and emotional manipulation in harrowing encounters.  
* **Understanding Motivations:** Reading underlying desires and group dynamics while anchoring the WIS Perception Track base (WIS \+ Skill Rank across Alertness, Insight, Technology, and pure WIS \+ Attune on Meta Perception per LAW-44) ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)) (and setting **WIS \+ 5** Mortality Stability for non-corporeal entities).

#### ***WILLPOWER (WISDOM) CHECK / SAVE (2D10 \+ 2 \+ \[2 \* WIS\])***

This check represents a character's mental fortitude, resilience, and strength of mind. Willpower saves are called upon when a character faces situations that test their determination, resolve, and ability to resist internal or external pressures. A high Wisdom score significantly enhances a character's performance in these checks:

* **Resisting Fear:** Maintaining composure and rational action against terrifying xenofauna, cosmic anomalies, or overwhelming odds.  
* **Overcoming Mental Manipulation:** Resisting psionic domination, arcane compulsions, illusions, and emotional hijacking.  
* **Maintaining Focus Under Pressure:** Sustaining concentration during high-stakes negotiations, time-critical repairs, or channeling invocations under fire.  
* **Challenge Difficulty & Modifiers:** The Architect sets the CR based on terror intensity, psionic potency, or operational stress; modifiers from psychic shielding, features, and training apply.  
* **Example:** A character with **Wisdom \+5** is targeted by a psychic suggestion (**CR 15**). Their Willpower base score is **\+12** (2 \+ (2 \* 5)). With no other modifiers, they need only roll **3 or higher on 2d10** (avoiding a Natural 2 fumble) to shake off the mental intrusion.

### ***VI. CHARISMA (CHA) — ETIQUETTE***

**Charisma** measures a character's confidence, assertiveness, and personal magnetism. A character with high Charisma influences and inspires others, negotiates effectively, sets their **Karmic Debt Limit (CHA \+ 1\)** ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit)), and governs Hereditary and Bardic metaphysical traditions ([4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit)).

* **Persuasion:** Convincing, negotiating, and influencing others through Diplomacy, Bluff, and Barter.  
* **Leadership:** Rallying allies, bolstering squad morale, and commanding respect under pressure.  
* **Social Interaction:** Building rapport, gathering intelligence, and navigating unfamiliar cultural protocols smoothly.

#### ***ETIQUETTE (CHARISMA) CHECK / SAVE (2D10 \+ 2 \+ \[2 \* CHA\])***

This Attribute Check encompasses a wide range of social skills and interactions, focusing on a character's ability to navigate social situations with grace, tact, and effectiveness. It is not just about being polite; it is about understanding social cues, adapting to different cultural/social contexts, and achieving desired outcomes through charm, diplomacy, persuasion, or presence:

* **Bartering and Negotiating:** Holding poise during frontier trade haggling, diplomatic treaties, or corporate deal-making alongside skills such as Diplomacy and Bluff.  
* **Navigating Social Gatherings:** Fitting seamlessly into Imperial court balls, diplomatic receptions, spacer cantinas, or syndicate parleys without committing a costly social faux pas.  
* **Resolving Social Conflicts:** De-escalating volatile standoffs and establishing common ground when violence would prove disastrous.  
* **Task Difficulty & Modifiers:** The Architect sets the CR based on cultural unfamiliarity, power dynamics, and stakes; modifiers from faction standing, attire, skills, and features apply.  
* **Example:** A character with **Charisma \+5** attends a formal diplomatic reception (**CR 15**). Their Etiquette base score is **\+12** (2 \+ (2 \* 5)). Even though their humble upbringing provides no cultural bonus, they need only roll **3 or higher on 2d10** (avoiding a Natural 2 fumble) to carry the evening with natural poise.  
* 
