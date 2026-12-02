---
id: skill-meticulous
v6_id: feat_meticulous
name: Meticulous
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
prerequisites: None
description: >-
  The character is exceptionally thorough; when they take their time, they
  rarely fail.
benefit: >-
  The bonus gained from taking extra time on a skill check
  (1.07.Mechanics.TimeAndFocus Q-193) is improved by +1 per step.
   * Mechanics (4-Step Meticulous Progression): For every +50% time added to a non-rushed task, you gain a +3 Bonus (instead of the standard +2). Across all four canonical Meticulous time-extension steps in 1.07.Mechanics.TimeAndFocus, this scales cleanly as +3 at +50% time (1.5x duration), +6 at +100% time (2x duration), +9 at +150% time (2.5x duration), and +12 maximum at +200% time (3x duration) (compared to the baseline +2 / +4 / +6 / +8 cap).
effect: >-
  Meticulous skill time bonuses increase by +1 per step across all 4 steps (+3 /
  +6 / +9 / +12 at +50% to +200% time per Q-193)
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
  - target: All Skills
    type: time_modifier
    value: 1
    mode: conditional
    isSituational: true
    condition: Extra time invested
    description: +1 additional bonus per time stage invested in Meticulous Work
keywords: 'meticulous, skill, special-feature, exceptionally, thorough, rarely'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  The bonus gained from taking extra time on a skill check
  (1.07.Mechanics.TimeAndFocus Q-193) is improved by +1 per step.
    * **Mechanics (4-Step Meticulous Progression):** For every **+50% time** added to a non-rushed task, you gain a **+3 Bonus** (instead of the standard +2). Across all four canonical Meticulous time-extension steps in 1.07.Mechanics.TimeAndFocus, this scales cleanly as **+3 at +50% time (1.5x duration)**, **+6 at +100% time (2x duration)**, **+9 at +150% time (2.5x duration)**, and **+12 maximum at +200% time (3x duration)** (compared to the baseline +2 / +4 / +6 / +8 cap).
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Meticulous

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: None

## Description
The character is exceptionally thorough; when they take their time, they rarely fail.

## Mechanics & Benefit
The bonus gained from taking extra time on a skill check (1.07.Mechanics.TimeAndFocus Q-193) is improved by +1 per step.
  * **Mechanics (4-Step Meticulous Progression):** For every **+50% time** added to a non-rushed task, you gain a **+3 Bonus** (instead of the standard +2). Across all four canonical Meticulous time-extension steps in 1.07.Mechanics.TimeAndFocus, this scales cleanly as **+3 at +50% time (1.5x duration)**, **+6 at +100% time (2x duration)**, **+9 at +150% time (2.5x duration)**, and **+12 maximum at +200% time (3x duration)** (compared to the baseline +2 / +4 / +6 / +8 cap).
