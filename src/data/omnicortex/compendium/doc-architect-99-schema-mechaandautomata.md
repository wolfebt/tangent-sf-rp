---
id: "doc-architect-99-schema-mechaandautomata"
name: "Schema: Mecha & Automata"
fileName: "99.Schema.MechaAndAutomata.md"
relPath: "architect/schemas/99.Schema.MechaAndAutomata.md"
driveDocId: "1LPrz5MOqKywjtJye7WanB-BOlDWvMYOh9NBxu7vcsrw"
isMasterDoc: false
masterDocId: "doc-architect-99-schema-bastionlinterandvalidator"
category: "architect_matrix"
parent: "doc-architect-99-schema-bastionlinterandvalidator"
order: 51
perspective: "architect"
entry_type: "JSON Schema Spec"
tl: 3
ml: 0
cost: 0
tags: ["architect","core-rules","modular-rule","schemas","99.schema.mechaandautomata","matrix"]
updatedAt: "2026-12-20T07:56:35.048Z"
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



# ***99.SCHEMA.MECHAANDAUTOMATA***

## ***TIER 2 VEHICLE, MECHA, VFT & PR 0–2 AUTOMATA JSON SCHEMA***

* **Consolidation Queue ID & Sub-Module Role:** Q-302 (\[CLEAN-EDITION SUB-MODULE 03 OF 06 IN SCHEMAS\])  
* **SSOT Pointer & Compendium Path:** \[SSOT POINTER — LAW-26\] Sub-Module 03 of 06 inside [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3) / [architect/](https://drive.google.com/drive/folders/1hlVYEu4vN7swtb37fw4ozpDu1d4ZoyAM) / [schemas/](https://drive.google.com/drive/folders/1yXXxaQXTrySFM_9aoUvNY7Q-kNEPshvm), governed by [99\. TECHNOLOGY](https://docs.google.com/document/d/1Gl4Az3WPt2GOnOTxrm1lgWG-iMwW4ygkZFMbHEvw9UI/edit), [99.Tech.Mecha.ForgeProtocol](https://docs.google.com/document/d/1VAILAyTXiIxm0gcOHoiZ2PHXCKCyPBsSkAG_Fm2RSOU/edit), [99.Tech.Mecha.ComponentsAndWeapons](https://docs.google.com/document/d/1kzjVs6-oY65qxW6myL4KvwQ_MosO9SZJVuil9-V45CY/edit), [99.Tech.Mecha.AutomataAndGear](https://docs.google.com/document/d/1sZdJYmbnbmg839308LTbrMdUV1BI6iPPfEOv_HvxzgU/edit), and [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit).  
* **Related Compendium Modules:** [99.Tech.Mecha.ForgeProtocol](https://docs.google.com/document/d/1VAILAyTXiIxm0gcOHoiZ2PHXCKCyPBsSkAG_Fm2RSOU/edit) (Q-295), [99.Tech.Mecha.ComponentsAndWeapons](https://docs.google.com/document/d/1kzjVs6-oY65qxW6myL4KvwQ_MosO9SZJVuil9-V45CY/edit) (Q-296), [99.Tech.Mecha.AutomataAndGear](https://docs.google.com/document/d/1sZdJYmbnbmg839308LTbrMdUV1BI6iPPfEOv_HvxzgU/edit) (Q-297), [99.Tech.Weaponry.ForgeProtocol](https://docs.google.com/document/d/1xEIg2SsUDRPCyTLxVeovyQakecAq9sbsbx9O1AMufWQ/edit) (Q-298), [1.03.Synthetics.IntellectConstruct](https://docs.google.com/document/d/1s65yN772JKpSytkNqLg1ykffAQZ5vLdtm9g3NDV-XKA/edit) (Q-087), [1.03.Synthetics.SentientMachine](https://docs.google.com/document/d/1h7RKGfpYNJHkotiFGfuU5hlxVXgFkqMLoXw3tf1hGHA/edit) (Q-088), [99.Species.ChassisAndMovement](https://docs.google.com/document/d/1RD6gYOvR2HOVDB_8I10alSyOXzLczUIvlRg9Zc1d4pg/edit) (Q-276), [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (00.03), [99.Schema.OperatorCharacter](https://docs.google.com/document/d/1S4sXTSi-EYWoXTRovItgRvItq571dhki7UadWGjHxso/edit) (Q-300), [99.Schema.EquipmentAndWeaponry](https://docs.google.com/document/d/1ln97GscJSJ_pNtCTpKzA3_hevt7pBj2aDWhPKD2FwHs/edit) (Q-301), [99.Schema.ArchitectureAndBase](https://docs.google.com/document/d/1c5TiBbawkffBqZMLdcUpw-lZhKEtay4WRd3undXuAeA/edit) (Q-303), [99.Schema.BastionLinterAndValidator](https://docs.google.com/document/d/15-JNKdWYwzc7Kgj2VS-Y-xspd5pVv8XyjAfiLjNhhV4/edit) (Q-305), [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit), and [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Canonical Authorities Reconciled:** [Source A (99.Schema.MechaAndAutomata.md)](https://drive.google.com/file/d/1rln4IJi6ed4IWUnVlKmskLp-xB-ymrOX/view?usp=drivesdk), [99.Tech.Mecha.ForgeProtocol](https://docs.google.com/document/d/1VAILAyTXiIxm0gcOHoiZ2PHXCKCyPBsSkAG_Fm2RSOU/edit), [99.Tech.Mecha.ComponentsAndWeapons](https://docs.google.com/document/d/1kzjVs6-oY65qxW6myL4KvwQ_MosO9SZJVuil9-V45CY/edit), [99.Tech.Mecha.AutomataAndGear](https://docs.google.com/document/d/1sZdJYmbnbmg839308LTbrMdUV1BI6iPPfEOv_HvxzgU/edit), and [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit).

# ***I. PURPOSE, ARCHITECTURAL ROLE & DETERMINISTIC INVARIANTS***

This specification defines Sub-Module 03 of 06 in the BASTION JSON Validation Suite (mecha\_automata.schema.json, JSON Schema Draft 2020-12 serialized in 100 percent plain-text meta-keys "schema\_uri" and "schema\_id") governing all Tier 2 Mecha, Ground/Aero/Aquatic Vehicles, Starships, Variable Form Technology (VFT) Chassises, and Non-Sapient PR 0–2 AI Automata (playable craft cap at TL 5 / ML 5 per LAW-11, with TL 6 / ML 6 reserved for Architect-Controlled Precursor/Sovereign hulls and 0 KP Resonance/Aether-Cell power on vehicular Meta-Tech per LAW-20). Every BASTION build and virtual tabletop vehicle record validated against this schema enforces six mathematical invariants:

1. **Pre-Calculated Hull Structure Points (SP), Regime 1 vs Regime 2 Mitigation & LAW-12 Repair:** table\_base\_sp\_precalculated comes directly from the 14-tier Chassis Size Table (Miniscule 5 SP through Mega Colossal 20,000 SP in [99.Tech.Mecha.ForgeProtocol](https://docs.google.com/document/d/1VAILAyTXiIxm0gcOHoiZ2PHXCKCyPBsSkAG_Fm2RSOU/edit)) and is never multiplied a second time by the Scale Multiplier (final\_sp \= round\[table\_base\_sp\_precalculated x tl\_sp\_multiplier\]). Regime 1 (Suit-Scale Exosuits / Power Armor) integrates with wearable operator mitigation and serves as the sole canonical single-track authority for Powered Exoskeleton Battlesuits under LAW-60 (superseding duplicate power armor build tracks in personal armor or augmentation catalogs), whereas Regime 2 (Hull-Scale Vehicles, Mecha & Starships) tracks Outer Vehicular Force Fields (scaled shield\_dr \= Base Field DR x scale\_multiplier and shield\_mp \= 5 x shield\_dr per LAW-51, LAW-53 & LAW-61, blocking Called Shots and Critical System Failures while MP remains at least 1), Primary Hull DR (scaled armor\_dr \= Base Plating DR x scale\_multiplier per LAW-61) reduced by scaled LAW-02 / LAW-61 Weapon Penetration, 50 percent SP System Failure rolls (2d10 on the Vehicular System Failure Table), 0 SP Disabled status, and \-50 percent Max SP complete hull destruction. Permanent SP restoration requires Trained Rank 6+ Vocation \[Engineer\] ([1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)) against Repair CR \= 15 \+ Area Structure Damage (LAW-12).  
2. **Active Scale Multiplier & LAW-57 / LAW-61 / RIP-099 / RIP-103 Scaled Allocation:** scale\_multiplier multiplies weapon damage dice, tactical movement speed (scaled\_tactical\_speed\_ft \= base\_speed\_ft x scale\_multiplier and scaled\_tactical\_speed\_m \= base\_speed\_m x scale\_multiplier for Medium+ frames per LAW-25), blast radii, weapon ranges, Class A Physical Hull Plating DR (armor\_dr \= Base Plating DR x scale\_multiplier; Medium x1 Power Armor stays 1x; sub-Medium drones round with min 1 if Base DR \> 0), Energy Shield Field DR (shield\_dr \= Base Field DR x scale\_multiplier; shield\_mp \= 5 x shield\_dr; shield\_regen \= Base Regen x scale\_multiplier), Weapon Penetration (weapon\_penetration \= Base Penetration x scale\_multiplier; Thermal Lance unified to Base Pen 10), and DR-shredding/hull modifiers. Every Medium+ vehicle chassis provides Usable Chassis Mounts \= 5 x Scale Multiplier (Medium 5M, Large 10M, Huge 25M, Gargantuan 50M, Colossal 100M, Enormous 200M, Titanic 400M, Super Gargantuan 800M, Mega Colossal 1,600M, plus up to \+1 Mastercraft Bonus Mount per TL), partitioned strictly into Class A Hull-Envelope Systems (k x Scale: Armor Plating 1x–4x, Force Fields 2x–3x, Psionic Ward 1x, Surface Coatings 0M, Starship FTL Drive 0.5x, VFT Multi-Form Tax \-0.5x per extra form, and unautomated Multi-Crew Duty Consoles \[Scale \- 1\] Mounts on Large+ multi-crew hulls where each 1M PR 2 AI Core offsets 5 stations; priced at Standalone x1 EUFT Value x scale\_multiplier per LAW-61) and Class B Discrete Hardpoint Systems (flat Mounts and 1x Standalone EUFT Value: Step 3 Primary Manual Cockpit/Saddle or PR 0–2 Core, Primary Engine, and Baseline Locomotion \= 0M; Armored Trans-Neural Link Pod or Secondary Co-Pilot Bridge \= 2M; Ejection \= 1M/cockpit; Sealed Life Support \= 1M per 5 crew; Passenger Seating \= 0.5M Jump-Seat / 1M Crash-Couch / 2M Sleeper; Upgraded or Extra Propulsion \= 1–3M; Aux Core/Shield Capacitor \= 2M; Servos/Myomer/Gyros \= 1M; Weapons \= 1M Pintle, 1–2M Light, 3–6M Heavy, 10–12M Titan, 2x Spinal, 0M Handheld 1–3M/hand \+ 1M holster; Ammunition \= 0M Energy/Melee and 0M 10-action / 4-salvo Ready Drum on Ballistic/Missile weapons, \+1M Extra Ammo Bin \[2M Titan\], \+0M/+2 CR CASE Blowout Panels; Unallocated Locker \= 100 kg / 100 Sockets per Mount contrasted with Dedicated Cargo Bay \= 100 kg x Scale per Mount; Carrier Sub-Craft Berth \= Carried\_Scale Mounts at Host Size \- 2 internal or Host Size \- 1 external clamp).  
3. **14-Tier Hangar Garaging & Micro-Drone Locker Conversion (Q-295):** Miniscule through Tiny micro-drones (1/12 to 1/2 Scale, under 4 ft / 1.2 m) stow inside personal or utility lockers (Miniscule under 1 Node, Fine 1 Node, Diminutive 2 Nodes, Tiny 5 Nodes / 0.5 Socket; garaging\_mounts\_required \= 0). Small craft (x0.5 Scale) require 0.5 Mounts (0.05 Modules \= 20 craft per 1.0 Module bay), and Medium+ frames require 1 Mount per 1x Scale Multiplier (garaging\_modules\_required \= garaging\_mounts\_required / 10: Medium 1M / 0.1 Mod, Large 2M / 0.2 Mod, Huge 5M / 0.5 Mod, Gargantuan 10M / 1.0 Mod, Colossal 20M / 2.0 Mod, up to Mega Colossal 320M / 32.0 Mod).  
4. **Variable Form Technology (VFT) Mount Tax, TL 3–5 Action Economy & Differential Costing (LAW-45 & LAW-48):** Multi-mode vehicles deduct \-10 percent usable Mount capacity (-0.5 x Scale, rounded up) per extra transformation mode (vft\_extra\_forms), shift modes by Tech Level (TL 3 Hard Shift \= Full-Round Action at \-2 Defense CR; TL 4 Fluid Shift \= Move Action with 0 penalty; TL 5 State Shift \= once-per-round Free Action), and price total build value via VFT Differential Costing: 100 percent of the single most expensive form \+ 80 percent (-20 percent discount) of each additional form.  
5. **Non-Sapient PR 0–2 Automata Core Contrasted with 29 CP Playable Synthetics (RIP-095 & LAW-33):** Whenever automata\_core.is\_automata is true, processor\_rating is bounded strictly to PR 0, PR 1, or PR 2 (Step 3 0M integral core, physical Stamina omitted with construct immunity, hard-coded total\_skill\_ranks \= \[PR \+ 1\] x 5 \= 5 / 10 / 15, max\_skill\_rank\_cap \= max\[5, PR x 3\] \= 5 / 5 / 6, and Initiative \= 2d10 \+ AGI \+ Alertness \+ processor\_rating). Enforces LAW-60 0 CP Automata Command Bandwidth & Vulnerability Guardrails: active simultaneously commanded units cap at 1 \+ max(0, operator\_int) without a dedicated Drone Command Console; 0 CP Automata remain vulnerable to EW, Knowledge \[Computers\] intrusion, and Machine Link hijacking, and never gain Companion Union Aspects or MCM Tier Sync. Fully sapient PR 3+ machine minds are personas rather than Tier 2 hardware and validate exclusively under [99.Schema.OperatorCharacter](https://docs.google.com/document/d/1S4sXTSi-EYWoXTRovItgRvItq571dhki7UadWGjHxso/edit) (Q-300) using the 29 CP Combined Playable Synthetic Foundation (14 CP [1.03.Synthetics.IntellectConstruct](https://docs.google.com/document/d/1s65yN772JKpSytkNqLg1ykffAQZ5vLdtm9g3NDV-XKA/edit) or [1.03.Synthetics.SentientMachine](https://docs.google.com/document/d/1h7RKGfpYNJHkotiFGfuU5hlxVXgFkqMLoXw3tf1hGHA/edit) \+ 15 CP Synthetic Chassis in [99.Species.ChassisAndMovement](https://docs.google.com/document/d/1RD6gYOvR2HOVDB_8I10alSyOXzLczUIvlRg9Zc1d4pg/edit), granting RIP-095 Mental Save Advantage and Machine Link).  
6. **Base-5 EUFT Complexity Tiers, Shipyard Pools, Secular Skins & Tri-Modal HI-FI (LAW-08, LAW-36, LAW-37, LAW-42 Rev. 2, LAW-56, LAW-60 & LAW-61):** Enforces Base\_5\_CR EUFT valuation from the 8 Ꞓ CR 0 Flaw floor through CR 60 Sovereign Playable Ceiling (167,772,160 Ꞓ) and Plot-Scale CR 80 (42,949,672,960 Ꞓ), incorporating LAW-60 & LAW-61 Highest-Complexity \+ Disconnected Component Credit Summation across modular installations (Class A Hull-Envelope systems summed at Standalone x1 EUFT Value x scale\_multiplier and Class B discrete hardpoints summed at 1x Standalone EUFT Value), 2 percent annual fleet upkeep, Q-225 Shipyard Labor Pool minimums (1+ Solitary or Tier 4 Nanoforge Solo+ \[1+ worker, x1,000 throughput per LAW-60\], 10+ workers on Huge–Colossal, 100+ specialists on Enormous+), canonical weapon and damage nomenclature (such as Rotary Autocannon-Minigun, Piercing, Radiant, and Weapon Penetration), secular polity skins, and optional hi\_fi\_visuals (defaulting to HI-FI INK, with optional HI-FI SKETCH and HI-FI CHROMA; LAW-55 retired — zero resolution tokens) delegated to [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit).

### ***SUB-SCHEMA FIELD ENGINEERING MATRIX***

| Schema Object | Required Fields | Deterministic Audit Formula |
| :---- | :---- | :---- |
| **size\_and\_scale** | size\_category (14 tiers), scale\_multiplier, garaging\_mode, garaging\_mounts\_required, garaging\_modules\_required | Miniscule-Tiny \= 0.5-5 locker Nodes (0M); Small \= 0.5M (0.05 Mod); Medium+ garaging\_mounts\_required \== scale\_multiplier and garaging\_modules\_required \== garaging\_mounts\_required / 10.0 |
| **structure\_and\_defense** | table\_base\_sp\_precalculated, tl\_sp\_multiplier, final\_sp, system\_failure\_threshold\_50pct, destroyed\_threshold\_neg\_50pct, armor\_dr, shield\_dr, shield\_mp, defense\_cr | final\_sp \== round(table\_base\_sp\_precalculated x tl\_sp\_multiplier); armor\_dr \= Base DR x scale\_multiplier; shield\_dr \= Base Field DR x scale\_multiplier; shield\_mp \= 5 x shield\_dr (50 to 100 x Scale MP); defense\_cr \= 10 \+ AGI \+ Size Mod \+ Handling \+ Bonuses (LAW-61) |
| **udu\_mounts** | total\_mounts\_capacity, vft\_extra\_forms, usable\_mounts\_after\_vft\_tax, class\_a\_envelope\_mounts, class\_b\_discrete\_mounts, mounts\_allocated, reserve\_mounts\_remaining | total\_mounts\_capacity \= 5 x Scale (+ Mastercraft); usable \= total \- ceil(0.5 x Scale x vft\_extra\_forms); mounts\_allocated \= class\_a \+ class\_b at or below usable (LAW-57) |
| **economics** | pricing\_mode, final\_crafting\_cr, complexity\_tier, credit\_value, pristine\_material\_cost\_50pct, scrap\_mass\_value\_required\_5x, annual\_upkeep\_2pct | Standard EUFT (final\_crafting\_cr) OR VFT Differential (100% primary\_form\_value\_cr \+ 80% alternate forms); Class A systems Standalone x1 x scale\_multiplier \+ Class B at 1x; pristine \= 50%; scrap\_mass \= 5x; upkeep \= 2% (LAW-08, LAW-56, LAW-60 & LAW-61) |
| **propulsion & loadout** | system\_type, base\_speed\_ft/m, scaled\_tactical\_speed\_ft/m, handling\_mod ; loadout\[name, mount\_class, mounts\_used, base\_damage, scaled\_damage, range\_dual\] | scaled\_tactical\_speed \== base\_speed x scale\_multiplier (ft and m per LAW-25); weapon\_penetration \= Base Pen x scale\_multiplier (LAW-61); canonical 23 damage types and 0M Ready Drum ammo rules |
| **automata\_core** | is\_automata, processor\_rating (0, 1, 2), total\_skill\_ranks (5, 10, 15), max\_skill\_rank\_cap (5, 6), initiative\_formula | Strictly PR 0-2 non-sapient Automata (RIP-095 & LAW-33; PR 3+ routes to Q-300); total\_skill\_ranks \== (PR \+ 1\) x 5; max\_skill\_rank\_cap \== max(5, PR x 3); 2d10 \+ AGI \+ Alertness \+ PR |

# ***II. CANONICAL JSON SCHEMA (MECHA\_AUTOMATA.SCHEMA.JSON)***

{  
  "schema\_uri": "https\://json-schema.org/draft/2020-12/schema",  
  "schema\_id": "https\://tangent-rpg.bastion/schemas/mecha\_automata.schema.json",  
  "title": "Tangent Tier 2 Mecha, Vehicle, VFT & PR 0-2 Automata Stat Block Schema (Clean Edition)",  
  "type": "object",  
  "required": \[  
    "designation",  
    "classification",  
    "mitigation\_regime",  
    "tech\_level",  
    "meta\_level",  
    "faction\_skin",  
    "size\_and\_scale",  
    "structure\_and\_defense",  
    "udu\_mounts",  
    "economics",  
    "propulsion",  
    "automata\_core",  
    "loadout"  
  \],  
  "properties": {  
    "designation": { "type": "string" },  
    "classification": { "type": "string" },  
    "mitigation\_regime": {  
      "type": "string",  
      "enum": \["Regime 1: Suit-Scale Exosuit / Power Armor", "Regime 2: Hull-Scale Vehicle, Mecha & Starship"\],  
      "description": "Regime 1 binds to wearable operator mitigation and serves as the sole canonical single-track authority for Powered Exoskeleton Battlesuits under LAW-60; Regime 2 uses pre-calculated hull SP, 50-100 x Scale Shield MP, 50% SP System Failure checks, and \-50% Max SP complete hull destruction"  
    },  
    "tech\_level": {  
      "type": "integer",  
      "minimum": 0,  
      "maximum": 6,  
      "description": "Playable Operator craft cap strictly at TL 5 per LAW-11; TL 6 is restricted to Architect-Controlled Precursor/Sovereign vessels"  
    },  
    "meta\_level": {  
      "type": "integer",  
      "minimum": 0,  
      "maximum": 6,  
      "description": "Playable Operator Meta-Tech craft cap strictly at ML 5 per LAW-11 (0 KP Resonance/Aether-Cell power per LAW-20); ML 6 is Non-Player Cosmic/Precursor only"  
    },  
    "faction\_skin": { "type": "string", "description": "Canonical secular or cultural polity paradigm (LAW-36 & LAW-37)" },  
    "size\_and\_scale": {  
      "type": "object",  
      "required": \[  
        "size\_category",  
        "scale\_multiplier",  
        "garaging\_mode",  
        "garaging\_mounts\_required",  
        "garaging\_modules\_required"  
      \],  
      "properties": {  
        "size\_category": {  
          "type": "string",  
          "enum": \[  
            "Miniscule",  
            "Fine",  
            "Diminutive",  
            "Tiny",  
            "Small",  
            "Medium",  
            "Large",  
            "Huge",  
            "Gargantuan",  
            "Colossal",  
            "Enormous",  
            "Titanic",  
            "Super Gargantuan",  
            "Mega Colossal"  
          \]  
        },  
        "scale\_multiplier": {  
          "type": "number",  
          "minimum": 0.08,  
          "description": "1/12 (0.0833) Miniscule to 320 Mega Colossal; multiplies weapon damage dice, tactical speed, blast radius, weapon range, armor DR, shield Field DR, weapon penetration, DR modifiers, and Class A Credit valuation under LAW-61"  
        },  
        "garaging\_mode": {  
          "type": "string",  
          "enum": \[  
            "Personal / Utility Locker (Miniscule-Tiny: 0.5-5 Nodes)",  
            "Hangar Bay Berth (Small+: 1 Mount per 1x Scale Multiplier)"  
          \]  
        },  
        "locker\_nodes\_required": {  
          "type": "number",  
          "minimum": 0,  
          "description": "Miniscule (under 1 Node), Fine (1 Node), Diminutive (2 Nodes), Tiny (5 Nodes / 0.5 Socket); 0 for Small+ hangar craft"  
        },  
        "garaging\_mounts\_required": {  
          "type": "number",  
          "minimum": 0,  
          "description": "0 for locker-stowed Miniscule-Tiny drones; 0.5 Mounts for Small; equals scale\_multiplier for Medium+ (1 to 320 Mounts)"  
        },  
        "garaging\_modules\_required": { "type": "number", "minimum": 0, "description": "garaging\_mounts\_required / 10 (10 Mounts \= 1.0 Architectural Module)" }  
      }  
    },  
    "structure\_and\_defense": {  
      "type": "object",  
      "required": \[  
        "table\_base\_sp\_precalculated",  
        "tl\_sp\_multiplier",  
        "final\_sp",  
        "system\_failure\_threshold\_50pct",  
        "destroyed\_threshold\_neg\_50pct",  
        "armor\_dr",  
        "shield\_dr",  
        "shield\_mp",  
        "defense\_cr"  
      \],  
      "properties": {  
        "table\_base\_sp\_precalculated": {  
          "type": "integer",  
          "minimum": 1,  
          "description": "Pre-calculated SP from 14-tier Chassis Size Table (5 SP Miniscule to 20,000 SP Mega Colossal); never multiplied by scale\_multiplier"  
        },  
        "tl\_sp\_multiplier": { "type": "number", "minimum": 0.5 },  
        "final\_sp": {  
          "type": "integer",  
          "minimum": 1,  
          "description": "round(table\_base\_sp\_precalculated x tl\_sp\_multiplier); permanent field repair requires Rank 6+ Vocation \[Engineer\] vs CR \= 15 \+ Area Structure Damage per LAW-12"  
        },  
        "system\_failure\_threshold\_50pct": { "type": "integer", "minimum": 1, "description": "50% of final\_sp; triggers 2d10 Vehicular System Failure roll" },  
        "destroyed\_threshold\_neg\_50pct": { "type": "integer", "maximum": 0, "description": "-50% of final\_sp; complete Regime 2 hull destruction threshold" },  
        "armor\_dr": { "type": "integer", "minimum": 0, "description": "LAW-61 Scaled Hull DR \= Base Plating DR x scale\_multiplier (Medium x1 Power Armor remains 1x; sub-Medium drones round with min 1 if Base DR \> 0)" },  
        "shield\_dr": { "type": "integer", "minimum": 0, "description": "LAW-51 & LAW-61 Outer Vehicular Force Field Scaled Field DR \= Base Field DR x scale\_multiplier" },  
        "shield\_mp": {  
          "type": "integer",  
          "minimum": 0,  
          "description": "LAW-51, LAW-53 & LAW-61 Vehicular Shield Matrix Points \= 5 x shield\_dr (algebraically identical to 5 x Base Field DR x scale\_multiplier; 0 if unshielded)"  
        },  
        "defense\_cr": {  
          "type": "integer",  
          "minimum": 1,  
          "description": "10 \+ Pilot/AI AGI \+ Size Combat Mod \+ Handling Mod \+ System Bonuses (Defender Wins Ties per LAW-06)"  
        }  
      }  
    },  
    "udu\_mounts": {  
      "type": "object",  
      "description": "LAW-57 / RIP-099 Two-Class Tier 2 Mount Allocation Ledger (5 x Scale Usable Chassis Mounts on Medium+ hulls)",  
      "required": \[  
        "total\_mounts\_capacity",  
        "vft\_extra\_forms",  
        "usable\_mounts\_after\_vft\_tax",  
        "class\_a\_envelope\_mounts",  
        "class\_b\_discrete\_mounts",  
        "mounts\_allocated",  
        "reserve\_mounts\_remaining"  
      \],  
      "properties": {  
        "total\_mounts\_capacity": {  
          "type": "number",  
          "minimum": 0.05,  
          "description": "5 x Scale Multiplier on Medium+ frames (+ up to 1 Bonus Mastercraft Mount per TL)"  
        },  
        "vft\_extra\_forms": {  
          "type": "integer",  
          "minimum": 0,  
          "description": "Class A VFT Multi-Form Tax: \-10% (-0.5 x Scale, rounded up) per extra transformation mode"  
        },  
        "vft\_shift\_action": {  
          "type": "string",  
          "enum": \[  
            "None (Single-Form Chassis)",  
            "TL 3 Mechanical Hard Shift (Full-Round Action, \-2 Defense CR)",  
            "TL 4 Smart-Matter Fluid Shift (Move Action, 0 Penalty)",  
            "TL 5 Polymatter State Shift (Free Action 1/Round)"  
          \]  
        },  
        "usable\_mounts\_after\_vft\_tax": { "type": "number", "minimum": 0.05 },  
        "class\_a\_envelope\_mounts": {  
          "type": "number",  
          "minimum": 0,  
          "description": "Sum of Class A Hull-Envelope Mounts (k x Scale: Armor 1x-4x, Shields 2x-3x, Psionic Ward 1x, FTL 0.5x, Multi-Crew Consoles \[Scale \- 1\]M)"  
        },  
        "multi\_crew\_console\_mounts": {  
          "type": "number",  
          "minimum": 0,  
          "description": "0M on single-pilot/autonomous craft; (Scale \- 1\) Mounts on Large+ multi-crew hulls (each 1M PR 2 AI Core offsets up to 5 stations)"  
        },  
        "class\_b\_discrete\_mounts": {  
          "type": "number",  
          "minimum": 0,  
          "description": "Sum of Class B Discrete Hardpoint Mounts (0M Step 3 primary cockpit/core/engine/drive & 10-action Ready Drums; flat Mounts on Neural Pod 2M, Upgraded/Extra Drives 1-3M, Weapons 1-12M, Extra Ammo Bins 1-2M)"  
        },  
        "mounts\_allocated": {  
          "type": "number",  
          "minimum": 0,  
          "description": "class\_a\_envelope\_mounts \+ class\_b\_discrete\_mounts at or below usable\_mounts\_after\_vft\_tax"  
        },  
        "reserve\_mounts\_remaining": {  
          "type": "number",  
          "minimum": 0,  
          "description": "Unallocated Locker \= 100 kg (220 lb) / 100 Sockets per Mount, contrasted with Dedicated Cargo Bay \= 100 kg x Scale per Mount"  
        }  
      }  
    },  
    "economics": {  
      "type": "object",  
      "required": \[  
        "pricing\_mode",  
        "final\_crafting\_cr",  
        "complexity\_tier",  
        "credit\_value",  
        "pristine\_material\_cost\_50pct",  
        "scrap\_mass\_value\_required\_5x",  
        "annual\_upkeep\_2pct"  
      \],  
      "properties": {  
        "pricing\_mode": { "type": "string", "enum": \["Standard Single-Form EUFT", "VFT Differential (100% Primary \+ 80% Alternate)"\] },  
        "final\_crafting\_cr": { "type": "integer", "minimum": 0, "maximum": 80 },  
        "vft\_differential\_pricing": {  
          "type": "object",  
          "required": \["primary\_form\_cr", "primary\_form\_value\_cr", "alternate\_forms\_cr", "alternate\_forms\_discounted\_80pct\_cr"\],  
          "properties": {  
            "primary\_form\_cr": { "type": "integer", "minimum": 0 },  
            "primary\_form\_value\_cr": { "type": "integer", "minimum": 8 },  
            "alternate\_forms\_cr": {  
              "type": "array",  
              "items": { "type": "integer", "minimum": 0 }  
            },  
            "alternate\_forms\_discounted\_80pct\_cr": { "type": "number", "minimum": 0 }  
          }  
        },  
        "complexity\_tier": {  
          "type": "string",  
          "enum": \[  
            "Scrap / Trivial (CR 0)",  
            "Simple (CR 5)",  
            "Novice (CR 10)",  
            "Trained (CR 15)",  
            "Expert (CR 20)",  
            "Master (CR 25)",  
            "Grand Master (CR 30)",  
            "Pinnacle (CR 35)",  
            "Legendary (CR 40)",  
            "Mythic (CR 45)",  
            "Transcendent (CR 50)",  
            "Ascendant (Apex / Super-Capital) (CR 55)",  
            "Sovereign Playable Ceiling (CR 60)",  
            "Plot-Scale Megastructure (CR 65-80)"  
          \]  
        },  
        "credit\_value": { "type": "integer", "minimum": 8, "description": "8 Ꞓ floor accommodates CR 0 with \-1 CR Flaw (10 x 0.75 \= 8 Ꞓ rounded)" },  
        "pristine\_material\_cost\_50pct": { "type": "number", "minimum": 4 },  
        "scrap\_mass\_value\_required\_5x": { "type": "number", "minimum": 40 },  
        "annual\_upkeep\_2pct": { "type": "number", "minimum": 0 },  
        "disconnected\_systems\_credit\_value": { "type": "number", "minimum": 0, "description": "LAW-60 & LAW-61 credit summation: Class A Hull-Envelope systems (Armor, Shields, Psionic Wards, FTL Drives) summed at Standalone x1 EUFT Value x scale\_multiplier \+ Class B discrete hardpoints summed at 1x Standalone EUFT Value" },  
        "shipyard\_labor\_pool\_min": {  
          "type": "string",  
          "description": "Q-225 Shipyard Labor Pool: 1+ Solitary (Miniscule-Large) or Tier 4 Nanoforge Solo+ (1+ worker, x1,000 throughput per LAW-60), 10+ Workers Tier 3 Industrial Shipyard (Huge-Colossal), 100+ Specialists Tier 5 Genesis Orbital Shipyard (Enormous+)"  
        }  
      }  
    },  
    "propulsion": {  
      "type": "object",  
      "required": \[  
        "system\_type",  
        "base\_speed\_ft",  
        "base\_speed\_m",  
        "scaled\_tactical\_speed\_ft",  
        "scaled\_tactical\_speed\_m",  
        "handling\_mod"  
      \],  
      "properties": {  
        "system\_type": { "type": "string" },  
        "base\_speed\_ft": { "type": "number", "minimum": 0 },  
        "base\_speed\_m": { "type": "number", "minimum": 0, "description": "LAW-25 metric base speed parity" },  
        "scaled\_tactical\_speed\_ft": { "type": "number", "minimum": 0 },  
        "scaled\_tactical\_speed\_m": { "type": "number", "minimum": 0, "description": "LAW-25 metric scaled tactical speed parity" },  
        "handling\_mod": { "type": "integer" }  
      }  
    },  
    "automata\_core": {  
      "type": "object",  
      "description": "RIP-095 & LAW-33 Non-Sapient PR 0-2 Automata Core (Step 3 0M integral; STA omitted; PR 3+ sapient Synthetics route to Q-300 29 CP Playable Synthetic Foundation)",  
      "required": \["is\_automata"\],  
      "properties": {  
        "is\_automata": { "type": "boolean" },  
        "processor\_rating": {  
          "type": "integer",  
          "enum": \[0, 1, 2\],  
          "description": "Strictly PR 0-2 for non-sapient Automata (PR 0 \= 5 ranks/cap 5, PR 1 \= 10 ranks/cap 5, PR 2 \= 15 ranks/cap 6); PR 3+ sapient AI uses Q-300 OperatorCharacter"  
        },  
        "construct\_stamina\_null": { "type": "boolean", "description": "True when is\_automata is true (inorganic construct immunity)" },  
        "total\_skill\_ranks": { "type": "integer", "enum": \[5, 10, 15\] },  
        "max\_skill\_rank\_cap": { "type": "integer", "enum": \[5, 6\] },  
        "hard\_coded\_skills": {  
          "type": "array",  
          "items": { "type": "string" }  
        },  
        "initiative\_formula": { "type": "string", "description": "2d10 \+ AGI \+ Alertness \+ processor\_rating" },  
        "command\_bandwidth\_units": {  
          "type": "integer",  
          "minimum": 1,  
          "description": "Active 0 CP Automata units commanded simultaneously; capped at 1 \+ max(0, operator\_int) without a Drone Command Console per LAW-60"  
        },  
        "has\_drone\_command\_console": { "type": "boolean", "default": false },  
        "ew\_vulnerable": {  
          "type": "boolean",  
          "default": true,  
          "description": "LAW-60: 0 CP Automata remain vulnerable to EW, Knowledge \[Computers\] intrusion, and Machine Link hijacking, and never gain Companion Union Aspects or MCM Tier Sync"  
        }  
      }  
    },  
    "loadout": {  
      "type": "array",  
      "items": {  
        "type": "object",  
        "required": \["name", "mount\_class", "mounts\_used", "base\_damage", "scaled\_damage", "range\_dual"\],  
        "properties": {  
          "name": { "type": "string" },  
          "mount\_class": { "type": "string", "enum": \["Class A Envelope (k x Scale)", "Class B Discrete (Flat Mounts)"\] },  
          "mounts\_used": { "type": "number", "minimum": 0 },  
          "base\_damage": { "type": "string" },  
          "scaled\_damage": { "type": "string" },  
          "weapon\_penetration": { "type": "integer", "minimum": 0, "description": "LAW-02 & LAW-61 Scaled Weapon Penetration \= Base Penetration x scale\_multiplier (never abbreviated AP; Thermal Lance unified to Base Pen 10)" },  
          "range\_dual": { "type": "string", "description": "LAW-25 dual imperial and metric range (for example, 10 miles / 16 km or Self)" },  
          "ammo\_protocol": {  
            "type": "string",  
            "description": "LAW-57: Reactor-Fed (0M), 0M Ready Drum (10 actions / 4 salvoes), or \+1M/+2M Extra Ammo Bin (+0M/+2 CR CASE)"  
          },  
          "notes": { "type": "string" }  
        }  
      }  
    },  
    "hi\_fi\_visuals": {  
      "type": "object",  
      "description": "LAW-42 Rev. 2 Layer-1 and Layer-2 visual descriptors routed to 00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE (Tri-Modal: HI-FI INK default Graphic Novel General Art, optional HI-FI SKETCH Technical Line Art, optional HI-FI CHROMA Painted Realism Cover Art; LAW-55 retired — zero resolution tokens)",  
      "required": \["content\_prompt", "guidance\_prompt", "atmosphere"\],  
      "properties": {  
        "content\_prompt": { "type": "string" },  
        "guidance\_prompt": { "type": "string" },  
        "atmosphere": { "type": "string" },  
        "visual\_mode": { "type": "string", "enum": \["HI-FI INK", "HI-FI SKETCH", "HI-FI CHROMA"\], "default": "HI-FI INK" },  
        "form\_template": { "type": "string", "enum": \["MASTER", "CLOSE-UP", "CHARACTER CONCEPT SHEET", "ARCHITECTURAL ESTABLISHING SHOT", "VEHICLE / MECH DESIGN", "INTERIOR SPACE"\], "default": "VEHICLE / MECH DESIGN" }  
      }  
    }  
  }  
}

# ***III. VALIDATED CANONICAL EXEMPLARS (2 COMPLETE CHASSIS PROOFS)***

## ***3.1 EXEMPLAR A: AUTONOMOUS HEAVY WALKER (AEGIS-V AUTOMATED SIEGE WALKER — HUGE X5, CR 30 GRAND MASTER \[40,960 Ꞓ\], SYNCED WITH Q-297)***

* **LAW-57 / LAW-61 Mount, Shield MP & PR 2 Automata Proof:** Huge (x5 Scale \= 25 Usable Mounts): Class A Envelope \= 5M Nanocarbon Weave (1 x 5; Primary Hull DR 75 \[15 x 5 Scale\]) \+ 10M Kinetic Barrier (2 x 5, Outer Field DR 50 \[10 x 5 Scale\] \+ 250 MP \[5 x 50\], 25 MP/rd TL 4 regen) \= 15M; Class B Discrete \= 0M Step 3 PR 2 Core & Fusion Plant \+ 2M Reverse-Joint Myomer \+ 4M Heavy Railgun (20d10 Piercing, LAW-02 / LAW-61 Weapon Penetration 50 \[10 x 5 Scale\], 0M Ready Drum) \+ 1M Rotary Autocannon-Minigun (10d10 Piercing, 0M Ready Drum) \= 7M; Total \= 22 / 25 Mounts (3M reserve \= 300 kg / 660 lb locker or 1,500 kg / 3,300 lb Dedicated Cargo Bay); Hangar Garaging \= 5 Mounts (0.5 Modules); PR 2 Automata \= 15 Ranks (Cap 6), Initiative \= 2d10 \+ 2 (AGI) \+ 6 (Alertness) \+ 2 (PR) \= 2d10 \+ 10; Defense CR \= 10 \+ 2 (AGI) \- 4 (Huge) \+ 2 (Handling) \+ 2 (Mesh Telemetry) \= 12\.

{  
  "designation": "Aegis-V Automated Siege Walker",  
  "classification": "Heavy Autonomous Reverse-Joint Battle Walker",  
  "mitigation\_regime": "Regime 2: Hull-Scale Vehicle, Mecha & Starship",  
  "tech\_level": 4,  
  "meta\_level": 0,  
  "faction\_skin": "The Syndicate",  
  "size\_and\_scale": {  
    "size\_category": "Huge",  
    "scale\_multiplier": 5,  
    "garaging\_mode": "Hangar Bay Berth (Small+: 1 Mount per 1x Scale Multiplier)",  
    "locker\_nodes\_required": 0,  
    "garaging\_mounts\_required": 5,  
    "garaging\_modules\_required": 0.5  
  },  
  "structure\_and\_defense": {  
    "table\_base\_sp\_precalculated": 250,  
    "tl\_sp\_multiplier": 3.0,  
    "final\_sp": 750,  
    "system\_failure\_threshold\_50pct": 375,  
    "destroyed\_threshold\_neg\_50pct": \-375,  
    "armor\_dr": 75,  
    "shield\_dr": 50,  
    "shield\_mp": 250,  
    "defense\_cr": 12  
  },  
  "udu\_mounts": {  
    "total\_mounts\_capacity": 25,  
    "vft\_extra\_forms": 0,  
    "vft\_shift\_action": "None (Single-Form Chassis)",  
    "usable\_mounts\_after\_vft\_tax": 25,  
    "class\_a\_envelope\_mounts": 15,  
    "multi\_crew\_console\_mounts": 0,  
    "class\_b\_discrete\_mounts": 7,  
    "mounts\_allocated": 22,  
    "reserve\_mounts\_remaining": 3  
  },  
  "economics": {  
    "pricing\_mode": "Standard Single-Form EUFT",  
    "final\_crafting\_cr": 30,  
    "complexity\_tier": "Grand Master (CR 30)",  
    "credit\_value": 40960,  
    "pristine\_material\_cost\_50pct": 20480,  
    "scrap\_mass\_value\_required\_5x": 204800,  
    "annual\_upkeep\_2pct": 819.2,  
    "shipyard\_labor\_pool\_min": "Minimum 10-Worker Tier 3 Industrial Shipyard or Tier 4 Nanoforge"  
  },  
  "propulsion": {  
    "system\_type": "Reverse-Joint Myomer Actuators (TL 4)",  
    "base\_speed\_ft": 40,  
    "base\_speed\_m": 12.2,  
    "scaled\_tactical\_speed\_ft": 200,  
    "scaled\_tactical\_speed\_m": 61.0,  
    "handling\_mod": 2  
  },  
  "automata\_core": {  
    "is\_automata": true,  
    "processor\_rating": 2,  
    "construct\_stamina\_null": true,  
    "total\_skill\_ranks": 15,  
    "max\_skill\_rank\_cap": 6,  
    "hard\_coded\_skills": \["Heavy Weapons 6", "Alertness 6", "Piloting 3"\],  
    "initiative\_formula": "2d10 \+ 2 (AGI) \+ 6 (Alertness) \+ 2 (PR) \= 2d10 \+ 10"  
  },  
  "loadout": \[  
    {  
      "name": "PR 2 Heuristic Automata Core & Primary Fusion Plant (Step 3 Integral)",  
      "mount\_class": "Class B Discrete (Flat Mounts)",  
      "mounts\_used": 0,  
      "base\_damage": "N/A",  
      "scaled\_damage": "Autonomous Triage (15 Ranks, Cap 6)",  
      "weapon\_penetration": 0,  
      "range\_dual": "Self",  
      "ammo\_protocol": "Reactor-Fed (0M)",  
      "notes": "Step 3 baseline core and reactor occupy 0 Mounts per LAW-57"  
    },  
    {  
      "name": "Reverse-Joint Myomer Actuators (TL 4 Upgraded Propulsion)",  
      "mount\_class": "Class B Discrete (Flat Mounts)",  
      "mounts\_used": 2,  
      "base\_damage": "N/A",  
      "scaled\_damage": "Speed 200 ft / 61 m per round (40 ft / 12.2 m x 5 Scale)",  
      "weapon\_penetration": 0,  
      "range\_dual": "Self",  
      "ammo\_protocol": "Reactor-Fed (0M)",  
      "notes": "+10 ft / 3 m Base Speed, \+2 Athletics (Jump) checks, bundled Myomer"  
    },  
    {  
      "name": "Nanocarbon Weave Hull Plating",  
      "mount\_class": "Class A Envelope (k x Scale)",  
      "mounts\_used": 5,  
      "base\_damage": "N/A",  
      "scaled\_damage": "Primary Hull DR 75 \[15 x 5 Scale\] (Self-Repairing 1 SP/hr)",  
      "weapon\_penetration": 0,  
      "range\_dual": "Self",  
      "ammo\_protocol": "Passive Envelope (0M)",  
      "notes": "1 x Scale Multiplier (5 Mounts)"  
    },  
    {  
      "name": "Kinetic Barrier Generator",  
      "mount\_class": "Class A Envelope (k x Scale)",  
      "mounts\_used": 10,  
      "base\_damage": "N/A",  
      "scaled\_damage": "Outer Field DR 50 \[10 x 5 Scale\] \+ 250 MP \[5 x 50\] (25 MP/rd TL 4 regen)",  
      "weapon\_penetration": 0,  
      "range\_dual": "Self",  
      "ammo\_protocol": "Reactor-Fed (0M)",  
      "notes": "2 x Scale Multiplier (10 Mounts); blocks Called Shots & Critical System Failures while MP at least 1"  
    },  
    {  
      "name": "Heavy Railgun (Linear Cannon)",  
      "mount\_class": "Class B Discrete (Flat Mounts)",  
      "mounts\_used": 4,  
      "base\_damage": "4d10 Piercing",  
      "scaled\_damage": "20d10 Piercing",  
      "weapon\_penetration": 50,  
      "range\_dual": "10 miles / 16 km (2 miles / 3.2 km x 5 Scale)",  
      "ammo\_protocol": "0M Integral 10-Action Ready Drum",  
      "notes": "LAW-02 / LAW-61 Weapon Penetration 50 \[10 x 5 Scale\]"  
    },  
    {  
      "name": "Rotary Autocannon-Minigun",  
      "mount\_class": "Class B Discrete (Flat Mounts)",  
      "mounts\_used": 1,  
      "base\_damage": "2d10 Piercing",  
      "scaled\_damage": "10d10 Piercing",  
      "weapon\_penetration": 0,  
      "range\_dual": "10,000 ft / 3,048 m (2,000 ft / 610 m x 5 Scale)",  
      "ammo\_protocol": "0M Integral 10-Action Ready Drum",  
      "notes": "Auto-Fire Point Defense suppression (LAW-36 normalized)"  
    }  
  \],  
  "hi\_fi\_visuals": {  
    "content\_prompt": "24-foot (7.3-meter) Huge bipedal reverse-jointed autonomous siege walker with dorsal linear railgun spine, chin rotary six-barrel autocannon, and hexagonal shield-emitter shoulders, zero pilot canopy",  
    "guidance\_prompt": "Seamless matte-white Syndicate nanocarbon carapace contrasted with void black sensor apertures and recessed cyan telemetry ribbons",  
    "atmosphere": "Diffuse clean-room corporate hangar gantry with faint hexagonal kinetic-barrier refraction",  
    "visual\_mode": "HI-FI INK",  
    "form\_template": "VEHICLE / MECH DESIGN"  
  }  
}

## ***3.2 EXEMPLAR B: PILOTED VFT DUAL-MODE AERO-MECHA (ASCENDANCY VF-9 SKY-LANCER — LARGE X2, 1 EXTRA VFT FORM, SYNCED WITH Q-296)***

* **LAW-57 / LAW-61 Mount, VFT Tax & Differential Pricing Proof:** Large (x2 Scale \= 10 Base Mounts) with vft\_extra\_forms \= 1 (TL 4 Fluid Move-Action shift between Aero-Interceptor and Humanoid Strike Mode) deducts \-10 percent (-0.5 x 2 \= \-1 Mount) Class A VFT transformation tax \= 9 Usable Mounts: Class A Envelope \= 2M Nanocarbon Weave (1 x 2; Primary Hull DR 30 \[15 x 2 Scale\]) \= 2M; Class B Discrete \= 2M Anti-Gravity Repulsorlift/Vectored Drive \+ 2M Armored Trans-Neural Link Pod \+ 1M Pulse Laser Battery (4d8 Radiant) \+ 2M Mecha Beam Saber (10d8 Radiant, LAW-02 / LAW-61 Weapon Penetration 20 \[10 x 2 Scale\]) \= 7M; Total \= 9 / 9 Usable Mounts exact. VFT Differential Costing: Primary Form (CR 35 Pinnacle \= 163,840 Ꞓ) \+ 80 percent of Alternate Form (0.80 x CR 30 \[40,960 Ꞓ\] \= 32,768 Ꞓ) \= 196,608 Ꞓ (98,304 Ꞓ Pristine Materials; 3,932.16 Ꞓ Annual 2% Upkeep).

{  
  "designation": "Ascendancy VF-9 Sky-Lancer",  
  "classification": "Dual-Mode VFT Aero-Interceptor / Humanoid Strike Mecha",  
  "mitigation\_regime": "Regime 2: Hull-Scale Vehicle, Mecha & Starship",  
  "tech\_level": 4,  
  "meta\_level": 0,  
  "faction\_skin": "The Ascendancy",  
  "size\_and\_scale": {  
    "size\_category": "Large",  
    "scale\_multiplier": 2,  
    "garaging\_mode": "Hangar Bay Berth (Small+: 1 Mount per 1x Scale Multiplier)",  
    "locker\_nodes\_required": 0,  
    "garaging\_mounts\_required": 2,  
    "garaging\_modules\_required": 0.2  
  },  
  "structure\_and\_defense": {  
    "table\_base\_sp\_precalculated": 100,  
    "tl\_sp\_multiplier": 2.0,  
    "final\_sp": 200,  
    "system\_failure\_threshold\_50pct": 100,  
    "destroyed\_threshold\_neg\_50pct": \-100,  
    "armor\_dr": 30,  
    "shield\_dr": 0,  
    "shield\_mp": 0,  
    "defense\_cr": 16  
  },  
  "udu\_mounts": {  
    "total\_mounts\_capacity": 10,  
    "vft\_extra\_forms": 1,  
    "vft\_shift\_action": "TL 4 Smart-Matter Fluid Shift (Move Action, 0 Penalty)",  
    "usable\_mounts\_after\_vft\_tax": 9,  
    "class\_a\_envelope\_mounts": 2,  
    "multi\_crew\_console\_mounts": 0,  
    "class\_b\_discrete\_mounts": 7,  
    "mounts\_allocated": 9,  
    "reserve\_mounts\_remaining": 0  
  },  
  "economics": {  
    "pricing\_mode": "VFT Differential (100% Primary \+ 80% Alternate)",  
    "final\_crafting\_cr": 35,  
    "vft\_differential\_pricing": {  
      "primary\_form\_cr": 35,  
      "primary\_form\_value\_cr": 163840,  
      "alternate\_forms\_cr": \[30\],  
      "alternate\_forms\_discounted\_80pct\_cr": 32768  
    },  
    "complexity\_tier": "Pinnacle (CR 35)",  
    "credit\_value": 196608,  
    "pristine\_material\_cost\_50pct": 98304,  
    "scrap\_mass\_value\_required\_5x": 983040,  
    "annual\_upkeep\_2pct": 3932.16,  
    "shipyard\_labor\_pool\_min": "Solitary Master Artisan or Tier 3-4 Aero-Foundry"  
  },  
  "propulsion": {  
    "system\_type": "Anti-Gravity Repulsorlift / Vectored Aero-Thrust (TL 4 Fluid VFT Shift)",  
    "base\_speed\_ft": 80,  
    "base\_speed\_m": 24.4,  
    "scaled\_tactical\_speed\_ft": 160,  
    "scaled\_tactical\_speed\_m": 48.8,  
    "handling\_mod": 4  
  },  
  "automata\_core": { "is\_automata": false },  
  "loadout": \[  
    {  
      "name": "Anti-Gravity Repulsorlift & Vectored Aero-Thrust Drive",  
      "mount\_class": "Class B Discrete (Flat Mounts)",  
      "mounts\_used": 2,  
      "base\_damage": "N/A",  
      "scaled\_damage": "Speed 160 ft / 48.8 m per round (80 ft / 24.4 m x 2 Scale)",  
      "weapon\_penetration": 0,  
      "range\_dual": "Self",  
      "ammo\_protocol": "Reactor-Fed (0M)",  
      "notes": "Move Action TL 4 VFT Fluid Shift between Interceptor and Humanoid Strike Mode"  
    },  
    {  
      "name": "Nanocarbon Weave Hull Plating",  
      "mount\_class": "Class A Envelope (k x Scale)",  
      "mounts\_used": 2,  
      "base\_damage": "N/A",  
      "scaled\_damage": "Primary Hull DR 30 \[15 x 2 Scale\] (Self-Repairing 1 SP/hr)",  
      "weapon\_penetration": 0,  
      "range\_dual": "Self",  
      "ammo\_protocol": "Passive Envelope (0M)",  
      "notes": "1 x Scale Multiplier (2 Mounts)"  
    },  
    {  
      "name": "Armored Trans-Neural Link Pod",  
      "mount\_class": "Class B Discrete (Flat Mounts)",  
      "mounts\_used": 2,  
      "base\_damage": "N/A",  
      "scaled\_damage": "+2 Initiative & \+2 Reflex / Vehicular Defense",  
      "weapon\_penetration": 0,  
      "range\_dual": "Self",  
      "ammo\_protocol": "Reactor-Fed (0M)",  
      "notes": "Pilot AGI \+4, Large \-2, Interceptor Handling \+4, Neural Pod \+0/+2 \= Defense CR 16"  
    },  
    {  
      "name": "Pulse Laser Battery",  
      "mount\_class": "Class B Discrete (Flat Mounts)",  
      "mounts\_used": 1,  
      "base\_damage": "2d8 Radiant",  
      "scaled\_damage": "4d8 Radiant",  
      "weapon\_penetration": 0,  
      "range\_dual": "6,000 ft / 1,830 m (3,000 ft / 915 m x 2 Scale)",  
      "ammo\_protocol": "Reactor-Fed (0M)",  
      "notes": "Accurate (+1 Strike); Siege (x2 against Structures)"  
    },  
    {  
      "name": "Mecha Beam Saber",  
      "mount\_class": "Class B Discrete (Flat Mounts)",  
      "mounts\_used": 2,  
      "base\_damage": "5d8 Radiant",  
      "scaled\_damage": "10d8 Radiant",  
      "weapon\_penetration": 20,  
      "range\_dual": "Reach 10 ft / 3 m",  
      "ammo\_protocol": "Reactor-Fed (0M)",  
      "notes": "Humanoid Mode; LAW-02 Weapon Penetration 10"  
      "notes": "Humanoid Mode; LAW-02 / LAW-61 Weapon Penetration 20 \[10 x 2 Scale\]"  
  \],  
  "hi\_fi\_visuals": {  
    "content\_prompt": "15-foot (4.6-meter) Large swept-wing variable-geometry aero-mecha mid-shift into humanoid strike stance, ignited radiant plasma beam saber in right manipulator and wing-root pulse laser pods",  
    "guidance\_prompt": "Solar-gold and alabaster Ascendancy composite hull plating with cobalt thruster plumes",  
    "atmosphere": "High-stratosphere carrier flight deck above sunlit orbital cloudbanks against upper-atmosphere void black",  
    "visual\_mode": "HI-FI INK",  
    "form\_template": "VEHICLE / MECH DESIGN"  
  }  
}
