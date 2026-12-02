---
id: skill-skill-specialization
v6_id: feat_skill_specialization
name: Skill Specialization
category: features
feature_category: Skill
cp: 3
bp: 3
cost_bp: 3
cost_cp: 3
recommended_cp: 2
is_ranked: false
staged: false
is_multiple: true
multi: true
repeatable: true
acquisition_type: Multiple
feature_mode: Multiple
prerequisites: Chosen Base Skill Rank 6 (Trained — 1.07.Mechanics.Specialization ).
description: >-
  The character drills deep into a focused operational niche within a broader
  parent skill.
benefit: >-
  Choose one canonical specialty sub-category of the qualifying parent skill
  (for example, Ballistic: Sniper Rifles in 1.07.Combat Q-205 or Knowledge
  [Computers]: Network Intrusion in 1.07.Mental.Knowledge Q-196). Purchasing
  Skill Specialization (3 CP Standard / 2 CP Recommended) unlocks a dedicated
  Specialization Rank path in that sub-category starting at Specialization Rank
  1 (+1).
   Progression & Cap (1 Rank per 1 AP or 1 CP): Once unlocked at Specialization Rank 1 via this Feature, you increase your Specialization Rank along standard 1-for-1 skill progression at 1 Specialization Rank per 1 Award Point (AP) spent during post-creation advancement (or 1 Character Point [CP] per additional Specialization Rank if unlocked and raised during character creation), up to a ceiling equal to your Base Skill Rank and a hard maximum of +10 Specialization Ranks.
   Mechanics: When making a check within that specific specialization niche, add Base Skill Rank + Specialization Rank (maximum 1 viable Specialization applied per check; never a flat +2). Because Base Skill Ranks span 0–20 (Creation Cap Rank 11), adding up to +10 Specialization Ranks enables dedicated specialists to surpass Rank 20 and achieve Grand Master (Effective Ranks 21–25) and Pinnacle (Effective Ranks 26–30) mastery—unlocking higher Focus ceilings (+6 / +7) and the 6th (-25 at Effective 25+) and 7th (-30 at Effective 30) actions on the LAW-45 7-action successive line.
effect: >-
  Unlocks a chosen specialty niche at Specialization Rank 1 (+1); advances 1
  Rank per 1 AP (or 1 CP at creation) up to Base Skill Rank (max +10; LAW-50)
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
  - target: chosen_skill
    type: specialization
    value: 1
    mode: specialization
    isSituational: true
    condition: Narrow specialization focus
    description: Adds specialization level (+1 to +10) directly to narrow domain tasks
keywords: 'skill specialization, skill, special-feature, drills, specific'
negative_keywords: 'incompetent, untrained, vulnerable'
mechanic: >-
  Choose one canonical specialty sub-category of the qualifying parent skill
  (for example, *Ballistic: Sniper Rifles* in 1.07.Combat Q-205 or *Knowledge
  [Computers]: Network Intrusion* in 1.07.Mental.Knowledge Q-196). Purchasing
  *Skill Specialization* (3 CP Standard / 2 CP Recommended) unlocks a dedicated
  **Specialization Rank** path in that sub-category starting at **Specialization
  Rank 1 (+1)**.
    * **Progression & Cap (1 Rank per 1 AP or 1 CP):** Once unlocked at Specialization Rank 1 via this Feature, you increase your Specialization Rank along standard 1-for-1 skill progression at **1 Specialization Rank per 1 Award Point (AP)** spent during post-creation advancement (**or 1 Character Point [CP] per additional Specialization Rank** if unlocked and raised during character creation), up to a ceiling equal to your **Base Skill Rank** and a hard maximum of **+10 Specialization Ranks**.
    * **Mechanics:** When making a check within that specific specialization niche, add **Base Skill Rank + Specialization Rank** (maximum 1 viable Specialization applied per check; never a flat +2). Because Base Skill Ranks span 0–20 (Creation Cap Rank 11), adding up to +10 Specialization Ranks enables dedicated specialists to surpass Rank 20 and achieve **Grand Master (Effective Ranks 21–25)** and **Pinnacle (Effective Ranks 26–30)** mastery—unlocking higher Focus ceilings (+6 / +7) and the 6th (-25 at Effective 25+) and 7th (-30 at Effective 30) actions on the **LAW-45** 7-action successive line.
rules: >-
  **Multiple:** — Can be taken multiple times for different Rank 6+ parent
  skills or for distinct specialty sub-categories within the same parent skill.
source_doc: operator/features/1.08.SkillFeatures
schema_version: v6.309
---
# Skill Specialization

**Category**: Skill Features  
**Cost**: 3 CP (2 CP if Suggested Feature, minimum 1 CP)  
**Prerequisite**: Chosen Base Skill Rank 6 (Trained — 1.07.Mechanics.Specialization ).

## Description
The character drills deep into a focused operational niche within a broader parent skill.

## Mechanics & Benefit
Choose one canonical specialty sub-category of the qualifying parent skill (for example, *Ballistic: Sniper Rifles* in 1.07.Combat Q-205 or *Knowledge [Computers]: Network Intrusion* in 1.07.Mental.Knowledge Q-196). Purchasing *Skill Specialization* (3 CP Standard / 2 CP Recommended) unlocks a dedicated **Specialization Rank** path in that sub-category starting at **Specialization Rank 1 (+1)**.
  * **Progression & Cap (1 Rank per 1 AP or 1 CP):** Once unlocked at Specialization Rank 1 via this Feature, you increase your Specialization Rank along standard 1-for-1 skill progression at **1 Specialization Rank per 1 Award Point (AP)** spent during post-creation advancement (**or 1 Character Point [CP] per additional Specialization Rank** if unlocked and raised during character creation), up to a ceiling equal to your **Base Skill Rank** and a hard maximum of **+10 Specialization Ranks**.
  * **Mechanics:** When making a check within that specific specialization niche, add **Base Skill Rank + Specialization Rank** (maximum 1 viable Specialization applied per check; never a flat +2). Because Base Skill Ranks span 0–20 (Creation Cap Rank 11), adding up to +10 Specialization Ranks enables dedicated specialists to surpass Rank 20 and achieve **Grand Master (Effective Ranks 21–25)** and **Pinnacle (Effective Ranks 26–30)** mastery—unlocking higher Focus ceilings (+6 / +7) and the 6th (-25 at Effective 25+) and 7th (-30 at Effective 30) actions on the **LAW-45** 7-action successive line.

## Special Rules
**Multiple:** — Can be taken multiple times for different Rank 6+ parent skills or for distinct specialty sub-categories within the same parent skill.
