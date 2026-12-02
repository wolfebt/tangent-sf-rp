---
id: ability-indomitable-will
v6_id: feat_indomitable_will
name: Indomitable Will
category: features
feature_category: Ability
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
prerequisites: 'Iron Will, Wisdom 2'
description: >-
  The character's mind is an immovable object. Attempts to control or break
  their spirit are met with absolute defiance.
benefit: |-
  You may roll all Active Willpower Checks and Saving Throws with Advantage.
   Usage:* Roll 2d10 with Advantage (+1d10 per net stack of Advantage, keeping the highest 2 dice; cancels Disadvantage stacks 1-for-1) when making an Active Willpower check or save.
effect: Roll Active Willpower checks and saves with Advantage (+1d10 keep highest 2)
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
  - target: Will
    type: save_advantage
    value: 1
    mode: inherent
    description: Advantage on Will Checks
keywords: >-
  indomitable will, ability, special-feature, innate-talent, passive-prowess,
  indomitable
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You may roll all Active **Willpower Checks and Saving Throws** with
  **Advantage**.
    * *Usage:* Roll 2d10 with Advantage (+1d10 per net stack of Advantage, keeping the highest 2 dice; cancels Disadvantage stacks 1-for-1) when making an Active Willpower check or save.
rules: >-
  This does not replace the numerical bonus from *Iron Will*; you add your
  stacked *Iron Will* bonus directly to the kept two-die total on Active rolls.
source_doc: operator/features/1.08.AbilityFeatures
schema_version: v6.309
---
# Indomitable Will

**Category**: Ability Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Iron Will, Wisdom 2

## Description
The character's mind is an immovable object. Attempts to control or break their spirit are met with absolute defiance.

## Mechanics & Benefit
You may roll all Active **Willpower Checks and Saving Throws** with **Advantage**.
  * *Usage:* Roll 2d10 with Advantage (+1d10 per net stack of Advantage, keeping the highest 2 dice; cancels Disadvantage stacks 1-for-1) when making an Active Willpower check or save.

## Special Rules
This does not replace the numerical bonus from *Iron Will*; you add your stacked *Iron Will* bonus directly to the kept two-die total on Active rolls.
