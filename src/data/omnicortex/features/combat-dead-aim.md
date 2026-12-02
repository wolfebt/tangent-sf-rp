---
id: combat-dead-aim
v6_id: feat_dead_aim
name: Dead Aim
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
prerequisites: >-
  Wisdom 3, Ranged 6 (or Ballistic / Energy 6 for modern/advanced marksmen with
  Architect approval; baseline Ranged 6)
description: >-
  The character trades battlefield mobility for extreme downrange marksmanship
  and breathing control.
benefit: >-
  If you forgo all spatial movement from your position for the entire round (0
  ft / 0 m moved), you gain a +2 bonus to Strike with Ranged weapons.
effect: >-
  Forgo movement for the round to gain +2 Strike with Ranged weapons (stacks
  with Aiming Focus)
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
    type: combat
    value: 2
    mode: conditional
    isSituational: true
    condition: Taking no movement during your turn
    description: +2 to Strike with ranged weapons if remaining stationary
keywords: 'dead aim, combat, special-feature, combat-maneuver, tactical-edge, trades'
negative_keywords: 'pacifist, feeble, untrained-civilian'
mechanic: >-
  If you forgo all spatial movement from your position for the entire round (0
  ft / 0 m moved), you gain a **+2 bonus to Strike** with Ranged weapons.
rules: >-
  Stacks fully with dedicated Aiming / Stage Focus bonuses
  (1.07.Mechanics.TimeAndFocus and 1.07.Combat). Cannot be combined in the same
  round with *Blitz Attack* movement, since *Dead Aim* requires remaining
  completely stationary.
source_doc: operator/features/1.08.CombatFeatures
schema_version: v6.309
---
# Dead Aim

**Category**: Combat Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Wisdom 3, Ranged 6 (or Ballistic / Energy 6 for modern/advanced marksmen with Architect approval; baseline Ranged 6)

## Description
The character trades battlefield mobility for extreme downrange marksmanship and breathing control.

## Mechanics & Benefit
If you forgo all spatial movement from your position for the entire round (0 ft / 0 m moved), you gain a **+2 bonus to Strike** with Ranged weapons.

## Special Rules
Stacks fully with dedicated Aiming / Stage Focus bonuses (1.07.Mechanics.TimeAndFocus and 1.07.Combat). Cannot be combined in the same round with *Blitz Attack* movement, since *Dead Aim* requires remaining completely stationary.
