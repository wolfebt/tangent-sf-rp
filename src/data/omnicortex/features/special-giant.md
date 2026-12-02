---
id: special-giant
v6_id: feat_giant
name: Giant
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
prerequisites: Species Trait
description: >-
  The character towers significantly above the baseline stature and mass of
  their species.
benefit: >-
  Your Size Category increases by one step (most commonly from Medium up to
  Large on the 14-tier scale table in 1.10 SCALING).
effect: >-
  Increase Size by 1 step (Medium to Large: +2 STR / -2 AGI scale layer, -2 Size
  Combat Mod to Defense/Strike, -4 Stealth, 10 ft [3 m] Natural Reach, x2 weapon
  dice & carry, 2 Mounts garaging per 1.10 SCALING)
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
  - target: defense-mod
    type: combat
    value: -1
    mode: inherent
    description: '-1 Defense'
  - target: Strength
    type: skill
    value: 2
    mode: inherent
    description: +2 to Strength
  - target: Increased Reach threat range
    type: skill
    value: 2
    mode: inherent
    description: +2 to Increased Reach threat range
  - target: Higher carrying capacity
    type: skill
    value: 2
    mode: inherent
    description: +2 to Higher carrying capacity
  - target: Stealth
    type: skill
    value: -4
    mode: penalty
    description: '-4 to Stealth'
keywords: 'giant, special, special-feature, significantly, larger, average'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Your **Size Category** increases by **one step** (most commonly from
  **Medium** up to **Large** on the 14-tier scale table in 1.10 SCALING).


  **Mechanics (1.10 SCALING):** Stepping up from Medium to Large applies the
  canonical Large scale modifiers: **+2 Strength / -2 Agility** scale adjustment
  (where not already baked into a fixed Species Package), **10 ft (3 m) Natural
  Reach** (expanded melee threat envelope), **x2** weapon damage dice and
  carrying capacity (**2 Mounts / 20 Sockets** hangar/garaging displacement),
  **-2 Size Combat Modifier** to **Defense** and **Strike**, and **-4 Size
  Penalty** to **Stealth**.
source_doc: operator/features/1.08.SpecialFeatures
schema_version: v6.309
---
# Giant

**Category**: Special Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Species Trait

## Description
The character towers significantly above the baseline stature and mass of their species.

## Mechanics & Benefit
Your **Size Category** increases by **one step** (most commonly from **Medium** up to **Large** on the 14-tier scale table in 1.10 SCALING).

**Mechanics (1.10 SCALING):** Stepping up from Medium to Large applies the canonical Large scale modifiers: **+2 Strength / -2 Agility** scale adjustment (where not already baked into a fixed Species Package), **10 ft (3 m) Natural Reach** (expanded melee threat envelope), **x2** weapon damage dice and carrying capacity (**2 Mounts / 20 Sockets** hangar/garaging displacement), **-2 Size Combat Modifier** to **Defense** and **Strike**, and **-4 Size Penalty** to **Stealth**.
