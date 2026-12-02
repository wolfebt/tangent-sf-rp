---
id: general-coordinated-assist
v6_id: feat_coordinated_assist
name: Coordinated Assist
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
prerequisites: Permanent Intellect 1
description: >-
  The character is a natural squad tactician and force multiplier, adept at
  setting up allies for decisive execution.
benefit: >-
  Whenever you assist an ally via Aid Another / Active Skill Synergy (rolling
  your supporting skill vs. CR 10 to grant +1 per 5 points over CR 10, or +2
  base Aid Another per LAW-16 in 1.07.Mechanics.SynergyAndAdvantage Q-192), you
  grant an additional +1 bonus per rank on top of the normal synergy bonus to
  your ally's check.
effect: >-
  +1 additional bonus per rank (up to permanent INT) on Aid Another / LAW-16
  Skill Synergy checks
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
  - target: Skill Synergy
    type: synergy
    value: 1
    mode: conditional
    isSituational: true
    condition: Aid Another actions
    description: +1 bonus to ally check when assisting via Skill Synergy
keywords: 'coordinated assist, general, special-feature, natural, player, leader'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Whenever you assist an ally via **Aid Another / Active Skill Synergy**
  (rolling your supporting skill vs. CR 10 to grant +1 per 5 points over CR 10,
  or +2 base Aid Another per LAW-16 in 1.07.Mechanics.SynergyAndAdvantage
  Q-192), you grant an **additional +1 bonus per rank** on top of the normal
  synergy bonus to your ally's check.
rules: >-
  **Special (Ranked (Intellect)):** May be purchased up to a maximum rank equal
  to your permanent Intellect score (Rank 1 adds +1 extra, Rank 2 adds +2 extra,
  Rank 3 adds +3 extra, up to your permanent Intellect score).
source_doc: operator/features/1.08.GeneralFeatures
schema_version: v6.309
---
# Coordinated Assist

**Category**: General Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Permanent Intellect 1

## Description
The character is a natural squad tactician and force multiplier, adept at setting up allies for decisive execution.

## Mechanics & Benefit
Whenever you assist an ally via **Aid Another / Active Skill Synergy** (rolling your supporting skill vs. CR 10 to grant +1 per 5 points over CR 10, or +2 base Aid Another per LAW-16 in 1.07.Mechanics.SynergyAndAdvantage Q-192), you grant an **additional +1 bonus per rank** on top of the normal synergy bonus to your ally's check.

## Special Rules
**Special (Ranked (Intellect)):** May be purchased up to a maximum rank equal to your permanent Intellect score (Rank 1 adds +1 extra, Rank 2 adds +2 extra, Rank 3 adds +3 extra, up to your permanent Intellect score).
