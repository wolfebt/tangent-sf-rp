---
id: discipline-discipline-empower
v6_id: feat_discipline_empower
name: Discipline Empower
category: features
feature_category: Discipline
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
prerequisites: 'Discipline Focus, Attune 6'
description: >-
  The character can hold and build a metaphysical charge across consecutive
  rounds, gathering ambient resonance before releasing a single, devastating
  surge.
benefit: >-
  You may voluntarily extend the casting time of an Invocation to overcharge its
  output. For every Full-Round Commitment spent channeling (consuming your
  entire round's action and movement budget under LAW-45 while concentrating
  solely on building the Invocation), add +1 Effect Die (matching the
  Invocation's die type, or +5 to the effective Discipline Focus Skill check
  result for non-dice Invocations) to the final release.
effect: >-
  Full-Round Commitment channeling: add +1 Effect Die (+5 check) per round up to
  max(STA, WIS) rounds (Essence-only, 0 KP per LAW-20)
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
  - target: Concentration
    type: save
    value: 4
    mode: inherent
    description: +4 on Concentration Checks
  - target: defense-mod
    type: combat
    value: 4
    mode: inherent
    description: +4 Defense
  - target: Combat Casting vs
    type: skill
    value: 4
    mode: inherent
    description: +4 to Combat Casting vs
keywords: >-
  discipline empower, discipline, special-feature, focused-training, mastery,
  empower
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You may voluntarily extend the casting time of an Invocation to overcharge its
  output. For every **Full-Round Commitment** spent channeling (consuming your
  entire round's action and movement budget under LAW-45 while concentrating
  solely on building the Invocation), add **+1 Effect Die** (matching the
  Invocation's die type, or **+5** to the effective Discipline Focus Skill check
  result for non-dice Invocations) to the final release.
rules: >-
  **Channeling Limit, Reactive Strikes & Concentration (LAW-20, LAW-45 &
  LAW-48):** You may channel for a maximum number of consecutive full rounds
  equal to your permanent **Stamina (Fortitude) or Wisdom (Willpower) score**,
  whichever is higher (minimum 1 round if qualified). Channeling within an
  enemy's threatened reach (5 ft / 1.5 m) provokes **Reactive Strikes** (LAW-48;
  *Combat Casting* in 1.08.CombatFeatures Q-209 grants +4 Defense against
  casting-provoked Reactive Strikes and +4 Concentration). If you suffer damage
  while channeling, you must immediately succeed on a **Concentration (*Attune*)
  check** (2d10 + WIS + Attune Rank + Centering [+4 w/ Combat Casting] vs. **CR
  = 10 + Damage Taken** per 1.07.Metaphysics) or lose the gathered charge and
  committed Essence (**0 KP** may ever be spent to fuel or stabilize *Discipline
  Empower* per LAW-20).
source_doc: operator/features/1.08.DisciplineFeatures
schema_version: v6.309
---
# Discipline Empower

**Category**: Discipline Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Discipline Focus, Attune 6

## Description
The character can hold and build a metaphysical charge across consecutive rounds, gathering ambient resonance before releasing a single, devastating surge.

## Mechanics & Benefit
You may voluntarily extend the casting time of an Invocation to overcharge its output. For every **Full-Round Commitment** spent channeling (consuming your entire round's action and movement budget under LAW-45 while concentrating solely on building the Invocation), add **+1 Effect Die** (matching the Invocation's die type, or **+5** to the effective Discipline Focus Skill check result for non-dice Invocations) to the final release.

## Special Rules
**Channeling Limit, Reactive Strikes & Concentration (LAW-20, LAW-45 & LAW-48):** You may channel for a maximum number of consecutive full rounds equal to your permanent **Stamina (Fortitude) or Wisdom (Willpower) score**, whichever is higher (minimum 1 round if qualified). Channeling within an enemy's threatened reach (5 ft / 1.5 m) provokes **Reactive Strikes** (LAW-48; *Combat Casting* in 1.08.CombatFeatures Q-209 grants +4 Defense against casting-provoked Reactive Strikes and +4 Concentration). If you suffer damage while channeling, you must immediately succeed on a **Concentration (*Attune*) check** (2d10 + WIS + Attune Rank + Centering [+4 w/ Combat Casting] vs. **CR = 10 + Damage Taken** per 1.07.Metaphysics) or lose the gathered charge and committed Essence (**0 KP** may ever be spent to fuel or stabilize *Discipline Empower* per LAW-20).
