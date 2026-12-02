---
id: karma-inspiration
v6_id: feat_inspiration
name: Inspiration
category: features
feature_category: Karma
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
prerequisites: Charisma 2
description: >-
  The character is the beating heart of the team and unit, lending their own
  luck, determination, and karmic momentum to allies—spurring squadmates on to
  greatness and pulling them back from the brink.
benefit: >-
  You may spend your own Karma Points (including scenario Plot Points or
  voluntary Negative Karma / Karmic Debt up to Charisma Score + 1 in 1.01.Karma
  Q-011) to grant any universal or feature-based KP Benefit to an Ally able to
  perceive or hear you (directly or over active squad comms).
   Cost Formula: 1 KP (Transfer Cost) + the normal KP Cost of the granted Effect.
   Examples & Transfer Scope: To grant an ally Surge (normally 1 KP), you spend 2 KP total. To grant an ally Advantage on a crucial roll via I Got This (normally 1 KP), Not What I Meant (1 KP non-combat reroll), Shake it Off (1 KP condition stage reduction), or Second Wind (1 KP 1-minute Light Rest focus), you spend 2 KP total; if you personally possess a 1 KP Karma Feature such as Beginner's Luck or Seize Initiative, you may likewise project that 1 KP benefit onto a qualifying ally for 2 KP total (Ultimate Effort requires the ally's non-combat check to use the specific trait bound to your Ultimate Effort purchase). Personal 0 KP daily reserves (Believer, Devout, Charmed) cannot be transferred via Inspiration, and 0 KP may ever be transferred to fuel or amplify Metaphysic Disciplines or Invocations (LAW-20 Essence boundary).
effect: >-
  Spend your Karma Points to grant a universal or feature-based KP Benefit to an
  ally within perception or comms (Cost: 1 KP transfer + effect KP cost; 0 KP on
  Metaphysics)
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
  - target: Crucial
    type: check_advantage
    value: 1
    mode: inherent
    description: Advantage on Crucial Checks
  - target: Essence boundary
    type: skill
    value: -20
    mode: penalty
    description: '-20 to Essence boundary'
keywords: 'inspiration, karma, special-feature, determination, allies, spurring'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You may spend your own **Karma Points** (including scenario **Plot Points** or
  voluntary **Negative Karma / Karmic Debt** up to Charisma Score + 1 in
  1.01.Karma Q-011) to grant any universal or feature-based KP Benefit to an
  **Ally** able to perceive or hear you (directly or over active squad comms).
    * **Cost Formula:** **1 KP (Transfer Cost) + the normal KP Cost of the granted Effect**.
    * **Examples & Transfer Scope:** To grant an ally *Surge* (normally 1 KP), you spend **2 KP** total. To grant an ally Advantage on a crucial roll via *I Got This* (normally 1 KP), *Not What I Meant* (1 KP non-combat reroll), *Shake it Off* (1 KP condition stage reduction), or *Second Wind* (1 KP 1-minute Light Rest focus), you spend **2 KP** total; if you personally possess a 1 KP Karma Feature such as *Beginner's Luck* or *Seize Initiative*, you may likewise project that 1 KP benefit onto a qualifying ally for **2 KP** total (*Ultimate Effort* requires the ally's non-combat check to use the specific trait bound to your *Ultimate Effort* purchase). Personal **0 KP** daily reserves (*Believer*, *Devout*, *Charmed*) cannot be transferred via *Inspiration*, and **0 KP** may ever be transferred to fuel or amplify Metaphysic Disciplines or Invocations (**LAW-20** Essence boundary).
rules: >-
  **Purpose:** Allows high-Karma support leaders, diplomats, and medics to keep
  heavy hitters active, fuel frontline strikers, or rescue endangered teammates
  from bad rolls when their own Karma pools are depleted.
source_doc: operator/features/1.08.KarmaFeatures
schema_version: v6.309
---
# Inspiration

**Category**: Karma Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Charisma 2

## Description
The character is the beating heart of the team and unit, lending their own luck, determination, and karmic momentum to allies—spurring squadmates on to greatness and pulling them back from the brink.

## Mechanics & Benefit
You may spend your own **Karma Points** (including scenario **Plot Points** or voluntary **Negative Karma / Karmic Debt** up to Charisma Score + 1 in 1.01.Karma Q-011) to grant any universal or feature-based KP Benefit to an **Ally** able to perceive or hear you (directly or over active squad comms).
  * **Cost Formula:** **1 KP (Transfer Cost) + the normal KP Cost of the granted Effect**.
  * **Examples & Transfer Scope:** To grant an ally *Surge* (normally 1 KP), you spend **2 KP** total. To grant an ally Advantage on a crucial roll via *I Got This* (normally 1 KP), *Not What I Meant* (1 KP non-combat reroll), *Shake it Off* (1 KP condition stage reduction), or *Second Wind* (1 KP 1-minute Light Rest focus), you spend **2 KP** total; if you personally possess a 1 KP Karma Feature such as *Beginner's Luck* or *Seize Initiative*, you may likewise project that 1 KP benefit onto a qualifying ally for **2 KP** total (*Ultimate Effort* requires the ally's non-combat check to use the specific trait bound to your *Ultimate Effort* purchase). Personal **0 KP** daily reserves (*Believer*, *Devout*, *Charmed*) cannot be transferred via *Inspiration*, and **0 KP** may ever be transferred to fuel or amplify Metaphysic Disciplines or Invocations (**LAW-20** Essence boundary).

## Special Rules
**Purpose:** Allows high-Karma support leaders, diplomats, and medics to keep heavy hitters active, fuel frontline strikers, or rescue endangered teammates from bad rolls when their own Karma pools are depleted.
