---
id: origin-hostile
v6_id: origin_hostile
queue_id: Q-165
name: Hostile
category: origins
habitat: Death World & Extreme
ws_modifier: 0
wealth_modifier: +0 WS
economic_context: >-
  Survival-first subsistence baseline under 1.01.StartingWealthAndMeta and
  2.00.WealthAndLiquidity: minimal disposable currency, where intact pressure
  seals, clean air scrubbers, antivenom, rations, and ammunition constitute true
  wealth, stacking with +1 WS per 5-Rank Vocation stage per LAW-15
overview: >-
  It is uncommon to find permanent civilization on a dangerous, poisonous,
  irradiated, or apex-predator world whose very biosphere actively tries to kill
  inhabitants daily—yet resilient populations choose or are forced to live in
  such environments for compelling reasons: penal exile, priceless volatile
  crystal veins, outlaw refuge beyond patrol lanes, fortified wyrm-hunting
  lodges, or fierce ancestral pride. Survivors raised on Hostile worlds treat
  situational vigilance, respirator maintenance, field triage, and lethal
  self-defense as childhood fundamentals.
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
society_skills: &ref_0
  - Athletics
  - Alertness
  - Stealth
  - Medicine
  - Knowledge (Nature)
  - Knowledge (Survival)
  - Combat (Any)
recommended_skills: *ref_0
archetypes:
  - The Pathfinder
  - The Veteran
  - The Salvage-specialist
  - The Spirit-walker
  - The Vagabond
traits:
  - Apex Vigilance
  - Combat Skills
  - Environmental Resistance
  - Hardened Survivor
  - Intuition
  - Mental Toughness
  - Physical Endurance
  - Pilot Skills
  - Predator's Instinct
  - Resourcefulness
  - Scavenger's Eye
  - Stalker
  - Survival Skills
  - Technical Skills
traits_detail:
  - id: trait-apex-vigilance
    name: Apex Vigilance
    tier: Basic
    classification: Origin Trait
    description: >-
      Raised where a single second of distraction means becoming prey, honing a
      hair-trigger situational alertness that never dulls under fire.
    desc: >-
      Raised where a single second of distraction means becoming prey, honing a
      hair-trigger situational alertness that never dulls under fire.
    mechanic: >-
      May Take 10 on Alertness (INT + WIS per LAW-17) checks even while under
      active stress, combat, or environmental danger.
    mechanics: >-
      May Take 10 on Alertness (INT + WIS per LAW-17) checks even while under
      active stress, combat, or environmental danger.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-combat-skills
    name: Combat Skills
    tier: Basic
    classification: Origin Trait
    description: >-
      Drilled relentlessly from youth in defending oneself and the shelter
      perimeter against hostile megafauna, feral packs, and wasteland raiders.
    desc: >-
      Drilled relentlessly from youth in defending oneself and the shelter
      perimeter against hostile megafauna, feral packs, and wasteland raiders.
    mechanic: +2 check bonus to one Combat Skill of choice (1.07.Combat).
    mechanics: +2 check bonus to one Combat Skill of choice (1.07.Combat).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-environmental-resistance
    name: Environmental Resistance
    tier: Basic
    classification: Origin Trait
    description: >-
      Generational conditioning and childhood exposure to harsh atmospheres,
      microbes, and extremes have hardened the character's immune and metabolic
      resilience.
    desc: >-
      Generational conditioning and childhood exposure to harsh atmospheres,
      microbes, and extremes have hardened the character's immune and metabolic
      resilience.
    mechanic: >-
      +2 bonus to Fortitude (STA) Saving Throws against poison, disease,
      radiation, and extreme weather (non-stacking with other Background Trait
      Fortitude bonuses on the same save).
    mechanics: >-
      +2 bonus to Fortitude (STA) Saving Throws against poison, disease,
      radiation, and extreme weather (non-stacking with other Background Trait
      Fortitude bonuses on the same save).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-hardened-survivor
    name: Hardened Survivor
    tier: Basic
    classification: Origin Trait
    description: >-
      Sinew and bone tempered by hauling survival gear across punishing gravity,
      jagged rock, and lean rations.
    desc: >-
      Sinew and bone tempered by hauling survival gear across punishing gravity,
      jagged rock, and lean rations.
    mechanic: >-
      +1 bonus to Might (STR) Saving Throws / checks and +1 bonus to Fortitude
      (STA) Saving Throws (non-stacking with higher +2 Background Trait
      Fortitude bonuses on the same save).
    mechanics: >-
      +1 bonus to Might (STR) Saving Throws / checks and +1 bonus to Fortitude
      (STA) Saving Throws (non-stacking with higher +2 Background Trait
      Fortitude bonuses on the same save).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-intuition
    name: Intuition
    tier: Basic
    classification: Origin Trait
    description: >-
      Possesses a heightened survival sixth sense that prickles seconds before
      rockslides, ambushes, or toxic vents erupt, allowing the character to
      anticipate sudden danger.
    desc: >-
      Possesses a heightened survival sixth sense that prickles seconds before
      rockslides, ambushes, or toxic vents erupt, allowing the character to
      anticipate sudden danger.
    mechanic: >-
      Once per day, reroll any one failed Alertness (INT + WIS per LAW-17)
      check.
    mechanics: >-
      Once per day, reroll any one failed Alertness (INT + WIS per LAW-17)
      check.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-mental-toughness
    name: Mental Toughness
    tier: Basic
    classification: Origin Trait
    description: >-
      Psychological iron forged by withstanding relentless environmental stress,
      fear, isolation, darkness, and psychological challenges in a hostile
      environment without cracking.
    desc: >-
      Psychological iron forged by withstanding relentless environmental stress,
      fear, isolation, darkness, and psychological challenges in a hostile
      environment without cracking.
    mechanic: +2 bonus to Willpower (WIS) Saving Throws.
    mechanics: +2 bonus to Willpower (WIS) Saving Throws.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-physical-endurance
    name: Physical Endurance
    tier: Basic
    classification: Origin Trait
    description: >-
      Conditioned cardiovascular and muscular stamina built to withstand harsh
      conditions and resist marching or labor fatigue.
    desc: >-
      Conditioned cardiovascular and muscular stamina built to withstand harsh
      conditions and resist marching or labor fatigue.
    mechanic: >-
      +2 bonus to Fortitude (STA) Saving Throws and checks against harsh
      conditions and fatigue (non-stacking with other Background Trait Fortitude
      bonuses on the same save).
    mechanics: >-
      +2 bonus to Fortitude (STA) Saving Throws and checks against harsh
      conditions and fatigue (non-stacking with other Background Trait Fortitude
      bonuses on the same save).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-pilot-skills
    name: Pilot Skills
    tier: Basic
    classification: Origin Trait
    description: >-
      Experienced at muscling skiffs, crawlers, walkers, and dropships through
      violent crosswinds, pyroclastic ash clouds, and corrosive squalls in
      hostile environments.
    desc: >-
      Experienced at muscling skiffs, crawlers, walkers, and dropships through
      violent crosswinds, pyroclastic ash clouds, and corrosive squalls in
      hostile environments.
    mechanic: +2 bonus to Piloting checks.
    mechanics: +2 bonus to Piloting checks.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-predator-s-instinct
    name: Predator's Instinct
    tier: Basic
    classification: Origin Trait
    description: >-
      Explosive survival reflexes conditioned to strike or dive for cover the
      instant brush rustles or bulkheads groan.
    desc: >-
      Explosive survival reflexes conditioned to strike or dive for cover the
      instant brush rustles or bulkheads groan.
    mechanic: +2 bonus to Initiative checks.
    mechanics: +2 bonus to Initiative checks.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-resourcefulness
    name: Resourcefulness
    tier: Basic
    classification: Origin Trait
    description: >-
      Adapting instantaneously to changing circumstances and making the most of
      limited filter cartridges, rope, and power cells.
    desc: >-
      Adapting instantaneously to changing circumstances and making the most of
      limited filter cartridges, rope, and power cells.
    mechanic: 'Once per day, roll any one Skill Check of choice at Advantage.'
    mechanics: 'Once per day, roll any one Skill Check of choice at Advantage.'
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-scavenger-s-eye
    name: Scavenger's Eye
    tier: Basic
    classification: Origin Trait
    description: >-
      Unerring knack for spotting sealed ration tins, condensation trickles,
      intact bunker hatches, and workable spare parts amid desolate ruins.
    desc: >-
      Unerring knack for spotting sealed ration tins, condensation trickles,
      intact bunker hatches, and workable spare parts amid desolate ruins.
    mechanic: >-
      +2 bonus to Vocation (Salvager) (1.07.Mental.Vocation) and +2 bonus to
      Knowledge (Survival) checks made to locate potable water, shelter, or
      usable parts (non-stacking with Survival Skills on the same Knowledge:
      Survival roll).
    mechanics: >-
      +2 bonus to Vocation (Salvager) (1.07.Mental.Vocation) and +2 bonus to
      Knowledge (Survival) checks made to locate potable water, shelter, or
      usable parts (non-stacking with Survival Skills on the same Knowledge:
      Survival roll).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-stalker
    name: Stalker
    tier: Basic
    classification: Origin Trait
    description: >-
      Practiced from youth at moving like a shadow across ash dunes, carnivorous
      undergrowth, and collapsed industrial ruins without disturbing a pebble.
    desc: >-
      Practiced from youth at moving like a shadow across ash dunes, carnivorous
      undergrowth, and collapsed industrial ruins without disturbing a pebble.
    mechanic: >-
      May Take 10 on Stealth checks while in natural wilderness or ruined
      terrain.
    mechanics: >-
      May Take 10 on Stealth checks while in natural wilderness or ruined
      terrain.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-survival-skills
    name: Survival Skills
    tier: Basic
    classification: Origin Trait
    description: >-
      Mastered the unforgiving fundamentals of finding uncontaminated food,
      potable water, and defensible shelter across hostile environments.
    desc: >-
      Mastered the unforgiving fundamentals of finding uncontaminated food,
      potable water, and defensible shelter across hostile environments.
    mechanic: +2 bonus to Knowledge (Survival) checks.
    mechanics: +2 bonus to Knowledge (Survival) checks.
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
  - id: trait-technical-skills
    name: Technical Skills
    tier: Basic
    classification: Origin Trait
    description: >-
      Practiced at field-stripping, repairing, corrosion-proofing, and modifying
      respirators, hazard suits, and generators to suit the needs of a hostile
      environment (LAW-35).
    desc: >-
      Practiced at field-stripping, repairing, corrosion-proofing, and modifying
      respirators, hazard suits, and generators to suit the needs of a hostile
      environment (LAW-35).
    mechanic: >-
      +1 bonus to Vocation (Mechanic), Vocation (Electrician), and Vocation
      (Engineer) (1.07.Mental.Vocation) skill checks (synergizing with Vocation
      (Engineer) Rank 6+ Structure repair under LAW-12).
    mechanics: >-
      +1 bonus to Vocation (Mechanic), Vocation (Electrician), and Vocation
      (Engineer) (1.07.Mental.Vocation) skill checks (synergizing with Vocation
      (Engineer) Rank 6+ Structure repair under LAW-12).
    cpCost: 1
    rules: Origin Trait (2 Free at 0 CP; +1 CP extra).
recommended_features:
  - Blind-Fight
  - Danger Sense
  - Diehard
  - Endurance
  - Great Fortitude
  - Pain Tolerance
  - 'Resistance (Poison, Disease, or Radiation)'
  - Skill Focus
  - Tough
  - Tracker
recommended_species:
  - Rautha Human
  - B’Dren Human
  - Vajar (Wilder)
  - Kovian
  - Graa (Auluran Heavy)
  - Gra'or
  - Vassoth
  - Rakne (Infiltration Expression)
  - Eakren (Corrupted Aberration)
  - Risakin (Giant Folk)
  - Scrap (Junkframe Synthetic)
  - Draconian (Scaled Aeld)
  - Ferren
  - Fey (Base)
  - Koban
  - Wildling
  - Dar (Auluran Hunter)
  - Koda (Auluran Worker)
  - Prokos (Auluran Biform)
  - Awakened Animal
  - Caprian
  - Chimera (Gen-E)
  - Digon (Gen-E)
  - Argynt Human
  - Dwerg Human
  - Lin Human
  - Nian Human
  - Jorni
  - Kannid
  - Maantene (Recon Expression)
  - Murex (Foundation Expression)
  - Riezen (Divergent Swarm)
  - Syndess (Pilot Expression)
  - Kongi
  - Mobula
  - Orll
  - Plasm
  - Sha'nor
  - Thorn
  - Truldan
recommended_factions:
  - The Outworlds
  - Post-apocalyptic Faction Template
  - Mutant Faction Template
  - Vajar Tribes
  - Kovian Tribunal
  - Mercenary Faction Template
  - Alien Faction Template
  - Auluran Clans
  - Coalition of Independent Worlds
  - Draconian Order
  - Kitin Collective (The Star Hive)
  - The Silvermoon Vanguard
  - Cosmic Horror Faction Template
  - Environmental Faction Template
  - Hive Mind Faction Template
  - Rebel Faction Template
  - Religious Cult Faction Template
  - Space Pirate Faction Template
  - Supernatural Faction Template
recommended_occupations:
  - Soldier
  - Scout
  - Specialist
  - Drifter
  - Criminal
  - Builder
keywords: >-
  death-world, toxic-atmosphere, corrosive-rain, ash-wastes, volcanic-ridge,
  apex-predators, radiation-hazard, hardened-bunkers, respirator-gear,
  survivalist, harsh-biome, chem-scrubber, armored-carapace, extreme-elements,
  scavenged-scrap, danger-zone
negative_keywords: >-
  pristine-luxury-resort, polished-marble-ballroom, carefree-tourism,
  fragile-glass-spire, gentle-pastoral-meadow, silk-velvet-lounge,
  serene-academic-cloister, high-society-banquet, unshielded-civilian-park
description: >-
  It is uncommon to find permanent civilization on a dangerous, poisonous,
  irradiated, or apex-predator world whose very biosphere actively tries to kill
  inhabitants daily—yet resilient populations choose or are forced to live in
  such environments for compelling reasons: penal exile, priceless volatile
  crystal veins, outlaw refuge beyond patrol lanes, fortified wyrm-hunting
  lodges, or fierce ancestral pride. Survivors raised on Hostile worlds treat
  situational vigilance, respirator maintenance, field triage, and lethal
  self-defense as childhood fundamentals.
costs:
  cp: 0
  bp: 0
modifiers: []
---

# ***1.05.05. ORIGIN***

## ***HOSTILE (+0 WS)***

* **Queue ID and Roster Classification:** Q-165 — BACKGROUND MODULE — CLEAN EDITION (Playable Planetary and Habitat Upbringing 05 of 11 in [operator/origins/](https://drive.google.com/drive/folders/1pdE0APVXM7OjVbBaekKhVGXtBm3GVWH1) within [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** Tangent SFRP v1.0/operator/origins/1.05.Hostile  
* **Breadcrumb and Symmetrical Background Authority (LAW-01 through LAW-42):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit), standalone visual authority [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit), creation pipeline [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit), and parent chapter hub [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (Q-160). Under **LAW-04 and RIP-005**, **Origin** forms one-third of the symmetrical **0-CP 3-Pillar Sociological Background** alongside [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit): granting **20 Society Skill Ranks (20 SR at 0 CP)** toward the **60-SR** background total (stacking across creation pillars up to the **Base Skill Rank 11 Cap**, with 1-SR Specializations unlocking at **Base Skill Rank 6+** per LAW-05), **2 Free Origin Traits (0 CP)** toward the **6 Free Background Traits** total (+1 CP per extra trait, subject to the Non-Stacking Same-Bonus and Max \+1 WS Guardrail), **Curated Recommended Features** (-1 CP discount: **2 CP instead of 3 CP**, minimum **1 CP** floor), and **\+0 WS** EUFT Origin Wealth Score modifier (+1 WS per 5-Rank Vocation stage per LAW-15; personal **TL 3 / ML 3** Operator default at 0 CP per LAW-32).  
* **Archive Provenance:** Synthesized 100% unabridged from Source A ([1.05.Hostile.md](https://drive.google.com/file/d/1R2kRZSmAwdyefFceDrdPIyHq9ePNFdlN/view)) and Source B ([1.05 ORIGIN \- HOSTILE](https://docs.google.com/document/d/1XlrKQcQ2twOrZqmRYFC2U2Gtnz450lc7KsX8wf9T0Ls/edit) and [1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit)), synchronized with [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit).  
* **Focus Statement:** The complete deathworld and extreme-hazard planetary upbringing, Society Skill (20 SR at 0 CP, uniting curated deathworld skills with open Codex *ANY* survival adaptation), Curated Recommended Feature (-1 CP discount), Unified 14-Option Origin Trait (2 Free at 0 CP), Deathworld Gazetteer (*Omin II*, *Tavros*, *Vulcanis*, and Irradiated Badlands), EUFT Deathworld Hazard and Survival Kit (+0 WS baseline), and 11-Polity Layer-2 Tri-Modal HI-FI Environmental Scenery module for **Hostile** worlds in **Tangent SF RP**.

# ***PART I — ALIGNMENT AND SUMMARY MATRIX***

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Deathworld Profile, Gazetteer, Society Skills and Recommended Features** | Source A (Sec. I) \+ Source B ([1.05 ORIGIN \- HOSTILE](https://docs.google.com/document/d/1XlrKQcQ2twOrZqmRYFC2U2Gtnz450lc7KsX8wf9T0Ls/edit)) \+ [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **\+0 WS**; 20 SR Society Skills (Rank 11 Cap; LAW-44; Medicine per LAW-21; open *ANY* Codex scope); 10 Curated 1.08 Rec Features (-1 CP to 2 CP, min 1 CP); 10 Mapped [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) | Establishes deathworld survival upbringing, Deathworld Gazetteer (*Omin II*, *Tavros*, *Vulcanis*), LAW-15 Vocation/Focus caps, Recommended Features (RIP-005), all 10 deathworld concepts, and 4 Persona Seeds. |
| **Part III — Unified 14-Trait Catalog and EUFT Deathworld Hazard Kit** | Source A (6 Modernized Traits) \+ Source B (8 Codex Narrative Traits) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (LAW-02, LAW-03, LAW-21, LAW-35) | Select **2 Free Origin Traits (0 CP)** from **14** Unified Options; \+1 CP per Extra Trait; Non-Stacking *Fortitude* and *Survival* Guardrails; 6-Row CR 10–29 Deathworld Gear Table | Preserves 100% of all 14 Source A and Source B Hostile traits sequentially (1–14) alongside deterministic EUFT respirator, dosimeter, antivenom, hazard carapace, bore-rifle, and ash-crawler benchmarks. |
| **Part IV — Layer-2 Tri-Modal HI-FI Environmental Scenery Matrix (11 Polities)** | Source B ([1.05 ORIGIN GUIDELINES](https://docs.google.com/document/d/1-aZpG0g9b0RuFfBbQiE8hz27YgiRmbGBMh54zZlhIZ4/edit)) \+ Source A (Kitin Radiation-Hardened Hive) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (LAW-36–LAW-42) | 11 Major Polities (10 Core Factions \+ Kitin Collective) Modular Layer-2 (GUIDANCE PROMPT) Blocks | Pure Tangent CONTEXT, SETTING STYLE, PALETTE, and ATMOSPHERE / TOKENS across all 11 polities (penal-mining bastions, MP acid-shield rigs, leviathan-rib holdfasts, zero-organic Mekan core-stripping), linked to [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). |

# ***PART II — PLANETARY PROFILE, SOCIETY SKILLS, RECOMMENDED FEATURES AND PLAYABLE ARCHETYPES***

## ***1\. EXECUTIVE SUMMARY, SOCIOLOGICAL PROFILE AND DEATHWORLD GAZETTEER***

* **Origin Classification:** 05\. Hostile (Deathworlds, Bio-Quarantine Zones, High-Gravity Worlds and Corrosive Hellscapes)  
* **EUFT Starting Wealth Score Modifier: \+0 WS** (Survival-first subsistence baseline under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit): minimal disposable currency, where intact pressure seals, clean air scrubbers, antivenom, rations, and ammunition constitute true wealth, stacking with \+1 WS per 5-Rank Vocation stage per LAW-15)  
* **Planetary Upbringing Overview:** It is uncommon to find permanent civilization on a dangerous, poisonous, irradiated, or apex-predator world whose very biosphere actively tries to kill inhabitants daily—yet resilient populations choose or are forced to live in such environments for compelling reasons: penal exile, priceless volatile crystal veins, outlaw refuge beyond patrol lanes, fortified wyrm-hunting lodges, or fierce ancestral pride. Survivors raised on Hostile worlds treat situational vigilance, respirator maintenance, field triage, and lethal self-defense as childhood fundamentals.  
* **Canonical Exemplar Deathworlds and Hazard Enclaves (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)):  
  * **Omin II** ([1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) and [1.04.Environmental](https://docs.google.com/document/d/1yPrA9HWvkEg3RX8-P8ZCvFRuEKDZQiLgIpm4XS3kYIs/edit)): A steaming bio-quarantine mega-jungle choked with neurotoxic spore-fogs, acidic bog-vents, and snap-jawed predatory flora, ringed by quarantine ranger cordons and fortified iron-and-stone wyrm-hunting redoubts.  
  * **Tavros** ([1.03.Humans.Nian](https://docs.google.com/document/d/1XB35DAZ5QAROEkI3S8N67vT2EfzbYaXti1d2Gi8Hm_E/edit), [1.03.Humans.Digon](https://docs.google.com/document/d/1Kt3kKU6hvHaj0GoOaYJxijn0e9_KWwJmKcuZeFTjYPM/edit), and [1.03.Humans.Rautha](https://docs.google.com/document/d/19tE2SGoBWok6dyxzeA1RUZ8oCcyNcaj7E-9O2TdWFfM/edit)): A punishing high-gravity canyon and savanna deathworld stalked by armored megafauna, renowned for forging calcified, high-stamina, and hyper-reflexive warrior and hunter clades.  
  * **Vulcanis** ([1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) and [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit)): A tectonically violent pyroclastic world of falling cinder-snow and sulfuric acid squalls, worked by black-basalt penal-mining bastions and deflector-shielded corporate geothermal rigs.  
  * **Irradiated Leviathan-Rib Wastes and Radiation-Hardened Hive Zones** ([1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit), [1.04.Mutant](https://docs.google.com/document/d/1NhvgYJRm3SeLzSBOUnAI9jcHLzdTXYEEInDiBh-kuK8/edit), and [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)): Ionized ship-graveyard badlands and fallout basins where scavenger holdfasts shelter inside fossilized megafauna ribs alongside mutated survivor clans and heavy-carapace Murex/Maantene Star-Hive bastions.

## ***2\. CANONICAL SOCIETY SKILLS (20 SR ALLOCATION AT 0 CP — RANK 11 CREATION CAP)***

Characters raised in a **Hostile** environment receive **20 Skill Ranks (SR)** at **0 CP** to distribute across the curated primary deathworld skill pool below—or, with Architect approval per the open Codex deathworld adaptation rule, across **any skills** directly justified by their specific survival enclave ([1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)). While players commonly spread 1 to 5 SR per skill within this step for survival breadth, ranks from Origin, Faction, Occupation, Species, Archetype, and 70-CP Customization stack freely up to the **Base Skill Rank 11 Character Creation Cap** ([1.01.PipelineCapabilities](https://docs.google.com/document/d/1MJgNuVrcFnze0aIZ-VHl2H7yMuZZ4XJm5tEVdbzUuIw/edit), LAW-05). Purchasing any 1-SR **Skill Specialization** (Ranks 1–10) requires **Base Skill Rank 6+ (Trained)** in the parent skill (LAW-05), practiced **Vocations** grant **\+1 WS per 5-Rank Stage** (LAW-15), and any Awakened **Metafocus Discipline Focus Ranks** remain capped at **2 x Personal ML** (LAW-15):

| Eligible Society Skill | Governing Attribute / Base | Hostile Upbringing Application |
| :---- | :---- | :---- |
| **Athletics** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) | Strength (STR) or Agility (AGI) | Sprinting ahead of pyroclastic ash-storms, scaling basalt fissures, hauling heavy hazard gear, and fighting in crushing gravity. |
| **Alertness** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit)) | **LAW-44 WIS Perception Track (WIS \+ Skill Rank \+ INT bonus/penalty)** | Detecting drifting spore clouds, pressure-seal hisses, dosimeter clicks, seismic tremors, and camouflaged apex predators. |
| **Stealth** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) | Agility (AGI) | Moving silently beneath megafauna sightlines, masking thermal signatures in ash wastes, and slipping through ruined badlands. |
| **Medicine** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit)) *(LAW-21)* | Intellect (INT) | Treating neurotoxins, acid burns, radiation sickness, spore infections, and CR 15 Mortality stabilization or 2x Long-Term Care when med-bays are unreachable. |
| **Knowledge (Nature)** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | Intellect (INT) | Identifying lethal flora, apex predator hunting cycles, volcanic gas vents, and safe seasonal migration corridors. |
| **Knowledge (Survival)** ([1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | Wisdom (WIS) | Condensing uncontaminated water, navigating razor jungles and fallout dunes, building sealed shelters, and rationing oxygen. |
| **Any 1 Combat Skill — or Open ANY Deathworld Adaptation** ([1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit) and [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit)) | STR or AGI for Combat *(LAW-15 caps apply to Vocation / Discipline choices)* | Live-fire or close-quarters defense learned from youth to repel megafauna and wasteland raiders, with full Codex open *ANY* 20-SR eligibility for enclave-justified skills (such as *Piloting* or *Vocation: Salvager / Mechanic*). |

## ***3\. CURATED ORIGIN RECOMMENDED FEATURES (-1 CP DISCOUNT: 2 CP INSTEAD OF 3 CP, MIN 1 CP FLOOR)***

Per **LAW-04** and **RIP-005**, selecting **Hostile** (as Primary or Secondary Origin) grants **\-1 CP Recommended Feature discount eligibility** across the curated [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) roster below—reducing standard 3-CP Features to **2 CP** and stacking with overlapping Species, Faction, or Occupation discounts down to a hard **1 CP minimum floor** (all standard 1.08 prerequisites apply):

1. 

| Recommended Feature | Source Module | Discounted Cost | Deathworld Hazard and Apex-Survival Synergy |
| :---- | :---- | :---- | :---- |
| **Blind-Fight** | [1.08.CombatFeatures](https://docs.google.com/document/d/1EVVITcnpyDTn-zFQ3ZSxIRLyBvWfu7vHrIxf6dMtrMw/edit) | **2 CP** *(min 1 CP)* | Mitigates concealment and visibility penalties in choking ash-storms, spore fogs, and pitch-black cavern lairs. |
| **Danger Sense** | [1.08.SpecialFeatures](https://docs.google.com/document/d/1pLY8QKc1mc3TaLAEi2Ox_6UfppOd6OfzgzkMrBKrK7c/edit) | **2 CP** *(min 1 CP)* | Uncanny sixth sense resisting surprise ambushes from burrowing predators, deadfalls, and sudden fissure eruptions. |
| **Diehard** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | **2 CP** *(min 1 CP)* | Keeps the survivor conscious and fighting under extreme trauma thresholds on the edge of the LAW-09 Mortality State. |
| **Endurance** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | **2 CP** *(min 1 CP)* | Sustained Fortitude stamina across forced marches in heavy hazard rigs, extreme heat/cold, and rationed oxygen. |
| **Great Fortitude** *(→ Incredible Fortitude)* | [1.08.AbilityFeatures](https://docs.google.com/document/d/1A_Bnm1ysgoS7iDRv2WN9QmZKe-SZORuzn57ENEYg-QY/edit) | **2 CP** *(min 1 CP)* | Permanent Fortitude (STA) Saving Throw reinforcement against deathworld toxins, pathogens, and ionizing fallout. |
| **Pain Tolerance** | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | **2 CP** *(min 1 CP)* | Shrugs off wound-impediment and agony penalties while fighting injured miles from clinical extraction. |
| **Resistance (Poison, Disease, or Radiation)** | [1.08.SpecialFeatures](https://docs.google.com/document/d/1pLY8QKc1mc3TaLAEi2Ox_6UfppOd6OfzgzkMrBKrK7c/edit) | **2 CP** *(min 1 CP)* | Targeted biological resistance tuned to the Operator's native deathworld hazard profile. |
| **Skill Focus** *(Survival or Stealth — Camouflage)* | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | **2 CP** *(min 1 CP)* | Dedicated specialist bonus in *Knowledge (Survival)* or *Stealth* across lethal wilderness zones. |
| **Tough** *(DR 5 vs. Non-Lethal / Stun)* | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | **2 CP** *(min 1 CP)* | **Grants DR 5 against Non-Lethal / Stun Vitality damage** (00.02 & LAW-10), blunting buffeting shockwaves and exhaustion impacts. |
| **Tracker** *(Codex: Bonded Terrain)* | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | **2 CP** *(min 1 CP)* | Reads faint spoor across ash, rock, and jungle floor to stalk megafauna or evade pursuit. |
| **Open Survival / Hazard / Combat Affinity Slot** | [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **\-1 CP** *(min 1 CP)* | Any 1 Survival, Hazard-Resistance, or Combat Feature suited to the Operator's native deathworld enclave. |

## ***4\. TYPICAL PLAYABLE ARCHETYPES (ALL 10 CANONICAL CONCEPTS) AND LAYER-1 PERSONA SEEDS***

Uniting 100% of Source A ([1.05.Hostile.md](https://drive.google.com/file/d/1R2kRZSmAwdyefFceDrdPIyHq9ePNFdlN/view)) and Source B ([1.05 ORIGIN \- HOSTILE](https://docs.google.com/document/d/1XlrKQcQ2twOrZqmRYFC2U2Gtnz450lc7KsX8wf9T0Ls/edit)) deathworld rosters without merging distinct survival roles (LAW-27), mapped to Optional 80-CP Suggested Archetype Guidance Packages (LAW-58) ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit), \+ 70 CP Customization, or 150 CP Concept-Driven Free-Build) and [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit):

2. **Deathworld Survivor***(Source A)*: Unbreakable endurance generalist conditioned to walk out of an irradiated ash-waste or corrosive basin alive through sheer physical grit and hazard discipline — pairs with [1.06.Drifter](https://docs.google.com/document/d/1xeYuUbIrOM9E5PN3QBycgyH1sBrhtG_3Ba_Lt8HIeJI/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#21 *The Stalwart* / \#24 *The Warden*).  
3. **Wilderness Survivalist***(Codex: Survivalist)*: Self-reliant bushcraft, shelter-sealing, and foraging specialist extracting clean water, rations, and safe camp perimeters from lethal biomes — pairs with [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#47 *The Survivalist*).  
4. **Hazard Scout***(Source A)*: Forward pathfinder charting safe corridors through volcanic fissures, radiation squalls, and spore-choked valleys — pairs with [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#42 *The Pathfinder* / \#45 *The Scout*).  
5. **Monster Hunter***(Source A)*: Big-game tracker and apex-predator specialist armed with high-penetration bore-rifles or flame-projectors to cull wyrms and mutated beasts — pairs with [1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) or [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#35 *The Hunter*).  
6. **Quarantine Ranger***(Source A)*: Armed bio-cordon warden patrolling restricted hazard zones to contain xenobiological outbreaks and intercept illegal scavengers — pairs with [1.06.Agent](https://docs.google.com/document/d/1532u6XlW2cQF5h_abQM0N3PppHxp1Ow8DaH3y2w24-k/edit) or [1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#18 *The Ranger*).  
7. **Warrior***(Source A and Codex)*: Clan fighter, penal-legion veteran, or lodge guard hardened by daily mortal combat against hostile fauna and rival warbands — pairs with [1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#03 *The Berserker* / \#25 *The Warrior*).  
8. **Scavenger***(Source A and Codex)*: Wreck-breaker harvesting intact alloys, power cells, and archeotech from crashed starship graveyards and fossilized megafauna ribs — pairs with [1.06.Drifter](https://docs.google.com/document/d/1xeYuUbIrOM9E5PN3QBycgyH1sBrhtG_3Ba_Lt8HIeJI/edit) or [1.06.Builder](https://docs.google.com/document/d/1tgrrgrutK1ao8tt0_tEqcSaf5Jrf59wxX5RZ2K5ZFqg/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#44 *The Scavenger*).  
9. **Shaman***(Source A and Codex)*: Deathworld mystic or storm-reader attuned to savage elemental currents and mutagenic anomalies (spending Essence only, 0 KP per LAW-20) — pairs with [1.06.Adept](https://docs.google.com/document/d/1MHcE-W3Nwg7cR7Y3FAUZ_cE9xtMRui_yYBDOIbY1Ev0/edit) and [1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit) (\#71 *The Shaman*).  
10. **Mutant***(Source A and Codex)*: Adapted survivor bearing physiological traits shaped by generations of background radiation, biotoxins, or mutagenic spores ([1.04.Mutant](https://docs.google.com/document/d/1NhvgYJRm3SeLzSBOUnAI9jcHLzdTXYEEInDiBh-kuK8/edit)) — pairs with [1.06.Drifter](https://docs.google.com/document/d/1xeYuUbIrOM9E5PN3QBycgyH1sBrhtG_3Ba_Lt8HIeJI/edit) and [1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit) (\#05 *The Brute*) or [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#36 *The Infiltrator*).  
11. **Outcast***(Source A and Codex)*: Exile, fugitive, or penal escapee hiding deep inside a corrosive asteroid or volcanic waste where off-world authorities refuse to follow — pairs with [1.06.Criminal](https://docs.google.com/document/d/1PiNRgj2nXtqNpCyH1dkvVOW-UxIIAXrTE0kUZ1Q8TJs/edit) or [1.06.Drifter](https://docs.google.com/document/d/1xeYuUbIrOM9E5PN3QBycgyH1sBrhtG_3Ba_Lt8HIeJI/edit) and [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) (\#39 *The Outlaw* / \#49 *The Wanderer*).  
* **Composable Layer-1 (CONTENT PROMPT) Operator Persona Seeds (Paired at Runtime with Part IV and** [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)):  
  * **1\. Omin II Bio-Quarantine Ranger:** Vigilant [1.03.Humans.Rautha](https://docs.google.com/document/d/19tE2SGoBWok6dyxzeA1RUZ8oCcyNcaj7E-9O2TdWFfM/edit)[1.06.Scout](https://docs.google.com/document/d/1D3d0IjOz8SduDic1ao-CZfl0FXLKz1lkIfsGWPOTmDI/edit) in acid-etched emerald hazard carapace with a multi-stage spore respirator, wrist bio-dosimeter, and brush flame-projector slung across the chest.  
  * **2\. Tavros Apex Monster Hunter:** Scarred [1.03.Humans.Nian](https://docs.google.com/document/d/1XB35DAZ5QAROEkI3S8N67vT2EfzbYaXti1d2Gi8Hm_E/edit)[1.06.Soldier](https://docs.google.com/document/d/1sHGQoQ7t12C7eRioDY9SbXmxmHhjV5wm7YpWr0ZPxqY/edit) reinforced with natural calcified ridge-plates over weathered survival harness, hefting a long-barreled heavy apex bore-rifle and wyrm-chitin trophy shoulder guard.  
  * **3\. Vulcanis Penal-Bastion Escapee:** Grit-covered [1.03.Humans.Digon](https://docs.google.com/document/d/1Kt3kKU6hvHaj0GoOaYJxijn0e9_KWwJmKcuZeFTjYPM/edit)[1.06.Drifter](https://docs.google.com/document/d/1xeYuUbIrOM9E5PN3QBycgyH1sBrhtG_3Ba_Lt8HIeJI/edit) in scorched basalt-grey mining exo-rigging with broken shackle-rings, amber dust goggles, and an improvised industrial rock-pick.  
  * **4\. Outworld Leviathan-Rib Scavenger Medic:** Quick-eyed [1.03.Humans.Chimera](https://docs.google.com/document/d/19cnauNxkBNdPKY5IikF_r0mthrRxnZhBlMpaBJ6kd9w/edit)[1.06.Specialist](https://docs.google.com/document/d/1nKauxPCQkG3i7AX0HfHu3LBlWcRexuB4Y07EfGFOBeU/edit) in patched radiation-shielded poncho and canister breather, carrying a field antivenom/rad-purge trauma satchel and salvaged plasma torch.

# ***PART III — UNIFIED NARRATIVE AND MECHANICAL ORIGIN TRAITS (ALL 14 CANONICAL OPTIONS) AND EUFT HAZARD KIT***

* **Selection and Non-Stacking Guardrail (**[1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) Sec. IV): Select **2 Origin Traits** at **0 CP** from the unified 14-trait catalog below (preserving 100% of all 6 modernized BASTION deathworld traits from Source A and all 8 Codex Hostile survival traits from Source B in sequential alphabetical order (1–14) per LAW-27). Additional Origin Traits (or interchangeable Occupation Traits) may be purchased for **1 CP each** during character creation. **Background Traits never double-stack numerical bonuses to the same Skill, Saving Throw, Initiative score, or Wealth Score**—if an Operator selects overlapping Fortitude traits (*Environmental Resistance*, *Hardened Survivor*, or *Physical Endurance*) or overlapping Survival traits (*Scavenger's Eye* and *Survival Skills*), each distinct secondary benefit applies in full while only the single highest Background Trait bonus (+2) applies on any shared roll.

## ***1\. APEX VIGILANCE (SOURCE A)***

* **Narrative Upbringing:** Raised where a single second of distraction means becoming prey, honing a hair-trigger situational alertness that never dulls under fire.  
* **Canonical Mechanical Benefit:** **May Take 10 on Alertness** *(WIS Perception Track: WIS \+ Skill Rank \+ INT bonus/penalty per LAW-44)* **checks even while under active stress, combat, or environmental danger.**

## ***2\. COMBAT SKILLS (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Drilled relentlessly from youth in defending oneself and the shelter perimeter against hostile megafauna, feral packs, and wasteland raiders.  
* **Canonical Mechanical Benefit:** **\+2 check bonus to one Combat Skill of choice** ([1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit)).

## ***3\. ENVIRONMENTAL RESISTANCE (SOURCE A)***

* **Narrative Upbringing:** Generational conditioning and childhood exposure to harsh atmospheres, microbes, and extremes have hardened the character's immune and metabolic resilience.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Fortitude (STA) Saving Throws against poison, disease, radiation, and extreme weather** *(non-stacking with other Background Trait Fortitude bonuses on the same save)*.

## ***4\. HARDENED SURVIVOR (SOURCE A)***

* **Narrative Upbringing:** Sinew and bone tempered by hauling survival gear across punishing gravity, jagged rock, and lean rations.  
* **Canonical Mechanical Benefit:** **\+1 bonus to Might (STR) Saving Throws / checks and \+1 bonus to Fortitude (STA) Saving Throws** *(non-stacking with higher \+2 Background Trait Fortitude bonuses on the same save)*.

## ***5\. INTUITION (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Possesses a heightened survival sixth sense that prickles seconds before rockslides, ambushes, or toxic vents erupt, allowing the character to anticipate sudden danger.  
* **Canonical Mechanical Benefit:** **Once per day, reroll any one failed Alertness** *(WIS Perception Track: WIS \+ Skill Rank \+ INT bonus/penalty per LAW-44)* **check.**

## ***6\. MENTAL TOUGHNESS (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Psychological iron forged by withstanding relentless environmental stress, fear, isolation, darkness, and psychological challenges in a hostile environment without cracking.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Willpower (WIS) Saving Throws.**

## ***7\. PHYSICAL ENDURANCE (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Conditioned cardiovascular and muscular stamina built to withstand harsh conditions and resist marching or labor fatigue.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Fortitude (STA) Saving Throws and checks against harsh conditions and fatigue** *(non-stacking with other Background Trait Fortitude bonuses on the same save)*.

## ***8\. PILOT SKILLS (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Experienced at muscling skiffs, crawlers, walkers, and dropships through violent crosswinds, pyroclastic ash clouds, and corrosive squalls in hostile environments.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Piloting checks.**

## ***9\. PREDATOR'S INSTINCT (SOURCE A)***

* **Narrative Upbringing:** Explosive survival reflexes conditioned to strike or dive for cover the instant brush rustles or bulkheads groan.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Initiative checks.**

## ***10\. RESOURCEFULNESS (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Adapting instantaneously to changing circumstances and making the most of limited filter cartridges, rope, and power cells.  
* **Canonical Mechanical Benefit:** **Once per day, roll any one Skill Check of choice at Advantage.**

## ***11\. SCAVENGER'S EYE (SOURCE A)***

* **Narrative Upbringing:** Unerring knack for spotting sealed ration tins, condensation trickles, intact bunker hatches, and workable spare parts amid desolate ruins.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Vocation (Salvager)** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) **and \+2 bonus to Knowledge (Survival) checks** made to locate potable water, shelter, or usable parts *(non-stacking with Survival Skills on the same Knowledge: Survival roll)*.

## ***12\. STALKER (SOURCE A)***

* **Narrative Upbringing:** Practiced from youth at moving like a shadow across ash dunes, carnivorous undergrowth, and collapsed industrial ruins without disturbing a pebble.  
* **Canonical Mechanical Benefit:** **May Take 10 on Stealth checks while in natural wilderness or ruined terrain.**

## ***13\. SURVIVAL SKILLS (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Mastered the unforgiving fundamentals of finding uncontaminated food, potable water, and defensible shelter across hostile environments.  
* **Canonical Mechanical Benefit:** **\+2 bonus to Knowledge (Survival) checks.**

## ***14\. TECHNICAL SKILLS (SOURCE B CODEX HERITAGE)***

* **Narrative Upbringing:** Practiced at field-stripping, repairing, corrosion-proofing, and modifying respirators, hazard suits, and generators to suit the needs of a hostile environment (LAW-35).  
* **Canonical Mechanical Benefit:** **\+1 bonus to Vocation (Mechanic), Vocation (Electrician), and Vocation (Engineer)** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) **skill checks** *(synergizing with Vocation (Engineer) Rank 6+ Structure repair under LAW-12)*.

## ***15\. DEATHWORLD HAZARD, QUARANTINE AND SURVIVAL EUFT EQUIPMENT REFERENCE ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) AND LAW-35)***

*(Per* [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)*, personal-use items with Purchase CR at or below Starting WS cost **0 liquid Credits (Ꞓ)**. Under **LAW-35**, TL 3 deathworld survivors suffer **0 unfamiliarity penalty** on rugged lower-TL survival kit: **Clean Down-Tier (-1 TL)** drops **\-5 CR** (25% Credit value) with **0 Flaw**, while **Jury-Rigged Franken-Tech** drops **\-5 CR** with the **Unreliable** flaw on a Natural 2–3 on 2d10.)*

| Deathworld / Hazard Asset | TL | Purchase CR | Exact EUFT Value | UDU / Scale and Operational Profile |
| :---- | :---- | :---- | :---- | :---- |
| **Multi-Stage Toxin and Spore Respirator** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 10** | **160 Ꞓ** | 1 Socket; positive-pressure chemical, spore, and ash breather granting \+2 equipment bonus to inhaled toxin and pathogen Fortitude saves (TL 2 Clean Down-Tier canister mask: **CR 5 / 40 Ꞓ**, 0 Flaw per LAW-35). |
| **Geiger-Biohazard and Seismic Dosimeter** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 14** | **480 Ꞓ** | 1 Socket; Base 15 (640 Ꞓ) x 0.75 (-1 CR); wrist-mounted radiation, spore-density, and tremor monitor granting \+1 equipment bonus to hazard *Alertness (LAW-44)* and *Knowledge (Nature / Survival)*. |
| **Field Antivenom, Rad-Purge and Trauma Kit** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 16** | **832 Ꞓ** | 1 Socket; Base 15 (640 Ꞓ) x 1.30 (+1 CR); broad-spectrum chelators, acid-neutralizing burn gel, and auto-sutures granting \+2 tool bonus to *Medicine* (LAW-21) stabilization and toxin/radiation care. |
| **Sealed Deathworld Hazard Carapace** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | TL 3 | **CR 19** | **1,920 Ꞓ** | Wearable Domain (DR 11 \+ **10 MP** corrosive/ash deflector screen recharging 5 MP/round per LAW-02); Base 20 (2,560 Ꞓ) x 0.75 (-1 CR); 8-hour sealed air supply (stacks \+1 DR per 5-point secondary layer per LAW-03). |
| **Heavy Apex Bore-Rifle / Brush Flame-Projector** ([2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit)) | TL 3 | **CR 21** | **3,328 Ꞓ** | 2 Sockets; Base 20 (2,560 Ꞓ) x 1.30 (+1 CR); megafauna stopper or spore-clearing projector dealing 3d10 Kinetic or Thermal Health damage (**Penetration 4** per LAW-02 and LAW-10; Jury-Rigged LAW-35 wasteland rig: **CR 16 / 832 Ꞓ**, Unreliable on Natural 2–3). |
| **Sealed Ash-Storm Crawler and Shelter Pod** ([2.00.Mecha.NauticalAndWalkers](https://docs.google.com/document/d/1kz9VmwOS-vnAjwM7Ah4Lj4D50BWpVz4Ypwa39S-v2Gc/edit)) | TL 3 | **CR 29** | **30,720 Ꞓ** | Huge Tracked Groundcraft (5 Mounts, 200 SP, DR 12); Base 30 (40,960 Ꞓ) x 0.75 (-1 CR); radiation-shielded 6-crew deathworld transport with decontamination airlock and atmospheric water condenser. |

# ***PART IV — ORIGIN SCENERY: LAYER-2 TRI-MODAL HI-FI ENVIRONMENTAL GUIDANCE MATRIX (05. HOSTILE — 11 POLITIES)***

Per **LAW-42 (RIP-079)**, all static rendering engine tokens, camera/framing templates (FORM 1 through 6), and NEGATIVE PROMPT guardrails reside **exclusively** in [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit). Combine **(Layer 1\)** (CONTENT PROMPT) (e.g., an Operator Persona Seed from Part II.4 or deathworld expedition scene) \+ **(Layer 2\)** (GUIDANCE PROMPT) (the matching Polity x Hostile habitat block below, synchronized 100% with [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) Sec. VI.5 under LAW-02, LAW-36, LAW-37, LAW-39, and LAW-40) \+ **(Layer 3\)** (RENDERING PROMPT) from [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit):

* **Origin Scenery Core Essence:** *Deathworlds, toxic and irradiated basins, extreme weather, penal redoubts, and apex-predator survival.*

## ***1\. IMPYRIUM DOMINION ([1.04.IMPYRIUM.DOMINION](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit))***

* **CONTEXT:** Monolithic black-basalt bastion walls holding back a volcanic ash-waste where searchlight towers and armored wardens oversee penal-legion mining crews extracting volatile Aetherite crystals under falling cinders.  
* **SETTING STYLE:** Imperial Penal-Mining Bastion, Volcanic Garrison Redoubt.  
* **PALETTE:** Scorched Basalt Black, Falling Ash Grey, Searchlight White, Magma Fissure Crimson.  
* **ATMOSPHERE / TOKENS:** Massive blast-walls, sweeping searchlights, falling ash-snow, hazard-suited mining gangs, armored watchtowers.

## ***2\. INCORPORATED PLANETARY SYNDICATION ([1.04.SYNDICATE](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit))***

* **CONTEXT:** An automated geothermal and storm-harvesting extraction rig clad in soot-streaked white ceramic plating, where expendable industrial drone crews work beneath crackling deflector domes flaring green under corrosive acid downpours.  
* **SETTING STYLE:** Hazardous Corporate Extraction Rig, Shielded Acid-Storm Plant.  
* **PALETTE:** Soot-Streaked White, Caution Yellow, Corrosive Acid Green, Gunmetal Grey.  
* **ATMOSPHERE / TOKENS:** Flaring MP deflector domes, venting superheated steam, hazard-drones, etched plating, pulsing amber strobes.

## ***3\. THE DRACON DYNASTY ([1.04.DRACONDYNASTY](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit))***

* **CONTEXT:** A heavily fortified iron-and-stone hunting redoubt deep inside a steaming mega-jungle of predatory flora, mounted with heavy blast-shutters, wyrm-skull trophies, and automated flame-projector sconces holding back the undergrowth.  
* **SETTING STYLE:** Fortified Wyrm-Hunt Redoubt, Deathworld Jungle Lodge.  
* **PALETTE:** Dense Jungle Emerald, Crimson Banner Red, Forged Iron Grey, Projector-Flame Orange.  
* **ATMOSPHERE / TOKENS:** Mounted megafauna trophies, armored blast-shutters, predatory mega-flora, tropical downpour, flame sconces.

## ***4\. OUTWORLD ALLIANCES ([1.04.OUTWORLDS](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit))***

* **CONTEXT:** A pressurized scavenger holdfast built directly inside the bleached ribcage of a colossal dead leviathan and a gutted freighter hull, its patched air-scrubbers rattling as green-lit ionizing dust squalls howl outside.  
* **SETTING STYLE:** Leviathan-Rib Scavenger Holdfast, Irradiated Badlands Shelter.  
* **PALETTE:** Bleached Bone White, Oxidized Rust Red, Ionized Dust Green, Ochre Grit.  
* **ATMOSPHERE / TOKENS:** Colossal fossilized ribs, welded hull patches, howling radiation storms, rattling atmospheric scrubbers.

## ***5\. COALITION OF INDEPENDENT WORLDS ([1.04.COALITION](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit))***

* **CONTEXT:** A clandestine outlaw anchorage bored into a sulfur-venting asteroid or dense gas-giant cloud layer, with pitted bulkheads, weeping pressure seals, and flickering caged work-lights cutting through yellow-green chemical haze.  
* **SETTING STYLE:** Corrosive-Cloud Outlaw Anchorage, Pressurized Hazard Hideout.  
* **PALETTE:** Corroded Verdigris Green, Rust Brown, Deep Bulkhead Shadow, Flickering Sodium Amber.  
* **ATMOSPHERE / TOKENS:** Rebreather masks, hissing seal leaks, pitted alloy bulkheads, chemical mist, low-profile concealment.

## ***6\. THE AULURAN CLANS ([1.04.AULURANCLANS](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit))***

* **CONTEXT:** An active bio-reclamation front where engineered toxin-digesting mega-flora aggressively overgrow a blighted industrial wasteland, guarded by towering snap-jawed carnivorous plant-sentinels amidst glowing violet neutralization spores.  
* **SETTING STYLE:** Bio-Reclamation Exclusion Zone, Defensive Carnivorous Flora Canopy.  
* **PALETTE:** Bioluminescent Toxin Green, Neutralizing Spore Violet, Blighted Loam Brown, Vivid Warning Blossoms.  
* **ATMOSPHERE / TOKENS:** Towering snap-jawed flora, armored thorn-walls, drifting violet spores, overgrown industrial ruins, aggressive vitality.

## ***7\. ALTERIAN ENCLAVE ([1.04.AELDPROVIDENCE.ALTERIANENCLAVE](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit))***

* **CONTEXT:** An immaculate hemispherical Aether-shielded garden sanctuary suspended in utter calm amidst a roaring pyroclastic hellscape—verdant crystal fountains and flowering walkways inside, ash and molten rivers outside.  
* **SETTING STYLE:** Aether-Warded Sanctuary Dome, Pyroclastic Contrast Enclave.  
* **PALETTE:** Shimmering Ward-Field Azure, Lush Sanctuary Green, Pyroclastic Crimson-Orange Exterior.  
* **ATMOSPHERE / TOKENS:** Translucent ward-hemisphere, stark interior-exterior contrast, serene botanical courtyard, raging lava beyond the barrier.

## ***8\. IMPYRIUM ASCENDANCY ([1.04.IMPYRIUM.ASCENDANCY](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit))***

* **CONTEXT:** Streamlined, aerodynamic white-composite cryo-bunkers sculpted to deflect hyper-velocity blizzard gales on a frozen super-storm world, housing warm subterranean hydroponic atriums and thriving research commons below the ice.  
* **SETTING STYLE:** Aerodynamic Cryo-Storm Habitat, Sub-Glacial Technocratic Bunker.  
* **PALETTE:** Glacial White, Storm-Ice Blue, Brushed Silver, Warm Atrium Gold.  
* **ATMOSPHERE / TOKENS:** Wind-sculpted bunker shells, horizontal ice-gales, warm subterranean glass atriums, precision environmental sensors.

## ***9\. ENTARI COMBINE ([1.04.ENTARICOMBINE](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit))***

* **CONTEXT:** Zero-impact suspended observation pavilions protected by redundant MP force-fields hovering safely above active magma rifts and apex-predator migration basins (LAW-39), offering scholars and off-world guests panoramic safety.  
* **SETTING STYLE:** Zero-Impact Xeno-Observation Pavilion, Shielded Hazard Overlook.  
* **PALETTE:** Sanctuary Gold, Magma Rift Crimson, Force-Field Cyan, Clear Armored Crystal.  
* **ATMOSPHERE / TOKENS:** Cantilevered viewing decks, sparkling vintage flutes, roaming megafauna below, shimmering safety shields.

## ***10\. MEKAN COLLECTIVE ([1.04.MEKANCOLLECTIVE](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit))***

* **CONTEXT:** Relentless corrosion-proof machine-excavators stripping a dead, uninhabitable acid-and-lava core world down to raw elemental ore (LAW-39), operating with complete indifference to boiling toxic rain and superheated atmosphere.  
* **SETTING STYLE:** Dead-World Core Extraction Grid, Automated Strip-Mining Array.  
* **PALETTE:** Refractory Alloy Grey, Raw Ore Umber, Cutting-Laser Crimson, Acid-Cloud Green.  
* **ATMOSPHERE / TOKENS:** Mile-wide terraced mine pits, orbital mass-driver chutes, laser bucket-wheels, boiling acid mist, machine indifference.

## ***11\. KITIN COLLECTIVE — THE STAR HIVE ([1.04.KITINCOLLECTIVE](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit))***

* **CONTEXT:** Radiation-lashed volcanic badlands colonized effortlessly by heavy-carapace Murex and Maantene strains. Thick obsidian resin domes shrug off acid rain and ionizing fallout while Spire-Sentries track apex megafauna.  
* **SETTING STYLE:** Evolutionary Apex Fortress, Radiation-Hardened Hive Bastion.  
* **PALETTE:** Scorched Obsidian, Acid Green, Fallout Amber, Chitin void black.  
* **ATMOSPHERE / TOKENS:** Heavy radiation carapace, acid-slick resin domes, bio-plasma AA batteries, harvested apex-predator husks.  
* **BASTION SOCRATIC CO-DESIGN PROMPT:**  
  1. **1\.** Did your Hostile Operator grow up hunting megafauna across *Tavros*, patrolling spore cordons on *Omin II*, hauling ore in a *Vulcanis* penal bastion, or scavenging leviathan-rib wastes—and did you allocate their **20 SR** using the curated deathworld list or an enclave-specific Codex *ANY* adaptation?  
  2. **2\.** *What outbreak, bounty, prison break, or off-world salvage contract finally pulled them off a world that tried to kill them every single day?*
