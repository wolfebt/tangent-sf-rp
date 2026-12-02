---
id: ability-mighty-surge
v6_id: feat_mighty_surge
name: Mighty Surge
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
prerequisites: 'Potent Might, Strength 2'
description: >-
  In moments of intense physical exertion, the character can summon a surge of
  adrenaline to perform feats of herculean power.
benefit: |-
  You may roll all Active Might Checks and Saving Throws with Advantage.
   Usage:* Roll 2d10 with Advantage (+1d10 per net stack of Advantage, keeping the highest 2 dice; cancels Disadvantage stacks 1-for-1) when testing raw Strength via Might against an obstacle or physical containment effect.
effect: Roll Active Might checks and saves with Advantage (+1d10 keep highest 2)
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
  - target: Might
    type: check_advantage
    value: 1
    mode: inherent
    description: Advantage on Might Checks
keywords: 'mighty surge, ability, special-feature, innate-talent, passive-prowess, mighty'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: |-
  You may roll all Active **Might Checks and Saving Throws** with **Advantage**.
    * *Usage:* Roll 2d10 with Advantage (+1d10 per net stack of Advantage, keeping the highest 2 dice; cancels Disadvantage stacks 1-for-1) when testing raw Strength via Might against an obstacle or physical containment effect.
rules: >-
  This does not replace the numerical bonus from *Potent Might*; you add your
  stacked *Potent Might* bonus directly to the kept two-die total on Active
  rolls.
source_doc: operator/features/1.08.AbilityFeatures
schema_version: v6.309
---
# Mighty Surge

**Category**: Ability Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Potent Might, Strength 2

## Description
In moments of intense physical exertion, the character can summon a surge of adrenaline to perform feats of herculean power.

## Mechanics & Benefit
You may roll all Active **Might Checks and Saving Throws** with **Advantage**.
  * *Usage:* Roll 2d10 with Advantage (+1d10 per net stack of Advantage, keeping the highest 2 dice; cancels Disadvantage stacks 1-for-1) when testing raw Strength via Might against an obstacle or physical containment effect.

## Special Rules
This does not replace the numerical bonus from *Potent Might*; you add your stacked *Potent Might* bonus directly to the kept two-die total on Active rolls.
