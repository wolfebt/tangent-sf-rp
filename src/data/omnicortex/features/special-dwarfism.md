---
id: special-dwarfism
v6_id: feat_dwarfism
name: Dwarfism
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
prerequisites: Species Trait or Personal Flaw
description: >-
  The character is significantly smaller in stature and mass than the baseline
  average for their species.
benefit: >-
  Your Size Category decreases by one step (most commonly from Medium down to
  Small on the 14-tier scale table in 1.10 SCALING).
effect: >-
  Decrease Size by 1 step (Medium to Small: +2 Size Combat Mod to
  Defense/Strike, +4 Stealth, -2 STR / +2 AGI scale layer, -1ds weapon die step,
  x2/3 carry, -10 ft [-3 m] speed, -1 CR [x0.75] personal gear cost per 1.10
  SCALING & LAW-32)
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
    value: 1
    mode: inherent
    description: +1 Defense
  - target: Strike
    type: skill
    value: 1
    mode: inherent
    description: +1 to Strike
keywords: 'dwarfism, special, special-feature, significantly, smaller, average'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Your **Size Category** decreases by **one step** (most commonly from
  **Medium** down to **Small** on the 14-tier scale table in 1.10 SCALING).


  **Mechanics (1.10 SCALING & LAW-32):** Stepping down from Medium to Small
  applies the canonical Small scale modifiers: **+2 Size Combat Modifier** to
  **Defense** and **Strike**, **+4 Size Bonus** to **Stealth**, **-2 Strength /
  +2 Agility** scale adjustment (where not already baked into a fixed Species
  Package), **-1 weapon damage die step (-1ds)** on Small-scaled personal
  weaponry, reduced lifting/carrying capacity (**x2/3** Small carry multiplier;
  **0.5 Mounts / 5 Sockets** hangar/garaging displacement), **-10 ft (-3 m)**
  base ground movement speed (typically 20 ft / 6 m base Walk), and the **LAW-32
  -1 CR Offset (x0.75, -25% Credit Value)** on personal armor, garments, and
  Small-scaled gear for EUFT Credit (Cr) and Wealth Score (WS) cost
  determination.
source_doc: operator/features/1.08.SpecialFeatures
schema_version: v6.309
---
# Dwarfism

**Category**: Special Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Species Trait or Personal Flaw

## Description
The character is significantly smaller in stature and mass than the baseline average for their species.

## Mechanics & Benefit
Your **Size Category** decreases by **one step** (most commonly from **Medium** down to **Small** on the 14-tier scale table in 1.10 SCALING).

**Mechanics (1.10 SCALING & LAW-32):** Stepping down from Medium to Small applies the canonical Small scale modifiers: **+2 Size Combat Modifier** to **Defense** and **Strike**, **+4 Size Bonus** to **Stealth**, **-2 Strength / +2 Agility** scale adjustment (where not already baked into a fixed Species Package), **-1 weapon damage die step (-1ds)** on Small-scaled personal weaponry, reduced lifting/carrying capacity (**x2/3** Small carry multiplier; **0.5 Mounts / 5 Sockets** hangar/garaging displacement), **-10 ft (-3 m)** base ground movement speed (typically 20 ft / 6 m base Walk), and the **LAW-32 -1 CR Offset (x0.75, -25% Credit Value)** on personal armor, garments, and Small-scaled gear for EUFT Credit (Cr) and Wealth Score (WS) cost determination.
