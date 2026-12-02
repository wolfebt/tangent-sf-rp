---
id: general-diehard
v6_id: feat_diehard
name: Diehard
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
prerequisites: Endurance
description: >-
  Through sheer grit and physiological stubbornness, the character refuses to
  collapse at the threshold of clinical death.
benefit: >-
  Under LAW-10 Mortality State Rules (1.01.RestAndDying Q-013), whenever your
  Health is reduced to 0 (entering the Mortality State / Death's Door with
  Stability Points = STA + 5, provided a single massive blow did not deal
  overflow damage equal to or exceeding your Stamina score to cause instant
  death), you automatically Stabilize and do not lose 1 Stability Point per turn
  from bleeding out. Furthermore, instead of falling Unconscious, you remain
  conscious and may execute one Single-Action or one 1x Base Movement Speed
  action per round (LAW-48) while at 0 Health; however, performing a strenuous
  attack, metaphysical invocation, or taking additional lethal damage while at 0
  Health immediately deducts 1 Stability Point (killing you if Stability Points
  reach 0).
effect: >-
  Auto-stabilize at 0 Health (LAW-10 Stability = STA + 5); remain conscious and
  take 1 Single-Action or 1x move/round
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
  - target: Stability
    type: combat
    value: 1
    mode: inherent
    description: +1 Stability
keywords: 'diehard, general, special-feature, feature:, automatically, stabilize'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Under **LAW-10 Mortality State Rules** (1.01.RestAndDying Q-013), whenever
  your **Health is reduced to 0** (entering the Mortality State / Death's Door
  with Stability Points = STA + 5, provided a single massive blow did not deal
  overflow damage equal to or exceeding your Stamina score to cause instant
  death), you **automatically Stabilize** and do not lose 1 Stability Point per
  turn from bleeding out. Furthermore, instead of falling Unconscious, you
  remain **conscious** and may execute **one Single-Action or one 1x Base
  Movement Speed action per round** (LAW-48) while at 0 Health; however,
  performing a strenuous attack, metaphysical invocation, or taking additional
  lethal damage while at 0 Health immediately deducts **1 Stability Point**
  (killing you if Stability Points reach 0).
source_doc: operator/features/1.08.GeneralFeatures
schema_version: v6.309
---
# Diehard

**Category**: General Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Endurance

## Description
Through sheer grit and physiological stubbornness, the character refuses to collapse at the threshold of clinical death.

## Mechanics & Benefit
Under **LAW-10 Mortality State Rules** (1.01.RestAndDying Q-013), whenever your **Health is reduced to 0** (entering the Mortality State / Death's Door with Stability Points = STA + 5, provided a single massive blow did not deal overflow damage equal to or exceeding your Stamina score to cause instant death), you **automatically Stabilize** and do not lose 1 Stability Point per turn from bleeding out. Furthermore, instead of falling Unconscious, you remain **conscious** and may execute **one Single-Action or one 1x Base Movement Speed action per round** (LAW-48) while at 0 Health; however, performing a strenuous attack, metaphysical invocation, or taking additional lethal damage while at 0 Health immediately deducts **1 Stability Point** (killing you if Stability Points reach 0).
