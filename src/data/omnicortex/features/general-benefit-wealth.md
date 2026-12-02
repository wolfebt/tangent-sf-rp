---
id: general-benefit-wealth
v6_id: feat_benefit_wealth
name: Benefit (Wealth)
category: features
feature_category: General
cp: 3
bp: 3
cost_bp: 3
cost_cp: 3
recommended_cp: 2
is_ranked: true
staged: true
max_rank: 5
is_multiple: false
multi: false
repeatable: true
acquisition_type: Staged
feature_mode: Staged
prerequisites: None
description: >-
  The character is independently affluent through equity holdings, family
  trusts, trade dividends, or liquid reserves.
benefit: Permanently increase your personal Wealth Score (WS) by +3 per rank (Ranked).
effect: >-
  Permanently increase personal Wealth Score (WS) by +3 per rank (EUFT Auto-Buy;
  0 party pooling)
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
  - target: Wealth
    type: wealth
    value: 3
    mode: inherent
    description: +3 Wealth Score
keywords: 'benefit (wealth), general, special-feature, substantial, personal, financial'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Permanently increase your personal **Wealth Score (WS)** by **+3 per rank**
  (**Ranked**).
rules: >-
  **Purpose:** Directly raises your EUFT **Auto-Buy threshold** (Item Crafting
  CR at or below Personal WS costs 0 liquid Credits) and shrinks your
  **Liquidity Gap** (Value[Item CR] - Value[Personal WS]) on capital purchases
  during Character Creation and campaign downtime (00.02 BASTION CORE FORMULAS &
  ERRATA ENGINE; squadmates may pool liquid Credits, never Wealth Scores).
source_doc: operator/features/1.08.GeneralFeatures
schema_version: v6.309
---
# Benefit (Wealth)

**Category**: General Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: None

## Description
The character is independently affluent through equity holdings, family trusts, trade dividends, or liquid reserves.

## Mechanics & Benefit
Permanently increase your personal **Wealth Score (WS)** by **+3 per rank** (**Ranked**).

## Special Rules
**Purpose:** Directly raises your EUFT **Auto-Buy threshold** (Item Crafting CR at or below Personal WS costs 0 liquid Credits) and shrinks your **Liquidity Gap** (Value[Item CR] - Value[Personal WS]) on capital purchases during Character Creation and campaign downtime (00.02 BASTION CORE FORMULAS & ERRATA ENGINE; squadmates may pool liquid Credits, never Wealth Scores).
