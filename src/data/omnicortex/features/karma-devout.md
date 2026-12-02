---
id: karma-devout
v6_id: feat_devout
name: Devout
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
prerequisites: 'Believer, Charisma 1'
description: >-
  The character's faith or guiding philosophical code is not just an
  intellectual belief system, but a living, fundamental force that strengthens
  and fortifies their very being—flesh, nerves, and resolve—under crushing
  strain (LAW-37).
benefit: >-
  Once per day, you may re-roll any single failed Non-Combat Ability Check (such
  as a Strength / Might check to lift rubble or heave collapsed bulkheads, or a
  Stamina / Fortitude check to hold breath in toxic smoke or endure
  environmental exposure).
   Mechanics & Non-Combat Boundary (LAW-44 & LAW-49): Tracked separately from your Believer Skill rerolls, Devout costs 0 Karma Points and refreshes after a Full Rest (maximum 1 Full Rest per 24-hour day per LAW-23). Enforcing both the LAW-44 Attribute-vs.-Skill boundary (matching 1.08.AbilityFeatures Q-208) and the LAW-49 non-combat restriction of the Believer line (matching Not What I Meant in 1.01.Karma Q-011), Devout* applies strictly to non-combat raw Attribute Checks and non-combat Saving Throws / Resistance Checks (1.01.Attributes)—never trained 1.07 SKILLS checks, combat attack rolls, active combat defense rolls, combat damage rolls, or mid-combat tactical saves. You must accept the result of the second 2d10 roll.
effect: >-
  Call upon one's Faith or ethos to reroll 1 failed Non-Combat Ability Check per
  day (0 KP cost; refreshed on Full Rest; raw Attribute / non-combat Resistance
  checks only per LAW-44 & LAW-49)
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
  - target: Attribute-vs
    type: skill
    value: -44
    mode: penalty
    description: '-44 to Attribute-vs'
  - target: Karma
    type: karma
    value: 0
    mode: inherent
    description: +0 to Karma Pool
keywords: 'devout, karma, special-feature, feature:, ability, reroll'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  **Once per day**, you may re-roll any single failed **Non-Combat Ability
  Check** (such as a Strength / Might check to lift rubble or heave collapsed
  bulkheads, or a Stamina / Fortitude check to hold breath in toxic smoke or
  endure environmental exposure).
    * **Mechanics & Non-Combat Boundary (LAW-44 & LAW-49):** Tracked separately from your *Believer* Skill rerolls, *Devout* costs **0 Karma Points** and refreshes after a **Full Rest** (maximum 1 Full Rest per 24-hour day per LAW-23). Enforcing both the **LAW-44** Attribute-vs.-Skill boundary (matching 1.08.AbilityFeatures Q-208) and the **LAW-49** non-combat restriction of the *Believer* line (matching *Not What I Meant* in 1.01.Karma Q-011), *Devout* applies strictly to **non-combat raw Attribute Checks and non-combat Saving Throws / Resistance Checks** (1.01.Attributes)—never trained 1.07 SKILLS checks, combat attack rolls, active combat defense rolls, combat damage rolls, or mid-combat tactical saves. You must accept the result of the second 2d10 roll.
rules: >-
  This feature is **Ranked**. Each additional rank grants one (1) additional
  Non-Combat Ability Check reroll per day, up to a maximum rank equal to your
  permanent **Charisma** score.
source_doc: operator/features/1.08.KarmaFeatures
schema_version: v6.309
---
# Devout

**Category**: Karma Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Believer, Charisma 1

## Description
The character's faith or guiding philosophical code is not just an intellectual belief system, but a living, fundamental force that strengthens and fortifies their very being—flesh, nerves, and resolve—under crushing strain (LAW-37).

## Mechanics & Benefit
**Once per day**, you may re-roll any single failed **Non-Combat Ability Check** (such as a Strength / Might check to lift rubble or heave collapsed bulkheads, or a Stamina / Fortitude check to hold breath in toxic smoke or endure environmental exposure).
  * **Mechanics & Non-Combat Boundary (LAW-44 & LAW-49):** Tracked separately from your *Believer* Skill rerolls, *Devout* costs **0 Karma Points** and refreshes after a **Full Rest** (maximum 1 Full Rest per 24-hour day per LAW-23). Enforcing both the **LAW-44** Attribute-vs.-Skill boundary (matching 1.08.AbilityFeatures Q-208) and the **LAW-49** non-combat restriction of the *Believer* line (matching *Not What I Meant* in 1.01.Karma Q-011), *Devout* applies strictly to **non-combat raw Attribute Checks and non-combat Saving Throws / Resistance Checks** (1.01.Attributes)—never trained 1.07 SKILLS checks, combat attack rolls, active combat defense rolls, combat damage rolls, or mid-combat tactical saves. You must accept the result of the second 2d10 roll.

## Special Rules
This feature is **Ranked**. Each additional rank grants one (1) additional Non-Combat Ability Check reroll per day, up to a maximum rank equal to your permanent **Charisma** score.
