---
id: skill-artificer
v6_id: feat_artificer
name: Artificer
category: features
feature_category: Skill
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
prerequisites: >-
  Attune 11, Any Discipline Focus Skill 11, Any Crafting Vocation 11 (Vocation
  [Artificer], Vocation [Engineer], Vocation [Armorer], Vocation [Weaponsmith],
  or Vocation [Alchemist] in 1.07.Mental.Vocation).
description: >-
  The character combines precision engineering with metaphysical channeling,
  capable of creating and forging relics and hybrid items that blur the line
  between technology and magic or psionics.
benefit: >-
  All Metacrafting and Prototyping checks made to design, imprint, or fabricate
  magical, psionic, or Meta-Tech items (99.Metaphysics.MetaTechMatrix) are
  rolled with Advantage (2d10 + 1d10 keep highest 2).
   * Mechanics (EUFT & LAW-20 Essence Imbuement): Drastically reduces the risk of ruining or wasting expensive 50% pristine EUFT feedstock, rare reagents, or exotic alloys (2.00.CraftingAndValuation) when enchanting or prototyping high-CR UDU Socket/Mount artifacts. In accordance with LAW-20, imbuing Invocations into Meta-Tech matrices draws strictly upon the artificer's Essence Pool (0 Karma Points ever spent on Metaphysics).
effect: >-
  Metacrafting and Prototyping checks (Vocation [Artificer / Engineer / Armorer
  / Weaponsmith / Alchemist]) made with Advantage (LAW-20 Essence imbuement)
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
  - target: mental-vocations-artificer
    type: check_advantage
    value: 1
    mode: conditional
    isSituational: true
    condition: Metacrafting and prototyping items
    description: 'Advantage on Metacrafting and Prototyping checks (Roll 3d10, take best 2)'
keywords: 'artificer, skill, special-feature, combines, engineering, metaphysics'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  All **Metacrafting** and **Prototyping** checks made to design, imprint, or
  fabricate magical, psionic, or Meta-Tech items (99.Metaphysics.MetaTechMatrix)
  are rolled with **Advantage** (2d10 + 1d10 keep highest 2).
    * **Mechanics (EUFT & LAW-20 Essence Imbuement):** Drastically reduces the risk of ruining or wasting expensive 50% pristine EUFT feedstock, rare reagents, or exotic alloys (2.00.CraftingAndValuation) when enchanting or prototyping high-CR UDU Socket/Mount artifacts. In accordance with **LAW-20**, imbuing Invocations into Meta-Tech matrices draws strictly upon the artificer's **Essence Pool** (**0 Karma Points** ever spent on Metaphysics).
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Artificer

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Attune 11, Any Discipline Focus Skill 11, Any Crafting Vocation 11 (Vocation [Artificer], Vocation [Engineer], Vocation [Armorer], Vocation [Weaponsmith], or Vocation [Alchemist] in 1.07.Mental.Vocation).

## Description
The character combines precision engineering with metaphysical channeling, capable of creating and forging relics and hybrid items that blur the line between technology and magic or psionics.

## Mechanics & Benefit
All **Metacrafting** and **Prototyping** checks made to design, imprint, or fabricate magical, psionic, or Meta-Tech items (99.Metaphysics.MetaTechMatrix) are rolled with **Advantage** (2d10 + 1d10 keep highest 2).
  * **Mechanics (EUFT & LAW-20 Essence Imbuement):** Drastically reduces the risk of ruining or wasting expensive 50% pristine EUFT feedstock, rare reagents, or exotic alloys (2.00.CraftingAndValuation) when enchanting or prototyping high-CR UDU Socket/Mount artifacts. In accordance with **LAW-20**, imbuing Invocations into Meta-Tech matrices draws strictly upon the artificer's **Essence Pool** (**0 Karma Points** ever spent on Metaphysics).
