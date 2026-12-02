---
id: karma-seize-initiative
v6_id: feat_seize_initiative
name: Seize Initiative
category: features
feature_category: Karma
cp: 3
bp: 3
cost_bp: 3
cost_cp: 3
recommended_cp: 2
is_ranked: false
staged: false
is_multiple: true
multi: true
repeatable: true
acquisition_type: Multiple
feature_mode: Multiple
prerequisites: None
description: >-
  The character reacts with blazing speed when violence and chaos erupt, moving
  in the split-second before adversaries can blink or even register the threat.
benefit: >-
  You automatically act First in the Initiative order (3.00 COMBAT) for the
  encounter, regardless of your Agility modifier or what any other combatant
  rolls.
   Conflict & Tie-Breaker Hierarchy: If multiple combatants (allies or enemies) spend 1 KP on Seize Initiative in the same encounter, all Seize Initiative users act at the very top of the order ahead of normal combatants, sorted among themselves first by highest permanent Agility score, second by highest total Initiative Modifier (including LAW-29 Quick / Quicker / Quickest* bonuses in 1.08.GeneralFeatures.N_Z Q-213), and third—if still tied—by an opposed 2d10 tie-breaker roll-off.
effect: >-
  Spend 1 KP before Initiative dice are rolled to automatically act first in the
  combat order (ties broken by Agility Score, then total Initiative Modifier,
  then opposed 2d10 roll-off)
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
  - target: Karma
    type: karma
    value: 1
    mode: inherent
    description: +1 to Karma Pool
keywords: 'seize initiative, karma, special-feature, reacts, blazing, erupts'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You automatically act **First** in the Initiative order (3.00 COMBAT) for the
  encounter, regardless of your Agility modifier or what any other combatant
  rolls.
    * **Conflict & Tie-Breaker Hierarchy:** If multiple combatants (allies or enemies) spend 1 KP on *Seize Initiative* in the same encounter, all *Seize Initiative* users act at the very top of the order ahead of normal combatants, sorted among themselves first by highest permanent **Agility** score, second by highest total **Initiative Modifier** (including **LAW-29** *Quick* / *Quicker* / *Quickest* bonuses in 1.08.GeneralFeatures.N_Z Q-213), and third—if still tied—by an opposed **2d10** tie-breaker roll-off.
rules: >-
  **Activation Cost:** Spend **1 Karma Point (1 KP)** at the very start of
  combat, strictly before Initiative dice are rolled.
source_doc: operator/features/1.08.KarmaFeatures
schema_version: v6.309
---
# Seize Initiative

**Category**: Karma Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: None

## Description
The character reacts with blazing speed when violence and chaos erupt, moving in the split-second before adversaries can blink or even register the threat.

## Mechanics & Benefit
You automatically act **First** in the Initiative order (3.00 COMBAT) for the encounter, regardless of your Agility modifier or what any other combatant rolls.
  * **Conflict & Tie-Breaker Hierarchy:** If multiple combatants (allies or enemies) spend 1 KP on *Seize Initiative* in the same encounter, all *Seize Initiative* users act at the very top of the order ahead of normal combatants, sorted among themselves first by highest permanent **Agility** score, second by highest total **Initiative Modifier** (including **LAW-29** *Quick* / *Quicker* / *Quickest* bonuses in 1.08.GeneralFeatures.N_Z Q-213), and third—if still tied—by an opposed **2d10** tie-breaker roll-off.

## Special Rules
**Activation Cost:** Spend **1 Karma Point (1 KP)** at the very start of combat, strictly before Initiative dice are rolled.
