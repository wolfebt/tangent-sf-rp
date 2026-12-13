---
id: origin-spacer
v6_id: origin_spacer
queue_id: Q-170
name: Spacer
category: origins
habitat: Deep Void & Station
ws_modifier: 1
wealth_modifier: +1 WS
economic_context: >-
  Deep-space shipping and orbital station baseline under
  1.01.StartingWealthAndMeta and 2.00.WealthAndLiquidity: independent merchant
  cargo-share stipends, salvage claims, hazard-duty pay, and lifelong access to
  duty-free orbital port networks, stacking with +1 WS per 5-Rank Vocation stage
  per LAW-15
overview: ''
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
society_skills: &ref_0
  - Acrobatics
  - Piloting
  - Alertness
  - Knowledge (Navigation)
  - Technology
  - Vocation (Mechanic)
  - Vocation (Engineer)
  - Vocation (Electrician)
recommended_skills: *ref_0
archetypes:
  - The Shipmaster
  - The Pioneer
  - The Veteran
  - The Smuggler
  - The Technician
  - The Broker
traits:
  - Astrogator's Instinct
  - Combat Training
  - Damage Control
  - Independence
  - Leadership Skills
  - Pilot Skills
  - Resourcefulness
  - Shipboard Comradeship
  - Smooth Talking
  - Technical Skills
  - Toughness
  - Vacuum Reflexes
  - Zero-G Adaptation
traits_detail:
  - id: trait-astrogator-s-instinct
    name: Astrogator's Instinct
    tier: Basic
    classification: Origin Trait
    description: >-
      Raised reading three-dimensional star charts, orbital drift vectors, and
      sensor telemetry before ever learning planetary cardinal directions.
    desc: >-
      Raised reading three-dimensional star charts, orbital drift vectors, and
      sensor telemetry before ever learning planetary cardinal directions.
    mechanic: >-
      +2 bonus to Knowledge (Navigation) checks and +2 bonus to Piloting
      (Spacecraft) checks (non-stacking with Pilot Skills on the same Piloting
      roll).
    mechanics: >-
      +2 bonus to Knowledge (Navigation) checks and +2 bonus to Piloting
      (Spacecraft) checks (non-stacking with Pilot Skills on the same Piloting
      roll).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-combat-training
    name: Combat Training
    tier: Basic
    classification: Origin Trait
    description: >-
      Practiced in cramped corridor boarding defense, whether using
      close-quarters hand-to-hand grappling or firing low-recoil weapons safely
      in zero gravity without puncturing pressurized hulls.
    desc: >-
      Practiced in cramped corridor boarding defense, whether using
      close-quarters hand-to-hand grappling or firing low-recoil weapons safely
      in zero gravity without puncturing pressurized hulls.
    mechanic: +2 check bonus to one Combat Skill of choice (1.07.Combat).
    mechanics: +2 check bonus to one Combat Skill of choice (1.07.Combat).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-damage-control
    name: Damage Control
    tier: Basic
    classification: Origin Trait
    description: >-
      Drilled from childhood in emergency bulkhead sealing, plasma-fire
      suppression, and rerouting blown power relays while the hull shudders.
    desc: >-
      Drilled from childhood in emergency bulkhead sealing, plasma-fire
      suppression, and rerouting blown power relays while the hull shudders.
    mechanic: >-
      +2 bonus to Vocation (Mechanic or Engineer) checks made to patch hull
      breaches or repair ship systems under fire (including emergency Synthetic
      or hull Structure Point (SP) repairs at Engineer Rank 6+ under LAW-12;
      non-stacking with Technical Skills on the same check).
    mechanics: >-
      +2 bonus to Vocation (Mechanic or Engineer) checks made to patch hull
      breaches or repair ship systems under fire (including emergency Synthetic
      or hull Structure Point (SP) repairs at Engineer Rank 6+ under LAW-12;
      non-stacking with Technical Skills on the same check).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-independence
    name: Independence
    tier: Basic
    classification: Origin Trait
    description: >-
      Deep self-sufficiency and calm, autonomous decision-making forged weeks of
      FTL travel away from the nearest port authority or rescue cutter.
    desc: >-
      Deep self-sufficiency and calm, autonomous decision-making forged weeks of
      FTL travel away from the nearest port authority or rescue cutter.
    mechanic: >-
      Grants +1 to Maximum Karma Pool (governed by the LAW-19 Maximum KP ceiling
      in 1.01.Karma).
    mechanics: >-
      Grants +1 to Maximum Karma Pool (governed by the LAW-19 Maximum KP ceiling
      in 1.01.Karma).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-leadership-skills
    name: Leadership Skills
    tier: Basic
    classification: Origin Trait
    description: >-
      Practical bridge and deck experience managing watch crews, mediating
      long-voyage cabin fever, and making strategic shipboard decisions.
    desc: >-
      Practical bridge and deck experience managing watch crews, mediating
      long-voyage cabin fever, and making strategic shipboard decisions.
    mechanic: +2 bonus to Leadership checks.
    mechanics: +2 bonus to Leadership checks.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-pilot-skills
    name: Pilot Skills
    tier: Basic
    classification: Origin Trait
    description: >-
      Lifetime hands-on helm hours piloting spacecraft, orbital shuttles, and
      cargo tugs—mastering docking thrusters, orbital maneuvering, and combat
      vectors in space.
    desc: >-
      Lifetime hands-on helm hours piloting spacecraft, orbital shuttles, and
      cargo tugs—mastering docking thrusters, orbital maneuvering, and combat
      vectors in space.
    mechanic: >-
      +2 bonus to Piloting checks (applies across all Piloting checks;
      non-stacking with Astrogator's Instinct on Spacecraft Piloting rolls).
    mechanics: >-
      +2 bonus to Piloting checks (applies across all Piloting checks;
      non-stacking with Astrogator's Instinct on Spacecraft Piloting rolls).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-resourcefulness
    name: Resourcefulness
    tier: Basic
    classification: Origin Trait
    description: >-
      Ability to adapt to unexpected mid-voyage breakdowns and stretch limited
      oxygen canisters, coolant reserves, and spare parts across the deep void.
    desc: >-
      Ability to adapt to unexpected mid-voyage breakdowns and stretch limited
      oxygen canisters, coolant reserves, and spare parts across the deep void.
    mechanic: 'Once per day, roll any one Skill Check of choice at Advantage.'
    mechanics: 'Once per day, roll any one Skill Check of choice at Advantage.'
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-shipboard-comradeship
    name: Shipboard Comradeship
    tier: Basic
    classification: Origin Trait
    description: >-
      Conditioned by tight berths and watch rotations where every crewmate's
      survival depends on seamless mutual support.
    desc: >-
      Conditioned by tight berths and watch rotations where every crewmate's
      survival depends on seamless mutual support.
    mechanic: >-
      Grants +1 additional bonus whenever using Aid Another to assist crewmates
      aboard a starship or space station.
    mechanics: >-
      Grants +1 additional bonus whenever using Aid Another to assist crewmates
      aboard a starship or space station.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-smooth-talking
    name: Smooth Talking
    tier: Basic
    classification: Origin Trait
    description: >-
      Silver-tongued portside negotiation and persuasion honed bargaining
      docking fees, customs inspections, and freight charters across a dozen
      sectors.
    desc: >-
      Silver-tongued portside negotiation and persuasion honed bargaining
      docking fees, customs inspections, and freight charters across a dozen
      sectors.
    mechanic: +2 bonus to Bluff checks.
    mechanics: +2 bonus to Bluff checks.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-technical-skills
    name: Technical Skills
    tier: Basic
    classification: Origin Trait
    description: >-
      Everyday shipboard competence maintaining spacecraft life-support
      scrubbers, electrical buses, airlocks, and sublight drive coils.
    desc: >-
      Everyday shipboard competence maintaining spacecraft life-support
      scrubbers, electrical buses, airlocks, and sublight drive coils.
    mechanic: >-
      +1 bonus to Vocation (Mechanic), Vocation (Electrician), and Vocation
      (Engineer) checks (plus Engineering specializations under Knowledge:
      Science or Technology at Rank 6+ per LAW-05; pairs with LAW-12
      Synthetic/hull SP repair at Engineer Rank 6+; non-stacking with Damage
      Control on breach repairs).
    mechanics: >-
      +1 bonus to Vocation (Mechanic), Vocation (Electrician), and Vocation
      (Engineer) checks (plus Engineering specializations under Knowledge:
      Science or Technology at Rank 6+ per LAW-05; pairs with LAW-12
      Synthetic/hull SP repair at Engineer Rank 6+; non-stacking with Damage
      Control on breach repairs).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-toughness
    name: Toughness
    tier: Basic
    classification: Origin Trait
    description: >-
      Ability to withstand the physical and mental challenges of long-haul
      spaceflight—cosmic radiation, recycled rations, cramped bunks, and
      deep-void isolation.
    desc: >-
      Ability to withstand the physical and mental challenges of long-haul
      spaceflight—cosmic radiation, recycled rations, cramped bunks, and
      deep-void isolation.
    mechanic: >-
      +1 bonus to Fortitude (STA) Saving Throws / checks and +1 bonus to
      Willpower (WIS) Saving Throws / checks.
    mechanics: >-
      +1 bonus to Fortitude (STA) Saving Throws / checks and +1 bonus to
      Willpower (WIS) Saving Throws / checks.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-vacuum-reflexes
    name: Vacuum Reflexes
    tier: Basic
    classification: Origin Trait
    description: >-
      Instantaneous muscle memory triggered the millisecond atmospheric pressure
      drops—snapping helmet seals shut and catching safety handholds
      automatically.
    desc: >-
      Instantaneous muscle memory triggered the millisecond atmospheric pressure
      drops—snapping helmet seals shut and catching safety handholds
      automatically.
    mechanic: >-
      Roll Reflex (AGI) Saving Throws made to seal breaches, don emergency
      breathers, or grab handholds during explosive decompression at Advantage.
    mechanics: >-
      Roll Reflex (AGI) Saving Throws made to seal breaches, don emergency
      breathers, or grab handholds during explosive decompression at Advantage.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-zero-g-adaptation
    name: Zero-G Adaptation
    tier: Basic
    classification: Origin Trait
    description: >-
      Born and raised in microgravity and rotating spin-habitats; weightless
      movement and tether recoil management feel completely natural.
    desc: >-
      Born and raised in microgravity and rotating spin-habitats; weightless
      movement and tether recoil management feel completely natural.
    mechanic: >-
      Completely ignores the standard -4 Zero-G combat and skill unfamiliarity
      penalty codified in 99.Planetary.AstrophysicsAndGeophysics and 99. MODULAR
      PLANETARY MATRIX.
    mechanics: >-
      Completely ignores the standard -4 Zero-G combat and skill unfamiliarity
      penalty codified in 99.Planetary.AstrophysicsAndGeophysics and 99. MODULAR
      PLANETARY MATRIX.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
recommended_features:
  - Computer Specialist
  - Gearhead
  - Gifted Pilot
  - Hypoxia Tolerance
  - Life Support (Vacuum)
  - Lightning Reflexes
  - Skill Focus
  - Spacer
  - Tech Interface
  - Zero G Training
recommended_species:
  - Varen (Gatekeeper)
  - Cyberform Human
  - Human (Base)
  - Frellin
  - Jorni
  - Mobula
  - Sentient Machine (Free Droid)
  - Shell (Transferred Organic)
  - Chimera (Gen-E)
  - Scrap (Junkframe Synthetic)
  - Doppelganger (Shifter)
  - Sigal
  - Whisper
  - Prokos (Auluran Biform)
  - B’Dren Human
  - Brae Human
  - Dwerg Human
  - Maantene (Recon Expression)
  - Murex (Foundation Expression)
  - Rakne (Infiltration Expression)
  - Riezen (Divergent Swarm)
  - Syndess (Pilot Expression)
  - Mondi
  - Praeti
  - Ila (Progenitor Archon)
  - U’Nonn (Progenitor Sovereign)
  - Sha'nor
  - Tenen (Sha’nor Spectral)
  - Aetherion (Progenitor Construct)
  - Eidolon (Aetherion Specialist)
  - Intellect Construct (Pure AI)
  - Swarm (Micro-Drone Synthetic)
  - Weti
recommended_factions:
  - The Outworlds
  - Coalition of Independent Worlds
  - The Entari Combine
  - Space Exploration Faction Template
  - Space Pirate Faction Template
  - Mercenary Faction Template
  - The Silvermoon Vanguard
  - Industrial Faction Template
  - Space Religion Faction Template
  - Space Tourism Faction Template
recommended_occupations:
  - Drifter
  - Scout
  - Merchant
  - Builder
  - Agent
  - Soldier
keywords: >-
  void-born, zero-g, orbital-station, pressurized-corridor, airlock,
  tramp-freighter, asteroid-belt, solar-sails, hull-plating, life-support,
  gravity-plates, nav-computer, docking-clamps, microgravity, bulkheads,
  spacefarer, stellar-void
negative_keywords: >-
  deep-planetary-gravity-well, vast-open-prairie, mountainous-alpine-forest,
  submerged-coral-trench, heavy-mud-bog, ancient-stone-catacomb,
  open-atmosphere-storm, unpressurized-wilderness
description: >-
  The complete void-born freighter-clan, orbital trade-ring, rotating ark-drum,
  living bioship, and asteroid-belt habitat upbringing, Society Skill (20 SP at
  0 CP across microgravity, spacecraft helm, astrogation, shipboard engineering,
  and open Codex ANY shipboard adaptation), Curated Recommended Feature (-1 CP
  discount), Unified 13-Option Origin Trait (2 Free at 0 CP), Deep-Space Habitat
  Gazetteer (The Scrapyard, Hub Station, Crimson Star Grand Armada, Entari Trade
  Rings, and Kitin Living Ichor-Barges), EUFT Void-Born and EVA Kit (+1 WS
  shipping baseline), and 11-Polity Layer-2 HI-FI CHROMA Environmental Scenery
  module for Spacer habitats in Tangent SF RP.
costs:
  cp: 0
  bp: 0
modifiers: []
---

# ***1.05.10. ORIGIN***

## ***SPACER (+1 WS)***

* **Queue ID and Roster Classification:** Q-170 — BACKGROUND MODULE — CLEAN EDITION (Playable Planetary and Habitat Upbringing 10 of 11 in [operator/origins/](https://drive.google.com/drive/folders/1pdE0APVXM7OjVbBaekKhVGXtBm3GVWH1) within [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** Tangent SFRP v1.0/operator/origins/1.05.Spacer  
* **Breadcrumb and Symmetrical Background Authority (LAW-01 through LAW-42):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit), standalone visual authority [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit), creation pipeline [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit), and parent chapter hub [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (Q-160). Under **LAW-04 and RIP-005**, **Origin** forms one-third of the symmetrical **0-CP 3-Pillar Sociological Background** alongside [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit): granting **20 Society Skill Ranks (20 SR at 0 CP)** toward the **60-SR** background total (stacking across creation pillars up to the **Base Skill Rank 11 Cap**, with 1-SR Specializations unlocking at **Base Skill Rank 6+** per LAW-05), **2 Free Origin Traits (0 CP)** toward the **6 Free Background Traits** total (+1 CP per extra trait, subject to the Non-Stacking Same-Bonus and Max \+1 WS Guardrail), **Curated Recommended Features** (-1 CP discount: **2 CP instead of 3 CP**, minimum **1 CP** floor), and **\+1 WS** EUFT Origin Wealth Score modifier (+1 WS per 5-Rank Vocation stage per LAW-15; personal **TL 3 / ML 3** Operator default at 0 CP per LAW-32).  
* **Archive Provenance:** Synthesized 100% unabridged from Source A ([1.05.Spacer.md](https://drive.google.com/file/d/1PhB3yhevJPkzh73_oghfj9qo7jAUYFCw/view)) and Source B ([1.05 ORIGIN \- SPACER](https://docs.google.com/document/d/1xqfK9a6OhltQaq2VTy5a0ewOZgu6aefD9Auy6UaZ3Zo/edit) and [1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit)), synchronized with [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit).  
* **Focus Statement:** The complete void-born freighter-clan, orbital trade-ring, rotating ark-drum, living bioship, and asteroid-belt habitat upbringing, Society Skill (20 SR at 0 CP across microgravity, spacecraft helm, astrogation, shipboard engineering, and open Codex *ANY* shipboard adaptation), Curated Recommended Feature (-1 CP discount), Unified 13-Option Origin Trait (2 Free at 0 CP), Deep-Space Habitat Gazetteer (*The Scrapyard*, *Hub Station*, *Crimson Star* Grand Armada, *Entari* Trade Rings, and *Kitin* Living *Ichor-Barges*), EUFT Void-Born and EVA Kit (+1 WS shipping baseline), and 11-Polity Layer-2 Tri-Modal HI-FI Environmental Scenery module for **Spacer** habitats in **Tangent SF RP**.

# ***PART I — ALIGNMENT AND SUMMARY MATRIX***

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Deep-Space Habitat Profile, Gazetteer, Society Skills and Recommended Features** | Source A (Sec. I) \+ Source B ([1.05 ORIGIN \- SPACER](https://docs.google.com/document/d/1xqfK9a6OhltQaq2VTy5a0ewOZgu6aefD9Auy6UaZ3Zo/edit)) \+ [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | \+1 WS; 20 SR Society Skills (Rank 11 Cap; Rank 6+ Zero-G and Spacecraft specs per LAW-05; LAW-44 WIS Perception Track on Alertness and Technology; Vocation: Mechanic/Engineer/Electrician or Open ANY w/ LAW-12 and LAW-15); 10 Curated 1.08 Rec Features (-1 CP to 2 CP, min 1 CP); 11 Mapped [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) | Establishes void-born upbringing, Deep-Space Habitat Gazetteer (The Scrapyard, Hub Station, Tytain's Wake Armada, Entari Ring-Gates, Living Ichor-Barges), Recommended Features (RIP-005), all 11 spacer concepts, and 4 Persona Seeds. |
| **Part III — Unified 13-Trait Catalog and EUFT Void-Born / EVA Kit** | Source A (5 Modernized Traits) \+ Source B (8 Codex Narrative Traits) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (LAW-02, LAW-03, LAW-10, LAW-12, LAW-13, LAW-18, LAW-19, LAW-35) | Select 2 Free Origin Traits (0 CP) from 13 Unified Options; \+1 CP per Extra Trait; Zero-G Adaptation (-4 negation), LAW-12 Damage Control and Technical Skills, LAW-19 Independence, and Non-Stacking Guardrails; 6-Row CR 10–35 EVA and Skiff Table | Preserves 100% of all 13 Source A and Source B Spacer traits sequentially (1–13) alongside deterministic EUFT mag-boots, low-recoil boarding carbines, EVA suits, astrogation implants, repair drones, and orbital tugs. |
| **Part IV — Layer-2 TRI-MODAL HI-FI Environmental Scenery Matrix (11 Polities)** | Source B ([1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit) — 10\. SPACER) \+ Source A (Kitin Ichor-Barge Interior) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (LAW-36–LAW-42) | 11 Major Polities (10 Core Factions \+ Kitin Collective) Modular Layer-2 (GUIDANCE PROMPT) Blocks | Pure Tangent CONTEXT, SETTING STYLE, PALETTE, and ATMOSPHERE / TOKENS across all 11 polities (vaulted Imperial dreadnought bridges, centrifugal corporate rings, asteroid void-keeps, photon-sailers, Dyson collector grids), linked to [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). |

# ***PART II — HABITAT PROFILE, SOCIETY SKILLS, RECOMMENDED FEATURES AND PLAYABLE ARCHETYPES***

## ***1\. EXECUTIVE SUMMARY, SOCIOLOGICAL PROFILE AND DEEP-SPACE HABITAT GAZETTEER***

* **Origin Classification:** 10\. Spacer *(Void-Born Freighter Clans, Orbital Trade Stations, Rotating Habitat Cylinders, Generation Ships, Living Bioships and Asteroid-Belt Rigs)*  
* **EUFT Starting Wealth Score Modifier: \+1 WS** (Deep-space shipping and orbital station baseline under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit): independent merchant cargo-share stipends, salvage claims, hazard-duty pay, and lifelong access to duty-free orbital port networks, stacking with \+1 WS per 5-Rank Vocation stage per LAW-15)  
* **Habitat Upbringing Overview:** Some people claim no home planet at all, instead choosing—or being born into void-faring clans that choose—to travel the stars permanently. **Spacers** spend most or all of their lives aboard deep-space ships, rotating habitat drums, toroidal jump-gate stations, and hollowed asteroid outposts, and many have never once set foot down a planetary gravity well. Raised where a bulkhead seal is the thin line between breathable air and hard vacuum, Spacers prize crew solidarity, microgravity grace, three-dimensional astrogation instinct, and calm shipboard damage-control competence above all else.  
* **Canonical Exemplar Deep-Space Habitats and Void Flotillas (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)**):**  
  * **The Scrapyard and Rim Asteroid-Belt Free-Ports** ([1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit), [1.04.SpacePirate](https://docs.google.com/document/d/16vglP4oy8KoSUvqNjDJrqPaTv0HF9ouklRhv-noXbIs/edit), and [1.03.Synthetics.Scraps](https://docs.google.com/document/d/1eFd2KByj48KAikPZzlq-6CCA1OqyJiP9EFKtL_XgW1U/edit)): Sprawling zero-G shipbreaker graveyards and tethered tramp-freighter rings where independent riggers, belt miners, and *Scraps* salvagers rebuild hulls out of retired starship keels (LAW-35).  
  * **Hub Station Labyrinth and Entari Toroidal Trade Ring-Gates** ([1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit), [1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit), and [1.03.Weti](https://docs.google.com/document/d/1zRlP8rUyfn9FcCKuhw7xwOXqEkxmFd7t8aicEua4ioE/edit)): Massive cosmopolitan jump-gate concourses and service-duct labyrinths where merchant convoys queue under sanctuary traffic control (LAW-39) and void-born *Weti* maintenance clans thrive in microgravity shafts.  
  * **Crimson Star Grand Armada and Rotating Silver-Fleet Ark-Drums** ([1.04.Impyrium.Radiant](https://docs.google.com/document/d/1uTaQ2aTh3vPRFR2BiL0J4JDsLRoQnDPrcj8zhPGIf1M/edit) and [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit)): Generational fleet-born societies—including Red Prince Sepet Tytain's returned *Grand Fleet* at *Tytain's Wake* (sole home of living [1.03.Humans.ImpyriumRegi](https://docs.google.com/document/d/1SP9SgAfdNpH9m6cFciaMMcskUayfzrcwFtoKyWXTFv4/edit) alongside [1.03.Humans.ImpyriumPsion](https://docs.google.com/document/d/1yFOVpEJWxmOQY6iXmc1Nqr0Fehju0aKH8I6a6NIVKXk/edit) crews per LAW-40, w/ LAW-32 *TL 4 / ML 4* Upgrade Suggestions) and mile-wide rotating *Ascendancy* habitat cylinders.  
  * **Celestial Photon-Sailers, Dyson Collector Grids and Living Void-Vessels** ([1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit), [1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit), [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit), and [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)): Aether-warded starlight galleons, zero-organic *Mekan* Dyson-Ring photovoltaic lattices (LAW-39), grown *Auluran* bioships, and *Kitin Ichor-Barges* steered by central [1.03.Kitin.Syndess](https://docs.google.com/document/d/1R91TiFduNutCAoQQlbuqc3NlKM_MQxM0bnCW5MmX_QQ/edit) synaptic cocoons.

## ***2\. CANONICAL SOCIETY SKILLS (20 SR ALLOCATION AT 0 CP — RANK 11 CREATION CAP)***

Characters raised in a **Spacer** environment receive **20 Skill Points (SR)** at **0 CP** to distribute across the curated primary void-born skill pool below—or, per the open Codex shipboard adaptation rule, across **any 20 SR** of skills practiced aboard their home vessel or orbital station ([1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)). While players commonly spread 1 to 5 SR per skill within this step for shipboard versatility, ranks from Origin, Faction, Occupation, Species, Archetype, and 70-CP Customization stack freely up to the **Base Skill Rank 11 Character Creation Cap** ([1.01.PipelineCapabilities](https://docs.google.com/document/d/1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw/edit), LAW-05). Purchasing any 1-SR **Skill Specialization** (Ranks 1–10, such as *Zero-G* under *Acrobatics* or *Spacecraft* under *Piloting*) requires **Base Skill Rank 6+ (Trained)** in the parent skill (LAW-05), practiced **Vocations** grant **\+1 WS per 5-Rank Stage** (LAW-15), and any Awakened **Metafocus Discipline Focus Ranks** selected via open shipboard adaptation remain capped at **2 x Personal ML** (LAW-15):

| Eligible Society Skill | Governing Attribute / Base | Spacer Upbringing Application |
| :---- | :---- | :---- |
| **Acrobatics** *(Zero-G spec at Rank 6+ per LAW-05)* ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) | Agility (AGI) | Effortless three-dimensional microgravity propulsion, mag-boot transitions, EVA tether work, and zero-G boarding maneuvers. |
| **Piloting** *(Spacecraft spec at Rank 6+ per LAW-05)* ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) | Agility (AGI) | Helming cargo skiffs, mining tugs, starfighters, and bulk freighters through docking clamps, debris belts, and high-G burns. |
| **Alertness** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)) | **LAW-44 WIS Perception Track (WIS \+ Skill Rank \+ INT bonus/penalty)** | Detecting subtle air-pressure hisses, hull-stress groans, proximity sensor pings, and malfunctioning life-support scrubbers. |
| **Knowledge (Navigation)** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | Intellect (INT) | Plotting FTL jump vectors, orbital mechanics, gravity-slingshot trajectories, and uncharted drift-lane corridors. |
| **Technology** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | **LAW-44 WIS Perception Track (WIS \+ Skill Rank \+ INT bonus/penalty)** | Operating shipboard fusion reactors, artificial gravity plates, MP deflector shields (LAW-02), and transponder arrays. |
| **Vocation (Mechanic, Engineer, Electrician) — or Open ANY Shipboard Adaptation** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) | Intellect (INT) or Wisdom (WIS) (+1 WS per 5-Rank Vocation stage per LAW-15) | Hands-on drive-coil maintenance, electrical bus routing, EVA hull patching, and Synthetic/hull SP repair at Engineer Rank 6+ (LAW-12), with full Codex *ANY* 20-SR eligibility for skills learned aboard the home ship or station. |

## ***3\. CURATED ORIGIN RECOMMENDED FEATURES (-1 CP DISCOUNT: 2 CP INSTEAD OF 3 CP, MIN 1 CP FLOOR)***

Per **LAW-04** and **RIP-005**, selecting **Spacer** (as Primary or Secondary Origin) grants **\-1 CP Recommended Feature discount eligibility** across the curated [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) roster below—reducing standard 3-CP Features to **2 CP** and stacking with overlapping Species, Faction, or Occupation discounts down to a hard **1 CP minimum floor** (all standard 1.08 prerequisites apply):

| Recommended Feature | Source Module | Discounted Cost | Shipboard, Microgravity and Deep-Void Synergy |
| :---- | :---- | :---- | :---- |
| **Computer Specialist** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | 2 CP (min 1 CP) | Mastery over shipboard nav-computers, sensor spoofing, automated point-defense routines, and airlock overrides. |
| **Gearhead** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | 2 CP (min 1 CP) | Intuitive diagnostics and rapid Jury-Rigged / field maintenance across starship drives, tugs, and life-support rigs. |
| **Gifted Pilot** (→ Crack Pilot → Ace Pilot) | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | 2 CP (min 1 CP) | Born helm instincts boosting Piloting checks, evasive dogfight maneuvers, and precision zero-G docking burns. |
| **Hypoxia Tolerance** | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | 2 CP (min 1 CP) | Extended survival and Fortitude resilience in thin, CO2-heavy, or depressurizing compartment atmospheres. |
| **Life Support** (Vacuum) | [1.08.SpecialFeatures](https://docs.google.com/document/d/1pLY8QKc1mc3TaLAEi2Ox_6UfppOd6OfzgzkMrBKrK7c/edit) | 2 CP (min 1 CP) | Innate, biotech, or integrated cybernetic tolerance against hard-vacuum exposure and extreme thermal gradients. |
| **Lightning Reflexes** | [1.08.AbilityFeatures](https://docs.google.com/document/d/1A_Bnm1ysgoS7iDRv2WN9QmZKe-SZORuzn57ENEYg-QY/edit) | 2 CP (min 1 CP) | Permanent Reflex (Agility) Saving Throw boost for catching safety tethers, dodging debris, and sealing blown hatches. |
| **Skill Focus** (Knowledge: Navigation or Acrobatics — Zero-G) | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Dedicated signature mastery in FTL jump-plotting astrogation or effortless weightless maneuvering. |
| **Spacer** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Comprehensive shipboard background bonus across starship operations, microgravity tasks, and orbital port customs. |
| **Tech Interface** | [1.08.DisciplineFeatures](https://docs.google.com/document/d/1hAHkjJhz7ROlK6A704qTUn_W-3nFtEqDi4VI7rxJY8s/edit) | 2 CP (min 1 CP) | Direct neural or technopathic link substituting Intellect on linked shipboard helm, sensor, and turret controls. |
| **Zero G Training** | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | 2 CP (min 1 CP) | Full combat mobility, recoil control, and spatial orientation in weightless and free-fall environments. |
| **Open Astrogation / Engineering / Void-Survival Slot** | [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | \-1 CP (min 1 CP) | Any 1 Astrogation, Shipboard Engineering, or Void-Survival Feature suited to the Operator's home vessel or station. |

## ***4\. TYPICAL PLAYABLE ARCHETYPES (ALL 11 CANONICAL CONCEPTS) AND LAYER-1 PERSONA SEEDS***

Uniting 100% of Source A ([1.05.Spacer.md](https://drive.google.com/file/d/1PhB3yhevJPkzh73_oghfj9qo7jAUYFCw/view)) and Source B ([1.05 ORIGIN \- SPACER](https://docs.google.com/document/d/1xqfK9a6OhltQaq2VTy5a0ewOZgu6aefD9Auy6UaZ3Zo/edit)) void-born rosters without omission (LAW-27), mapped to Optional 80-CP Suggested Archetype Guidance Packages (LAW-58) ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) \+ 70 CP Customization, or 150 CP Concept-Driven Free-Build) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit):

1. **Void-Born** *(Source A)*: Generational ship-clan native completely at home in zero gravity, recycled air, and the steady hum of hyperdrive coils — pairs with [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) or [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#32 *The Explorer* / \#49 *The Daredevil*).  
2. **Freighter Captain** *(Source A and Codex)*: Independent owner-operator or trading-clan skipper commanding a merchant hull across perilous outer-sector lanes — pairs with [1.06.Representative](https://docs.google.com/document/d/18Th6c3uUK3GgElYQzU868Dfb7dGZlJufGZ9dAI0XBf0/edit) or [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#18 *The Shipmaster* / \#06 *The Commander*).  
3. **Freighter Crew** *(Source A)*: Versatile deckhand, cargo master, or life-support watchstander keeping long-haul bulk transports running on schedule — pairs with [1.06.Citizen](https://docs.google.com/document/d/1gJ_gXlmyKmUCvF-vDRHaF4kPj85i393ZkuGpCcTTfcQ/edit) or [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#17 *The Pilot* / \#21 *The Stalwart*).  
4. **Astrogator** *(Source A)*: Mathematical jump-plotter calculating safe FTL corridors around stellar anomalies, gravity wells, and corsair interdiction zones — pairs with [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) or [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#90 *The Navigator* / \#79 *The Astromancer*).  
5. **Zero-G Rigger** *(Source A)*: External-hull specialist executing high-wire EVA construction, cargo lashing, and salvage cuts in hard vacuum — pairs with [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#25 *The Acrobat* / \#43 *The Scavenger*).  
6. **Belt Miner** *(Source A)*: Asteroid prospector cracking nickel-iron and Aetherite planetoids with industrial mining lasers and orbital tug drones — pairs with [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) or [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#07 *The Demolisher* / \#22 *The Vanguard*).  
7. **Explorer** *(Source A and Codex)*: Deep-void pathfinder pushing long-range survey vessels beyond the rim beacons into unmapped star clusters — pairs with [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#32 *The Explorer* / \#44 *The Scout*).  
8. **Mercenary** *(Source A and Codex)*: Shipboard marine or zero-G boarding-action specialist hired to defend merchant convoys against void corsairs — pairs with [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#14 *The Mercenary* / \#20 *The Shock Trooper*).  
9. **Smuggler** *(Source A and Codex)*: Quiet-running blockade pilot slipping high-tariff cargo past orbital customs gates and patrol pickets — pairs with [1.06.Criminal](https://docs.google.com/document/d/1PiNRgj2nXtqNpCyH1dkvVOW-UxIIAXrTE0kUZ1Q8TJs/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#45 *The Smuggler* / \#42 *The Rogue*).  
10. **Technician** *(Source A and Codex)*: Engine-room miracle worker coaxing extra thrust from patched drives, life-support scrubbers, and flickering gravity plates (LAW-12) — pairs with [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) or [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#78 *The Engineer* / \#87 *The Mechanic*).  
11. **Merchant** *(Source A and Codex)*: Free-trader supercargo haggling manifests and arbitrage margins from toroidal trade-gate bazaars to frontier docks — pairs with [1.06.Representative](https://docs.google.com/document/d/18Th6c3uUK3GgElYQzU868Dfb7dGZlJufGZ9dAI0XBf0/edit) or [1.06.Citizen](https://docs.google.com/document/d/1gJ_gXlmyKmUCvF-vDRHaF4kPj85i393ZkuGpCcTTfcQ/edit) and [1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit) (\#56 *The Broker* / \#69 *The Negotiator*).  
* **Composable Layer-1 (CONTENT PROMPT) Operator Persona Seeds (Paired at Runtime with Part IV and** [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)**):**  
  * **1\. Scrapyard Zero-G Hull Rigger:** Agile [1.03.Synthetics.Scraps](https://docs.google.com/document/d/1eFd2KByj48KAikPZzlq-6CCA1OqyJiP9EFKtL_XgW1U/edit) [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) in mismatched hazard-amber and scuffed gunmetal EVA carapace with electromagnetic clamp-boots, coiled braided safety tethers, and an arc-plasma hull cutter slung at the hip.  
  * **2\. Hub-Station Service-Shaft Navigator:** Tiny, bright-eyed [1.03.Weti](https://docs.google.com/document/d/1zRlP8rUyfn9FcCKuhw7xwOXqEkxmFd7t8aicEua4ioE/edit) [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) in a custom Small-scale (`-2 CR` Tiny gear valuation) pressure-sealed jumpsuit with prehensile tail gripping a zero-G handhold while projecting 3D jump-lane vectors from a forearm nav-rig.  
  * **3\. Alterian Photon-Sailer Helm Officer:** Poised [1.03.Aeld.Alterian](https://docs.google.com/document/d/1mb92HVgtL3Ssl_gdeRhdQ7AblfDp20NZDhKM1UFqEsI/edit) [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) in starlight-white and solar-gold void-coat with shimmering Aether-ward collar emitters, brass-and-crystal astrolabe compass, and low-recoil harmonic boarding pistol.  
  * **4\. Coalition Free-Port Tramp Captain:** Weathered [1.03.Humans.Base](https://docs.google.com/document/d/1WjWmIc1AfirUAB7L-cKs-bHLoidLIxWTaVmglLpwPXM/edit) [1.06.Criminal](https://docs.google.com/document/d/1PiNRgj2nXtqNpCyH1dkvVOW-UxIIAXrTE0kUZ1Q8TJs/edit) in a patched flight-leather jacket over a quick-seal emergency pressure undersuit, neural helm-jack glinting behind one ear and a flechette boarding carbine holstered across the back.

# ***PART III — UNIFIED NARRATIVE AND MECHANICAL ORIGIN TRAITS (ALL 13 CANONICAL OPTIONS) AND EUFT VOID-BORN KIT***

* **Selection and Non-Stacking Guardrail (**[1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) **Sec. IV):** Select **2 Origin Traits** at **0 CP** from the unified 13-trait catalog below (uniting 100% of all 5 modernized BASTION void-born traits from Source A and all 8 Codex Spacer traits from Source B in sequential alphabetical order (1–13) per LAW-27). Additional Origin Traits (or interchangeable Occupation Traits) may be purchased for **1 CP each** during character creation. **Background Traits never double-stack numerical bonuses to the same Skill, Saving Throw, Initiative score, or Wealth Score**—if an Operator selects both *Astrogator's Instinct* and *Pilot Skills* (overlapping on *Piloting*) or both *Damage Control* and *Technical Skills* (overlapping on *Vocation: Mechanic / Engineer* during breach repairs), each distinct secondary benefit applies in full while only the single highest Background Trait bonus (+2) applies on any shared roll.

## ***1\. ASTROGATOR'S INSTINCT (SOURCE A)***

* **Narrative Upbringing:** Raised reading three-dimensional star charts, orbital drift vectors, and sensor telemetry before ever learning planetary cardinal directions.  
* **Canonical Mechanical Benefit:** **`+2 bonus to Knowledge (Navigation) checks and +2 bonus to Piloting (Spacecraft) checks`** *(non-stacking with Pilot Skills on the same Piloting roll)*.

## ***2\. COMBAT TRAINING (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Practiced in cramped corridor boarding defense, whether using close-quarters hand-to-hand grappling or firing low-recoil weapons safely in zero gravity without puncturing pressurized hulls.  
* **Canonical Mechanical Benefit:** **`+2 check bonus to one Combat Skill of choice`** ([1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit)).

## ***3\. DAMAGE CONTROL (SOURCE A)***

* **Narrative Upbringing:** Drilled from childhood in emergency bulkhead sealing, plasma-fire suppression, and rerouting blown power relays while the hull shudders.  
* **Canonical Mechanical Benefit:** **`+2 bonus to Vocation (Mechanic or Engineer) checks made to patch hull breaches or repair ship systems under fire`** *(including emergency Synthetic or hull Structure Point (SP) repairs at Engineer Rank 6+ under LAW-12; non-stacking with Technical Skills on the same check)*.

## ***4\. INDEPENDENCE (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Deep self-sufficiency and calm, autonomous decision-making forged weeks of FTL travel away from the nearest port authority or rescue cutter.  
* **Canonical Mechanical Benefit:** **`Grants +1 to Maximum Karma Pool`** *(governed by the LAW-19 Maximum KP ceiling in [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit))*.

## ***5\. LEADERSHIP SKILLS (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Practical bridge and deck experience managing watch crews, mediating long-voyage cabin fever, and making strategic shipboard decisions.  
* **Canonical Mechanical Benefit:** **`+2 bonus to Leadership checks.`**

## ***6\. PILOT SKILLS (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Lifetime hands-on helm hours piloting spacecraft, orbital shuttles, and cargo tugs—mastering docking thrusters, orbital maneuvering, and combat vectors in space.  
* **Canonical Mechanical Benefit:** **`+2 bonus to Piloting checks`** *(applies across all Piloting checks; non-stacking with Astrogator's Instinct on Spacecraft Piloting rolls)*.

## ***7\. RESOURCEFULNESS (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Ability to adapt to unexpected mid-voyage breakdowns and stretch limited oxygen canisters, coolant reserves, and spare parts across the deep void.  
* **Canonical Mechanical Benefit:** **`Once per day, roll any one Skill Check of choice at Advantage.`**

## ***8\. SHIPBOARD COMRADESHIP (SOURCE A)***

* **Narrative Upbringing:** Conditioned by tight berths and watch rotations where every crewmate's survival depends on seamless mutual support.  
* **Canonical Mechanical Benefit:** **`Grants +1 additional bonus whenever using Aid Another to assist crewmates aboard a starship or space station.`**

## ***9\. SMOOTH TALKING (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Silver-tongued portside negotiation and persuasion honed bargaining docking fees, customs inspections, and freight charters across a dozen sectors.  
* **Canonical Mechanical Benefit:** **`+2 bonus to Bluff checks.`**

## ***10\. TECHNICAL SKILLS (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Everyday shipboard competence maintaining spacecraft life-support scrubbers, electrical buses, airlocks, and sublight drive coils.  
* **Canonical Mechanical Benefit:** **`+1 bonus to Vocation (Mechanic), Vocation (Electrician), and Vocation (Engineer) checks`** *(plus Engineering specializations under Knowledge: Science or standalone Technology at Rank 6+ per LAW-05; pairs with LAW-12 Synthetic/hull SP repair at Engineer Rank 6+; non-stacking with Damage Control on breach repairs)*.

## ***11\. TOUGHNESS (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Ability to withstand the physical and mental challenges of long-haul spaceflight—cosmic radiation, recycled rations, cramped bunks, and deep-void isolation.  
* **Canonical Mechanical Benefit:** **`+1 bonus to Fortitude (STA) Saving Throws / checks and +1 bonus to Willpower (WIS) Saving Throws / checks.`**

## ***12\. VACUUM REFLEXES (SOURCE A)***

* **Narrative Upbringing:** Instantaneous muscle memory triggered the millisecond atmospheric pressure drops—snapping helmet seals shut and catching safety handholds automatically.  
* **Canonical Mechanical Benefit:** **`Roll Reflex (AGI) Saving Throws made to seal breaches, don emergency breathers, or grab handholds during explosive decompression at Advantage.`**

## ***13\. ZERO-G ADAPTATION (SOURCE A)***

* **Narrative Upbringing:** Born and raised in microgravity and rotating spin-habitats; weightless movement and tether recoil management feel completely natural.  
* **Canonical Mechanical Benefit:** **`Completely ignores the standard -4 Zero-G combat and skill unfamiliarity penalty`** codified in [99.Planetary.AstrophysicsAndGeophysics](https://docs.google.com/document/d/1e57uAWRVFcpyyJa0h8BUpPG-0bt0mQoVSLSAkDa_2BI/edit) and [99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit).

## ***14\. SHIPBOARD, EVA AND ORBITAL SKIFF EUFT EQUIPMENT REFERENCE ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), LAW-12, LAW-13, LAW-18 AND LAW-35)***

* *(At* **`+1 WS`*** **Origin baseline, Spacer Operators enjoy dependable port liquidity for personal EVA rigging, shipboard tools, and low-recoil boarding gear under [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit). Under **LAW-35**, TL 3 spacers suffer **0 unfamiliarity penalty** on rugged mechanical backup gear: **Clean Down-Tier (-1 TL)** drops* **`-5 CR`*** **(25% Credit (Ꞓ) value, 0 Flaw), whereas **Jury-Rigged** Scrapyard salvage drops* **`-5 CR`*** **with **Unreliable** on a Natural 2–3 on 2d10.)*

| Shipboard / EVA Asset | TL | Purchase CR | Exact EUFT Value | UDU / Scale and Operational Profile |
| :---- | :---- | :---- | :---- | :---- |
| **Magnetic Deck-Boots, Tether Reel and Patch-Foam Kit** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | CR 10 | 160 Ꞓ | 1 Socket; Base 10 (160 Ꞓ); toggleable electromagnetic sole clamps, 100 ft / 30 m braided EVA tether, and rapid hull-sealant resin canisters (+2 tool bonus to Damage Control breach sealing; TL 2 Clean Down-Tier mechanical clamp-boots and weld-patches: CR 5 / 40 Ꞓ, 0 Flaw per LAW-35). |
| **Zero-G Low-Recoil Boarding Carbine** ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit)) | TL 3 | CR 17 | 1,120 Ꞓ | 2 Sockets; Base 15 (640 Ꞓ) x 1.75 (+2 CR); recoilless shipboard weapon selectable between 2d8 Non-Lethal Vitality stun pulses and 2d8 frangible polymer flechettes (LAW-10) engineered not to puncture pressurized hulls (Jury-Rigged LAW-35 Scrapyard deck-gun: CR 12 / 280 Ꞓ, Unreliable on Natural 2–3). |
| **Hard-Vacuum EVA Rigger Suit** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | TL 3 | CR 19 | 1,920 Ꞓ | Wearable Domain (DR 11 \+ 15 MP Matrix Point micrometeoroid/radiation screen recharging 5 MP/round per LAW-02; stacks \+1 DR per 5-point secondary domain layer per LAW-03); Base 20 (2,560 Ꞓ) x 0.75 (-1 CR); 12-hour closed-loop life support and cold-gas thrusters (+2 equipment bonus to Acrobatics: Zero-G). |
| **Inertial Astrogation and Helm-Interface Implant** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | TL 3 | CR 20 | 2,560 Ꞓ | Base 20 (2,560 Ꞓ); inner-ear 3D vector stabilizer and ship-helm neural datajack (2 CP invasive, 1 Head Node) carrying mandatory EUFT Ꞓ/WS hardware cost per LAW-13 (+1 equipment bonus to Piloting: Spacecraft and Knowledge: Navigation). |
| **EVA Plasma-Arc Hull Cutter and Repair Drone** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | CR 21 | 3,328 Ꞓ | 2 Sockets; Base 20 (2,560 Ꞓ) x 1.30 (+1 CR); PR 1 tethered micro-thruster maintenance drone and plasma torch granting \+2 tool bonus to Vocation: Engineer / Mechanic hull and Synthetic SP repairs under LAW-12. |
| **Orbital Cargo-Tug and Salvage Utility Skiff** ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit)) | TL 3 | CR 35 | 163,840 Ꞓ | Huge Orbital Workpod (8 Mounts, 320 SP, DR 14, 40 MP navigational debris shield per LAW-02); Base 35 (163,840 Ꞓ); magnetic grapple arms, 2-crew pressurized cabin, and reinforced bulkhead baffling against 50/50 Concussive decompression/ordnance shockwaves (LAW-18). |

# ***PART IV — ORIGIN SCENERY: LAYER-2 TRI-MODAL HI-FI ENVIRONMENTAL GUIDANCE MATRIX (10. SPACER — 11 POLITIES)***

* Per **LAW-42 (RIP-079)**, all static rendering engine tokens, camera/framing templates (FORM 1 through 6), and NEGATIVE PROMPT guardrails reside **exclusively** in [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). Combine **(Layer 1\)** (CONTENT PROMPT) (e.g., an Operator Persona Seed from Part II.4 or shipboard/EVA scene) \+ **(Layer 2\)** (GUIDANCE PROMPT) (the matching Polity x Spacer habitat block below, synchronized 100% with [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) Sec. VI.10 under LAW-02, LAW-36, LAW-37, LAW-39, and LAW-40) \+ **(Layer 3\)** (RENDERING PROMPT) from [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit):  
* **Origin Scenery Core Essence:** *Void-born ship crews, zero-G rigging, orbital stations, rotating cylinders, and deep-space habitats.*

## ***1\. IMPYRIUM DOMINION ([1.04.IMPYRIUM.DOMINION](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit))***

* **CONTEXT:** The cavernous command deck of an Aegis-class Imperial dreadnought built with vaulted stone-and-plasteel secular civic monumentality (LAW-37), featuring armored mosaic MP force-viewports, colonnaded command walkways, and towering Imperial solar crests overlooking void black space.  
* **SETTING STYLE:** Vaulted Imperial Dreadnought Bridge, Monumental Naval Architecture.  
* **PALETTE:** Bastion Stone Grey, Prismatic Force-Viewport Hues, Warm Sconce Gold, void black.  
* **ATMOSPHERE / TOKENS:** Vaulted armored ribs, stone-paved command walkways, tinted force-viewports, immense naval scale.

## ***2\. INCORPORATED PLANETARY SYNDICATION ([1.04.SYNDICATE](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit))***

* **CONTEXT:** A pristine centrifugal corporate orbital ring overlooking the blue-green curve of a chartered planet below, featuring sound-damped executive concourses, polished composite boardrooms, and seamless 1-G spin comfort.  
* **SETTING STYLE:** Centrifugal Corporate Orbital Ring, Executive High-Orbit Station.  
* **PALETTE:** Executive Slate Grey, Planetary Horizon Blue-Green, Composite Walnut, High-Gloss White.  
* **ATMOSPHERE / TOKENS:** Panoramic orbital viewports, curved spin-decks, holographic market tickers, spotless corporate order.

## ***3\. THE DRACON DYNASTY ([1.04.DRACONDYNASTY](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit))***

* **CONTEXT:** A heavily armored asteroid bastion hollowed from a nickel-iron planetoid, where dragon-prowed patrol skiffs clamp onto magnetic docking piers lit by sealed plasma-torch sconces.  
* **SETTING STYLE:** Armored Asteroid Void-Keep, Dynastic Belt Bastion.  
* **PALETTE:** Sloped Armor Gunmetal, Plasma-Sconce Orange, Nickel-Iron Umber, Deep void black.  
* **ATMOSPHERE / TOKENS:** Thick sloped hull armor, magnetic skiff-piers, sealed plasma sconces, fortified airlocks.

## ***4\. OUTWORLD ALLIANCES ([1.04.OUTWORLDS](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit))***

* **CONTEXT:** The cramped, lived-in cockpit and crew galley of an independent tramp freighter—faded port decals on the console, dangling zero-G lucky charms, exposed conduit patch-jobs, and bulkheads creaking under high-G burn.  
* **SETTING STYLE:** Independent Tramp-Freighter Interior, Lived-In Belter Skiff.  
* **PALETTE:** Scuffed Bulkhead Grey, Caution-Indicator Red, Conduit Grease Umber, Warm Cockpit Amber.  
* **ATMOSPHERE / TOKENS:** Decal-covered helm console, magnetic-base mug, exposed wiring harnesses, lived-in crew clutter.

## ***5\. COALITION OF INDEPENDENT WORLDS ([1.04.COALITION](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit))***

* **CONTEXT:** A gritty outer-ring freighter docking bay venting cryo-steam across oil-stained deck plates, where cargo loaders winch uninspected crates through deep shadows beneath flickering grav-plate indicators.  
* **SETTING STYLE:** Outer-Ring Freighter Docking Bay, Shadowed Free-Port Berth.  
* **PALETTE:** Venting Cryo-Steam White, Deep Berth void black, Caution Strobe Orange, Industrial Steel Grey.  
* **ATMOSPHERE / TOKENS:** Winched UDU cargo containers, venting coolant steam, heavy magnetic docking clamps, flickering deck lights.

## ***6\. THE AULURAN CLANS ([1.04.AULURANCLANS](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit))***

* **CONTEXT:** The warm, breathing interior of a grown living star-vessel—arched rib-spar corridors, translucent vascular conduits pumping luminescent coolant sap, and soft bioluminescent membrane bulkheads warm to the touch.  
* **SETTING STYLE:** Cultivated Living Star-Vessel, Biomorphic Bioship Interior.  
* **PALETTE:** Bio-Membrane Coral, Calcified Rib Ivory, Vascular Sap Cyan-Blue, Warm Amber Bioluminescence.  
* **ATMOSPHERE / TOKENS:** Arched bone-wood ribs, pulsing sap conduits, living iris-airlocks, gentle organic warmth.

## ***7\. ALTERIAN ENCLAVE ([1.04.AELDPROVIDENCE.ALTERIANENCLAVE](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit))***

* **CONTEXT:** Sweeping open-air observation decks aboard a Celestial Solar Sailer, sheltered from hard vacuum by shimmering golden Aether-fields while gossamer photon-sails billow with starlight above polished heartwood-and-brass helms.  
* **SETTING STYLE:** Celestial Solar-Sailer Deck, Aether-Shielded Starlight Galleon.  
* **PALETTE:** Photon-Sail Gold, Polished Heartwood Umber, Starlight White, Deep void black.  
* **ATMOSPHERE / TOKENS:** Billowing golden photon-sails, open warded star-decks, brass-and-crystal astrolabes, silent stellar wind.

## ***8\. IMPYRIUM ASCENDANCY ([1.04.IMPYRIUM.ASCENDANCY](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit))***

* **CONTEXT:** A mile-wide rotating cylindrical habitat drum aboard a *Silver Fleet* ark-vessel where terraced parklands, winding streams, and white Psycholith villas curve seamlessly upward overhead around an axial artificial sun-line.  
* **SETTING STYLE:** Rotating Habitat Cylinder Drum, Self-Contained Ark-Parkland.  
* **PALETTE:** Axial-Sun Sky Blue, Terraced Lawn Green, Cloud-Mist White, Psycholith Ivory.  
* **ATMOSPHERE / TOKENS:** Upward-curving horizon, axial sun-tube, terraced orchards, drifting interior clouds, self-contained biosphere.

## ***9\. ENTARI COMBINE ([1.04.ENTARICOMBINE](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit))***

* **CONTEXT:** A colossal toroidal jump-gate trade ring where merchant convoys queue in illuminated approach lanes guided by automated customs drones, holophotonic trade marquees, and bustling concourse observation lounges (LAW-39).  
* **SETTING STYLE:** Toroidal Jump-Gate Trade Ring, Cosmopolitan Orbital Concourse.  
* **PALETTE:** Approach-Beacon Emerald and Amber, Holo-Marquee Cyan and Gold, Brushed Hull Silver, void black.  
* **ATMOSPHERE / TOKENS:** Queuing star-freighters, holophotonic trade signage, orbital traffic-control towers, busy docking spokes.

## ***10\. MEKAN COLLECTIVE ([1.04.MEKANCOLLECTIVE](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit))***

* **CONTEXT:** The exterior collector lattice of the Mekan Prime Dyson Ring—an infinite zero-organic mathematical horizon of black-and-cobalt photovoltaic hex-arrays drinking raw stellar radiance with zero gravity-well orientation (LAW-39).  
* **SETTING STYLE:** Dyson-Ring Collector Lattice, Infinite Stellar-Harvesting Grid.  
* **PALETTE:** Photovoltaic void black and Cobalt, Raw Stellar-Corona White, Brushed Conduit Silver.  
* **ATMOSPHERE / TOKENS:** Endless hexagonal solar arrays, raw star-corona glare, zero-G magnetic walkways, Dyson-scale geometry.

## ***11\. KITIN COLLECTIVE — THE STAR HIVE ([1.04.KITINCOLLECTIVE](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit))***

* **CONTEXT:** The interior of a living Ichor-Barge or Void-Terror orbital bio-vessel where peristaltic corridors lined with green vein-piping and zero-G resin web-lines surround a central Syndess Synaptic Cocoon piloting the ship through the void.  
* **SETTING STYLE:** Living Void-Leviathan, Organic Starship Interior.  
* **PALETTE:** Carapace void black, Hemocyanin Emerald, Synaptic Cyan, Bioluminescent Amber.  
* **ATMOSPHERE / TOKENS:** Peristaltic bulkheads, Syndess navigation cocoon, resin web-tethers, living iris-airlocks, bio-thermal core.  
* **BASTION SOCRATIC CO-DESIGN PROMPT:**  
  * **1\.** Was your Spacer Operator born in the shipbreaker rings of *The Scrapyard*, the service ducts of *Hub Station*, a *Silver Fleet* rotating ark-drum, or an independent family tramp freighter—and did they master **Piloting (Spacecraft)**, **Acrobatics (Zero-G)**, or **Vocation (Engineer / Mechanic)**?  
  * **2\.** *What salvage claim, mutiny, impoundment lien, or uncharted jump-beacon discovery severed them from their home hull and set them on an independent Operator crew?*
