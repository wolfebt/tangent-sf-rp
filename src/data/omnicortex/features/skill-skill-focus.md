---
id: skill-skill-focus
v6_id: feat_skill_focus
name: Skill Focus
category: features
feature_category: Skill
cp: 3
bp: 3
cost_bp: 3
cost_cp: 3
recommended_cp: 2
is_ranked: true
staged: true
max_rank: 5
is_multiple: true
multi: true
repeatable: true
acquisition_type: Multi/Staged
feature_mode: Multi/Staged
prerequisites: Chosen Skill Rank 1
description: >-
  The character has dedicated sustained, methodical, and significant effort to
  mastering a specific skill.
benefit: Gain a +2 Bonus to the chosen skill.
effect: >-
  +2 bonus to chosen skill; may be purchased once per Skill Stage (Stages 1–6
  across Ranks 1–30, up to +12)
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
  - target: Maximum
    type: skill
    value: 12
    mode: inherent
    description: +12 to Maximum
keywords: 'skill focus, skill, special-feature, dedicated, significant, effort'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: Gain a **+2 Bonus** to the chosen skill.
rules: >-
  **Special (Multiple and Ranked Across All 6 Canonical Skill Stages):** This
  feature is both **Multiple** (selectable for different skills) and **Ranked**
  (purchasable once per Skill Stage for the *same* skill across all **6
  canonical Skill Stages** in 00.02 BASTION CORE FORMULAS & ERRATA ENGINE and
  1.08 FEATURES Q-207):
    * **Stage 1 — Novice (Total Effective Ranks 1–5):** Max Rank 1 (**+2**)
    * **Stage 2 — Trained (Total Effective Ranks 6–10):** Max Rank 2 (**+4**)
    * **Stage 3 — Expert (Total Effective Ranks 11–15):** Max Rank 3 (**+6**)
    * **Stage 4 — Master (Total Effective Ranks 16–20):** Max Rank 4 (**+8**; for example, a Master at Rank 16 with 4 ranks of *Skill Focus* receives a total +8 bonus)
    * **Stage 5 — Grand Master (Total Effective Ranks 21–25, via Specialization):** Max Rank 5 (**+10**)
    * **Stage 6 — Pinnacle (Total Effective Ranks 26–30, via Specialization):** Max Rank 6 (**+12 maximum**)
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Skill Focus

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Chosen Skill Rank 1

## Description
The character has dedicated sustained, methodical, and significant effort to mastering a specific skill.

## Mechanics & Benefit
Gain a **+2 Bonus** to the chosen skill.

## Special Rules
**Special (Multiple and Ranked Across All 6 Canonical Skill Stages):** This feature is both **Multiple** (selectable for different skills) and **Ranked** (purchasable once per Skill Stage for the *same* skill across all **6 canonical Skill Stages** in 00.02 BASTION CORE FORMULAS & ERRATA ENGINE and 1.08 FEATURES Q-207):
  * **Stage 1 — Novice (Total Effective Ranks 1–5):** Max Rank 1 (**+2**)
  * **Stage 2 — Trained (Total Effective Ranks 6–10):** Max Rank 2 (**+4**)
  * **Stage 3 — Expert (Total Effective Ranks 11–15):** Max Rank 3 (**+6**)
  * **Stage 4 — Master (Total Effective Ranks 16–20):** Max Rank 4 (**+8**; for example, a Master at Rank 16 with 4 ranks of *Skill Focus* receives a total +8 bonus)
  * **Stage 5 — Grand Master (Total Effective Ranks 21–25, via Specialization):** Max Rank 5 (**+10**)
  * **Stage 6 — Pinnacle (Total Effective Ranks 26–30, via Specialization):** Max Rank 6 (**+12 maximum**)
