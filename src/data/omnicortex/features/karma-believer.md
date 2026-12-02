---
id: karma-believer
v6_id: feat_believer
name: Believer
category: features
feature_category: Karma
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
prerequisites: Wisdom 1
description: >-
  The character possesses a profound, unshakeable faith in a higher power, an
  ancestral creed, a secular philosophy, a sworn oath, or a cosmic order
  (LAW-37). In times and moments of need, they can draw upon that conviction and
  faith to steady and guide their hand.
benefit: |-
  Once per day, you may re-roll any single failed Non-Combat Skill Check.
   Mechanics & Non-Combat Boundary (LAW-49): Activating Believer does not cost Karma Points (0 KP)—it is an independent daily spiritual or philosophical conviction reserve that refreshes after a Full Rest (maximum 1 Full Rest per 24-hour day per LAW-23 in 1.01.RestAndDying). Matching the exact non-combat scope of Not What I Meant in 1.01.Karma (Q-011), Believer* applies strictly to non-combat 1.07 SKILLS checks (such as Knowledge, Vocation, Computers, Diplomacy, Piloting outside active dogfight attacks, Stealth, or out-of-combat Athletics and Medicine) and cannot be used on combat attack (Strike) rolls, active combat defense rolls, or damage rolls—providing a dedicated 0 KP daily counterpart that conserves the Operator's session KP pool. You must accept the result of the second 2d10 roll.
effect: >-
  Call upon one's Faith or ethos to reroll 1 failed Non-Combat Skill Check per
  day (0 KP cost; refreshed on Full Rest; matches Not What I Meant non-combat
  scope per LAW-49)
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
    type: reroll
    value: 1
    mode: karma
    isSituational: true
    condition: Once per day
    description: Reroll 1 failed skill check per day
keywords: 'believer, karma, special-feature, possesses, profound, higher'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  **Once per day**, you may re-roll any single failed **Non-Combat Skill
  Check**.
    * **Mechanics & Non-Combat Boundary (LAW-49):** Activating *Believer* does **not** cost Karma Points (**0 KP**)—it is an independent daily spiritual or philosophical conviction reserve that refreshes after a **Full Rest** (maximum 1 Full Rest per 24-hour day per LAW-23 in 1.01.RestAndDying). Matching the exact non-combat scope of *Not What I Meant* in 1.01.Karma (Q-011), *Believer* applies strictly to **non-combat** 1.07 SKILLS **checks** (such as Knowledge, Vocation, Computers, Diplomacy, Piloting outside active dogfight attacks, Stealth, or out-of-combat Athletics and Medicine) and **cannot** be used on combat attack (Strike) rolls, active combat defense rolls, or damage rolls—providing a dedicated 0 KP daily counterpart that conserves the Operator's session KP pool. You must accept the result of the second 2d10 roll.
rules: >-
  This feature is **Ranked**. Each additional rank grants one (1) additional
  Non-Combat Skill Check reroll per day, up to a maximum rank equal to your
  permanent **Wisdom** score.
source_doc: operator/features/1.08.KarmaFeatures
schema_version: v6.309
---
# Believer

**Category**: Karma Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Wisdom 1

## Description
The character possesses a profound, unshakeable faith in a higher power, an ancestral creed, a secular philosophy, a sworn oath, or a cosmic order (LAW-37). In times and moments of need, they can draw upon that conviction and faith to steady and guide their hand.

## Mechanics & Benefit
**Once per day**, you may re-roll any single failed **Non-Combat Skill Check**.
  * **Mechanics & Non-Combat Boundary (LAW-49):** Activating *Believer* does **not** cost Karma Points (**0 KP**)—it is an independent daily spiritual or philosophical conviction reserve that refreshes after a **Full Rest** (maximum 1 Full Rest per 24-hour day per LAW-23 in 1.01.RestAndDying). Matching the exact non-combat scope of *Not What I Meant* in 1.01.Karma (Q-011), *Believer* applies strictly to **non-combat** 1.07 SKILLS **checks** (such as Knowledge, Vocation, Computers, Diplomacy, Piloting outside active dogfight attacks, Stealth, or out-of-combat Athletics and Medicine) and **cannot** be used on combat attack (Strike) rolls, active combat defense rolls, or damage rolls—providing a dedicated 0 KP daily counterpart that conserves the Operator's session KP pool. You must accept the result of the second 2d10 roll.

## Special Rules
This feature is **Ranked**. Each additional rank grants one (1) additional Non-Combat Skill Check reroll per day, up to a maximum rank equal to your permanent **Wisdom** score.
