---
id: "doc-operator-1-01-pipelinecapabilities"
name: "1.01 Pipeline II: Capabilities & Loadout"
fileName: "1.01.PipelineCapabilities.md"
relPath: "operator/character_creation/1.01.PipelineCapabilities.md"
driveDocId: "1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw"
isMasterDoc: false
masterDocId: "doc-operator-1-01-character-creation"
category: "operator_rule"
parent: "doc-operator-1-01-character-creation"
order: 6
perspective: "operator"
entry_type: "Character Creation Rule"
tl: 3
ml: 0
cost: 0
tags: ["operator","core-rules","modular-rule","character_creation","1.01.pipelinecapabilities","mechanics"]
updatedAt: "2026-12-20T11:03:23.193Z"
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



# ***1.01.02 CHARACTER CREATION PIPELINE II***

## ***CAPABILITIES, VITALITY & LOADOUT (1.01.PIPELINECAPABILITIES)***

* **Queue ID & Roster Tag:** Q-006 \| \[CORE MODULE — CLEAN EDITION\]  
* **Compendium Location:** [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3) / [operator/](https://drive.google.com/drive/folders/109K_I7o5DR2hs828GwaiDMdxCcEPpr0m) / [character\_creation/](https://drive.google.com/drive/folders/1BHoc07oUDNnTeNg_Ij-y2Mu9cPZahDia) (310 Active Compendium Modules \| 83 Playable Species \+ 12 Lineage Hubs \| 100 Optional 80-CP Suggested Archetypes)  
* **Parent Chapter Hub & Baseline Authority:** [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (Q-004) \| [1.01.PipelineIdentity](https://docs.google.com/document/d/1VbbE0iTE7svdiHpk3NFC4kKhHbUR_bgrzj81L9qWA3w/edit) (Q-005) \| [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (Q-001) \| [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit)  
* **Focus Statement:** Step-by-step Operator creation rules for **Technology & Metafocus Levels (Baseline TL 3 & ML 3, Max Playable Cap TL 5 & ML 5\)**, **Dual-Track Vitality vs. Health & Synthetic Structure (SP) Pools (Base 30 / 60 SP, \+5/CP, Zero Stamina Scaling)**, **Personal Hindrances (+10 CP Cap)**, **Recommended Features (3 CP / 2 CP)**, **Skills (1 CP per Rank, Creation Cap Rank 11\)**, and **Augmentations (LAW-13 Straight CP \+ Mandatory Credit/Wealth Cost)**, complete with the Xy'larra capabilities walkthrough.

# ***OVERVIEW & MECHANICAL AUTHORITY BLOCK***

Every rule, formula, and character creation procedure in **Volume I: The Operator's Manual** ([operator/](https://drive.google.com/drive/folders/109K_I7o5DR2hs828GwaiDMdxCcEPpr0m)) is governed by these canonical mechanical invariants:

* **Core Resolution Roll & Combat Ties:** 2d10 \+ Skill Rank \+ Attribute Modifier \+ Situational Modifiers vs. Challenge Rating (CR). Unopposed checks meet-or-beat static CR; in opposed combat rolls, **Defender Wins All Ties** (attacker must strictly exceed Defense).  
* **Advantage & Disadvantage:** Roll \+1d10 per stack of Advantage (keep the highest 2 dice) or Disadvantage (keep the lowest 2 dice). Opposing stacks cancel 1-for-1.  
* **Critical Hit Resolution (Natural 20 or expanded threat range 19, 18 on 2d10):** Rolled Dice \+ 10 (20 becomes 30, 19 becomes 29, 18 becomes 28\) \+ 2x Base Weapon Damage Dice \+ Static Modifiers \+ Weapon/Elemental Critical Effect & Hit Location Impediment (there is **NO Vitality-to-Health bypass**: lethal weapon attacks already strike Health directly, whereas non-lethal stun/subdual crits strike Vitality).  
* **Fumble Resolution (Natural 2 or expanded fumble range 3, 4 on 2d10):** Replaces rolled dice with a flat \-10 (Base Score \- 10\) \+ Situational Complication.  
* **Character Point (CP) Economy (150 CP Starting Budget):** Starting Operators receive **150 Character Points (CP)**, allocated either via 150-CP Concept-Driven Free-Build or optionally guided by an **80-CP Suggested Archetype Guidance Package** ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit): Primary Attribute at \+3 \= 15 CP; Secondary Attribute at \+2 \= 10 CP; 4 Essential Skills at Rank 6 \= 24 CP; 6 Supporting Skills at Rank 3 \= 18 CP; 2 Signature Traits at 1 CP each \+ 3 Recommended Core Features at 9 CP, or 6 CP discounted with 3 CP flex \= 13 CP) plus **70-CP Customization (LAW-58)**.  
* **Symmetrical 3-Pillar Sociological Background Allocations (0 CP Baseline):** [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit), [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit), and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) each grant **20 Skill Ranks (20 SR) \+ 2 Free Traits \+ Recommended Features discount eligibility** (-1 CP discount: 2 CP instead of 3 CP Standard, minimum 1 CP, covering several curated features or a feature group), totaling **60 Background Skill Ranks \+ 6 Free Background Traits** at 0 CP (Extra Traits \= 1 CP each).  
* **Universal 1-for-1 CP Pricing, Advancement (AP) & Personal TL / ML Cap:** \+5 CP per \+1 Attribute, \-5 CP refund per \-1 Attribute penalty, 1 CP per 1 Base Skill Rank (Ranks 0–20, Creation Cap Rank 11), 1 CP per 1 Specialization Rank (Ranks 1–10 at Base 6+, unlocking Ranks 21–30), and **\+1 Skill Check or Specific Save Modifier \= 1 CP** across Operators, all 83 Species, Companions, Bestiary, and Cosmic Entities. Post-creation advancement uses **Award Points (AP)** exclusively (1 AP \= 1 CP; Force Field shields use **Matrix Points (MP)**, and weapon armor-piercing uses **Weapon Penetration**). Personal Tech and Metafocus Levels default to **Baseline TL 3 & Baseline ML 3** (+10 CP per \+1 up to **Maximum Playable Operator TL 5 & ML 5 at \+20 CP**; **Non-Player TL 6 Progenitor / ML 6 Cosmic plot-device/artifact tiers; \+10 CP downgrade refund per \-1 step below 3, 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34**).  
* **Dual-Track Vitality vs. Health, Synthetic Structure (SP) Repair, Force Field MP & Cross-Domain Armor Stacking:** Biological characters start with **Base 30 Vitality** (non-lethal endurance and buildup, overflowing to Health **only at 0 Vitality**; **Rapid Recovery:** 10 \+ STA \[min 5\] Light Rest or 100% Full Rest) and **Base 30 Health** (direct lethal weapon and high-trauma tolerance; **Slow Recovery:** 0 Light Rest or 5 \+ STA \[min 1\] Full Rest, doubled 2x under CR 15 Medicine Long-Term Care). Synthetics ([1.03.Synthetics](https://docs.google.com/document/d/16gwxtuBDsZEc0shPDl3mYRCxnyCvQMNxTxgly2alNQo/edit)) and Constructs combine both into **Base 60 Structure Points (SP)** (restoring SP requires **Structure Repair** via [1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit) at **Vocation (Engineer) Rank 6+** and comparable TL and ML equipment against **Base CR \= 15 \+ Structure Damage Taken to Target Area**). All pools scale strictly at **\+5 points per 1 CP** spent (Suggested Max: 60 each or 120 SP; **NEVER scaled by Stamina**). Incoming damage resolves across (1) Outer Force Field (Field DR into **Matrix Points (MP)**), (2) **Cross-Domain Diminishing Returns Armor Stacking** (Effective Stacked DR \= Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5))) minus **Weapon Penetration**, and (3) **Stamina (STA) Base Toughness** down to a 0 damage floor.  
* **Personal Hindrance Cap (+10 CP Maximum) & Mandatory Augmentation Credit Cost (LAW-13):** Personal character Hindrances ([1.09 HINDRANCES](https://docs.google.com/document/d/1jK0tndd2EEV4XZRosTg6Ke2QPzlkhvxUHAuz2rxrVU8/edit)) grant at most **\+10 CP** during creation (**innate Species disadvantages, Non-Attribute \= \-25 CP, Stigmas, and voluntary personal TL/ML downgrade refunds per LAW-34 are 100% exempt**). Per **LAW-13**, all augmentations ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) carry straight CP costs (0 CP civilian; 2 CP standard, 1 CP sub-option/TL 5, 10 CP FBC or 5 CP TL 5\) **and a mandatory EUFT Credit (Ꞓ) / Wealth Score (WS) hardware cost** whether paid or indebted.

# ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE***

| Pipeline Stage | Canonical Reference | Core Cost / Allocation Formula | Primary Mechanical Function |
| :---- | :---- | :---- | :---- |
| 1\. Technology & Metafocus Level | [99\. TECHNOLOGY](https://docs.google.com/document/d/1Gl4Az3WPt2GOnOTxrm1lgWG-iMwW4ygkZFMbHEvw9UI/edit) (Q-278) & [99.Tech.Levels](https://docs.google.com/document/d/1iGB8dn1aF7DOEt-Ta55gfS7MlWBOc_F7RRBK5yeM3NU/edit) (Q-279) | Baseline TL 3 & ML 3 \= 0 CP (+10 CP per \+1 up to Max Operator TL 5 / ML 5; \+10 CP downgrade refund per \-1, 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34) | Sets Tech Wealth Modifier (-4 to \+8 WS), Limited Skill gates (TL 0–2), Civilizational/NPC Education Benchmarks (+10 to \+50 SR), and personal TL/ML gear and Metaphysic access (Non-Player TL 6 Progenitor / ML 6 Cosmic plot-device tiers). |
| 2\. Vitality, Health & SP | [1.01.VitalityHealthStructure](https://docs.google.com/document/d/1Lc0Ss-SZLnwu29d23cx89NXtzux5YLjzxdU0ONnRS5Q/edit) (Q-010) | Base 30 Vitality / Base 30 Health (Base 60 SP Synthetics) \+ 5 points per 1 CP | Establishes Dual-Track non-lethal buildup (Vitality) vs. direct lethal trauma (Health) capacities and Synthetic Structure (Suggested Max 60 each or 120 SP; NEVER scaled by Stamina). |
| 3\. Hindrances | [1.09 HINDRANCES](https://docs.google.com/document/d/1jK0tndd2EEV4XZRosTg6Ke2QPzlkhvxUHAuz2rxrVU8/edit) (Q-217) | Up to \+10 CP maximum from personal Hindrances | Grants bonus customization CP for personal flaws; innate Species disadvantages (Non-Attribute \= \-25 CP), Stigmas, and voluntary personal TL/ML downgrade refunds (LAW-34) are 100% exempt from the \+10 CP cap. |
| 4\. Features | [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) (Q-206) | 3 CP Standard; 2 CP Recommended (1 CP minimum) | Unlocks combat maneuvers, skill masteries, Karma blessings, and Metaphysic awakenings (+1 Check/Save Mod \= 1 CP). |
| 5\. Skills | [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit) (Q-185) | 1 CP per 1 Base or Specialization Rank | Allocates ranks across Physical, Mental, Social, Discipline (Metaphysic), and Combat categories (Creation Cap: Rank 11; Recommended Limit: Rank 6). |
| 6\. Augmentations | [2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit) (Q-229) | 0 CP / 0 Nodes (Civilian); 2 CP Standard / 1 CP Sub-Option or TL 5 / 10 CP FBC (5 CP TL 5\) \+ Mandatory EUFT Ꞓ/WS Cost | Installs civilian utility implants or invasive cybernetic, bioware, and meta-tech systems across a 200-Node humanoid chassis with mandatory EUFT Credit/Wealth hardware pricing. |

# ***PART II — COMPLETE UNABRIDGED PROFILES & RULES ENTRIES***

## ***1\. TECHNOLOGY LEVEL***

The **Technology Level (TL)** stage of character creation in Tangent ([99\. TECHNOLOGY](https://docs.google.com/document/d/1Gl4Az3WPt2GOnOTxrm1lgWG-iMwW4ygkZFMbHEvw9UI/edit) and [99.Tech.Levels](https://docs.google.com/document/d/1iGB8dn1aF7DOEt-Ta55gfS7MlWBOc_F7RRBK5yeM3NU/edit)) determines an Operator's personal technological baseline alongside their parallel **Metafocus Level (ML)**:

* **Personal TL & ML Baseline (3), \+/-10 CP Shifts & Maximum Operator Cap (5):** Standard starting Operators default to **Baseline TL 3 (Space Age)** and **Baseline ML 3 (Standard Resonance Integration)** at **0 CP**. Increasing personal TL (High Tech) or ML (High Meta) costs **\+10 CP per \+1 level** up to a **Maximum Playable Operator Cap of TL 5 and ML 5** (+10 CP for TL 4 or ML 4; \+20 CP maximum for TL 5 or ML 5). Anything from **Non-Player TL 6 Progenitor or ML 6 Cosmic** represents hyper-experimental, theoretical, ancient precursor artifact, or cosmic plot-device phenomena—incomprehensible, unstable, and dangerous, with strictly limited Operator use, access, or possession. Reducing personal TL (Technologically Impaired / Low Tech in [1.09 HINDRANCES](https://docs.google.com/document/d/1jK0tndd2EEV4XZRosTg6Ke2QPzlkhvxUHAuz2rxrVU8/edit)) or ML (Metaphysically Impaired / Low Meta) below 3 **refunds \+10 CP per \-1 level (-1 \= \+10 CP, \-2 \= \+20 CP, \-3 \= \+30 CP; 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34;** strictly distinct from **EUFT Hardware TL Shift \= \+/-5 Crafting CR per 1 TL** in [99.Tech.Equipment.Framework](https://docs.google.com/document/d/1_Al-m81YEiUeUvSIFXJ2Uqj8_yj59oigZZPIBuenJ2M/edit)).  
* **60-SR Operator Background Baseline vs. Civilizational Education Benchmarks:** Playable Operators already receive their 0-CP educational foundation through the **60-SR 3-Pillar Sociological Background** (20 Faction \+ 20 Origin \+ 20 Occupation), so personal TL governs **Tech Wealth Modifier (-4 to \+8 WS)**, **Hardware/Augmentation Era Access**, and **Limited Skill gates (TL 0–2)** without double-granting free Operator skill ranks (preserving 1-for-1 CP balance on TL 4 and TL 5). Meanwhile, the **Civilizational Education Benchmark (+10 SR at TL 0 to \+50 SR at TL 5\)** calibrates planetary and NPC societal baselines in [99\. TECHNOLOGY](https://docs.google.com/document/d/1Gl4Az3WPt2GOnOTxrm1lgWG-iMwW4ygkZFMbHEvw9UI/edit) and [99.Tech.Levels](https://docs.google.com/document/d/1iGB8dn1aF7DOEt-Ta55gfS7MlWBOc_F7RRBK5yeM3NU/edit).  
* **Wealth Bonus:** Technology level provides a **Wealth Score (WS)** modifier (-4 WS at TL 0 up to \+8 WS at TL 5), representing access to economic infrastructure and credit markets.  
* **Equipment, Augmentations & Skill Access:** Equipment, augmentations, and advanced technical skills (Knowledge \[Computers\], Piloting \[Starship\], or advanced Technology) are gated by personal TL unless bridged via the High Tech shift or Technologist feature.

| Tech Level | Era | Personal CP Cost / Hindrance | Civilizational Education Benchmark & Skill Access | Wealth Modifier |
| :---- | :---- | :---- | :---- | :---- |
| TL 0 | Stone Age (Primitive) | \+30 CP Downgrade Refund (100% Cap-Exempt per LAW-34) | \+10 SR NPC Benchmark (5x+2; Limited Skills — Piloting & Knowledge \[Physics\] permitted at TL 0 per Ruling 9; no digital Computers or high-tech Engineering) | \-4 WS |
| TL 1 | Metal Age (Industrial) | \+20 CP Downgrade Refund (100% Cap-Exempt per LAW-34) | \+10 SR NPC Benchmark (5x+2; Limited Skills — Vocation \[Demolitionist\] unlocked at TL 1; no digital Computers, spaceflight Piloting, or energy shields) | \-2 WS |
| TL 2 | Data Age (Digital) | \+10 CP Downgrade Refund (100% Cap-Exempt per LAW-34) | \+20 SR NPC Benchmark (10x+2; Modern Digital & Orbital Access, Limited FTL/Picotech) | \+0 WS |
| TL 3 | Space Age (Galactic Baseline) | 0 CP | \+30 SR NPC Benchmark (10x+3; Unrestricted Spacefaring Operator Skill Access) | \+2 WS |
| TL 4 | Stellar Age (Enhanced) | \+10 CP | \+40 SR NPC Benchmark (10x+4; High Galactic Picotech, Grav-Plating & Independent Tangent FTL Access) | \+4 WS |
| TL 5 | Galactic Age (Advanced — Max Playable Operator Cap) | \+20 CP | \+50 SR NPC Benchmark (10x+5; Singularity Polymatter, Holophotonics & Half-CP Augmentation Access) | \+8 WS |

### ***WALKTHROUGH EXAMPLE: XY'LARRA (TECHNOLOGY & METAFOCUS LEVEL)***

*Being an Alterian from the [**Alterian Enclave**](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit), Xy'larra blends futuristic Space Age tools with high arcane science. She remains at **Baseline Tech Level 3** (**0 CP**, **\+2 WS**, unrestricted Spacefaring skill access) and invests **10 CP** in the **High Meta** shift to adopt her Enclave's **Meta Level 4** (Arcane Enhancements focus above Baseline ML 3), granting personal mastery and access to advanced ML 4 resonant harmonics and meta-tech.*

## ***2\. VITALITY, HEALTH & STRUCTURE POOLS (ZERO STAMINA SCALING)***

Every biological character tracks two distinct, non-interchangeable capacities—**Vitality** (non-lethal endurance and cumulative buildup tolerance) and **Health** (direct lethal trauma tolerance)—while Synthetics ([1.03.Synthetics](https://docs.google.com/document/d/16gwxtuBDsZEc0shPDl3mYRCxnyCvQMNxTxgly2alNQo/edit)), Constructs, Oozes, and Undead combine both into a single **Structure Points (SP)** pool ([1.01.VitalityHealthStructure](https://docs.google.com/document/d/1Lc0Ss-SZLnwu29d23cx89NXtzux5YLjzxdU0ONnRS5Q/edit), [1.01.RestAndDying](https://docs.google.com/document/d/1LJBq1SH3t6UBCiYZ9r_GcCZN1oq9KXhQk885HOpuZbA/edit)):

* **Vitality (Base 30 at 0 CP):** Non-lethal endurance and buildup capacity—absorbs stun/subdual blows, exhaustion, fatigue, infections, diseases, non-lethal toxins, environmental stress, metaphysical channeling strain, Essence Overchannel Burn (2 Vitality per 1 Essence past 0 per LAW-54), and 50% of mitigated Concussive shockwaves. Overflows into Health **only when Vitality reaches 0**. **Rapid Recovery:** Restores **10 \+ STA (minimum 5\)** per 15–30 min **Light Rest** (up to 4/day, or 1 KP Second Wind) and **100%** per 6–8 hr **Full Rest**.  
* **Health (Base 30 at 0 CP):** Direct lethal trauma capacity—depleted directly by lethal weapon damage, severe injuries, ongoing Bleed, 50% of Concussive impacts, and 0 Vitality overflow (never buffered by Vitality first). **Slow Recovery:** Restores **0** on Light Rest and **5 \+ STA (minimum 1\)** per 6–8 hr **Full Rest** (2x natural recovery under CR 15 Medicine Long-Term Care).  
* **Structure (Base 60 SP at 0 CP — Synthetics & Constructs):** Combines Vitality and Health (50% SP mechanical impairment; 0 SP incapacitated or destroyed). Synthetics refresh energy via Light Rest without sleeping, whereas restoring physical SP damage requires **Structure Repair** via [1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit) at **Vocation (Engineer) Rank 6+ (Trained)** and **equipment/tools of the comparable Tech Level (TL) and, where applicable, Metafocus Level (ML) of the Synthetic** against **Base Repair CR \= 15 \+ Structure Damage Taken to Target Area**.  
* **CP Pool Progression (+5 Points per 1 CP):** Spend **1 CP** to increase **Vitality by \+5**, **Health by \+5**, or **Structure by \+5 SP** (**Suggested Starting Maximum:** **60 Vitality** and **60 Health** \[6 CP each\], or **120 SP** \[12 CP\]).  
* **Zero Stamina Scaling, 3-Step Mitigation & Mortality State:** **Stamina (STA)** **never** increases Vitality, Health, or Structure pools. Incoming damage resolves across (1) Outer Force Field (Field DR into **Matrix Points (MP)**), (2) **Cross-Domain Diminishing Returns Armor Stacking** (Effective Stacked DR \= Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5)) across Biological, Cybernetic/Subdermal, Metaphysical, and Wearable/Exosuit domains; same-domain worn garments non-stacking) minus **Weapon Penetration**, and (3) **Stamina (STA) Base Toughness** down to a 0 minimum damage floor. At 0 Health, characters enter the **Mortality State** with **Stability Points \= STA \+ 5** (WIS \+ 5 non-corporeal), rolling an escalating **Fortitude Stabilization Save (CR 10 \+ 1 per dying round; failure \= \-1 Stability, success by 5+ self-stabilizes; external aid \= CR 15 Medicine)** and dying at 0 Stability or upon taking a **single hit dealing damage \>= Stamina Score while at 0 Health** (revivification incurs **\-5 Award Points (AP) Debt** and resets Karma to 0).

### ***WALKTHROUGH EXAMPLE: XY'LARRA (VITALITY & HEALTH POOLS)***

*To endure rigorous frontier expeditions and diplomatic hazards beyond her baseline 30 Vitality and 30 Health, Xy'larra invests **3 CP** to increase her **Vitality by \+15** (to **45 Vitality**) and **3 CP** to increase her **Health by \+15** (to **45 Health**) for **6 CP total**. Combined with her **Stamina \+1** (purchased in* [1.01.PipelineIdentity](https://docs.google.com/document/d/1VbbE0iTE7svdiHpk3NFC4kKhHbUR_bgrzj81L9qWA3w/edit)*), she has **Base Toughness 1**, **Stability Points 6** (STA 1 \+ 5), **Light Rest Vitality Recovery of 11** (10 \+ 1), and **Full Rest Health Recovery of 6** (5 \+ 1).*

## ***3\. HINDRANCES***

Players have the option to select **Hindrances** ([1.09 HINDRANCES](https://docs.google.com/document/d/1jK0tndd2EEV4XZRosTg6Ke2QPzlkhvxUHAuz2rxrVU8/edit)) for their characters, such as quirks, flaws, obligations, or disabilities. These Hindrances add depth and realism to the character, making them more relatable and nuanced. However, they also come with drawbacks that can hinder the character's abilities or create challenges in certain situations. In exchange for taking on these Hindrances, players are rewarded with additional **Character Points (CP)** that can be used to purchase other aspects of their character, such as skills, features, or equipment:

* **Personal Hindrance Cap (+10 CP Maximum):** A character may gain a maximum of **\+10 CP** from personal Hindrances during character creation. Players may take additional flaws for narrative roleplay, but cannot gain more than \+10 CP from them.  
* **Species-Level, Non-Attribute & Stigma Exemption:** Innate species-level disadvantages (including **Non-Attribute \= \-25 CP** per missing attribute on Constructs and Cosmic Entities), Xeno or Augmentation Stigmas, and voluntary personal TL/ML downgrade refunds (+10 CP per \-1 step below TL 3 / ML 3 per LAW-34) are accounted for within the Species or Augmentation package and **do not count toward the \+10 CP personal Hindrance limit**.

### ***WALKTHROUGH EXAMPLE: XY'LARRA (HINDRANCES)***

*Although she did not have a destitute background, during her travels Xy'larra has gained a **Dependent**—Marla, a young cousin for whom she is responsible, who happens to be somewhat capable, granting **\+3 CP** to add to Xy'larra's customization budget (a less capable dependent would garner more points, up to the \+10 CP personal Hindrance cap). Marla may evolve into the Companion feature or an entirely separate character in time, but for now she is an Alterian teenager traveling aboard ship with all the narrative implications of that responsibility.*

## ***4\. FEATURES***

The **Features** stage of character creation in Tangent ([1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit)) allows you to further customize your character by selecting features that enhance their capabilities. These features can represent a wide range of abilities, from innate talents and learned techniques to technological or metaphysical enhancements:

* **CP Cost (3 CP Standard / 2 CP Recommended):** The default cost for a feature is **3 Character Points (CP)**, reduced by **1 CP** (to **2 CP**, with a minimum cost of **1 CP** after all reductions) if the feature is listed as a **Recommended Feature** by the character's species, origin, faction, occupation, or archetype (+1 Skill Check or Specific Save Modifier is valued at **1 CP** in feature and trait design).  
* **Variety of Options:** Features provide a wide variety of options, such as increased resilience, improved skills or specializations, Karma blessings, combat maneuvers, or unique abilities that set the character apart.  
* **Strategic Choices:** Choosing features requires careful consideration, as players balance the benefits of each feature against its CP cost and its relevance to the character's overall concept and playstyle.

### ***WALKTHROUGH EXAMPLE: XY'LARRA (FEATURES)***

*In addition to her innate Alterian heritage features (**Awakened \[Arcane, Intellect — Mental Discipline\]**, **Sleepless**, and **Long-Lived**), Xy'larra selects features from her **150 CP** budget to focus and expand on her diplomatic explorer concept. Standard features cost **3 CP**, reduced by **1 CP** (to **2 CP**, minimum **1 CP**) when listed as a **Recommended Feature** by her Species ([**1.03.Aeld.Alterian (Celestine)**](https://docs.google.com/document/d/1mb92HVgtL3Ssl_gdeRhdQ7AblfDp20NZDhKM1UFqEsI/edit)), Faction ([**1.04.AeldProvidence.AlterianEnclave**](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit)), Origin ([**1.05.Spacer**](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit) / [**1.05.Enlightened**](https://docs.google.com/document/d/1rnIDic4jWECUW5ffeUGOZX0VRwGMHEWf-4pxlUD6Csg/edit)), Occupation ([**1.06.Representative**](https://docs.google.com/document/d/18Th6c3uUK3GgElYQzU868Dfb7dGZlJufGZ9dAI0XBf0/edit), recommending **Skill Features**), or Archetype. Her foundational Features include:*

* ***Attractive (3 CP Standard General Feature):** \+2 appearance bonus to applicable social checks.*  
* ***Educated (2 CP Recommended Skill Feature):** \+2 trained bonus to **Academics** and \+1 trained bonus to all **Knowledge** checks (discounted via Representative Skill Features and Alterian Enclave).*  
* ***Awakened x3 (Innate Mental \+ 2 Additional Disciplines at 2 CP Each \= 4 CP):** Her innate Alterian **Awakened** opens **Attune** and **Mental** (Projection, Sense), and she purchases **Awakened** twice more at the **2 CP** Alterian Enclave Recommended rate to unlock the **Entropy** (Chaos, Order) and **Dimension** (Summoning, Teleport) Disciplines.*

## ***5\. SKILLS***

The **Skills** stage of character creation in Tangent ([1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)) involves allocating Character Points (CP) to enhance your character's competencies across the **the 88-Skill / 94-Foci-Expanded Track Canonical Roster**. Each Base Skill Rank costs a straight **1 CP** (1 CP \= 1 Skill Rank, Ranks 0–20, zero package discount; **Character Creation Cap \= Rank 11 \[Expert\]**, Recommended Creation Limit \= Rank 6 \[Trained\]), and each **Specialization Rank** costs **1 CP** (Ranks 1–10 at Base Skill Rank 6+, unlocking effective Ranks 21–30 after acquiring the Skill Specialization feature). Skills are organized into five canonical groups:

* **1\. Physical (4 Skills):** Govern physical coordination, movement, and vehicular control—*Acrobatics (incl. Escapology), Athletics, Piloting (vehicles, starships, mecha, and mounts),* and *Stealth*.  
* **2\. Mental (50 Skills):** Pertain to analysis, situational awareness, scholarly disciplines, and technical trades—**Core Mental (4)** (*Academics, Alertness, Medicine, Technology*), **19 Knowledge Skills** (*Appraisal, Business, Computers, Culture, History, Investigation, Language, Logistics, Metaphysics, Nature, Navigation, Nobility, Physics, Religion, Sabotage, Science, Survival, Tactics,* and *Trade* per [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit)), and **27 Vocation Skills** (including *Administrator, Alchemist, Ambassador, Architect, Armorer, Artificer, Broker, Constable, Demolitionist, Electrician, Engineer, Handler, Mechanic, Researcher, Salvager, Soldier, Transporter, Weaponsmith*).  
* **3\. Social (19 Skills):** Focus on interpersonal influence and performance—**7 Manipulation skills** (*Barter, Bluff, Diplomacy, Insight, Intimidate, Leadership, Streetwise*) and **12 Expression skills** (*Acting, Comedy, Dancing, Disguise, Keyboard, Legerdemain, Oratory, Percussion, Singing, String, Style, Wind*).  
* **4\. Discipline / Metaphysic (7 Skills / 13 Foci-Expanded Tracks):** Govern Resonance channeling—**Attune** (universal Metaphysic activation skill) plus the **6 Disciplines / 12 Focus Skills** (*Dimension: Summoning, Teleport*; *Energy: Elemental, Force*; *Entropy: Chaos, Order*; *Illusion: Phantasm, Shadow*; *Matter: Enhancement, Transmutation*; *Mental: Projection, Sense*).  
* **5\. Combat (8 Skills):** Determine offensive and defensive battlefield proficiency—*Defense, Unarmed, Melee, Ranged, Ballistic, Heavy Weapons, Energy,* and *Heavy Energy*.

### ***WALKTHROUGH EXAMPLE: XY'LARRA (CUSTOM SKILL PURCHASES & COMPILED SKILLS)***

*Xy'larra enters the Skills customization stage with **80 Skill Ranks** already established (**20 Species SR** from her 34 CP Alterian package \+ **60 Background SR** at 0 CP across Alterian Enclave, Spacer, and Representative). To round out her Explorative Ambassador profile, she spends **25 CP** from her customization budget on **25 additional Skill Ranks** (**Alertness 5** \[5 CP\], **Unarmed 5** \[5 CP\], **\+5 Academics** \[5 CP\], **\+5 Bluff** \[5 CP\], and **\+5 Diplomacy** \[5 CP\]), giving her **105 total Skill Ranks** (all within the Rank 11 Creation Cap):*

* ***Piloting:** 5 (Origin)*  
* ***Alertness:** 5 (5 CP Custom)*  
* ***Academics:** 10 (5 Faction \+ 5 CP Custom)*  
* ***Knowledge (Metaphysics):** 5 (Species)*  
* ***Knowledge (Culture):** 5 (Faction)*  
* ***Knowledge (History):** 5 (Species)*  
* ***Knowledge (Navigation):** 5 (Origin)*  
* ***Vocation (Ambassador):** 5 (Faction)*  
* ***Insight:** 10 (Occupation)*  
* ***Bluff:** 10 (5 Occupation \+ 5 CP Custom)*  
* ***Diplomacy:** 10 (5 Occupation \+ 5 CP Custom)*  
* ***Defense:** 5 (Origin)*  
* ***Melee:** 5 (Origin)*  
* ***Unarmed:** 5 (5 CP Custom)*  
* ***Attune:** 7 (5 Species \+ 2 Faction — Metaphysic Activation Skill, exempt from 2 x ML cap)*  
* ***Mental (Sense):** 8 (5 Species \+ 3 Faction — Mental Discipline Focus Skill, matching her 2 x ML \= Rank 8 cap at ML 4\)*

## ***6\. AUGMENTATIONS***

The **Augmentations** stage of character creation in Tangent ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit) and [2.00.Augmentations.AdvancedAndFBC](https://docs.google.com/document/d/1kxyU_WkbUjv6UDZNVXTBNN9U1J2KwqYE-7FEpieaFnk/edit)) is optional and allows players to enhance their characters with cybernetic, biological, or metaphysical modifications:

* **Mandatory EUFT Credit (Ꞓ) / Wealth Score (WS) Cost (LAW-13):** Every augmentation—whether a 0-CP commonplace civilian implant or an invasive cybernetic, bioware, or meta-tech system—is physical or resonant hardware governed by [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) and **must carry an EUFT Credit (Ꞓ) / Wealth Score (WS) cost**, whether covered via WS auto-buy (Item CR \<= WS), paid in liquid Credits via the Liquidity Gap, or financed through debt or factional sponsorship (such as the Indebted Hindrance).  
* **Commonplace / Civilian Utility Implants (0 CP, 0 Nodes, 0 Stigma):** Minor, non-invasive TL 3+ convenienceware (such as a subdermal Comm Implant \[CR 10\], ID Chip \[CR 5\], Body Monitor, or Nano Groomers) costs **0 CP**, occupies **0 Nodes**, and triggers **0 Augmentation Stigma**, requiring only its EUFT WS or Credit hardware purchase.  
* **Invasive Augmentations (Straight CP \+ 200-Node Chassis \+ Stigma):** Invasive cybernetic, bioware, and meta-tech implants are purchased directly at straight **Character Point** rates (**2 CP** per standard major implant; **1 CP** per limb/sensory sub-option or TL 5 half-CP apex modification; **10 CP** for a Full Body Conversion \[FBC\], or **5 CP** at TL 5—with zero 3-for-6 CP bundle feature), occupy anatomical **Nodes** (10 Usable Nodes \= 1 Socket across a **200-Node** humanoid chassis: Head 10, Torso 100, Arms 20 each, Legs 25 each), and accrue **Augmentation Stigma** (1–3 invasive implants \= Minor \-2; 4–6 \= Moderate \-4; 7+ or FBC \= Severe \-6 social penalty among unaugmented populations, exempt from the \+10 CP personal Hindrance cap).

### ***WALKTHROUGH EXAMPLE: XY'LARRA (AUGMENTATIONS)***

*Preferring minimal surgical invasiveness, Xy'larra outfits herself with a subdermal **Comm Implant** (**CR 10**, 160 Ꞓ) and **ID Chip** (**CR 5**, 40 Ꞓ) for diplomatic convenience (**0 CP**, **0 Nodes**, **0 Stigma**), both automatically covered at 0 liquid Credit cost under her **Wealth Score (WS 14\)**.*

### ***WALKTHROUGH EXAMPLE: XY'LARRA (RUNNING CP LEDGER AFTER PIPELINE II)***

*With her **150 CP** starting budget increased by **\+3 CP** from her **Dependent (Marla)** personal Hindrance (**153 CP Total Available**), Xy'larra's Character Point ledger at the close of Pipeline II stands at **129 CP spent** and **24 CP remaining** for Pipeline III (*[1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit)*):*

* ***Custom Ability Scores (Pipeline I):** 45 CP (STR \+0 \[0 CP\], AGI \+1 raw \[5 CP, \+2 w/ Alterian\], STA \+1 \[5 CP\], INT \+2 raw \[10 CP, \+3 w/ Alterian\], WIS \+2 \[10 CP\], CHA \+3 \[15 CP\])*  
* ***Species Package (Pipeline I):** 34 CP (Alterian Standard Profile: \+1 AGI, \+1 INT, \+20 Species SR, Awakened \[Mental\], Sleepless, Long-Lived, Minor Xeno Stigma)*  
* ***Sociological Backgrounds (Pipeline I):** 0 CP (60 Background SR \+ 6 Free Background Traits \+ Pillar Recommended Feature Discounts)*  
* ***Tech & Metafocus Level (Pipeline II, Sec. 1):** 10 CP (Baseline TL 3 \[0 CP, \+2 WS\] \+ High Meta ML 4 \[10 CP\])*  
* ***Vitality & Health Upgrades (Pipeline II, Sec. 2):** 6 CP (+15 Vitality \-\> 45 \[3 CP\]; \+15 Health \-\> 45 \[3 CP\])*  
* ***Features Purchased So Far (Pipeline II, Sec. 4):** 9 CP (Attractive \[3 CP Standard\] \+ Educated \[2 CP Recommended\] \+ Awakened: Entropy \[2 CP Recommended\] \+ Awakened: Dimension \[2 CP Recommended\])*  
* ***Custom Skill Ranks (Pipeline II, Sec. 5):** 25 CP (Alertness 5, Unarmed 5, \+5 Academics, \+5 Bluff, \+5 Diplomacy)*  
* ***Civilian Augmentations (Pipeline II, Sec. 6):** 0 CP (Comm Implant CR 10 & ID Chip CR 5, 0 Nodes, auto-bought via WS 14\)*  
* ***Remaining Budget Carrying into Pipeline III (Q-007):** 24 CP (allocated in* [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) *to Benefit: Scout-Class Star Yacht \[3 CP\] and Metaphysic Focus & Invocation Ranks \[21 CP\] \= 153 / 153 CP).*
