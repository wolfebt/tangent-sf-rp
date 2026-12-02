---
id: combat-blitz-attack
v6_id: feat_blitz_attack
name: Blitz Attack
category: features
feature_category: Combat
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
prerequisites: 'Agility 2, Mobility'
description: >-
  Mastering explosive hit-and-run footwork, the character darts into, through,
  or out of engagement range without breaking offensive rhythm or sacrificing
  strike precision.
benefit: >-
  During combat, you gain one (1) unpenalized Movement Action per round at 1x
  Base Movement Speed (30 ft / 10 m Medium Walk baseline, or your active
  movement mode's 1x base speed) that is neither penalized itself nor counted on
  the LAW-45 7-Action Successive Line (1.01.Movement and 1.07.Combat). You may
  execute this 1x Base Speed movement before, after, or split across your
  attacks (such as closing 15 ft / 5 m, striking at +0, and retreating 15 ft / 5
  m) while your first strike or skill check still resolves as your 1st Action
  (+0) on the action line.
effect: >-
  Gain 1 unpenalized 1x Base Speed combat move action per round outside the
  LAW-45 action line (does not penalize or advance other actions)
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
  - target: Full-Round Running
    type: skill
    value: -22
    mode: penalty
    description: '-22 to Full-Round Running'
  - target: Sprinting paces
    type: skill
    value: -22
    mode: penalty
    description: '-22 to Sprinting paces'
keywords: 'blitz attack, combat, special-feature, blitz, attack, mastering, explosive'
negative_keywords: 'pacifist, feeble, untrained-civilian'
mechanic: >-
  During combat, you gain **one (1) unpenalized Movement Action per round at 1x
  Base Movement Speed** (30 ft / 10 m Medium Walk baseline, or your active
  movement mode's 1x base speed) that is **neither penalized itself nor counted
  on the LAW-45 7-Action Successive Line** (1.01.Movement and 1.07.Combat). You
  may execute this 1x Base Speed movement before, after, or split across your
  attacks (such as closing 15 ft / 5 m, striking at +0, and retreating 15 ft / 5
  m) while your first strike or skill check still resolves as your 1st Action
  (+0) on the action line.
rules: >-
  All other actions taken during the round—including iterative strikes,
  maneuvers, invocations, skill checks, and any *second or subsequent* extra 1x
  Base Speed movement actions—still track the LAW-45 7-action successive penalty
  line normally (+0 / -5 / -10 / -15 / -20 / -25 / -30). *Blitz Attack* applies
  to split-round combat actions (including pairing with Single-Action techniques
  such as *Precision Strike*, *Crushing Blow*, or *Channel Smite*), not to
  Full-Round Commitments such as *Whirlwind Attack* or LAW-22 Full-Round
  Running/Sprinting paces. Retains your +4 Dodge bonus from *Mobility* against
  Reactive Strikes provoked by movement, and satisfies the prerequisite for
  *Whirlwind Attack*.
source_doc: operator/features/1.08.CombatFeatures
schema_version: v6.309
---
# Blitz Attack

**Category**: Combat Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Agility 2, Mobility

## Description
Mastering explosive hit-and-run footwork, the character darts into, through, or out of engagement range without breaking offensive rhythm or sacrificing strike precision.

## Mechanics & Benefit
During combat, you gain **one (1) unpenalized Movement Action per round at 1x Base Movement Speed** (30 ft / 10 m Medium Walk baseline, or your active movement mode's 1x base speed) that is **neither penalized itself nor counted on the LAW-45 7-Action Successive Line** (1.01.Movement and 1.07.Combat). You may execute this 1x Base Speed movement before, after, or split across your attacks (such as closing 15 ft / 5 m, striking at +0, and retreating 15 ft / 5 m) while your first strike or skill check still resolves as your 1st Action (+0) on the action line.

## Special Rules
All other actions taken during the round—including iterative strikes, maneuvers, invocations, skill checks, and any *second or subsequent* extra 1x Base Speed movement actions—still track the LAW-45 7-action successive penalty line normally (+0 / -5 / -10 / -15 / -20 / -25 / -30). *Blitz Attack* applies to split-round combat actions (including pairing with Single-Action techniques such as *Precision Strike*, *Crushing Blow*, or *Channel Smite*), not to Full-Round Commitments such as *Whirlwind Attack* or LAW-22 Full-Round Running/Sprinting paces. Retains your +4 Dodge bonus from *Mobility* against Reactive Strikes provoked by movement, and satisfies the prerequisite for *Whirlwind Attack*.
