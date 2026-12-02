---
id: combat-greater-trip
v6_id: feat_greater_trip
name: Greater Trip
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
prerequisites: Improved Trip
description: >-
  The character follows up a successful takedown with immediate, punishing
  lethality before the adversary hits the deck.
benefit: >-
  Whenever you successfully Trip an opponent, their fall immediately provokes
  one free Reactive Strike from you at +0 (resolved outside your on-turn LAW-45
  iterative action line as they drop Prone).
effect: >-
  Enemies you successfully Trip provoke an immediate free Reactive Strike from
  you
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
  - target: Iterative
    type: skill
    value: -45
    mode: penalty
    description: '-45 to Iterative'
keywords: 'greater trip, combat, special-feature, combat-maneuver, tactical-edge, greater'
negative_keywords: 'pacifist, feeble, untrained-civilian'
mechanic: >-
  Whenever you successfully Trip an opponent, their fall immediately provokes
  one **free Reactive Strike** from you at +0 (resolved outside your on-turn
  LAW-45 iterative action line as they drop Prone).
source_doc: operator/features/1.08.CombatFeatures
schema_version: v6.309
---
# Greater Trip

**Category**: Combat Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Improved Trip

## Description
The character follows up a successful takedown with immediate, punishing lethality before the adversary hits the deck.

## Mechanics & Benefit
Whenever you successfully Trip an opponent, their fall immediately provokes one **free Reactive Strike** from you at +0 (resolved outside your on-turn LAW-45 iterative action line as they drop Prone).
