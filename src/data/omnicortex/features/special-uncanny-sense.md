---
id: special-uncanny-sense
v6_id: feat_uncanny_sense
name: Uncanny Sense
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
prerequisites: Acute Sense (in the corresponding sense)
description: >-
  The character's senses are so razor-sharp that they verge on precognition. It
  is nearly impossible to hide from them within that sensory spectrum.
benefit: >-
  You roll all Alertness checks utilizing the chosen sense with Advantage (2d10
  + 1d10, keep highest 2 dice; stacks with the +2 bonus from Acute Sense).
effect: >-
  Roll all Alertness checks utilizing the chosen sense with Advantage (2d10 +
  1d10 keep highest 2)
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
  - target: mental-general-alertness
    type: check_advantage
    value: 1
    mode: conditional
    isSituational: true
    condition: Checks relying on chosen acute sense
    description: >-
      Advantage on Awareness checks relying on chosen sense (Roll 3d10, take
      best 2)
keywords: 'uncanny sense, special, special-feature, uncanny, feature:, awareness'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You roll all **Alertness** checks utilizing the chosen sense with
  **Advantage** (2d10 + 1d10, keep highest 2 dice; stacks with the +2 bonus from
  *Acute Sense*).
source_doc: operator/features/1.08.SpecialFeatures
schema_version: v6.309
---
# Uncanny Sense

**Category**: Special Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Acute Sense (in the corresponding sense)

## Description
The character's senses are so razor-sharp that they verge on precognition. It is nearly impossible to hide from them within that sensory spectrum.

## Mechanics & Benefit
You roll all **Alertness** checks utilizing the chosen sense with **Advantage** (2d10 + 1d10, keep highest 2 dice; stacks with the +2 bonus from *Acute Sense*).
