---
id: combat-two-weapon-defense
v6_id: feat_two_weapon_defense
name: Two-Weapon Defense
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
prerequisites: Two-Weapon Fighting
description: The character uses their off-hand weapon to parry and block.
benefit: +1 Shield bonus to Defense while wielding two weapons (or a double weapon)
effect: +1 Shield bonus to Defense while wielding two weapons (or a double weapon)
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
    value: 1
    mode: inherent
    description: +1 Defense
  - target: Shield bonus to Defense
    type: skill
    value: 1
    mode: inherent
    description: +1 to Shield bonus to Defense
keywords: >-
  two-weapon defense, combat, special-feature, combat-maneuver, tactical-edge,
  off-hand
negative_keywords: 'pacifist, feeble, untrained-civilian'
mechanic: +1 Shield bonus to Defense while wielding two weapons (or a double weapon)
rules: '**Notes:** Non-stacking w/ physical shields'
source_doc: operator/features/1.08.CombatFeatures.D_W
schema_version: v6.309
---
# Two-Weapon Defense

**Category**: Combat Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Two-Weapon Fighting

## Description
The character uses their off-hand weapon to parry and block.

## Mechanics & Benefit
+1 Shield bonus to Defense while wielding two weapons (or a double weapon)

## Special Rules
**Notes:** Non-stacking w/ physical shields
