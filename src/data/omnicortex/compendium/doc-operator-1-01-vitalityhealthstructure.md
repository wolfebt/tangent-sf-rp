---
id: "doc-operator-1-01-vitalityhealthstructure"
name: "1.01 Vitality, Health & Structure"
fileName: "1.01.VitalityHealthStructure.md"
relPath: "operator/character_creation/1.01.VitalityHealthStructure.md"
driveDocId: "1Lc0Ss-SZLnwu29d23cx89NXtzux5YLjzxdU0ONnRS5Q"
isMasterDoc: false
masterDocId: "doc-operator-1-01-character-creation"
category: "operator_rule"
parent: "doc-operator-1-01-character-creation"
order: 10
perspective: "operator"
entry_type: "Character Creation Rule"
tl: 3
ml: 0
cost: 0
tags: ["operator","core-rules","modular-rule","character_creation","1.01.vitalityhealthstructure","mechanics"]
updatedAt: "2026-12-20T10:55:49.229Z"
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



# ***1.01.06 VITALITY, HEALTH & STRUCTURE (1.01.VITALITYHEALTHSTRUCTURE)***

* **Queue ID & Roster Tag:** Q-010 \| \[CORE MODULE — CLEAN EDITION\]  
* **Compendium Location:** [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3) / [operator/](https://drive.google.com/drive/folders/109K_I7o5DR2hs828GwaiDMdxCcEPpr0m) / [character\_creation/](https://drive.google.com/drive/folders/1BHoc07oUDNnTeNg_Ij-y2Mu9cPZahDia) (310 Active Compendium Modules \| 83 Playable Species \+ 12 Lineage Hubs \| 100 Optional 80-CP Suggested Archetypes)  
* **Parent Chapter Hub & Baseline Authority:** [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (Q-004) \| [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (Q-001) \| [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit)  
* **Focus Statement:** Canonical integrity pool rules establishing **Dual-Track Biological Base 30 Vitality and Base 30 Health** (with differential recovery rates), **Synthetic and Construct Base 60 Structure Points (SP)** and **Structure Repair**, strict **`+5 points per 1 CP`** progression up to the **60 / 60 (120 SP) Standard Creation Cap**, **Zero Stamina Pool Scaling**, the **3-Step Damage Mitigation Order** (**Matrix Points (MP)** \-\> **Cross-Domain Diminishing Returns Armor Stacking** \-\> **Stamina Base Toughness**), and the **Automatic Biological 50/50 Concussive Damage Split**.

# ***OVERVIEW & MECHANICAL AUTHORITY BLOCK***

Every rule, formula, and character creation procedure in **Volume I: The Operator's Manual** ([operator/](https://drive.google.com/drive/folders/109K_I7o5DR2hs828GwaiDMdxCcEPpr0m)) is governed by these canonical mechanical invariants:

* **Core Resolution Roll & Combat Ties:** 2d10 \+ Skill Rank \+ Attribute Modifier \+ Situational Modifiers vs. Challenge Rating (CR). Unopposed checks meet-or-beat static CR; in opposed combat rolls, **Defender Wins All Ties** (attacker must strictly exceed Defense).  
* **Advantage & Disadvantage:** Roll \+1d10 per stack of Advantage (keep the highest 2 dice) or Disadvantage (keep the lowest 2 dice). Opposing stacks cancel 1-for-1.  
* **Critical Hit Resolution (Natural 20 or expanded threat range 19, 18 on 2d10):** Rolled Dice \+ 10 (20 becomes 30, 19 becomes 29, 18 becomes 28\) \+ 2x Base Weapon Damage Dice \+ Static Modifiers \+ Weapon/Elemental Critical Effect & Hit Location Impediment (there is **NO Vitality-to-Health bypass**: lethal weapon attacks already strike Health directly, whereas non-lethal stun/subdual crits strike Vitality).  
* **Fumble Resolution (Natural 2 or expanded fumble range 3, 4 on 2d10):** Replaces rolled dice with a flat \-10 (Base Score \- 10\) \+ Situational Complication.  
* **Character Point (CP) Economy (150 CP Starting Budget):** Starting Operators receive **150 Character Points (CP)**, allocated either via 150-CP Concept-Driven Free-Build or optionally guided by an 80-CP Suggested Archetype Guidance Package ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit): Primary Attribute at \+3 \= 15 CP; Secondary Attribute at \+2 \= 10 CP; 4 Essential Skills at Rank 6 \= 24 CP; 6 Supporting Skills at Rank 3 \= 18 CP; 2 Signature Traits at 1 CP each \+ 3 Recommended Core Features at 9 CP, or 6 CP discounted with 3 CP flex \= 13 CP) plus 70-CP Customization (LAW-58).  
* **Symmetrical 3-Pillar Sociological Background Allocations (0 CP Baseline):** [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit), [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit), and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) each grant **20 Skill Ranks (20 SR) \+ 2 Free Traits \+ Recommended Features discount eligibility** (-1 CP discount: 2 CP instead of 3 CP Standard, minimum 1 CP, covering several curated features or a feature group), totaling **60 Background Skill Ranks \+ 6 Free Background Traits** at 0 CP (Extra Traits \= 1 CP each).  
* **Universal 1-for-1 CP Pricing, Advancement (AP) & Personal TL / ML Cap:** \+5 CP per \+1 Attribute, \-5 CP refund per \-1 Attribute penalty, 1 CP per 1 Base Skill Rank (Ranks 0–20, Creation Cap Rank 11), 1 CP per 1 Specialization Rank (Ranks 1–10 at Base 6+, unlocking Ranks 21–30), and **\+1 Skill Check or Specific Save Modifier \= 1 CP** across Operators, all 83 Species, Companions, Bestiary, and Cosmic Entities. Post-creation advancement uses **Award Points (AP)** exclusively (1 AP \= 1 CP; Force Field shields use **Matrix Points (MP)**, and weapon armor-piercing uses **Weapon Penetration**). Personal Tech and Metafocus Levels default to **Baseline TL 3 & Baseline ML 3** (+10 CP per \+1 up to **Maximum Playable Operator TL 5 & ML 5 at \+20 CP**; Non-Player TL 6 Progenitor / ML 6 Cosmic plot-device/artifact tiers; \+10 CP downgrade refund per \-1 step below 3, 100% exempt from the \+10 CP Personal Hindrance Cap per LAW-34).  
* **Dual-Track Vitality vs. Health, Synthetic Structure (SP) Repair, Force Field MP & Cross-Domain Armor Stacking:** Biological characters start with **Base 30 Vitality** (non-lethal endurance and buildup, overflowing to Health **only at 0 Vitality**; **Rapid Recovery:** 10 \+ STA (min 5\) Light Rest or 100% Full Rest) and **Base 30 Health** (direct lethal weapon and high-trauma tolerance; **Slow Recovery:** 0 Light Rest or 5 \+ STA (min 1\) Full Rest, doubled 2x under CR 15 Medicine Long-Term Care). Synthetics ([1.03.Synthetics](https://docs.google.com/document/d/16gwxtuBDsZEc0shPDl3mYRCxnyCvQMNxTxgly2alNQo/edit)) and Constructs combine both into **Base 60 Structure Points (SP)** (restoring SP requires **Structure Repair** via [1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit) at **Vocation (Engineer) Rank 6+** and comparable TL and ML equipment against **Base CR \= 15 \+ Structure Damage Taken to Target Area**). All pools scale strictly at **\+5 points per 1 CP** spent (Standard Creation Cap: 60 each or 120 SP; **NEVER scaled by Stamina**). Incoming damage resolves across (1) Outer Force Field (Field DR into **Matrix Points (MP)**), (2) **Cross-Domain Diminishing Returns Armor Stacking** (Effective Stacked DR \= Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5))) minus **Weapon Penetration**, and (3) **Stamina (STA) Base Toughness** down to a 0 damage floor.  
* **Personal Hindrance Cap (+10 CP Maximum), Mandatory Augmentation Credit Cost (LAW-13), Active Save Synergy (LAW-16) & WIS Perception Track (LAW-44):** Personal character Hindrances ([1.09 HINDRANCES](https://docs.google.com/document/d/1jK0tndd2EEV4XZRosTg6Ke2QPzlkhvxUHAuz2rxrVU8/edit)) grant at most **\+10 CP** during creation (**innate Species disadvantages, Non-Attribute \= \-25 CP, Stigmas, and voluntary personal TL/ML downgrade refunds per LAW-34 are 100% exempt**). Per **LAW-13**, all augmentations ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) carry straight CP costs **and a mandatory EUFT Credit (Ꞓ) / Wealth Score (WS) hardware cost** whether paid or indebted. Per **LAW-16**, Attribute Checks and Saving Throws ([1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit)) gain **\+1 per full 5 points over CR 10** from a logically connected Skill Check, and per **LAW-44**, the **WIS Perception Track** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)) uses WIS \+ Skill Rank (+INT bonus/penalty on Alertness, Insight, and standalone Technology; pure WIS \+ Attune on Meta Perception).

# ***PART I — ALIGNMENT & SUMMARY MATRIX TABLE***

| *Integrity Pool / Rule* | *Starting Base (0 CP)* | *CP Purchase Rate* | *Standard Creation Cap* | *Core Mechanical Behavior & Recovery* |
| :---- | :---- | :---- | :---- | :---- |
| ***Vitality (Biological)*** | ***30 Vitality*** | ***\+5 Vitality per 1 CP*** | ***60 Vitality (6 CP)*** | ***Non-lethal endurance and buildup pool (subdual blows, fatigue, infections, non-lethal toxins, Essence Overchannel Burn (LAW-54), channeling strain, and 50% of biological Concussive damage); overflows into Health ONLY at 0 Vitality. Rapid Recovery: 10 \+ STA (min 5\) per Light Rest (up to 4/day or 1-KP Second Wind), 100% per 6–8 hr Full Rest.*** |
| ***Health (Biological)*** | ***30 Health*** | ***\+5 Health per 1 CP*** | ***60 Health (6 CP)*** | ***Direct lethal trauma pool (weapon hits, severe injuries, Bleed, 50% of biological Concussive damage, and 0 Vitality overflow). At 0 Health, enters Mortality State (Stability \= STA \+ 5). Slow Recovery: 0 on Light Rest, 5 \+ STA (min 1\) per 6–8 hr Full Rest (2x under CR 15 Medicine Long-Term Care).*** |
| ***Structure (SP) (Synthetics / Constructs)*** | ***60 SP (Unified Pool)*** | ***\+5 SP per 1 CP*** | ***120 SP (12 CP)*** | ***Unified structural integrity pool for Synthetics, FBCs, constructs, elementals, golems, oozes, and undead (no secondary Vitality pool). Repaired via Vocation (Engineer) Rank 6+ and comparable TL/ML equipment vs. CR \= 15 \+ Area Structure Damage.*** |
| ***3-Step Mitigation & Stamina Base Toughness*** | ***STA Modifier*** | ***\+5 CP per \+1 STA*** | ***Species / Creation Cap*** | ***(1) Force Field DR into Matrix Points (MP), (2) Cross-Domain Diminishing Returns Armor DR minus Weapon Penetration, (3) Stamina Base Toughness point-for-point to a 0 floor. NEVER scales Vitality, Health, or SP pools.*** |
| ***Concussive Damage*** | ***50% Vit / 50% Hea (Biological)*** | ***Not Applicable*** | ***Not Applicable*** | ***Falls, explosions, and crashes automatically divide net damage equally (50% Vitality / 50% Health) on biological targets; Synthetics and Constructs have no secondary pool and apply 100% to Structure (SP).*** |

# ***PART II — COMPLETE UNABRIDGED PROFILES & RULES ENTRIES***

## ***1\. OVERVIEW, 3-STEP DAMAGE MITIGATION & STAMINA BASE TOUGHNESS***

In Tangent SF RP, a character's ability to endure and recover from harm is represented by **Dual-Track Vitality and Health** for biological organisms—or a single unified **Structure Points (SP)** pool for Synthetics ([1.03.Synthetics](https://docs.google.com/document/d/16gwxtuBDsZEc0shPDl3mYRCxnyCvQMNxTxgly2alNQo/edit)) and other non-typical physiologies. Each pool governs distinct damage sources and recovery cadences ([1.01.RestAndDying](https://docs.google.com/document/d/1LJBq1SH3t6UBCiYZ9r_GcCZN1oq9KXhQk885HOpuZbA/edit)).

* **Zero Stamina Pool Scaling:** The **Stamina (STA)** Attribute Score ([1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit)) **never grants extra Vitality, Health, or Structure points under any circumstance**. Instead, Stamina serves as the character's **Base Toughness**, reducing incoming damage **point-for-point** down to a minimum **0 damage floor** as the third step of damage mitigation.  
* **Step 1 — Outer Force Field Mitigation (Matrix Points — LAW-02 & LAW-51):** If an active personal or vehicular Force Field / Field Generator ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit) Q-229) is present, apply **Field DR** first (**Field DR ignores standard Weapon Penetration**; Force, Kinetic, and Force Pulse attacks are countered normally within scope, while only harmonic Disruption attacks halve Field DR or reduce Light Field DR to 0). Remaining damage depletes the shield's **Matrix Points (MP)** pool (default **TL 3 \= 0 MP/round** passive regen until reset; default **TL 4+ \= 5 MP/round** regen while active and unbreached, with capacitor upgrades able to improve both; collapses at 0 MP). While active and unbreached (MP at least 1), the field disperses pinpoint trauma to nullify Sneak Attack, Precision Damage / Precision Attacks, Called Shot effects, Critical Hit multipliers / Critical Effects, and secondary riders. Any excess damage breaching 0 MP carries inward to Step 2—except overflow from a **Disruption** attack collapsing a field, which resolves directly as a **Concussive Strike** ignoring physical Armor DR (mitigated by Stamina Base Toughness, then split 50% Vitality / 50% Health on biological targets).  
* **Step 2 — Cross-Domain Diminishing Returns Armor Stacking:** Same-domain worn garments do not stack DR (apply only the single highest worn armor DR, while mobility and friction penalties stack). Across distinct protective domains (*Biological/Natural*, *Cybernetic/Subdermal*, *Metaphysical*, and *Wearable/Exosuit*), secondary layers grant **\+1 DR per 5-point stage** (Effective Stacked DR \= Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5)): secondary DR 1–5 \= \+1, 6–10 \= \+2, 11–15 \= \+3, 16–20 \= \+4), reduced by **Weapon Penetration** down to a 0 DR floor ([3.00 COMBAT](https://docs.google.com/document/d/1AAzeqnC2sjISentMrVmij0L4fpakQVwJ5LrCLrkWV14/edit), [3.00.DamageAndLocations](https://docs.google.com/document/d/1_kqujZgX4Qclsf4Wj-tNzJH1dmTKUQCgWUwdd6XaynM/edit)).  
* **Step 3 — Stamina Base Toughness Equation:** Final Damage \= max(0, Post\_Shield\_Damage \- max(0, Effective\_Stacked\_DR \- Weapon\_Penetration) \- Target\_Stamina\_Score).  
* **Fortitude, Rest Recovery & Mortality Stability:** Stamina also governs **Fortitude Saving Throws** (2d10 \+ 2 \+ (2 \* STA)), adds to biological **Rest Recovery** (10 \+ STA Light Rest Vitality; 5 \+ STA Full Rest Health), and sets Mortality State **Stability Points \= STA \+ 5** (WIS \+ 5 for non-corporeal Cosmic Entities), with instant death occurring at **0 Stability** or on a **single hit dealing damage \>= Stamina Score while at 0 Health**.

## ***2\. STARTING VALUES, CP PROGRESSION & STANDARD CREATION CAPS***

* **Biological Starting Values & Standard Creation Cap (Base 30 \-\> 60 Cap):** Biological Operators begin at **0 CP** with **30 Vitality** and **30 Health**. During character creation or post-creation advancement (1 AP \= 1 CP), either pool may be increased independently at a flat rate of **\+5 points per 1 CP** (+5 Vitality \= 1 CP; \+5 Health \= 1 CP). Personal CP investment during character creation is governed by a **Standard Character Creation Cap of 60 Vitality (6 CP) and 60 Health (6 CP)**—extendable above 60 at creation only via innate Species traits, purchased Augmentations ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)), or explicit high-tier Architect campaign variance.  
* **Synthetic & Construct Structure Calculation (Base 60 SP \-\> 120 SP Cap):** Characters and entities with unified non-biological or non-standard anatomy—including Synthetics ([1.03.Synthetics](https://docs.google.com/document/d/16gwxtuBDsZEc0shPDl3mYRCxnyCvQMNxTxgly2alNQo/edit)), Full Body Conversions ([2.00.Augmentations.AdvancedAndFBC](https://docs.google.com/document/d/1kxyU_WkbUjv6UDZNVXTBNN9U1J2KwqYE-7FEpieaFnk/edit)), Constructs, Elementals, Golems, Oozes, and Undead—combine Vitality and Health into a single **Structure Points (SP)** pool (SP \= Vitality \+ Health), starting at **Base 60 SP** at 0 CP and increasing by **\+5 SP per 1 CP** up to a **Standard Character Creation Cap of 120 SP (12 CP)** from personal CP purchases (extendable only via Species chassis traits, structural Augmentations, or explicit high-tier Architect campaign variance).

## ***3\. FALLING DAMAGE, EXPLOSIONS & CRASHES (CONCUSSIVE DAMAGE)***

**Concussive Damage** ([3.00.DamageTypes](https://docs.google.com/document/d/17_xB95aH0vBngdAURcSMF9mpaPx_Ja1MQWm2RiTVvpg/edit)) represents high-energy kinetic trauma dispersed across the entire body from falls, explosions, vehicular collisions, and blast overpressure:

* **Automatic Biological 50/50 Split (LAW-18):** On biological characters, net Concussive damage (remaining overflow damage from a Disruption attack collapsing an active Force Field to 0 MP also resolves as a Concussive Strike ignoring physical Armor DR per LAW-51) **automatically divides equally (50% to Vitality and 50% to Health; odd single point applied to Vitality first, overflowing to Health if Vitality hits 0\)**, reflecting simultaneous non-lethal systemic shock/bruising and lethal internal trauma. Active evasion or bracing rolls—such as a **Reflex Save**, **Acrobatics** check ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)), or **Piloting** check—reduce or halve the raw incoming Concussive damage per the hazard's evasion rules before the 50/50 split is applied.  
* **Unified Structure (SP) Routing (Zero Split on Synthetics):** Because Synthetics, Full Body Conversions, Constructs, Vehicles, and Mecha possess a single unified **Structure (SP)** pool with no secondary Vitality score, **100% of net Concussive damage applies directly to Structure (SP)** with no split.  
* **Secondary Localized Impact Hazards:** The biological 50/50 Concussive split applies strictly to the dispersed concussive shockwave or impact force itself and **does not apply** to localized secondary hazards struck during a fall or blast—such as impaling spikes, jagged shrapnel, acid vats, or molten plasma—which target **Health** (or **SP**) directly under their own damage types.  
* **Falling Damage DR Rule:** Inflicted when falling from greater than one's own height; **ignores DR of physical armor protection and Force Fields** ([3.00 COMBAT](https://docs.google.com/document/d/1AAzeqnC2sjISentMrVmij0L4fpakQVwJ5LrCLrkWV14/edit)).  
* **Crashing & Siege Weapons DR Rule:** **Halves Hard Armor DR** (unless equipped with a *Crash Suit* modification) and **halves Force Field DR**.  
* **Modern Explosives DR Rule:** **Halves Hard Armor DR** (unless equipped with a *Blast Suit* modification) and **halves Force Field DR**.  
* **Gravity Weapons & Weaponized Force Fields DR Rule:** Gravity weapons **ignore solid physical DR** (Force Field DR is half effective); Weaponized Force Fields **ignore solid physical DR** (Force Field DR is fully effective).

## ***4\. DETAILED INTEGRITY POOL PROFILES & RECOVERY PROTOCOLS***

### ***A. VITALITY (BASE 30, \+5 PER 1 CP, STANDARD CREATION CAP 60\)***

**Vitality** represents a biological character's **Non-Lethal Endurance & Buildup Capacity**—their stamina reserves, shock tolerance, and resistance to cumulative strain.

* **Damage & Strain Routed to Vitality:** Absorbs non-lethal subdual and stun attacks, unarmed pummeling intended to subdue, movement fatigue and exhaustion, infections, diseases, non-lethal toxins, environmental exposure stress, Essence Overchannel Burn (2 unmitigated Vitality per 1 Essence past 0, overflowing to Health only at 0 Vitality per LAW-54), metaphysical channeling strain ([4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit)), and **50% of net Concussive damage**.  
* **Zero-Vitality Overflow Rule:** Standard lethal weapon attacks do **not** hit Vitality first. Vitality damage becomes life-threatening **only when Vitality reaches 0**, at which point any excess or subsequent Vitality damage overflows point-for-point directly into **Health**.  
* **Rapid Vitality Recovery (**[1.01.RestAndDying](https://docs.google.com/document/d/1LJBq1SH3t6UBCiYZ9r_GcCZN1oq9KXhQk885HOpuZbA/edit)**):** Recovers **10 \+ Stamina Score Vitality (minimum 5\)** per **1–3 hour Light Rest** (up to 4 Light Rests per day, or in 1 minute via a 1-KP *Second Wind* in [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit)), and recovers **100% of maximum Vitality** on a **6–8 hour Full Rest**.

### ***B. HEALTH (BASE 30, \+5 PER 1 CP, STANDARD CREATION CAP 60\)***

**Health** represents a biological character's **Direct Lethal Trauma Capacity**—their physical tissues, vital organs, vascular integrity, and survival threshold.

* **Damage Routed Directly to Health:** Depleted directly by lethal melee, ranged, energy, and explosive weapon attacks (including Critical Hits, which deal Rolled Dice \+ 10 accuracy and 2x Base Weapon Damage Dice directly to Health without any Vitality-bypass exception), severe localized trauma, ongoing *Bleed*, **50% of net Concussive damage**, and overflow trauma once **Vitality reaches 0**.  
* **Mortality State at 0 Health (**[1.01.RestAndDying](https://docs.google.com/document/d/1LJBq1SH3t6UBCiYZ9r_GcCZN1oq9KXhQk885HOpuZbA/edit)**):** Reaching **0 Health** renders the character unconscious/incapacitated and initiates the **Mortality State** with **Stability Points \= Stamina Score \+ 5** (WIS \+ 5 non-corporeal) and an escalating **Fortitude Stabilization Save (CR 10 \+ 1 per dying round; failure \= \-1 Stability, success by 5+ self-stabilizes; external aid \= CR 15 Medicine)**. Clinical death occurs at **0 Stability** or upon taking a **single hit dealing damage \>= Stamina Score while at 0 Health** (revivification drains Karma to 0 and imposes **\-5 Award Points (AP) Debt**).  
* **Slow Health Recovery:** Recovers **0 Health** on a Light Rest and **5 \+ Stamina Score Health (minimum 1\)** per **6–8 hour Full Rest**, doubled (**2x**) under **CR 15 Medicine Long-Term Care** or *Fast Heal Rank 1* (*Regeneration* restores 1 Health per hour; *Disabled* or *Destroyed* limbs require clinical surgery or *Entropy: Order* Metaphysics).

### ***C. STRUCTURE (BASE 60 SP, \+5 SP PER 1 CP, STANDARD CREATION CAP 120 SP)***

**Structure Points (SP)** measure physical chassis integrity across inanimate objects, vehicles, starships, mecha, automata, constructs, and playable or non-playable entities with unified non-standard anatomies—including **Synthetics** ([1.03.Synthetics](https://docs.google.com/document/d/16gwxtuBDsZEc0shPDl3mYRCxnyCvQMNxTxgly2alNQo/edit)), **Full Body Conversions (FBCs)** ([2.00.Augmentations.AdvancedAndFBC](https://docs.google.com/document/d/1kxyU_WkbUjv6UDZNVXTBNN9U1J2KwqYE-7FEpieaFnk/edit)), elementals, golems, oozes, and undead.

* **Unified Integrity & Impairment Thresholds:** Structure operates without a separate Vitality pool (Base 60 SP, \+5 SP per 1 CP, Standard Creation Cap 120 SP). Sustaining damage equal to or exceeding **50% of maximum SP** impairs subsystem performance, and reaching **0 SP** results in chassis incapacitation, core shutdown, or structural destruction. *(Vehicle and Mecha SP values printed in EUFT Size Tables are already pre-calculated for scale—never multiply listed table SP a second time by the Scale Multiplier.)*  
* **Synthetic Rest & Structure Repair Protocol (LAW-12):** Synthetic Operators refresh power and operational energy states via a **Light Rest** without requiring biological sleep, but **Structure (SP) never heals naturally via biological rest**. Restoring physical **Structure (SP)** damage requires **Vocation (Engineer) Skill Rank 6+ (Trained)** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) and **equipment/tools of the comparable Tech Level (TL) and, where applicable, Metafocus Level (ML) of the Synthetic** against **Base Repair Check CR \= 15 \+ Structure Damage Taken to the Target Area** of the Synthetic.
