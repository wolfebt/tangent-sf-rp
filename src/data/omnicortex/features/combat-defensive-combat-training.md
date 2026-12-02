---
id: combat-defensive-combat-training
v6_id: feat_defensive_combat_training
name: Defensive Combat Training
category: features
feature_category: Combat
cp: 3
bp: 3
cost_bp: 3
cost_cp: 3
recommended_cp: 2
is_ranked: false
staged: false
is_multiple: false
multi: false
repeatable: false
acquisition_type: Basic
feature_mode: Basic
prerequisites: Any Combat Skill 1
description: >-
  The character has drilled extensively to resist takedowns, joint locks, and
  weapon strips, relying on seasoned martial balance rather than raw agility
  alone.
benefit: >-
  You gain a +4 bonus to Defense specifically against incoming Combat Maneuvers
  (Trip, Disarm, Grapple, and Bull Rush / Shove), stacking with your normal
  Static or Active Defense (with Defender Winning All Ties per LAW-06).
effect: >-
  +4 bonus to Defense against incoming Combat Maneuvers (Trip, Disarm, Grapple,
  Bull Rush)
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
  - target: defense-mod
    type: combat
    value: 4
    mode: inherent
    description: +4 Defense
  - target: Disarm
    type: skill
    value: 4
    mode: inherent
    description: +4 to Disarm
  - target: Grapple
    type: skill
    value: 4
    mode: inherent
    description: +4 to Grapple
  - target: Bull Rush
    type: skill
    value: 4
    mode: inherent
    description: +4 to Bull Rush
keywords: >-
  defensive combat training, combat, special-feature, combat-maneuver,
  tactical-edge, trained
negative_keywords: 'pacifist, feeble, untrained-civilian'
mechanic: >-
  You gain a **+4 bonus to Defense** specifically against incoming **Combat
  Maneuvers** (*Trip*, *Disarm*, *Grapple*, and *Bull Rush* / *Shove*), stacking
  with your normal Static or Active Defense (with Defender Winning All Ties per
  LAW-06).
source_doc: operator/features/1.08.CombatFeatures
schema_version: v6.309
---
# Defensive Combat Training

**Category**: Combat Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Any Combat Skill 1

## Description
The character has drilled extensively to resist takedowns, joint locks, and weapon strips, relying on seasoned martial balance rather than raw agility alone.

## Mechanics & Benefit
You gain a **+4 bonus to Defense** specifically against incoming **Combat Maneuvers** (*Trip*, *Disarm*, *Grapple*, and *Bull Rush* / *Shove*), stacking with your normal Static or Active Defense (with Defender Winning All Ties per LAW-06).
