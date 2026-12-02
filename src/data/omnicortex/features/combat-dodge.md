---
id: combat-dodge
v6_id: feat_dodge
name: Dodge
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
prerequisites: Agility 1
description: The character is adept at dodging blows.
benefit: >-
  +1 Dodge bonus to Defense (stacks with distinct Dodge bonuses; lost when
  Flat-Footed)
effect: >-
  +1 Dodge bonus to Defense (stacks with distinct Dodge bonuses; lost when
  Flat-Footed)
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
keywords: 'dodge, combat, special-feature, combat-maneuver, tactical-edge, dodging'
negative_keywords: 'pacifist, feeble, untrained-civilian'
mechanic: >-
  +1 Dodge bonus to Defense (stacks with distinct Dodge bonuses; lost when
  Flat-Footed)
rules: >-
  Dodge bonuses stack with other Dodge bonuses (but not with themselves). This
  bonus is lost if you are Flat-Footed.


  **Notes:** Unlocks Mobility
source_doc: operator/features/1.08.CombatFeatures.D_W
schema_version: v6.309
---
# Dodge

**Category**: Combat Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Agility 1

## Description
The character is adept at dodging blows.

## Mechanics & Benefit
+1 Dodge bonus to Defense (stacks with distinct Dodge bonuses; lost when Flat-Footed)

## Special Rules
Dodge bonuses stack with other Dodge bonuses (but not with themselves). This bonus is lost if you are Flat-Footed.

**Notes:** Unlocks Mobility
