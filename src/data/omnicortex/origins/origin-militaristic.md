---
id: origin-militaristic
v6_id: origin_militaristic
queue_id: Q-168
name: Militaristic
category: origins
habitat: Military Stronghold
ws_modifier: 0
wealth_modifier: +0 WS
economic_context: >-
  Garrison and fortress-world baseline under 1.01.StartingWealthAndMeta and
  2.00.WealthAndLiquidity: quartermaster-issued equipment, rationed state
  stipends, and strict logistical accountability rather than private commercial
  liquidity, stacking with +1 WS per 5-Rank Vocation stage per LAW-15
overview: >-
  Whether serving as a fortified border outpost, a sector-wide officer training
  facility, or some other strategic staging world, a Militaristic society
  operates under an ever-present governing military command. Civic and
  residential structures alike are blast-reinforced, sited within defensible
  perimeters, and ringed by curtain walls, MP shield pylons, or anti-orbital
  batteries. Every citizen is drilled from youth in readiness protocols,
  chain-of-command discipline, and planetary defense, and a high proportion of
  personnel from this type of society enter the 1.06.Soldier Occupation.
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
society_skills: &ref_0
  - Athletics
  - Physical (Any)
  - Alertness
  - Intimidate
  - Knowledge (History)
  - Knowledge (Tactics)
  - Medicine
  - Combat (Any)
  - Vocation (Any)
recommended_skills: *ref_0
archetypes:
  - The Shock Trooper
  - The Quick-draw
  - The Field Medic
  - The Tactician
  - The Armorer
  - The Operative
traits:
  - Chain of Command
  - Combat Training
  - Disciplined
  - Drill Conditioning
  - Honor-Bound
  - Iron Discipline
  - Leadership
  - Loyal
  - Milspec Gear
  - Pilot Skills
  - Rapid Deployment
  - Strategic
  - Tactical Coordination
  - Tough
traits_detail:
  - id: trait-chain-of-command
    name: Chain of Command
    tier: Basic
    classification: Origin Trait
    description: >-
      Raised inside formal rank structures, briefing rooms, and combined-arms
      tactical doctrine from adolescence.
    desc: >-
      Raised inside formal rank structures, briefing rooms, and combined-arms
      tactical doctrine from adolescence.
    mechanic: >-
      +2 bonus to Leadership checks and +2 bonus to Knowledge (Tactics) checks
      (non-stacking with Leadership on the same Leadership roll).
    mechanics: >-
      +2 bonus to Leadership checks and +2 bonus to Knowledge (Tactics) checks
      (non-stacking with Leadership on the same Leadership roll).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-combat-training
    name: Combat Training
    tier: Basic
    classification: Origin Trait
    description: >-
      Skilled in live-fire and close-quarters combat from youth, with formal
      instruction across hand-to-hand martial arts, service firearms,
      explosives, and squad weapon systems.
    desc: >-
      Skilled in live-fire and close-quarters combat from youth, with formal
      instruction across hand-to-hand martial arts, service firearms,
      explosives, and squad weapon systems.
    mechanic: >-
      +2 check bonus to one Combat Skill of choice (1.07.Combat) (or +1 Strike
      bonus with one chosen weapon group).
    mechanics: >-
      +2 check bonus to one Combat Skill of choice (1.07.Combat) (or +1 Strike
      bonus with one chosen weapon group).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-disciplined
    name: Disciplined
    tier: Basic
    classification: Origin Trait
    description: >-
      Highly disciplined in following lawful orders, standing watch, and
      adhering to strict garrison protocols, backed by a strong sense of duty
      and loyalty to commanding officers and fellow soldiers.
    desc: >-
      Highly disciplined in following lawful orders, standing watch, and
      adhering to strict garrison protocols, backed by a strong sense of duty
      and loyalty to commanding officers and fellow soldiers.
    mechanic: +2 bonus to Vocation (Soldier) checks.
    mechanics: +2 bonus to Vocation (Soldier) checks.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-drill-conditioning
    name: Drill Conditioning
    tier: Basic
    classification: Origin Trait
    description: >-
      Dawn calisthenics, full-pack forced marches, and obstacle courses have
      forged resilient muscle and lungs.
    desc: >-
      Dawn calisthenics, full-pack forced marches, and obstacle courses have
      forged resilient muscle and lungs.
    mechanic: >-
      +1 bonus to Might (STR) Saving Throws / checks and +1 bonus to Fortitude
      (STA) Saving Throws (non-stacking with Tough on the same Fortitude roll).
    mechanics: >-
      +1 bonus to Might (STR) Saving Throws / checks and +1 bonus to Fortitude
      (STA) Saving Throws (non-stacking with Tough on the same Fortitude roll).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-honor-bound
    name: Honor-Bound
    tier: Basic
    classification: Origin Trait
    description: >-
      Guided by a strong sense of martial honor and duty—willing to put oneself
      in harm's way to protect squadmates or civilians, or set aside personal
      desires for the greater good.
    desc: >-
      Guided by a strong sense of martial honor and duty—willing to put oneself
      in harm's way to protect squadmates or civilians, or set aside personal
      desires for the greater good.
    mechanic: >-
      Once per day, roll any one check at Advantage, provided the action is
      taken directly to protect or benefit another person.
    mechanics: >-
      Once per day, roll any one check at Advantage, provided the action is
      taken directly to protect or benefit another person.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-iron-discipline
    name: Iron Discipline
    tier: Basic
    classification: Origin Trait
    description: >-
      Nerves tempered under live-fire exercises, orbital bombardment drills, and
      relentless inspection to hold the line without flinching.
    desc: >-
      Nerves tempered under live-fire exercises, orbital bombardment drills, and
      relentless inspection to hold the line without flinching.
    mechanic: >-
      +2 bonus to Willpower (WIS) Saving Throws against Fear and Intimidation
      (non-stacking with Tough on Fear/Intimidation saves).
    mechanics: >-
      +2 bonus to Willpower (WIS) Saving Throws against Fear and Intimidation
      (non-stacking with Tough on Fear/Intimidation saves).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-leadership
    name: Leadership
    tier: Basic
    classification: Origin Trait
    description: >-
      Practical experience leading fireteams or cadet squads, skilled at
      inspiring and motivating troops to follow their lead under pressure.
    desc: >-
      Practical experience leading fireteams or cadet squads, skilled at
      inspiring and motivating troops to follow their lead under pressure.
    mechanic: >-
      +2 bonus to Leadership checks (non-stacking with Chain of Command on the
      same Leadership roll).
    mechanics: >-
      +2 bonus to Leadership checks (non-stacking with Chain of Command on the
      same Leadership roll).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-loyal
    name: Loyal
    tier: Basic
    classification: Origin Trait
    description: >-
      Fierce, unshakeable loyalty to comrades-in-arms and the assigned mission,
      willing to sacrifice for the unit and refusing to betray squadmates under
      coercion.
    desc: >-
      Fierce, unshakeable loyalty to comrades-in-arms and the assigned mission,
      willing to sacrifice for the unit and refusing to betray squadmates under
      coercion.
    mechanic: >-
      Roll Willpower (WIS) Saving Throws and Resistance checks against
      Domination and Mind-Control effects at Advantage.
    mechanics: >-
      Roll Willpower (WIS) Saving Throws and Resistance checks against
      Domination and Mind-Control effects at Advantage.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-milspec-gear
    name: Milspec Gear
    tier: Basic
    classification: Origin Trait
    description: >-
      Authorized familiarity with garrison armory channels, military surplus
      registries, and service-grade hardware requisition.
    desc: >-
      Authorized familiarity with garrison armory channels, military surplus
      registries, and service-grade hardware requisition.
    mechanic: >-
      +2 bonus to Equipment / Military Requisition (Wealth or Vocation: Soldier)
      checks when acquiring or signing out standard-issue military hardware
      (2.00.WealthAndLiquidity).
    mechanics: >-
      +2 bonus to Equipment / Military Requisition (Wealth or Vocation: Soldier)
      checks when acquiring or signing out standard-issue military hardware
      (2.00.WealthAndLiquidity).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-pilot-skills
    name: Pilot Skills
    tier: Basic
    classification: Origin Trait
    description: >-
      Experienced at the controls of armored personnel carriers, gunships,
      patrol interceptors, walkers, and orbital dropships.
    desc: >-
      Experienced at the controls of armored personnel carriers, gunships,
      patrol interceptors, walkers, and orbital dropships.
    mechanic: +2 bonus to Piloting checks.
    mechanics: +2 bonus to Piloting checks.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-rapid-deployment
    name: Rapid Deployment
    tier: Basic
    classification: Origin Trait
    description: >-
      Drilled to go from rack sleep to full battle rattle the instant scramble
      klaxons sound.
    desc: >-
      Drilled to go from rack sleep to full battle rattle the instant scramble
      klaxons sound.
    mechanic: +2 bonus to Initiative checks.
    mechanics: +2 bonus to Initiative checks.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-strategic
    name: Strategic
    tier: Basic
    classification: Origin Trait
    description: >-
      Experienced in planning and executing missions, skilled at analyzing the
      battlefield and briefing synchronized operational decisions.
    desc: >-
      Experienced in planning and executing missions, skilled at analyzing the
      battlefield and briefing synchronized operational decisions.
    mechanic: >-
      Allies following a pre-briefed operational plan led by the character share
      a tactical bonus pool for that operation equal to max(1, Intellect
      Modifier) + 2 (minimum pool of 2 if Intellect is 0 or lower; participating
      allies expend +1 per roll from the shared pool until depleted, per 1.05
      ORIGINS Sec. IV.08).
    mechanics: >-
      Allies following a pre-briefed operational plan led by the character share
      a tactical bonus pool for that operation equal to max(1, Intellect
      Modifier) + 2 (minimum pool of 2 if Intellect is 0 or lower; participating
      allies expend +1 per roll from the shared pool until depleted, per 1.05
      ORIGINS Sec. IV.08).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-tactical-coordination
    name: Tactical Coordination
    tier: Basic
    classification: Origin Trait
    description: >-
      Instinctive bounding-overwatch and crossfire habits that turn two fighters
      into an interlocking fireteam.
    desc: >-
      Instinctive bounding-overwatch and crossfire habits that turn two fighters
      into an interlocking fireteam.
    mechanic: >-
      Grants +1 additional bonus whenever using Aid Another to assist an ally in
      combat.
    mechanics: >-
      Grants +1 additional bonus whenever using Aid Another to assist an ally in
      combat.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-tough
    name: Tough
    tier: Basic
    classification: Origin Trait
    description: >-
      Physically and mentally hardened to withstand harsh conditions, siege
      rations, and prolonged periods of stress and danger without breaking.
    desc: >-
      Physically and mentally hardened to withstand harsh conditions, siege
      rations, and prolonged periods of stress and danger without breaking.
    mechanic: >-
      +1 bonus to Fortitude (STA) Saving Throws / checks and +1 bonus to
      Willpower (WIS) Saving Throws / checks (distinct from the 2-CP 1.08 Tough
      DR 5 Non-Lethal Feature; non-stacking with Drill Conditioning or Iron
      Discipline on the same save).
    mechanics: >-
      +1 bonus to Fortitude (STA) Saving Throws / checks and +1 bonus to
      Willpower (WIS) Saving Throws / checks (distinct from the 2-CP 1.08 Tough
      DR 5 Non-Lethal Feature; non-stacking with Drill Conditioning or Iron
      Discipline on the same save).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
recommended_features:
  - Benefit (Authority)
  - Born Leader / Natural Leader
  - Burst Attack
  - Combat Expertise
  - Combat Reflexes
  - Defensive Combat Training
  - Iron Will
  - Master Plan
  - Tough
  - Weapon Focus
recommended_species:
  - Draconian (Scaled Aeld)
  - Janissary (Gen-E)
  - Impyrium Regi (Gen-E)
  - Rautha Human
  - Dar (Auluran Hunter)
  - Graa (Auluran Heavy)
  - Maantene (Recon Expression)
  - Qeric
  - Weti
  - Sentient Machine (Free Droid)
  - Kovian
  - Digon (Gen-E)
  - Impyrium Psion (Gen-E)
  - Draconic Human
  - Kannid
  - Orll
  - Praeti
  - Golem (Arcane Construct)
  - Vassoth
recommended_factions:
  - Military Faction Template
  - Impyrium Dominion
  - Dracon Dynasty
  - Mercenary Faction Template
  - Radiant Impyrium
  - Cosmic Justice Faction Template
  - Draconian Order
  - Genetic Engineering Faction Template
recommended_occupations:
  - Soldier
  - Specialist
  - Scout
  - Agent
  - Builder
  - Representative
keywords: >-
  fortress-world, military-garrison, plasteel-bunkers, firing-range,
  parade-grounds, barbed-perimeters, defense-turrets, flak-emplacements,
  hardened-command-bunker, combat-readiness, drills, disciplined-ranks,
  munitions-depots, war-room, drop-ship-hangar
negative_keywords: >-
  carefree-resort-beach, gilded-dance-ballroom, pacifist-commune,
  chaotic-unregulated-slums, fragile-glass-greenhouse, drug-riddled-cantina,
  unarmed-ascetic-hermitage, frivolous-haute-couture
description: >-
  Whether serving as a fortified border outpost, a sector-wide officer training
  facility, or some other strategic staging world, a Militaristic society
  operates under an ever-present governing military command. Civic and
  residential structures alike are blast-reinforced, sited within defensible
  perimeters, and ringed by curtain walls, MP shield pylons, or anti-orbital
  batteries. Every citizen is drilled from youth in readiness protocols,
  chain-of-command discipline, and planetary defense, and a high proportion of
  personnel from this type of society enter the 1.06.Soldier Occupation.
costs:
  cp: 0
  bp: 0
modifiers: []
---

# ***1.05.08. ORIGIN***

## ***MILITARISTIC (+0 WS)***

* **Queue ID and Roster Classification:** Q-168 — BACKGROUND MODULE — CLEAN EDITION (Playable Planetary and Habitat Upbringing 08 of 11 in [operator/origins/](https://drive.google.com/drive/folders/1pdE0APVXM7OjVbBaekKhVGXtBm3GVWH1) within [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3); Codex Scenery Key: *08\. Militant*)  
* **Compendium Path:** Tangent SFRP v1.0/operator/origins/1.05.Militaristic  
* **Breadcrumb and Symmetrical Background Authority (LAW-01 through LAW-42):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit), standalone visual authority [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit), creation pipeline [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit), and parent chapter hub [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (Q-160). Under **LAW-04 and RIP-005**, **Origin** forms one-third of the symmetrical **0-CP 3-Pillar Sociological Background** alongside [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit): granting **20 Society Skill Ranks (20 SR at 0 CP)** toward the **60-SR** background total (stacking across creation pillars up to the **Base Skill Rank 11 Cap**, with 1-SR Specializations unlocking at **Base Skill Rank 6+** per LAW-05), **2 Free Origin Traits (0 CP)** toward the **6 Free Background Traits** total (+1 CP per extra trait, subject to the Non-Stacking Same-Bonus and Max \+1 WS Guardrail), **Curated Recommended Features** (-1 CP discount: **2 CP instead of 3 CP**, minimum **1 CP** floor), and **\+0 WS** EUFT Origin Wealth Score modifier (+1 WS per 5-Rank Vocation stage per LAW-15; personal **TL 3 / ML 3** Operator default at 0 CP per LAW-32).  
* **Archive Provenance:** Synthesized 100% unabridged from Source A ([1.05.Militaristic.md](https://drive.google.com/file/d/1Zjgmve1qG0hFJhcYs_ZUzQkTrMPPDV0C/view)) and Source B ([1.05 ORIGIN \- MILITARISTIC](https://docs.google.com/document/d/1rttu3Pa0s289tvuzqQy2aZtn269iGbEQCVD51CsViZg/edit) and [1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit)), synchronized with [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit).  
* **Focus Statement:** The complete fortress-world, orbital-fleet-academy, border-citadel, and garrison-bastion upbringing, Society Skill (20 SR at 0 CP across martial, tactical, medical, and open Codex *Physical: Any*, *Vocation: Any*, and *Combat: Any* drills), Curated Recommended Feature (-1 CP discount), Unified 14-Option Origin Trait (2 Free at 0 CP), Fortress-World Gazetteer (*Aurelia*, *Draconis*, *Janissary* / *Digon* Garrison Worlds, and *Silver Fleet* Academies), EUFT Garrison and Assault Kit (+0 WS quartermaster baseline), and 11-Polity Layer-2 Tri-Modal HI-FI Environmental Scenery module for **Militaristic** worlds in **Tangent SF RP**.

## ***PART I — ALIGNMENT AND SUMMARY MATRIX***

* 

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Fortress-World Profile, Gazetteer, Society Skills and Recommended Features** | Source A (Sec. I) \+ Source B ([1.05 ORIGIN \- MILITARISTIC](https://docs.google.com/document/d/1rttu3Pa0s289tvuzqQy2aZtn269iGbEQCVD51CsViZg/edit)) \+ [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | \+0 WS; 20 SR Society Skills (Rank 11 Cap; LAW-44 WIS Perception Track on Alertness; standalone Medicine per LAW-21; Physical, Vocation, and Combat: Any w/ LAW-12 and LAW-15); 10 Curated 1.08 Rec Features (-1 CP to 2 CP, min 1 CP); 10 Mapped [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) | Establishes garrison upbringing, Fortress-World Gazetteer (Aurelia, Draconis, Janissary/Digon Barracks, Silver Fleet Academies), Recommended Features (RIP-005), all 10 distinct martial concepts, and 4 Persona Seeds. |
| **Part III — Unified 14-Trait Catalog and EUFT Garrison / Assault Kit** | Source A (6 Modernized Traits) \+ Source B (9 Codex Narrative Traits) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (LAW-02, LAW-03, LAW-10, LAW-13, LAW-18, LAW-35) | Select 2 Free Origin Traits (0 CP) from 14 Unified Options; \+1 CP per Extra Trait; Strategic max(1, INT Mod) \+ 2 Pool, Milspec Gear Requisition, and Non-Stacking Guardrails; 6-Row CR 12–34 Garrison Gear Table | Preserves 100% of all 14 Source A and Source B Militaristic traits sequentially (1–14) alongside deterministic EUFT tac-comms, trauma packs, smart-links, pulse rifles, battle-plate, and squad APCs. |
| **Part IV — Layer-2 Tri-Modal HI-FI Environmental Scenery Matrix (11 Polities)** | Source B ([1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit) — 08\. MILITANT) \+ Source A (Kitin Swarm Staging Citadel) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (LAW-36–LAW-42) | 11 Major Polities (10 Core Factions \+ Kitin Collective) Modular Layer-2 (GUIDANCE PROMPT) Blocks | Pure Tangent CONTEXT, SETTING STYLE, PALETTE, and ATMOSPHERE / TOKENS across all 11 polities (monolithic citadels, drop-marine bays, star-citadels, sanctuary treaty checkpoints, algorithmic kill-grids), linked to [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). |

## ***PART II — PLANETARY PROFILE, SOCIETY SKILLS, RECOMMENDED FEATURES AND PLAYABLE ARCHETYPES***

### ***1\. EXECUTIVE SUMMARY, SOCIOLOGICAL PROFILE AND FORTRESS-WORLD GAZETTEER***

* **Origin Classification:** 08\. Militaristic *(Codex Scenery Key: 08\. Militant — Fortress Worlds, Orbital Fleet Academies, Walled Border Citadels and Martial Garrison Outposts)*  
* **EUFT Starting Wealth Score Modifier: \+0 WS** (Garrison and fortress-world baseline under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit): quartermaster-issued equipment, rationed state stipends, and strict logistical accountability rather than private commercial liquidity, stacking with \+1 WS per 5-Rank Vocation stage per LAW-15)  
* **Planetary Upbringing Overview:** Whether serving as a fortified border outpost, a sector-wide officer training facility, or some other strategic staging world, a **Militaristic** society operates under an ever-present governing military command. Civic and residential structures alike are blast-reinforced, sited within defensible perimeters, and ringed by curtain walls, MP shield pylons, or anti-orbital batteries. Every citizen is drilled from youth in readiness protocols, chain-of-command discipline, and planetary defense, and a high proportion of personnel from this type of society enter the [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) Occupation.  
* **Canonical Exemplar Fortress Worlds and Martial Enclaves (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)**):**  
  * **Aurelia** ([1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) and [1.04.Military](https://docs.google.com/document/d/1Ajt5TtRT-bovpirSiD7AsD6UnC_MQ6earsTTiXf-aMI/edit)): A strategic Imperial fortress world of monolithic ferrocrete castra ramparts, mile-wide armor staging grounds, and secular Solar Legion officer academies guarding critical core-ward hyperlanes (LAW-37 and LAW-40).  
  * **Draconis** ([1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) and [1.03.Humans.Draconic](https://docs.google.com/document/d/1igjQi0uv36BUgOAjVBbH-NDlOXOhzNik2bxBoUS45T8/edit)): The mountain-crest citadel heartland of the Dracon Dynasty, bristling with anti-orbital flak-plasma bastions, Dragoon lance-yards, and fortified noble star-keeps.  
  * **Janissary Clone-Castras and Digon Shock-Garrisons** ([1.03.Humans.Janissary](https://docs.google.com/document/d/1O_V-xXhO_1CAtbh2AFToNdLf8iV9SvVP1Y_rJS2XanY/edit), [1.03.Humans.Digon](https://docs.google.com/document/d/1Kt3kKU6hvHaj0GoOaYJxijn0e9_KWwJmKcuZeFTjYPM/edit), and [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit)): Corporate Asset-Protection drop-pod staging orbitals and Imperial shock-legion muster worlds where decanted *Janissary* cohorts and *Digon* assault troops train from adolescence under live-fire telemetry.  
  * **Silver Fleet Peacekeeper Academies and Chartered Staging Ports** ([1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit), [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit), and [1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit)): High-tech *Ascendancy* holo-tactical cadet campuses and *Solar-Guard* sanctuary bastions contrasted against gritty **TL 3** Coalition mercenary staging ports and Outworld canyon militia redoubts (LAW-35 and LAW-39).

### ***2\. CANONICAL SOCIETY SKILLS (20 SR ALLOCATION AT 0 CP — RANK 11 CREATION CAP)***

Characters raised in a **Militaristic** environment receive **20 Skill Ranks (SR)** at **0 CP** to distribute across the curated primary garrison skill pool and full Codex *Physical (Any)*, *Vocation (Any)*, and *Combat (Any)* scope below ([1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)). While players commonly spread 1 to 5 SR per skill within this step for basic-training breadth, ranks from Origin, Faction, Occupation, Species, Archetype, and 70-CP Customization stack freely up to the **Base Skill Rank 11 Character Creation Cap** ([1.01.PipelineCapabilities](https://docs.google.com/document/d/1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw/edit), LAW-05). Purchasing any 1-SR **Skill Specialization** (Ranks 1–10, such as *First Aid* under *standalone Medicine*) requires **Base Skill Rank 6+ (Trained)** in the parent skill (LAW-05), practiced **Vocations** grant **\+1 WS per 5-Rank Stage** (LAW-15), and any Awakened **Metafocus Discipline Focus Ranks** remain capped at **2 x Personal ML** (LAW-15):

| Eligible Society Skill | Governing Attribute / Base | Militaristic Upbringing Application |
| :---- | :---- | :---- |
| **Athletics — and Physical (Any)** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) | Strength (STR) or Agility (AGI) | Forced marches, obstacle-course conditioning, zero-G boarding drills, and full Codex eligibility across Physical (Any) (including Acrobatics, Piloting, and Stealth). |
| **Alertness** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)) | **LAW-44 WIS Perception Track (WIS \+ Skill Rank \+ INT bonus/penalty)** | Sentry watch rotations, perimeter sensor sweeps, spotting sniper glints or incoming artillery, and ambush detection. |
| **Intimidate** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)) | Charisma (CHA) | Barking parade-ground commands, enforcing martial curfews, and projecting unwavering garrison authority. |
| **Knowledge (History, Tactics) and Medicine** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit)) (LAW-21) | Intellect (INT) | Studying siege campaigns, combined-arms flanking geometry, orbital defense doctrine, and standalone Medicine (First Aid spec at Rank 6+) for CR 15 field trauma stabilization. |
| **Combat (Any)** ([1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit)) | Strength (STR) or Agility (AGI) | Youth marksmanship, close-quarters blade/bayonet sparring, heavy squad support weapons, defensive drill, and turret gunnery. |
| **Vocation (Soldier, Mechanic, Engineer, Quartermaster — or Vocation: Any)** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) | Intellect (INT) or Wisdom (WIS) (+1 WS per 5-Rank stage per LAW-15) | Garrison military trades including Soldier SOPs, armorer maintenance, sapper fortifications, Synthetic/walker SP repair at Engineer Rank 6+ (LAW-12), and munitions logistics (full Vocation: Any scope per Codex). |

### ***3\. CURATED ORIGIN RECOMMENDED FEATURES (-1 CP DISCOUNT: 2 CP INSTEAD OF 3 CP, MIN 1 CP FLOOR)***

Per **LAW-04** and **RIP-005**, selecting **Militaristic** (as Primary or Secondary Origin) grants **\-1 CP Recommended Feature discount eligibility** across the curated [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) roster below—reducing standard 3-CP Features to **2 CP** and stacking with overlapping Species, Faction, or Occupation discounts down to a hard **1 CP minimum floor** (all standard 1.08 prerequisites apply):

| Recommended Feature | Source Module | Discounted Cost | Garrison, Fleet-Academy and Combined-Arms Synergy |
| :---- | :---- | :---- | :---- |
| **Benefit (Authority)** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | 2 CP (min 1 CP) | Commissioned or NCO military rank carrying lawful garrison jurisdiction, billeting rights, and armory clearance. |
| **Born Leader / Natural Leader** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | 2 CP (min 1 CP) | Inspires squad cohesion, morale saves, and coordinated fireteam responsiveness under enemy fire. |
| **Burst Attack** | [1.08.CombatFeatures](https://docs.google.com/document/d/1EVVITcnpyDTn-zFQ3ZSxIRLyBvWfu7vHrIxf6dMtrMw/edit) | 2 CP (min 1 CP) | Controlled automatic and pulse-burst fire discipline maximizing squad weapon lethality and suppression. |
| **Combat Expertise** | [1.08.CombatFeatures](https://docs.google.com/document/d/1EVVITcnpyDTn-zFQ3ZSxIRLyBvWfu7vHrIxf6dMtrMw/edit) | 2 CP (min 1 CP) | Tactical stance shifting Strike margin into active Defense when holding choke points and breach doorways. |
| **Combat Reflexes** (2d10 anti-flanking) | [1.08.CombatFeatures](https://docs.google.com/document/d/1EVVITcnpyDTn-zFQ3ZSxIRLyBvWfu7vHrIxf6dMtrMw/edit) | 2 CP (min 1 CP) | Hair-trigger 2d10 close-quarters reaction discipline negating flanking bonuses and punishing exposed movement. |
| **Defensive Combat Training** (Codex: Armor Proficiency) | [1.08.CombatFeatures](https://docs.google.com/document/d/1EVVITcnpyDTn-zFQ3ZSxIRLyBvWfu7vHrIxf6dMtrMw/edit) | 2 CP (min 1 CP) | Hardened defensive footwork and armored maneuver training against close-assault and grapple pressure. |
| **Iron Will** | [1.08.AbilityFeatures](https://docs.google.com/document/d/1A_Bnm1ysgoS7iDRv2WN9QmZKe-SZORuzn57ENEYg-QY/edit) | 2 CP (min 1 CP) | Permanent Willpower (WIS) Saving Throw reinforcement against orbital-bombardment shock, terror, and interrogation. |
| **Master Plan** (Codex: Tactical Superiority) | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | 2 CP (min 1 CP) | Pre-engagement Knowledge (Tactics) battle-briefing granting decisive opening-round bonuses to the entire unit. |
| **Tough** (DR 5 vs. Non-Lethal / Stun) | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | 2 CP (min 1 CP) | Grants DR 5 against Non-Lethal / Stun Vitality damage (00.02 and LAW-10), shrugging off concussive blast overpressure and stun batons. |
| **Weapon Focus** (→ Weapon Specialization) | [1.08.CombatFeatures.D\_W](https://docs.google.com/document/d/1Pb4oi5MvXf80RzyOFjOZFHsq9Xx1Jy9AYE2QtwhpvBk/edit) | 2 CP (min 1 CP) | Firing-range marksmanship or blade mastery adding dedicated Strike accuracy with a signature military weapon. |
| **Open Combat / Tactical Command Affinity Slot** | [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | \-1 CP (min 1 CP) | Any 1 Combat or Tactical Command Feature suited to the Operator's branch of service (Medic also eligible for field corpsmen). |

### ***4\. TYPICAL PLAYABLE ARCHETYPES (ALL 10 CANONICAL CONCEPTS) AND LAYER-1 PERSONA SEEDS***

Uniting 100% of Source A ([1.05.Militaristic.md](https://drive.google.com/file/d/1Zjgmve1qG0hFJhcYs_ZUzQkTrMPPDV0C/view)) and Source B ([1.05 ORIGIN \- MILITARISTIC](https://docs.google.com/document/d/1rttu3Pa0s289tvuzqQy2aZtn269iGbEQCVD51CsViZg/edit)) martial rosters without merging distinct field-command and staff-strategy roles (LAW-27), mapped to Optional 80-CP Suggested Archetype Guidance Packages (LAW-58) ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit)) (+ 70 CP Customization, or 150 CP Concept-Driven Free-Build) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit):

1. **Cadet** *(Source A)*: Academy-schooled junior officer or flight graduate steeped in military history, simulator honors, and service tradition — pairs with [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#15 *The Officer* / \#17 *The Pilot*).  
2. **Shock Trooper** *(Source A and Codex)*: Frontline assault specialist trained to breach fortified bulkheads and drop directly into contested landing zones — pairs with [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#20 *The Shock Trooper* / \#08 *The Commando*).  
3. **Legionnaire** *(Source A)*: Disciplined line-infantry veteran forged by shield-wall cohesion, siege endurance, and unwavering loyalty to the regimental standard — pairs with [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#19 *The Soldier* / \#21 *The Stalwart*).  
4. **Sharpshooter** *(Source A and Codex)*: Patient precision marksman and overwatch specialist raised on wind-swept firing ranges and watchtower ramparts — pairs with [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) or [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#48 *The Marksman* / \#38 *The Sniper*).  
5. **Combat Medic** *(Source A and Codex)*: Frontline trauma corpsman drilled to perform CR 15 Mortality stabilization (LAW-21) and drag wounded squadmates clear under live fire — pairs with [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) or [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#86 *The Medic*).  
6. **Tactical Officer** *(Source A)*: Commissioned platoon lieutenant or naval bridge weapons/tactical officer directing live fireteams, crossfire lanes, and boarding actions from the front — pairs with [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#06 *The Commander* / \#15 *The Officer*).  
7. **Tactician** *(Source A and Codex)*: Command-bunker strategist, order-of-battle analyst, and operational planner architecting campaign logistics and flanking geometry — pairs with [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) or [1.06.Scholar](https://docs.google.com/document/d/11_6FKuklAM_ib5TzQ2ufSldIyx_SdB-ju1XJfYq_aCE/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#97 *The Strategist* / \#98 *The Tactician*).  
8. **Quartermaster** *(Source A)*: Master of garrison armories, supply convoys, and munitions accountability who keeps platoons armed when resupply lines are severed — pairs with [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) or [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) and [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#83 *The Logistician*).  
9. **Military Engineer** *(Source A and Codex)*: Combat sapper and fortification specialist raising blast walls, repairing armored walkers (LAW-12), clearing minefields, and breaching enemy bunkers — pairs with [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) or [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#07 *The Demolisher*) or [1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit) (\#78 *The Engineer*).  
10. **Military Intelligence Officer** *(Source A and Codex)*: Counter-espionage, signals-reconnaissance, and threat-assessment specialist monitoring border buildups and covert infiltrations — pairs with [1.06.Agent](https://docs.google.com/document/d/1532u6XlW2cQF5h_abQM0N3PppHxp1Ow8DaH3y2w24-k/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#26 *The Agent* / \#46 *The Spy*).  
* **Composable Layer-1 (CONTENT PROMPT) Operator Persona Seeds (Paired at Runtime with Part IV and** [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)**):**  
  * **1\. Aurelia Solar-Legion Shock Lieutenant:** Crisp-postured [1.03.Humans.Janissary](https://docs.google.com/document/d/1O_V-xXhO_1CAtbh2AFToNdLf8iV9SvVP1Y_rJS2XanY/edit) [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) in brushed-steel and imperial-crimson assault battle-plate with a glowing smart-link ocular reticle, wrist holo-tactical slate, and service pulse rifle held across the chest.  
  * **2\. Draconis Citadel Anti-Orbital Lancer:** Towering [1.03.Humans.Draconic](https://docs.google.com/document/d/1igjQi0uv36BUgOAjVBbH-NDlOXOhzNik2bxBoUS45T8/edit) [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) clad in sloped gunmetal Dragoon plate emblazoned with gold house heraldry, bearing a crackling plasma-tipped energy lance and forearm deflector buckler.  
  * **3\. Silver-Fleet Academy Combat Corpsman:** Composed [1.03.Humans.ImpyriumPsion](https://docs.google.com/document/d/1yFOVpEJWxmOQY6iXmc1Nqr0Fehju0aKH8I6a6NIVKXk/edit) [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) in royal-blue and Psycholith-white peacekeeper carapace marked with medical chevrons, carrying a pressurized auto-injector trauma pack and non-lethal stun carbine.  
  * **4\. Coalition Staging-Port Sapper Sergeant:** Battle-scarred [1.03.Orll.GraOr](https://docs.google.com/document/d/1ulpXCRxDPm94URTXPjC9X2bqJKf8irLLHB4tOFAQvBM/edit) [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) in carbon-scored olive-drab flak harness over natural chitin plates, lugging shaped breaching charges, an entrenching multi-spade, and a heavy squad automatic rifle.

## ***PART III — UNIFIED NARRATIVE AND MECHANICAL ORIGIN TRAITS (ALL 14 CANONICAL OPTIONS) AND EUFT GARRISON KIT***

* **Selection and Non-Stacking Guardrail (**[1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) **Sec. IV):** Select **2 Origin Traits** at **0 CP** from the unified 14-trait catalog below (uniting 100% of all 6 modernized BASTION garrison traits from Source A and all 9 Codex Militaristic traits from Source B—with *Combat Training / Combat Trained* unified cleanly—in sequential alphabetical order (1–14) per LAW-27). Additional Origin Traits (or interchangeable Occupation Traits) may be purchased for **1 CP each** during character creation. **Background Traits never double-stack numerical bonuses to the same Skill, Saving Throw, Initiative score, or Wealth Score**—if an Operator selects overlapping Leadership traits (*Chain of Command* and *Leadership*), overlapping Fortitude traits (*Drill Conditioning* and *Tough*), or overlapping Willpower traits (*Iron Discipline* and *Tough*), each distinct secondary benefit applies in full while only the single highest Background Trait bonus applies on any shared roll.

### ***1\. CHAIN OF COMMAND (SOURCE A)***

1. **Narrative Upbringing:** Raised inside formal rank structures, briefing rooms, and combined-arms tactical doctrine from adolescence.  
2. **Canonical Mechanical Benefit:** **\+2 bonus to Leadership checks and \+2 bonus to Knowledge (Tactics) checks** *(non-stacking with Leadership on the same Leadership roll)*.

### ***2\. COMBAT TRAINING (SOURCE A AND SOURCE B CODEX: COMBAT TRAINED)***

3. **Narrative Upbringing:** Skilled in live-fire and close-quarters combat from youth, with formal instruction across hand-to-hand martial arts, service firearms, explosives, and squad weapon systems.  
4. **Canonical Mechanical Benefit:** **\+2 check bonus to one Combat Skill of choice** ([1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit)) **(or \+1 Strike bonus with one chosen weapon group).**

### ***3\. DISCIPLINED (SOURCE B CODEX HERITAGE)***

5. **Narrative Upbringing:** Highly disciplined in following lawful orders, standing watch, and adhering to strict garrison protocols, backed by a strong sense of duty and loyalty to commanding officers and fellow soldiers.  
6. **Canonical Mechanical Benefit:** **\+2 bonus to Vocation (Soldier) checks.**

### ***4\. DRILL CONDITIONING (SOURCE A)***

7. **Narrative Upbringing:** Dawn calisthenics, full-pack forced marches, and obstacle courses have forged resilient muscle and lungs.  
8. **Canonical Mechanical Benefit:** **\+1 bonus to Might (STR) Saving Throws / checks and \+1 bonus to Fortitude (STA) Saving Throws** *(non-stacking with Tough on the same Fortitude roll)*.

### ***5\. HONOR-BOUND (SOURCE B CODEX HERITAGE)***

9. **Narrative Upbringing:** Guided by a strong sense of martial honor and duty—willing to put oneself in harm's way to protect squadmates or civilians, or set aside personal desires for the greater good.  
10. **Canonical Mechanical Benefit:** **Once per day, roll any one check at Advantage, provided the action is taken directly to protect or benefit another person.**

### ***6\. IRON DISCIPLINE (SOURCE A)***

11. **Narrative Upbringing:** Nerves tempered under live-fire exercises, orbital bombardment drills, and relentless inspection to hold the line without flinching.  
12. **Canonical Mechanical Benefit:** **\+2 bonus to Willpower (WIS) Saving Throws against Fear and Intimidation** *(non-stacking with Tough on Fear/Intimidation saves)*.

### ***7\. LEADERSHIP (SOURCE B CODEX HERITAGE)***

13. **Narrative Upbringing:** Practical experience leading fireteams or cadet squads, skilled at inspiring and motivating troops to follow their lead under pressure.  
14. **Canonical Mechanical Benefit:** **\+2 bonus to Leadership checks** *(non-stacking with Chain of Command on the same Leadership roll)*.

### ***8\. LOYAL (SOURCE B CODEX HERITAGE)***

15. **Narrative Upbringing:** Fierce, unshakeable loyalty to comrades-in-arms and the assigned mission, willing to sacrifice for the unit and refusing to betray squadmates under coercion.  
16. **Canonical Mechanical Benefit:** **Roll Willpower (WIS) Saving Throws and Resistance checks against Domination and Mind-Control effects at Advantage.**

### ***9\. MILSPEC GEAR (SOURCE B CODEX HERITAGE)***

17. **Narrative Upbringing:** Authorized familiarity with garrison armory channels, military surplus registries, and service-grade hardware requisition.  
18. **Canonical Mechanical Benefit:** **\+2 bonus to Equipment / Military Requisition (Wealth or Vocation: Soldier) checks** when acquiring or signing out standard-issue military hardware ([2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)).

### ***10\. PILOT SKILLS (SOURCE B CODEX HERITAGE)***

19. **Narrative Upbringing:** Experienced at the controls of armored personnel carriers, gunships, patrol interceptors, walkers, and orbital dropships.  
20. **Canonical Mechanical Benefit:** **\+2 bonus to Piloting checks.**

### ***11\. RAPID DEPLOYMENT (SOURCE A)***

21. **Narrative Upbringing:** Drilled to go from rack sleep to full battle rattle the instant scramble klaxons sound.  
22. **Canonical Mechanical Benefit:** **\+2 bonus to Initiative checks.**

### ***12\. STRATEGIC (SOURCE B CODEX HERITAGE)***

23. **Narrative Upbringing:** Experienced in planning and executing missions, skilled at analyzing the battlefield and briefing synchronized operational decisions.  
24. **Canonical Mechanical Benefit:** **Allies following a pre-briefed operational plan led by the character share a tactical bonus pool for that operation equal to max(1, Intellect Modifier) \+ 2** *(minimum pool of 2 if Intellect is 0 or lower; participating allies expend \+1 per roll from the shared pool until depleted, per* [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) *Sec. IV.08)*.

### ***13\. TACTICAL COORDINATION (SOURCE A)***

25. **Narrative Upbringing:** Instinctive bounding-overwatch and crossfire habits that turn two fighters into an interlocking fireteam.  
26. **Canonical Mechanical Benefit:** **Grants \+1 additional bonus whenever using Aid Another to assist an ally in combat.**

### ***14\. TOUGH (SOURCE B CODEX HERITAGE — SIEGE TOUGHNESS)***

27. **Narrative Upbringing:** Physically and mentally hardened to withstand harsh conditions, siege rations, and prolonged periods of stress and danger without breaking.  
28. **Canonical Mechanical Benefit:** **\+1 bonus to Fortitude (STA) Saving Throws / checks and \+1 bonus to Willpower (WIS) Saving Throws / checks** *(distinct from the 2-CP 1.08 Tough DR 5 Non-Lethal Feature; non-stacking with Drill Conditioning or Iron Discipline on the same save)*.

### ***15\. GARRISON, ARMORY AND COMBINED-ARMS EUFT EQUIPMENT REFERENCE ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), LAW-13, LAW-18 AND LAW-35)***

* *(At **\+0 WS** Origin baseline, Militaristic Operators rely on Occupation WS, Faction WS, LAW-15 Vocation stages, **Milspec Gear** (+2 requisition), or **Benefit: Equipment** (+4 effective WS) for armory issue under* [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)*. Under **LAW-35**, TL 3 troopers suffer **0 unfamiliarity penalty** on rugged lower-TL field gear: **Clean Down-Tier (-1 TL)** drops **\-5 CR** (25% Credit (Ꞓ) value, 0 Flaw), whereas **Jury-Rigged** militia weapons drop **\-5 CR** with **Unreliable** on a Natural 2–3 on 2d10.)*

| Garrison / Military Asset | TL | Purchase CR | Exact EUFT Value | UDU / Scale and Operational Profile |
| :---- | :---- | :---- | :---- | :---- |
| **Encrypted Squad Tac-Comms and Entrenching Kit** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | CR 12 | 280 Ꞓ | 1 Socket; Base 10 (160 Ꞓ) x 1.75 (+2 CR); frequency-hopping throat comm, laser rangefinder, and folding alloy spade (+1 equipment bonus to squad Knowledge: Tactics coordination; TL 2 Clean Down-Tier field radio and spade: CR 7 / 70 Ꞓ, 0 Flaw per LAW-35). |
| **Garrison Combat Trauma and Auto-Injector Pack** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | CR 16 | 832 Ꞓ | 1 Socket; Base 15 (640 Ꞓ) x 1.30 (+1 CR); hemostatic foam, tourniquets, and analgesic auto-injectors granting \+2 tool bonus to Medicine (LAW-21) CR 15 battlefield Mortality stabilization. |
| **Tactical Smart-Link Targeting Implant** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | TL 3 | CR 19 | 1,920 Ꞓ | Base 20 (2,560 Ꞓ) x 0.75 (-1 CR); hardwired neural ballistic reticle and ammo-counter (2 CP invasive, 1 Head Node) carrying mandatory EUFT Ꞓ/WS hardware cost per LAW-13 (+1 equipment bonus to ranged Strike rolls with smart-linked arms). |
| **Standard-Issue Service Pulse Rifle** ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit)) | TL 3 | CR 20 | 2,560 Ꞓ | 2 Sockets; Base 20 (2,560 Ꞓ); rugged infantry carbine/rifle dealing 2d10 Direct Health damage (Penetration 3 per LAW-02 and LAW-10; Jury-Rigged LAW-35 frontier militia carbine: CR 15 / 640 Ꞓ, Unreliable on Natural 2–3). |
| **Legionnaire Assault Battle-Plate** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | TL 3 | CR 22 | 4,480 Ꞓ | Wearable Domain (DR 14 \+ 20 MP Matrix Point tactical deflector screen recharging 5 MP/round per LAW-02; stacks \+1 DR per 5-point secondary domain layer per LAW-03); Base 20 (2,560 Ꞓ) x 1.75 (+2 CR); sealed NBC helmet and IFF transponder. |
| **Armored Squad Personnel Carrier (APC)** ([2.00.Mecha.NauticalAndWalkers](https://docs.google.com/document/d/1kz9VmwOS-vnAjwM7Ah4Lj4D50BWpVz4Ypwa39S-v2Gc/edit)) | TL 3 | CR 34 | 122,880 Ꞓ | Huge Wheeled/Tracked Carrier (8 Mounts, 360 SP, DR 15); Base 35 (163,840 Ꞓ) x 0.75 (-1 CR); 10-troop blast-hulled garrison transport with pintle heavy repeater and sloped hull shielding crew against 50/50 Concussive artillery shockwaves (LAW-18). |

## ***PART IV — ORIGIN SCENERY: LAYER-2 TRI-MODAL HI-FI ENVIRONMENTAL GUIDANCE MATRIX (08. MILITARISTIC / MILITANT — 11 POLITIES)***

Per **LAW-42 (RIP-079)**, all static rendering engine tokens, camera/framing templates (FORM 1 through 6), and NEGATIVE PROMPT guardrails reside **exclusively** in [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). Combine **(Layer 1\)** (CONTENT PROMPT) (e.g., an Operator Persona Seed from Part II.4 or garrison/staging scene) \+ **(Layer 2\)** (GUIDANCE PROMPT) (the matching Polity x Militaristic habitat block below, synchronized 100% with [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) Sec. VI.8 under LAW-02, LAW-36, LAW-37, LAW-39, and LAW-40) \+ **(Layer 3\)** (RENDERING PROMPT) from [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit):

* **Origin Scenery Core Essence:** *Fortified border bastions, defense keeps, fleet academies, armored staging grounds, and martial readiness.*

### ***1\. IMPYRIUM DOMINION ([1.04.IMPYRIUM.DOMINION](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit))***

* **CONTEXT:** Crenelated ramparts of monolithic stone and plasteel overlooking mile-wide parade grounds where armored tank columns and identically plated Solar Legion cohorts march in lockstep beneath towering crimson state banners.  
* **SETTING STYLE:** Imperial Legion Bastion, Authoritarian Monolithic Citadel.  
* **PALETTE:** Bastion Stone Grey, Imperial Crimson, Brushed Armor Steel, Searchlight White.  
* **ATMOSPHERE / TOKENS:** Crenelated plasteel ramparts, massed armor columns, synchronized legionnaires, towering banners, absolute regimentation.

### ***2\. INCORPORATED PLANETARY SYNDICATION ([1.04.SYNDICATE](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit))***

* **CONTEXT:** Subterranean corporate Asset-Protection command centers lit by tactical holo-globes beside spotless orbital drop-pod bays where void-black Drop-Marines and autonomous combat drones prep smart-linked ordnance.  
* **SETTING STYLE:** Corporate Spec-Ops Command Hub, High-Tech Drop-Marine Staging Bay.  
* **PALETTE:** Tactical void black, Telemetry Screen Cyan, Matte Gunmetal, Clean-Bay White.  
* **ATMOSPHERE / TOKENS:** Orbital holo-globes, drone racks, smart-linked rifles, drop-pod tubes, cold lethal precision.

### ***3\. THE DRACON DYNASTY ([1.04.DRACONDYNASTY](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit))***

* **CONTEXT:** A mountain-crest star-citadel engineered for orbital and aerial defense, bristling with heavy flak-plasma batteries atop stone-and-alloy bastions while Dragoon knights spar with crackling energy lances in the courtyard below.  
* **SETTING STYLE:** Draconic Star-Citadel, Chivalric Anti-Orbital Keep.  
* **PALETTE:** Quarried Granite Grey, Forged Iron, House Heraldry Crimson and Gold, High-Altitude Azure.  
* **ATMOSPHERE / TOKENS:** Turreted flak-bastions, heavy anti-orbital cannons, sparring Dragoon lancers, heraldic shields.

### ***4\. OUTWORLD ALLIANCES ([1.04.OUTWORLDS](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit))***

* **CONTEXT:** Camouflaged canyon redoubts reinforced with blast-gabions and scrap plating where pintle-mounted gun-rovers refuel and scarred frontier irregulars field-strip kinetic rifles beneath camo-netting.  
* **SETTING STYLE:** Canyon Irregular Redoubt, Camouflaged Frontier Militia Base.  
* **PALETTE:** Desert Camo Olive and Tan, Blast-Gabion Khaki, Oxidized Rust, Canyon Dust.  
* **ATMOSPHERE / TOKENS:** Gun-mounted rovers, blast-gabion walls, camo-netting overhangs, rock-cut ammo bunkers, rugged defiance.

### ***5\. COALITION OF INDEPENDENT WORLDS ([1.04.COALITION](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit))***

* **CONTEXT:** A bustling contract-company staging port lined with open ordnance bazaars, scarred mercenary canteens, and floodlit tarmac pads where heavy dropships load ammunition pallets for outer-sector brush wars.  
* **SETTING STYLE:** Chartered Mercenary Staging Port, Contract-Force Dropship Field.  
* **PALETTE:** Stenciled Container Olive and Drab, Carbon-Scored Gunmetal, Hangar Haze Grey, Warning Amber.  
* **ATMOSPHERE / TOKENS:** Loading dropships, stenciled ordnance crates, scarred veterans, weapons racks, hazard floodlights.

### ***6\. THE AULURAN CLANS ([1.04.AULURANCLANS](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit))***

* **CONTEXT:** Living perimeter ramparts of iron-hardened razor-thorn vines crowned with bio-acid spore pods where Koda and Graa warriors in mottled chitin-bark plate blend seamlessly into the defensive canopy.  
* **SETTING STYLE:** Living Razor-Thorn Rampart, Biomorphic Jungle Stronghold.  
* **PALETTE:** Ironwood Thorn Brown, Bio-Acid Chartreuse, Mottled Chitin void black, Canopy Green.  
* **ATMOSPHERE / TOKENS:** Interlocking thorn-walls, bio-acid turret pods, adaptive forest camouflage, canopy ambush perches.

### ***7\. ALTERIAN ENCLAVE ([1.04.AELDPROVIDENCE.ALTERIANENCLAVE](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit))***

* **CONTEXT:** Slender white-stone sentinel spires standing silent watch along frontier mountain passes, ringed by glowing geometric Aether-wards where silver-armored wardens draw harmonic energy-bows across the clouds.  
* **SETTING STYLE:** Celestine Border Sentinel Spire, Harmonic Ward-Watchtower.  
* **PALETTE:** Carved White Stone, Ward-Lattice Azure, High Sky Blue, Burnished Silver.  
* **ATMOSPHERE / TOKENS:** Lonely watch-spires, harmonic energy-bows, geometric ward-fields, unblinking border vigilance.

### ***8\. IMPYRIUM ASCENDANCY ([1.04.IMPYRIUM.ASCENDANCY](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit))***

* **CONTEXT:** Sunlit *Silver Fleet* defense academies featuring reconfigurable holo-tactical obstacle arenas, non-lethal stun-lance drill courts, and crisp white-and-blue cadet formations training for sector peacekeeping.  
* **SETTING STYLE:** Silver-Fleet Peacekeeper Academy, High-Tech Tactical Training Campus.  
* **PALETTE:** Cadet Royal Blue, Psycholith White, Turf Emerald, Training-Marker Orange.  
* **ATMOSPHERE / TOKENS:** Holo-tactical arenas, zero-G combat simulators, crisp dress uniforms, disciplined peacekeeping ethos.

### ***9\. ENTARI COMBINE ([1.04.ENTARICOMBINE](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit))***

* **CONTEXT:** Immaculate Solar-Guard treaty checkpoints and customs bastions equipped with non-invasive molecular weapon scanners, translucent peace-barriers, and impeccably uniformed peacekeepers enforcing sanctuary law (LAW-39).  
* **SETTING STYLE:** Sanctuary Treaty Checkpoint, High-Security Customs Bastion.  
* **PALETTE:** Peacekeeper Navy-Teal, Ceramic White, Scanner-Grid Amber-Red, Brushed Silver.  
* **ATMOSPHERE / TOKENS:** Molecular scan arches, translucent MP peace-barriers, crisp Solar-Guard uniforms, calm lawful order.

### ***10\. MEKAN COLLECTIVE ([1.04.MEKANCOLLECTIVE](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit))***

* **CONTEXT:** Geometrically cleared perimeter kill-grids devoid of cover, interlocking automated particle-turret pylons, overlapping red targeting-laser lattices, and Protocol war-constructs marching endless mathematical patrol loops (LAW-39).  
* **SETTING STYLE:** Algorithmic Perimeter Kill-Grid, Autonomous Turret Redoubt.  
* **PALETTE:** Targeting-Laser Crimson, Ferro-Alloy Grey, Matte Gunmetal, void black.  
* **ATMOSPHERE / TOKENS:** Interlocking turret pylons, overlapping sensor cones, laser rangefinder grids, zero-cover geometry, autonomous patrols.

### ***11\. KITIN COLLECTIVE — THE STAR HIVE ([1.04.KITINCOLLECTIVE](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit))***

* **CONTEXT:** A fortified staging bastion ringed by Spire-Sentry bio-plasma batteries and Vibration Anchors. Thousands of Murex infantry and Apex-Cutter walkers stand in absolute, silent telepathic lockstep beneath orbital Void-Terror dreadnoughts.  
* **SETTING STYLE:** Swarm Staging Citadel, Total Psionic Lockstep Bastion.  
* **PALETTE:** Carapace Obsidian, Bio-Plasma Crimson and Cyan, Vein Emerald, Warning Amber.  
* **ATMOSPHERE / TOKENS:** Spire-Sentry batteries, synchronized phalanxes, bio-lances, orbital hive-ships, zero individuality.  
* **BASTION SOCRATIC CO-DESIGN PROMPT:**  
  * **1\.** Did your Militaristic Operator earn their spurs at an *Aurelia* Legion bastion, a *Draconis* anti-orbital keep, a *Silver Fleet* peacekeeper academy, or a *Coalition* contract-force staging port—and did they specialize in frontline **Combat**, **Tactics**, or **Vocation (Soldier / Engineer)**?  
  * **2\.** *What honorable discharge, shattered siege, unlawful order, or detached special-assignment billet sent them from regular garrison service into an independent Operator team?*
