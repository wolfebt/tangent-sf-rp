---
id: discipline-empowered-strike
v6_id: feat_empowered_strike
name: Empowered Strike
category: features
feature_category: Discipline
cp: 3
bp: 3
cost_bp: 3
cost_cp: 3
recommended_cp: 2
is_ranked: true
staged: true
max_rank: 6
is_multiple: true
multi: true
repeatable: true
acquisition_type: Multi/Staged
feature_mode: Multi/Staged
prerequisites: Attune 6 (Trained)
description: >-
  The character infuses physical weapon or unarmed strikes with raw metaphysical
  resonance—the signature combat discipline of Awakened spellblades, psychic
  duelists, and resonance templars.
benefit: >-
  While maintaining metaphysical focus (0 action cost to sustain while conscious
  and holding at least 1 Essence, or spending 1 Essence to ignite for an entire
  combat scene against phase/incorporeal entities; 0 KP per LAW-20), your melee
  or ranged weapon attacks gain +1 to Strike and +1 to Damage per rank of
  Empowered Strike.
effect: >-
  +1 Strike and +1 Damage per rank (up to +6 across Stages 1–6); weapon strike
  counts as Enhanced / Metaphysical vs. mundane DR
costs:
  cp: 3
  bp: 3
  credits: 0
  nodes: 0
  sockets: 0
  strain: 0
  focus: 0
  ap: 0
modifiers:
  - target: Strike
    type: skill
    value: 2
    mode: inherent
    description: +2 to Strike
  - target: Etc
    type: skill
    value: 2
    mode: inherent
    description: +2 to Etc
keywords: >-
  empowered strike, discipline, special-feature, focused-training, mastery,
  infuse
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  While maintaining metaphysical focus (0 action cost to sustain while conscious
  and holding at least 1 Essence, or spending 1 Essence to ignite for an entire
  combat scene against phase/incorporeal entities; **0 KP** per LAW-20), your
  melee or ranged weapon attacks gain **+1 to Strike and +1 to Damage** per rank
  of *Empowered Strike*.
rules: >-
  **Enhanced Metaphysical Penetration:** An *Empowered Strike* counts as
  **Enhanced (Metaphysical / Psionic / Arcane)** for overcoming Damage
  Resistance (DR) or incorporeal thresholds that ignore mundane kinetic or
  archaic weapons (normal target Armor DR still mitigates via LAW-03
  Cross-Domain Diminishing Returns unless bypassed by the weapon's Penetration
  or damage type).


  **Special (Ranked (Attune Stages 1–6)):** Maximum purchasable rank equals your
  achieved **Canonical Skill Stage** in *Attune* (1.07.Mechanics.SkillGroups
  Q-189 and 1.08 FEATURES Q-207; unlocked once you meet the Attune 6
  prerequisite): up to **2 ranks** (+2 Strike / +2 Damage) at Stage 2 *Trained*
  (Effective Ranks 6–10), **3 ranks** (+3 / +3) at Stage 3 *Expert* (11–15), **4
  ranks** (+4 / +4) at Stage 4 *Master* (16–20), **5 ranks** (+5 / +5) at Stage
  5 *Grand Master* (Effective Ranks 21–25 via *Attune* Specialization), and **6
  ranks** (**+6 Strike / +6 Damage maximum**) at Stage 6 *Pinnacle* (Effective
  Ranks 26–30 via Specialization).
source_doc: operator/features/1.08.DisciplineFeatures
schema_version: v6.309
---
# Empowered Strike

**Category**: Discipline Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Attune 6 (Trained)

## Description
The character infuses physical weapon or unarmed strikes with raw metaphysical resonance—the signature combat discipline of Awakened spellblades, psychic duelists, and resonance templars.

## Mechanics & Benefit
While maintaining metaphysical focus (0 action cost to sustain while conscious and holding at least 1 Essence, or spending 1 Essence to ignite for an entire combat scene against phase/incorporeal entities; **0 KP** per LAW-20), your melee or ranged weapon attacks gain **+1 to Strike and +1 to Damage** per rank of *Empowered Strike*.

## Special Rules
**Enhanced Metaphysical Penetration:** An *Empowered Strike* counts as **Enhanced (Metaphysical / Psionic / Arcane)** for overcoming Damage Resistance (DR) or incorporeal thresholds that ignore mundane kinetic or archaic weapons (normal target Armor DR still mitigates via LAW-03 Cross-Domain Diminishing Returns unless bypassed by the weapon's Penetration or damage type).

**Special (Ranked (Attune Stages 1–6)):** Maximum purchasable rank equals your achieved **Canonical Skill Stage** in *Attune* (1.07.Mechanics.SkillGroups Q-189 and 1.08 FEATURES Q-207; unlocked once you meet the Attune 6 prerequisite): up to **2 ranks** (+2 Strike / +2 Damage) at Stage 2 *Trained* (Effective Ranks 6–10), **3 ranks** (+3 / +3) at Stage 3 *Expert* (11–15), **4 ranks** (+4 / +4) at Stage 4 *Master* (16–20), **5 ranks** (+5 / +5) at Stage 5 *Grand Master* (Effective Ranks 21–25 via *Attune* Specialization), and **6 ranks** (**+6 Strike / +6 Damage maximum**) at Stage 6 *Pinnacle* (Effective Ranks 26–30 via Specialization).
