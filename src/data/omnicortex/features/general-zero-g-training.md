---
id: general-zero-g-training
v6_id: feat_zero_g_training
name: Zero G Training
category: features
feature_category: General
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
prerequisites: Agility 1
description: >-
  The character is extensively drilled in microgravity maneuvering, magnetic
  boots, cold-gas thrusters, and three-dimensional orientation without space
  sickness or momentum drift.
benefit: >-
  You suffer 0 Disadvantage or microgravity check/Strike penalties when
  fighting, working, or maneuvering in Zero Gravity (0 G), and you gain a +2
  bonus to Acrobatics checks made in microgravity or freefall environments.
effect: >-
  0 Disadvantage or microgravity penalties in Zero-G; +2 Acrobatics when
  maneuvering in microgravity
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
  - target: physical-acrobatics
    type: skill
    value: 2
    mode: conditional
    isSituational: true
    condition: Operating in Zero Gravity
    description: +2 to Acrobatics when maneuvering in Zero-G; eliminates Zero-G penalties
keywords: 'zero g training, general, special-feature, trained, operate, microgravity'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You suffer **0 Disadvantage or microgravity check/Strike penalties** when
  fighting, working, or maneuvering in Zero Gravity (0 G), and you gain a **+2
  bonus** to *Acrobatics* checks made in microgravity or freefall environments.
source_doc: operator/features/1.08.GeneralFeatures.N_Z
schema_version: v6.309
---
# Zero G Training

**Category**: General Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Agility 1

## Description
The character is extensively drilled in microgravity maneuvering, magnetic boots, cold-gas thrusters, and three-dimensional orientation without space sickness or momentum drift.

## Mechanics & Benefit
You suffer **0 Disadvantage or microgravity check/Strike penalties** when fighting, working, or maneuvering in Zero Gravity (0 G), and you gain a **+2 bonus** to *Acrobatics* checks made in microgravity or freefall environments.
