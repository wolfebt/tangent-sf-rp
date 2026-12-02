---
id: combat-combat-casting
v6_id: feat_combat_casting
name: Combat Casting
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
prerequisites: Attune 1
description: >-
  The character is trained to maintain unwavering metaphysical focus even amid
  the chaos of close-quarters melee.
benefit: >-
  You gain a +4 bonus to Defense against Reactive Strikes provoked by casting or
  manifesting Invocations while within an enemy's threatened reach (5 ft / 1.5
  m). You also gain a *+4 bonus to Concentration (Attune) checks* (2d10 + WIS +
  Attune Rank + 4 per LAW-44 and 1.07.Metaphysics) made to maintain sustained
  Invocations or prevent disruption when taking damage.
effect: >-
  +4 Defense vs. Reactive Strikes triggered by casting and +4 Concentration
  (Attune) when damaged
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
  - target: Concentration
    type: save
    value: 4
    mode: inherent
    description: +4 on Concentration Checks
  - target: defense-mod
    type: combat
    value: 4
    mode: inherent
    description: +4 Defense
keywords: >-
  combat casting, combat, special-feature, combat-maneuver, tactical-edge,
  trained
negative_keywords: 'pacifist, feeble, untrained-civilian'
mechanic: >-
  You gain a **+4 bonus to Defense** against Reactive Strikes provoked by
  casting or manifesting Invocations while within an enemy's threatened reach (5
  ft / 1.5 m). You also gain a **+4 bonus to Concentration (*Attune*) checks**
  (2d10 + WIS + Attune Rank + 4 per LAW-44 and 1.07.Metaphysics) made to
  maintain sustained Invocations or prevent disruption when taking damage.
source_doc: operator/features/1.08.CombatFeatures
schema_version: v6.309
---
# Combat Casting

**Category**: Combat Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Attune 1

## Description
The character is trained to maintain unwavering metaphysical focus even amid the chaos of close-quarters melee.

## Mechanics & Benefit
You gain a **+4 bonus to Defense** against Reactive Strikes provoked by casting or manifesting Invocations while within an enemy's threatened reach (5 ft / 1.5 m). You also gain a **+4 bonus to Concentration (*Attune*) checks** (2d10 + WIS + Attune Rank + 4 per LAW-44 and 1.07.Metaphysics) made to maintain sustained Invocations or prevent disruption when taking damage.
