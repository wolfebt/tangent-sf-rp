---
id: trait-frenzy
name: Frenzy
trait_tier: Basic
trait_type: Species Trait
category: traits
costs:
  cp: 1
  bp: 1
description: >-
  Once per day, immediately upon taking Vitality or Health damage, may enter an
  adrenal frenzy for 1 minute (10 rounds): gains +2 Strength, +2 Stamina (+2
  Layer 5 Base Toughness, +2 0-Health Stability Points, and +4 Fortitude Save;
  zero Vitality/Health inflation), and -2 Defense.
modifiers:
  - target: attr-strength
    value: 2
    type: attribute
    mode: situational
    condition: During Frenzy
    description: +2 Strength during Frenzy
  - target: attr-stamina
    value: 2
    type: attribute
    mode: situational
    condition: During Frenzy
    description: +2 Stamina during Frenzy
  - target: defense-mod
    value: -2
    type: combat
    mode: situational
    condition: During Frenzy
    description: '-2 Defense during Frenzy'
ssot_name: Frenzy
classification: Physical
---
# Frenzy

**Category**: TRAITS  
**Tier**: Basic  
**Type**: Species Trait  
**CP Cost**: 1

## Description
Once per day, immediately upon taking Vitality or Health damage, may enter an adrenal frenzy for 1 minute (10 rounds): gains +2 Strength, +2 Stamina (+2 Layer 5 Base Toughness, +2 0-Health Stability Points, and +4 Fortitude Save; zero Vitality/Health inflation), and -2 Defense.

## Mechanics & Benefit
Once per day, immediately upon taking Vitality or Health damage, may enter an adrenal frenzy for 1 minute (10 rounds): gains +2 Strength, +2 Stamina (+2 Layer 5 Base Toughness, +2 0-Health Stability Points, and +4 Fortitude Save; zero Vitality/Health inflation), and -2 Defense.
