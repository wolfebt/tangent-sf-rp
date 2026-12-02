---
id: general-synesthetic-savant
v6_id: feat_synesthetic_savant
name: Synesthetic Savant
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
prerequisites: Intellect 2
description: >-
  Profound cross-modal sensory wiring (such as perceiving numerical primes and
  cipher patterns as distinct three-dimensional colors and textures) creates an
  effortless, involuntary mnemonic lattice.
benefit: >-
  Roll all Memory recall, Knowledge retrieval, and cryptography checks with
  Advantage (+1d10 keeping the highest 2 dice), and gain a +2 bonus on
  Reason/Willpower saves to disbelieve visual Illusion effects due to
  cross-sensory anomaly detection.
effect: >-
  Advantage on Memory recall, Knowledge retrieval, and cryptography; +2 on saves
  to disbelieve visual Illusions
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
  - target: Memory
    type: check_advantage
    value: 1
    mode: inherent
    description: Advantage on Memory Checks
  - target: Disbelieve fake stimuli
    type: skill
    value: 2
    mode: inherent
    description: +2 to Disbelieve fake stimuli
keywords: >-
  synesthetic savant, general, special-feature, experiences, profound,
  cross-modal
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Roll all **Memory recall**, **Knowledge retrieval**, and **cryptography**
  checks with **Advantage** (+1d10 keeping the highest 2 dice), and gain a **+2
  bonus** on Reason/Willpower saves to disbelieve visual *Illusion* effects due
  to cross-sensory anomaly detection.
source_doc: operator/features/1.08.GeneralFeatures.N_Z
schema_version: v6.309
---
# Synesthetic Savant

**Category**: General Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Intellect 2

## Description
Profound cross-modal sensory wiring (such as perceiving numerical primes and cipher patterns as distinct three-dimensional colors and textures) creates an effortless, involuntary mnemonic lattice.

## Mechanics & Benefit
Roll all **Memory recall**, **Knowledge retrieval**, and **cryptography** checks with **Advantage** (+1d10 keeping the highest 2 dice), and gain a **+2 bonus** on Reason/Willpower saves to disbelieve visual *Illusion* effects due to cross-sensory anomaly detection.
