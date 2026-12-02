---
id: ability-superb-reflexes
v6_id: feat_superb_reflexes
name: Superb Reflexes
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
prerequisites: 'Lightning Reflexes, Agility 2'
description: >-
  The character moves with a fluid, almost precognitive grace. They can weave
  through a hail of fire or debris with effortless speed.
benefit: |-
  You may roll all Active Reflex Checks and Saving Throws with Advantage.
   Usage:* Roll 2d10 with Advantage (+1d10 per net stack of Advantage, keeping the highest 2 dice; cancels Disadvantage stacks 1-for-1) when making an Active Reflex check or save.
effect: Roll Active Reflex checks and saves with Advantage (+1d10 keep highest 2)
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
  - target: Reflex
    type: save_advantage
    value: 1
    mode: inherent
    description: Advantage on Reflex Checks
keywords: >-
  superb reflexes, ability, special-feature, innate-talent, passive-prowess,
  superb
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You may roll all Active **Reflex Checks and Saving Throws** with
  **Advantage**.
    * *Usage:* Roll 2d10 with Advantage (+1d10 per net stack of Advantage, keeping the highest 2 dice; cancels Disadvantage stacks 1-for-1) when making an Active Reflex check or save.
rules: >-
  This does not replace the numerical bonus from *Lightning Reflexes*; you add
  your stacked *Lightning Reflexes* bonus directly to the kept two-die total on
  Active rolls.
source_doc: operator/features/1.08.AbilityFeatures
schema_version: v6.309
---
# Superb Reflexes

**Category**: Ability Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Lightning Reflexes, Agility 2

## Description
The character moves with a fluid, almost precognitive grace. They can weave through a hail of fire or debris with effortless speed.

## Mechanics & Benefit
You may roll all Active **Reflex Checks and Saving Throws** with **Advantage**.
  * *Usage:* Roll 2d10 with Advantage (+1d10 per net stack of Advantage, keeping the highest 2 dice; cancels Disadvantage stacks 1-for-1) when making an Active Reflex check or save.

## Special Rules
This does not replace the numerical bonus from *Lightning Reflexes*; you add your stacked *Lightning Reflexes* bonus directly to the kept two-die total on Active rolls.
