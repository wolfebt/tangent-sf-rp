---
id: invocation-suffocate
v6_id: inv_entropy_suffocate
name: Suffocate
aliases:
  - SUFFOCATE
category: invocations
invocation_type: Canonical Invocation
discipline: Entropy
focus: Chaos
metafocus: Chaos
meta_skill: 'Entropy: Chaos'
discipline_ids:
  - metafocus-entropy
requisite_disciplines:
  - metafocus-entropy
classification: 'Entropy (Chaos) \| Attack \| [Air] [Biological] [Direct]'
role: Attack \
tags:
  - Air
  - Biological
  - Direct
level: 3
cr: 20
base_difficulty_text: CR 20 (2 Essence baseline)
manifestation_dc: 20
baseDC: 20
design_dc: 20
essence_cost: 2
focus_cost: 2
karma_cost: 0
overchannel_burn_per_essence: 2
casting_time: 1st/2nd+ Action on the LAW-45 Successive Action Track
cast_time: 1st/2nd+ Action on the LAW-45 Successive Action Track
range: range-close
range_text: 'Close (25 ft [7.5 m] + 5 ft [1.5 m] per 2 Ranks)'
area: area-single-target
area_text: Single Respiring Creature (Direct)
duration: Concentration + 1 Round per Stage autonomous persistence
saving_throw: >-
  Fortitude Save (2d10 + 2 + 2 x STA against caster's Attune Save CR, Negates
  each round; non-respiring Synthetics, sealed-suit targets with internal air
  supply unless cellular respiration is targeted at Stage 3+, and CO2-respiring
  1.03.Thorn unless tailored via Knowledge [Medicine] are unaffected)
resistance: >-
  Fortitude Save (2d10 + 2 + 2 x STA against caster's Attune Save CR, Negates
  each round; non-respiring Synthetics, sealed-suit targets with internal air
  supply unless cellular respiration is targeted at Stage 3+, and CO2-respiring
  1.03.Thorn unless tailored via Knowledge [Medicine] are unaffected)
costs:
  cp: 1
  bp: 1
  credits: 0
  nodes: 0
  sockets: 0
  strain: 2
  focus: 2
  ap: 2
modifiers: []
recommended_species:
  - Tenen (Sha’nor Spectral)
  - Sha'nor
  - Eakren (Corrupted Aberration)
  - Whisper
recommended_factions:
  - The Outworlds
  - Criminal Faction Template
  - Incorporated Planetary Syndication (The Syndicate)
recommended_origins:
  - Spacer
  - Hostile
  - Urban
recommended_occupations:
  - Adept
  - Criminal
  - Agent
keywords: >-
  suffocate, oxygen deprivation, vacuum choke, respiratory crushing,
  asphyxiation, lung collapse, silent strangulation
negative_keywords: 'fresh air, hyperbaric oxygen, scuba life support, deep breathing'
description: >-
  Evacuates oxygen from the target's lungs and stalls cellular gas exchange
  (Knowledge [Medicine] synergy), choking them unconscious and then lethal
  (3.00.StatusEffects Q-240).
mechanic: >-
  Evacuates oxygen from the target's lungs and stalls cellular gas exchange
  (Knowledge [Medicine] synergy), choking them unconscious and then lethal
  (3.00.StatusEffects Q-240).


  * **Per-Round Asphyxiation Damage:** Inflicts **1d8 + 1d8 per Base Entropy
  Stage (2d8–5d8) + 1d8 per learned Suffocate Invocation Rank** Non-Lethal
  **Vitality** damage per round, overflowing point-for-point directly into
  Lethal **Health** damage once Vitality reaches 0 (LAW-10; down-powerable for
  non-lethal capture).

  * **Autonomous Grip:** Continues choking for **1 Round per Stage** after
  Concentration ends unless broken by a successful Fortitude Save.
scaling: >-
  * **Per-Round Asphyxiation Damage:** Inflicts **1d8 + 1d8 per Base Entropy
  Stage (2d8–5d8) + 1d8 per learned Suffocate Invocation Rank** Non-Lethal
  **Vitality** damage per round, overflowing point-for-point directly into
  Lethal **Health** damage once Vitality reaches 0 (LAW-10; down-powerable for
  non-lethal capture).

  * **Autonomous Grip:** Continues choking for **1 Round per Stage** after
  Concentration ends unless broken by a successful Fortitude Save.
source_doc: operator/metaphysics/4.00.Entropy
schema_version: v6.309
---
# Suffocate

**Discipline**: Entropy (Chaos)  
**Classification**: Entropy (Chaos) \| Attack \| [Air] [Biological] [Direct]  
**Base Difficulty**: CR 20 (2 Essence baseline)  
**Time**: 1st/2nd+ Action on the LAW-45 Successive Action Track  
**Range**: Close (25 ft [7.5 m] + 5 ft [1.5 m] per 2 Ranks)  
**Area**: Single Respiring Creature (Direct)  
**Duration**: Concentration + 1 Round per Stage autonomous persistence  
**Resistance**: Fortitude Save (2d10 + 2 + 2 x STA against caster's Attune Save CR, Negates each round; non-respiring Synthetics, sealed-suit targets with internal air supply unless cellular respiration is targeted at Stage 3+, and CO2-respiring 1.03.Thorn unless tailored via Knowledge [Medicine] are unaffected)

## Effect Description
Evacuates oxygen from the target's lungs and stalls cellular gas exchange (Knowledge [Medicine] synergy), choking them unconscious and then lethal (3.00.StatusEffects Q-240).

## Scaling & Tactical Mechanics
* **Per-Round Asphyxiation Damage:** Inflicts **1d8 + 1d8 per Base Entropy Stage (2d8–5d8) + 1d8 per learned Suffocate Invocation Rank** Non-Lethal **Vitality** damage per round, overflowing point-for-point directly into Lethal **Health** damage once Vitality reaches 0 (LAW-10; down-powerable for non-lethal capture).
* **Autonomous Grip:** Continues choking for **1 Round per Stage** after Concentration ends unless broken by a successful Fortitude Save.
