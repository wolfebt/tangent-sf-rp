---
id: skill-versatile-professional
v6_id: feat_versatile_professional
name: Versatile Professional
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
prerequisites: 'Any Vocation Skill 6, Intellect 2'
description: >-
  The character knows every station, job, and trade on the crew, cross-training
  effortlessly across related operational vocations.
benefit: >-
  You gain "Virtual Skills" in the Vocation category (1.07.Mental.Vocation). For
  every +1 point of permanent Intellect Score you possess (2 at Intellect 2, 3
  at Intellect 3, 4 at Intellect 4), gain operational access to 1 related
  Vocation skill (out of the 27 canonical Vocations) at Virtual Rank 1 (Trained
  proficiency) without spending Character Points (CP).
   Example & Sheet Governance (LAW-50): A character with Vocation (Soldier) 6 and Intellect +2 may gain Virtual Ranks in both Vocation (Armorer) and Vocation (Demolitionist). Both Virtual Vocations are recorded strictly under the Versatile Professional Feature entry (Versatile Professional [Vocation: Armorer, Vocation: Demolitionist]) and never alter or modify the character's actual 1.07 SKILLS listings (conferring 0 LAW-15* Starting Wealth Score bonuses and never satisfying permanent Base Skill Rank 6+ crafting or Feature prerequisites).
effect: >-
  Gain 1 Virtual Vocation skill (at Virtual Rank 1 without spending CP) per +1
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
  - target: Vocations
    type: virtual_ranks
    value: 1
    mode: conditional
    isSituational: true
    condition: 1 rank per Intellect bonus > 1
    description: Virtual ranks in Vocation skills based on Intellect
keywords: 'versatile professional, skill, special-feature'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  You gain **"Virtual Skills"** in the Vocation category (1.07.Mental.Vocation).
  For every **+1 point of permanent Intellect Score** you possess (2 at
  Intellect 2, 3 at Intellect 3, 4 at Intellect 4), gain operational access to
  **1 related Vocation skill** (out of the 27 canonical Vocations) at **Virtual
  Rank 1** (Trained proficiency) without spending Character Points (CP).
    * **Example & Sheet Governance (LAW-50):** A character with *Vocation (Soldier)* 6 and **Intellect +2** may gain Virtual Ranks in both *Vocation (Armorer)* and *Vocation (Demolitionist)*. Both Virtual Vocations are recorded **strictly under the *Versatile Professional* Feature entry** (Versatile Professional [Vocation: Armorer, Vocation: Demolitionist]) and **never alter or modify the character's actual** 1.07 SKILLS **listings** (conferring 0 **LAW-15** Starting Wealth Score bonuses and never satisfying permanent Base Skill Rank 6+ crafting or Feature prerequisites).
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Versatile Professional

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Any Vocation Skill 6, Intellect 2

## Description
The character knows every station, job, and trade on the crew, cross-training effortlessly across related operational vocations.

## Mechanics & Benefit
You gain **"Virtual Skills"** in the Vocation category (1.07.Mental.Vocation). For every **+1 point of permanent Intellect Score** you possess (2 at Intellect 2, 3 at Intellect 3, 4 at Intellect 4), gain operational access to **1 related Vocation skill** (out of the 27 canonical Vocations) at **Virtual Rank 1** (Trained proficiency) without spending Character Points (CP).
  * **Example & Sheet Governance (LAW-50):** A character with *Vocation (Soldier)* 6 and **Intellect +2** may gain Virtual Ranks in both *Vocation (Armorer)* and *Vocation (Demolitionist)*. Both Virtual Vocations are recorded **strictly under the *Versatile Professional* Feature entry** (Versatile Professional [Vocation: Armorer, Vocation: Demolitionist]) and **never alter or modify the character's actual** 1.07 SKILLS **listings** (conferring 0 **LAW-15** Starting Wealth Score bonuses and never satisfying permanent Base Skill Rank 6+ crafting or Feature prerequisites).
