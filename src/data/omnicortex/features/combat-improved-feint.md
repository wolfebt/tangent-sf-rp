---
id: combat-improved-feint
v6_id: feat_improved_feint
name: Improved Feint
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
prerequisites: 'Combat Expertise, Bluff 1'
description: >-
  The character is a master of combat misdirection, capable of selling a false
  line of attack faster than the defender's eye can track.
benefit: >-
  Once per round during combat, you may weave a Combat Feint (2d10 + Bluff Rank
  + CHA vs. the higher of target Active/Passive Insight [WIS + Insight Rank +
  INT Mod] or target Defense; Defender Wins Ties per LAW-06 and LAW-44)
  seamlessly into your attack sequence without consuming an action slot or
  advancing the -5 successive-action penalty on the LAW-45 7-action line
  (normally, feinting counts as its own separate action along the successive
  penalty line).
effect: >-
  Weave a combat Feint (Bluff vs. Insight or Defense) seamlessly before a strike
  without consuming an action slot or imposing a -5 step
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
  - target: Successive-
    type: skill
    value: -5
    mode: penalty
    description: '-5 to Successive-'
keywords: >-
  improved feint, combat, special-feature, combat-maneuver, tactical-edge,
  improved
negative_keywords: 'pacifist, feeble, untrained-civilian'
mechanic: >-
  Once per round during combat, you may weave a **Combat Feint** (2d10 + Bluff
  Rank + CHA vs. the higher of target Active/Passive *Insight* [WIS + Insight
  Rank + INT Mod] or target *Defense*; Defender Wins Ties per LAW-06 and LAW-44)
  seamlessly into your attack sequence **without consuming an action slot or
  advancing the -5 successive-action penalty** on the LAW-45 7-action line
  (normally, feinting counts as its own separate action along the successive
  penalty line).
rules: >-
  **Purpose:** Allows you to Feint—stripping the target's positive Agility bonus
  to Defense against your next strike—and still execute your primary strike at
  +0 (plus any eligible follow-up iterative strikes) in the very same round.
source_doc: operator/features/1.08.CombatFeatures
schema_version: v6.309
---
# Improved Feint

**Category**: Combat Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Combat Expertise, Bluff 1

## Description
The character is a master of combat misdirection, capable of selling a false line of attack faster than the defender's eye can track.

## Mechanics & Benefit
Once per round during combat, you may weave a **Combat Feint** (2d10 + Bluff Rank + CHA vs. the higher of target Active/Passive *Insight* [WIS + Insight Rank + INT Mod] or target *Defense*; Defender Wins Ties per LAW-06 and LAW-44) seamlessly into your attack sequence **without consuming an action slot or advancing the -5 successive-action penalty** on the LAW-45 7-action line (normally, feinting counts as its own separate action along the successive penalty line).

## Special Rules
**Purpose:** Allows you to Feint—stripping the target's positive Agility bonus to Defense against your next strike—and still execute your primary strike at +0 (plus any eligible follow-up iterative strikes) in the very same round.
