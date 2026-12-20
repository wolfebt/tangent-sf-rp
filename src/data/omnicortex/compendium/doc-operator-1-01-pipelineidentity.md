---
id: "doc-operator-1-01-pipelineidentity"
name: "1.01 Pipeline I: Identity & Background"
fileName: "1.01.PipelineIdentity.md"
relPath: "operator/character_creation/1.01.PipelineIdentity.md"
driveDocId: "1VbbE0iTE7svdiHpk3NFC4kKhHbUR_bgrzj81L9qWA3w"
isMasterDoc: false
masterDocId: "doc-operator-1-01-character-creation"
category: "operator_rule"
parent: "doc-operator-1-01-character-creation"
order: 5
perspective: "operator"
entry_type: "Character Creation Rule"
tl: 3
ml: 0
cost: 0
tags: ["operator","core-rules","modular-rule","character_creation","1.01.pipelineidentity","mechanics"]
updatedAt: "2026-12-20T11:03:23.191Z"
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



# ***1.01.01 CHARACTER CREATION PIPELINE I***

## ***IDENTITY & BACKGROUND (1.01.PIPELINEIDENTITY)***

* **Queue ID & Roster Tag:** Q-005 \| \[CORE MODULE — CLEAN EDITION\]  
* **Compendium Location:** [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3) / [operator/](https://drive.google.com/drive/folders/109K_I7o5DR2hs828GwaiDMdxCcEPpr0m) / [character\_creation/](https://drive.google.com/drive/folders/1BHoc07oUDNnTeNg_Ij-y2Mu9cPZahDia) (310 Active Compendium Modules \| 83 Playable Species \+ 12 Lineage Hubs \| 100 Optional 80-CP Suggested Archetypes)  
* **Parent Chapter Hub & Baseline Authority:** [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (Q-004) \| [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (Q-001) \| [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit)  
* **Focus Statement:** Step-by-step Operator creation rules for **Character Concept**, **Ability Scores**, **Species Package**, **Faction (20 SR \+ 2 Traits)**, **Origin (20 SR \+ 2 Traits)**, and **Occupation (20 SR \+ 2 Traits)**, establishing the symmetrical **60 Background Skill Ranks, 6 Free Background Traits, and Pillar Recommended Features (-1 CP discount)** at 0 CP alongside the complete Xy'larra identity walkthrough.

# ***OVERVIEW & MECHANICAL AUTHORITY BLOCK***

Every rule, formula, and character creation procedure in **Volume I: The Operator's Manual** ([operator/](https://drive.google.com/drive/folders/109K_I7o5DR2hs828GwaiDMdxCcEPpr0m)) is governed by these canonical mechanical invariants:

* **Core Resolution Roll & Combat Ties:** 2d10 \+ Skill Rank \+ Attribute Modifier \+ Situational Modifiers vs. Challenge Rating (CR). Unopposed checks meet-or-beat static CR; in opposed combat rolls, **Defender Wins All Ties** (attacker must strictly exceed Defense).  
* **Advantage & Disadvantage:** Roll \+1d10 per stack of Advantage (keep the highest 2 dice) or Disadvantage (keep the lowest 2 dice). Opposing stacks cancel 1-for-1.  
* **Critical Hit & Fumble Resolution (00.02 Canonical Formula):**  
  * **Critical Hit (Natural 20 or expanded threat range 19, 18 on 2d10):** Rolled Dice \+ 10 (20 becomes 30, 19 becomes 29, 18 becomes 28\) \+ 2x Base Weapon Damage Dice \+ Static Modifiers \+ Weapon/Elemental Critical Effect & Hit Location Impediment (there is **NO Vitality-to-Health bypass**: lethal weapon attacks already strike Health directly, whereas non-lethal stun/subdual crits strike Vitality).  
  * **Fumble (Natural 2 or expanded fumble range 3, 4 on 2d10):** Replaces rolled dice with a flat \-10 (Base Score \- 10\) \+ Situational Complication.  
* **Character Point (CP) Economy (150 CP Starting Budget):** Starting Operators receive **150 Character Points (CP)**, allocated either via 150-CP Concept-Driven Free-Build or optionally guided by an 80-CP Suggested Archetype Guidance Package ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit)) plus 70-CP Customization (LAW-58):  
  * **Primary Attribute at \+3:** 15 CP (+5 CP per \+1)  
  * **Secondary Attribute at \+2:** 10 CP (+5 CP per \+1)  
  * **4 Essential Skills at Rank 6 (Trained):** 24 CP (1 CP per Rank)  
  * **6 Supporting Skills at Rank 3 (Novice):** 18 CP (1 CP per Rank)  
  * **2 Signature Traits (1 CP each) \+ 3 Recommended Core Features (9 CP — or 6 CP discounted with 3 CP flex):** 13 CP  
  * **Customization Budget:** 70 CP  
* **Symmetrical 3-Pillar Sociological Background Allocations (0 CP Baseline):** [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit), [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit), and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) each grant **20 Skill Ranks (20 SR) \+ 2 Free Traits \+ Recommended Features discount eligibility** (-1 CP discount: 2 CP instead of 3 CP Standard, minimum 1 CP, covering several curated features or a feature group), totaling **60 Background Skill Ranks \+ 6 Free Background Traits** at 0 CP (Extra Traits \= 1 CP each).  
* **Universal 1-for-1 CP Pricing, Advancement (AP) & Personal TL / ML Cap:** \+5 CP per \+1 Attribute, \-5 CP refund per \-1 Attribute penalty, 1 CP per 1 Base Skill Rank (Ranks 0–20, Creation Cap Rank 11), 1 CP per 1 Specialization Rank (Ranks 1–10 at Base 6+, unlocking Ranks 21–30), and **\+1 Skill Check or Specific Save Modifier \= 1 CP** across Operators, all 83 Species, Companions, Bestiary, and Cosmic Entities. Post-creation advancement uses **Award Points (AP)** exclusively (1 AP \= 1 CP; Force Field shields use **Matrix Points (MP)**, and weapon armor-piercing uses **Weapon Penetration**). Personal Tech and Metafocus Levels default to **Baseline TL 3 & Baseline ML 3** (+10 CP per \+1 up to **Maximum Playable Operator TL 5 & ML 5 at \+20 CP**; Non-Player TL 6 Progenitor / ML 6 Cosmic plot-device/artifact tiers; \+10 CP downgrade refund per \-1 step below 3, 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34).  
* **Dual-Track Vitality vs. Health, Synthetic Structure (SP) Repair, Force Field MP & Cross-Domain Armor Stacking:** Biological characters start with **Base 30 Vitality** (non-lethal endurance and buildup, overflowing to Health **only at 0 Vitality**; **Rapid Recovery:** 10 \+ STA (min 5\) Light Rest or 100% Full Rest) and **Base 30 Health** (direct lethal weapon and high-trauma tolerance; **Slow Recovery:** 0 Light Rest or 5 \+ STA (min 1\) Full Rest, doubled 2x under CR 15 Medicine Long-Term Care). Synthetics ([1.03.Synthetics](https://docs.google.com/document/d/16gwxtuBDsZEc0shPDl3mYRCxnyCvQMNxTxgly2alNQo/edit)) and Constructs combine both into **Base 60 Structure Points (SP)** (restoring SP requires **Structure Repair** via [1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)**(Engineer) Rank 6+** and comparable TL and ML equipment against **Base CR \= 15 \+ Structure Damage Taken to Target Area**). All pools scale strictly at **\+5 points per 1 CP** spent (Suggested Max: 60 each or 120 SP; **NEVER scaled by Stamina**). Incoming damage resolves across (1) Outer Force Field (Field DR into **Matrix Points (MP)**), (2) **Cross-Domain Diminishing Returns Armor Stacking** (Effective Stacked DR \= Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5))) minus **Weapon Penetration**, and (3) **Stamina (STA) Base Toughness** down to a 0 damage floor.  
* **Personal Hindrance Cap (+10 CP Maximum):** Personal character Hindrances ([1.09 HINDRANCES](https://docs.google.com/document/d/1jK0tndd2EEV4XZRosTg6Ke2QPzlkhvxUHAuz2rxrVU8/edit)) grant at most **\+10 CP** during creation. **Innate Species-level disadvantages (including Non-Attribute \= \-25 CP per missing attribute on Constructs and Entities), Stigmas, and voluntary personal TL/ML downgrade refunds (+10 CP per \-1 step below TL 3 / ML 3 per LAW-34) are 100% exempt from this 10-point cap.**

# ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE***

| *Pipeline Step* | *Canonical Reference* | *Core CP / SR Allocation* | *Key Mechanical Outputs* |
| :---- | :---- | :---- | :---- |
| ***0\. Character Concept*** | [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (Q-004) | ***0 CP Narrative Foundation*** | ***Defines Background, Personality, and Operational Squad Role before spending CP.*** |
| ***1\. Ability Scores*** | [1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit) (Q-008) | ***\+5 CP per \+1; \-5 CP per \-1 (Straight Cost)*** | ***Sets STR, AGI, STA, INT, WIS, CHA (+0 human average; \+4 raw starting cap; 5 \+ Species Mod paragon ceiling).*** |
| ***2\. Species*** | [1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit) (Q-022) | ***Variable CP (+5 CP per \+1 Attr, 1 CP per Skill Rank)*** | ***Grants biological traits, innate senses, species skill ranks, and Species Hindrances (exempt from \+10 CP personal cap).*** |
| ***3\. Faction*** | [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) (Q-116) | ***20 Faction Skill Ranks \+ 2 Free Faction Traits (0 CP) \+ Recommended Features (-1 CP discount)*** | ***Establishes political allegiance, Tech Level (TL), Metafocus Level (ML), and Faction Wealth Modifier (+0 to \+6 WS).*** |
| ***4\. Origin*** | [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (Q-159) | ***20 Origin Skill Ranks \+ 2 Free Origin Traits (0 CP) \+ Recommended Features (-1 CP discount)*** | ***Reflects childhood environment across 11 canonical habitats, Origin Wealth Modifier (+0 to \+3 WS), and optional Secondary Origin access.*** |
| ***5\. Occupation*** | [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) (Q-171) | ***20 Occupational Skill Ranks \+ 2 Free Occupational Traits (0 CP) \+ Recommended Features (-1 CP discount)*** | ***Defines career proficiency across 13 professions, Recommended Feature category (-1 CP discount), and Occupation Wealth Base (1–6).*** |

# ***PART II — COMPLETE UNABRIDGED PROFILES & RULES ENTRIES***

## ***0\. CHARACTER CONCEPT***

To start the character creation process, players should first envision a general concept for their character. This involves thinking about several key aspects that will shape their character's identity and role in the game:

* **Background:** What is the character's background and upbringing? This includes their family, social status, education, and life experiences. Background will shape the character's personality, skills, and worldview.  
* **Personality:** What kind of person is the character? Are they brave, cunning, compassionate, or something else entirely? Personality traits will guide the character's decisions and interactions with others.  
* **Role:** What role will the character play in the game world? Will they be a hero, a villain, a supporting character/specialist, or something else? This will influence the character's goals, motivations, and the types of challenges they will face.

### ***WALKTHROUGH EXAMPLE: XY'LARRA (CONCEPT)***

*Xy'larra is from a merchant clan of Alterian Elves; she is a seasoned diplomat with a thirst for exploration. She is driven by a deep curiosity about the vastness of the galaxy and a desire to forge connections with new cultures.*

## ***1\. ABILITY SCORES***

Every character is defined by six fundamental attributes. The standard baseline for an ordinary human is **\+0**. Both inside a **Species Package** ([1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit)) and during post-species character creation customization, each \+1 increase costs 5 Character Points (CP) and each **\-1** reduction refunds **\-5 CP** (straight values with zero package discount). During character creation, no raw attribute score may exceed \+4 before species adjustments or mechanical augmentations are applied (up to a racial paragon ceiling of 5 \+ Species Modifier).

| Attribute | Attribute Check & Saving Throw | Core Areas of Mechanical Influence |
| :---- | :---- | :---- |
| **Strength (STR)** | **Might Save** | Carrying and Lifting Capacity, Melee Damage, Raw Physical Force |
| **Agility (AGI)** | **Reflex Save** | Ranged Weapon Accuracy, Evasion and Defense, Balance, Initiative |
| **Stamina (STA)** | **Fortitude Save** | Toxic, Disease, and Radiation Resistance; Base Toughness (point-for-point damage reduction after Force Field MP and Cross-Domain Diminishing Returns Armor DR); Rest Recovery Bonus (10 \+ STA Light Rest Vit; 5 \+ STA Full Rest Health); Mortality Threshold (Stability \= STA \+ 5; instant death on a single hit at or above STA at 0 Health) |
| **Intellect (INT)** | **Reason Save** | Pure Logic, Technical Crafting, Scientific & Academic Knowledge, Arcane and Psychic Metafocus |
| **Wisdom (WIS)** | **Willpower Save** | Deception Detection (Insight), Focus, Fear Resistance, Intuition, Divine and Primal Metafocus |
| **Charisma (CHA)** | **Etiquette Save** | Leadership, Complex Negotiation, Social Magnetism, Karmic Debt Limit (CHA \+ 1), Hereditary and Bardic Metafocus |

* **Critical Rule — Dual-Track Vitality vs. Health & Zero Stamina Pool Scaling:** The **Stamina (STA)** score does **not** increase Vitality, Health, or Structure pools. Biological characters begin with **Base 30 Vitality** (non-lethal endurance and buildup, overflowing only at 0 Vitality; Rapid Recovery: 10 \+ STA Light Rest or 100% Full Rest) and **Base 30 Health** (direct lethal weapon and high-trauma tolerance; Slow Recovery: 0 Light Rest or 5 \+ STA Full Rest, doubled 2x under CR 15 Medicine Long-Term Care), while Synthetics and Constructs combine both into **Base 60 Structure Points (SP)** (repaired via **Vocation (Engineer) Rank 6+** and comparable TL and ML tools against **CR \= 15 \+ Area Damage**). Pools scale strictly at **\+5 points per 1 CP** (Suggested Max: 60 each or 120 SP). Stamina instead provides **Base Toughness** after Force Field Matrix Points (MP) and Cross-Domain Diminishing Returns Armor DR.

### ***WALKTHROUGH EXAMPLE: XY'LARRA (ABILITY SCORES)***

*To embody an agile, perceptive, and charismatic Alterian envoy-explorer, Xy'larra invests **45 CP** from her starting **150 CP** budget into her raw base attributes (prior to applying her \+1 Agility and \+1 Intellect Alterian species modifiers in Step 2):*

* ***Strength (STR):** \+0 (0 CP — standard physical frame)*  
* ***Agility (AGI):** \+1 raw (5 CP; rises to **\+2** after Alterian \+1 AGI)*  
* ***Stamina (STA):** \+1 (5 CP — grants Base Toughness 1 and Stability Points 6\)*  
* ***Intellect (INT):** \+2 raw (10 CP; rises to **\+3** after Alterian \+1 INT, powering her Arcane Metafocus)*  
* ***Wisdom (WIS):** \+2 (10 CP — sharpens Insight and Willpower)*  
* ***Charisma (CHA):** \+3 (15 CP — anchors diplomatic negotiation and raises her Karmic Debt Limit to 4\)*

## ***2\. SPECIES***

The first step in character identity for the Tangent SF RP system is to choose a **Species** ([1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit)):

* **CP Cost:** Each species has a defined Character Point (CP) cost deducted from the starting pool of **150 CP**.  
* **Ability Modifiers (+5 CP per \+1 / \-5 CP per \-1):** Each species has specific ability modifiers (positive or negative) that affect a character's base stats at straight CP value.  
* **Skill Ranks (1 CP per 1 Rank / 5 CP per 5 Ranks):** A species may be granted ranks in certain specific skills or skills chosen from a category at straight CP value, indicating the species' biological instincts or foundational cultural training.  
* **Racial Traits & Special Features:** Certain species have access to unique biological or cultural traits and special features, such as *Low-Light Vision*, *Darksight*, *Natural Armor*, *Flight*, or *Awakened*. (Note: Any species-level disadvantages or Xeno Stigmas are baked into the Species Package CP calculation and are ***exempt*** from the character's \+10 CP personal Hindrance limit).  
* **Recommended Features (-1 CP Discount):** Players can select from the species' curated list of **Recommended Features** with a **1 CP reduction** in cost (2 CP instead of 3 CP; minimum of 1 CP for any feature).

### ***WALKTHROUGH EXAMPLE: XY'LARRA (SPECIES SELECTION)***

*Xy'larra is an [**Alterian (Celestine Elf)**](https://docs.google.com/document/d/1mb92HVgtL3Ssl_gdeRhdQ7AblfDp20NZDhKM1UFqEsI/edit) built using the standard **34 CP Species Package** (+20 Species Skill Ranks; a **24 CP** compact variant with \+10 Discipline Skill Ranks also exists in 1.03.Aeld.Alterian — covering all innate traits of the species at straight 1-for-1 CP value), and she receives the following modifiers:*

* ***Ability Modifiers (+10 CP):** Gains **\+1 Agility** (+5 CP) and **\+1 Intellect** (+5 CP).*  
* ***Innate Aeld Heritage (+5 CP) & Species Skills (+20 CP):** Gains **Awakened (Arcane, Intellect)** (2 CP — unlocking one Arcane Discipline and its focus skills), **Sleepless** (2 CP — requiring a 4-hour conscious meditative trance rather than 8 hours of biological sleep, with immunity to sleep effects), and **Long-Lived** (1 CP — resistance to aging and disease with a lifespan exceeding 600 years), plus **\+20 Species Skill Ranks** (20 CP) reflecting Alterian scholarly and metaphysical upbringing (with Low-Light Vision, Acute Senses, Eidetic Memory, Sense Magic, Skill Expertise, and Skill Specialization unlocked on her species **Recommended Features** list at a \-1 CP discount).*  
* ***Species Hindrance (-1 CP):** Alterians are Humanoid with a **Minor Xeno Stigma** (-1 CP value; insular human populations hold a guarded cultural view, imposing a **\-2** penalty on certain social interactions; as an innate species-level hindrance, this is **exempt** from her \+10 CP personal Hindrance cap).*  
* ***Skill Allocation (20 Species SR):** She is Awakened in the **Mental Discipline**, allocating **5 ranks** to **Attune** (Focus/Activation), **5 ranks** to **Mental (Sense)** (for meta-enhanced perception and alertness), **5 ranks** to **Knowledge (History)**, and **5 ranks** to **Knowledge (Metaphysics)**.*

## ***3\. FACTION***

The **Faction** stage of character creation in Tangent ([1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit)) involves choosing a faction with which your character is affiliated. Each faction represents a distinct group or organization within the game world, with its own unique culture, goals, aesthetic, and resources:

* **Faction Skill Ranks (20 SR at 0 CP):** Each faction provides **20 Faction Skill Ranks** that can be allocated to specific skills relevant to that faction. This allows players to further specialize their character's abilities and tailor them to the faction's focus.  
* **Faction Traits (2 Free Traits at 0 CP):** Players select **2 Free Faction Traits** at **0 CP** representing cultural conditioning, allegiance perks, or factional ethos (part of the symmetrical **6 Free Background Traits**: 2 Faction \+ 2 Origin \+ 2 Occupation at 0 CP; additional traits cost **1 CP each**; where specific Faction Trait lists are not yet populated in 1.04, they hold \[FRAMEWORK SLOT ESTABLISHED — PENDING AUTHOR POPULATION\]).  
* **Recommended Features (-1 CP Discount):** Factions curate a list or group of **Recommended Features** (such as 10 to 16 faction-signature features) eligible for a **\-1 CP discount** (**2 CP** instead of 3 CP Standard, minimum 1 CP), representing special abilities, training, or privileges prominent within that faction.  
* **Faction Affiliation Benefits & Wealth Modifier:** Aligning with a particular faction provides access to exclusive resources, support from other faction members, opportunities for advancement within the faction's hierarchy, and a Faction **Wealth Score (WS)** modifier (+0 Coalition/Outworlds/Vajar, \+2 Dynasty/Auluran/Kitin, \+3 Alterian/Silvermoon/Draconian Order/Kovian/Entari/Impyrium Dominion, \+4 Syndicate/Ascendancy, \+5 Radiant Impyrium, \+6 Mekan).  
* **Faction Affiliation Drawbacks:** However, faction affiliation can also have drawbacks, such as conflicts with rival factions, obligations to the faction's leadership, and restrictions on certain actions or choices.

### ***WALKTHROUGH EXAMPLE: XY'LARRA (FACTION SELECTION)***

*The [**Alterian Enclave**](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) ([1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit)), typical for most Alterians, is focused on diplomacy and exploration. Xy'larra gains the following options:*

* *Technology is Spacefaring (**Tech Level 3**) with a **Meta Level of 4** (Focus of Arcane Enhancements; note that adopting personal ML 4 above Baseline ML 3 requires the \+10 CP High Meta shift during CP allocation) and a **\+3 Faction Wealth Modifier**.*  
* *Her recommended skills (**20 Faction Skill Ranks** at **0 CP**) are drawn from **Academics**, **Diplomacy**, **Attune**, **Insight**, and the categories of **Knowledges**, **Vocations**, and **Disciplines**.*  
* ***Skill Allocation (20 Faction SR at 0 CP):** She gains **Academics 5**, **Knowledge (Culture) 5**, **Vocation (Ambassador) 5**, **\+3 to her Mental (Sense)** Discipline Focus skill (raising it from 5 to **Rank 8**, matching her **2 x ML \= Rank 8** starting Focus cap at ML 4), and **\+2 to Attune** (raising her uncapped universal conduit skill from 5 to **Rank 7**).*  
* ***Faction Traits (2 Free at 0 CP):** She receives **2 Free Faction Traits** at **0 CP** (while specific Enclave trait lists hold \[FRAMEWORK SLOT ESTABLISHED — PENDING AUTHOR POPULATION\] in 1.04, with Architect approval she selects **Shared Wisdom** and **Spiritual Alertness** from her Alterian Enlightened cultural upbringing, completing 2 of her 6 Free Background Traits).*  
* ***Recommended Features (-1 CP Discount):** Her Enclave Recommended Features list (including Awakened, Educated, Scholar, Platinum Personality, and Silver Tongue) reduces the cost of those features by **1 CP** (**2 CP** instead of 3 CP Standard, minimum 1 CP), allowing her to purchase additional **Awakened** features (such as **Dimension** and **Entropy**) at **2 CP each** during the Features stage in* [1.01.PipelineCapabilities](https://docs.google.com/document/d/1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw/edit)*.*

## ***4\. ORIGIN***

The **Origin** stage of character creation in Tangent ([1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)) involves selecting an origin that reflects the character's upbringing and planetary or habitat background. This choice influences their skills, traits, recommended features, and overall worldview:

* **Planetary & Habitat Options:** Players can choose from 11 canonical origins (*Agricultural, Aquatic, Colony, Enlightened, Hostile, Industrial, Leisure, Militaristic, Research, Spacer,* or *Urban*), each with its own unique set of benefits, **Wealth Score (WS) Modifier** (+0 to \+3 WS), and cultural profile.  
* **Origin Skill Ranks (20 SR at 0 CP):** Each origin grants **20 Origin Skill Ranks** at **0 CP** distributed among a specific set of Society Skills relevant to that origin.  
* **Origin Traits (2 Free Traits at 0 CP):** Players choose **2 Free Origin Traits** at **0 CP** from the options associated with their selected origin (part of the symmetrical **6 Free Background Traits** at 0 CP; traits across background pillars may be interchanged when fitting with Architect approval).  
* **Recommended Features (-1 CP Discount):** Origins also provide **Recommended Features** eligibility (**\-1 CP discount**: **2 CP** instead of 3 CP Standard, minimum 1 CP, covering several curated features or a feature group; where specific Origin Recommended Feature lists are not yet populated in 1.05, they hold \[FRAMEWORK SLOT ESTABLISHED — PENDING AUTHOR POPULATION\]).  
* **Secondary Origin (Optional):** When justified by backstory, a character may designate a secondary Origin; this does not grant extra free skill ranks, extra free traits, or a second Wealth Modifier, but unlocks the secondary origin's list of suggested skills, traits, and recommended features to choose from.  
* **Additional Traits (1 CP Each):** Players may select additional traits beyond their free background allotment at a cost of **1 Character Point (CP) each**.

### ***WALKTHROUGH EXAMPLE: XY'LARRA (ORIGIN SELECTION)***

*Xy'larra is from a family of merchants and has been traveling the stars since she was young. [**Spacer**](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit) ([1.05.Spacer](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit), **\+1 WS**) is a fitting primary origin, and because she was raised in an Alterian Clan with traditional teachings, she designates [**Enlightened**](https://docs.google.com/document/d/1rnIDic4jWECUW5ffeUGOZX0VRwGMHEWf-4pxlUD6Csg/edit) ([1.05.Enlightened](https://docs.google.com/document/d/1rnIDic4jWECUW5ffeUGOZX0VRwGMHEWf-4pxlUD6Csg/edit)) as a secondary origin (gaining access to its suggested skills and traits without extra free points).*

* *She gains **20 Origin Skill Ranks (20 SR)** to spend on eligible Society Skills across Spacer and Enlightened.*  
  * *She also gains **2 Free Origin Traits** to choose from either origin (with her combined list including Combat Training, Independence, Leadership Skills, Pilot Skills, Resourcefulness, Smooth Talking, Technical Skills, Toughness, Empathy, Curiosity, Mentorship, Open-Mindedness, Peaceful Nature, Problem-Solving Skills, Shared Wisdom, and **Spiritual Alertness**).*  
  * ***Allocation:** Wanting to be mobile, she takes skills in **Piloting 5** and **Knowledge (Navigation) 5**, and wanting to take care of herself, she learns **Defense 5** and **Melee 5**.*  
  * ***Traits:** The traits of **Open-Mindedness** and **Empathy** are fitting choices from her compiled list. Any additional Origin traits desired cost **1 CP each**.*

## ***5\. OCCUPATION***

The **Occupation** stage of character creation in Tangent ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit)) involves selecting an occupation that reflects your character's profession and area of expertise, granting professional skills, traits, recommended feature discounts, and base wealth:

* **Occupational Skill Ranks (20 SR at 0 CP):** Each occupation grants **20 Occupational Skill Ranks** at **0 CP** allocated to the Professional Skills relevant to that occupation (*Adept, Agent, Builder, Citizen, Criminal, Drifter, Entertainer, Merchant, Representative, Scholar, Scout, Soldier,* or *Specialist*; Creation Cap Rank 11, Recommended Limit Rank 6).  
* **Occupational Traits (2 Free Traits at 0 CP):** Players choose **2 Free Occupational Traits** at **0 CP** from their occupation's trait list (including the 4 Universal Common Occupational Traits: *Background*, *Trade Tools*, *High Pay*, and *Professionalism*), completing the **6 Free Background Traits** (2 Faction \+ 2 Origin \+ 2 Occupation) at 0 CP.  
* **Recommended Features (-1 CP Discount):** Occupations designate a **Recommended Feature** category or curated feature list (*Discipline*, *General*, *Skill*, or *Combat Features*) that complements the profession, reducing the cost of features in that category by **1 CP** (to **2 CP** instead of 3 CP Standard, minimum **1 CP**).  
* **Additional Traits (1 CP Each):** Players have the option to select additional traits beyond the free ones provided by their occupation at a cost of **1 Character Point (CP) each**.  
* **Occupation Wealth Base:** Establishes the foundational **Base Wealth Score** (**Base WS 1 to Base WS 6**) for the character's starting EUFT Wealth calculation.

### ***WALKTHROUGH EXAMPLE: XY'LARRA (OCCUPATION SELECTION)***

*Xy'larra fits well in the [**Representative**](https://docs.google.com/document/d/18Th6c3uUK3GgElYQzU868Dfb7dGZlJufGZ9dAI0XBf0/edit) Occupation ([1.06.Representative](https://docs.google.com/document/d/18Th6c3uUK3GgElYQzU868Dfb7dGZlJufGZ9dAI0XBf0/edit), **Base WS 6**), focusing on her diplomatic endeavors. Gaining **20 Occupational Skill Ranks** and **2 Free Occupational Traits** at **0 CP**—she may choose from any **Manipulation** skills (plus **Knowledge (Culture)**, **Knowledge (Culture — Law)**, **Knowledge (Nobility)**, and **Vocation (Ambassador)**), and her available specialized traits are Analytical, Conflict Resolution, Creativity, Emotional Intelligence, Flexibility, Integrity, Languages, Negotiation, Networking, and Time Management (plus the 4 Universal Common Traits). The **Skill Feature** category is recommended for Representatives (reducing the cost of Skill Features by **1 CP**, to **2 CP** instead of 3 CP Standard, minimum 1 CP).*

* ***Skills (20 SR at 0 CP):** Her skills gained are **Insight 10** (near-expert at reading other people, within the Rank 11 Creation Cap), **Bluff 5**, and **Diplomacy 5**.*  
* ***Traits (2 Free at 0 CP):** Traits chosen are **Conflict Resolution** (+2 Diplomacy) and **Emotional Intelligence** (+2 Insight), completing all **6 Free Background Traits** (2 Faction \+ 2 Origin \+ 2 Occupation) at **0 CP**. Any additional occupational traits cost **1 CP each**.*  
* ***Recommended Features (-1 CP Discount):** Because **Skill Features** are Recommended for Representatives (and Educated is also Recommended by the Alterian Enclave), she unlocks the **2 CP** discounted rate on **Educated** (+2 Academics and \+1 to all Knowledge checks) and plans to purchase both **Educated** and **Attractive** (+2 appearance bonus to certain social checks) from her **150 CP** budget during the Features stage in* [1.01.PipelineCapabilities](https://docs.google.com/document/d/1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw/edit)*.*
