---
id: ability-incredible-fortitude
v6_id: feat_incredible_fortitude
name: Incredible Fortitude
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
prerequisites: 'Great Fortitude, Stamina 2'
description: >-
  The character's physical resilience is legendary. When subjected to physical
  stress that would cripple a normal being, they find a reserve of strength to
  persevere.
benefit: |-
  You may roll all Active Fortitude Checks and Saving Throws with Advantage.
   Usage:* Roll 2d10 with Advantage (+1d10 per net stack of Advantage, keeping the highest 2 dice; cancels Disadvantage stacks 1-for-1) when making an Active Fortitude check or save.
effect: Roll Active Fortitude checks and saves with Advantage (+1d10 keep highest 2)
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
  - target: Fortitude
    type: save_advantage
    value: 1
    mode: inherent
    description: Advantage on Fortitude Checks
keywords: >-
  incredible fortitude, ability, special-feature, innate-talent,
  passive-prowess, incredible
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You may roll all Active **Fortitude Checks and Saving Throws** with
  **Advantage**.
    * *Usage:* Roll 2d10 with Advantage (+1d10 per net stack of Advantage, keeping the highest 2 dice; cancels Disadvantage stacks 1-for-1) when making an Active Fortitude check or save.
rules: >-
  This does not replace the numerical bonus from *Great Fortitude*; you add your
  stacked *Great Fortitude* bonus directly to the kept two-die total on Active
  rolls (static Passive Fortitude CR retains the numerical *Great Fortitude*
  bonus without Advantage dice).
source_doc: operator/features/1.08.AbilityFeatures
schema_version: v6.309
---
# Incredible Fortitude

**Category**: Ability Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Great Fortitude, Stamina 2

## Description
The character's physical resilience is legendary. When subjected to physical stress that would cripple a normal being, they find a reserve of strength to persevere.

## Mechanics & Benefit
You may roll all Active **Fortitude Checks and Saving Throws** with **Advantage**.
  * *Usage:* Roll 2d10 with Advantage (+1d10 per net stack of Advantage, keeping the highest 2 dice; cancels Disadvantage stacks 1-for-1) when making an Active Fortitude check or save.

## Special Rules
This does not replace the numerical bonus from *Great Fortitude*; you add your stacked *Great Fortitude* bonus directly to the kept two-die total on Active rolls (static Passive Fortitude CR retains the numerical *Great Fortitude* bonus without Advantage dice).
