---
id: special-danger-sense
v6_id: feat_danger_sense
name: Danger Sense
category: features
feature_category: Special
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
prerequisites: Wisdom 1
description: >-
  A preternatural sixth sense or combat precognitive reflex (LAW-36) that
  prickles at the threshold of imminent peril.
benefit: >-
  You roll all Surprise Checks and checks or Reflex Saves made to avoid traps
  with Advantage (2d10 + 1d10, keep highest 2 dice). You are never caught
  completely unaware by direct physical danger, allowing you to act normally
  during any Surprise Round (3.00 COMBAT).
effect: >-
  Roll Surprise Checks and trap-avoidance checks with Advantage (2d10 + 1d10
  keep highest 2); always act normally during any Surprise Round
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
  - target: mental-general-alertness
    type: check_advantage
    value: 1
    mode: conditional
    isSituational: true
    condition: Surprise checks and trap avoidance
    description: >-
      Advantage on Surprise checks and checks to avoid traps (Roll 3d10, take
      best 2)
keywords: 'danger sense, special, special-feature, "sixth, sense", spidey-sense'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You roll all **Surprise Checks** and checks or Reflex Saves made to avoid
  traps with **Advantage** (2d10 + 1d10, keep highest 2 dice). You are never
  caught completely unaware by direct physical danger, allowing you to act
  normally during any **Surprise Round** (3.00 COMBAT).
source_doc: operator/features/1.08.SpecialFeatures
schema_version: v6.309
---
# Danger Sense

**Category**: Special Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Wisdom 1

## Description
A preternatural sixth sense or combat precognitive reflex (LAW-36) that prickles at the threshold of imminent peril.

## Mechanics & Benefit
You roll all **Surprise Checks** and checks or Reflex Saves made to avoid traps with **Advantage** (2d10 + 1d10, keep highest 2 dice). You are never caught completely unaware by direct physical danger, allowing you to act normally during any **Surprise Round** (3.00 COMBAT).
