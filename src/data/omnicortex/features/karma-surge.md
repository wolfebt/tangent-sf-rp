---
id: karma-surge
v6_id: feat_surge
name: Surge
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
prerequisites: None
description: >-
  Pushing muscle, synapse, body, and mind past mortal pacing and standard
  limits, the character compresses an extra decisive moment of action into a
  single six-second combat round.
benefit: >-
  You immediately gain 1 additional unpenalized (+0) Single-Action during the
  current round outside the LAW-45 7-Action Successive Line.
   Mechanics & Usage: Because this bonus Single-Action executes off-line in parity with 1.08 FEATURES (Q-207), LAW-45, and LAW-48, it suffers 0 successive multi-action penalty from earlier actions in the round and does not advance the -5 / -10 / -15 / -20 / -25 / -30 penalty step for your remaining actions on the 7-action line (and stacks cleanly with LAW-47 Blitz Attack's 1x Base Movement Speed action in 1.08.CombatFeatures Q-209). This enables explosive turn combinations that break baseline action economy when every second counts—such as 1x Move + Single-Action Attack + off-line Surge Single-Action Attack, 1x Move + Cast Invocation + off-line Surge Single-Action Attack, or off-line Surge Single-Action Emergency Stabilization + 1x Move + Single-Action Attack. Under LAW-20, if one of your actions during a Surge turn casts a Metaphysic Invocation, the Surge* 1 KP pays strictly for the extra physical/mental Single-Action window while the Invocation itself is fueled exclusively by Essence (4.00 METAPHYSICS).
effect: >-
  Spend 1 KP on your turn (0 action cost) to gain 1 additional unpenalized (+0)
  Single-Action in the current round outside the LAW-45 7-action successive line
  (LAW-48)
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
  - target: Single-
    type: skill
    value: 0
    mode: inherent
    description: +0 to Single-
  - target: Step for your remaining
    type: skill
    value: -30
    mode: penalty
    description: '-30 to Step for your remaining'
  - target: If one of your
    type: skill
    value: -20
    mode: penalty
    description: '-20 to If one of your'
  - target: Karma
    type: karma
    value: 1
    mode: inherent
    description: +1 to Karma Pool
keywords: 'surge, karma, special-feature, pushes, beyond, standard'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You immediately gain **1 additional unpenalized (+0) Single-Action** during
  the current round **outside the LAW-45 7-Action Successive Line**.
    * **Mechanics & Usage:** Because this bonus **Single-Action** executes off-line in parity with 1.08 FEATURES (Q-207), **LAW-45**, and **LAW-48**, it suffers **0** successive multi-action penalty from earlier actions in the round and does **not** advance the **-5 / -10 / -15 / -20 / -25 / -30** penalty step for your remaining actions on the 7-action line (and stacks cleanly with **LAW-47** *Blitz Attack*'s 1x Base Movement Speed action in 1.08.CombatFeatures Q-209). This enables explosive turn combinations that break baseline action economy when every second counts—such as **1x Move + Single-Action Attack + off-line Surge Single-Action Attack**, **1x Move + Cast Invocation + off-line Surge Single-Action Attack**, or **off-line Surge Single-Action Emergency Stabilization + 1x Move + Single-Action Attack**. Under **LAW-20**, if one of your actions during a *Surge* turn casts a Metaphysic Invocation, the *Surge* 1 KP pays strictly for the extra physical/mental **Single-Action** window while the Invocation itself is fueled exclusively by **Essence** (4.00 METAPHYSICS).
rules: >-
  **Activation Cost:** Spend **1 Karma Point (1 KP)** as a Free Declaration (**0
  action cost**) during your active combat turn (limit 1 *Surge* per turn unless
  the Architect rules otherwise in a mythic crisis).
source_doc: operator/features/1.08.KarmaFeatures
schema_version: v6.309
---
# Surge

**Category**: Karma Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: None

## Description
Pushing muscle, synapse, body, and mind past mortal pacing and standard limits, the character compresses an extra decisive moment of action into a single six-second combat round.

## Mechanics & Benefit
You immediately gain **1 additional unpenalized (+0) Single-Action** during the current round **outside the LAW-45 7-Action Successive Line**.
  * **Mechanics & Usage:** Because this bonus **Single-Action** executes off-line in parity with 1.08 FEATURES (Q-207), **LAW-45**, and **LAW-48**, it suffers **0** successive multi-action penalty from earlier actions in the round and does **not** advance the **-5 / -10 / -15 / -20 / -25 / -30** penalty step for your remaining actions on the 7-action line (and stacks cleanly with **LAW-47** *Blitz Attack*'s 1x Base Movement Speed action in 1.08.CombatFeatures Q-209). This enables explosive turn combinations that break baseline action economy when every second counts—such as **1x Move + Single-Action Attack + off-line Surge Single-Action Attack**, **1x Move + Cast Invocation + off-line Surge Single-Action Attack**, or **off-line Surge Single-Action Emergency Stabilization + 1x Move + Single-Action Attack**. Under **LAW-20**, if one of your actions during a *Surge* turn casts a Metaphysic Invocation, the *Surge* 1 KP pays strictly for the extra physical/mental **Single-Action** window while the Invocation itself is fueled exclusively by **Essence** (4.00 METAPHYSICS).

## Special Rules
**Activation Cost:** Spend **1 Karma Point (1 KP)** as a Free Declaration (**0 action cost**) during your active combat turn (limit 1 *Surge* per turn unless the Architect rules otherwise in a mythic crisis).
