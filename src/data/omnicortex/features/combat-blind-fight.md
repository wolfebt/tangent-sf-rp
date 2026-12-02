---
id: combat-blind-fight
v6_id: feat_blind_fight
name: Blind-Fight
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
prerequisites: Alertness 1
description: >-
  The character has learned to fight using auditory cues, air pressure shifts,
  and spatial instinct, allowing them to engage unseen enemies cleanly.
benefit: >-
  When attacking a target that is concealed, invisible, or obscured (such as
  darkness, smoke, or heavy fog), you roll your Strike check with Advantage
  (+1d10 per net stack, keeping the highest 2 dice) to counter the concealment
  penalty or miss chance normally imposed by poor visibility.
effect: >-
  Roll Strike with Advantage (+1d10 keep highest 2) vs. concealed foes; retain
  Agility to Defense vs. invisible melee foes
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
    type: check_advantage
    value: 1
    mode: inherent
    description: Advantage on Strike Checks
keywords: 'blind-fight, combat, special-feature, combat-maneuver, tactical-edge, learned'
negative_keywords: 'pacifist, feeble, untrained-civilian'
mechanic: >-
  When attacking a target that is concealed, invisible, or obscured (such as
  darkness, smoke, or heavy fog), you roll your Strike check with **Advantage**
  (+1d10 per net stack, keeping the highest 2 dice) to counter the concealment
  penalty or miss chance normally imposed by poor visibility.
rules: >-
  You do not lose your Agility bonus to Defense when attacked in melee by an
  invisible assailant.
source_doc: operator/features/1.08.CombatFeatures
schema_version: v6.309
---
# Blind-Fight

**Category**: Combat Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Alertness 1

## Description
The character has learned to fight using auditory cues, air pressure shifts, and spatial instinct, allowing them to engage unseen enemies cleanly.

## Mechanics & Benefit
When attacking a target that is concealed, invisible, or obscured (such as darkness, smoke, or heavy fog), you roll your Strike check with **Advantage** (+1d10 per net stack, keeping the highest 2 dice) to counter the concealment penalty or miss chance normally imposed by poor visibility.

## Special Rules
You do not lose your Agility bonus to Defense when attacked in melee by an invisible assailant.
