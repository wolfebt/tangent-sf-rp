---
id: "doc-architect-99-schema-equipmentandweaponry"
name: "Schema: Equipment & Weaponry"
fileName: "99.Schema.EquipmentAndWeaponry.md"
relPath: "architect/schemas/99.Schema.EquipmentAndWeaponry.md"
driveDocId: "1ln97GscJSJ_pNtCTpKzA3_hevt7pBj2aDWhPKD2FwHs"
isMasterDoc: false
masterDocId: "doc-architect-99-schema-bastionlinterandvalidator"
category: "architect_matrix"
parent: "doc-architect-99-schema-bastionlinterandvalidator"
order: 50
perspective: "architect"
entry_type: "JSON Schema Spec"
tl: 3
ml: 0
cost: 0
tags: ["architect","core-rules","modular-rule","schemas","99.schema.equipmentandweaponry","matrix"]
updatedAt: "2026-12-20T07:56:35.047Z"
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



# ***99.SCHEMA.EQUIPMENTANDWEAPONRY***

## ***TIER 0/1 EQUIPMENT, WEAPONRY, DIMINISHING RETURNS ARMOR, COMPANION COHORT & COSMIC ENTITY JSON SCHEMA***

* **Consolidation Queue ID & Sub-Module Role:** Q-301 (\[CLEAN-EDITION SUB-MODULE 02 OF 06 IN SCHEMAS\])  
* **SSOT Pointer & Compendium Path:** \[SSOT POINTER — LAW-26\] Sub-Module 02 of 06 inside [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3) / [architect/](https://drive.google.com/drive/folders/1hlVYEu4vN7swtb37fw4ozpDu1d4ZoyAM) / [schemas/](https://drive.google.com/drive/folders/1yXXxaQXTrySFM_9aoUvNY7Q-kNEPshvm), governed by [99\. TECHNOLOGY](https://docs.google.com/document/d/1Gl4Az3WPt2GOnOTxrm1lgWG-iMwW4ygkZFMbHEvw9UI/edit), [99\. MODULAR COMPANION MATRIX](https://docs.google.com/document/d/1jmy9uGcsr76XemeTP69VNgkjrIaCPy5KH6Qk74WpBM8/edit), [05.00.CosmicEntities](https://docs.google.com/document/d/1Ij1mqu7qXJ0r6JeIfso3pYq8IUclfe_hLjf2SDL4_N0/edit), and [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit).  
* **Related Compendium Modules:** [99.Tech.Equipment.Framework](https://docs.google.com/document/d/1_Al-m81YEiUeUvSIFXJ2Uqj8_yj59oigZZPIBuenJ2M/edit) (Q-293), [99.Tech.Equipment.SystemsAndMastercrafting](https://docs.google.com/document/d/1igDK2495HCmfImsbqG2m9rZJjGEAjT5eI9nwIdPTJ4U/edit) (Q-294), [99.Tech.Weaponry.ForgeProtocol](https://docs.google.com/document/d/1xEIg2SsUDRPCyTLxVeovyQakecAq9sbsbx9O1AMufWQ/edit) (Q-298), [99.Tech.Weaponry.Catalog](https://docs.google.com/document/d/1bMO6g8-Jyk7hR2rxWc1OzUP6Q8XSAp7f4QN5w0P535g/edit) (Q-299), [99.Tech.Armor.DesignAndCatalog](https://docs.google.com/document/d/1pl6WfYBhRiKRhsdSiHmSMjkyGo4Vx0WMj8v3h1MFJbk/edit) (Q-288), [99.Tech.Armor.EconomyAndExemplars](https://docs.google.com/document/d/1Xu8cwdGj06YsPNiubWxJqN-kCRJ2YLv9aJ7VEUIYRd0/edit) (Q-289), [99.Tech.Augmentations.Cybernetic](https://docs.google.com/document/d/1sRDlk7fjx2mFv1H34Y6VrRAw7IIx2uG_JDP3Kwok0Po/edit) (Q-290), [99.Companion.FunctionAndExamples](https://docs.google.com/document/d/1fCXnBtB6mXp5IYKBzJ9df0GqSdZq2tTGR2eT6kS_DQQ/edit) (Q-268), [05.00.CosmicEntities](https://docs.google.com/document/d/1Ij1mqu7qXJ0r6JeIfso3pYq8IUclfe_hLjf2SDL4_N0/edit) (Q-254), [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (00.03), [99.Schema.OperatorCharacter](https://docs.google.com/document/d/1S4sXTSi-EYWoXTRovItgRvItq571dhki7UadWGjHxso/edit) (Q-300), [99.Schema.BastionLinterAndValidator](https://docs.google.com/document/d/15-JNKdWYwzc7Kgj2VS-Y-xspd5pVv8XyjAfiLjNhhV4/edit) (Q-305), [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit), and [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Canonical Authorities Reconciled:** [Source A (99.Schema.EquipmentAndWeaponry.md)](https://drive.google.com/file/d/1102CA5F51rB-Y55FSkSoOVlEdAkHDbRp/view?usp=drivesdk), [99.Tech.Equipment.Framework](https://docs.google.com/document/d/1_Al-m81YEiUeUvSIFXJ2Uqj8_yj59oigZZPIBuenJ2M/edit), [99.Tech.Weaponry.ForgeProtocol](https://docs.google.com/document/d/1xEIg2SsUDRPCyTLxVeovyQakecAq9sbsbx9O1AMufWQ/edit), [99.Tech.Armor.EconomyAndExemplars](https://docs.google.com/document/d/1Xu8cwdGj06YsPNiubWxJqN-kCRJ2YLv9aJ7VEUIYRd0/edit), [05.00.CosmicEntities](https://docs.google.com/document/d/1Ij1mqu7qXJ0r6JeIfso3pYq8IUclfe_hLjf2SDL4_N0/edit), and [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit).

# ***I. PURPOSE, ARCHITECTURAL ROLE & DETERMINISTIC VALIDATION INVARIANTS***

This specification defines Sub-Module 02 of 06 in the BASTION JSON Validation Suite (equipment\_weaponry\_entity.schema.json, JSON Schema Draft 2020-12 serialized in 100 percent plain-text meta-keys "schema\_uri" and "schema\_id") governing Tier 0 Personal Augmentations, Tier 1 Personal Weaponry, Tier 1 Multi-Domain Armor Loadouts, Tier 1 General Equipment & Meta-Tech, 40-CP Modular Companion Cohorts ([99\. MODULAR COMPANION MATRIX](https://docs.google.com/document/d/1jmy9uGcsr76XemeTP69VNgkjrIaCPy5KH6Qk74WpBM8/edit)), and 25-CP Net Non-Corporeal Cosmic Entity Stat-Blocks ([05.00.CosmicEntities](https://docs.google.com/document/d/1Ij1mqu7qXJ0r6JeIfso3pYq8IUclfe_hLjf2SDL4_N0/edit)). Every BASTION export or virtual tabletop payload validated against this schema enforces six deterministic laws:

1. **Deterministic 2d10 Combat, 23 Damage Types, Critical Hit & Fumble Math (LAW-06 & LAW-48):** Weapon attack rolls resolve on 2d10 \+ Canonical [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit) Combat/Channeling Skill Rank (Melee, Ranged, Unarmed, Ballistic, Heavy Weapons, Energy, Heavy Energy, Athletics, or Attune) \+ Attribute Modifier \+ Modifiers against Defense CR (Defender Wins All Opposed Ties). Damage resolves across all 23 Canonical Damage Types codified in [99.Tech.Weaponry.ForgeProtocol](https://docs.google.com/document/d/1xEIg2SsUDRPCyTLxVeovyQakecAq9sbsbx9O1AMufWQ/edit) and [99.Tech.Weaponry.Catalog](https://docs.google.com/document/d/1bMO6g8-Jyk7hR2rxWc1OzUP6Q8XSAp7f4QN5w0P535g/edit). Critical Hits (Natural 20, or expanded threat 19, 18\) add \+10 to the rolled dice value (20 becomes 30, 19 becomes 29), inflict 2x Base Weapon Damage Dice \+ Static Modifiers, and trigger the weapon's Critical Effect & Hit Location Impediment (lethal weapon strikes target Health directly with zero Vitality-to-Health bypass; consolidating standard single-action attacks into 2x / 3x / 4x base dice requires the Precision Strike Combat Feature chain). Fumbles (Natural 2 / double-1s on 2d10, or expanded 2–3 on Unreliable arms) replace the rolled dice value with a flat \-10 (Base Modifier \- 10\) and trigger a mechanical complication.  
2. **6-Layer Post-Hit Mitigation Cascade & Cross-Domain Diminishing Returns Armor Stacking (LAW-02, LAW-03, LAW-51, LAW-53 & LAW-60):** Same-domain worn garments use only the single highest item DR while accumulating mobility and speed friction penalties. Across distinct defensive domains (Biological, Cybernetic/Subdermal, Metaphysical, and Wearable Garment / Powered Exosuit), Damage Resistance stacks via Cross-Domain Diminishing Returns (stacking\_model \= "diminishing\_returns"): Effective Stacked DR \= Highest\_Domain\_DR \+ sum(ceil\[Additional\_Domain\_DR / 5\]). Incoming hits resolve sequentially across Layer 1 Aura Resistance to Layer 2 Pre-Matrix Force Field DR and Matrix Points (MP \= 5 x Field DR strictly per LAW-51 and LAW-60; Field DR ignores standard Weapon Penetration, while harmonic Disruption halves Field DR or collapses Light Field DR and routes 0-MP overflow as a 50/50 Concussive split per LAW-18) to Layer 3 Barrier Protection to Layer 4 Cross-Domain Stacked Armor DR minus Weapon Penetration (AP stands exclusively for Award Points) to Layer 5 Corpus to Layer 6 Stamina Base Toughness (or Wisdom Metaphysical Toughness on Non-Corporeal Entities) down to a 0 minimum damage floor.  
3. **Base-5 EUFT Valuation, Skill-Stage Complexity Tiers, 10:1 UDU Hierarchy & Highest-Complexity \+ Disconnected Component Credit Summation (LAW-08, LAW-13, LAW-35, LAW-56 & LAW-60):** Credit values obey Base\_5\_CR \= floor(CR / 5\) x 5 and Value \= round(10 x 4^\[Base\_5\_CR / 5\] x Linear Micro-Modifier) (+1 CR \= x1.30, \+2 CR \= x1.75, \+3 CR \= x2.30, \+4 CR \= x3.00, \-1 CR Flaw \= x0.75, \-2 CR Flaw \= x0.575, \-5 CR Down-Tier TL or Jury-Rigged \= x0.25 across Complexity Tiers CR 0 Scrap through CR 60 Sovereign Playable Ceiling \= 167,772,160 Cr), with 50 percent Pristine Material Cost, 10 percent Scavenged Scrap Value (5x Item Credit Value in raw scrap mass required for salvage fabrication), mandatory EUFT Credit/WS pricing on all civilian and invasive implants (LAW-13), 0 KP Resonance/Aether-Cell power on Meta-Tech (LAW-20), 10 Nodes \= 1 Socket, 10 Sockets \= 1 Mount, 10 Mounts \= 1 Module, and multi-component systems priced via Highest-Complexity \+ Disconnected Component Credit Summation (+25% Integration Surcharge for 0-Socket hard-wiring per LAW-60).  
4. **Modular Companion Cohort Architecture (40 CP x Stage Baseline — Q-266 to Q-268, LAW-59 / RIP-101):** Validates player-bound Companions unlocked via the 3 CP Standard Companion Feature (2 CP Recommended, minimum 1 CP) at 40 CP x Stage Companion Capacity rooted in the Unified Species Engine (Base Creature Build CP \+ Union Surplus CP \= 40 CP x Stage \+ Bond Sub-Feature Capacity; \+40 CP per extra Stage; 1 AP \= 1 CP Tithe; retiring legacy 15/25 CP split), enforcing Zero Stamina Pool Scaling (Base 30 Vitality / Base 30 Health Biological or Base 60 SP Synthetic/Construct, \+5 per 1 CP).  
5. **Non-Corporeal Cosmic Entity Architecture — 25 CP Net** ([05.00.CosmicEntities](https://docs.google.com/document/d/1Ij1mqu7qXJ0r6JeIfso3pYq8IUclfe_hLjf2SDL4_N0/edit) Q-254 & LAW-11): Validates Architect-Controlled Non-Corporeal Resonance entities (playable Operator gear and personas cap strictly at TL 5 / ML 5; TL 6 and ML 6 are restricted to Non-Player Precursor and Cosmic profiles per LAW-11) under Universal Straight CP Pricing: \+50 CP Mental Attributes (+10 across INT, WIS, CHA) \+ 20 CP Entity Skills (20 Ranks) \+ 30 CP Innate Entity Features (Awakened x6 \[12 CP\] \+ Non-Typical Anatomy \[4 CP\] \+ Semi-Corporeal \[4 CP\] \+ Invisible \[4 CP\] \+ Alter Form Elite \[4 CP\] \+ Telepathic \[2 CP\]) \= 100 CP Gross Positive minus 75 CP No Physical Form (three Non-Attributes STR/AGI/STA at \-25 CP each, 100 percent exempt from the \+10 CP Personal Hindrance Cap) \= 25 CP Net (with modular cross-walk to the 24 CP Entity Type Chassis in [99.Species.ChassisAndMovement](https://docs.google.com/document/d/1RD6gYOvR2HOVDB_8I10alSyOXzLczUIvlRg9Zc1d4pg/edit)), Base 60 SP (+5 SP per 1 CP), Stability Points \= WIS \+ 5, Layer 6 Wisdom Metaphysical Toughness, Essence \= INT \+ WIS \+ CHA \+ Attune Rank (+5 per 1 CP), and Aetherite Focus UDU Avatar Projection (1 Socket \= Medium 1x, 1 Mount \= Huge 5x, 1 Module \= Gargantuan+ 10x+).  
6. **Dual Units, Secular Polity Skins & Tri-Modal HI-FI Delegation (LAW-25, LAW-36, LAW-37 & LAW-42 Rev. 2):** Enforces dual imperial and metric range/speed fields (ft and m), secular polity nomenclature across all 12 Major Polities, and optional Layer-1/Layer-2 hi\_fi\_visuals (defaulting to HI-FI INK, with optional HI-FI SKETCH and HI-FI CHROMA; LAW-55 retired — zero resolution tokens) delegated for Layer-3 rendering exclusively to [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit).

### ***ENGINEERING SUB-OBJECT SPECIFICATION MATRIX***

| Sub-Schema Block | Required Properties | Mathematical Validation Constraint |
| :---- | :---- | :---- |
| **udu\_allocation** | tier\_0\_nodes, tier\_1\_sockets, tier\_2\_mounts | Enforces exact 10:1 scaling (tier\_0\_nodes \= 10 x tier\_1\_sockets \= 100 x tier\_2\_mounts) |
| **euft\_economics** | base\_cr\_tier (multipleOf 5), micro\_modifier\_delta (-5 to 4), final\_item\_cr, complexity\_tier, credit\_value, pristine\_material\_cost\_50pct, scrap\_salvage\_value\_10pct, scrap\_mass\_value\_required\_5x | credit\_value \= round(10 x 4^\[base\_cr\_tier / 5\] x micro\_multiplier); pristine \= 0.5 x credit\_value; scrap\_salvage \= 0.1 x credit\_value; scrap\_mass \= 5 x credit\_value (LAW-08, LAW-35 & LAW-56) |
| **augmentation\_profile & equipment\_profile** | augmentation\_domain, invasiveness, cp\_cost, nodes\_occupied, stigma\_tier ; gear\_category, governing\_skill, power\_source, operational\_effect | Enforces LAW-05 straight CP implant pricing, 200-Node humanoid ceiling, LAW-13 mandatory EUFT Cr/WS cost, and LAW-20 0 KP Meta-Tech power |
| **weapon\_profile** | weapon\_class, governing\_skill (1.07 enum), damage\_dice, damage\_domain (23 canonical types), penetration, critical\_protocol, fumble\_protocol, range\_increment\_ft, range\_increment\_m | critical\_protocol.score\_bonus \== 10, base\_dice\_multiplier \== 2; fumble\_protocol.replaced\_dice\_value \== \-10; LAW-25 dual ft/m range parity |
| **armor\_layering\_profile** | force\_field\_dr, force\_field\_mp, layers\_worn\[\], stacking\_model ("diminishing\_returns"), effective\_stacked\_dr, stamina\_base\_toughness, total\_damage\_mitigation, cumulative\_agility\_penalty, cumulative\_speed\_penalty\_ft, cumulative\_speed\_penalty\_m, suit\_structure\_points | primary\_domain\_dr \= Highest\_Domain\_DR \+ sum(ceil\[Additional\_Domain\_DR / 5\]); total\_damage\_mitigation \= primary\_domain\_dr \+ stamina\_base\_toughness (LAW-02, LAW-03, LAW-51 & LAW-53) |
| **companion\_cohort\_profile** | companion\_feature\_cp\_paid, companion\_feature\_stages, base\_creature\_cp, union\_surplus\_cp, total\_cohort\_cp, size\_category, chassis\_biology, pools | total\_cohort\_cp \= base\_creature\_cp \+ union\_surplus\_cp \= 40 CP x Stage \+ bond\_subfeature\_capacity\_cp \+ ap\_tithe\_cp (LAW-59); pools scale at \+5 per 1 CP from size-adjusted Base 30/30 or Base 60 SP |
| **cosmic\_entity\_profile** | ontological\_classification, cp\_package\_audit, attributes (STR/AGI/STA 0 or null), non\_corporeal\_pools, aetherite\_avatar\_projection | net\_species\_cp \= mental\_attributes\_cp (50) \+ innate\_skills\_cp (20) \+ innate\_features\_cp (30) \- 75 \= 25 CP Net; total\_sp \= 60 \+ 5 x cp\_spent\_on\_sp; stability \= WIS \+ 5; Layer 6 metaphysical\_toughness\_from\_wis \= WIS |

## ***II. CANONICAL JSON SCHEMA (EQUIPMENT\_WEAPONRY\_ENTITY.SCHEMA.JSON)***

{  
  "schema\_uri": "https\://json-schema.org/draft/2020-12/schema",  
  "schema\_id": "https\://tangent-rpg.bastion/schemas/equipment\_weaponry\_entity.schema.json",  
  "title": "Tangent Tier 0/1 Equipment, Weaponry, Diminishing Returns Armor, Companion Cohort & Cosmic Entity Schema (Clean Edition)",  
  "type": "object",  
  "required": \["asset\_category", "designation", "tech\_level", "meta\_level", "faction\_skin"\],  
  "properties": {  
    "asset\_category": {  
      "type": "string",  
      "enum": \[  
        "Tier 0 Augmentation",  
        "Tier 1 Weapon",  
        "Tier 1 Armor Loadout",  
        "Tier 1 Equipment",  
        "Companion Cohort Profile",  
        "Cosmic Entity Profile"  
      \]  
    },  
    "designation": { "type": "string" },  
    "tech\_level": {  
      "type": "integer",  
      "minimum": 0,  
      "maximum": 6,  
      "description": "Playable Operator hardware caps strictly at TL 5 per LAW-11; TL 6 is restricted to Architect-Controlled Precursor/Artifact phenomena"  
    },  
    "meta\_level": {  
      "type": "integer",  
      "minimum": 0,  
      "maximum": 6,  
      "description": "Playable Operator Meta-Tech caps strictly at ML 5 per LAW-11; ML 6 is restricted to Architect-Controlled Cosmic Entities and Precursor relics"  
    },  
    "faction\_skin": { "type": "string", "description": "Canonical secular or cultural polity paradigm (LAW-36 & LAW-37)" },  
    "udu\_allocation": {  
      "type": "object",  
      "required": \["tier\_0\_nodes", "tier\_1\_sockets", "tier\_2\_mounts"\],  
      "properties": {  
        "tier\_0\_nodes": { "type": "number", "minimum": 0, "description": "10 Nodes \= 1 Socket" },  
        "tier\_1\_sockets": { "type": "number", "minimum": 0, "description": "10 Sockets \= 1 Mount" },  
        "tier\_2\_mounts": { "type": "number", "minimum": 0, "description": "10 Mounts \= 1 Module" }  
      }  
    },  
    "euft\_economics": {  
      "type": "object",  
      "required": \[  
        "base\_cr\_tier",  
        "micro\_modifier\_delta",  
        "final\_item\_cr",  
        "complexity\_tier",  
        "credit\_value",  
        "pristine\_material\_cost\_50pct",  
        "scrap\_salvage\_value\_10pct",  
        "scrap\_mass\_value\_required\_5x"  
      \],  
      "properties": {  
        "base\_cr\_tier": { "type": "integer", "multipleOf": 5, "minimum": 0, "maximum": 80 },  
        "micro\_modifier\_delta": {  
          "type": "integer",  
          "minimum": \-5,  
          "maximum": 4,  
          "description": "-5 Down-Tier TL / Jury-Rigged (x0.25 per LAW-35), \-2 Flaw (x0.575), \-1 Flaw (x0.75), 0 (x1.0), \+1 (x1.30), \+2 (x1.75), \+3 (x2.30), \+4 (x3.00)"  
        },  
        "micro\_multiplier": { "type": "number", "enum": \[0.25, 0.575, 0.75, 1.0, 1.3, 1.75, 2.3, 3.0\] },  
        "final\_item\_cr": { "type": "integer", "minimum": 0 },  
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
            "Plot-Scale Megastructure (CR 65+)"  
          \]  
        },  
        "credit\_value": { "type": "integer", "minimum": 1 },  
        "pristine\_material\_cost\_50pct": { "type": "number", "minimum": 0.5 },  
        "scrap\_salvage\_value\_10pct": { "type": "number", "minimum": 0.1 },  
        "scrap\_mass\_value\_required\_5x": { "type": "number", "minimum": 5 },  
        "disconnected\_components\_credit\_value": { "type": "number", "minimum": 0 },  
        "integration\_surcharge\_25pct": { "type": "number", "minimum": 0, "description": "+25% Integration Credit Surcharge on component standalone Credit value for 0-Socket hard-wiring per LAW-60" }  
      }  
    },  
    "augmentation\_profile": {  
      "type": "object",  
      "description": "Tier 0 Cybernetic, Biological, or Metaphysical Augmentation profile (LAW-05 & LAW-13 mandatory EUFT Cr/WS pricing)",  
      "required": \["augmentation\_domain", "invasiveness", "cp\_cost", "nodes\_occupied", "stigma\_tier"\],  
      "properties": {  
        "augmentation\_domain": { "type": "string", "enum": \["Cybernetic", "Biological", "Metaphysical"\] },  
        "invasiveness": {  
          "type": "string",  
          "enum": \[  
            "Civilian Utility (0 CP / 0 Nodes)",  
            "Standard Invasive (2 CP)",  
            "Sub-Option / TL 5 Half-CP (1 CP)",  
            "Full-Body Conversion (10 CP / 5 CP TL 5)"  
          \]  
        },  
        "cp\_cost": { "type": "integer", "minimum": 0 },  
        "nodes\_occupied": { "type": "number", "minimum": 0, "maximum": 200 },  
        "stigma\_tier": { "type": "string", "enum": \["None (0)", "Minor (-2)", "Moderate (-4)", "Severe (-6)"\] },  
        "is\_high\_tier\_active\_tl5": { "type": "boolean", "description": "LAW-60: High-tier active, stealth, gravity, or dimensional TL 5 implants enforce a strict 2 CP minimum floor; 1 CP applies only to minor/passive utility" }  
      }  
    },  
    "equipment\_profile": {  
      "type": "object",  
      "description": "Tier 1 General Utility, Computing, Medical, Survival, or Meta-Tech Gear (0 KP per LAW-20; Meta-Tech Scale CR Floor: max(15 \+ Rank \+ TL Mod, Host Chassis Base CR) with minimum \+5 CR for Mount-scale and \+10 CR for Module-scale Meta-Tech, priced via Passive Disconnected Component valuation per LAW-60)",  
      "required": \["gear\_category", "governing\_skill", "power\_source", "operational\_effect"\],  
      "properties": {  
        "gear\_category": { "type": "string" },  
        "governing\_skill": { "type": "string" },  
        "power\_source": { "type": "string", "description": "Standard Power Cell, Solar/Kinetic, or 0 KP Essence / Aether-Cell (LAW-20)" },  
        "operational\_effect": { "type": "string" }  
      }  
    },  
    "weapon\_profile": {  
      "type": "object",  
      "required": \[  
        "weapon\_class",  
        "governing\_skill",  
        "damage\_dice",  
        "damage\_domain",  
        "penetration",  
        "critical\_protocol",  
        "fumble\_protocol",  
        "range\_increment\_ft",  
        "range\_increment\_m"  
      \],  
      "properties": {  
        "weapon\_class": { "type": "string" },  
        "governing\_skill": {  
          "type": "string",  
          "enum": \["Melee", "Ranged", "Unarmed", "Ballistic", "Heavy Weapons", "Energy", "Heavy Energy", "Athletics", "Attune"\],  
          "description": "Canonical 1.07 SKILLS combat or channeling skill (never retired Brawl or Energy Weapons)"  
        },  
        "damage\_dice": { "type": "string" },  
        "damage\_domain": {  
          "type": "string",  
          "enum": \[  
            "Blunt",  
            "Slashing",  
            "Piercing",  
            "Concussive / Impact",  
            "Bleed",  
            "Pyro / Fire",  
            "Cryo / Cold",  
            "Spectral / Phase",  
            "Sonic / Sound",  
            "Voltic / Electrical",  
            "Corrosive / Disintegration",  
            "Ra-D / Radiation",  
            "Force Pulse / Disruption",  
            "Radiant / Light",  
            "Umbral / Shadow",  
            "Air Elemental",  
            "Fire Elemental",  
            "Earth Elemental",  
            "Water Elemental",  
            "Celestial",  
            "Infernal",  
            "Dimensional",  
            "Psyche / Mental"  
          \],  
          "description": "All 23 Canonical Damage Types from 99.Tech.Weaponry.ForgeProtocol (Q-298)"  
        },  
        "penetration": { "type": "integer", "minimum": 0, "description": "LAW-02 Weapon Penetration (reduces Layer 4 Armor DR; never abbreviated AP)" },  
        "critical\_protocol": {  
          "type": "object",  
          "required": \["natural\_trigger\_min", "score\_bonus", "base\_dice\_multiplier", "critical\_effect"\],  
          "properties": {  
            "natural\_trigger\_min": { "type": "integer", "minimum": 16, "maximum": 20 },  
            "score\_bonus": { "type": "integer", "const": 10, "description": "Rolled Dice \+ 10 (for example, 20 becomes 30)" },  
            "base\_dice\_multiplier": {  
              "type": "integer",  
              "const": 2,  
              "description": "2x Base Weapon Damage Dice (lethal weapon hits target Health directly per LAW-06)"  
            },  
            "critical\_effect": { "type": "string" }  
          }  
        },  
        "fumble\_protocol": {  
          "type": "object",  
          "required": \["natural\_trigger\_max", "replaced\_dice\_value", "complication"\],  
          "properties": {  
            "natural\_trigger\_max": { "type": "integer", "minimum": 2, "maximum": 5 },  
            "replaced\_dice\_value": { "type": "integer", "const": \-10, "description": "Rolled dice replaced with flat \-10" },  
            "complication": { "type": "string" }  
          }  
        },  
        "range\_increment\_ft": { "type": "number", "minimum": 0 },  
        "range\_increment\_m": { "type": "number", "minimum": 0, "description": "LAW-25 metric range parity" },  
        "magazine\_capacity": { "type": "integer", "minimum": 0 },  
        "modifications": {  
          "type": "array",  
          "items": { "type": "string" }  
        }  
      }  
    },  
    "armor\_layering\_profile": {  
      "type": "object",  
      "description": "LAW-02, LAW-03, LAW-51 & LAW-53 6-Layer Mitigation & Cross-Domain Diminishing Returns Armor Stacking",  
      "required": \[  
        "force\_field\_dr",  
        "force\_field\_mp",  
        "layers\_worn",  
        "stacking\_model",  
        "effective\_stacked\_dr",  
        "stamina\_base\_toughness",  
        "total\_damage\_mitigation",  
        "cumulative\_agility\_penalty",  
        "cumulative\_speed\_penalty\_ft",  
        "cumulative\_speed\_penalty\_m",  
        "suit\_structure\_points"  
      \],  
      "properties": {  
        "force\_field\_dr": {  
          "type": "integer",  
          "minimum": 0,  
          "description": "Layer 2 Pre-Matrix Force Field DR (ignores standard Weapon Penetration; halved or zeroed only by Disruption)"  
        },  
        "force\_field\_mp": {  
          "type": "integer",  
          "minimum": 0,  
          "description": "Layer 2 Matrix Points (MP \= 5 x Field DR strictly per LAW-51 and LAW-60)"  
        },  
        "layers\_worn": {  
          "type": "array",  
          "items": {  
            "type": "object",  
            "required": \["layer\_name", "source\_type", "primary\_dr", "secondary\_dr", "agility\_penalty"\],  
            "properties": {  
              "layer\_name": { "type": "string" },  
              "source\_type": { "type": "string", "enum": \["Biological", "Cybernetic/Subdermal", "Metaphysical", "Wearable Garment", "Powered Exosuit"\] },  
              "primary\_dr": { "type": "integer", "minimum": 0 },  
              "secondary\_dr": { "type": "integer", "minimum": 0 },  
              "agility\_penalty": { "type": "integer", "maximum": 0 }  
            }  
          }  
        },  
        "stacking\_model": {  
          "type": "string",  
          "const": "diminishing\_returns",  
          "description": "LAW-03 & LAW-53: Same-domain wearables use single highest DR; distinct domains stack via Highest\_Domain\_DR \+ sum(ceil(Additional\_Domain\_DR / 5))"  
        },  
        "effective\_stacked\_dr": {  
          "type": "object",  
          "required": \[  
            "primary\_domain\_dr",  
            "secondary\_domain\_dr",  
            "highest\_base\_primary\_dr",  
            "diminishing\_returns\_bonus\_primary\_dr"  
          \],  
          "properties": {  
            "primary\_domain\_dr": { "type": "integer", "minimum": 0 },  
            "secondary\_domain\_dr": { "type": "integer", "minimum": 0 },  
            "highest\_base\_primary\_dr": { "type": "integer", "minimum": 0 },  
            "diminishing\_returns\_bonus\_primary\_dr": { "type": "integer", "minimum": 0 }  
          }  
        },  
        "stamina\_base\_toughness": { "type": "integer", "minimum": 0 },  
        "total\_damage\_mitigation": {  
          "type": "integer",  
          "description": "Layer 4 Effective Stacked Primary DR \+ Layer 6 Stamina Base Toughness (before Weapon Penetration, after Layer 2 Force Field MP; 0 damage floor)"  
        },  
        "cumulative\_agility\_penalty": { "type": "integer", "maximum": 0 },  
        "cumulative\_speed\_penalty\_ft": { "type": "number", "maximum": 0 },  
        "cumulative\_speed\_penalty\_m": { "type": "number", "maximum": 0, "description": "LAW-25 metric speed penalty parity" },  
        "suit\_structure\_points": { "type": "integer", "minimum": 1 }  
      }  
    },  
    "companion\_cohort\_profile": {  
      "type": "object",  
      "description": "99. MODULAR COMPANION MATRIX (Q-266 to Q-268, LAW-59 / RIP-101) 40 CP x Stage Cohort Validation Block rooted in Unified Species Engine",  
      "required": \[  
        "companion\_feature\_cp\_paid",  
        "companion\_feature\_stages",  
        "base\_creature\_name",  
        "base\_creature\_cp",  
        "union\_surplus\_cp",  
        "total\_cohort\_cp",  
        "size\_category",  
        "is\_non\_sapient",  
        "feral\_mental\_cp\_refund",  
        "wild\_stigma\_cp\_refund",  
        "tier\_sync\_dr\_stacked",  
        "chassis\_biology",  
        "pools"  
      \],  
      "properties": {  
        "companion\_feature\_cp\_paid": {  
          "type": "integer",  
          "minimum": 1,  
          "description": "3 CP Standard Companion Feature (or 2 CP Recommended, min 1 CP) per Stage"  
        },  
        "companion\_feature\_stages": {  
          "type": "integer",  
          "minimum": 1,  
          "description": "Each Stage unlocks \+40 CP Companion Capacity (40 CP x Stage)"  
        },  
        "bond\_subfeature\_capacity\_cp": {  
          "type": "integer",  
          "minimum": 0,  
          "enum": \[0, 10, 20\],  
          "description": "Optional Bond Sub-Features adding \+10 CP or \+20 CP Capacity"  
        },  
        "ap\_tithe\_cp": {  
          "type": "integer",  
          "minimum": 0,  
          "description": "Operator AP Tithe converted 1 AP \= 1 CP"  
        },  
        "base\_creature\_name": { "type": "string" },  
        "base\_creature\_cp": { "type": "integer", "minimum": 1 },  
        "union\_aspect\_kit\_name": { "type": "string" },  
        "union\_surplus\_cp": { "type": "integer", "minimum": 0 },  
        "total\_cohort\_cp": { "type": "integer", "minimum": 40 },  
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
        "is\_non\_sapient": { "type": "boolean", "default": true },  
        "feral\_mental\_cp\_refund": { "type": "integer", "const": 0 },  
        "wild\_stigma\_cp\_refund": { "type": "integer", "const": 0 },  
        "tier\_sync\_dr\_stacked": { "type": "boolean", "const": false },  
        "chassis\_biology": { "type": "string", "enum": \["Biological", "Synthetic/Construct"\] },  
        "pools": {  
          "type": "object",  
          "required": \["vitality\_max", "health\_max", "structure\_max", "cp\_spent\_on\_pools", "base\_toughness\_from\_sta"\],  
          "properties": {  
            "vitality\_max": { "type": "integer", "minimum": 0 },  
            "health\_max": { "type": "integer", "minimum": 0 },  
            "structure\_max": { "type": "integer", "minimum": 0 },  
            "cp\_spent\_on\_pools": { "type": "integer", "minimum": 0 },  
            "base\_toughness\_from\_sta": { "type": "integer", "minimum": 0 }  
          }  
        }  
      }  
    },  
    "cosmic\_entity\_profile": {  
      "type": "object",  
      "description": "05.00.CosmicEntities (Q-254) 25 CP Net Non-Corporeal Sovereign Template",  
      "required": \[  
        "ontological\_classification",  
        "cp\_package\_audit",  
        "attributes",  
        "non\_corporeal\_pools",  
        "aetherite\_avatar\_projection"  
      \],  
      "properties": {  
        "ontological\_classification": { "type": "string" },  
        "cp\_package\_audit": {  
          "type": "object",  
          "required": \[  
            "mental\_attributes\_cp",  
            "innate\_skills\_cp",  
            "innate\_features\_cp",  
            "species\_hindrance\_refund\_cp",  
            "personal\_hindrance\_cap\_exempt",  
            "net\_species\_cp"  
          \],  
          "properties": {  
            "mental\_attributes\_cp": { "type": "integer", "description": "+5 CP per \+1 Mental Attribute (+50 CP for \+10 total Mental Attributes)" },  
            "innate\_skills\_cp": { "type": "integer", "description": "1 CP per 1 Skill Rank (+20 CP for 20 Entity Skill Ranks)" },  
            "innate\_features\_cp": {  
              "type": "integer",  
              "description": "+30 CP canonical Entity Features (Awakened x6 \[12 CP\] \+ Non-Typical Anatomy \[4 CP\] \+ Semi-Corporeal \[4 CP\] \+ Invisible \[4 CP\] \+ Alter Form Elite \[4 CP\] \+ Telepathic \[2 CP\])"  
            },  
            "species\_hindrance\_refund\_cp": { "type": "integer", "const": \-75, "description": "-75 CP No Physical Form (3 Non-Attributes STR/AGI/STA at \-25 CP each)" },  
            "personal\_hindrance\_cap\_exempt": { "type": "boolean", "const": true },  
            "net\_species\_cp": {  
              "type": "integer",  
              "description": "100 CP Gross Positive \- 75 CP No Physical Form \= 25 CP Net (or 24 CP modular Entity Type Chassis cross-walk)"  
            }  
          }  
        },  
        "attributes": {  
          "type": "object",  
          "required": \["STR", "AGI", "STA", "INT", "WIS", "CHA"\],  
          "properties": {  
            "STR": { "type": \["integer", "null"\], "enum": \[0, null\] },  
            "AGI": { "type": \["integer", "null"\], "enum": \[0, null\] },  
            "STA": { "type": \["integer", "null"\], "enum": \[0, null\] },  
            "INT": { "type": "integer", "minimum": 1 },  
            "WIS": { "type": "integer", "minimum": 1 },  
            "CHA": { "type": "integer", "minimum": 1 }  
          }  
        },  
        "non\_corporeal\_pools": {  
          "type": "object",  
          "required": \[  
            "base\_structure\_points",  
            "cp\_spent\_on\_sp",  
            "total\_sp",  
            "stability\_points\_wis\_plus\_5",  
            "metaphysical\_toughness\_from\_wis",  
            "essence\_max"  
          \],  
          "properties": {  
            "base\_structure\_points": { "type": "integer", "const": 60 },  
            "cp\_spent\_on\_sp": { "type": "integer", "minimum": 0 },  
            "total\_sp": { "type": "integer", "minimum": 60 },  
            "stability\_points\_wis\_plus\_5": { "type": "integer", "minimum": 6 },  
            "metaphysical\_toughness\_from\_wis": {  
              "type": "integer",  
              "minimum": 1,  
              "description": "LAW-53 Layer 6 Wisdom Metaphysical Toughness substituting for nonexistent physical STA"  
            },  
            "cp\_spent\_on\_essence": { "type": "integer", "minimum": 0 },  
            "essence\_max": { "type": "integer", "minimum": 10, "description": "INT \+ WIS \+ CHA \+ Permanent Attune Rank \+ (5 x cp\_spent\_on\_essence)" }  
          }  
        },  
        "aetherite\_avatar\_projection": {  
          "type": "object",  
          "required": \["focus\_udu\_tier", "max\_avatar\_size", "projected\_sp"\],  
          "properties": {  
            "focus\_udu\_tier": { "type": "string", "enum": \["1 Socket", "1 Mount", "1 Module"\] },  
            "max\_avatar\_size": { "type": "string", "enum": \["Medium (1x)", "Huge (5x)", "Gargantuan+ (10x+)"\] },  
            "projected\_sp": { "type": "integer", "minimum": 60 }  
          }  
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
        "form\_template": { "type": "string", "enum": \["MASTER", "CLOSE-UP", "CHARACTER CONCEPT SHEET", "ARCHITECTURAL ESTABLISHING SHOT", "VEHICLE / MECH DESIGN", "INTERIOR SPACE"\], "default": "MASTER" }  
      }  
    }  
  }  
}

## ***III. VALIDATED CANONICAL EXEMPLARS (4 MULTI-DOMAIN PROOFS)***

### ***3.1 EXEMPLAR A: TIER 1 PERSONAL WEAPON (SYNDICATE PHASE-CARBINE MK IV — CR 22 \[4,480 CR\])***

{  
  "asset\_category": "Tier 1 Weapon",  
  "designation": "Syndicate Phase-Carbine Mk IV",  
  "tech\_level": 4,  
  "meta\_level": 0,  
  "faction\_skin": "The Syndicate",  
  "udu\_allocation": { "tier\_0\_nodes": 20, "tier\_1\_sockets": 2.0, "tier\_2\_mounts": 0.2 },  
  "euft\_economics": {  
    "base\_cr\_tier": 20,  
    "micro\_modifier\_delta": 2,  
    "micro\_multiplier": 1.75,  
    "final\_item\_cr": 22,  
    "complexity\_tier": "Expert (CR 20)",  
    "credit\_value": 4480,  
    "pristine\_material\_cost\_50pct": 2240,  
    "scrap\_salvage\_value\_10pct": 448,  
    "scrap\_mass\_value\_required\_5x": 22400  
  },  
  "weapon\_profile": {  
    "weapon\_class": "Two-Handed Directed-Energy Carbine",  
    "governing\_skill": "Energy",  
    "damage\_dice": "3d10+4",  
    "damage\_domain": "Pyro / Fire",  
    "penetration": 5,  
    "critical\_protocol": {  
      "natural\_trigger\_min": 20,  
      "score\_bonus": 10,  
      "base\_dice\_multiplier": 2,  
      "critical\_effect": "6d10+4 Pyro / Fire direct to Health \+ Ignite (half damage for 2 rounds, Fortitude Save CR 16)"  
    },  
    "fumble\_protocol": {  
      "natural\_trigger\_max": 2,  
      "replaced\_dice\_value": \-10,  
      "complication": "Magnetic containment vent lock; requires 1 Action (CR 15 Technology) to cycle"  
    },  
    "range\_increment\_ft": 300,  
    "range\_increment\_m": 90,  
    "magazine\_capacity": 30,  
    "modifications": \["Smart-Link Telemetry Optic (+1 Socket)", "Double-Capacity Power Cell (+2 CR \= x1.75 Base Cost)"\]  
  },  
  "hi\_fi\_visuals": {  
    "content\_prompt": "Sleek bullpup directed-energy phase carbine with vented magnetic containment rails and holographic smart-link sight",  
    "guidance\_prompt": "Void black Syndicate carbon-chrome chassis with crisp cyan telemetry indicators and zero exposed wiring",  
    "atmosphere": "Sterile corporate armory test bay with volumetric target projections",  
    "visual\_mode": "HI-FI INK",  
    "form\_template": "VEHICLE / MECH DESIGN"  
  }  
}

### ***3.2 EXEMPLAR B: TIER 1 MULTI-DOMAIN ARMOR LOADOUT (DRACONIS DRAGOON HEAVY ASSAULT PANOPLY — CR 35 \[163,840 CR\], EFFECTIVE STACKED DR 23\)***

{  
  "asset\_category": "Tier 1 Armor Loadout",  
  "designation": "Draconis Dragoon Heavy Assault Panoply Loadout",  
  "tech\_level": 4,  
  "meta\_level": 2,  
  "faction\_skin": "The Dracon Dynasty",  
  "udu\_allocation": { "tier\_0\_nodes": 80, "tier\_1\_sockets": 8.0, "tier\_2\_mounts": 0.8 },  
  "euft\_economics": {  
    "base\_cr\_tier": 35,  
    "micro\_modifier\_delta": 0,  
    "micro\_multiplier": 1.0,  
    "final\_item\_cr": 35,  
    "complexity\_tier": "Pinnacle (CR 35)",  
    "credit\_value": 163840,  
    "pristine\_material\_cost\_50pct": 81920,  
    "scrap\_salvage\_value\_10pct": 16384,  
    "scrap\_mass\_value\_required\_5x": 819200  
  },  
  "armor\_layering\_profile": {  
    "force\_field\_dr": 10,  
    "force\_field\_mp": 50,  
    "layers\_worn": \[  
      {  
        "layer\_name": "Natural Draconian Scales",  
        "source\_type": "Biological",  
        "primary\_dr": 4,  
        "secondary\_dr": 4,  
        "agility\_penalty": 0  
      },  
      {  
        "layer\_name": "Subdermal Nanocarbon Mesh",  
        "source\_type": "Cybernetic/Subdermal",  
        "primary\_dr": 8,  
        "secondary\_dr": 6,  
        "agility\_penalty": 0  
      },  
      {  
        "layer\_name": "Dragoon Heavy Assault Panoply (Integral Flexible Weave)",  
        "source\_type": "Powered Exosuit",  
        "primary\_dr": 20,  
        "secondary\_dr": 20,  
        "agility\_penalty": 0  
      }  
    \],  
    "stacking\_model": "diminishing\_returns",  
    "effective\_stacked\_dr": { "primary\_domain\_dr": 23, "secondary\_domain\_dr": 23, "highest\_base\_primary\_dr": 20, "diminishing\_returns\_bonus\_primary\_dr": 3 },  
    "stamina\_base\_toughness": 3,  
    "total\_damage\_mitigation": 26,  
    "cumulative\_agility\_penalty": 0,  
    "cumulative\_speed\_penalty\_ft": 0,  
    "cumulative\_speed\_penalty\_m": 0,  
    "suit\_structure\_points": 60  
  },  
  "hi\_fi\_visuals": {  
    "content\_prompt": "Full-coverage Catafractarii knight battlesuit of overlapping triangular plasteel-aether scales with crested dragon-snout visor",  
    "guidance\_prompt": "Kiln-blued Dracon Dynasty bronze-steel trim, glowing Red-Lapis visor slit, noble house heraldry",  
    "atmosphere": "Orbital magma-kiln armory illuminated by amber forge-glow against void black viewport glass",  
    "visual\_mode": "HI-FI INK",  
    "form\_template": "VEHICLE / MECH DESIGN"  
  }  
}

### ***3.3 EXEMPLAR C: MODULAR COMPANION COHORT PROFILE (MEKAN RECON HOUND COHORT MK-IV — 40 CP COHORT, CR 15 \[640 CR\])***

{  
  "asset\_category": "Companion Cohort Profile",  
  "designation": "Mekan Recon Hound Cohort (MK-IV)",  
  "tech\_level": 4,  
  "meta\_level": 0,  
  "faction\_skin": "The Mekan Collective",  
  "udu\_allocation": { "tier\_0\_nodes": 50, "tier\_1\_sockets": 5.0, "tier\_2\_mounts": 0.5 },  
  "euft\_economics": {  
    "base\_cr\_tier": 15,  
    "micro\_modifier\_delta": 0,  
    "micro\_multiplier": 1.0,  
    "final\_item\_cr": 15,  
    "complexity\_tier": "Trained (CR 15)",  
    "credit\_value": 640,  
    "pristine\_material\_cost\_50pct": 320,  
    "scrap\_salvage\_value\_10pct": 64,  
    "scrap\_mass\_value\_required\_5x": 3200  
  },  
  "companion\_cohort\_profile": {  
    "companion\_feature\_cp\_paid": 3,  
    "companion\_feature\_stages": 1,  
    "bond\_subfeature\_capacity\_cp": 0,  
    "ap\_tithe\_cp": 0,  
    "base\_creature\_name": "K. The Servo-Walker (17 CP Base)",  
    "base\_creature\_cp": 17,  
    "union\_aspect\_kit\_name": "3. The Scout (Trimmed to 23 CP Union Surplus)",  
    "union\_surplus\_cp": 23,  
    "total\_cohort\_cp": 40,  
    "size\_category": "Small",  
    "is\_non\_sapient": true,  
    "feral\_mental\_cp\_refund": 0,  
    "wild\_stigma\_cp\_refund": 0,  
    "tier\_sync\_dr\_stacked": false,  
    "chassis\_biology": "Synthetic/Construct",  
    "pools": { "vitality\_max": 0, "health\_max": 0, "structure\_max": 50, "cp\_spent\_on\_pools": 2, "base\_toughness\_from\_sta": 1 }  
  },  
  "hi\_fi\_visuals": {  
    "content\_prompt": "Articulated quadruped Mekan reconnaissance drone with multi-spectral sensor mast and silent myomer paws",  
    "guidance\_prompt": "Brushed titanium Mekan Collective industrial geometry with warm amber optic lenses",  
    "atmosphere": "Misty frontier canyon perimeter at dusk",  
    "visual\_mode": "HI-FI INK",  
    "form\_template": "VEHICLE / MECH DESIGN"  
  }  
}

### ***3.4 EXEMPLAR D: NON-CORPOREAL COSMIC ENTITY (THE ENTITY — LUMINOUS RESONANCE SOVEREIGN — 25 NET SPECIES CP)***

{  
  "asset\_category": "Cosmic Entity Profile",  
  "designation": "The Entity (Luminous Resonance Sovereign)",  
  "tech\_level": 5,  
  "meta\_level": 6,  
  "faction\_skin": "The Radiant Impyrium (Secular Resonance Phenomenology)",  
  "udu\_allocation": { "tier\_0\_nodes": 0, "tier\_1\_sockets": 0, "tier\_2\_mounts": 5.0 },  
  "euft\_economics": {  
    "base\_cr\_tier": 30,  
    "micro\_modifier\_delta": 0,  
    "micro\_multiplier": 1.0,  
    "final\_item\_cr": 30,  
    "complexity\_tier": "Grand Master (CR 30)",  
    "credit\_value": 40960,  
    "pristine\_material\_cost\_50pct": 20480,  
    "scrap\_salvage\_value\_10pct": 4096,  
    "scrap\_mass\_value\_required\_5x": 204800  
  },  
  "cosmic\_entity\_profile": {  
    "ontological\_classification": "Non-Corporeal Sentient Resonance Phenomenon (05.00.CosmicEntities Q-254 — Architect-Controlled ML 6)",  
    "cp\_package\_audit": {  
      "mental\_attributes\_cp": 50,  
      "innate\_skills\_cp": 20,  
      "innate\_features\_cp": 30,  
      "species\_hindrance\_refund\_cp": \-75,  
      "personal\_hindrance\_cap\_exempt": true,  
      "net\_species\_cp": 25  
    },  
    "attributes": { "STR": 0, "AGI": 0, "STA": 0, "INT": 4, "WIS": 4, "CHA": 2 },  
    "non\_corporeal\_pools": {  
      "base\_structure\_points": 60,  
      "cp\_spent\_on\_sp": 6,  
      "total\_sp": 90,  
      "stability\_points\_wis\_plus\_5": 9,  
      "metaphysical\_toughness\_from\_wis": 4,  
      "cp\_spent\_on\_essence": 6,  
      "essence\_max": 50  
    },  
    "aetherite\_avatar\_projection": { "focus\_udu\_tier": "1 Mount", "max\_avatar\_size": "Huge (5x)", "projected\_sp": 250 }  
  },  
  "hi\_fi\_visuals": {  
    "content\_prompt": "Non-Euclidean Huge avatar of interlocking prism-rings and luminous harmonic standing waves suspended around a 1-Mount Aetherite core",  
    "guidance\_prompt": "Secular Radiant Impyrium golden geometric lattice refracting across translucent resonance harmonics",  
    "atmosphere": "Deep-space cathedral observatory bathed in auroral Aetherium light against void black",  
    "visual\_mode": "HI-FI INK",  
    "form\_template": "MASTER"  
  }  
}
