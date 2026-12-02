---
id: skill-versatile-curator
v6_id: feat_versatile_curator
name: Versatile Curator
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
prerequisites: 'Any Knowledge Skill 6, Intellect 2'
description: >-
  The character is a walking font and repository of cross-disciplinary trivia,
  historical records, and scientific data.
benefit: >-
  You gain "Virtual Skills" in the Knowledge category (1.07.Mental.Knowledge and
  1.07.Mental.Knowledge.N_T). For every +1 point of permanent Intellect Score
  you possess (granting 2 Virtual Skills at Intellect 2, 3 at Intellect 3, 4 at
  Intellect 4), designate 1 Knowledge skill (out of the 21 Knowledge Skills) you
  do not formally possess at Virtual Rank 1, allowing you to make Trained
  Knowledge checks in those fields without untrained restrictions.
   Sheet & Ledger Governance (LAW-50): All chosen Virtual Knowledge skills are recorded strictly under the Versatile Curator Feature entry (for example, Versatile Curator [Knowledge: History, Knowledge: Physics]) and never alter, add ranks to, or appear as purchased ranks in your actual 1.07 SKILLS listings* (conferring 0 Starting Wealth bonuses and never satisfying permanent Base Skill Rank prerequisites for Features or Specializations).
effect: >-
  Gain 1 Virtual Knowledge skill (at Virtual Rank 1 for Trained checks) per +1
  permanent Intellect Score, noted strictly under this Feature (LAW-50)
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
  - target: Knowledges
    type: virtual_ranks
    value: 1
    mode: conditional
    isSituational: true
    condition: 1 rank per Intellect bonus > 1
    description: Virtual ranks in Knowledge skills based on Intellect
keywords: 'versatile curator, skill, special-feature, trivia'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You gain **"Virtual Skills"** in the Knowledge category (1.07.Mental.Knowledge
  and 1.07.Mental.Knowledge.N_T). For every **+1 point of permanent Intellect
  Score** you possess (granting 2 Virtual Skills at Intellect 2, 3 at Intellect
  3, 4 at Intellect 4), designate **1 Knowledge skill** (out of the 21 Knowledge
  Skills) you do not formally possess at **Virtual Rank 1**, allowing you to
  make **Trained** Knowledge checks in those fields without untrained
  restrictions.
    * **Sheet & Ledger Governance (LAW-50):** All chosen Virtual Knowledge skills are recorded **strictly under the *Versatile Curator* Feature entry** (for example, Versatile Curator [Knowledge: History, Knowledge: Physics]) and **never alter, add ranks to, or appear as purchased ranks in your actual** 1.07 SKILLS **listings** (conferring 0 Starting Wealth bonuses and never satisfying permanent Base Skill Rank prerequisites for Features or Specializations).
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Versatile Curator

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Any Knowledge Skill 6, Intellect 2

## Description
The character is a walking font and repository of cross-disciplinary trivia, historical records, and scientific data.

## Mechanics & Benefit
You gain **"Virtual Skills"** in the Knowledge category (1.07.Mental.Knowledge and 1.07.Mental.Knowledge.N_T). For every **+1 point of permanent Intellect Score** you possess (granting 2 Virtual Skills at Intellect 2, 3 at Intellect 3, 4 at Intellect 4), designate **1 Knowledge skill** (out of the 21 Knowledge Skills) you do not formally possess at **Virtual Rank 1**, allowing you to make **Trained** Knowledge checks in those fields without untrained restrictions.
  * **Sheet & Ledger Governance (LAW-50):** All chosen Virtual Knowledge skills are recorded **strictly under the *Versatile Curator* Feature entry** (for example, Versatile Curator [Knowledge: History, Knowledge: Physics]) and **never alter, add ranks to, or appear as purchased ranks in your actual** 1.07 SKILLS **listings** (conferring 0 Starting Wealth bonuses and never satisfying permanent Base Skill Rank prerequisites for Features or Specializations).
