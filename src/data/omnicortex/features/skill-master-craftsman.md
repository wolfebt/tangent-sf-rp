---
id: skill-master-craftsman
v6_id: feat_master_craftsman
name: Master Craftsman
category: features
feature_category: Skill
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
prerequisites: >-
  Any Crafting Vocation 6 (Trained — 1.07.Mental.Vocation, such as Weaponsmith,
  Armorer, Engineer, Mechanic, Electrician, Artificer, Alchemist, Architect, or
  Tailor)
description: >-
  The character creates items of superior quality, tolerances, and lasting
  durability at the workbench or forge.
benefit: >-
  Gain a +2 Bonus to all EUFT Vocation Crafting checks (boosting Daily
  Productivity Points: [Check Result - 10] x Tool Tier Multiplier x Crew Size),
  and when creating Masterwork items, you add +2 to the Mastercrafting CR
  ceiling of what you can fabricate—enabling two additional +1 CR upgrade steps
  under the 00.02 BASTION CORE FORMULAS & ERRATA ENGINE and
  2.00.CraftingAndValuation EUFT Linear Micro-Modifier curve (+1 CR = x1.30, +2
  CR = x1.75, +3 CR = x2.30, +4 CR = x3.00 over Base_5_CR).
effect: >-
  +2 to EUFT Vocation Crafting checks and +2 to Mastercrafting CR ceiling
  (Base_5_CR Micro-Modifiers)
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
  - target: EUFT Vocation Crafting
    type: skill
    value: 2
    mode: inherent
    description: +2 to EUFT Vocation Crafting
keywords: 'master craftsman, skill, special-feature, creates, superior, quality'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Gain a **+2 Bonus** to all EUFT Vocation **Crafting** checks (boosting Daily
  Productivity Points: [Check Result - 10] x Tool Tier Multiplier x Crew Size),
  and when creating **Masterwork** items, you add **+2 to the Mastercrafting CR
  ceiling of what you can fabricate**—enabling two additional +1 CR upgrade
  steps under the 00.02 BASTION CORE FORMULAS & ERRATA ENGINE and
  2.00.CraftingAndValuation EUFT Linear Micro-Modifier curve (+1 CR = x1.30, +2
  CR = x1.75, +3 CR = x2.30, +4 CR = x3.00 over Base_5_CR).
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Master Craftsman

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Any Crafting Vocation 6 (Trained — 1.07.Mental.Vocation, such as Weaponsmith, Armorer, Engineer, Mechanic, Electrician, Artificer, Alchemist, Architect, or Tailor)

## Description
The character creates items of superior quality, tolerances, and lasting durability at the workbench or forge.

## Mechanics & Benefit
Gain a **+2 Bonus** to all EUFT Vocation **Crafting** checks (boosting Daily Productivity Points: [Check Result - 10] x Tool Tier Multiplier x Crew Size), and when creating **Masterwork** items, you add **+2 to the Mastercrafting CR ceiling of what you can fabricate**—enabling two additional +1 CR upgrade steps under the 00.02 BASTION CORE FORMULAS & ERRATA ENGINE and 2.00.CraftingAndValuation EUFT Linear Micro-Modifier curve (+1 CR = x1.30, +2 CR = x1.75, +3 CR = x2.30, +4 CR = x3.00 over Base_5_CR).
