/**
 * Canonical Disadvantages Database for Tangent SF RP (Species & General Disadvantages)
 * Auto-generated from src/data/omnicortex/disadvantages/
 * Total Disadvantages: 45
 */

export const DEFAULT_SPECIES_DISADVANTAGES = [
  {
    "id": "disadvantage-addiction",
    "code": "addiction",
    "name": "Addiction",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "A chemical, biological, or psychological dependency on a substance or intense stimulus.",
    "description": "A chemical, biological, or psychological dependency on a substance or intense stimulus.",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP)**: A bad habit (tobacco, alcohol, mild gambling). Suffer **-2 to Will saves** if denied within 24 hours.\n- **Moderate (6 CP)**: Serious dependency (hallucinogens, painkillers, hard narcotics). Going 24 hours without inflicts the **Sickened** condition (`-2` to all checks) until indulged.\n- **Major (9 CP)**: Debilitating addiction (rare combat stims, neural-jacking). Withdrawal begins after 12 hours. The character rolls **all checks with Disadvantage** and takes **1 Stamina damage per day** until indulged or detoxed.",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP)**: A bad habit (tobacco, alcohol, mild gambling). Suffer **-2 to Will saves** if denied within 24 hours.\n- **Moderate (6 CP)**: Serious dependency (hallucinogens, painkillers, hard narcotics). Going 24 hours without inflicts the **Sickened** condition (`-2` to all checks) until indulged.\n- **Major (9 CP)**: Debilitating addiction (rare combat stims, neural-jacking). Withdrawal begins after 12 hours. The character rolls **all checks with Disadvantage** and takes **1 Stamina damage per day** until indulged or detoxed.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "addiction, hindrance, penalty, general, chemical, biological",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Will",
        "type": "save",
        "value": -2,
        "mode": "inherent",
        "description": "-2 on Will Checks"
      },
      {
        "target": "All Checks",
        "type": "disadvantage",
        "value": -1,
        "mode": "penalty",
        "description": "Disadvantage on all checks"
      },
      {
        "target": "Condition: Sickened",
        "type": "condition",
        "value": -2,
        "mode": "penalty",
        "description": "Inflicts Sickened condition (-2 to all checks)"
      }
    ],
    "body": "# Addiction\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 3 / 6 / 9 CP  \n**Type**: Psychological / Physical\n\n## Description\nA chemical, biological, or psychological dependency on a substance or intense stimulus.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP)**: A bad habit (tobacco, alcohol, mild gambling). Suffer **-2 to Will saves** if denied within 24 hours.\n- **Moderate (6 CP)**: Serious dependency (hallucinogens, painkillers, hard narcotics). Going 24 hours without inflicts the **Sickened** condition (`-2` to all checks) until indulged.\n- **Major (9 CP)**: Debilitating addiction (rare combat stims, neural-jacking). Withdrawal begins after 12 hours. The character rolls **all checks with Disadvantage** and takes **1 Stamina damage per day** until indulged or detoxed.",
    "notes": "[Penalty] -2 on Will Checks\n[Penalty] Disadvantage on all checks\n[Penalty] Inflicts Sickened condition (-2 to all checks)\n[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Penalty] -2 on Will Checks",
      "[Penalty] Disadvantage on all checks",
      "[Penalty] Inflicts Sickened condition (-2 to all checks)",
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-adversary",
    "code": "adversary",
    "name": "Adversary",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "An individual rival or powerful organization actively hunting, harassing, or seeking to ruin the character.",
    "description": "An individual rival or powerful organization actively hunting, harassing, or seeking to ruin the character.",
    "mechanics": "### Tiers & Effects\n- **Individual Adversary (1-5 CP)**:\n  - *1-2 CP*: Nuisance or rival of equal power level.\n  - *3-5 CP*: Superior hunter, assassin, or nemesis who actively tracks the character.\n- **Organizational Adversary (5-10 CP)**:\n  - *5-7 CP*: Local gang, sector police precinct, or planetary guild.\n  - *8-10 CP*: Galaxy-spanning megacorporation (Syndicate), Imperial Inquisition (Impyrium), or interstellar crime syndicate.",
    "mechanic": "### Tiers & Effects\n- **Individual Adversary (1-5 CP)**:\n  - *1-2 CP*: Nuisance or rival of equal power level.\n  - *3-5 CP*: Superior hunter, assassin, or nemesis who actively tracks the character.\n- **Organizational Adversary (5-10 CP)**:\n  - *5-7 CP*: Local gang, sector police precinct, or planetary guild.\n  - *8-10 CP*: Galaxy-spanning megacorporation (Syndicate), Imperial Inquisition (Impyrium), or interstellar crime syndicate.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "adversary, hindrance, penalty, general, individual, powerful",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Adversary\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 to 10 CP  \n**Type**: Social / Background\n\n## Description\nAn individual rival or powerful organization actively hunting, harassing, or seeking to ruin the character.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Individual Adversary (1-5 CP)**:\n  - *1-2 CP*: Nuisance or rival of equal power level.\n  - *3-5 CP*: Superior hunter, assassin, or nemesis who actively tracks the character.\n- **Organizational Adversary (5-10 CP)**:\n  - *5-7 CP*: Local gang, sector police precinct, or planetary guild.\n  - *8-10 CP*: Galaxy-spanning megacorporation (Syndicate), Imperial Inquisition (Impyrium), or interstellar crime syndicate.",
    "notes": "[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-species-armless",
    "code": "armless",
    "name": "Armless",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "classification": "Physical",
    "type": "Physical",
    "refundCP": 4,
    "refundBP": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "prerequisite": "None",
    "desc": "Without Arms.",
    "description": "Without Arms.",
    "mechanics": "The species completely lacks arms, forelimbs, tentacles, or manual manipulation appendages. The character cannot wield weapons, hold items, carry two-handed gear, or perform fine mechanical manipulation without specialized prosthetic rigs, mouth grips, or cybernetics.",
    "mechanic": "The species completely lacks arms, forelimbs, tentacles, or manual manipulation appendages. The character cannot wield weapons, hold items, carry two-handed gear, or perform fine mechanical manipulation without specialized prosthetic rigs, mouth grips, or cybernetics.",
    "rules": "Hindrance: Grants 4 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 4 CP refund upon selection.",
    "keywords": "armless, hindrance, penalty, physical, without",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Armless\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Physical  \n\n## Description\nWithout Arms.\n\n## Mechanics & Severity\nThe species completely lacks arms, forelimbs, tentacles, or manual manipulation appendages. The character cannot wield weapons, hold items, carry two-handed gear, or perform fine mechanical manipulation without specialized prosthetic rigs, mouth grips, or cybernetics.",
    "notes": "[Rule] Hindrance: Grants 4 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 4 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-bodily-age",
    "code": "bodily-age",
    "name": "Bodily Age",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "The character is outside the physical prime for their species, suffering bodily limitations.",
    "description": "The character is outside the physical prime for their species, suffering bodily limitations.",
    "mechanics": "### Tiers & Effects\n- **Child (10 CP)**: 7-12ish typical human years. **-1 Strength, -1 Agility, -1 Stamina** (Choose two). Small stature, physically undeveloped.\n- **Teen (5 CP)**: 12-16ish typical human years. **-1 Strength, -1 Agility, or -1 Stamina** (Choose one). Awkward growth phases.\n- **Old (5 CP)**: 60-90ish typical human years. **-1 Strength, -1 Agility, or -1 Stamina** (Choose one). Aching joints and slower reflexes.\n- **Venerable (10 CP)**: 90+ typical human years. **-1 Strength, -1 Agility, -1 Stamina** (Choose two). Physically frail but rich in experience.",
    "mechanic": "### Tiers & Effects\n- **Child (10 CP)**: 7-12ish typical human years. **-1 Strength, -1 Agility, -1 Stamina** (Choose two). Small stature, physically undeveloped.\n- **Teen (5 CP)**: 12-16ish typical human years. **-1 Strength, -1 Agility, or -1 Stamina** (Choose one). Awkward growth phases.\n- **Old (5 CP)**: 60-90ish typical human years. **-1 Strength, -1 Agility, or -1 Stamina** (Choose one). Aching joints and slower reflexes.\n- **Venerable (10 CP)**: 90+ typical human years. **-1 Strength, -1 Agility, -1 Stamina** (Choose two). Physically frail but rich in experience.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "bodily age, hindrance, penalty, general, outside, physical",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Physical Attribute (Strength, Agility, or Stamina)",
        "type": "attribute",
        "value": -1,
        "mode": "penalty",
        "description": "-1 to 1 or 2 Physical Attributes (Strength, Agility, Stamina) based on age tier"
      }
    ],
    "body": "# Bodily Age\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 5 / 10 CP  \n**Type**: Physical\n\n## Description\nThe character is outside the physical prime for their species, suffering bodily limitations.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Child (10 CP)**: 7-12ish typical human years. **-1 Strength, -1 Agility, -1 Stamina** (Choose two). Small stature, physically undeveloped.\n- **Teen (5 CP)**: 12-16ish typical human years. **-1 Strength, -1 Agility, or -1 Stamina** (Choose one). Awkward growth phases.\n- **Old (5 CP)**: 60-90ish typical human years. **-1 Strength, -1 Agility, or -1 Stamina** (Choose one). Aching joints and slower reflexes.\n- **Venerable (10 CP)**: 90+ typical human years. **-1 Strength, -1 Agility, -1 Stamina** (Choose two). Physically frail but rich in experience.",
    "notes": "[Penalty] -1 to 1 or 2 Physical Attributes (Strength, Agility, Stamina) based on age tier\n[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Penalty] -1 to 1 or 2 Physical Attributes (Strength, Agility, Stamina) based on age tier",
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-clown",
    "code": "clown",
    "name": "Clown",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "A known compulsive jokester, prankster, or class clown who struggles to project authority.",
    "description": "A known compulsive jokester, prankster, or class clown who struggles to project authority.",
    "mechanics": "### Mechanics\n- **-2 Penalty** on all checks to be taken seriously (Intimidation, formal Persuasion, battlefield Command).\n- NPCs naturally assume the character is joking, bluffing, or being sarcastic.",
    "mechanic": "### Mechanics\n- **-2 Penalty** on all checks to be taken seriously (Intimidation, formal Persuasion, battlefield Command).\n- NPCs naturally assume the character is joking, bluffing, or being sarcastic.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "clown, hindrance, penalty, general, compulsive, jokester",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Clown\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 2 CP  \n**Type**: Social\n\n## Description\nA known compulsive jokester, prankster, or class clown who struggles to project authority.\n\n## Mechanics & Severity\n### Mechanics\n- **-2 Penalty** on all checks to be taken seriously (Intimidation, formal Persuasion, battlefield Command).\n- NPCs naturally assume the character is joking, bluffing, or being sarcastic.",
    "notes": "[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-covetous",
    "code": "covetous",
    "name": "Covetous",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "An overwhelming compulsion toward Greed (Money), Lechery (Lust), Ambition (Power), or Conspicuousness (Fame).",
    "description": "An overwhelming compulsion toward Greed (Money), Lechery (Lust), Ambition (Power), or Conspicuousness (Fame).",
    "mechanics": "### Tiers & Effects\n- **Compulsion Trigger**: When presented with the object of desire, make a **Will Save (DC 15 + Severity)** to avoid acting impulsively.\n- **Minor (3 CP)**: Grumbles and complains bitterly if denied.\n- **Moderate (6 CP)**: Takes dangerous tactical risks or commits social faux pas to acquire the prize.\n- **Major (9 CP)**: Will steal, betray allies, or enter combat to satisfy the craving.",
    "mechanic": "### Tiers & Effects\n- **Compulsion Trigger**: When presented with the object of desire, make a **Will Save (DC 15 + Severity)** to avoid acting impulsively.\n- **Minor (3 CP)**: Grumbles and complains bitterly if denied.\n- **Moderate (6 CP)**: Takes dangerous tactical risks or commits social faux pas to acquire the prize.\n- **Major (9 CP)**: Will steal, betray allies, or enter combat to satisfy the craving.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "covetous, hindrance, penalty, general, overwhelming, compulsion",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Covetous\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 3 / 6 / 9 CP  \n**Type**: Psychological\n\n## Description\nAn overwhelming compulsion toward Greed (Money), Lechery (Lust), Ambition (Power), or Conspicuousness (Fame).\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Compulsion Trigger**: When presented with the object of desire, make a **Will Save (DC 15 + Severity)** to avoid acting impulsively.\n- **Minor (3 CP)**: Grumbles and complains bitterly if denied.\n- **Moderate (6 CP)**: Takes dangerous tactical risks or commits social faux pas to acquire the prize.\n- **Major (9 CP)**: Will steal, betray allies, or enter combat to satisfy the craving.",
    "notes": "[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-dependent",
    "code": "dependent",
    "name": "Dependent",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Responsible for the continuous protection, feeding, and medical safety of a non-combatant NPC ward.",
    "description": "Responsible for the continuous protection, feeding, and medical safety of a non-combatant NPC ward.",
    "mechanics": "### Tiers & Effects\n- **Capable (3 CP)**: Ward feeds and dresses themselves but needs protection in combat (spouse, teenage apprentice).\n- **Needy (6 CP)**: Ward requires daily assistance, supervision, and guidance (young child, frail elder).\n- **Dependent (9 CP)**: Ward is completely helpless or requires expensive medical upkeep/stasis pod support (infant, comatose patient).",
    "mechanic": "### Tiers & Effects\n- **Capable (3 CP)**: Ward feeds and dresses themselves but needs protection in combat (spouse, teenage apprentice).\n- **Needy (6 CP)**: Ward requires daily assistance, supervision, and guidance (young child, frail elder).\n- **Dependent (9 CP)**: Ward is completely helpless or requires expensive medical upkeep/stasis pod support (infant, comatose patient).",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "dependent, hindrance, penalty, general, responsible, continuous",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Dependent\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 3 / 6 / 9 CP  \n**Type**: Social\n\n## Description\nResponsible for the continuous protection, feeding, and medical safety of a non-combatant NPC ward.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Capable (3 CP)**: Ward feeds and dresses themselves but needs protection in combat (spouse, teenage apprentice).\n- **Needy (6 CP)**: Ward requires daily assistance, supervision, and guidance (young child, frail elder).\n- **Dependent (9 CP)**: Ward is completely helpless or requires expensive medical upkeep/stasis pod support (infant, comatose patient).",
    "notes": "[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-disability",
    "code": "disability",
    "name": "Disability",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Missing limbs, paralysis, or severe mechanical impairment of bodily motor function.",
    "description": "Missing limbs, paralysis, or severe mechanical impairment of bodily motor function.",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP)**: Missing a Hand or Foot. `-2` to Athletics/Agility tasks with that limb; reduced movement if foot.\n- **Major (6 CP)**: Missing a full Limb (Arm or Leg). Cannot use two-handed gear/shields (Arm); movement speed halved (Leg).\n- **Severe (9 CP)**: Two Limbs missing or Paraplegic (Legs paralyzed). Requires wheelchair, hover-rig, or cybernetics.\n- **Crippling (18 CP)**: Quadriplegic or all limbs missing. Requires full-body life-support chassis or prosthetics.",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP)**: Missing a Hand or Foot. `-2` to Athletics/Agility tasks with that limb; reduced movement if foot.\n- **Major (6 CP)**: Missing a full Limb (Arm or Leg). Cannot use two-handed gear/shields (Arm); movement speed halved (Leg).\n- **Severe (9 CP)**: Two Limbs missing or Paraplegic (Legs paralyzed). Requires wheelchair, hover-rig, or cybernetics.\n- **Crippling (18 CP)**: Quadriplegic or all limbs missing. Requires full-body life-support chassis or prosthetics.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "disability, hindrance, penalty, general, missing, paralysis",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Disability\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 3 / 6 / 9 / 18 CP  \n**Type**: Physical\n\n## Description\nMissing limbs, paralysis, or severe mechanical impairment of bodily motor function.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP)**: Missing a Hand or Foot. `-2` to Athletics/Agility tasks with that limb; reduced movement if foot.\n- **Major (6 CP)**: Missing a full Limb (Arm or Leg). Cannot use two-handed gear/shields (Arm); movement speed halved (Leg).\n- **Severe (9 CP)**: Two Limbs missing or Paraplegic (Legs paralyzed). Requires wheelchair, hover-rig, or cybernetics.\n- **Crippling (18 CP)**: Quadriplegic or all limbs missing. Requires full-body life-support chassis or prosthetics.",
    "notes": "[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-distinctive-features",
    "code": "distinctive-features",
    "name": "Distinctive Features",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Unmistakable physical marks, alien coloration, cybernetic glow, or monstrous traits that make blending in impossible.",
    "description": "Unmistakable physical marks, alien coloration, cybernetic glow, or monstrous traits that make blending in impossible.",
    "mechanics": "### Tiers & Effects\n- **Disguisable (3 CP)**: Large facial scar, distinct tattoo, exotic hair. Can be hidden with standard Disguise check.\n- **Not-Disguisable (6 CP)**: Extra eye cluster, bioluminescent blue skin in human cities, 7-foot height. Disguise checks roll with Disadvantage.\n- **Very Obvious (9 CP)**: Blazing energy aura, stone carapace, horrific mutation. Stealth and Disguise impossible in populated areas.",
    "mechanic": "### Tiers & Effects\n- **Disguisable (3 CP)**: Large facial scar, distinct tattoo, exotic hair. Can be hidden with standard Disguise check.\n- **Not-Disguisable (6 CP)**: Extra eye cluster, bioluminescent blue skin in human cities, 7-foot height. Disguise checks roll with Disadvantage.\n- **Very Obvious (9 CP)**: Blazing energy aura, stone carapace, horrific mutation. Stealth and Disguise impossible in populated areas.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "distinctive features, hindrance, penalty, general, unmistakable, physical",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Distinctive Features\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 3 / 6 / 9 CP  \n**Type**: Physical / Social\n\n## Description\nUnmistakable physical marks, alien coloration, cybernetic glow, or monstrous traits that make blending in impossible.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Disguisable (3 CP)**: Large facial scar, distinct tattoo, exotic hair. Can be hidden with standard Disguise check.\n- **Not-Disguisable (6 CP)**: Extra eye cluster, bioluminescent blue skin in human cities, 7-foot height. Disguise checks roll with Disadvantage.\n- **Very Obvious (9 CP)**: Blazing energy aura, stone carapace, horrific mutation. Stealth and Disguise impossible in populated areas.",
    "notes": "[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-duty",
    "code": "duty",
    "name": "Duty",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 1,
    "refundBP": 1,
    "cp": -1,
    "bp": -1,
    "costs": {
      "cp": -1,
      "bp": -1
    },
    "prerequisite": "None",
    "desc": "Sworn institutional, military, or civic duty that regularly claims the character's time and obedience.",
    "description": "Sworn institutional, military, or civic duty that regularly claims the character's time and obedience.",
    "mechanics": "### Tiers & Effects\n- **Minor (1 CP)**: Occasional reserve check-ins or civic obligations.\n- **Moderate (2 CP)**: Active duty assignments and standing orders.\n- **Major (3 CP)**: Constant front-line commitment; refusal carries court-martial or exile.",
    "mechanic": "### Tiers & Effects\n- **Minor (1 CP)**: Occasional reserve check-ins or civic obligations.\n- **Moderate (2 CP)**: Active duty assignments and standing orders.\n- **Major (3 CP)**: Constant front-line commitment; refusal carries court-martial or exile.",
    "rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "tier_costs": [
      1,
      2,
      3
    ],
    "notes": "[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection."
    ],
    "keywords": "duty, obligation, military-service, sworn-oath, institutional-loyalty",
    "negative_keywords": "freelance-anarchist, deserter, self-serving",
    "modifiers": [],
    "body": "# Duty\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Social\n\n## Description\nSworn institutional, military, or civic duty that regularly claims the character's time and obedience.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Occasional reserve check-ins or civic obligations.\n- **Moderate (2 CP)**: Active duty assignments and standing orders.\n- **Major (3 CP)**: Constant front-line commitment; refusal carries court-martial or exile."
  },
  {
    "id": "disadvantage-species-elemental-vulnerability",
    "code": "elemental-vulnerability",
    "name": "Elemental Vulnerability",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "classification": "Physical",
    "type": "Physical",
    "refundCP": 4,
    "refundBP": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "prerequisite": "None",
    "desc": "Vulnerability (+2 dmg per die) to Acid, Cold, Electricity, or Fire.",
    "description": "Vulnerability (+2 dmg per die) to Acid, Cold, Electricity, or Fire.",
    "mechanics": "Select one elemental energy damage type (Acid/Corrosive, Cold/Cryo, Electricity/Voltic, or Fire/Pyro). The species suffers +2 additional damage per damage die rolled whenever taking damage of the chosen elemental type.",
    "mechanic": "Select one elemental energy damage type (Acid/Corrosive, Cold/Cryo, Electricity/Voltic, or Fire/Pyro). The species suffers +2 additional damage per damage die rolled whenever taking damage of the chosen elemental type.",
    "rules": "Hindrance: Grants 4 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 4 CP refund upon selection.",
    "keywords": "elemental vulnerability, hindrance, penalty, physical, vulnerability, electricity",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Cold",
        "type": "skill",
        "value": 2,
        "mode": "inherent",
        "description": "+2 to Cold"
      },
      {
        "target": "Electricity",
        "type": "skill",
        "value": 2,
        "mode": "inherent",
        "description": "+2 to Electricity"
      },
      {
        "target": "Fire",
        "type": "skill",
        "value": 2,
        "mode": "inherent",
        "description": "+2 to Fire"
      },
      {
        "target": "Dmg per die",
        "type": "skill",
        "value": 2,
        "mode": "inherent",
        "description": "+2 to Dmg per die"
      }
    ],
    "body": "# Elemental Vulnerability\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Physical  \n\n## Description\nVulnerability (+2 dmg per die) to Acid, Cold, Electricity, or Fire.\n\n## Mechanics & Severity\nSelect one elemental energy damage type (Acid/Corrosive, Cold/Cryo, Electricity/Voltic, or Fire/Pyro). The species suffers +2 additional damage per damage die rolled whenever taking damage of the chosen elemental type.",
    "notes": "[Modifier] +2 to Cold\n[Modifier] +2 to Electricity\n[Modifier] +2 to Fire\n[Modifier] +2 to Dmg per die\n[Rule] Hindrance: Grants 4 CP refund upon selection.",
    "notesList": [
      "[Modifier] +2 to Cold",
      "[Modifier] +2 to Electricity",
      "[Modifier] +2 to Fire",
      "[Modifier] +2 to Dmg per die",
      "[Rule] Hindrance: Grants 4 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-emotional-issues",
    "code": "emotional-issues",
    "name": "Emotional Issues",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Severe emotional volatility, mood swings, rage triggers, or trauma-induced freezing under pressure.",
    "description": "Severe emotional volatility, mood swings, rage triggers, or trauma-induced freezing under pressure.",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP)**: Mood swings. `-2` penalty to social interactions when under stress.\n- **Moderate (6 CP)**: Outbursts or deep withdrawal. Make **Will Save (DC 15)** under duress or become *Stunned* for 1 round.\n- **Major (9 CP)**: Debilitating hysteria or catatonia. Make **Will Save (DC 20)** at start of any round where damage is taken to act normally.\n- **Severe (12 CP)**: Crippling instability. Permanent **-2 to Will saves**. Must pass **Will Save (DC 18)** at start of each combat turn or become *Panicked*, *Paralyzed*, or *Staggered*.",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP)**: Mood swings. `-2` penalty to social interactions when under stress.\n- **Moderate (6 CP)**: Outbursts or deep withdrawal. Make **Will Save (DC 15)** under duress or become *Stunned* for 1 round.\n- **Major (9 CP)**: Debilitating hysteria or catatonia. Make **Will Save (DC 20)** at start of any round where damage is taken to act normally.\n- **Severe (12 CP)**: Crippling instability. Permanent **-2 to Will saves**. Must pass **Will Save (DC 18)** at start of each combat turn or become *Panicked*, *Paralyzed*, or *Staggered*.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "emotional issues, hindrance, penalty, general, severe, emotional",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Will",
        "type": "save",
        "value": -2,
        "mode": "inherent",
        "description": "-2 on Will Checks"
      },
      {
        "target": "Social inter",
        "type": "skill",
        "value": -2,
        "mode": "penalty",
        "description": "-2 to Social inter"
      }
    ],
    "body": "# Emotional Issues\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 3 / 6 / 9 / 12 CP  \n**Type**: Psychological\n\n## Description\nSevere emotional volatility, mood swings, rage triggers, or trauma-induced freezing under pressure.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP)**: Mood swings. `-2` penalty to social interactions when under stress.\n- **Moderate (6 CP)**: Outbursts or deep withdrawal. Make **Will Save (DC 15)** under duress or become *Stunned* for 1 round.\n- **Major (9 CP)**: Debilitating hysteria or catatonia. Make **Will Save (DC 20)** at start of any round where damage is taken to act normally.\n- **Severe (12 CP)**: Crippling instability. Permanent **-2 to Will saves**. Must pass **Will Save (DC 18)** at start of each combat turn or become *Panicked*, *Paralyzed*, or *Staggered*.",
    "notes": "[Penalty] -2 on Will Checks\n[Penalty] -2 to Social inter\n[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Penalty] -2 on Will Checks",
      "[Penalty] -2 to Social inter",
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-enemy",
    "code": "enemy",
    "name": "Enemy",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 1,
    "refundBP": 1,
    "cp": -1,
    "bp": -1,
    "costs": {
      "cp": -1,
      "bp": -1
    },
    "prerequisite": "None",
    "desc": "A hostile individual or faction actively working to harm, capture, or eliminate the character.",
    "description": "A hostile individual or faction actively working to harm, capture, or eliminate the character.",
    "mechanics": "### Tiers & Effects\n- **Minor (1 CP)**: Local enemy or minor bounty hunter.\n- **Moderate (2 CP)**: Dangerous nemesis or regional syndicate.\n- **Major (3 CP)**: Relentless sector-wide hunter or powerful faction.",
    "mechanic": "### Tiers & Effects\n- **Minor (1 CP)**: Local enemy or minor bounty hunter.\n- **Moderate (2 CP)**: Dangerous nemesis or regional syndicate.\n- **Major (3 CP)**: Relentless sector-wide hunter or powerful faction.",
    "rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "tier_costs": [
      1,
      2,
      3
    ],
    "notes": "[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection."
    ],
    "keywords": "enemy, nemesis, bounty-target, vendetta, hunted",
    "negative_keywords": "untouchable-diplomat, anonymous-hermit, universally-beloved",
    "modifiers": [],
    "body": "# Enemy\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Social / Background\n\n## Description\nA hostile individual or faction actively working to harm, capture, or eliminate the character.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Local enemy or minor bounty hunter.\n- **Moderate (2 CP)**: Dangerous nemesis or regional syndicate.\n- **Major (3 CP)**: Relentless sector-wide hunter or powerful faction."
  },
  {
    "id": "disadvantage-extreme-morality",
    "code": "extreme-morality",
    "name": "Extreme Morality",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Unshakeable moral dogma aligned with cosmic poles (Good, Evil, Law, Chaos) that the character cannot violate.",
    "description": "Unshakeable moral dogma aligned with cosmic poles (Good, Evil, Law, Chaos) that the character cannot violate.",
    "mechanics": "### Tiers & Effects\n- **Minor (4 CP)**: Refuses to perform actions contrary to personal cosmic alignment.\n- **Moderate (8 CP)**: Actively intervenes to stop allies or bystanders from violating moral code.\n- **Major (12 CP)**: Violently opposes moral antithesis, even facing certain death.",
    "mechanic": "### Tiers & Effects\n- **Minor (4 CP)**: Refuses to perform actions contrary to personal cosmic alignment.\n- **Moderate (8 CP)**: Actively intervenes to stop allies or bystanders from violating moral code.\n- **Major (12 CP)**: Violently opposes moral antithesis, even facing certain death.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "extreme morality, hindrance, penalty, general, unshakeable, aligned",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Extreme Morality\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 4 / 8 / 12 CP  \n**Type**: Psychological / Metaphysical\n\n## Description\nUnshakeable moral dogma aligned with cosmic poles (Good, Evil, Law, Chaos) that the character cannot violate.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (4 CP)**: Refuses to perform actions contrary to personal cosmic alignment.\n- **Moderate (8 CP)**: Actively intervenes to stop allies or bystanders from violating moral code.\n- **Major (12 CP)**: Violently opposes moral antithesis, even facing certain death.",
    "notes": "[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-fragile-frame",
    "code": "fragile-frame",
    "name": "Fragile Frame",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 2,
    "refundBP": 2,
    "cp": -2,
    "bp": -2,
    "costs": {
      "cp": -2,
      "bp": -2
    },
    "prerequisite": "None",
    "desc": "Outside of a mecha or protective containment pod, the organism has an extremely fragile physiology and suffers a -2 penalty to all physical saving throws.",
    "description": "Outside of a mecha or protective containment pod, the organism has an extremely fragile physiology and suffers a -2 penalty to all physical saving throws.",
    "mechanics": "* **Physical Save Penalty:** Outside of a mecha cockpit or armored containment pod, the character suffers a **-2 penalty to all physical saving throws** (Fortitude, Reflex, and Stamina-based endurance checks).\n* **Vulnerable to Trauma:** When exposed directly to kinetic explosions or bludgeoning attacks, any knockdown or stagger condition applied to the character increases in duration by 1 round.",
    "mechanic": "* **Physical Save Penalty:** Outside of a mecha cockpit or armored containment pod, the character suffers a **-2 penalty to all physical saving throws** (Fortitude, Reflex, and Stamina-based endurance checks).\n* **Vulnerable to Trauma:** When exposed directly to kinetic explosions or bludgeoning attacks, any knockdown or stagger condition applied to the character increases in duration by 1 round.",
    "rules": "Hindrance: Grants 2 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 2 CP refund upon selection.",
    "keywords": "fragile-frame, syndess, larva, soft-dermis, physical-penalty, hindrance",
    "negative_keywords": "sturdy, resilient, durable",
    "modifiers": [
      {
        "target": "Physical",
        "type": "skill",
        "value": -2,
        "mode": "penalty",
        "description": "-2 to Physical"
      }
    ],
    "body": "# Fragile Frame\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted / Refund**: 2 CP  \n**Type**: Physical  \n\n## Description\nThe Syndess has evolved strictly for symbiotic cybernetic integration. In their exposed larval state outside a biomorphic mecha chassis or sealed nutrient tube, their soft translucent dermis and slender segmental frame lack structural reinforcement against concussive forces, environmental shocks, and atmospheric pressures.\n\n## Mechanics & Severity\n* **Physical Save Penalty:** Outside of a mecha cockpit or armored containment pod, the character suffers a **-2 penalty to all physical saving throws** (Fortitude, Reflex, and Stamina-based endurance checks).\n* **Vulnerable to Trauma:** When exposed directly to kinetic explosions or bludgeoning attacks, any knockdown or stagger condition applied to the character increases in duration by 1 round.",
    "notes": "[Penalty] -2 to Physical\n[Rule] Hindrance: Grants 2 CP refund upon selection.",
    "notesList": [
      "[Penalty] -2 to Physical",
      "[Rule] Hindrance: Grants 2 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-habit",
    "code": "habit",
    "name": "Habit",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 1,
    "refundBP": 1,
    "cp": -1,
    "bp": -1,
    "costs": {
      "cp": -1,
      "bp": -1
    },
    "prerequisite": "None",
    "desc": "An ingrained behavioral tic, ritual, or mild vice that grates on others or distracts the character.",
    "description": "An ingrained behavioral tic, ritual, or mild vice that grates on others or distracts the character.",
    "mechanics": "### Tiers & Effects\n- **Minor (1 CP)**: Quirky tic or habit.\n- **Moderate (2 CP)**: Distracting compulsion (`-1` to social or concentration checks when denied).\n- **Major (3 CP)**: Severe ritualistic habit (`-2` to Will/Social checks when prevented).",
    "mechanic": "### Tiers & Effects\n- **Minor (1 CP)**: Quirky tic or habit.\n- **Moderate (2 CP)**: Distracting compulsion (`-1` to social or concentration checks when denied).\n- **Major (3 CP)**: Severe ritualistic habit (`-2` to Will/Social checks when prevented).",
    "rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "tier_costs": [
      1,
      2,
      3
    ],
    "notes": "[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "notesList": [
      "[Penalty] -2 on Will Checks",
      "[Penalty] -1 to Social",
      "[Penalty] -2 to Social",
      "[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection."
    ],
    "keywords": "habit, compulsion, tic, vice, behavioral-quirk",
    "negative_keywords": "machine-discipline, ascetic-perfection, robotic-precision",
    "modifiers": [
      {
        "target": "Will",
        "type": "save",
        "value": -2,
        "mode": "inherent",
        "description": "-2 on Will Checks"
      },
      {
        "target": "Social",
        "type": "skill",
        "value": -1,
        "mode": "penalty",
        "description": "-1 to Social"
      },
      {
        "target": "Social",
        "type": "skill",
        "value": -2,
        "mode": "penalty",
        "description": "-2 to Social"
      }
    ],
    "body": "# Habit\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Psychological\n\n## Description\nAn ingrained behavioral tic, ritual, or mild vice that grates on others or distracts the character.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Quirky tic or habit.\n- **Moderate (2 CP)**: Distracting compulsion (`-1` to social or concentration checks when denied).\n- **Major (3 CP)**: Severe ritualistic habit (`-2` to Will/Social checks when prevented)."
  },
  {
    "id": "disadvantage-hatred",
    "code": "hatred",
    "name": "Hatred",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Deep prejudice, visceral loathing, or blood-feud hatred directed against a specific species, faction, or creed.",
    "description": "Deep prejudice, visceral loathing, or blood-feud hatred directed against a specific species, faction, or creed.",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP)**: Disgust & Prejudice. `-2` to all Social checks with target group.\n- **Moderate (6 CP)**: Loathing. Must pass a **Will Save (DC 15)** to assist, heal, or cooperate with them.\n- **Major (9 CP)**: Violent animosity. Must pass a **Will Save (DC 18)** *not* to attack or sabotage them on sight.",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP)**: Disgust & Prejudice. `-2` to all Social checks with target group.\n- **Moderate (6 CP)**: Loathing. Must pass a **Will Save (DC 15)** to assist, heal, or cooperate with them.\n- **Major (9 CP)**: Violent animosity. Must pass a **Will Save (DC 18)** *not* to attack or sabotage them on sight.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "hatred, hindrance, penalty, general, prejudice, visceral",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Social",
        "type": "skill",
        "value": -2,
        "mode": "penalty",
        "description": "-2 to Social"
      }
    ],
    "body": "# Hatred\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 3 / 6 / 9 CP  \n**Type**: Psychological\n\n## Description\nDeep prejudice, visceral loathing, or blood-feud hatred directed against a specific species, faction, or creed.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP)**: Disgust & Prejudice. `-2` to all Social checks with target group.\n- **Moderate (6 CP)**: Loathing. Must pass a **Will Save (DC 15)** to assist, heal, or cooperate with them.\n- **Major (9 CP)**: Violent animosity. Must pass a **Will Save (DC 18)** *not* to attack or sabotage them on sight.",
    "notes": "[Penalty] -2 to Social\n[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Penalty] -2 to Social",
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-honorable",
    "code": "honorable",
    "name": "Honorable",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Bound by an inflexible code of chivalry, bushido, rules of engagement, or strict honesty.",
    "description": "Bound by an inflexible code of chivalry, bushido, rules of engagement, or strict honesty.",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP)**: Gentlemanly conduct. Refuses to cheat at games or strike from behind.\n- **Moderate (6 CP)**: Code of Honor. Won't attack an unarmed foe, won't tell deliberate lies, accepts formal surrenders.\n- **Major (9 CP)**: Absolute Pacifism or Unbreakable Oath. Cannot break word or harm a living being even to save own life.",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP)**: Gentlemanly conduct. Refuses to cheat at games or strike from behind.\n- **Moderate (6 CP)**: Code of Honor. Won't attack an unarmed foe, won't tell deliberate lies, accepts formal surrenders.\n- **Major (9 CP)**: Absolute Pacifism or Unbreakable Oath. Cannot break word or harm a living being even to save own life.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "honorable, hindrance, penalty, general, inflexible, chivalry",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Honorable\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 3 / 6 / 9 CP  \n**Type**: Psychological\n\n## Description\nBound by an inflexible code of chivalry, bushido, rules of engagement, or strict honesty.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP)**: Gentlemanly conduct. Refuses to cheat at games or strike from behind.\n- **Moderate (6 CP)**: Code of Honor. Won't attack an unarmed foe, won't tell deliberate lies, accepts formal surrenders.\n- **Major (9 CP)**: Absolute Pacifism or Unbreakable Oath. Cannot break word or harm a living being even to save own life.",
    "notes": "[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-humorless",
    "code": "humorless",
    "name": "Humorless",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Takes every statement literally and lacks the ability to parse sarcasm, dry humor, or double entendres.",
    "description": "Takes every statement literally and lacks the ability to parse sarcasm, dry humor, or double entendres.",
    "mechanics": "### Mechanics\n- **-2 Penalty** to Insight and Social checks involving nuance, sarcasm, subtext, innuendo, or metaphors.",
    "mechanic": "### Mechanics\n- **-2 Penalty** to Insight and Social checks involving nuance, sarcasm, subtext, innuendo, or metaphors.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "humorless, hindrance, penalty, general, statement, literally",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Insight",
        "type": "skill",
        "value": -2,
        "mode": "penalty",
        "description": "-2 to Insight"
      },
      {
        "target": "Social",
        "type": "skill",
        "value": -2,
        "mode": "penalty",
        "description": "-2 to Social"
      }
    ],
    "body": "# Humorless\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 2 CP  \n**Type**: Social\n\n## Description\nTakes every statement literally and lacks the ability to parse sarcasm, dry humor, or double entendres.\n\n## Mechanics & Severity\n### Mechanics\n- **-2 Penalty** to Insight and Social checks involving nuance, sarcasm, subtext, innuendo, or metaphors.",
    "notes": "[Penalty] -2 to Insight\n[Penalty] -2 to Social\n[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Penalty] -2 to Insight",
      "[Penalty] -2 to Social",
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-impaired-sense",
    "code": "impaired-sense",
    "name": "Impaired Sense",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "One primary sensory organ is partially damaged or weak (e.g., Near-Sighted, Hard of Hearing, Nerve Damage).",
    "description": "One primary sensory organ is partially damaged or weak (e.g., Near-Sighted, Hard of Hearing, Nerve Damage).",
    "mechanics": "### Mechanics\n- **Alertness and Perception Checks** relying on the chosen sense are permanently made with **Disadvantage**.",
    "mechanic": "### Mechanics\n- **Alertness and Perception Checks** relying on the chosen sense are permanently made with **Disadvantage**.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "impaired sense, hindrance, penalty, general, primary, sensory",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Impaired Sense\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 4 CP  \n**Type**: Physical\n\n## Description\nOne primary sensory organ is partially damaged or weak (e.g., Near-Sighted, Hard of Hearing, Nerve Damage).\n\n## Mechanics & Severity\n### Mechanics\n- **Alertness and Perception Checks** relying on the chosen sense are permanently made with **Disadvantage**.",
    "notes": "[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-species-light-blindness",
    "code": "light-blindness",
    "name": "Light Blindness",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "classification": "Sensory",
    "type": "Sensory",
    "refundCP": 4,
    "refundBP": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "prerequisite": "Darkvision / Dark Sight",
    "desc": "Abrupt exposure to bright light blinds for 1 round; then dazzled. Req: Darkvision.",
    "description": "Abrupt exposure to bright light blinds for 1 round; then dazzled. Req: Darkvision.",
    "mechanics": "Requirements: Darkvision / Dark Sight. Abrupt exposure to bright sunlight, flashbangs, or intense illumination permanently tuned to subterranean darkness blinds the creature for 1 full combat round. In subsequent rounds of continuous exposure, the character remains Dazzled (–1 penalty on attack rolls and sight-based Perception checks).",
    "mechanic": "Requirements: Darkvision / Dark Sight. Abrupt exposure to bright sunlight, flashbangs, or intense illumination permanently tuned to subterranean darkness blinds the creature for 1 full combat round. In subsequent rounds of continuous exposure, the character remains Dazzled (–1 penalty on attack rolls and sight-based Perception checks).",
    "rules": "Hindrance: Grants 4 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 4 CP refund upon selection.",
    "keywords": "light blindness, hindrance, penalty, sensory, abrupt, exposure",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Light Blindness\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Sensory  \n**Prerequisites**: Darkvision / Dark Sight  \n\n## Description\nAbrupt exposure to bright light blinds for 1 round; then dazzled. Req: Darkvision.\n\n## Mechanics & Severity\nRequirements: Darkvision / Dark Sight. Abrupt exposure to bright sunlight, flashbangs, or intense illumination permanently tuned to subterranean darkness blinds the creature for 1 full combat round. In subsequent rounds of continuous exposure, the character remains Dazzled (–1 penalty on attack rolls and sight-based Perception checks).",
    "notes": "[Rule] Hindrance: Grants 4 CP refund upon selection.\n[Prerequisite] Darkvision / Dark Sight",
    "notesList": [
      "[Rule] Hindrance: Grants 4 CP refund upon selection.",
      "[Prerequisite] Darkvision / Dark Sight"
    ]
  },
  {
    "id": "disadvantage-species-light-sensitivity",
    "code": "light-sensitivity",
    "name": "Light Sensitivity",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "classification": "Sensory",
    "type": "Sensory",
    "refundCP": 2,
    "refundBP": 2,
    "cp": -2,
    "bp": -2,
    "costs": {
      "cp": -2,
      "bp": -2
    },
    "prerequisite": "Darkvision / Dark Sight",
    "desc": "Dazzled in bright sunlight. Req: Darkvision.",
    "description": "Dazzled in bright sunlight. Req: Darkvision.",
    "mechanics": "Requirements: Darkvision / Dark Sight. Optical photoreceptors are overly sensitive to solar radiation. While operating in direct, unshielded bright sunlight or equivalent daylight-level illumination, the character is permanently Dazzled (–1 penalty on attack rolls and sight-based Perception checks).",
    "mechanic": "Requirements: Darkvision / Dark Sight. Optical photoreceptors are overly sensitive to solar radiation. While operating in direct, unshielded bright sunlight or equivalent daylight-level illumination, the character is permanently Dazzled (–1 penalty on attack rolls and sight-based Perception checks).",
    "rules": "Hindrance: Grants 2 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 2 CP refund upon selection.",
    "keywords": "light sensitivity, hindrance, penalty, sensory, dazzled, bright",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Light Sensitivity\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +2 CP (Cost: -2 CP)  \n**Type**: Sensory  \n**Prerequisites**: Darkvision / Dark Sight  \n\n## Description\nDazzled in bright sunlight. Req: Darkvision.\n\n## Mechanics & Severity\nRequirements: Darkvision / Dark Sight. Optical photoreceptors are overly sensitive to solar radiation. While operating in direct, unshielded bright sunlight or equivalent daylight-level illumination, the character is permanently Dazzled (–1 penalty on attack rolls and sight-based Perception checks).",
    "notes": "[Rule] Hindrance: Grants 2 CP refund upon selection.\n[Prerequisite] Darkvision / Dark Sight",
    "notesList": [
      "[Rule] Hindrance: Grants 2 CP refund upon selection.",
      "[Prerequisite] Darkvision / Dark Sight"
    ]
  },
  {
    "id": "disadvantage-lost-sense",
    "code": "lost-sense",
    "name": "Lost Sense",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Complete biological absence or destruction of one of the character's primary sensory channels.",
    "description": "Complete biological absence or destruction of one of the character's primary sensory channels.",
    "mechanics": "### Tiers & Effects\n- **3 CP**: Total loss of **Taste or Smell**. Immune to scent-based nausea/gas sickness, but cannot smell toxins or smoke.\n- **6 CP**: Total loss of **Touch (Numbness)** or **Hearing (Deafness)**. `-4` to fine Agility (if Numb) or auto-fail all acoustic checks (if Deaf).\n- **9 CP**: Total loss of **Sight (Blindness)**. Automatically fails visual checks; 50% miss chance in combat unless using blind-fight/meta senses.",
    "mechanic": "### Tiers & Effects\n- **3 CP**: Total loss of **Taste or Smell**. Immune to scent-based nausea/gas sickness, but cannot smell toxins or smoke.\n- **6 CP**: Total loss of **Touch (Numbness)** or **Hearing (Deafness)**. `-4` to fine Agility (if Numb) or auto-fail all acoustic checks (if Deaf).\n- **9 CP**: Total loss of **Sight (Blindness)**. Automatically fails visual checks; 50% miss chance in combat unless using blind-fight/meta senses.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "lost sense, hindrance, penalty, general, complete, biological",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Fine Agility if Numb",
        "type": "skill",
        "value": -4,
        "mode": "penalty",
        "description": "-4 to Fine Agility if Numb"
      },
      {
        "target": "Auto-fail all acoustic",
        "type": "skill",
        "value": -4,
        "mode": "penalty",
        "description": "-4 to Auto-fail all acoustic"
      }
    ],
    "body": "# Lost Sense\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 3 / 6 / 9 CP  \n**Type**: Physical\n\n## Description\nComplete biological absence or destruction of one of the character's primary sensory channels.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **3 CP**: Total loss of **Taste or Smell**. Immune to scent-based nausea/gas sickness, but cannot smell toxins or smoke.\n- **6 CP**: Total loss of **Touch (Numbness)** or **Hearing (Deafness)**. `-4` to fine Agility (if Numb) or auto-fail all acoustic checks (if Deaf).\n- **9 CP**: Total loss of **Sight (Blindness)**. Automatically fails visual checks; 50% miss chance in combat unless using blind-fight/meta senses.",
    "notes": "[Penalty] -4 to Fine Agility if Numb\n[Penalty] -4 to Auto-fail all acoustic\n[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Penalty] -4 to Fine Agility if Numb",
      "[Penalty] -4 to Auto-fail all acoustic",
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-mental-issues",
    "code": "mental-issues",
    "name": "Mental Issues",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Neurodivergence, chronic amnesia, hallucinations, severe cognitive blocks, or traumatic brain injuries.",
    "description": "Neurodivergence, chronic amnesia, hallucinations, severe cognitive blocks, or traumatic brain injuries.",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP)**: Mild distraction or fixation. `-2` to Concentration checks.\n- **Moderate (6 CP)**: Stress confusion. Suffer **-2 penalty to all mental checks** when under duress.\n- **Major (9 CP)**: Hallucinogenic / Dissociative. Suffer **-4 penalty to Perception**; struggles to distinguish reality from delusion.\n- **Severe (12 CP)**: Catatonic / Paralyzing Anxiety. When triggered, character cannot initiate attacks or complex actions, taking only defensive actions.",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP)**: Mild distraction or fixation. `-2` to Concentration checks.\n- **Moderate (6 CP)**: Stress confusion. Suffer **-2 penalty to all mental checks** when under duress.\n- **Major (9 CP)**: Hallucinogenic / Dissociative. Suffer **-4 penalty to Perception**; struggles to distinguish reality from delusion.\n- **Severe (12 CP)**: Catatonic / Paralyzing Anxiety. When triggered, character cannot initiate attacks or complex actions, taking only defensive actions.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "mental issues, hindrance, penalty, general, neurodivergence, chronic",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Concentration",
        "type": "save",
        "value": -2,
        "mode": "inherent",
        "description": "-2 on Concentration Checks"
      },
      {
        "target": "Mental",
        "type": "skill",
        "value": -2,
        "mode": "penalty",
        "description": "-2 to Mental"
      }
    ],
    "body": "# Mental Issues\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 3 / 6 / 9 / 12 CP  \n**Type**: Mental\n\n## Description\nNeurodivergence, chronic amnesia, hallucinations, severe cognitive blocks, or traumatic brain injuries.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP)**: Mild distraction or fixation. `-2` to Concentration checks.\n- **Moderate (6 CP)**: Stress confusion. Suffer **-2 penalty to all mental checks** when under duress.\n- **Major (9 CP)**: Hallucinogenic / Dissociative. Suffer **-4 penalty to Perception**; struggles to distinguish reality from delusion.\n- **Severe (12 CP)**: Catatonic / Paralyzing Anxiety. When triggered, character cannot initiate attacks or complex actions, taking only defensive actions.",
    "notes": "[Penalty] -2 on Concentration Checks\n[Penalty] -2 to Mental\n[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Penalty] -2 on Concentration Checks",
      "[Penalty] -2 to Mental",
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-minority",
    "code": "minority",
    "name": "Minority",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Belonging to an oppressed, feared, or heavily stigmatized demographic, species, or creed in the sector.",
    "description": "Belonging to an oppressed, feared, or heavily stigmatized demographic, species, or creed in the sector.",
    "mechanics": "### Mechanics\n- Gains the **Xeno / Social Stigma** modifier.\n- Prices for goods/services are 20-50% higher; law enforcement treats character with extreme suspicion; initial NPC reactions start as *Unfriendly* or *Hostile*.",
    "mechanic": "### Mechanics\n- Gains the **Xeno / Social Stigma** modifier.\n- Prices for goods/services are 20-50% higher; law enforcement treats character with extreme suspicion; initial NPC reactions start as *Unfriendly* or *Hostile*.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "minority, hindrance, penalty, general, belonging, oppressed",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Minority\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 2+ CP  \n**Type**: Social\n\n## Description\nBelonging to an oppressed, feared, or heavily stigmatized demographic, species, or creed in the sector.\n\n## Mechanics & Severity\n### Mechanics\n- Gains the **Xeno / Social Stigma** modifier.\n- Prices for goods/services are 20-50% higher; law enforcement treats character with extreme suspicion; initial NPC reactions start as *Unfriendly* or *Hostile*.",
    "notes": "[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-mute",
    "code": "mute",
    "name": "Mute",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Lacking vocal cords or biological capacity for verbal speech.",
    "description": "Lacking vocal cords or biological capacity for verbal speech.",
    "mechanics": "### Mechanics\n- Cannot speak aloud. Cannot cast invocations requiring Verbal components. Must communicate via sign language, datapad text, or telepathy.",
    "mechanic": "### Mechanics\n- Cannot speak aloud. Cannot cast invocations requiring Verbal components. Must communicate via sign language, datapad text, or telepathy.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "mute, hindrance, penalty, general, lacking, biological",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Mute\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 2 CP  \n**Type**: Physical\n\n## Description\nLacking vocal cords or biological capacity for verbal speech.\n\n## Mechanics & Severity\n### Mechanics\n- Cannot speak aloud. Cannot cast invocations requiring Verbal components. Must communicate via sign language, datapad text, or telepathy.",
    "notes": "[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-species-negative-energy-affinity",
    "code": "negative-energy-affinity",
    "name": "Negative Energy Affinity",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "classification": "Meta",
    "type": "Meta",
    "refundCP": 4,
    "refundBP": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "prerequisite": "None",
    "desc": "Alive, but harmed by positive/healed by negative energy (like undead).",
    "description": "Alive, but harmed by positive/healed by negative energy (like undead).",
    "mechanics": "Though biologically alive, the creature's metaphysical matrix reacts inversely to life force energies: positive/radiant healing spells and standard medical nanites cause damage instead of healing, while negative/entropic/necrotic energy effects restore Health and Vitality.",
    "mechanic": "Though biologically alive, the creature's metaphysical matrix reacts inversely to life force energies: positive/radiant healing spells and standard medical nanites cause damage instead of healing, while negative/entropic/necrotic energy effects restore Health and Vitality.",
    "rules": "Hindrance: Grants 4 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 4 CP refund upon selection.",
    "keywords": "negative energy affinity, hindrance, penalty, meta, harmed, positive/healed",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Negative Energy Affinity\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Meta  \n\n## Description\nAlive, but harmed by positive/healed by negative energy (like undead).\n\n## Mechanics & Severity\nThough biologically alive, the creature's metaphysical matrix reacts inversely to life force energies: positive/radiant healing spells and standard medical nanites cause damage instead of healing, while negative/entropic/necrotic energy effects restore Health and Vitality.",
    "notes": "[Rule] Hindrance: Grants 4 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 4 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-nightmares",
    "code": "nightmares",
    "name": "Nightmares",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Plagued by psychic echoes, traumatic memories, or horrifying supernatural dreams.",
    "description": "Plagued by psychic echoes, traumatic memories, or horrifying supernatural dreams.",
    "mechanics": "### Mechanics\n- After every Long Rest, roll **1d10**. On a **1**, the character suffers night terrors and gains **no benefit from the rest**, starting the day **Fatigued** (`-2` to all actions).",
    "mechanic": "### Mechanics\n- After every Long Rest, roll **1d10**. On a **1**, the character suffers night terrors and gains **no benefit from the rest**, starting the day **Fatigued** (`-2` to all actions).",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "nightmares, hindrance, penalty, general, plagued, psychic",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Condition: Fatigued",
        "type": "condition",
        "value": -2,
        "mode": "penalty",
        "description": "Inflicts Fatigued condition (-2 to all actions)"
      }
    ],
    "body": "# Nightmares\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 2 CP  \n**Type**: Mental\n\n## Description\nPlagued by psychic echoes, traumatic memories, or horrifying supernatural dreams.\n\n## Mechanics & Severity\n### Mechanics\n- After every Long Rest, roll **1d10**. On a **1**, the character suffers night terrors and gains **no benefit from the rest**, starting the day **Fatigued** (`-2` to all actions).",
    "notes": "[Penalty] Inflicts Fatigued condition (-2 to all actions)\n[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Penalty] Inflicts Fatigued condition (-2 to all actions)",
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-obligation",
    "code": "obligation",
    "name": "Obligation",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Bound by contractual feudal duty, military service, syndicate blood oath, or patron servitude.",
    "description": "Bound by contractual feudal duty, military service, syndicate blood oath, or patron servitude.",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP)**: Weekly report-ins, minor tithes, or regular civic duty.\n- **Moderate (6 CP)**: Must perform dangerous missions on demand or surrender 25% of all earned revenue.\n- **Major (9 CP)**: Total servitude. The character is a sworn thrall, indentured slave, or sacred avatar with zero personal assets.",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP)**: Weekly report-ins, minor tithes, or regular civic duty.\n- **Moderate (6 CP)**: Must perform dangerous missions on demand or surrender 25% of all earned revenue.\n- **Major (9 CP)**: Total servitude. The character is a sworn thrall, indentured slave, or sacred avatar with zero personal assets.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "obligation, hindrance, penalty, general, contractual, feudal",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Obligation\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 3 / 6 / 9 CP  \n**Type**: Social\n\n## Description\nBound by contractual feudal duty, military service, syndicate blood oath, or patron servitude.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP)**: Weekly report-ins, minor tithes, or regular civic duty.\n- **Moderate (6 CP)**: Must perform dangerous missions on demand or surrender 25% of all earned revenue.\n- **Major (9 CP)**: Total servitude. The character is a sworn thrall, indentured slave, or sacred avatar with zero personal assets.",
    "notes": "[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-obsession",
    "code": "obsession",
    "name": "Obsession",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 1,
    "refundBP": 1,
    "cp": -1,
    "bp": -1,
    "costs": {
      "cp": -1,
      "bp": -1
    },
    "prerequisite": "None",
    "desc": "An all-consuming fixation on a goal, mystery, person, or ideal that overrides caution.",
    "description": "An all-consuming fixation on a goal, mystery, person, or ideal that overrides caution.",
    "mechanics": "### Tiers & Effects\n- **Minor (1 CP)**: Persistent preoccupation.\n- **Moderate (2 CP)**: Requires a Will Save (DC 15) to ignore a lead related to the obsession.\n- **Major (3 CP)**: Consuming monomania; prioritizes the obsession over personal survival.",
    "mechanic": "### Tiers & Effects\n- **Minor (1 CP)**: Persistent preoccupation.\n- **Moderate (2 CP)**: Requires a Will Save (DC 15) to ignore a lead related to the obsession.\n- **Major (3 CP)**: Consuming monomania; prioritizes the obsession over personal survival.",
    "rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "tier_costs": [
      1,
      2,
      3
    ],
    "notes": "[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection."
    ],
    "keywords": "obsession, fixation, monomania, driven, relentless-pursuit",
    "negative_keywords": "apathetic, detached-observer, carefree",
    "modifiers": [],
    "body": "# Obsession\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Psychological\n\n## Description\nAn all-consuming fixation on a goal, mystery, person, or ideal that overrides caution.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Persistent preoccupation.\n- **Moderate (2 CP)**: Requires a Will Save (DC 15) to ignore a lead related to the obsession.\n- **Major (3 CP)**: Consuming monomania; prioritizes the obsession over personal survival."
  },
  {
    "id": "disadvantage-phobia",
    "code": "phobia",
    "name": "Phobia",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 1,
    "refundBP": 1,
    "cp": -1,
    "bp": -1,
    "costs": {
      "cp": -1,
      "bp": -1
    },
    "prerequisite": "None",
    "desc": "An irrational, visceral terror of a specific stimulus, environment, or creature type.",
    "description": "An irrational, visceral terror of a specific stimulus, environment, or creature type.",
    "mechanics": "### Tiers & Effects\n- **Minor (1 CP)**: Unsettled (`-1` to checks in presence of trigger).\n- **Moderate (2 CP)**: Shaken (`-2` to checks; Will Save DC 15 to approach).\n- **Major (3 CP)**: Panicked (Will Save DC 18 or flee/freeze when confronted with trigger).",
    "mechanic": "### Tiers & Effects\n- **Minor (1 CP)**: Unsettled (`-1` to checks in presence of trigger).\n- **Moderate (2 CP)**: Shaken (`-2` to checks; Will Save DC 15 to approach).\n- **Major (3 CP)**: Panicked (Will Save DC 18 or flee/freeze when confronted with trigger).",
    "rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "tier_costs": [
      1,
      2,
      3
    ],
    "notes": "[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "notesList": [
      "[Penalty] -1 to Checks in presence of trigger",
      "[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection."
    ],
    "keywords": "phobia, visceral-terror, trauma-trigger, panic-response",
    "negative_keywords": "fearless, cybernetic-emotionless, stoic-immunity",
    "modifiers": [
      {
        "target": "Checks in presence of trigger",
        "type": "skill",
        "value": -1,
        "mode": "penalty",
        "description": "-1 to Checks in presence of trigger"
      }
    ],
    "body": "# Phobia\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Psychological\n\n## Description\nAn irrational, visceral terror of a specific stimulus, environment, or creature type.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Unsettled (`-1` to checks in presence of trigger).\n- **Moderate (2 CP)**: Shaken (`-2` to checks; Will Save DC 15 to approach).\n- **Major (3 CP)**: Panicked (Will Save DC 18 or flee/freeze when confronted with trigger)."
  },
  {
    "id": "disadvantage-species-ponderous",
    "code": "ponderous",
    "name": "Ponderous (Disadvantage)",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "classification": "Movement",
    "type": "Movement",
    "refundCP": 4,
    "refundBP": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "prerequisite": "None",
    "desc": "Base Speed -20 feet. (BP Gain) *",
    "description": "Base Speed -20 feet. (BP Gain) *",
    "mechanics": "The species suffers a -20 foot penalty to their base ground movement speed (reducing standard 30 ft speed to 10 ft). Note: A species may only select one base speed modifier trait.",
    "mechanic": "The species suffers a -20 foot penalty to their base ground movement speed (reducing standard 30 ft speed to 10 ft). Note: A species may only select one base speed modifier trait.",
    "rules": "Hindrance: Grants 4 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 4 CP refund upon selection.",
    "keywords": "ponderous (disadvantage), hindrance, penalty, movement",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Feet",
        "type": "skill",
        "value": -20,
        "mode": "penalty",
        "description": "-20 to Feet"
      }
    ],
    "body": "# Ponderous (Disadvantage)\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Movement  \n\n## Description\nBase Speed -20 feet. (CP Gain) *\n\n## Mechanics & Severity\nThe species suffers a -20 foot penalty to their base ground movement speed (reducing standard 30 ft speed to 10 ft). Note: A species may only select one base speed modifier trait.",
    "notes": "[Penalty] -20 to Feet\n[Rule] Hindrance: Grants 4 CP refund upon selection.",
    "notesList": [
      "[Penalty] -20 to Feet",
      "[Rule] Hindrance: Grants 4 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-poor",
    "code": "poor",
    "name": "Poor",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Starting with severe financial deficits, second-hand gear, or crushing loanshark debt.",
    "description": "Starting with severe financial deficits, second-hand gear, or crushing loanshark debt.",
    "mechanics": "### Tiers & Effects\n- **3 CP**: **-4 to Wealth Score**. Starts with basic, second-hand survival gear only.\n- **6 CP**: **-8 to Wealth Score**. Destitute; starts with practically nothing.\n- **9 CP**: **-12 to Wealth Score**. Enters **Negative Wealth (Debt)**. Creditors garnish all income; bounty hunters pursue for unpaid loans.",
    "mechanic": "### Tiers & Effects\n- **3 CP**: **-4 to Wealth Score**. Starts with basic, second-hand survival gear only.\n- **6 CP**: **-8 to Wealth Score**. Destitute; starts with practically nothing.\n- **9 CP**: **-12 to Wealth Score**. Enters **Negative Wealth (Debt)**. Creditors garnish all income; bounty hunters pursue for unpaid loans.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "poor, hindrance, penalty, general, starting, severe",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Wealth Score",
        "type": "skill",
        "value": -4,
        "mode": "penalty",
        "description": "-4 to Wealth Score"
      },
      {
        "target": "Wealth Score",
        "type": "skill",
        "value": -8,
        "mode": "penalty",
        "description": "-8 to Wealth Score"
      },
      {
        "target": "Wealth Score",
        "type": "skill",
        "value": -12,
        "mode": "penalty",
        "description": "-12 to Wealth Score"
      },
      {
        "target": "Wealth",
        "type": "wealth",
        "value": -4,
        "mode": "penalty",
        "description": "-4 Wealth Score"
      },
      {
        "target": "Wealth",
        "type": "wealth",
        "value": -8,
        "mode": "penalty",
        "description": "-8 Wealth Score"
      },
      {
        "target": "Wealth",
        "type": "wealth",
        "value": -12,
        "mode": "penalty",
        "description": "-12 Wealth Score"
      }
    ],
    "body": "# Poor\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 3 / 6 / 9 CP  \n**Type**: Resource\n\n## Description\nStarting with severe financial deficits, second-hand gear, or crushing loanshark debt.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **3 CP**: **-4 to Wealth Score**. Starts with basic, second-hand survival gear only.\n- **6 CP**: **-8 to Wealth Score**. Destitute; starts with practically nothing.\n- **9 CP**: **-12 to Wealth Score**. Enters **Negative Wealth (Debt)**. Creditors garnish all income; bounty hunters pursue for unpaid loans.",
    "notes": "[Penalty] -4 to Wealth Score\n[Penalty] -8 to Wealth Score\n[Penalty] -12 to Wealth Score\n[Penalty] -4 Wealth Score\n[Penalty] -8 Wealth Score\n[Penalty] -12 Wealth Score\n[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Penalty] -4 to Wealth Score",
      "[Penalty] -8 to Wealth Score",
      "[Penalty] -12 to Wealth Score",
      "[Penalty] -4 Wealth Score",
      "[Penalty] -8 Wealth Score",
      "[Penalty] -12 Wealth Score",
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-psionic-static-susceptibility",
    "code": "psionic-static-susceptibility",
    "name": "Psionic Static Susceptibility",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 4,
    "refundBP": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "prerequisite": "None",
    "desc": "Severe psionic disruption and physical pain caused by Riezen frequency static or chaotic dissonant telepathic noise, imposing Disadvantage on Concentration and Metaphysics.",
    "description": "Severe psionic disruption and physical pain caused by Riezen frequency static or chaotic dissonant telepathic noise, imposing Disadvantage on Concentration and Metaphysics.",
    "mechanics": "* **Psionic Disruption:** While within telepathic broadcast proximity (typically within line of sight or within 100 meters) of an active Riezen swarm or an artificial psionic scrambler, the character suffers **Disadvantage** on all Concentration, Metaphysics, Insight, and Initiative checks.\n* **Neuro-Sensory Agony:** Each round the character begins their turn within active Riezen static, they must make a **DC 12 Willpower / Stamina check** or suffer 1 point of non-lethal Mental Strain / bio-neural headache and lose their Minor Action.\n* **Chorus Disconnect:** Direct exposure to concentrated static temporarily suppresses Hive-Link communication until the source is neutralized or out of range.",
    "mechanic": "* **Psionic Disruption:** While within telepathic broadcast proximity (typically within line of sight or within 100 meters) of an active Riezen swarm or an artificial psionic scrambler, the character suffers **Disadvantage** on all Concentration, Metaphysics, Insight, and Initiative checks.\n* **Neuro-Sensory Agony:** Each round the character begins their turn within active Riezen static, they must make a **DC 12 Willpower / Stamina check** or suffer 1 point of non-lethal Mental Strain / bio-neural headache and lose their Minor Action.\n* **Chorus Disconnect:** Direct exposure to concentrated static temporarily suppresses Hive-Link communication until the source is neutralized or out of range.",
    "rules": "Hindrance: Grants 4 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 4 CP refund upon selection.",
    "keywords": "psionic-static, riezen-vulnerability, neural-migraine, dissonance, chorus-interference, hindrance",
    "negative_keywords": "immune, shielded, noise-isolated",
    "modifiers": [
      {
        "target": "Will",
        "type": "save",
        "value": 12,
        "mode": "inherent",
        "description": "+12 on Will Checks"
      }
    ],
    "body": "# Psionic Static Susceptibility (Riezen Disruption)\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted / Refund**: 4 CP  \n**Type**: Metaphysical / Neural  \n\n## Description\nBecause the character's nervous system is tightly calibrated to the structured carrier wave of the Chorus, chaotic or discordant psionic broadcasts inflict acute neuro-biological shock. The discordant frequency emitted by Riezen swarms or unaligned psychic turbulence violently clashes with the character's mental pathways, triggering intense cranial agony and cognitive disorientation.\n\n## Mechanics & Severity\n* **Psionic Disruption:** While within telepathic broadcast proximity (typically within line of sight or within 100 meters) of an active Riezen swarm or an artificial psionic scrambler, the character suffers **Disadvantage** on all Concentration, Metaphysics, Insight, and Initiative checks.\n* **Neuro-Sensory Agony:** Each round the character begins their turn within active Riezen static, they must make a **DC 12 Willpower / Stamina check** or suffer 1 point of non-lethal Mental Strain / bio-neural headache and lose their Minor Action.\n* **Chorus Disconnect:** Direct exposure to concentrated static temporarily suppresses Hive-Link communication until the source is neutralized or out of range.",
    "notes": "[Modifier] +12 on Will Checks\n[Rule] Hindrance: Grants 4 CP refund upon selection.",
    "notesList": [
      "[Modifier] +12 on Will Checks",
      "[Rule] Hindrance: Grants 4 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-rival",
    "code": "rival",
    "name": "Rival",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 1,
    "refundBP": 1,
    "cp": -1,
    "bp": -1,
    "costs": {
      "cp": -1,
      "bp": -1
    },
    "prerequisite": "None",
    "desc": "A persistent professional, academic, or social competitor who seeks to outshine and undercut the character.",
    "description": "A persistent professional, academic, or social competitor who seeks to outshine and undercut the character.",
    "mechanics": "### Tiers & Effects\n- **Minor (1 CP)**: Friendly or annoying peer competitor.\n- **Moderate (2 CP)**: Aggressive rival who Poaches contracts and prestige.\n- **Major (3 CP)**: Bitter rival with superior backing who actively sabotages the character's standing.",
    "mechanic": "### Tiers & Effects\n- **Minor (1 CP)**: Friendly or annoying peer competitor.\n- **Moderate (2 CP)**: Aggressive rival who Poaches contracts and prestige.\n- **Major (3 CP)**: Bitter rival with superior backing who actively sabotages the character's standing.",
    "rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "tier_costs": [
      1,
      2,
      3
    ],
    "notes": "[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection."
    ],
    "keywords": "rival, peer-competitor, professional-feud, prestige-clash",
    "negative_keywords": "isolated-hermit, non-competitive, subservient",
    "modifiers": [],
    "body": "# Rival\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Social\n\n## Description\nA persistent professional, academic, or social competitor who seeks to outshine and undercut the character.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Friendly or annoying peer competitor.\n- **Moderate (2 CP)**: Aggressive rival who Poaches contracts and prestige.\n- **Major (3 CP)**: Bitter rival with superior backing who actively sabotages the character's standing."
  },
  {
    "id": "disadvantage-secret",
    "code": "secret",
    "name": "Secret",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Hiding a dangerous truth or past crime that would result in public ruin, exile, or execution if exposed.",
    "description": "Hiding a dangerous truth or past crime that would result in public ruin, exile, or execution if exposed.",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP)**: Reputation damage or public embarrassment (e.g., forged academic degree).\n- **Moderate (6 CP)**: Legal prosecution, imprisonment, or exile (e.g., undercover enemy operative, escaped convict).\n- **Major (9 CP)**: Immediate death warrant or sector-wide manhunt (e.g., fugitive heir to fallen dynasty, wanted serial assassin).",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP)**: Reputation damage or public embarrassment (e.g., forged academic degree).\n- **Moderate (6 CP)**: Legal prosecution, imprisonment, or exile (e.g., undercover enemy operative, escaped convict).\n- **Major (9 CP)**: Immediate death warrant or sector-wide manhunt (e.g., fugitive heir to fallen dynasty, wanted serial assassin).",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "secret, hindrance, penalty, general, hiding, dangerous",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Secret\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 3 / 6 / 9 CP  \n**Type**: Background / Social\n\n## Description\nHiding a dangerous truth or past crime that would result in public ruin, exile, or execution if exposed.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP)**: Reputation damage or public embarrassment (e.g., forged academic degree).\n- **Moderate (6 CP)**: Legal prosecution, imprisonment, or exile (e.g., undercover enemy operative, escaped convict).\n- **Major (9 CP)**: Immediate death warrant or sector-wide manhunt (e.g., fugitive heir to fallen dynasty, wanted serial assassin).",
    "notes": "[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-species-slow",
    "code": "slow",
    "name": "Slow (Disadvantage)",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "classification": "Movement",
    "type": "Movement",
    "refundCP": 2,
    "refundBP": 2,
    "cp": -2,
    "bp": -2,
    "costs": {
      "cp": -2,
      "bp": -2
    },
    "prerequisite": "None",
    "desc": "Base Speed -10 feet. (BP Gain) *",
    "description": "Base Speed -10 feet. (BP Gain) *",
    "mechanics": "The species suffers a -10 foot penalty to their base ground movement speed (reducing standard 30 ft speed to 20 ft). Note: A species may only select one base speed modifier trait.",
    "mechanic": "The species suffers a -10 foot penalty to their base ground movement speed (reducing standard 30 ft speed to 20 ft). Note: A species may only select one base speed modifier trait.",
    "rules": "Hindrance: Grants 2 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 2 CP refund upon selection.",
    "keywords": "slow (disadvantage), hindrance, penalty, movement",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Feet",
        "type": "skill",
        "value": -10,
        "mode": "penalty",
        "description": "-10 to Feet"
      }
    ],
    "body": "# Slow (Disadvantage)\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +2 CP (Cost: -2 CP)  \n**Type**: Movement  \n\n## Description\nBase Speed -10 feet. (CP Gain) *\n\n## Mechanics & Severity\nThe species suffers a -10 foot penalty to their base ground movement speed (reducing standard 30 ft speed to 20 ft). Note: A species may only select one base speed modifier trait.",
    "notes": "[Penalty] -10 to Feet\n[Rule] Hindrance: Grants 2 CP refund upon selection.",
    "notesList": [
      "[Penalty] -10 to Feet",
      "[Rule] Hindrance: Grants 2 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-social-issues",
    "code": "social-issues",
    "name": "Social Issues",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Severe social awkwardness, abrasive personality, inability to read rooms, or notorious reputation.",
    "description": "Severe social awkwardness, abrasive personality, inability to read rooms, or notorious reputation.",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP)**: Introverted/Shy. `-2` to Persuasion checks.\n- **Moderate (6 CP)**: Abrasive or Clueless. `-4` to Diplomacy; NPC starting attitudes drop one step lower.\n- **Major (9 CP)**: Antisocial / Sociopathic. All social checks (Diplomacy, Deception, Intimidate) made with **Disadvantage**.\n- **Severe (12 CP)**: Social Pariah. All social checks with Disadvantage plus a permanent **-2 penalty to all Charisma skills**.",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP)**: Introverted/Shy. `-2` to Persuasion checks.\n- **Moderate (6 CP)**: Abrasive or Clueless. `-4` to Diplomacy; NPC starting attitudes drop one step lower.\n- **Major (9 CP)**: Antisocial / Sociopathic. All social checks (Diplomacy, Deception, Intimidate) made with **Disadvantage**.\n- **Severe (12 CP)**: Social Pariah. All social checks with Disadvantage plus a permanent **-2 penalty to all Charisma skills**.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "social issues, hindrance, penalty, general, severe, social",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Persuasion",
        "type": "skill",
        "value": -2,
        "mode": "penalty",
        "description": "-2 to Persuasion"
      },
      {
        "target": "Charisma",
        "type": "skill",
        "value": -2,
        "mode": "penalty",
        "description": "-2 to Charisma"
      }
    ],
    "body": "# Social Issues\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 3 / 6 / 9 / 12 CP  \n**Type**: Social\n\n## Description\nSevere social awkwardness, abrasive personality, inability to read rooms, or notorious reputation.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP)**: Introverted/Shy. `-2` to Persuasion checks.\n- **Moderate (6 CP)**: Abrasive or Clueless. `-4` to Diplomacy; NPC starting attitudes drop one step lower.\n- **Major (9 CP)**: Antisocial / Sociopathic. All social checks (Diplomacy, Deception, Intimidate) made with **Disadvantage**.\n- **Severe (12 CP)**: Social Pariah. All social checks with Disadvantage plus a permanent **-2 penalty to all Charisma skills**.",
    "notes": "[Penalty] -2 to Persuasion\n[Penalty] -2 to Charisma\n[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Penalty] -2 to Persuasion",
      "[Penalty] -2 to Charisma",
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-stigma-xeno-mimetic",
    "code": "stigma-xeno-mimetic",
    "name": "Stigma: Minor Xeno (Hidden) / Severe Xeno (Revealed)",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 2,
    "refundBP": 2,
    "cp": -2,
    "bp": -2,
    "costs": {
      "cp": -2,
      "bp": -2
    },
    "prerequisite": "None",
    "desc": "The character carries a latent alien physiology. When disguised and antennae are concealed, they suffer Minor Xeno stigma; when revealed, society reacts with Severe Xeno revulsion.",
    "description": "The character carries a latent alien physiology. When disguised and antennae are concealed, they suffer Minor Xeno stigma; when revealed, society reacts with Severe Xeno revulsion.",
    "mechanics": "* **Concealed State (Minor Xeno -2):** As long as antennae, sharp needle teeth, and green blood remain concealed, the character incurs only a **Minor Xeno penalty (-1 to -2)** on social negotiations with suspicious outsiders or xenophobic factions.\n* **Revealed State (Severe Xeno -4):** If the character's antennae are exposed, green blood is spilled in public, or their insectoid nature is discovered, their social penalty worsens immediately to **Severe Xeno (-4)**. Prices increase by 50–100%, authorities are notified, and initial NPC reactions become automatically Unfriendly or Hostile.",
    "mechanic": "* **Concealed State (Minor Xeno -2):** As long as antennae, sharp needle teeth, and green blood remain concealed, the character incurs only a **Minor Xeno penalty (-1 to -2)** on social negotiations with suspicious outsiders or xenophobic factions.\n* **Revealed State (Severe Xeno -4):** If the character's antennae are exposed, green blood is spilled in public, or their insectoid nature is discovered, their social penalty worsens immediately to **Severe Xeno (-4)**. Prices increase by 50–100%, authorities are notified, and initial NPC reactions become automatically Unfriendly or Hostile.",
    "rules": "Hindrance: Grants 2 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 2 CP refund upon selection.",
    "keywords": "stigma, xeno, mimetic, minor-xeno, severe-xeno, prejudice, kitin",
    "negative_keywords": "accepted, beloved, baseline-human",
    "modifiers": [
      {
        "target": "Xenophobic f",
        "type": "skill",
        "value": -2,
        "mode": "penalty",
        "description": "-2 to Xenophobic f"
      }
    ],
    "body": "# Stigma: Minor Xeno (Hidden) / Severe Xeno (Revealed)\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted / Refund**: 2 CP (Minor Hidden) / 4 CP (Severe Revealed)  \n**Type**: Social  \n\n## Description\nThe character is an insectoid mimetic organism operating within predominantly human or conventional carbon-based societies. While superficially humanoid, unnatural biological traits (emerald copper blood, needle-like teeth, cranial antennae) mark them as an alien outsider.\n\n## Mechanics & Severity\n* **Concealed State (Minor Xeno -2):** As long as antennae, sharp needle teeth, and green blood remain concealed, the character incurs only a **Minor Xeno penalty (-1 to -2)** on social negotiations with suspicious outsiders or xenophobic factions.\n* **Revealed State (Severe Xeno -4):** If the character's antennae are exposed, green blood is spilled in public, or their insectoid nature is discovered, their social penalty worsens immediately to **Severe Xeno (-4)**. Prices increase by 50–100%, authorities are notified, and initial NPC reactions become automatically Unfriendly or Hostile.",
    "notes": "[Penalty] -2 to Xenophobic f\n[Rule] Hindrance: Grants 2 CP refund upon selection.",
    "notesList": [
      "[Penalty] -2 to Xenophobic f",
      "[Rule] Hindrance: Grants 2 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-stigma-monstrous",
    "code": "stigma-monstrous",
    "name": "Stigma: Severe Xeno / Monstrous",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 4,
    "refundBP": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "prerequisite": "None",
    "desc": "The character possesses an overtly monstrous, alien, or arachno-tauric physiology that elicits visceral terror and hostility from standard civil societies (-4 social penalty).",
    "description": "The character possesses an overtly monstrous, alien, or arachno-tauric physiology that elicits visceral terror and hostility from standard civil societies (-4 social penalty).",
    "mechanics": "- **Severe Social Penalty (-4)**: The character suffers a **-4 penalty** on all social negotiation, diplomacy, and persuasion checks with standard civil populations and non-hive factions.\n- **Immediate Hostility**: Non-allied civilian NPCs generally react with terror or hostile defensiveness upon sight unless pacified through overwhelming psionic presence or diplomatic intermediaries.\n- **Surcharges & Confinement**: Commercial vendors charge 50–100% surcharges, and municipal planetary laws often restrict monstrous aberrations from free transit without armed chaperones or permits.",
    "mechanic": "- **Severe Social Penalty (-4)**: The character suffers a **-4 penalty** on all social negotiation, diplomacy, and persuasion checks with standard civil populations and non-hive factions.\n- **Immediate Hostility**: Non-allied civilian NPCs generally react with terror or hostile defensiveness upon sight unless pacified through overwhelming psionic presence or diplomatic intermediaries.\n- **Surcharges & Confinement**: Commercial vendors charge 50–100% surcharges, and municipal planetary laws often restrict monstrous aberrations from free transit without armed chaperones or permits.",
    "rules": "Hindrance: Grants 4 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 4 CP refund upon selection.",
    "keywords": "stigma, xeno, monstrous, severe-xeno, alien-aberration, prejudice, kitin, arachnid",
    "negative_keywords": "accepted, beloved, baseline-humanoid",
    "modifiers": [
      {
        "target": "Social negotiation",
        "type": "skill",
        "value": -4,
        "mode": "penalty",
        "description": "-4 to Social negotiation"
      },
      {
        "target": "Diplomacy",
        "type": "skill",
        "value": -4,
        "mode": "penalty",
        "description": "-4 to Diplomacy"
      },
      {
        "target": "Persuasion",
        "type": "skill",
        "value": -4,
        "mode": "penalty",
        "description": "-4 to Persuasion"
      }
    ],
    "body": "# Stigma: Severe Xeno / Monstrous\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted / Refund**: 4 CP  \n**Type**: Social  \n\n## Description\nThe character is an overt alien aberration—such as an intimidating arachno-tauric organism with multi-jointed limbs, clicking mandibles, and an obsidian chitinous lower abdomen. Their appearance triggers immediate fear, revulsion, and instinctive panic in standard humanoid societies.\n\n## Mechanics & Severity\n- **Severe Social Penalty (-4)**: The character suffers a **-4 penalty** on all social negotiation, diplomacy, and persuasion checks with standard civil populations and non-hive factions.\n- **Immediate Hostility**: Non-allied civilian NPCs generally react with terror or hostile defensiveness upon sight unless pacified through overwhelming psionic presence or diplomatic intermediaries.\n- **Surcharges & Confinement**: Commercial vendors charge 50–100% surcharges, and municipal planetary laws often restrict monstrous aberrations from free transit without armed chaperones or permits.",
    "notes": "[Penalty] -4 to Social negotiation\n[Penalty] -4 to Diplomacy\n[Penalty] -4 to Persuasion\n[Rule] Hindrance: Grants 4 CP refund upon selection.",
    "notesList": [
      "[Penalty] -4 to Social negotiation",
      "[Penalty] -4 to Diplomacy",
      "[Penalty] -4 to Persuasion",
      "[Rule] Hindrance: Grants 4 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-species-sunlight-powerlessness",
    "code": "sunlight-powerlessness",
    "name": "Sunlight Powerlessness",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "classification": "Meta",
    "type": "Meta",
    "refundCP": 6,
    "refundBP": 6,
    "cp": -6,
    "bp": -6,
    "costs": {
      "cp": -6,
      "bp": -6
    },
    "prerequisite": "Undead / Half-Undead / Non-Living",
    "desc": "Staggered/Helpless in direct sunlight. Req: Undead/Half-Undead.",
    "description": "Staggered/Helpless in direct sunlight. Req: Undead/Half-Undead.",
    "mechanics": "Requirements: Undead / Half-Undead or Non-Living lineage. Exposure to direct solar radiation completely paralyzes internal energetic channels. While exposed to natural direct sunlight, the character is Staggered and Helpless, able to take only a single standard action per round with severe disadvantage.",
    "mechanic": "Requirements: Undead / Half-Undead or Non-Living lineage. Exposure to direct solar radiation completely paralyzes internal energetic channels. While exposed to natural direct sunlight, the character is Staggered and Helpless, able to take only a single standard action per round with severe disadvantage.",
    "rules": "Hindrance: Grants 6 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 6 CP refund upon selection.",
    "keywords": "sunlight powerlessness, hindrance, penalty, meta, staggered/helpless, direct",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Sunlight Powerlessness\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +6 CP (Cost: -6 CP)  \n**Type**: Meta  \n**Prerequisites**: Undead / Half-Undead / Non-Living  \n\n## Description\nStaggered/Helpless in direct sunlight. Req: Undead/Half-Undead.\n\n## Mechanics & Severity\nRequirements: Undead / Half-Undead or Non-Living lineage. Exposure to direct solar radiation completely paralyzes internal energetic channels. While exposed to natural direct sunlight, the character is Staggered and Helpless, able to take only a single standard action per round with severe disadvantage.",
    "notes": "[Rule] Hindrance: Grants 6 CP refund upon selection.\n[Prerequisite] Undead / Half-Undead / Non-Living",
    "notesList": [
      "[Rule] Hindrance: Grants 6 CP refund upon selection.",
      "[Prerequisite] Undead / Half-Undead / Non-Living"
    ]
  },
  {
    "id": "disadvantage-technologically-impaired",
    "code": "technologically-impaired",
    "name": "Technologically Impaired",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "Baffled by modern technology, computing devices, energy weapons, or automated starships.",
    "description": "Baffled by modern technology, computing devices, energy weapons, or automated starships.",
    "mechanics": "### Tiers & Effects\n- **10 CP**: **-1 Tech Level**. Treats standard TL 3 tech as unfamiliar (-2 penalty).\n- **20 CP**: **-2 Tech Level**. Struggles with basic industrial machinery (-4 penalty).\n- **30 CP**: **-3 Tech Level (Luddite)**. Cannot operate computers, energy weapons, or starship controls without massive penalties.",
    "mechanic": "### Tiers & Effects\n- **10 CP**: **-1 Tech Level**. Treats standard TL 3 tech as unfamiliar (-2 penalty).\n- **20 CP**: **-2 Tech Level**. Struggles with basic industrial machinery (-4 penalty).\n- **30 CP**: **-3 Tech Level (Luddite)**. Cannot operate computers, energy weapons, or starship controls without massive penalties.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "technologically impaired, hindrance, penalty, general, baffled, modern",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Tech Level Luddite",
        "type": "skill",
        "value": -3,
        "mode": "penalty",
        "description": "-3 to Tech Level Luddite"
      },
      {
        "target": "Penalty",
        "type": "skill",
        "value": -2,
        "mode": "penalty",
        "description": "-2 to Penalty"
      },
      {
        "target": "Penalty",
        "type": "skill",
        "value": -4,
        "mode": "penalty",
        "description": "-4 to Penalty"
      },
      {
        "target": "Tech Level",
        "type": "tech_level",
        "value": -1,
        "mode": "penalty",
        "description": "-1 Tech Level"
      }
    ],
    "body": "# Technologically Impaired\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 10 / 20 / 30 CP  \n**Type**: Mental / Background\n\n## Description\nBaffled by modern technology, computing devices, energy weapons, or automated starships.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **10 CP**: **-1 Tech Level**. Treats standard TL 3 tech as unfamiliar (-2 penalty).\n- **20 CP**: **-2 Tech Level**. Struggles with basic industrial machinery (-4 penalty).\n- **30 CP**: **-3 Tech Level (Luddite)**. Cannot operate computers, energy weapons, or starship controls without massive penalties.",
    "notes": "[Penalty] -3 to Tech Level Luddite\n[Penalty] -2 to Penalty\n[Penalty] -4 to Penalty\n[Penalty] -1 Tech Level\n[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Penalty] -3 to Tech Level Luddite",
      "[Penalty] -2 to Penalty",
      "[Penalty] -4 to Penalty",
      "[Penalty] -1 Tech Level",
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-unlucky",
    "code": "unlucky",
    "name": "Unlucky",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 0,
    "refundBP": 0,
    "cp": 0,
    "bp": 0,
    "costs": {
      "cp": 0,
      "bp": 0
    },
    "prerequisite": "None",
    "desc": "A profound cosmic jinx that drains the character's pool of heroic luck and causes probability to work against them.",
    "description": "A profound cosmic jinx that drains the character's pool of heroic luck and causes probability to work against them.",
    "mechanics": "### Tiers & Effects\n- **3 CP**: **-2 to Karma Pool** maximum.\n- **6 CP**: **-4 to Karma Pool** maximum.\n- **9 CP**: **-6 to Karma Pool** maximum. Drops character into **Karmic Debt**, granting the Architect automatic complication triggers at the start of each session.",
    "mechanic": "### Tiers & Effects\n- **3 CP**: **-2 to Karma Pool** maximum.\n- **6 CP**: **-4 to Karma Pool** maximum.\n- **9 CP**: **-6 to Karma Pool** maximum. Drops character into **Karmic Debt**, granting the Architect automatic complication triggers at the start of each session.",
    "rules": "Hindrance: Grants 0 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 0 CP refund upon selection.",
    "keywords": "unlucky, hindrance, penalty, general, profound, cosmic",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Karma Pool maximum",
        "type": "skill",
        "value": -2,
        "mode": "penalty",
        "description": "-2 to Karma Pool maximum"
      },
      {
        "target": "Karma Pool maximum",
        "type": "skill",
        "value": -4,
        "mode": "penalty",
        "description": "-4 to Karma Pool maximum"
      },
      {
        "target": "Karma Pool maximum",
        "type": "skill",
        "value": -6,
        "mode": "penalty",
        "description": "-6 to Karma Pool maximum"
      },
      {
        "target": "Karma",
        "type": "karma",
        "value": -2,
        "mode": "penalty",
        "description": "-2 to Karma Pool"
      },
      {
        "target": "Karma",
        "type": "karma",
        "value": -4,
        "mode": "penalty",
        "description": "-4 to Karma Pool"
      },
      {
        "target": "Karma",
        "type": "karma",
        "value": -6,
        "mode": "penalty",
        "description": "-6 to Karma Pool"
      }
    ],
    "body": "# Unlucky\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 3 / 6 / 9 CP  \n**Type**: Metaphysical / Karma\n\n## Description\nA profound cosmic jinx that drains the character's pool of heroic luck and causes probability to work against them.\n\n## Mechanics & Severity\n### Tiers & Effects\n- **3 CP**: **-2 to Karma Pool** maximum.\n- **6 CP**: **-4 to Karma Pool** maximum.\n- **9 CP**: **-6 to Karma Pool** maximum. Drops character into **Karmic Debt**, granting the Architect automatic complication triggers at the start of each session.",
    "notes": "[Penalty] -2 to Karma Pool maximum\n[Penalty] -4 to Karma Pool maximum\n[Penalty] -6 to Karma Pool maximum\n[Penalty] -2 to Karma Pool\n[Penalty] -4 to Karma Pool\n[Penalty] -6 to Karma Pool\n[Rule] Hindrance: Grants 0 CP refund upon selection.",
    "notesList": [
      "[Penalty] -2 to Karma Pool maximum",
      "[Penalty] -4 to Karma Pool maximum",
      "[Penalty] -6 to Karma Pool maximum",
      "[Penalty] -2 to Karma Pool",
      "[Penalty] -4 to Karma Pool",
      "[Penalty] -6 to Karma Pool",
      "[Rule] Hindrance: Grants 0 CP refund upon selection."
    ]
  },
  {
    "id": "disadvantage-vow",
    "code": "vow",
    "name": "Vow",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "classification": "General",
    "type": "General",
    "refundCP": 1,
    "refundBP": 1,
    "cp": -1,
    "bp": -1,
    "costs": {
      "cp": -1,
      "bp": -1
    },
    "prerequisite": "None",
    "desc": "A sacred oath or personal pledge that restricts behavior and demands personal sacrifice.",
    "description": "A sacred oath or personal pledge that restricts behavior and demands personal sacrifice.",
    "mechanics": "### Tiers & Effects\n- **Minor (1 CP)**: Abstinence, vegetarianism, or minor behavioral pledge.\n- **Moderate (2 CP)**: Strict oath of poverty, chastity, or protection.\n- **Major (3 CP)**: Life-defining sacred vow that dictates all major decisions.",
    "mechanic": "### Tiers & Effects\n- **Minor (1 CP)**: Abstinence, vegetarianism, or minor behavioral pledge.\n- **Moderate (2 CP)**: Strict oath of poverty, chastity, or protection.\n- **Major (3 CP)**: Life-defining sacred vow that dictates all major decisions.",
    "rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "tier_costs": [
      1,
      2,
      3
    ],
    "notes": "[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "notesList": [
      "[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection."
    ],
    "keywords": "vow, sacred-oath, honor-bound, ascetic-pledge, moral-code",
    "negative_keywords": "oathbreaker, opportunistic-mercenary, amoral",
    "modifiers": [],
    "body": "# Vow\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Psychological / Social\n\n## Description\nA sacred oath or personal pledge that restricts behavior and demands personal sacrifice.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Abstinence, vegetarianism, or minor behavioral pledge.\n- **Moderate (2 CP)**: Strict oath of poverty, chastity, or protection.\n- **Major (3 CP)**: Life-defining sacred vow that dictates all major decisions."
  },
  {
    "id": "disadvantage-species-vulnerable-to-sunlight",
    "code": "vulnerable-to-sunlight",
    "name": "Vulnerable to Sunlight",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "classification": "Meta",
    "type": "Meta",
    "refundCP": 4,
    "refundBP": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "prerequisite": "Native to Darklands / Shadow Realms",
    "desc": "Take 1 Sta damage per hour in sunlight. Req: Native to Darklands/Shadow.",
    "description": "Take 1 Sta damage per hour in sunlight. Req: Native to Darklands/Shadow.",
    "mechanics": "Requirements: Native to Darklands / Shadow Realms. Cellular and metaphysical degradation occurs under direct solar ultraviolet bombardment. The character suffers 1 point of Stamina damage for every cumulative hour spent in direct sunlight without specialized protective full-body thermal cloaks.",
    "mechanic": "Requirements: Native to Darklands / Shadow Realms. Cellular and metaphysical degradation occurs under direct solar ultraviolet bombardment. The character suffers 1 point of Stamina damage for every cumulative hour spent in direct sunlight without specialized protective full-body thermal cloaks.",
    "rules": "Hindrance: Grants 4 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 4 CP refund upon selection.",
    "keywords": "vulnerable to sunlight, hindrance, penalty, meta, damage, sunlight",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Vulnerable to Sunlight\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Meta  \n**Prerequisites**: Native to Darklands / Shadow Realms  \n\n## Description\nTake 1 Sta damage per hour in sunlight. Req: Native to Darklands/Shadow.\n\n## Mechanics & Severity\nRequirements: Native to Darklands / Shadow Realms. Cellular and metaphysical degradation occurs under direct solar ultraviolet bombardment. The character suffers 1 point of Stamina damage for every cumulative hour spent in direct sunlight without specialized protective full-body thermal cloaks.",
    "notes": "[Rule] Hindrance: Grants 4 CP refund upon selection.\n[Prerequisite] Native to Darklands / Shadow Realms",
    "notesList": [
      "[Rule] Hindrance: Grants 4 CP refund upon selection.",
      "[Prerequisite] Native to Darklands / Shadow Realms"
    ]
  }
];

// Backward-compatibility alias
export const SPECIES_DISADVANTAGES = DEFAULT_SPECIES_DISADVANTAGES;

export const getDisadvantageById = (id) => DEFAULT_SPECIES_DISADVANTAGES.find(d => d.id === id);

/**
 * Normalizes and enriches a hindrance or disadvantage record with canonical fallback defaults
 * @param {Object|string} item - Hindrance object or name string
 * @returns {Object} Enriched hindrance dataset object
 */
export const getEnrichedHindranceData = (item) => {
  if (!item) return null;
  const rawObj = typeof item === 'object' && item !== null ? item : { name: String(item) };
  const rawName = rawObj.name || rawObj.title || 'Hindrance';
  const cleanId = rawObj.id || `disadvantage-${rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  const canonical = DEFAULT_SPECIES_DISADVANTAGES.find(d => 
    (d.id && (d.id.toLowerCase() === cleanId.toLowerCase() || d.id.toLowerCase().replace(/^disadvantage-/, '') === cleanId.toLowerCase().replace(/^disadvantage-/, ''))) ||
    (d.name && d.name.toLowerCase() === rawName.toLowerCase()) ||
    (d.code && d.code.toLowerCase() === rawName.toLowerCase())
  );

  const name = canonical?.name || rawName;
  const id = rawObj.id || canonical?.id || cleanId;
  const category = 'disadvantages';
  const disadvantage_type = rawObj.disadvantage_type || canonical?.disadvantage_type || rawObj.type || canonical?.type || 'Disadvantage';
  const classification = rawObj.classification || canonical?.classification || 'General';
  const refundCP = Number(rawObj.refundCP ?? canonical?.refundCP ?? rawObj.refund_cp ?? (rawObj.cp !== undefined ? Math.abs(Number(rawObj.cp)) : (canonical?.cp !== undefined ? Math.abs(Number(canonical.cp)) : 3))) || 0;
  const cp = rawObj.cp !== undefined ? Number(rawObj.cp) : (canonical?.cp !== undefined ? Number(canonical.cp) : -refundCP);
  const bp = rawObj.bp !== undefined ? Number(rawObj.bp) : (canonical?.bp !== undefined ? Number(canonical.bp) : cp);
  const desc = rawObj.description || rawObj.desc || canonical?.description || canonical?.desc || '';
  const mechanic = rawObj.mechanic || rawObj.mechanics || canonical?.mechanic || canonical?.mechanics || '';
  const prerequisite = rawObj.prerequisite || canonical?.prerequisite || 'None';
  const rules = rawObj.rules || rawObj.special_rules || canonical?.rules || canonical?.special_rules || `Hindrance: Grants ${refundCP} CP refund upon selection.`;
  const body = rawObj.body || canonical?.body || '';
  const modifiers = Array.isArray(rawObj.modifiers) && rawObj.modifiers.length > 0 ? rawObj.modifiers : (canonical?.modifiers || []);
  const notes = rawObj.notes || canonical?.notes || '';
  const notesList = Array.isArray(rawObj.notesList) ? rawObj.notesList : (canonical?.notesList || (notes ? [notes] : []));

  return {
    ...(canonical || {}),
    ...rawObj,
    id,
    name,
    title: name,
    category,
    disadvantage_type,
    classification,
    type: classification,
    refundCP,
    refund_cp: refundCP,
    refundBP: Number(rawObj.refundBP ?? canonical?.refundBP ?? refundCP),
    cp,
    bp,
    costs: {
      cp,
      bp,
      ...(canonical?.costs || {}),
      ...(rawObj.costs || {})
    },
    prerequisite,
    desc,
    description: desc,
    mechanic,
    mechanics: mechanic,
    rules,
    special_rules: rules,
    body,
    modifiers,
    notes,
    notesList
  };
};

export const getEnrichedDisadvantageData = getEnrichedHindranceData;
