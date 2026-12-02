---
id: combat-burst-attack
v6_id: feat_burst_attack
name: Burst Attack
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
prerequisites: 'Ballistic, Energy, or Heavy Weapons Skill Rank 2'
description: >-
  The character is trained in controlling the muzzle climb, thermal bloom, and
  recoil spray of automatic weaponry to maximize accuracy or zone saturation.
benefit: |-
  Reduces the Strike penalty for Auto-Fire weapon modes by 2:
   Short Burst (3 Rounds): When firing a Short Burst, you gain +2 Strike (upgraded from the standard +1 Short Burst bonus).
   Spray / Wide-Angle Suppression: Reduces the recoil and wide-angle spraying penalty by 2.
effect: >-
  Reduces Auto-Fire penalties by 2 (+2 Strike on 3-round Short Burst; -2 penalty
  reduction on Spray)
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
  - target: Short Burst bonus
    type: skill
    value: 1
    mode: inherent
    description: +1 to Short Burst bonus
keywords: 'burst attack, combat, special-feature, combat-maneuver, tactical-edge, trained'
negative_keywords: 'pacifist, feeble, untrained-civilian'
mechanic: |-
  Reduces the Strike penalty for Auto-Fire weapon modes by **2**:
    * *Short Burst (3 Rounds):* When firing a Short Burst, you gain **+2 Strike** (upgraded from the standard +1 Short Burst bonus).
    * *Spray / Wide-Angle Suppression:* Reduces the recoil and wide-angle spraying penalty by **2**.
rules: >-
  Applies across any automatic-capable weapon governed by *Ballistic*, *Energy*,
  or *Heavy Weapons* (1.07.Combat) in which the Operator holds at least Rank 2.
source_doc: operator/features/1.08.CombatFeatures
schema_version: v6.309
---
# Burst Attack

**Category**: Combat Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Ballistic, Energy, or Heavy Weapons Skill Rank 2

## Description
The character is trained in controlling the muzzle climb, thermal bloom, and recoil spray of automatic weaponry to maximize accuracy or zone saturation.

## Mechanics & Benefit
Reduces the Strike penalty for Auto-Fire weapon modes by **2**:
  * *Short Burst (3 Rounds):* When firing a Short Burst, you gain **+2 Strike** (upgraded from the standard +1 Short Burst bonus).
  * *Spray / Wide-Angle Suppression:* Reduces the recoil and wide-angle spraying penalty by **2**.

## Special Rules
Applies across any automatic-capable weapon governed by *Ballistic*, *Energy*, or *Heavy Weapons* (1.07.Combat) in which the Operator holds at least Rank 2.
