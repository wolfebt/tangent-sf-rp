---
id: special-analytical-sense
v6_id: feat_analytical_sense
name: Analytical Sense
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
prerequisites: 'Acute Sense (in the corresponding sense), Intellect 2'
description: >-
  The character's senses function like a handheld diagnostic sensor or forensic
  scanner (LAW-36). They do not merely see or smell; they analyze chemical
  compositions, structural stress points, and thermal gradients naturally.
benefit: >-
  When using your chosen Acute Sense, you gain specific, detailed scientific and
  forensic information. A scent does not register merely as "almond-like"; it
  registers as "Cyanide, distinct trace."
effect: >-
  Gain detailed forensic and scientific data from chosen Acute Sense; roll
  Alertness in place of Knowledge (Investigation) or Knowledge (Science)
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
  - target: Knowledge Science
    type: skill
    value: -44
    mode: penalty
    description: '-44 to Knowledge Science'
keywords: 'analytical sense, special, special-feature, analytical, feature:, specific'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  When using your chosen *Acute Sense*, you gain specific, detailed scientific
  and forensic information. A scent does not register merely as "almond-like";
  it registers as "Cyanide, distinct trace."


  Whenever direct sensory input is available through your chosen sense, you may
  roll **Alertness** (Default Perception per LAW-44) in place of **Knowledge
  (Investigation)** or **Knowledge (Science)** checks (1.07.Mental.Knowledge and
  1.07.Mental.Knowledge.N_T) to identify chemical substances, assess material
  integrity, or analyze physical clues.
source_doc: operator/features/1.08.SpecialFeatures
schema_version: v6.309
---
# Analytical Sense

**Category**: Special Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Acute Sense (in the corresponding sense), Intellect 2

## Description
The character's senses function like a handheld diagnostic sensor or forensic scanner (LAW-36). They do not merely see or smell; they analyze chemical compositions, structural stress points, and thermal gradients naturally.

## Mechanics & Benefit
When using your chosen *Acute Sense*, you gain specific, detailed scientific and forensic information. A scent does not register merely as "almond-like"; it registers as "Cyanide, distinct trace."

Whenever direct sensory input is available through your chosen sense, you may roll **Alertness** (Default Perception per LAW-44) in place of **Knowledge (Investigation)** or **Knowledge (Science)** checks (1.07.Mental.Knowledge and 1.07.Mental.Knowledge.N_T) to identify chemical substances, assess material integrity, or analyze physical clues.
