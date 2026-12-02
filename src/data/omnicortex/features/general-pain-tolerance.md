---
id: general-pain-tolerance
v6_id: feat_pain_tolerance
name: Pain Tolerance
category: features
feature_category: General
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
prerequisites: 'Tough, Stamina 2'
description: >-
  The character continues operating cleanly through physical agony that would
  incapacitate lesser operatives.
benefit: >-
  You roll all Stun Resistance Checks (Fortitude or Willpower stun saves) with
  Advantage (+1d10 keeping the highest 2 dice), and you suffer 0 negative check
  or Strike penalty modifiers from being wounded or Fatigued (though you still
  record Vitality/Health damage and Fatigue movement limits normally unless also
  holding Extreme Endurance). Unlocks Nociceptor Dampening.
effect: >-
  Roll Stun Resistance Checks with Advantage; ignore wound and fatigue
  check/attack penalties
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
  - target: Stun
    type: save_advantage
    value: 1
    mode: inherent
    description: Make Stun checks at Advantage (3d10 keep 2 highest)
keywords: 'pain tolerance, general, special-feature, tolerance, feature:, advantage'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You roll all **Stun Resistance Checks** (Fortitude or Willpower stun saves)
  with **Advantage** (+1d10 keeping the highest 2 dice), and you suffer **0
  negative check or Strike penalty modifiers** from being wounded or Fatigued
  (though you still record Vitality/Health damage and Fatigue movement limits
  normally unless also holding *Extreme Endurance*). Unlocks *Nociceptor
  Dampening*.
source_doc: operator/features/1.08.GeneralFeatures.N_Z
schema_version: v6.309
---
# Pain Tolerance

**Category**: General Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Tough, Stamina 2

## Description
The character continues operating cleanly through physical agony that would incapacitate lesser operatives.

## Mechanics & Benefit
You roll all **Stun Resistance Checks** (Fortitude or Willpower stun saves) with **Advantage** (+1d10 keeping the highest 2 dice), and you suffer **0 negative check or Strike penalty modifiers** from being wounded or Fatigued (though you still record Vitality/Health damage and Fatigue movement limits normally unless also holding *Extreme Endurance*). Unlocks *Nociceptor Dampening*.
