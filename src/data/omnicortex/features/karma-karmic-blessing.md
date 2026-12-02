---
id: karma-karmic-blessing
v6_id: feat_karmic_blessing
name: Karmic Blessing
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
  The character has a larger, grander destiny than most—fate has earmarked them
  and stockpiled deeper reserves of probability-warping luck and fortune for
  them to use.
benefit: |-
  Permanently increase your Maximum Karma Pool by +2 Karma Points (+2 Max KP).
   Baseline Context: Operators begin play with a default Maximum Karma Pool of 3 KP (1.01.Karma Q-011); purchasing Karmic Blessing once raises that cap to 5 KP (immediately unlocking 4+ Max KP prerequisites such as Charmed), alongside any +1 Max KP Sociological Background Traits (Versatility, Guile, Critical Thinking, Risk-Taking, Self-Sufficiency*).
effect: >-
  Permanently increase Maximum Karma Pool by +2 KP per purchase (capped at Base
  3 + max[0, Sum of All 6 Permanent Attribute Scores], minimum 5 KP ceiling on
  first purchase per LAW-19)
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
    value: 2
    mode: inherent
    description: +2 to Karma Pool
keywords: 'karmic blessing, karma, special-feature, larger, destiny, stockpiled'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Permanently increase your **Maximum Karma Pool** by **+2 Karma Points (+2 Max
  KP)**.
    * **Baseline Context:** Operators begin play with a default Maximum Karma Pool of **3 KP** (1.01.Karma Q-011); purchasing *Karmic Blessing* once raises that cap to **5 KP** (immediately unlocking 4+ Max KP prerequisites such as *Charmed*), alongside any +1 Max KP Sociological Background Traits (*Versatility*, *Guile*, *Critical Thinking*, *Risk-Taking*, *Self-Sufficiency*).
rules: >-
  **Ceiling Limit (LAW-19 Zero-Centered Attribute Sum Cap):** Feature purchases
  of *Karmic Blessing* can never raise your Maximum Karma Pool above **Base 3 +
  max(0, Sum of All 6 Permanent Attribute Scores)** (with a guaranteed minimum
  ceiling of **5 KP** on the first purchase so zero-sum +0 baseline characters
  still gain full benefit; see 1.01.Attributes Q-008 and 1.01.Karma Q-011)—a
  high mythic ceiling rarely reached outside high-tier campaigns.


  This feature is **Multiple**; you may purchase *Karmic Blessing* multiple
  times (3 CP Standard, or 2 CP Recommended such as Baseline Human Karma Feature
  access under LAW-31), adding +2 Maximum KP each time up to your **LAW-19**
  ceiling. All KP resets at session start rather than via rest.
source_doc: operator/features/1.08.KarmaFeatures
schema_version: v6.309
---
# Karmic Blessing

**Category**: Karma Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: None

## Description
The character has a larger, grander destiny than most—fate has earmarked them and stockpiled deeper reserves of probability-warping luck and fortune for them to use.

## Mechanics & Benefit
Permanently increase your **Maximum Karma Pool** by **+2 Karma Points (+2 Max KP)**.
  * **Baseline Context:** Operators begin play with a default Maximum Karma Pool of **3 KP** (1.01.Karma Q-011); purchasing *Karmic Blessing* once raises that cap to **5 KP** (immediately unlocking 4+ Max KP prerequisites such as *Charmed*), alongside any +1 Max KP Sociological Background Traits (*Versatility*, *Guile*, *Critical Thinking*, *Risk-Taking*, *Self-Sufficiency*).

## Special Rules
**Ceiling Limit (LAW-19 Zero-Centered Attribute Sum Cap):** Feature purchases of *Karmic Blessing* can never raise your Maximum Karma Pool above **Base 3 + max(0, Sum of All 6 Permanent Attribute Scores)** (with a guaranteed minimum ceiling of **5 KP** on the first purchase so zero-sum +0 baseline characters still gain full benefit; see 1.01.Attributes Q-008 and 1.01.Karma Q-011)—a high mythic ceiling rarely reached outside high-tier campaigns.

This feature is **Multiple**; you may purchase *Karmic Blessing* multiple times (3 CP Standard, or 2 CP Recommended such as Baseline Human Karma Feature access under LAW-31), adding +2 Maximum KP each time up to your **LAW-19** ceiling. All KP resets at session start rather than via rest.
