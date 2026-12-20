---
id: "doc-operator-1-01-startingwealthandmeta"
name: "1.01 Pipeline III: Starting Wealth, Property & Meta"
fileName: "1.01.StartingWealthAndMeta.md"
relPath: "operator/character_creation/1.01.StartingWealthAndMeta.md"
driveDocId: "1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ"
isMasterDoc: false
masterDocId: "doc-operator-1-01-character-creation"
category: "operator_rule"
parent: "doc-operator-1-01-character-creation"
order: 7
perspective: "operator"
entry_type: "Character Creation Rule"
tl: 3
ml: 0
cost: 0
tags: ["operator","core-rules","modular-rule","character_creation","1.01.startingwealthandmeta","mechanics"]
updatedAt: "2026-12-20T07:56:34.511Z"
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



# ***1.01.03 CHARACTER CREATION PIPELINE III***

## ***PROPERTY, STARTING WEALTH & META (1.01.STARTINGWEALTHANDMETA)***

* **Queue ID & Roster Tag:** Q-007 \| \[CORE MODULE — CLEAN EDITION\]  
* **Compendium Location:**[Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3) / [operator/](https://drive.google.com/drive/folders/109K_I7o5DR2hs828GwaiDMdxCcEPpr0m) / [character\_creation/](https://drive.google.com/drive/folders/1BHoc07oUDNnTeNg_Ij-y2Mu9cPZahDia) (309 Active Compendium Modules \| 83 Playable Species \+ 12 Lineage Hubs \| 100 Optional 80-CP Suggested Archetypes)  
* **Parent Chapter Hub & Preceding Pipeline Stages:**[1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (Q-004) \| [1.01.PipelineIdentity](https://docs.google.com/document/d/1VbbE0iTE7svdiHpk3NFC4kKhHbUR_bgrzj81L9qWA3w/edit) (Q-005) \| [1.01.PipelineCapabilities](https://docs.google.com/document/d/1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw/edit) (Q-006) \| [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (Q-001) \| [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit)  
* **Focus Statement:** Step-by-step Operator creation rules for **Property & Equipment Acquisition**, **Starting Wealth Score (WS) Calculation**, **The Golden Rule (Item CR \<= WS)**, **The Liquidity Gap & Cycle Debt Financing**, **The 12-Tier Financial Status Hierarchy**, and **Metaphysical Capabilities (Awakened, Disciplines, Invocations, Essence)**, closing with Xy'larra's complete 153 / 153 CP Operator walkthrough.

# ***OVERVIEW & MECHANICAL AUTHORITY BLOCK***

Every rule, formula, and character creation procedure in **Volume I: The Operator's Manual** ([operator/](https://drive.google.com/drive/folders/109K_I7o5DR2hs828GwaiDMdxCcEPpr0m)) is governed by these canonical mechanical invariants:

* **Core Resolution Roll & Combat Ties:** 2d10 \+ Skill Rank \+ Attribute Modifier \+ Situational Modifiers vs. Challenge Rating (CR). Unopposed checks meet-or-beat static CR; in opposed combat rolls, **Defender Wins All Ties** (attacker must strictly exceed Defense).  
* **Advantage & Disadvantage:** Roll \+1d10 per stack of Advantage (keep the highest 2 dice) or Disadvantage (keep the lowest 2 dice). Opposing stacks cancel 1-for-1.  
* **Critical Hit Resolution (Natural 20 or expanded threat range 19, 18 on 2d10):** Rolled Dice \+ 10 (20 becomes 30, 19 becomes 29, 18 becomes 28\) \+ 2x Base Weapon Damage Dice \+ Static Modifiers \+ Weapon/Elemental Critical Effect & Hit Location Impediment (there is **NO Vitality-to-Health bypass**: lethal weapon attacks already strike Health directly, whereas non-lethal stun/subdual crits strike Vitality).  
* **Fumble Resolution (Natural 2 or expanded fumble range 3, 4 on 2d10):** Replaces rolled dice with a flat \-10 (Base Score \- 10\) \+ Situational Complication.  
* **Character Point (CP) Economy (150 CP Starting Budget):** Starting Operators receive **150 Character Points (CP)**, allocated either via 150-CP Concept-Driven Free-Build or optionally guided by an 80-CP Suggested Archetype Guidance Package ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit): Primary Attribute at \+3 \= 15 CP; Secondary Attribute at \+2 \= 10 CP; 4 Essential Skills at Rank 6 \= 24 CP; 6 Supporting Skills at Rank 3 \= 18 CP; 2 Signature Traits at 1 CP each \+ 3 Recommended Core Features at 9 CP, or 6 CP discounted with 3 CP flex \= 13 CP) plus 70-CP Customization (LAW-58).  
* **Symmetrical 3-Pillar Sociological Background Allocations (0 CP Baseline):**[1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit), [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit), and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) each grant **20 Skill Ranks (20 SR) \+ 2 Free Traits \+ Recommended Features discount eligibility** (-1 CP discount: 2 CP instead of 3 CP Standard, minimum 1 CP, covering several curated features or a feature group), totaling **60 Background Skill Ranks \+ 6 Free Background Traits** at 0 CP (Extra Traits \= 1 CP each).  
* **Universal 1-for-1 CP Pricing, Advancement (AP) & Personal TL / ML Cap:** \+5 CP per \+1 Attribute, \-5 CP refund per \-1 Attribute penalty, 1 CP per 1 Base Skill Rank (Ranks 0–20, Creation Cap Rank 11), 1 CP per 1 Specialization Rank (Ranks 1–10 at Base 6+, unlocking Ranks 21–30), and **\+1 Skill Check or Specific Save Modifier \= 1 CP** across Operators, all 83 Species, Companions, Bestiary, and Cosmic Entities. Post-creation advancement uses **Award Points (AP)** exclusively (1 AP \= 1 CP; Force Field shields use **Matrix Points (MP)**, and weapon armor-piercing uses **Weapon Penetration**). Personal Tech and Metafocus Levels default to **Baseline TL 3 & Baseline ML 3** (+10 CP per \+1 up to **Maximum Playable Operator TL 5 & ML 5 at \+20 CP**; Non-Player TL 6 Progenitor / ML 6 Cosmic plot-device/artifact tiers; \+10 CP downgrade refund per \-1 step below 3, 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34).  
* **Dual-Track Vitality vs. Health, Synthetic Structure (SP) Repair, Force Field MP & Cross-Domain Armor Stacking:** Biological characters start with **Base 30 Vitality** (non-lethal endurance and buildup, overflowing to Health **only at 0 Vitality**; **Rapid Recovery:** 10 \+ STA \[min 5\] Light Rest or 100% Full Rest) and **Base 30 Health** (direct lethal weapon and high-trauma tolerance; **Slow Recovery:** 0 Light Rest or 5 \+ STA \[min 1\] Full Rest, doubled 2x under CR 15 Medicine Long-Term Care). Synthetics ([1.03.Synthetics](https://docs.google.com/document/d/16gwxtuBDsZEc0shPDl3mYRCxnyCvQMNxTxgly2alNQo/edit)) and Constructs combine both into **Base 60 Structure Points (SP)** (restoring SP requires **Structure Repair** via [1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit) at **Vocation (Engineer) Rank 6+** and comparable TL and ML equipment against **Base CR \= 15 \+ Structure Damage Taken to Target Area**). All pools scale strictly at **\+5 points per 1 CP** spent (Suggested Max: 60 each or 120 SP; **NEVER scaled by Stamina**). Incoming damage resolves across (1) Outer Force Field (Field DR into **Matrix Points (MP)**), (2) **Cross-Domain Diminishing Returns Armor Stacking** (Effective Stacked DR \= Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5))) minus **Weapon Penetration**, and (3) **Stamina (STA) Base Toughness** down to a 0 damage floor.  
* **Personal Hindrance Cap (+10 CP Maximum) & Mandatory Augmentation Credit Cost (LAW-13):** Personal character Hindrances ([1.09 HINDRANCES](https://docs.google.com/document/d/1jK0tndd2EEV4XZRosTg6Ke2QPzlkhvxUHAuz2rxrVU8/edit)) grant at most **\+10 CP** during creation (**innate Species disadvantages, Non-Attribute \= \-25 CP, Stigmas, and voluntary personal TL/ML downgrade refunds per LAW-34 are 100% exempt**). Per **LAW-13**, all augmentations ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) carry straight CP costs (0 CP civilian; 2 CP standard, 1 CP sub-option/TL 5, 10 CP FBC or 5 CP TL 5\) **and a mandatory EUFT Credit (Ꞓ) / Wealth Score (WS) hardware cost** whether paid or indebted.

# ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE***

| *Subsystem / Table* | *Canonical Reference* | *Core Equation / Parameter* | *Primary Operational Role* |
| :---- | :---- | :---- | :---- |
| ***0\. Augmentations (Cross-Ref)*** | [1.01.PipelineCapabilities](https://docs.google.com/document/d/1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw/edit) (Q-006) & [2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit) (Q-229) | ***0 CP / 0 Nodes Civilian; 2 CP Standard / 1 CP Sub-Option or TL 5 / 10 CP FBC (5 CP TL 5\) \+ Mandatory EUFT Ꞓ/WS Cost*** | ***Precedes Property in Pipeline II (Section 6; Xy'larra's CR 10 Comm Implant & CR 5 ID Chip auto-bought via WS 14).*** |
| ***1\. Property & Loadout*** | [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (Q-222) | ***Wealth Score, Credits, Crafting, Conjuration, Benefit*** | ***Equips Operators with weapons, armor (Cross-Domain Diminishing Returns DR & Force Field MP), gear, vehicles, and starships.*** |
| ***2\. Starting Wealth Score*** | [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit) (Q-223) | ***WS \= Occupation Base \+ Origin \+ Faction \+ TL \+ Vocation Bonus*** | ***Quantifies composite economic leverage, credit access, and auto-buy purchasing power.*** |
| ***3\. Golden Rule & Gap*** | [02 ECONOMY AND WEALTH](https://docs.google.com/document/d/1QJZfIGuVFVzw2VQ5wwwhynybbONCgKce6jNQRUpXSmQ/edit) (Q-250) | ***Auto-Buy if Item CR \<= WS; Gap \= Value(CR) \- Value(WS)*** | ***Eliminates bookkeeping for routine gear while pricing high-CR acquisitions via 10 \* 4 ^ (Base\_5\_CR / 5\) \+ Linear Micro-Modifiers.*** |
| ***4\. Financial Hierarchy*** | [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (Q-222) | ***WS 0 (Indebted, \-5 CP) to WS 80+ (Faction Ruler, 160 CP)*** | ***Maps Wealth Score tiers to CP investment, auto-buy limits, net worth, and lifestyle.*** |
| ***5\. Meta Capabilities*** | [4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit) (Q-241) | ***Awakened (3/2 CP) \+ Attune \+ 6 Disciplines (12 Foci) \+ Invocations*** | ***Unlocks Resonance channeling, Discipline Focus skills, Invocations (1 CP/Rank), and Essence pools.*** |

# ***PART II — COMPLETE UNABRIDGED PROFILES & RULES ENTRIES***

* **Pipeline Continuity Note (Augmentations \-\> Property):** The optional **Augmentations** step ([1.01.PipelineCapabilities](https://docs.google.com/document/d/1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw/edit) Section 6 and [2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) immediately precedes **Property**, requiring an EUFT Credit (Ꞓ) / Wealth Score (WS) hardware cost on all implants (**LAW-13**; Xy'larra's subdermal Comm Implant \[CR 10, 160 Ꞓ\] and ID Chip \[CR 5, 40 Ꞓ\] cost 0 CP, 0 Nodes, and 0 liquid Credits under her WS 14).

## ***1\. PROPERTY***

The **Property** stage of character creation in Tangent ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit)) involves equipping your character with the necessary tools, armaments, and belongings for their adventures:

* **Weapons:** Choose melee, ranged, ballistic, or energy weapons ([2.00.WeaponModifications](https://docs.google.com/document/d/1nKM_0GmJTmTvax8fqHlNyViCTyAKKMI_zH56f-kzafI/edit), [99.Tech.Weaponry.Catalog](https://docs.google.com/document/d/1bMO6g8-Jyk7hR2rxWc1OzUP6Q8XSAp7f4QN5w0P535g/edit)) that suit your character's combat style and preferences, considering skill proficiencies, available Wealth Score, and personal Technology Level.  
* **Armor:** Select protective clothing, tactical vests, battlesuits, or field generators ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) that provide adequate **Damage Resistance (DR)** without hindering movement or operational flexibility. *(Outer Force Fields absorb incoming hits via Field DR and **Matrix Points \[MP\]** first; worn garments in the same domain take only the single highest item DR, whereas distinct domains—Biological/Natural, Cybernetic/Subdermal, Metaphysical, and Wearable/Exosuit—stack via **Cross-Domain Diminishing Returns**: Effective Stacked DR \= Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5)), reduced by **Weapon Penetration** before **Stamina \[STA\] Base Toughness**).*  
* **Gear:** Acquire gear ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) that supports your character's occupation and lifestyle, including multi-devices, medkits, vocation kits, communication transceivers, and survival equipment.  
* **Mecha or Mounts:** Depending on the setting and background, Operators may access personal vehicles, walkers, mecha ([2.00.Mecha](https://docs.google.com/document/d/1nAG779rGcOpiszGQaJgPqsGPrO3uiCZ0sH4OXks0Dd0/edit)), starships ([2.00.Mecha.MilitaryAndAerospace](https://docs.google.com/document/d/1Hx4yQljPNxXI9hN9Yi21dXF07Lhi0eWCYlc_vU4nTbs/edit)), or biological mounts that facilitate travel and exploration.

Characters begin with simple possessions appropriate for their skills, abilities, background, and Tech Level. This includes basic personal items, clothing, and tools needed for applicable skills. A character from a low-tech background (TL 0–1) may only access simple tools and archaic weapons natively, while a character from a high-tech faction (TL 3–5) accesses advanced weaponry and equipment.  
If a character wants additional or special equipment, weapons, armor, mecha, or mounts, they have four canonical acquisition pathways ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) and [2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit)):

1. **Increase or Utilize Their Wealth Score (WS):** Use the **Golden Rule** (Item CR \<= WS costs 0 liquid Credits) or pay/finance the **Liquidity Gap** (Value\[Item CR\] \- Value\[WS\]) in liquid Credits.  
2. **Acquire the Benefit Feature (1–3 CP):** Grants institutional, factional, or hereditary access ([1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit)) to replaceable high-tier equipment, ranging from enhanced signature gear to a scout starship.  
3. **Crafting via the Productivity Engine:** Fabricate items using personal or ally crafting skills and raw materials (**50%** Pristine Material cost, or **10%** Scavenged Scrap requiring **5x** Item Credit Value in unrefined scrap mass).  
4. **Metaphysic Conjuration:** Use Metafocus arts ([4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit)) to conjure temporary or permanent items (temporary conjurations cost 0 CP and fade at the end of the scene or sooner; permanent conjured items kept on the character folio require CP purchase).

### ***WALKTHROUGH EXAMPLE: XY'LARRA (PROPERTY & LOADOUT)***

*As a diplomat and explorer, Xy'larra carries equipment tailored to her professional needs and nomadic lifestyle. Using her personal **Wealth Score (WS 14\)** for routine needs, she carries a secure long-range **Diplomatic Comm-Link (CR 10, 160 Ꞓ)**, wears a stylish **Light-Weave Armored Garment (CR 10, 160 Ꞓ)** for subtle protection, and wields a versatile **Morphic Multi-Device (CR 14, 480 Ꞓ)** for data analysis and field repairs (alongside her subdermal Comm Implant \[CR 10\] and ID Chip \[CR 5\]). Additionally, she spends **3 CP** out of her remaining **24 CP** customization budget on the **Benefit** Feature (**3 CP**) to secure institutional Enclave access to a sleek **Scout-Class Star Yacht** for her diplomatic missions and explorations.*

* **Xy'larra's WS 14 Verification Breakdown:***Representative Occupation Base (6) \+ Spacer Origin (+1) \+ Alterian Enclave Faction (+3) \+ Tech Level 3 (+2) \+ Vocation \[Ambassador\] Rank 5 Novice (+1) \+ 1 Associated Trained Trade Skill \[Diplomacy / Insight Rank 10\] (+1) \= **WS 14** (allowing auto-purchase of all personal items up to **CR 14 / 480 Credits** at 0 liquid Credit cost).*

## ***2\. DETERMINING STARTING WEALTH SCORE (WS)***

A character's economic leverage is quantified by their **Wealth Score (WS)** ([2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit))—a composite rating summing income, prestige, active indebtedness, credit standing, liquid savings, active investments, and social capital (one choice from each category below):

* **Composite Formula:** Starting Wealth Score (WS) \= Occupation Base \+ Origin Modifier \+ Faction Modifier \+ Tech Level Modifier \+ Practiced Vocation Skill Bonus (+ CP Wealth Tier / \- Poor Hindrance)

### ***A. OCCUPATION WEALTH BASE ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit))***

| *Occupation* | *Base WS* | *Occupation* | *Base WS* |
| :---- | :---- | :---- | :---- |
| ***Adept*** | ***4*** | ***Merchant*** | ***5*** |
| ***Agent*** | ***2*** | ***Representative*** | ***6*** |
| ***Builder*** | ***3*** | ***Scholar*** | ***3*** |
| ***Citizen*** | ***2*** | ***Scout*** | ***1*** |
| ***Criminal*** | ***4*** | ***Soldier*** | ***1*** |
| ***Drifter*** | ***1*** | ***Specialist*** | ***3*** |
| ***Entertainer*** | ***5*** | ***(13 Canonical Occupations)*** | ***(Base WS 1 to 6\)*** |

### ***B. ORIGIN WEALTH MODIFIERS ([1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit))***

| *Origin* | *WS Modifier* | *Origin* | *WS Modifier* |
| :---- | :---- | :---- | :---- |
| ***Agricultural*** | ***\+0*** | ***Industrial*** | ***\+2*** |
| ***Aquatic*** | ***\+1*** | ***Leisure*** | ***\+3*** |
| ***Colony*** | ***\+0*** | ***Militaristic*** | ***\+0*** |
| ***Enlightened*** | ***\+2*** | ***Research*** | ***\+2*** |
| ***Hostile*** | ***\+0*** | ***Spacer*** | ***\+1*** |
| ***Urban*** | ***\+1*** | ***Others / Custom*** | ***\+0 to \+3*** |

### ***C. FACTION WEALTH MODIFIERS ([1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit))***

| *Faction* | *WS Modifier* | *Faction* | *WS Modifier* |
| :---- | :---- | :---- | :---- |
| ***Alterian Enclave*** | ***\+3*** | ***Impyrium Dominion*** | ***\+3*** |
| ***Silvermoon*** | ***\+3*** | ***Radiant Impyrium*** | ***\+5*** |
| ***Draconian Order*** | ***\+3*** | ***Mekan Collective*** | ***\+6 (Special)*** |
| ***Kovian*** | ***\+3*** | ***Syndicate*** | ***\+4*** |
| ***Auluran*** | ***\+2*** | ***Outworlds / Independent*** | ***\+0*** |
| ***Kitin*** | ***\+2*** | ***Entari Combine*** | ***\+3*** |
| ***Ascendancy*** | ***\+4*** | ***Others / Minor Polities*** | ***\+0 to \+3*** |
| ***Coalition*** | ***\+0*** | ***—*** | ***—*** |
| ***Vajar*** | ***\+0*** | ***—*** | ***—*** |
| ***Dracon Dynasty*** | ***\+2*** | ***—*** | ***—*** |

### ***D. TECH LEVEL (TL) WEALTH MODIFIERS ([99\. TECHNOLOGY](https://docs.google.com/document/d/1Gl4Az3WPt2GOnOTxrm1lgWG-iMwW4ygkZFMbHEvw9UI/edit))***

| *Tech Level* | *Era* | *WS Modifier* |
| :---- | :---- | :---- |
| ***TL 0*** | ***Stone Age (Primitive)*** | ***\-4*** |
| ***TL 1*** | ***Metal Age (Industrial)*** | ***\-2*** |
| ***TL 2*** | ***Data Age (Digital)*** | ***\+0*** |
| ***TL 3*** | ***Space Age (Galactic Baseline)*** | ***\+2*** |
| ***TL 4*** | ***Stellar Age (Enhanced)*** | ***\+4*** |
| ***TL 5*** | ***Galactic Age (Advanced — Max Playable Operator Cap)*** | ***\+8*** |

### ***E. SKILL RANKS IN TRADE & VOCATIONS ([1.07.MENTAL.VOCATION](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit) & [1.07.MENTAL.KNOWLEDGE](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit))***

* **Primary Practiced Vocation Skill:** Grants **\+1 WS per 5-Rank Skill Stage** actively practiced to earn income across all six canonical skill tiers (**Novice Ranks 1–5** \= \+1 WS; **Trained Ranks 6–10** \= \+2 WS; **Expert Ranks 11–15** \= \+3 WS; **Master Ranks 16–20** \= \+4 WS; and with Vocation Specialization unlocking effective Ranks 21–30, **Grand Master Ranks 21–25** \= \+5 WS and **Pinnacle Ranks 26–30** \= \+6 WS).  
* **Associated Supporting Trade Skills (Rank 6+):** One additional supporting skill held at **Rank 6+ (Trained)** may be counted per Stage of the Primary Vocation skill, granting **\+1 WS per associated skill**.  
* **High-Value Profession Multipliers:** High-demand artistic baseline wealth flows through the Entertainer Occupation (Base WS 5\) and practiced Vocation (Celebrity, Artist, Courtesan) without duplicate 2x Expression WS inflation (LAW-15); **Medicine** practiced clinically as a Physician/Surgeon pays **double (2x)** (or **triple \[3x\]+** in high-scarcity sectors); commercial **Metafocus Discipline** services pay **double (2x)**; and **Piloting & Combat** contract trades pay **1x to 2x** depending on hazard.  
* **Trained Adjustments & Untrained Baseline:** Wealth bonuses apply to trained skills for which the character is compensated; menial or untrained workers receive the subsistence pay of their society's working/middle strata (WS 10 in a standard Space Age economy), reduced among impoverished worlds or lower castes.

## ***3\. THE GOLDEN RULE, LIQUIDITY GAP & FINANCIAL STATUS HIERARCHY***

* **The Golden Rule of Tangent Wealth:** A character may automatically purchase any legal, available personal-use item whose Crafting CR is equal to or less than their Wealth Score (**Purchase CR \<= WS**) without depleting liquid Credits or reducing their baseline Wealth Score.  
* **The Liquidity Gap & Cycle Debt Financing (Crafting CR \> WS):** When an item's Crafting CR exceeds the character's Wealth Score, **Liquidity Gap \= Value(Item CR) \- Value(Character WS)**, priced on the EUFT curve: **Value (Credits) \= 10 \* 4 ^ (Base\_5\_CR / 5\)** with **Linear Micro-Modifiers** (**\+1 CR \= x1.30**, **\+2 CR \= x1.75**, **\+3 CR \= x2.30**, **\+4 CR \= x3.00**, and **\-1 CR Flaw \= x0.75**). The buyer either pays the Liquidity Gap in liquid Credits or rolls a **Wealth Check (2d10 \+ WS vs. Item Crafting CR)** to finance the gap as **Cycle Debt** (incurring a **\-2 WS** Delinquent Debt penalty if unpaid at rollover; see [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)).

*(Note: For negative Wealth adjustments via the **Poor** Hindrance \[-4 / \-8 / \-12 WS for \+3 / \+6 / \+9 CP\], see [1.09.SocialAndBackground](https://docs.google.com/document/d/1-koWN5pdANHFYDpt3sAhD3BXo4lZWMq7PhQU-e5l3E0/edit)).*

| *Wealth Score (WS)* | *Financial Status* | *CP Cost* | *Auto-Buy Limit — Credits (Ꞓ)* | *Est. Net Worth — Credits (Ꞓ)* | *Lifestyle Description* |
| :---- | :---- | :---- | :---- | :---- | :---- |
| *0* | *Indebted* | *\-5 CP Flaw (Subject to \+10 CP Personal Cap)* | *0 Ꞓ* | *Negative* | *Debt slavery or prison. Zero assets; survival depends on others.* |
| *1 – 4* | *Impoverished* | *0 CP* | *13 – 30 Ꞓ* | *\< 500 Ꞓ* | *Homeless or squatter. Scavenges for food and scrap.* |
| *5 – 9* | *Struggling* | *2 CP* | *40 – 120 Ꞓ* | *\~2,000 Ꞓ* | *Shared room in a slum. Public transit; processed rations.* |
| *10 – 14* | *Middle Class* | *5 CP* | *160 – 480 Ꞓ* | *\~25,000 Ꞓ* | *Private apartment, steady wage, consumer vehicle.* |
| *15 – 19* | *Affluent* | *10 CP* | *640 – 1,920 Ꞓ* | *\~200,000 Ꞓ* | *High-end condo, quality personal vehicle, professional services.* |
| *20 – 29* | *Wealthy* | *20 CP* | *2,560 – 30,720 Ꞓ* | *\~5 Million Ꞓ* | *Large estate, servants, minor corporate investor.* |
| *30 – 39* | *Hegemon* | *35 CP* | *40,960 – 491,520 Ꞓ* | *\~100 Million Ꞓ* | *Skyscraper penthouse, owns small corporation, private shuttle.* |
| *40 – 49* | *Industrialist* | *50 CP* | *655,360 – 7,864,320 Ꞓ* | *\~2 Billion Ꞓ* | *Megacorp executive, owns Corvettes, influences planetary law.* |
| *50 – 59* | *Dynastic* | *70 CP* | *10,485,760 – 125,829,120 Ꞓ* | *\~50 Billion Ꞓ* | *Minor nobility or Megacorp CEO; owns stations and private fleets.* |
| *60 – 69* | *System Lord* | *95 CP* | *167,772,160 – 2,013,265,920 Ꞓ* | *\~500 Billion Ꞓ* | *Rules a solar system; funds colonization; owns Cruisers.* |
| *70 – 79* | *Sector Ruler* | *125 CP* | *2,684,354,560 – 32,212,254,720 Ꞓ* | *\~10 Trillion Ꞓ* | *Rules a star cluster; personal flagship is a Dreadnought.* |
| *80+* | *Faction Ruler* | *160 CP* | *42,949,672,960 Ꞓ+* | *\~1 Quadrillion Ꞓ* | *Sovereign Emperor; post-scarcity; builds Dyson-scale megastructures.* |

## ***4\. META (METAPHYSICAL CAPABILITIES)***

The **Meta** stage of character creation in Tangent ([4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit)) develops the metaphysical capabilities of Operators who wield arcane, psychic, divine, or primal phenomena channeled through the Resonance:

* **Awakened Feature (3 CP Standard / 2 CP Recommended):** Prerequisite for accessing Metaphysic Discipline skills ([1.08.DisciplineFeatures](https://docs.google.com/document/d/1hAHkjJhz7ROlK6A704qTUn_W-3nFtEqDi4VI7rxJY8s/edit)). The initial purchase unlocks **Attune** (the universal conduit activation skill) plus one chosen Discipline and its two Focus Skills; each subsequent purchase unlocks an additional Discipline.  
* **Discipline Focus Skills (1 CP per Rank; Starting Cap \= 2 x Personal ML):** Govern pattern-shaping across the six canonical Metaphysic Schools and their twelve Focus Skills. At character creation, a starting Operator's maximum Rank in any **Metafocus Discipline Focus Skill** equals **2 x Personal ML** (ML 1 \= Rank 2, ML 2 \= Rank 4, ML 3 \= Rank 6, ML 4 \= Rank 8, ML 5 \= Rank 10), whereas the universal **Attune** conduit skill is **exempt from the 2 x ML cap** (governed instead by the standard Rank 11 Creation Cap; see [4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit) Section 1.1):  
5. **Dimension (**[4.00.Dimension](https://docs.google.com/document/d/1yf96dNIA328BVldDGHuSzVd0gJ789iSjQJT9oCNRmGg/edit)**):***Summoning* and *Teleport*  
6. **Energy (**[4.00.Energy](https://docs.google.com/document/d/1WR41BEHeW9OG5SEILC89YNYMwAJi0QhTINHHhyXtBsk/edit)**):***Elemental* and *Force*  
7. **Entropy (**[4.00.Entropy](https://docs.google.com/document/d/1H7gHdN-YBSQ3Ur-Ex_9_C7Ru1uuCk3dGgTxkr5tmJ14/edit)**):***Chaos* and *Order*  
8. **Illusion (**[4.00.Illusion](https://docs.google.com/document/d/1RiBfbS8GmPC-bvM93JSr7irxyTbjVjSPIWWXkIlH9mc/edit)**):***Phantasm* and *Shadow*  
9. **Matter (**[4.00.Matter](https://docs.google.com/document/d/1rfSba79Vovc2D7CAe5PYsuL4IY0aFxEo07bDBf4mMKQ/edit)**):***Enhancement* and *Transmutation*  
10. **Mental (**[4.00.Mental](https://docs.google.com/document/d/1HjcBpX83gSPxpQHwMsAXhyf8v8q6w2zBq7dG39CqFd0/edit)**):***Projection* and *Sense*  
* **Codified Invocations (1 CP per Rank):** Specific repeatable metaphysical formulas within a chosen Discipline, representing spells, psionic techniques, or resonant manifestations. Learned as a **Specialization** within a Discipline Focus skill (allowing the caster to **Take 10** by default on the Discipline shaping check and adding Invocation Rank directly to Potency) or as a **Special Ability** Feature, costing **1 Character Point (CP)** per rank.  
* **Essence Pool:** Represents bio-spiritual conduit capacity: **Essence Pool \= STR \+ AGI \+ STA \+ INT \+ WIS \+ CHA \+ Attune Skill Rank** (scaling at **\+5 Essence per 1 CP** spent on direct pool upgrades).

### ***WALKTHROUGH EXAMPLE: XY'LARRA (META ALLOCATIONS & FINAL 153 / 153 CP SHEET SUMMARY)***

*Entering Section 4 with **21 CP remaining** (after spending 3 CP of her 24 CP Pipeline III carryover on **Benefit: Scout-Class Star Yacht** in Section 1), Xy'larra completes her Metaphysic repertoire across her three **Awakened** Disciplines (**Mental**, **Entropy**, and **Dimension**, all Arcane / Intellect \+3, with her **Personal ML 4** setting a **2 x ML \= Rank 8** starting cap on Discipline Focus skills while leaving **Attune** uncapped up to Rank 11):*

* ***Unlocked Metaphysic Conduit & Focus Skills:** Holds **Attune 7** (5 Species \+ 2 Faction) and **Mental (Sense) 8** (5 Species \+ 3 Faction, reaching her exact ML 4 Focus cap of Rank 8\) from Pipeline I, and invests **16 CP** across three additional Focus skills—**Dimension (Teleport) 6** (6 CP), **Entropy (Order) 5** (5 CP), and **Mental (Projection) 5** (5 CP).*  
* ***Codified Invocations (5 CP at 1 CP per Rank) & Essence Pool (18 Essence):** Invests her final **5 CP** into rote Invocations (enabling safe Take-10 Discipline shaping): **Telepathy 2** (2 CP, Mental: Projection), **Vital Sight 1** (1 CP, Entropy: Order), **Measure 1** (1 CP, Dimension: Teleport), and **Blink 1** (1 CP, Dimension: Teleport). Her **Essence Pool** equals **18** (STR 0 \+ AGI 2 \+ STA 1 \+ INT 3 \+ WIS 2 \+ CHA 3 \= 11 Attribute Sum, plus **Attune 7** \= **18 Essence**).*  
* ***Final 153 / 153 CP Operator Creation Ledger (150 CP Base \+ 3 CP Dependent \[Marla\]):** Custom Ability Scores **45 CP** (STR \+0, AGI \+2, STA \+1, INT \+3, WIS \+2, CHA \+3) \+ Alterian Standard Species Package **34 CP** (+20 Species SR, Awakened \[Mental\], Sleepless, Long-Lived, Minor Xeno Stigma) \+ Sociological Backgrounds **0 CP** (60 Background SR \+ 6 Free Traits) \+ Tech & Meta Level **10 CP** (Baseline TL 3 \[0 CP\] \+ High Meta ML 4 \[10 CP\]) \+ Vitality & Health Pools **6 CP** (45 Vitality / 45 Health, Base Toughness 1, Stability 6\) \+ Features **12 CP** (Attractive \[3 CP\], Educated \[2 CP\], Awakened: Entropy \[2 CP\], Awakened: Dimension \[2 CP\], Benefit: Scout-Class Star Yacht \[3 CP\]) \+ Custom Skills **25 CP** (105 Skill Ranks prior to Meta customization; **121 total Skill Ranks** including Teleport 6, Order 5, Projection 5\) \+ Civilian Augmentations **0 CP** (Comm Implant CR 10 & ID Chip CR 5 via **WS 14**) \+ Metaphysic Focus & Invocations **21 CP** (16 CP Focus Skills \+ 5 CP Invocations) \= **153 / 153 CP**.*

Character creation in Tangent is designed to be modular and flexible, and these pipeline steps adapt seamlessly to your Operator concept and the Architect's campaign guidelines.
