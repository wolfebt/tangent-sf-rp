/**
 * Canonical Disadvantages Database for Tangent SF RP (Species & General Disadvantages)
 * Auto-generated from src/data/omnicortex/disadvantages/
 * Total Disadvantages: 49
 */

export const DEFAULT_SPECIES_DISADVANTAGES = [
  {
    "id": "disadvantage-addiction",
    "v6_id": "hindrance_addiction",
    "code": "addiction",
    "name": "Addiction",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Mental & Psychological",
    "sub_category": "Psychological / Physical",
    "classification": "Mental & Psychological",
    "type": "Mental & Psychological",
    "severity": "Multi-Tier (3 / 6 / 9 CP)",
    "cp_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)",
    "cp_granted_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)",
    "refundCP": 3,
    "refundBP": 3,
    "cp_refund": 3,
    "cp_granted": 3,
    "cp": -3,
    "bp": -3,
    "costs": {
      "cp": -3,
      "bp": -3
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character has a chemical, neural, or psychological dependency on a specific substance or sensory stimulus:",
    "description": "The character has a chemical, neural, or psychological dependency on a specific substance or sensory stimulus:",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP):** A persistent mild habit (such as tobacco, alcohol, synth-caffeine concentrates, or recreational low-stakes gambling). The character suffers a **-2 penalty to Willpower Saves** (1.01.Attributes Q-008) if they have not indulged within the past 24 hours.\n- **Moderate (6 CP):** A serious chemical or behavioral dependency (such as hallucinogens, prescription painkillers, or high-stakes compulsive gambling). If deprived of the substance or stimulus for 24 hours, the character suffers the **Sickened (-2 to all checks)** condition (3.00.StatusEffects) continuously until they indulge.\n- **Major (9 CP):** A debilitating, life-threatening addiction (such as illicit military combat stims, direct raw neural-jacking, or refined Void-dust). Acute withdrawal sets in after just 12 hours: the character **rolls all checks with Disadvantage** (2d10 + 1d10, keep lowest 2) and takes **1 point of Stamina (STA) damage per day** until they indulge or successfully endure a lengthy supervised clinical detox regimen. *(LAW-08 to LAW-10 Attribute Cascade: Each -1 STA from withdrawal reduces Base Toughness DR by -1, Fortitude Saves by -2, and 0-Health Mortality Stability = STA + 5 by -1 with zero reduction to Base 30 Vitality or Base 30 Health pools; if STA is drained below -5 so Stability reaches 0, systemic metabolic failure kills a biological character. For Synthetic or Construct neural-jacking addicts lacking organic metabolism, Major withdrawal instead inflicts 1 point of Wisdom [WIS] cognitive-stability drain per day).*",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP):** A persistent mild habit (such as tobacco, alcohol, synth-caffeine concentrates, or recreational low-stakes gambling). The character suffers a **-2 penalty to Willpower Saves** (1.01.Attributes Q-008) if they have not indulged within the past 24 hours.\n- **Moderate (6 CP):** A serious chemical or behavioral dependency (such as hallucinogens, prescription painkillers, or high-stakes compulsive gambling). If deprived of the substance or stimulus for 24 hours, the character suffers the **Sickened (-2 to all checks)** condition (3.00.StatusEffects) continuously until they indulge.\n- **Major (9 CP):** A debilitating, life-threatening addiction (such as illicit military combat stims, direct raw neural-jacking, or refined Void-dust). Acute withdrawal sets in after just 12 hours: the character **rolls all checks with Disadvantage** (2d10 + 1d10, keep lowest 2) and takes **1 point of Stamina (STA) damage per day** until they indulge or successfully endure a lengthy supervised clinical detox regimen. *(LAW-08 to LAW-10 Attribute Cascade: Each -1 STA from withdrawal reduces Base Toughness DR by -1, Fortitude Saves by -2, and 0-Health Mortality Stability = STA + 5 by -1 with zero reduction to Base 30 Vitality or Base 30 Health pools; if STA is drained below -5 so Stability reaches 0, systemic metabolic failure kills a biological character. For Synthetic or Construct neural-jacking addicts lacking organic metabolism, Major withdrawal instead inflicts 1 point of Wisdom [WIS] cognitive-stability drain per day).*",
    "mitigation": "Carrying sufficient doses or indulging on schedule suppresses withdrawal penalties at ongoing Credit upkeep and supply vulnerability.",
    "buyoff_rule": "Supervised clinical detox or bio-purging (2.00 ECONOMATRIX EUFT Cr/WS medical care) plus 3, 6, or 9 AP permanently buys off or steps down Addiction.",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Carrying sufficient doses or indulging on schedule suppresses withdrawal penalties at ongoing Credit upkeep and supply vulnerability.\n\n**Permanent Buy-Off (LAW-24):** Supervised clinical detox or bio-purging (2.00 ECONOMATRIX EUFT Cr/WS medical care) plus 3, 6, or 9 AP permanently buys off or steps down Addiction.",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Carrying sufficient doses or indulging on schedule suppresses withdrawal penalties at ongoing Credit upkeep and supply vulnerability.\n\n**Permanent Buy-Off (LAW-24):** Supervised clinical detox or bio-purging (2.00 ECONOMATRIX EUFT Cr/WS medical care) plus 3, 6, or 9 AP permanently buys off or steps down Addiction.",
    "severity_tiers": [
      {
        "label": "Minor (3 CP)",
        "cp": 3,
        "text": "A persistent mild habit (such as tobacco, alcohol, synth-caffeine concentrates, or recreational low-stakes gambling). The character suffers a **-2 penalty to Willpower Saves** (1.01.Attributes Q-008) if they have not indulged within the past 24 hours."
      },
      {
        "label": "Moderate (6 CP)",
        "cp": 6,
        "text": "A serious chemical or behavioral dependency (such as hallucinogens, prescription painkillers, or high-stakes compulsive gambling). If deprived of the substance or stimulus for 24 hours, the character suffers the **Sickened (-2 to all checks)** condition (3.00.StatusEffects) continuously until they indulge."
      },
      {
        "label": "Major (9 CP)",
        "cp": 9,
        "text": "A debilitating, life-threatening addiction (such as illicit military combat stims, direct raw neural-jacking, or refined Void-dust). Acute withdrawal sets in after just 12 hours: the character **rolls all checks with Disadvantage** (2d10 + 1d10, keep lowest 2) and takes **1 point of Stamina (STA) damage per day** until they indulge or successfully endure a lengthy supervised clinical detox regimen. *(LAW-08 to LAW-10 Attribute Cascade: Each -1 STA from withdrawal reduces Base Toughness DR by -1, Fortitude Saves by -2, and 0-Health Mortality Stability = STA + 5 by -1 with zero reduction to Base 30 Vitality or Base 30 Health pools; if STA is drained below -5 so Stability reaches 0, systemic metabolic failure kills a biological character. For Synthetic or Construct neural-jacking addicts lacking organic metabolism, Major withdrawal instead inflicts 1 point of Wisdom [WIS] cognitive-stability drain per day).*"
      }
    ],
    "tier_costs": [
      3,
      6,
      9
    ],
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
    "body": "# Addiction\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  \n**Classification**: Psychological / Physical\n\n## Description\nThe character has a chemical, neural, or psychological dependency on a specific substance or sensory stimulus:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP):** A persistent mild habit (such as tobacco, alcohol, synth-caffeine concentrates, or recreational low-stakes gambling). The character suffers a **-2 penalty to Willpower Saves** (1.01.Attributes Q-008) if they have not indulged within the past 24 hours.\n- **Moderate (6 CP):** A serious chemical or behavioral dependency (such as hallucinogens, prescription painkillers, or high-stakes compulsive gambling). If deprived of the substance or stimulus for 24 hours, the character suffers the **Sickened (-2 to all checks)** condition (3.00.StatusEffects) continuously until they indulge.\n- **Major (9 CP):** A debilitating, life-threatening addiction (such as illicit military combat stims, direct raw neural-jacking, or refined Void-dust). Acute withdrawal sets in after just 12 hours: the character **rolls all checks with Disadvantage** (2d10 + 1d10, keep lowest 2) and takes **1 point of Stamina (STA) damage per day** until they indulge or successfully endure a lengthy supervised clinical detox regimen. *(LAW-08 to LAW-10 Attribute Cascade: Each -1 STA from withdrawal reduces Base Toughness DR by -1, Fortitude Saves by -2, and 0-Health Mortality Stability = STA + 5 by -1 with zero reduction to Base 30 Vitality or Base 30 Health pools; if STA is drained below -5 so Stability reaches 0, systemic metabolic failure kills a biological character. For Synthetic or Construct neural-jacking addicts lacking organic metabolism, Major withdrawal instead inflicts 1 point of Wisdom [WIS] cognitive-stability drain per day).*\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Carrying sufficient doses or indulging on schedule suppresses withdrawal penalties at ongoing Credit upkeep and supply vulnerability.\n\n**Permanent Buy-Off (LAW-24):** Supervised clinical detox or bio-purging (2.00 ECONOMATRIX EUFT Cr/WS medical care) plus 3, 6, or 9 AP permanently buys off or steps down Addiction.",
    "full_text": "# Addiction\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  \n**Classification**: Psychological / Physical\n\n## Description\nThe character has a chemical, neural, or psychological dependency on a specific substance or sensory stimulus:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP):** A persistent mild habit (such as tobacco, alcohol, synth-caffeine concentrates, or recreational low-stakes gambling). The character suffers a **-2 penalty to Willpower Saves** (1.01.Attributes Q-008) if they have not indulged within the past 24 hours.\n- **Moderate (6 CP):** A serious chemical or behavioral dependency (such as hallucinogens, prescription painkillers, or high-stakes compulsive gambling). If deprived of the substance or stimulus for 24 hours, the character suffers the **Sickened (-2 to all checks)** condition (3.00.StatusEffects) continuously until they indulge.\n- **Major (9 CP):** A debilitating, life-threatening addiction (such as illicit military combat stims, direct raw neural-jacking, or refined Void-dust). Acute withdrawal sets in after just 12 hours: the character **rolls all checks with Disadvantage** (2d10 + 1d10, keep lowest 2) and takes **1 point of Stamina (STA) damage per day** until they indulge or successfully endure a lengthy supervised clinical detox regimen. *(LAW-08 to LAW-10 Attribute Cascade: Each -1 STA from withdrawal reduces Base Toughness DR by -1, Fortitude Saves by -2, and 0-Health Mortality Stability = STA + 5 by -1 with zero reduction to Base 30 Vitality or Base 30 Health pools; if STA is drained below -5 so Stability reaches 0, systemic metabolic failure kills a biological character. For Synthetic or Construct neural-jacking addicts lacking organic metabolism, Major withdrawal instead inflicts 1 point of Wisdom [WIS] cognitive-stability drain per day).*\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Carrying sufficient doses or indulging on schedule suppresses withdrawal penalties at ongoing Credit upkeep and supply vulnerability.\n\n**Permanent Buy-Off (LAW-24):** Supervised clinical detox or bio-purging (2.00 ECONOMATRIX EUFT Cr/WS medical care) plus 3, 6, or 9 AP permanently buys off or steps down Addiction.",
    "source_doc": "operator/hindrances/1.09.MentalAndPsychological",
    "schema_version": "v6.309",
    "notes": "[Penalty] -2 on Will Checks\n[Penalty] Disadvantage on all checks\n[Penalty] Inflicts Sickened condition (-2 to all checks)\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Penalty] -2 on Will Checks",
      "[Penalty] Disadvantage on all checks",
      "[Penalty] Inflicts Sickened condition (-2 to all checks)",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-adversary",
    "v6_id": "hindrance_adversary",
    "code": "adversary",
    "name": "Adversary",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Social & Background",
    "sub_category": "Social / Background",
    "classification": "Social & Background",
    "type": "Social & Background",
    "severity": "Variable (1–10 CP)",
    "cp_label": "1 to 10 CP (Variable)",
    "cp_granted_label": "1 to 10 CP (Variable)",
    "refundCP": 1,
    "refundBP": 1,
    "cp_refund": 1,
    "cp_granted": 1,
    "cp": -1,
    "bp": -1,
    "costs": {
      "cp": -1,
      "bp": -1
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "Someone—or an entire organized faction—is actively hunting, opposing, framing, or sabotaging the character. The CP value reflects both the adversary's operational reach on the unified 21-Tier (Tiers 0–20) Universal Power Scale (99. MODULAR CHARACTER MATRIX Q-257, where starting 150 CP Operators enter play at Tier 5 Professional) and the frequency of their interference during play:",
    "description": "Someone—or an entire organized faction—is actively hunting, opposing, framing, or sabotaging the character. The CP value reflects both the adversary's operational reach on the unified 21-Tier (Tiers 0–20) Universal Power Scale (99. MODULAR CHARACTER MATRIX Q-257, where starting 150 CP Operators enter play at Tier 5 Professional) and the frequency of their interference during play:",
    "mechanics": "### Tiers & Effects\n- **Individual Adversary (1 to 5 CP):** A recurring rival, jilted lover or former partner, vendetta-driven duelist, or lone bounty hunter:\n- **1 to 2 CP:** A persistent nuisance or personal rival of roughly **equal Threat Tier** and capability to the Operator.\n- **3 to 5 CP:** A superior, dangerous nemesis (**+2 to +4 Threat Tiers** above the Operator) who actively tracks and hunts the character across systems and sectors.\n- **Organizational Adversary (5 to 10 CP):** A mercantile guild, megacorporation (The Syndicate Q-126), imperial ministry (The Impyrium Dominion Q-133), intelligence directorate, or extremist sect (1.04 FACTIONS Q-117):\n- **5 to 7 CP:** A local planetary branch, sector precinct, or regional criminal gang.\n- **8 to 10 CP:** A galaxy-spanning superpower or faction apparatus commanding nearly unlimited surveillance, bounty, and strike resources.",
    "mechanic": "### Tiers & Effects\n- **Individual Adversary (1 to 5 CP):** A recurring rival, jilted lover or former partner, vendetta-driven duelist, or lone bounty hunter:\n- **1 to 2 CP:** A persistent nuisance or personal rival of roughly **equal Threat Tier** and capability to the Operator.\n- **3 to 5 CP:** A superior, dangerous nemesis (**+2 to +4 Threat Tiers** above the Operator) who actively tracks and hunts the character across systems and sectors.\n- **Organizational Adversary (5 to 10 CP):** A mercantile guild, megacorporation (The Syndicate Q-126), imperial ministry (The Impyrium Dominion Q-133), intelligence directorate, or extremist sect (1.04 FACTIONS Q-117):\n- **5 to 7 CP:** A local planetary branch, sector precinct, or regional criminal gang.\n- **8 to 10 CP:** A galaxy-spanning superpower or faction apparatus commanding nearly unlimited surveillance, bounty, and strike resources.",
    "mitigation": "Operating under aliases (Benefit [Alternate Identity] in [Q-212]), counter-surveillance, or frontier jurisdiction hopping delays enemy strike teams.",
    "buyoff_rule": "Defeating, reconciling with, or dismantling the Individual or Organizational Adversary in play plus spending 1 to 10 AP permanently closes the vendetta (without AP expenditure, a successor hunter or sub-directorate replaces the fallen foe).",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Operating under aliases (Benefit [Alternate Identity] in [Q-212]), counter-surveillance, or frontier jurisdiction hopping delays enemy strike teams.\n\n**Permanent Buy-Off (LAW-24):** Defeating, reconciling with, or dismantling the Individual or Organizational Adversary in play plus spending 1 to 10 AP permanently closes the vendetta (without AP expenditure, a successor hunter or sub-directorate replaces the fallen foe).",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Operating under aliases (Benefit [Alternate Identity] in [Q-212]), counter-surveillance, or frontier jurisdiction hopping delays enemy strike teams.\n\n**Permanent Buy-Off (LAW-24):** Defeating, reconciling with, or dismantling the Individual or Organizational Adversary in play plus spending 1 to 10 AP permanently closes the vendetta (without AP expenditure, a successor hunter or sub-directorate replaces the fallen foe).",
    "severity_tiers": [
      {
        "label": "Individual Adversary (1 to 5 CP)",
        "cp": 5,
        "text": "A recurring rival, jilted lover or former partner, vendetta-driven duelist, or lone bounty hunter: **1 to 2 CP:** A persistent nuisance or personal rival of roughly **equal Threat Tier** and capability to the Operator. **3 to 5 CP:** A superior, dangerous nemesis (**+2 to +4 Threat Tiers** above the Operator) who actively tracks and hunts the character across systems and sectors."
      },
      {
        "label": "1 to 2 CP",
        "cp": 2,
        "text": "A persistent nuisance or personal rival of roughly **equal Threat Tier** and capability to the Operator. **3 to 5 CP:** A superior, dangerous nemesis (**+2 to +4 Threat Tiers** above the Operator) who actively tracks and hunts the character across systems and sectors."
      },
      {
        "label": "3 to 5 CP",
        "cp": 5,
        "text": "A superior, dangerous nemesis (**+2 to +4 Threat Tiers** above the Operator) who actively tracks and hunts the character across systems and sectors."
      },
      {
        "label": "Organizational Adversary (5 to 10 CP)",
        "cp": 10,
        "text": "A mercantile guild, megacorporation (The Syndicate Q-126), imperial ministry (The Impyrium Dominion Q-133), intelligence directorate, or extremist sect (1.04 FACTIONS Q-117): **5 to 7 CP:** A local planetary branch, sector precinct, or regional criminal gang. **8 to 10 CP:** A galaxy-spanning superpower or faction apparatus commanding nearly unlimited surveillance, bounty, and strike resources."
      },
      {
        "label": "5 to 7 CP",
        "cp": 7,
        "text": "A local planetary branch, sector precinct, or regional criminal gang. **8 to 10 CP:** A galaxy-spanning superpower or faction apparatus commanding nearly unlimited surveillance, bounty, and strike resources."
      },
      {
        "label": "8 to 10 CP",
        "cp": 10,
        "text": "A galaxy-spanning superpower or faction apparatus commanding nearly unlimited surveillance, bounty, and strike resources."
      }
    ],
    "tier_costs": [
      1,
      2,
      3,
      5,
      7,
      8,
      10
    ],
    "keywords": "adversary, hindrance, penalty, general, individual, powerful",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "CP solely in tragic campaigns",
        "type": "skill",
        "value": 15,
        "mode": "inherent",
        "description": "+15 to CP solely in tragic campaigns"
      }
    ],
    "body": "# Adversary\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 1 to 10 CP (Variable)  \n**Classification**: Social / Background\n\n## Description\nSomeone—or an entire organized faction—is actively hunting, opposing, framing, or sabotaging the character. The CP value reflects both the adversary's operational reach on the unified 21-Tier (Tiers 0–20) Universal Power Scale (99. MODULAR CHARACTER MATRIX Q-257, where starting 150 CP Operators enter play at Tier 5 Professional) and the frequency of their interference during play:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Individual Adversary (1 to 5 CP):** A recurring rival, jilted lover or former partner, vendetta-driven duelist, or lone bounty hunter:\n- **1 to 2 CP:** A persistent nuisance or personal rival of roughly **equal Threat Tier** and capability to the Operator.\n- **3 to 5 CP:** A superior, dangerous nemesis (**+2 to +4 Threat Tiers** above the Operator) who actively tracks and hunts the character across systems and sectors.\n- **Organizational Adversary (5 to 10 CP):** A mercantile guild, megacorporation (The Syndicate Q-126), imperial ministry (The Impyrium Dominion Q-133), intelligence directorate, or extremist sect (1.04 FACTIONS Q-117):\n- **5 to 7 CP:** A local planetary branch, sector precinct, or regional criminal gang.\n- **8 to 10 CP:** A galaxy-spanning superpower or faction apparatus commanding nearly unlimited surveillance, bounty, and strike resources.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Operating under aliases (Benefit [Alternate Identity] in [Q-212]), counter-surveillance, or frontier jurisdiction hopping delays enemy strike teams.\n\n**Permanent Buy-Off (LAW-24):** Defeating, reconciling with, or dismantling the Individual or Organizational Adversary in play plus spending 1 to 10 AP permanently closes the vendetta (without AP expenditure, a successor hunter or sub-directorate replaces the fallen foe).",
    "full_text": "# Adversary\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 1 to 10 CP (Variable)  \n**Classification**: Social / Background\n\n## Description\nSomeone—or an entire organized faction—is actively hunting, opposing, framing, or sabotaging the character. The CP value reflects both the adversary's operational reach on the unified 21-Tier (Tiers 0–20) Universal Power Scale (99. MODULAR CHARACTER MATRIX Q-257, where starting 150 CP Operators enter play at Tier 5 Professional) and the frequency of their interference during play:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Individual Adversary (1 to 5 CP):** A recurring rival, jilted lover or former partner, vendetta-driven duelist, or lone bounty hunter:\n- **1 to 2 CP:** A persistent nuisance or personal rival of roughly **equal Threat Tier** and capability to the Operator.\n- **3 to 5 CP:** A superior, dangerous nemesis (**+2 to +4 Threat Tiers** above the Operator) who actively tracks and hunts the character across systems and sectors.\n- **Organizational Adversary (5 to 10 CP):** A mercantile guild, megacorporation (The Syndicate Q-126), imperial ministry (The Impyrium Dominion Q-133), intelligence directorate, or extremist sect (1.04 FACTIONS Q-117):\n- **5 to 7 CP:** A local planetary branch, sector precinct, or regional criminal gang.\n- **8 to 10 CP:** A galaxy-spanning superpower or faction apparatus commanding nearly unlimited surveillance, bounty, and strike resources.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Operating under aliases (Benefit [Alternate Identity] in [Q-212]), counter-surveillance, or frontier jurisdiction hopping delays enemy strike teams.\n\n**Permanent Buy-Off (LAW-24):** Defeating, reconciling with, or dismantling the Individual or Organizational Adversary in play plus spending 1 to 10 AP permanently closes the vendetta (without AP expenditure, a successor hunter or sub-directorate replaces the fallen foe).",
    "source_doc": "operator/hindrances/1.09.SocialAndBackground",
    "schema_version": "v6.309",
    "notes": "[Modifier] +15 to CP solely in tragic campaigns\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Modifier] +15 to CP solely in tragic campaigns",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-species-anti-organic",
    "code": "anti-organic",
    "name": "Anti-Organic Sentiments (Minor Hatred)",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "domain": "Species Trait",
    "sub_category": "Mental",
    "classification": "Mental",
    "type": "Mental",
    "severity": "Fixed (2 CP Species Flaw)",
    "cp_label": "2 CP",
    "cp_granted_label": "2 CP",
    "refundCP": 2,
    "refundBP": 2,
    "cp_refund": 2,
    "cp_granted": 2,
    "cp": -2,
    "bp": -2,
    "costs": {
      "cp": -2,
      "bp": -2
    },
    "cap_exempt": true,
    "prerequisite": "None",
    "desc": "Hard-coded threat heuristics targeting biological humanoids and Mondi.",
    "description": "Hard-coded threat heuristics targeting biological humanoids and Mondi.",
    "mechanics": "Imposes -2 on voluntary cooperative Social checks with Mondi and organic humanoids and requires a CR 12 Willpower Save when directly provoked to maintain tactical restraint.",
    "mechanic": "Imposes -2 on voluntary cooperative Social checks with Mondi and organic humanoids and requires a CR 12 Willpower Save when directly provoked to maintain tactical restraint.",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package offset.",
    "special_rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package offset.",
    "keywords": "anti-organic, hatred, protocol, synthetic, programmed flaw, hindrance",
    "negative_keywords": "pacifist, empathic, xenophile, diplomatically neutral",
    "modifiers": [
      {
        "target": "Will",
        "type": "save",
        "value": 12,
        "mode": "inherent",
        "description": "+12 on Will Checks"
      },
      {
        "target": "Voluntary cooperative Social",
        "type": "skill",
        "value": -2,
        "mode": "penalty",
        "description": "-2 to Voluntary cooperative Social"
      }
    ],
    "body": "# Anti-Organic Sentiments (Minor Hatred)\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +2 CP (Cost: -2 CP)  \n**Type**: Mental  \n\n## Description\nHard-coded threat heuristics targeting biological humanoids and Mondi.\n\n## Mechanics & Severity\nImposes -2 on voluntary cooperative Social checks with Mondi and organic humanoids and requires a CR 12 Willpower Save when directly provoked to maintain tactical restraint.",
    "full_text": "# Anti-Organic Sentiments (Minor Hatred)\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +2 CP (Cost: -2 CP)  \n**Type**: Mental  \n\n## Description\nHard-coded threat heuristics targeting biological humanoids and Mondi.\n\n## Mechanics & Severity\nImposes -2 on voluntary cooperative Social checks with Mondi and organic humanoids and requires a CR 12 Willpower Save when directly provoked to maintain tactical restraint.",
    "notes": "[Modifier] +12 on Will Checks\n[Penalty] -2 to Voluntary cooperative Social\n[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package o...",
    "notesList": [
      "[Modifier] +12 on Will Checks",
      "[Penalty] -2 to Voluntary cooperative Social",
      "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package o..."
    ]
  },
  {
    "id": "disadvantage-species-armless",
    "code": "armless",
    "name": "Armless",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "domain": "Species Trait",
    "sub_category": "Physical",
    "classification": "Physical",
    "type": "Physical",
    "severity": "Fixed (4 CP Species Flaw)",
    "cp_label": "4 CP",
    "cp_granted_label": "4 CP",
    "refundCP": 4,
    "refundBP": 4,
    "cp_refund": 4,
    "cp_granted": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "cap_exempt": true,
    "prerequisite": "None",
    "desc": "Without Arms.",
    "description": "Without Arms.",
    "mechanics": "The species completely lacks arms, forelimbs, tentacles, or manual manipulation appendages. The character cannot wield weapons, hold items, carry two-handed gear, or perform fine mechanical manipulation without specialized prosthetic rigs, mouth grips, or cybernetics.",
    "mechanic": "The species completely lacks arms, forelimbs, tentacles, or manual manipulation appendages. The character cannot wield weapons, hold items, carry two-handed gear, or perform fine mechanical manipulation without specialized prosthetic rigs, mouth grips, or cybernetics.",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package offset.",
    "special_rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package offset.",
    "keywords": "armless, hindrance, penalty, physical, without",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Armless\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Physical  \n\n## Description\nWithout Arms.\n\n## Mechanics & Severity\nThe species completely lacks arms, forelimbs, tentacles, or manual manipulation appendages. The character cannot wield weapons, hold items, carry two-handed gear, or perform fine mechanical manipulation without specialized prosthetic rigs, mouth grips, or cybernetics.",
    "full_text": "# Armless\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Physical  \n\n## Description\nWithout Arms.\n\n## Mechanics & Severity\nThe species completely lacks arms, forelimbs, tentacles, or manual manipulation appendages. The character cannot wield weapons, hold items, carry two-handed gear, or perform fine mechanical manipulation without specialized prosthetic rigs, mouth grips, or cybernetics.",
    "notes": "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package o...",
    "notesList": [
      "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package o..."
    ]
  },
  {
    "id": "disadvantage-bodily-age",
    "v6_id": "hindrance_bodily_age",
    "code": "bodily-age",
    "name": "Bodily Age",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Physical",
    "sub_category": "Physical",
    "classification": "Physical",
    "type": "Physical",
    "severity": "Multi-Tier (5 / 10 CP)",
    "cp_label": "5 CP or 10 CP",
    "cp_granted_label": "5 CP or 10 CP",
    "refundCP": 5,
    "refundBP": 5,
    "cp_refund": 5,
    "cp_granted": 5,
    "cp": -5,
    "bp": -5,
    "costs": {
      "cp": -5,
      "bp": -5
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character falls outside the prime physical adulthood bracket for their species, accepting tangible physical limitations in exchange for youthful potential or decades of accumulated life experience. Each -1 Physical Attribute penalty grants 5 CP under LAW-08 (1.01.Attributes Q-008) and cascades directly into derived scores: -1 Strength (STR) reduces melee/unarmed damage, carrying capacity, and Might Saves (-2); -1 Agility (AGI) reduces passive Defense (-1), Initiative (-1), and Reflex Saves (-2); and -1 Stamina (STA) reduces Base Toughness DR (-1), Fortitude Saves (-2), and 0-Health Mortality Stability = STA + 5 (-1 per LAW-09), while never reducing Base 30 Vitality or Base 30 Health pools (LAW-10). Age brackets below are expressed in Baseline Human-equivalent biological years and scale proportionally to the maturity and lifespan milestones of longer-lived or shorter-lived lineages in 1.03 SPECIES Q-022 (Ageless Synthetics, Constructs, and Immortals are ineligible for Old or Venerable, and take Child or Teen only when representing an incomplete nascent frame):",
    "description": "The character falls outside the prime physical adulthood bracket for their species, accepting tangible physical limitations in exchange for youthful potential or decades of accumulated life experience. Each -1 Physical Attribute penalty grants 5 CP under LAW-08 (1.01.Attributes Q-008) and cascades directly into derived scores: -1 Strength (STR) reduces melee/unarmed damage, carrying capacity, and Might Saves (-2); -1 Agility (AGI) reduces passive Defense (-1), Initiative (-1), and Reflex Saves (-2); and -1 Stamina (STA) reduces Base Toughness DR (-1), Fortitude Saves (-2), and 0-Health Mortality Stability = STA + 5 (-1 per LAW-09), while never reducing Base 30 Vitality or Base 30 Health pools (LAW-10). Age brackets below are expressed in Baseline Human-equivalent biological years and scale proportionally to the maturity and lifespan milestones of longer-lived or shorter-lived lineages in 1.03 SPECIES Q-022 (Ageless Synthetics, Constructs, and Immortals are ineligible for Old or Venerable, and take Child or Teen only when representing an incomplete nascent frame):",
    "mechanics": "### Tiers & Effects\n- **Child (10 CP — 7 to 12 Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**. The character is small and easily overlooked by adults and security sweeps, yet physically undeveloped for heavy combat or endurance strain. A *Child* character remains **Medium** size by default unless the player separately selects a **Small** species chassis (1.10 SCALING) or the *Dwarfism* Special Feature (1.08.SpecialFeatures Q-217).\n- **Teen (5 CP — 12 to 16 Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**. The character is navigating awkward adolescent growth phases before reaching full physical maturity.\n- **Old (5 CP — 60 to 90 Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**. Joints ache in damp or high-gravity environments, and split-second physical reflexes begin to slow down.\n- **Venerable (10 CP — 90+ Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**. The character is physically frail in frame and musculature, though they frequently command immense accumulated knowledge, institutional memory, or metaphysical mastery.",
    "mechanic": "### Tiers & Effects\n- **Child (10 CP — 7 to 12 Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**. The character is small and easily overlooked by adults and security sweeps, yet physically undeveloped for heavy combat or endurance strain. A *Child* character remains **Medium** size by default unless the player separately selects a **Small** species chassis (1.10 SCALING) or the *Dwarfism* Special Feature (1.08.SpecialFeatures Q-217).\n- **Teen (5 CP — 12 to 16 Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**. The character is navigating awkward adolescent growth phases before reaching full physical maturity.\n- **Old (5 CP — 60 to 90 Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**. Joints ache in damp or high-gravity environments, and split-second physical reflexes begin to slow down.\n- **Venerable (10 CP — 90+ Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**. The character is physically frail in frame and musculature, though they frequently command immense accumulated knowledge, institutional memory, or metaphysical mastery.",
    "mitigation": "Ergonomic exo-braces, low-recoil weapons, or tactical support roles help offset reduced physical scores without removing the -1 / -2 Physical Attribute modifiers.",
    "buyoff_rule": "Chronological maturation (Child to Teen for 5 AP; Teen to Prime Adult for 5 AP) across campaign time-skips, or clinical longevity/anagathic rejuvenation (Old or Venerable, paying EUFT Cr/WS treatment cost + 5 AP or 10 AP buy-off), restores the penalized Physical Attribute(s).",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Ergonomic exo-braces, low-recoil weapons, or tactical support roles help offset reduced physical scores without removing the -1 / -2 Physical Attribute modifiers.\n\n**Permanent Buy-Off (LAW-24):** Chronological maturation (Child to Teen for 5 AP; Teen to Prime Adult for 5 AP) across campaign time-skips, or clinical longevity/anagathic rejuvenation (Old or Venerable, paying EUFT Cr/WS treatment cost + 5 AP or 10 AP buy-off), restores the penalized Physical Attribute(s).",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Ergonomic exo-braces, low-recoil weapons, or tactical support roles help offset reduced physical scores without removing the -1 / -2 Physical Attribute modifiers.\n\n**Permanent Buy-Off (LAW-24):** Chronological maturation (Child to Teen for 5 AP; Teen to Prime Adult for 5 AP) across campaign time-skips, or clinical longevity/anagathic rejuvenation (Old or Venerable, paying EUFT Cr/WS treatment cost + 5 AP or 10 AP buy-off), restores the penalized Physical Attribute(s).",
    "severity_tiers": [
      {
        "label": "Child (10 CP — 7 to 12 Baseline Human-equivalent years)",
        "cp": 10,
        "text": "**Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**. The character is small and easily overlooked by adults and security sweeps, yet physically undeveloped for heavy combat or endurance strain. A *Child* character remains **Medium** size by default unless the player separately selects a **Small** species chassis (1.10 SCALING) or the *Dwarfism* Special Feature (1.08.SpecialFeatures Q-217)."
      },
      {
        "label": "Teen (5 CP — 12 to 16 Baseline Human-equivalent years)",
        "cp": 5,
        "text": "**Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**. The character is navigating awkward adolescent growth phases before reaching full physical maturity."
      },
      {
        "label": "Old (5 CP — 60 to 90 Baseline Human-equivalent years)",
        "cp": 5,
        "text": "**Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**. Joints ache in damp or high-gravity environments, and split-second physical reflexes begin to slow down."
      },
      {
        "label": "Venerable (10 CP — 90+ Baseline Human-equivalent years)",
        "cp": 10,
        "text": "**Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**. The character is physically frail in frame and musculature, though they frequently command immense accumulated knowledge, institutional memory, or metaphysical mastery."
      }
    ],
    "tier_costs": [
      5,
      10
    ],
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
    "body": "# Bodily Age\n\n**Category**: Hindrances & Disadvantages (Physical)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 5 CP or 10 CP  \n**Classification**: Physical\n\n## Description\nThe character falls outside the prime physical adulthood bracket for their species, accepting tangible physical limitations in exchange for youthful potential or decades of accumulated life experience. Each -1 Physical Attribute penalty grants 5 CP under LAW-08 (1.01.Attributes Q-008) and cascades directly into derived scores: -1 Strength (STR) reduces melee/unarmed damage, carrying capacity, and Might Saves (-2); -1 Agility (AGI) reduces passive Defense (-1), Initiative (-1), and Reflex Saves (-2); and -1 Stamina (STA) reduces Base Toughness DR (-1), Fortitude Saves (-2), and 0-Health Mortality Stability = STA + 5 (-1 per LAW-09), while never reducing Base 30 Vitality or Base 30 Health pools (LAW-10). Age brackets below are expressed in Baseline Human-equivalent biological years and scale proportionally to the maturity and lifespan milestones of longer-lived or shorter-lived lineages in 1.03 SPECIES Q-022 (Ageless Synthetics, Constructs, and Immortals are ineligible for Old or Venerable, and take Child or Teen only when representing an incomplete nascent frame):\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Child (10 CP — 7 to 12 Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**. The character is small and easily overlooked by adults and security sweeps, yet physically undeveloped for heavy combat or endurance strain. A *Child* character remains **Medium** size by default unless the player separately selects a **Small** species chassis (1.10 SCALING) or the *Dwarfism* Special Feature (1.08.SpecialFeatures Q-217).\n- **Teen (5 CP — 12 to 16 Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**. The character is navigating awkward adolescent growth phases before reaching full physical maturity.\n- **Old (5 CP — 60 to 90 Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**. Joints ache in damp or high-gravity environments, and split-second physical reflexes begin to slow down.\n- **Venerable (10 CP — 90+ Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**. The character is physically frail in frame and musculature, though they frequently command immense accumulated knowledge, institutional memory, or metaphysical mastery.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Ergonomic exo-braces, low-recoil weapons, or tactical support roles help offset reduced physical scores without removing the -1 / -2 Physical Attribute modifiers.\n\n**Permanent Buy-Off (LAW-24):** Chronological maturation (Child to Teen for 5 AP; Teen to Prime Adult for 5 AP) across campaign time-skips, or clinical longevity/anagathic rejuvenation (Old or Venerable, paying EUFT Cr/WS treatment cost + 5 AP or 10 AP buy-off), restores the penalized Physical Attribute(s).",
    "full_text": "# Bodily Age\n\n**Category**: Hindrances & Disadvantages (Physical)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 5 CP or 10 CP  \n**Classification**: Physical\n\n## Description\nThe character falls outside the prime physical adulthood bracket for their species, accepting tangible physical limitations in exchange for youthful potential or decades of accumulated life experience. Each -1 Physical Attribute penalty grants 5 CP under LAW-08 (1.01.Attributes Q-008) and cascades directly into derived scores: -1 Strength (STR) reduces melee/unarmed damage, carrying capacity, and Might Saves (-2); -1 Agility (AGI) reduces passive Defense (-1), Initiative (-1), and Reflex Saves (-2); and -1 Stamina (STA) reduces Base Toughness DR (-1), Fortitude Saves (-2), and 0-Health Mortality Stability = STA + 5 (-1 per LAW-09), while never reducing Base 30 Vitality or Base 30 Health pools (LAW-10). Age brackets below are expressed in Baseline Human-equivalent biological years and scale proportionally to the maturity and lifespan milestones of longer-lived or shorter-lived lineages in 1.03 SPECIES Q-022 (Ageless Synthetics, Constructs, and Immortals are ineligible for Old or Venerable, and take Child or Teen only when representing an incomplete nascent frame):\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Child (10 CP — 7 to 12 Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**. The character is small and easily overlooked by adults and security sweeps, yet physically undeveloped for heavy combat or endurance strain. A *Child* character remains **Medium** size by default unless the player separately selects a **Small** species chassis (1.10 SCALING) or the *Dwarfism* Special Feature (1.08.SpecialFeatures Q-217).\n- **Teen (5 CP — 12 to 16 Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**. The character is navigating awkward adolescent growth phases before reaching full physical maturity.\n- **Old (5 CP — 60 to 90 Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose one)**. Joints ache in damp or high-gravity environments, and split-second physical reflexes begin to slow down.\n- **Venerable (10 CP — 90+ Baseline Human-equivalent years):**\n- **Effect:** Apply **-1 Strength, -1 Agility, or -1 Stamina (Choose two)**. The character is physically frail in frame and musculature, though they frequently command immense accumulated knowledge, institutional memory, or metaphysical mastery.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Ergonomic exo-braces, low-recoil weapons, or tactical support roles help offset reduced physical scores without removing the -1 / -2 Physical Attribute modifiers.\n\n**Permanent Buy-Off (LAW-24):** Chronological maturation (Child to Teen for 5 AP; Teen to Prime Adult for 5 AP) across campaign time-skips, or clinical longevity/anagathic rejuvenation (Old or Venerable, paying EUFT Cr/WS treatment cost + 5 AP or 10 AP buy-off), restores the penalized Physical Attribute(s).",
    "source_doc": "operator/hindrances/1.09.Physical",
    "schema_version": "v6.309",
    "notes": "[Penalty] -1 to 1 or 2 Physical Attributes (Strength, Agility, Stamina) based on age tier\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Penalty] -1 to 1 or 2 Physical Attributes (Strength, Agility, Stamina) based on age tier",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-clown",
    "v6_id": "hindrance_clown",
    "code": "clown",
    "name": "Clown",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Social & Background",
    "sub_category": "Social",
    "classification": "Social & Background",
    "type": "Social & Background",
    "severity": "Fixed (2 CP)",
    "cp_label": "2 CP",
    "cp_granted_label": "2 CP",
    "refundCP": 2,
    "refundBP": 2,
    "cp_refund": 2,
    "cp_granted": 2,
    "cp": -2,
    "bp": -2,
    "costs": {
      "cp": -2,
      "bp": -2
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character is a compulsive jokester, prankster, or irrepressible smart-mouth who simply cannot project solemn gravitas when stakes are high.",
    "description": "The character is a compulsive jokester, prankster, or irrepressible smart-mouth who simply cannot project solemn gravitas when stakes are high.",
    "mechanics": "Suffers a **-2 penalty** on all checks made to be taken seriously—including **Intimidate**, **Leadership** / Command, **Diplomacy** (1.07.Social.Manipulation Q-204), and solemn **Expression (Oratory)** (1.07.Social.Expression.O_W Q-203) in formal or serious contexts (*Expression [Comedy]* in Q-202 is unpenalized). NPCs naturally default to assuming the character is bluffing, exaggerating, or cracking a joke even when delivering genuine warnings.",
    "mechanic": "Suffers a **-2 penalty** on all checks made to be taken seriously—including **Intimidate**, **Leadership** / Command, **Diplomacy** (1.07.Social.Manipulation Q-204), and solemn **Expression (Oratory)** (1.07.Social.Expression.O_W Q-203) in formal or serious contexts (*Expression [Comedy]* in Q-202 is unpenalized). NPCs naturally default to assuming the character is bluffing, exaggerating, or cracking a joke even when delivering genuine warnings.",
    "mitigation": "Delegating formal parley and intimidation to the squad's diplomat while leveraging Expression (Comedy) (Q-202) to defuse tension.",
    "buyoff_rule": "Earning a serious public reputation across a campaign arc plus 2 AP removes Clown.",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Delegating formal parley and intimidation to the squad's diplomat while leveraging Expression (Comedy) (Q-202) to defuse tension.\n\n**Permanent Buy-Off (LAW-24):** Earning a serious public reputation across a campaign arc plus 2 AP removes Clown.",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Delegating formal parley and intimidation to the squad's diplomat while leveraging Expression (Comedy) (Q-202) to defuse tension.\n\n**Permanent Buy-Off (LAW-24):** Earning a serious public reputation across a campaign arc plus 2 AP removes Clown.",
    "severity_tiers": [],
    "tier_costs": [
      2
    ],
    "keywords": "clown, hindrance, penalty, general, compulsive, jokester",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Is unpenalized",
        "type": "skill",
        "value": -202,
        "mode": "penalty",
        "description": "-202 to Is unpenalized"
      },
      {
        "target": "Defuse tension",
        "type": "skill",
        "value": -202,
        "mode": "penalty",
        "description": "-202 to Defuse tension"
      }
    ],
    "body": "# Clown\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 2 CP  \n**Classification**: Social\n\n## Description\nThe character is a compulsive jokester, prankster, or irrepressible smart-mouth who simply cannot project solemn gravitas when stakes are high.\n\n## Mechanics & Severity\nSuffers a **-2 penalty** on all checks made to be taken seriously—including **Intimidate**, **Leadership** / Command, **Diplomacy** (1.07.Social.Manipulation Q-204), and solemn **Expression (Oratory)** (1.07.Social.Expression.O_W Q-203) in formal or serious contexts (*Expression [Comedy]* in Q-202 is unpenalized). NPCs naturally default to assuming the character is bluffing, exaggerating, or cracking a joke even when delivering genuine warnings.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Delegating formal parley and intimidation to the squad's diplomat while leveraging Expression (Comedy) (Q-202) to defuse tension.\n\n**Permanent Buy-Off (LAW-24):** Earning a serious public reputation across a campaign arc plus 2 AP removes Clown.",
    "full_text": "# Clown\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 2 CP  \n**Classification**: Social\n\n## Description\nThe character is a compulsive jokester, prankster, or irrepressible smart-mouth who simply cannot project solemn gravitas when stakes are high.\n\n## Mechanics & Severity\nSuffers a **-2 penalty** on all checks made to be taken seriously—including **Intimidate**, **Leadership** / Command, **Diplomacy** (1.07.Social.Manipulation Q-204), and solemn **Expression (Oratory)** (1.07.Social.Expression.O_W Q-203) in formal or serious contexts (*Expression [Comedy]* in Q-202 is unpenalized). NPCs naturally default to assuming the character is bluffing, exaggerating, or cracking a joke even when delivering genuine warnings.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Delegating formal parley and intimidation to the squad's diplomat while leveraging Expression (Comedy) (Q-202) to defuse tension.\n\n**Permanent Buy-Off (LAW-24):** Earning a serious public reputation across a campaign arc plus 2 AP removes Clown.",
    "source_doc": "operator/hindrances/1.09.SocialAndBackground",
    "schema_version": "v6.309",
    "notes": "[Penalty] -202 to Is unpenalized\n[Penalty] -202 to Defuse tension\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Penalty] -202 to Is unpenalized",
      "[Penalty] -202 to Defuse tension",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-covetous",
    "v6_id": "hindrance_covetous",
    "code": "covetous",
    "name": "Covetous",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Mental & Psychological",
    "sub_category": "Psychological",
    "classification": "Mental & Psychological",
    "type": "Mental & Psychological",
    "severity": "Multi-Tier (3 / 6 / 9 CP)",
    "cp_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)",
    "cp_granted_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)",
    "refundCP": 3,
    "refundBP": 3,
    "cp_refund": 3,
    "cp_granted": 3,
    "cp": -3,
    "bp": -3,
    "costs": {
      "cp": -3,
      "bp": -3
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character harbors an overwhelming, compulsive desire for a specific worldly pursuit—whether material wealth, romantic conquest, hierarchical rank, or public spotlight.",
    "description": "The character harbors an overwhelming, compulsive desire for a specific worldly pursuit—whether material wealth, romantic conquest, hierarchical rank, or public spotlight.",
    "mechanics": "**Canonical Covetous Types:**\n* **Greed:** Obsessive pursuit of money, Credits, treasure, loot, and valuable salvage.\n  * **Lechery:** Compulsive pursuit of romance, seduction, lust, and physical intimacy.\n  * **Ambition:** Relentless hunger for institutional authority, rank, status, and political power.\n  * **Conspicuousness:** Compulsive need for fame, applause, notoriety, and center-stage attention.\n\nWhenever directly presented with the object of their desire, the character must pass a **Willpower Save (CR = 15 + CP Value)** to avoid acting on the impulse immediately, regardless of tactical danger or social propriety:\n  * **Minor (3 CP — Willpower Save CR 18):** Grumbles, fixates, and complains bitterly if denied (**-1** morale penalty for the remainder of the scene).\n  * **Moderate (`6 CP` — `Willpower Save CR 21`):** Takes significant personal or operational risks and commits blatant social faux pas in order to acquire or indulge it.\n  * **Major (`9 CP` — `Willpower Save CR 24`):** Will steal, abandon posts, betray allies, or initiate combat to satisfy the craving.",
    "mechanic": "**Canonical Covetous Types:**\n* **Greed:** Obsessive pursuit of money, Credits, treasure, loot, and valuable salvage.\n  * **Lechery:** Compulsive pursuit of romance, seduction, lust, and physical intimacy.\n  * **Ambition:** Relentless hunger for institutional authority, rank, status, and political power.\n  * **Conspicuousness:** Compulsive need for fame, applause, notoriety, and center-stage attention.\n\nWhenever directly presented with the object of their desire, the character must pass a **Willpower Save (CR = 15 + CP Value)** to avoid acting on the impulse immediately, regardless of tactical danger or social propriety:\n  * **Minor (3 CP — Willpower Save CR 18):** Grumbles, fixates, and complains bitterly if denied (**-1** morale penalty for the remainder of the scene).\n  * **Moderate (`6 CP` — `Willpower Save CR 21`):** Takes significant personal or operational risks and commits blatant social faux pas in order to acquire or indulge it.\n  * **Major (`9 CP` — `Willpower Save CR 24`):** Will steal, abandon posts, betray allies, or initiate combat to satisfy the craving.",
    "mitigation": "Allies physically securing loot/temptations or spending 1 KP on \"I Got This\" for Willpower Save Advantage against CR 18 / 21 / 24.",
    "buyoff_rule": "Sustained character-arc growth and Architect-approved narrative turning point plus 3, 6, or 9 AP steps down or removes the compulsion.",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Allies physically securing loot/temptations or spending 1 KP on \"I Got This\" for Willpower Save Advantage against CR 18 / 21 / 24.\n\n**Permanent Buy-Off (LAW-24):** Sustained character-arc growth and Architect-approved narrative turning point plus 3, 6, or 9 AP steps down or removes the compulsion.",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Allies physically securing loot/temptations or spending 1 KP on \"I Got This\" for Willpower Save Advantage against CR 18 / 21 / 24.\n\n**Permanent Buy-Off (LAW-24):** Sustained character-arc growth and Architect-approved narrative turning point plus 3, 6, or 9 AP steps down or removes the compulsion.",
    "severity_tiers": [
      {
        "label": "Minor (3 CP — Willpower Save CR 18)",
        "cp": 3,
        "text": "Grumbles, fixates, and complains bitterly if denied (**-1** morale penalty for the remainder of the scene)."
      },
      {
        "label": "Moderate (6 CP — Willpower Save CR 21)",
        "cp": 6,
        "text": "Takes significant personal or operational risks and commits blatant social faux pas in order to acquire or indulge it."
      },
      {
        "label": "Major (9 CP — Willpower Save CR 24)",
        "cp": 9,
        "text": "Will steal, abandon posts, betray allies, or initiate combat to satisfy the craving."
      }
    ],
    "tier_costs": [
      3,
      6,
      9
    ],
    "keywords": "covetous, hindrance, penalty, general, overwhelming, compulsion",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "CP solely in tragic campaigns",
        "type": "skill",
        "value": 15,
        "mode": "inherent",
        "description": "+15 to CP solely in tragic campaigns"
      }
    ],
    "body": "# Covetous\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  \n**Classification**: Psychological\n\n## Description\nThe character harbors an overwhelming, compulsive desire for a specific worldly pursuit—whether material wealth, romantic conquest, hierarchical rank, or public spotlight.\n\n## Mechanics & Severity\n**Canonical Covetous Types:**\n* **Greed:** Obsessive pursuit of money, Credits, treasure, loot, and valuable salvage.\n  * **Lechery:** Compulsive pursuit of romance, seduction, lust, and physical intimacy.\n  * **Ambition:** Relentless hunger for institutional authority, rank, status, and political power.\n  * **Conspicuousness:** Compulsive need for fame, applause, notoriety, and center-stage attention.\n\nWhenever directly presented with the object of their desire, the character must pass a **Willpower Save (CR = 15 + CP Value)** to avoid acting on the impulse immediately, regardless of tactical danger or social propriety:\n  * **Minor (3 CP — Willpower Save CR 18):** Grumbles, fixates, and complains bitterly if denied (**-1** morale penalty for the remainder of the scene).\n  * **Moderate (`6 CP` — `Willpower Save CR 21`):** Takes significant personal or operational risks and commits blatant social faux pas in order to acquire or indulge it.\n  * **Major (`9 CP` — `Willpower Save CR 24`):** Will steal, abandon posts, betray allies, or initiate combat to satisfy the craving.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Allies physically securing loot/temptations or spending 1 KP on \"I Got This\" for Willpower Save Advantage against CR 18 / 21 / 24.\n\n**Permanent Buy-Off (LAW-24):** Sustained character-arc growth and Architect-approved narrative turning point plus 3, 6, or 9 AP steps down or removes the compulsion.",
    "full_text": "# Covetous\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  \n**Classification**: Psychological\n\n## Description\nThe character harbors an overwhelming, compulsive desire for a specific worldly pursuit—whether material wealth, romantic conquest, hierarchical rank, or public spotlight.\n\n## Mechanics & Severity\n**Canonical Covetous Types:**\n* **Greed:** Obsessive pursuit of money, Credits, treasure, loot, and valuable salvage.\n  * **Lechery:** Compulsive pursuit of romance, seduction, lust, and physical intimacy.\n  * **Ambition:** Relentless hunger for institutional authority, rank, status, and political power.\n  * **Conspicuousness:** Compulsive need for fame, applause, notoriety, and center-stage attention.\n\nWhenever directly presented with the object of their desire, the character must pass a **Willpower Save (CR = 15 + CP Value)** to avoid acting on the impulse immediately, regardless of tactical danger or social propriety:\n  * **Minor (3 CP — Willpower Save CR 18):** Grumbles, fixates, and complains bitterly if denied (**-1** morale penalty for the remainder of the scene).\n  * **Moderate (`6 CP` — `Willpower Save CR 21`):** Takes significant personal or operational risks and commits blatant social faux pas in order to acquire or indulge it.\n  * **Major (`9 CP` — `Willpower Save CR 24`):** Will steal, abandon posts, betray allies, or initiate combat to satisfy the craving.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Allies physically securing loot/temptations or spending 1 KP on \"I Got This\" for Willpower Save Advantage against CR 18 / 21 / 24.\n\n**Permanent Buy-Off (LAW-24):** Sustained character-arc growth and Architect-approved narrative turning point plus 3, 6, or 9 AP steps down or removes the compulsion.",
    "source_doc": "operator/hindrances/1.09.MentalAndPsychological",
    "schema_version": "v6.309",
    "notes": "[Modifier] +15 to CP solely in tragic campaigns\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Modifier] +15 to CP solely in tragic campaigns",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-dependent",
    "v6_id": "hindrance_dependent",
    "code": "dependent",
    "name": "Dependent",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Social & Background",
    "sub_category": "Social",
    "classification": "Social & Background",
    "type": "Social & Background",
    "severity": "Multi-Tier (3 / 6 / 9 CP)",
    "cp_label": "3 CP (Capable) / 6 CP (Needy) / 9 CP (Dependent / Helpless)",
    "cp_granted_label": "3 CP (Capable) / 6 CP (Needy) / 9 CP (Dependent / Helpless)",
    "refundCP": 3,
    "refundBP": 3,
    "cp_refund": 3,
    "cp_granted": 3,
    "cp": -3,
    "bp": -3,
    "costs": {
      "cp": -3,
      "bp": -3
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character bears direct personal responsibility for the safety, upkeep, housing, and well-being of a non-combatant Designation D (Neutral) ward NPC (99. MODULAR CHARACTER MATRIX Q-257) who either travels alongside the crew or requires frequent personal intervention and protection. Unlike a player-controlled 40-CP Companion cohort (99. MODULAR COMPANION MATRIX Q-264 & 1.08.SpecialFeatures Q-217, which costs 3 CP), a Dependent is an Architect-managed narrative and tactical vulnerability rather than a combat asset:",
    "description": "The character bears direct personal responsibility for the safety, upkeep, housing, and well-being of a non-combatant Designation D (Neutral) ward NPC (99. MODULAR CHARACTER MATRIX Q-257) who either travels alongside the crew or requires frequent personal intervention and protection. Unlike a player-controlled 40-CP Companion cohort (99. MODULAR COMPANION MATRIX Q-264 & 1.08.SpecialFeatures Q-217, which costs 3 CP), a Dependent is an Architect-managed narrative and tactical vulnerability rather than a combat asset:",
    "mechanics": "### Tiers & Effects\n- **Capable (3 CP):** The ward can handle routine daily living needs (feeding, dressing, and basic civilian errands) on their own, yet requires active protection whenever danger strikes (for example, a civilian spouse, younger sibling, or novice apprentice).\n- **Needy (6 CP):** The ward requires daily supervision, guidance, and hands-on assistance (for example, a young child or a frail elderly relative).\n- **Dependent / Helpless (9 CP):** The ward is completely helpless on their own or requires costly ongoing medical life-support and constant security (for example, an infant or a loved one sustained inside a cryogenic or medical stasis pod).",
    "mechanic": "### Tiers & Effects\n- **Capable (3 CP):** The ward can handle routine daily living needs (feeding, dressing, and basic civilian errands) on their own, yet requires active protection whenever danger strikes (for example, a civilian spouse, younger sibling, or novice apprentice).\n- **Needy (6 CP):** The ward requires daily supervision, guidance, and hands-on assistance (for example, a young child or a frail elderly relative).\n- **Dependent / Helpless (9 CP):** The ward is completely helpless on their own or requires costly ongoing medical life-support and constant security (for example, an infant or a loved one sustained inside a cryogenic or medical stasis pod).",
    "mitigation": "Securing fortified safe-houses, trusted retainers, or shipboard medical berths shields the Designation D ward during high-threat missions.",
    "buyoff_rule": "Establishing permanent independent safety/cure for the ward plus 3, 6, or 9 AP removes Dependent—or training the ward into an active cohort by buying off Dependent in AP and purchasing Companion (Q-217 / [Q-264).",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Securing fortified safe-houses, trusted retainers, or shipboard medical berths shields the Designation D ward during high-threat missions.\n\n**Permanent Buy-Off (LAW-24):** Establishing permanent independent safety/cure for the ward plus 3, 6, or 9 AP removes Dependent—or training the ward into an active cohort by buying off Dependent in AP and purchasing Companion (Q-217 / [Q-264).",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Securing fortified safe-houses, trusted retainers, or shipboard medical berths shields the Designation D ward during high-threat missions.\n\n**Permanent Buy-Off (LAW-24):** Establishing permanent independent safety/cure for the ward plus 3, 6, or 9 AP removes Dependent—or training the ward into an active cohort by buying off Dependent in AP and purchasing Companion (Q-217 / [Q-264).",
    "severity_tiers": [
      {
        "label": "Capable (3 CP)",
        "cp": 3,
        "text": "The ward can handle routine daily living needs (feeding, dressing, and basic civilian errands) on their own, yet requires active protection whenever danger strikes (for example, a civilian spouse, younger sibling, or novice apprentice)."
      },
      {
        "label": "Needy (6 CP)",
        "cp": 6,
        "text": "The ward requires daily supervision, guidance, and hands-on assistance (for example, a young child or a frail elderly relative)."
      },
      {
        "label": "Dependent / Helpless (9 CP)",
        "cp": 9,
        "text": "The ward is completely helpless on their own or requires costly ongoing medical life-support and constant security (for example, an infant or a loved one sustained inside a cryogenic or medical stasis pod)."
      }
    ],
    "tier_costs": [
      3,
      6,
      9
    ],
    "keywords": "dependent, hindrance, penalty, general, responsible, continuous",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "CP solely in tragic campaigns",
        "type": "skill",
        "value": 15,
        "mode": "inherent",
        "description": "+15 to CP solely in tragic campaigns"
      }
    ],
    "body": "# Dependent\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Capable) / 6 CP (Needy) / 9 CP (Dependent / Helpless)  \n**Classification**: Social\n\n## Description\nThe character bears direct personal responsibility for the safety, upkeep, housing, and well-being of a non-combatant Designation D (Neutral) ward NPC (99. MODULAR CHARACTER MATRIX Q-257) who either travels alongside the crew or requires frequent personal intervention and protection. Unlike a player-controlled 40-CP Companion cohort (99. MODULAR COMPANION MATRIX Q-264 & 1.08.SpecialFeatures Q-217, which costs 3 CP), a Dependent is an Architect-managed narrative and tactical vulnerability rather than a combat asset:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Capable (3 CP):** The ward can handle routine daily living needs (feeding, dressing, and basic civilian errands) on their own, yet requires active protection whenever danger strikes (for example, a civilian spouse, younger sibling, or novice apprentice).\n- **Needy (6 CP):** The ward requires daily supervision, guidance, and hands-on assistance (for example, a young child or a frail elderly relative).\n- **Dependent / Helpless (9 CP):** The ward is completely helpless on their own or requires costly ongoing medical life-support and constant security (for example, an infant or a loved one sustained inside a cryogenic or medical stasis pod).\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Securing fortified safe-houses, trusted retainers, or shipboard medical berths shields the Designation D ward during high-threat missions.\n\n**Permanent Buy-Off (LAW-24):** Establishing permanent independent safety/cure for the ward plus 3, 6, or 9 AP removes Dependent—or training the ward into an active cohort by buying off Dependent in AP and purchasing Companion (Q-217 / [Q-264).",
    "full_text": "# Dependent\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Capable) / 6 CP (Needy) / 9 CP (Dependent / Helpless)  \n**Classification**: Social\n\n## Description\nThe character bears direct personal responsibility for the safety, upkeep, housing, and well-being of a non-combatant Designation D (Neutral) ward NPC (99. MODULAR CHARACTER MATRIX Q-257) who either travels alongside the crew or requires frequent personal intervention and protection. Unlike a player-controlled 40-CP Companion cohort (99. MODULAR COMPANION MATRIX Q-264 & 1.08.SpecialFeatures Q-217, which costs 3 CP), a Dependent is an Architect-managed narrative and tactical vulnerability rather than a combat asset:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Capable (3 CP):** The ward can handle routine daily living needs (feeding, dressing, and basic civilian errands) on their own, yet requires active protection whenever danger strikes (for example, a civilian spouse, younger sibling, or novice apprentice).\n- **Needy (6 CP):** The ward requires daily supervision, guidance, and hands-on assistance (for example, a young child or a frail elderly relative).\n- **Dependent / Helpless (9 CP):** The ward is completely helpless on their own or requires costly ongoing medical life-support and constant security (for example, an infant or a loved one sustained inside a cryogenic or medical stasis pod).\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Securing fortified safe-houses, trusted retainers, or shipboard medical berths shields the Designation D ward during high-threat missions.\n\n**Permanent Buy-Off (LAW-24):** Establishing permanent independent safety/cure for the ward plus 3, 6, or 9 AP removes Dependent—or training the ward into an active cohort by buying off Dependent in AP and purchasing Companion (Q-217 / [Q-264).",
    "source_doc": "operator/hindrances/1.09.SocialAndBackground",
    "schema_version": "v6.309",
    "notes": "[Modifier] +15 to CP solely in tragic campaigns\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Modifier] +15 to CP solely in tragic campaigns",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-disability",
    "v6_id": "hindrance_disability",
    "code": "disability",
    "name": "Disability",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Physical",
    "sub_category": "Physical",
    "classification": "Physical",
    "type": "Physical",
    "severity": "Multi-Tier (3 / 6 / 9 / 18 CP)",
    "cp_label": "3 CP (Minor) / 6 CP (Major) / 9 CP (Severe) / 18 CP (Crippling)",
    "cp_granted_label": "3 CP (Minor) / 6 CP (Major) / 9 CP (Severe) / 18 CP (Crippling)",
    "refundCP": 3,
    "refundBP": 3,
    "cp_refund": 3,
    "cp_granted": 3,
    "cp": -3,
    "bp": -3,
    "costs": {
      "cp": -3,
      "bp": -3
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character is missing one or more limbs—or the functional neuromuscular use of those limbs—and has not bought off the limitation with earned Award Points (AP) and a permanent cybernetic, biotech, vat-cloned, or magitech replacement (2.00.Augmentations, LAW-13 & LAW-24):",
    "description": "The character is missing one or more limbs—or the functional neuromuscular use of those limbs—and has not bought off the limitation with earned Award Points (AP) and a permanent cybernetic, biotech, vat-cloned, or magitech replacement (2.00.Augmentations, LAW-13 & LAW-24):",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP — Missing a Hand or Foot):**\n- **Effect:** Suffers a **-2 penalty** to *Athletics* (1.07.Physical Q-194) and Agility tasks involving that extremity, plus reduced base ground movement speed if missing a foot (**-5 ft to -10 ft [-1.5 m to -3 m]** without a basic mechanical brace; 1.01.Movement Q-012).\n- **Major (6 CP — Missing a Full Limb [Arm or Leg]):**\n- **Effect:** If missing an **Arm**, the character cannot wield two-handed weapons, operate two-handed heavy tools, or strap on a shield alongside a primary weapon. If missing a **Leg**, the character's base ground movement speed is **halved (50%)**.\n- **Severe (9 CP — Two Limbs Missing or Paraplegic [Both Legs Useless]):**\n- **Effect:** Either two limbs are missing (both legs, both arms, or one arm and one leg) or spinal/neural trauma renders both legs non-functional. Requires a manual wheelchair, civilian repulsor hover-chair, mechanical mobility frame, or unpowered basic prosthetic support to traverse terrain.\n- **Crippling (18 CP — Quadriplegic or All Limbs Missing):**\n- **Effect:** All four limbs are absent or non-functional; the character is essentially restricted to torso and head control, requiring an integrated life-support mobility chair, neural-rigged drone/mecha cradle, or full-body prosthetic chassis to function physically. *(Creation Cap & Buy-Off Rule: Personal Hindrance bonus points gained at character creation remain strictly capped at **+10 CP** [or **15 CP** in an Architect-authorized tragic campaign variant]; buying off Crippling Disability in play requires spending earned **Award Points [AP]** equal to the bonus CP actually gained from this Hindrance—**10 AP** under the standard +10 CP cap—plus the EUFT Cr/WS prosthetic/surgical cost under LAW-13 & LAW-24).*",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP — Missing a Hand or Foot):**\n- **Effect:** Suffers a **-2 penalty** to *Athletics* (1.07.Physical Q-194) and Agility tasks involving that extremity, plus reduced base ground movement speed if missing a foot (**-5 ft to -10 ft [-1.5 m to -3 m]** without a basic mechanical brace; 1.01.Movement Q-012).\n- **Major (6 CP — Missing a Full Limb [Arm or Leg]):**\n- **Effect:** If missing an **Arm**, the character cannot wield two-handed weapons, operate two-handed heavy tools, or strap on a shield alongside a primary weapon. If missing a **Leg**, the character's base ground movement speed is **halved (50%)**.\n- **Severe (9 CP — Two Limbs Missing or Paraplegic [Both Legs Useless]):**\n- **Effect:** Either two limbs are missing (both legs, both arms, or one arm and one leg) or spinal/neural trauma renders both legs non-functional. Requires a manual wheelchair, civilian repulsor hover-chair, mechanical mobility frame, or unpowered basic prosthetic support to traverse terrain.\n- **Crippling (18 CP — Quadriplegic or All Limbs Missing):**\n- **Effect:** All four limbs are absent or non-functional; the character is essentially restricted to torso and head control, requiring an integrated life-support mobility chair, neural-rigged drone/mecha cradle, or full-body prosthetic chassis to function physically. *(Creation Cap & Buy-Off Rule: Personal Hindrance bonus points gained at character creation remain strictly capped at **+10 CP** [or **15 CP** in an Architect-authorized tragic campaign variant]; buying off Crippling Disability in play requires spending earned **Award Points [AP]** equal to the bonus CP actually gained from this Hindrance—**10 AP** under the standard +10 CP cap—plus the EUFT Cr/WS prosthetic/surgical cost under LAW-13 & LAW-24).*",
    "mitigation": "Crutches, manual wheelchairs, basic unpowered hook/peg attachments, or civilian hover-chairs permit non-combat locomotion, but full limb/speed penalties remain whenever the aid is damaged, EMP-disrupted, or terrain-blocked.",
    "buyoff_rule": "Permanently negating missing-limb penalties via a cybernetic, biotech, vat-cloned, or magitech replacement (2.00.Augmentations) requires paying both the EUFT Cr/WS surgical/hardware cost and the earned AP buy-off matching the bonus CP gained (3, 6, 9, or 10 AP; 15 AP under a 15 CP tragic cap). Upgrades exceeding biological baseline also require Augmented (Q-217) + Straight CP/AP Feature cost (LAW-13).",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Crutches, manual wheelchairs, basic unpowered hook/peg attachments, or civilian hover-chairs permit non-combat locomotion, but full limb/speed penalties remain whenever the aid is damaged, EMP-disrupted, or terrain-blocked.\n\n**Permanent Buy-Off (LAW-24):** Permanently negating missing-limb penalties via a cybernetic, biotech, vat-cloned, or magitech replacement (2.00.Augmentations) requires paying both the EUFT Cr/WS surgical/hardware cost and the earned AP buy-off matching the bonus CP gained (3, 6, 9, or 10 AP; 15 AP under a 15 CP tragic cap). Upgrades exceeding biological baseline also require Augmented (Q-217) + Straight CP/AP Feature cost (LAW-13).",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Crutches, manual wheelchairs, basic unpowered hook/peg attachments, or civilian hover-chairs permit non-combat locomotion, but full limb/speed penalties remain whenever the aid is damaged, EMP-disrupted, or terrain-blocked.\n\n**Permanent Buy-Off (LAW-24):** Permanently negating missing-limb penalties via a cybernetic, biotech, vat-cloned, or magitech replacement (2.00.Augmentations) requires paying both the EUFT Cr/WS surgical/hardware cost and the earned AP buy-off matching the bonus CP gained (3, 6, 9, or 10 AP; 15 AP under a 15 CP tragic cap). Upgrades exceeding biological baseline also require Augmented (Q-217) + Straight CP/AP Feature cost (LAW-13).",
    "severity_tiers": [
      {
        "label": "Minor (3 CP — Missing a Hand or Foot)",
        "cp": 3,
        "text": "**Effect:** Suffers a **-2 penalty** to *Athletics* (1.07.Physical Q-194) and Agility tasks involving that extremity, plus reduced base ground movement speed if missing a foot (**-5 ft to -10 ft [-1.5 m to -3 m]** without a basic mechanical brace; 1.01.Movement Q-012)."
      },
      {
        "label": "Major (6 CP — Missing a Full Limb [Arm or Leg])",
        "cp": 6,
        "text": "**Effect:** If missing an **Arm**, the character cannot wield two-handed weapons, operate two-handed heavy tools, or strap on a shield alongside a primary weapon. If missing a **Leg**, the character's base ground movement speed is **halved (50%)**."
      },
      {
        "label": "Severe (9 CP — Two Limbs Missing or Paraplegic [Both Legs Useless])",
        "cp": 9,
        "text": "**Effect:** Either two limbs are missing (both legs, both arms, or one arm and one leg) or spinal/neural trauma renders both legs non-functional. Requires a manual wheelchair, civilian repulsor hover-chair, mechanical mobility frame, or unpowered basic prosthetic support to traverse terrain."
      },
      {
        "label": "Crippling (18 CP — Quadriplegic or All Limbs Missing)",
        "cp": 18,
        "text": "**Effect:** All four limbs are absent or non-functional; the character is essentially restricted to torso and head control, requiring an integrated life-support mobility chair, neural-rigged drone/mecha cradle, or full-body prosthetic chassis to function physically. *(Creation Cap & Buy-Off Rule: Personal Hindrance bonus points gained at character creation remain strictly capped at **+10 CP** [or **15 CP** in an Architect-authorized tragic campaign variant]; buying off Crippling Disability in play requires spending earned **Award Points [AP]** equal to the bonus CP actually gained from this Hindrance—**10 AP** under the standard +10 CP cap—plus the EUFT Cr/WS prosthetic/surgical cost under LAW-13 & LAW-24).*"
      }
    ],
    "tier_costs": [
      3,
      6,
      9,
      18
    ],
    "keywords": "disability, hindrance, penalty, general, missing, paralysis",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "CP solely in tragic campaigns",
        "type": "skill",
        "value": 15,
        "mode": "inherent",
        "description": "+15 to CP solely in tragic campaigns"
      }
    ],
    "body": "# Disability\n\n**Category**: Hindrances & Disadvantages (Physical)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Major) / 9 CP (Severe) / 18 CP (Crippling)  \n**Classification**: Physical\n\n## Description\nThe character is missing one or more limbs—or the functional neuromuscular use of those limbs—and has not bought off the limitation with earned Award Points (AP) and a permanent cybernetic, biotech, vat-cloned, or magitech replacement (2.00.Augmentations, LAW-13 & LAW-24):\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP — Missing a Hand or Foot):**\n- **Effect:** Suffers a **-2 penalty** to *Athletics* (1.07.Physical Q-194) and Agility tasks involving that extremity, plus reduced base ground movement speed if missing a foot (**-5 ft to -10 ft [-1.5 m to -3 m]** without a basic mechanical brace; 1.01.Movement Q-012).\n- **Major (6 CP — Missing a Full Limb [Arm or Leg]):**\n- **Effect:** If missing an **Arm**, the character cannot wield two-handed weapons, operate two-handed heavy tools, or strap on a shield alongside a primary weapon. If missing a **Leg**, the character's base ground movement speed is **halved (50%)**.\n- **Severe (9 CP — Two Limbs Missing or Paraplegic [Both Legs Useless]):**\n- **Effect:** Either two limbs are missing (both legs, both arms, or one arm and one leg) or spinal/neural trauma renders both legs non-functional. Requires a manual wheelchair, civilian repulsor hover-chair, mechanical mobility frame, or unpowered basic prosthetic support to traverse terrain.\n- **Crippling (18 CP — Quadriplegic or All Limbs Missing):**\n- **Effect:** All four limbs are absent or non-functional; the character is essentially restricted to torso and head control, requiring an integrated life-support mobility chair, neural-rigged drone/mecha cradle, or full-body prosthetic chassis to function physically. *(Creation Cap & Buy-Off Rule: Personal Hindrance bonus points gained at character creation remain strictly capped at **+10 CP** [or **15 CP** in an Architect-authorized tragic campaign variant]; buying off Crippling Disability in play requires spending earned **Award Points [AP]** equal to the bonus CP actually gained from this Hindrance—**10 AP** under the standard +10 CP cap—plus the EUFT Cr/WS prosthetic/surgical cost under LAW-13 & LAW-24).*\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Crutches, manual wheelchairs, basic unpowered hook/peg attachments, or civilian hover-chairs permit non-combat locomotion, but full limb/speed penalties remain whenever the aid is damaged, EMP-disrupted, or terrain-blocked.\n\n**Permanent Buy-Off (LAW-24):** Permanently negating missing-limb penalties via a cybernetic, biotech, vat-cloned, or magitech replacement (2.00.Augmentations) requires paying both the EUFT Cr/WS surgical/hardware cost and the earned AP buy-off matching the bonus CP gained (3, 6, 9, or 10 AP; 15 AP under a 15 CP tragic cap). Upgrades exceeding biological baseline also require Augmented (Q-217) + Straight CP/AP Feature cost (LAW-13).",
    "full_text": "# Disability\n\n**Category**: Hindrances & Disadvantages (Physical)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Major) / 9 CP (Severe) / 18 CP (Crippling)  \n**Classification**: Physical\n\n## Description\nThe character is missing one or more limbs—or the functional neuromuscular use of those limbs—and has not bought off the limitation with earned Award Points (AP) and a permanent cybernetic, biotech, vat-cloned, or magitech replacement (2.00.Augmentations, LAW-13 & LAW-24):\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP — Missing a Hand or Foot):**\n- **Effect:** Suffers a **-2 penalty** to *Athletics* (1.07.Physical Q-194) and Agility tasks involving that extremity, plus reduced base ground movement speed if missing a foot (**-5 ft to -10 ft [-1.5 m to -3 m]** without a basic mechanical brace; 1.01.Movement Q-012).\n- **Major (6 CP — Missing a Full Limb [Arm or Leg]):**\n- **Effect:** If missing an **Arm**, the character cannot wield two-handed weapons, operate two-handed heavy tools, or strap on a shield alongside a primary weapon. If missing a **Leg**, the character's base ground movement speed is **halved (50%)**.\n- **Severe (9 CP — Two Limbs Missing or Paraplegic [Both Legs Useless]):**\n- **Effect:** Either two limbs are missing (both legs, both arms, or one arm and one leg) or spinal/neural trauma renders both legs non-functional. Requires a manual wheelchair, civilian repulsor hover-chair, mechanical mobility frame, or unpowered basic prosthetic support to traverse terrain.\n- **Crippling (18 CP — Quadriplegic or All Limbs Missing):**\n- **Effect:** All four limbs are absent or non-functional; the character is essentially restricted to torso and head control, requiring an integrated life-support mobility chair, neural-rigged drone/mecha cradle, or full-body prosthetic chassis to function physically. *(Creation Cap & Buy-Off Rule: Personal Hindrance bonus points gained at character creation remain strictly capped at **+10 CP** [or **15 CP** in an Architect-authorized tragic campaign variant]; buying off Crippling Disability in play requires spending earned **Award Points [AP]** equal to the bonus CP actually gained from this Hindrance—**10 AP** under the standard +10 CP cap—plus the EUFT Cr/WS prosthetic/surgical cost under LAW-13 & LAW-24).*\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Crutches, manual wheelchairs, basic unpowered hook/peg attachments, or civilian hover-chairs permit non-combat locomotion, but full limb/speed penalties remain whenever the aid is damaged, EMP-disrupted, or terrain-blocked.\n\n**Permanent Buy-Off (LAW-24):** Permanently negating missing-limb penalties via a cybernetic, biotech, vat-cloned, or magitech replacement (2.00.Augmentations) requires paying both the EUFT Cr/WS surgical/hardware cost and the earned AP buy-off matching the bonus CP gained (3, 6, 9, or 10 AP; 15 AP under a 15 CP tragic cap). Upgrades exceeding biological baseline also require Augmented (Q-217) + Straight CP/AP Feature cost (LAW-13).",
    "source_doc": "operator/hindrances/1.09.Physical",
    "schema_version": "v6.309",
    "notes": "[Modifier] +15 to CP solely in tragic campaigns\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Modifier] +15 to CP solely in tragic campaigns",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-distinctive-features",
    "v6_id": "hindrance_distinctive_features",
    "code": "distinctive-features",
    "name": "Distinctive Features",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Physical",
    "sub_category": "Physical / Social",
    "classification": "Physical",
    "type": "Physical",
    "severity": "Multi-Tier (3 / 6 / 9 CP)",
    "cp_label": "3 CP (Disguisable) / 6 CP (Not-Disguisable) / 9 CP (Very Obvious)",
    "cp_granted_label": "3 CP (Disguisable) / 6 CP (Not-Disguisable) / 9 CP (Very Obvious)",
    "refundCP": 3,
    "refundBP": 3,
    "cp_refund": 3,
    "cp_granted": 3,
    "cp": -3,
    "bp": -3,
    "costs": {
      "cp": -3,
      "bp": -3
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character stands out unmistakably in any crowd, making them easy for witnesses and surveillance networks to identify, track, and impossible to forget:",
    "description": "The character stands out unmistakably in any crowd, making them easy for witnesses and surveillance networks to identify, track, and impossible to forget:",
    "mechanics": "### Tiers & Effects\n- **Disguisable (3 CP):** A large facial scar, prominent faction brand or facial tattoo, heterochromatic or luminescent irises, or striking unnatural hair/eye pigmentation. Can be concealed with cosmetics, tailored clothing, or a standard **Expression (Disguise)** check (1.07.Social.Expression Q-202).\n- **Not-Disguisable (6 CP):** Extra anatomical eyes, vivid xeno skin coloration inside a mono-species settlement, an unmistakable synthetic or robotic vocal cadence, or towering stature (**7+ ft [2.13+ m]** tall). All **Expression (Disguise)** checks to conceal identity are rolled with **Disadvantage** (2d10 + 1d10, keep lowest 2).\n- **Very Obvious (9 CP):** A blazing metaphysical halo or aura, crystalline or molten-rock epidermis, burning embers across the skin, or an unmistakably monstrous silhouette. Conventional **Stealth** (1.07.Physical Q-194) and **Expression (Disguise)** in populated areas are effectively impossible unless masked by military-grade holo-shrouds or active *Polymorph / Alter Form* Metaphysic Invocations (1.07.Metaphysics Q-206).",
    "mechanic": "### Tiers & Effects\n- **Disguisable (3 CP):** A large facial scar, prominent faction brand or facial tattoo, heterochromatic or luminescent irises, or striking unnatural hair/eye pigmentation. Can be concealed with cosmetics, tailored clothing, or a standard **Expression (Disguise)** check (1.07.Social.Expression Q-202).\n- **Not-Disguisable (6 CP):** Extra anatomical eyes, vivid xeno skin coloration inside a mono-species settlement, an unmistakable synthetic or robotic vocal cadence, or towering stature (**7+ ft [2.13+ m]** tall). All **Expression (Disguise)** checks to conceal identity are rolled with **Disadvantage** (2d10 + 1d10, keep lowest 2).\n- **Very Obvious (9 CP):** A blazing metaphysical halo or aura, crystalline or molten-rock epidermis, burning embers across the skin, or an unmistakably monstrous silhouette. Conventional **Stealth** (1.07.Physical Q-194) and **Expression (Disguise)** in populated areas are effectively impossible unless masked by military-grade holo-shrouds or active *Polymorph / Alter Form* Metaphysic Invocations (1.07.Metaphysics Q-206).",
    "mitigation": "Heavy cloaks, cosmetics (Disguisable 3 CP), or sealed helmets/void suits conceal minor traits, while Not-Disguisable (6 CP) still rolls Expression (Disguise) with Disadvantage and Very Obvious (9 CP) requires active military holo-shrouds or Polymorph in crowds.",
    "buyoff_rule": "Extensive reconstructive biosculpting or dermal grafting (paying EUFT Cr/WS clinical cost + 3 / 6 / 9 AP buy-off) permanently removes or steps down personal Distinctive Features. Passive bonuses from Stealthy (Q-216) do not bypass the Very Obvious (9 CP) populated-area restriction.",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Heavy cloaks, cosmetics (Disguisable 3 CP), or sealed helmets/void suits conceal minor traits, while Not-Disguisable (6 CP) still rolls Expression (Disguise) with Disadvantage and Very Obvious (9 CP) requires active military holo-shrouds or Polymorph in crowds.\n\n**Permanent Buy-Off (LAW-24):** Extensive reconstructive biosculpting or dermal grafting (paying EUFT Cr/WS clinical cost + 3 / 6 / 9 AP buy-off) permanently removes or steps down personal Distinctive Features. Passive bonuses from Stealthy (Q-216) do not bypass the Very Obvious (9 CP) populated-area restriction.",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Heavy cloaks, cosmetics (Disguisable 3 CP), or sealed helmets/void suits conceal minor traits, while Not-Disguisable (6 CP) still rolls Expression (Disguise) with Disadvantage and Very Obvious (9 CP) requires active military holo-shrouds or Polymorph in crowds.\n\n**Permanent Buy-Off (LAW-24):** Extensive reconstructive biosculpting or dermal grafting (paying EUFT Cr/WS clinical cost + 3 / 6 / 9 AP buy-off) permanently removes or steps down personal Distinctive Features. Passive bonuses from Stealthy (Q-216) do not bypass the Very Obvious (9 CP) populated-area restriction.",
    "severity_tiers": [
      {
        "label": "Disguisable (3 CP)",
        "cp": 3,
        "text": "A large facial scar, prominent faction brand or facial tattoo, heterochromatic or luminescent irises, or striking unnatural hair/eye pigmentation. Can be concealed with cosmetics, tailored clothing, or a standard **Expression (Disguise)** check (1.07.Social.Expression Q-202)."
      },
      {
        "label": "Not-Disguisable (6 CP)",
        "cp": 6,
        "text": "Extra anatomical eyes, vivid xeno skin coloration inside a mono-species settlement, an unmistakable synthetic or robotic vocal cadence, or towering stature (**7+ ft [2.13+ m]** tall). All **Expression (Disguise)** checks to conceal identity are rolled with **Disadvantage** (2d10 + 1d10, keep lowest 2)."
      },
      {
        "label": "Very Obvious (9 CP)",
        "cp": 9,
        "text": "A blazing metaphysical halo or aura, crystalline or molten-rock epidermis, burning embers across the skin, or an unmistakably monstrous silhouette. Conventional **Stealth** (1.07.Physical Q-194) and **Expression (Disguise)** in populated areas are effectively impossible unless masked by military-grade holo-shrouds or active *Polymorph / Alter Form* Metaphysic Invocations (1.07.Metaphysics Q-206)."
      }
    ],
    "tier_costs": [
      3,
      6,
      9
    ],
    "keywords": "distinctive features, hindrance, penalty, general, unmistakable, physical",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "CP solely in tragic campaigns",
        "type": "skill",
        "value": 15,
        "mode": "inherent",
        "description": "+15 to CP solely in tragic campaigns"
      }
    ],
    "body": "# Distinctive Features\n\n**Category**: Hindrances & Disadvantages (Physical)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Disguisable) / 6 CP (Not-Disguisable) / 9 CP (Very Obvious)  \n**Classification**: Physical / Social\n\n## Description\nThe character stands out unmistakably in any crowd, making them easy for witnesses and surveillance networks to identify, track, and impossible to forget:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Disguisable (3 CP):** A large facial scar, prominent faction brand or facial tattoo, heterochromatic or luminescent irises, or striking unnatural hair/eye pigmentation. Can be concealed with cosmetics, tailored clothing, or a standard **Expression (Disguise)** check (1.07.Social.Expression Q-202).\n- **Not-Disguisable (6 CP):** Extra anatomical eyes, vivid xeno skin coloration inside a mono-species settlement, an unmistakable synthetic or robotic vocal cadence, or towering stature (**7+ ft [2.13+ m]** tall). All **Expression (Disguise)** checks to conceal identity are rolled with **Disadvantage** (2d10 + 1d10, keep lowest 2).\n- **Very Obvious (9 CP):** A blazing metaphysical halo or aura, crystalline or molten-rock epidermis, burning embers across the skin, or an unmistakably monstrous silhouette. Conventional **Stealth** (1.07.Physical Q-194) and **Expression (Disguise)** in populated areas are effectively impossible unless masked by military-grade holo-shrouds or active *Polymorph / Alter Form* Metaphysic Invocations (1.07.Metaphysics Q-206).\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Heavy cloaks, cosmetics (Disguisable 3 CP), or sealed helmets/void suits conceal minor traits, while Not-Disguisable (6 CP) still rolls Expression (Disguise) with Disadvantage and Very Obvious (9 CP) requires active military holo-shrouds or Polymorph in crowds.\n\n**Permanent Buy-Off (LAW-24):** Extensive reconstructive biosculpting or dermal grafting (paying EUFT Cr/WS clinical cost + 3 / 6 / 9 AP buy-off) permanently removes or steps down personal Distinctive Features. Passive bonuses from Stealthy (Q-216) do not bypass the Very Obvious (9 CP) populated-area restriction.",
    "full_text": "# Distinctive Features\n\n**Category**: Hindrances & Disadvantages (Physical)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Disguisable) / 6 CP (Not-Disguisable) / 9 CP (Very Obvious)  \n**Classification**: Physical / Social\n\n## Description\nThe character stands out unmistakably in any crowd, making them easy for witnesses and surveillance networks to identify, track, and impossible to forget:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Disguisable (3 CP):** A large facial scar, prominent faction brand or facial tattoo, heterochromatic or luminescent irises, or striking unnatural hair/eye pigmentation. Can be concealed with cosmetics, tailored clothing, or a standard **Expression (Disguise)** check (1.07.Social.Expression Q-202).\n- **Not-Disguisable (6 CP):** Extra anatomical eyes, vivid xeno skin coloration inside a mono-species settlement, an unmistakable synthetic or robotic vocal cadence, or towering stature (**7+ ft [2.13+ m]** tall). All **Expression (Disguise)** checks to conceal identity are rolled with **Disadvantage** (2d10 + 1d10, keep lowest 2).\n- **Very Obvious (9 CP):** A blazing metaphysical halo or aura, crystalline or molten-rock epidermis, burning embers across the skin, or an unmistakably monstrous silhouette. Conventional **Stealth** (1.07.Physical Q-194) and **Expression (Disguise)** in populated areas are effectively impossible unless masked by military-grade holo-shrouds or active *Polymorph / Alter Form* Metaphysic Invocations (1.07.Metaphysics Q-206).\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Heavy cloaks, cosmetics (Disguisable 3 CP), or sealed helmets/void suits conceal minor traits, while Not-Disguisable (6 CP) still rolls Expression (Disguise) with Disadvantage and Very Obvious (9 CP) requires active military holo-shrouds or Polymorph in crowds.\n\n**Permanent Buy-Off (LAW-24):** Extensive reconstructive biosculpting or dermal grafting (paying EUFT Cr/WS clinical cost + 3 / 6 / 9 AP buy-off) permanently removes or steps down personal Distinctive Features. Passive bonuses from Stealthy (Q-216) do not bypass the Very Obvious (9 CP) populated-area restriction.",
    "source_doc": "operator/hindrances/1.09.Physical",
    "schema_version": "v6.309",
    "notes": "[Modifier] +15 to CP solely in tragic campaigns\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Modifier] +15 to CP solely in tragic campaigns",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-duty",
    "code": "duty",
    "name": "Duty",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "domain": "General",
    "sub_category": "General",
    "classification": "General",
    "type": "General",
    "severity": "Fixed (1 CP)",
    "cp_label": "1 CP",
    "cp_granted_label": "1 CP",
    "refundCP": 1,
    "refundBP": 1,
    "cp_refund": 1,
    "cp_granted": 1,
    "cp": -1,
    "bp": -1,
    "costs": {
      "cp": -1,
      "bp": -1
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "Sworn institutional, military, or civic duty that regularly claims the character's time and obedience.",
    "description": "Sworn institutional, military, or civic duty that regularly claims the character's time and obedience.",
    "mechanics": "### Tiers & Effects\n- **Minor (1 CP)**: Occasional reserve check-ins or civic obligations.\n- **Moderate (2 CP)**: Active duty assignments and standing orders.\n- **Major (3 CP)**: Constant front-line commitment; refusal carries court-martial or exile.",
    "mechanic": "### Tiers & Effects\n- **Minor (1 CP)**: Occasional reserve check-ins or civic obligations.\n- **Moderate (2 CP)**: Active duty assignments and standing orders.\n- **Major (3 CP)**: Constant front-line commitment; refusal carries court-martial or exile.",
    "mitigation": "",
    "buyoff_rule": "",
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
    "body": "# Duty\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Social\n\n## Description\nSworn institutional, military, or civic duty that regularly claims the character's time and obedience.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Occasional reserve check-ins or civic obligations.\n- **Moderate (2 CP)**: Active duty assignments and standing orders.\n- **Major (3 CP)**: Constant front-line commitment; refusal carries court-martial or exile.",
    "full_text": "# Duty\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Social\n\n## Description\nSworn institutional, military, or civic duty that regularly claims the character's time and obedience.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Occasional reserve check-ins or civic obligations.\n- **Moderate (2 CP)**: Active duty assignments and standing orders.\n- **Major (3 CP)**: Constant front-line commitment; refusal carries court-martial or exile."
  },
  {
    "id": "disadvantage-species-elemental-vulnerability",
    "code": "elemental-vulnerability",
    "name": "Elemental Vulnerability",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "domain": "Species Trait",
    "sub_category": "Physical",
    "classification": "Physical",
    "type": "Physical",
    "severity": "Fixed (4 CP Species Flaw)",
    "cp_label": "4 CP",
    "cp_granted_label": "4 CP",
    "refundCP": 4,
    "refundBP": 4,
    "cp_refund": 4,
    "cp_granted": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "cap_exempt": true,
    "prerequisite": "None",
    "desc": "Vulnerability (+2 dmg per die) to Acid, Cold, Electricity, or Fire.",
    "description": "Vulnerability (+2 dmg per die) to Acid, Cold, Electricity, or Fire.",
    "mechanics": "Select one elemental energy damage type (Acid/Corrosive, Cold/Cryo, Electricity/Voltic, or Fire/Pyro). The species suffers +2 additional damage per damage die rolled whenever taking damage of the chosen elemental type.",
    "mechanic": "Select one elemental energy damage type (Acid/Corrosive, Cold/Cryo, Electricity/Voltic, or Fire/Pyro). The species suffers +2 additional damage per damage die rolled whenever taking damage of the chosen elemental type.",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package offset.",
    "special_rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package offset.",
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
    "full_text": "# Elemental Vulnerability\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Physical  \n\n## Description\nVulnerability (+2 dmg per die) to Acid, Cold, Electricity, or Fire.\n\n## Mechanics & Severity\nSelect one elemental energy damage type (Acid/Corrosive, Cold/Cryo, Electricity/Voltic, or Fire/Pyro). The species suffers +2 additional damage per damage die rolled whenever taking damage of the chosen elemental type.",
    "notes": "[Modifier] +2 to Cold\n[Modifier] +2 to Electricity\n[Modifier] +2 to Fire\n[Modifier] +2 to Dmg per die\n[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package o...",
    "notesList": [
      "[Modifier] +2 to Cold",
      "[Modifier] +2 to Electricity",
      "[Modifier] +2 to Fire",
      "[Modifier] +2 to Dmg per die",
      "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package o..."
    ]
  },
  {
    "id": "disadvantage-emotional-issues",
    "v6_id": "hindrance_emotional_issues",
    "code": "emotional-issues",
    "name": "Emotional Issues",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Mental & Psychological",
    "sub_category": "Psychological",
    "classification": "Mental & Psychological",
    "type": "Mental & Psychological",
    "severity": "Multi-Tier (3 / 6 / 9 / 12 CP)",
    "cp_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)",
    "cp_granted_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)",
    "refundCP": 3,
    "refundBP": 3,
    "cp_refund": 3,
    "cp_granted": 3,
    "cp": -3,
    "bp": -3,
    "costs": {
      "cp": -3,
      "bp": -3
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character suffers from acute emotional volatility, trauma triggers, or affective dysregulation under pressure, making consistent, measured reactions difficult to sustain:",
    "description": "The character suffers from acute emotional volatility, trauma triggers, or affective dysregulation under pressure, making consistent, measured reactions difficult to sustain:",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP):** Pronounced mood swings. The character's emotional state fluctuates, causing minor social awkwardness, friction, or misunderstandings; suffers a **-2 penalty to Social interactions** (1.07.Social.Manipulation Q-204) whenever under pressure or stressed.\n- **Moderate (6 CP):** Prone to sudden outbursts, phobic panic (such as *Acrophobia* or *Claustrophobia*), or deep emotional withdrawal. The character struggles to contain intense feelings and must pass a **Willpower Save (CR 15)** when confronted with significant emotional triggers or high pressure to avoid breaking down, flying into a blind rage, or freezing up (**Stunned** for 1 round in 3.00.StatusEffects).\n- **Major (9 CP):** Debilitating volatility. The character's emotional state frequently overrides rational thought. At the start of any combat round in which the character takes damage or witnesses a traumatic event, they must pass a **Willpower Save (CR 20)** to act normally; on a failure, they become either **Catatonic** (*Unable to act, Defenseless*) or **Hysterical** (*Forced to execute a Charge or Attack against a random target* in 3.00 COMBAT) for that round.\n- **Severe (12 CP):** Crippling instability. The character's emotional state is an ongoing operational liability, and they require constant emotional support or monitoring from allies. Suffers a permanent **-2 penalty to all Willpower Saves**. Furthermore, in any stressful or combat situation, the character must pass a **Willpower Save (CR 18)** at the start of each of their turns or suffer from a random debilitating emotional state (*Panicked*, *Paralyzed*, or *Staggered / Dazed* due to overwhelming rage, terror, or grief in 3.00.StatusEffects) for the round. *(Creation Cap & Buy-Off Rule: Personal bonus CP gained at creation remains capped at **+10 CP** [or **15 CP** in an Architect-authorized tragic campaign variant]; buying off Severe Emotional Issues in play costs **10 AP** under the standard +10 CP cap per LAW-24).*",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP):** Pronounced mood swings. The character's emotional state fluctuates, causing minor social awkwardness, friction, or misunderstandings; suffers a **-2 penalty to Social interactions** (1.07.Social.Manipulation Q-204) whenever under pressure or stressed.\n- **Moderate (6 CP):** Prone to sudden outbursts, phobic panic (such as *Acrophobia* or *Claustrophobia*), or deep emotional withdrawal. The character struggles to contain intense feelings and must pass a **Willpower Save (CR 15)** when confronted with significant emotional triggers or high pressure to avoid breaking down, flying into a blind rage, or freezing up (**Stunned** for 1 round in 3.00.StatusEffects).\n- **Major (9 CP):** Debilitating volatility. The character's emotional state frequently overrides rational thought. At the start of any combat round in which the character takes damage or witnesses a traumatic event, they must pass a **Willpower Save (CR 20)** to act normally; on a failure, they become either **Catatonic** (*Unable to act, Defenseless*) or **Hysterical** (*Forced to execute a Charge or Attack against a random target* in 3.00 COMBAT) for that round.\n- **Severe (12 CP):** Crippling instability. The character's emotional state is an ongoing operational liability, and they require constant emotional support or monitoring from allies. Suffers a permanent **-2 penalty to all Willpower Saves**. Furthermore, in any stressful or combat situation, the character must pass a **Willpower Save (CR 18)** at the start of each of their turns or suffer from a random debilitating emotional state (*Panicked*, *Paralyzed*, or *Staggered / Dazed* due to overwhelming rage, terror, or grief in 3.00.StatusEffects) for the round. *(Creation Cap & Buy-Off Rule: Personal bonus CP gained at creation remains capped at **+10 CP** [or **15 CP** in an Architect-authorized tragic campaign variant]; buying off Severe Emotional Issues in play costs **10 AP** under the standard +10 CP cap per LAW-24).*",
    "mitigation": "1 KP \"Shake it Off\" reduces Stunned / Panicked condition severity by 1 stage; ally monitoring stabilizes Severe (12 CP) episodes out of combat.",
    "buyoff_rule": "Long-term psychological or telepathic trauma therapy (EUFT Cr/WS clinical cost) plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe; 12 AP under a 15 CP tragic cap).",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** 1 KP \"Shake it Off\" reduces Stunned / Panicked condition severity by 1 stage; ally monitoring stabilizes Severe (12 CP) episodes out of combat.\n\n**Permanent Buy-Off (LAW-24):** Long-term psychological or telepathic trauma therapy (EUFT Cr/WS clinical cost) plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe; 12 AP under a 15 CP tragic cap).",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** 1 KP \"Shake it Off\" reduces Stunned / Panicked condition severity by 1 stage; ally monitoring stabilizes Severe (12 CP) episodes out of combat.\n\n**Permanent Buy-Off (LAW-24):** Long-term psychological or telepathic trauma therapy (EUFT Cr/WS clinical cost) plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe; 12 AP under a 15 CP tragic cap).",
    "severity_tiers": [
      {
        "label": "Minor (3 CP)",
        "cp": 3,
        "text": "Pronounced mood swings. The character's emotional state fluctuates, causing minor social awkwardness, friction, or misunderstandings; suffers a **-2 penalty to Social interactions** (1.07.Social.Manipulation Q-204) whenever under pressure or stressed."
      },
      {
        "label": "Moderate (6 CP)",
        "cp": 6,
        "text": "Prone to sudden outbursts, phobic panic (such as *Acrophobia* or *Claustrophobia*), or deep emotional withdrawal. The character struggles to contain intense feelings and must pass a **Willpower Save (CR 15)** when confronted with significant emotional triggers or high pressure to avoid breaking down, flying into a blind rage, or freezing up (**Stunned** for 1 round in 3.00.StatusEffects)."
      },
      {
        "label": "Major (9 CP)",
        "cp": 9,
        "text": "Debilitating volatility. The character's emotional state frequently overrides rational thought. At the start of any combat round in which the character takes damage or witnesses a traumatic event, they must pass a **Willpower Save (CR 20)** to act normally; on a failure, they become either **Catatonic** (*Unable to act, Defenseless*) or **Hysterical** (*Forced to execute a Charge or Attack against a random target* in 3.00 COMBAT) for that round."
      },
      {
        "label": "Severe (12 CP)",
        "cp": 12,
        "text": "Crippling instability. The character's emotional state is an ongoing operational liability, and they require constant emotional support or monitoring from allies. Suffers a permanent **-2 penalty to all Willpower Saves**. Furthermore, in any stressful or combat situation, the character must pass a **Willpower Save (CR 18)** at the start of each of their turns or suffer from a random debilitating emotional state (*Panicked*, *Paralyzed*, or *Staggered / Dazed* due to overwhelming rage, terror, or grief in 3.00.StatusEffects) for the round. *(Creation Cap & Buy-Off Rule: Personal bonus CP gained at creation remains capped at **+10 CP** [or **15 CP** in an Architect-authorized tragic campaign variant]; buying off Severe Emotional Issues in play costs **10 AP** under the standard +10 CP cap per LAW-24).*"
      }
    ],
    "tier_costs": [
      3,
      6,
      9,
      12
    ],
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
    "body": "# Emotional Issues\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)  \n**Classification**: Psychological\n\n## Description\nThe character suffers from acute emotional volatility, trauma triggers, or affective dysregulation under pressure, making consistent, measured reactions difficult to sustain:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP):** Pronounced mood swings. The character's emotional state fluctuates, causing minor social awkwardness, friction, or misunderstandings; suffers a **-2 penalty to Social interactions** (1.07.Social.Manipulation Q-204) whenever under pressure or stressed.\n- **Moderate (6 CP):** Prone to sudden outbursts, phobic panic (such as *Acrophobia* or *Claustrophobia*), or deep emotional withdrawal. The character struggles to contain intense feelings and must pass a **Willpower Save (CR 15)** when confronted with significant emotional triggers or high pressure to avoid breaking down, flying into a blind rage, or freezing up (**Stunned** for 1 round in 3.00.StatusEffects).\n- **Major (9 CP):** Debilitating volatility. The character's emotional state frequently overrides rational thought. At the start of any combat round in which the character takes damage or witnesses a traumatic event, they must pass a **Willpower Save (CR 20)** to act normally; on a failure, they become either **Catatonic** (*Unable to act, Defenseless*) or **Hysterical** (*Forced to execute a Charge or Attack against a random target* in 3.00 COMBAT) for that round.\n- **Severe (12 CP):** Crippling instability. The character's emotional state is an ongoing operational liability, and they require constant emotional support or monitoring from allies. Suffers a permanent **-2 penalty to all Willpower Saves**. Furthermore, in any stressful or combat situation, the character must pass a **Willpower Save (CR 18)** at the start of each of their turns or suffer from a random debilitating emotional state (*Panicked*, *Paralyzed*, or *Staggered / Dazed* due to overwhelming rage, terror, or grief in 3.00.StatusEffects) for the round. *(Creation Cap & Buy-Off Rule: Personal bonus CP gained at creation remains capped at **+10 CP** [or **15 CP** in an Architect-authorized tragic campaign variant]; buying off Severe Emotional Issues in play costs **10 AP** under the standard +10 CP cap per LAW-24).*\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** 1 KP \"Shake it Off\" reduces Stunned / Panicked condition severity by 1 stage; ally monitoring stabilizes Severe (12 CP) episodes out of combat.\n\n**Permanent Buy-Off (LAW-24):** Long-term psychological or telepathic trauma therapy (EUFT Cr/WS clinical cost) plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe; 12 AP under a 15 CP tragic cap).",
    "full_text": "# Emotional Issues\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)  \n**Classification**: Psychological\n\n## Description\nThe character suffers from acute emotional volatility, trauma triggers, or affective dysregulation under pressure, making consistent, measured reactions difficult to sustain:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP):** Pronounced mood swings. The character's emotional state fluctuates, causing minor social awkwardness, friction, or misunderstandings; suffers a **-2 penalty to Social interactions** (1.07.Social.Manipulation Q-204) whenever under pressure or stressed.\n- **Moderate (6 CP):** Prone to sudden outbursts, phobic panic (such as *Acrophobia* or *Claustrophobia*), or deep emotional withdrawal. The character struggles to contain intense feelings and must pass a **Willpower Save (CR 15)** when confronted with significant emotional triggers or high pressure to avoid breaking down, flying into a blind rage, or freezing up (**Stunned** for 1 round in 3.00.StatusEffects).\n- **Major (9 CP):** Debilitating volatility. The character's emotional state frequently overrides rational thought. At the start of any combat round in which the character takes damage or witnesses a traumatic event, they must pass a **Willpower Save (CR 20)** to act normally; on a failure, they become either **Catatonic** (*Unable to act, Defenseless*) or **Hysterical** (*Forced to execute a Charge or Attack against a random target* in 3.00 COMBAT) for that round.\n- **Severe (12 CP):** Crippling instability. The character's emotional state is an ongoing operational liability, and they require constant emotional support or monitoring from allies. Suffers a permanent **-2 penalty to all Willpower Saves**. Furthermore, in any stressful or combat situation, the character must pass a **Willpower Save (CR 18)** at the start of each of their turns or suffer from a random debilitating emotional state (*Panicked*, *Paralyzed*, or *Staggered / Dazed* due to overwhelming rage, terror, or grief in 3.00.StatusEffects) for the round. *(Creation Cap & Buy-Off Rule: Personal bonus CP gained at creation remains capped at **+10 CP** [or **15 CP** in an Architect-authorized tragic campaign variant]; buying off Severe Emotional Issues in play costs **10 AP** under the standard +10 CP cap per LAW-24).*\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** 1 KP \"Shake it Off\" reduces Stunned / Panicked condition severity by 1 stage; ally monitoring stabilizes Severe (12 CP) episodes out of combat.\n\n**Permanent Buy-Off (LAW-24):** Long-term psychological or telepathic trauma therapy (EUFT Cr/WS clinical cost) plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe; 12 AP under a 15 CP tragic cap).",
    "source_doc": "operator/hindrances/1.09.MentalAndPsychological",
    "schema_version": "v6.309",
    "notes": "[Penalty] -2 on Will Checks\n[Penalty] -2 to Social inter\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Penalty] -2 on Will Checks",
      "[Penalty] -2 to Social inter",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-enemy",
    "code": "enemy",
    "name": "Enemy",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "domain": "General",
    "sub_category": "General",
    "classification": "General",
    "type": "General",
    "severity": "Fixed (1 CP)",
    "cp_label": "1 CP",
    "cp_granted_label": "1 CP",
    "refundCP": 1,
    "refundBP": 1,
    "cp_refund": 1,
    "cp_granted": 1,
    "cp": -1,
    "bp": -1,
    "costs": {
      "cp": -1,
      "bp": -1
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "A hostile individual or faction actively working to harm, capture, or eliminate the character.",
    "description": "A hostile individual or faction actively working to harm, capture, or eliminate the character.",
    "mechanics": "### Tiers & Effects\n- **Minor (1 CP)**: Local enemy or minor bounty hunter.\n- **Moderate (2 CP)**: Dangerous nemesis or regional syndicate.\n- **Major (3 CP)**: Relentless sector-wide hunter or powerful faction.",
    "mechanic": "### Tiers & Effects\n- **Minor (1 CP)**: Local enemy or minor bounty hunter.\n- **Moderate (2 CP)**: Dangerous nemesis or regional syndicate.\n- **Major (3 CP)**: Relentless sector-wide hunter or powerful faction.",
    "mitigation": "",
    "buyoff_rule": "",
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
    "body": "# Enemy\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Social / Background\n\n## Description\nA hostile individual or faction actively working to harm, capture, or eliminate the character.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Local enemy or minor bounty hunter.\n- **Moderate (2 CP)**: Dangerous nemesis or regional syndicate.\n- **Major (3 CP)**: Relentless sector-wide hunter or powerful faction.",
    "full_text": "# Enemy\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Social / Background\n\n## Description\nA hostile individual or faction actively working to harm, capture, or eliminate the character.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Local enemy or minor bounty hunter.\n- **Moderate (2 CP)**: Dangerous nemesis or regional syndicate.\n- **Major (3 CP)**: Relentless sector-wide hunter or powerful faction."
  },
  {
    "id": "disadvantage-extreme-morality",
    "v6_id": "hindrance_extreme_morality",
    "code": "extreme-morality",
    "name": "Extreme Morality",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Mental & Psychological",
    "sub_category": "Psychological / Metaphysical",
    "classification": "Mental & Psychological",
    "type": "Mental & Psychological",
    "severity": "Multi-Tier (4 / 8 / 12 CP)",
    "cp_label": "4 CP (Minor) / 8 CP (Moderate) / 12 CP (Major)",
    "cp_granted_label": "4 CP (Minor) / 8 CP (Moderate) / 12 CP (Major)",
    "refundCP": 4,
    "refundBP": 4,
    "cp_refund": 4,
    "cp_granted": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character holds blatant, unshakeable moral convictions aligned either with cosmic forces (Good, Evil, Lawful, or Chaotic) or with an uncompromising LAW-37 secular philosophical, civic, humanitarian, or factional doctrine. They are physically incapable—or psychologically unwilling to the point of physical pain or metaphysical feedback—of acting against their alignment or sworn ethos, and the intensity of their conviction registers visibly to Sense (Morality) abilities (1.08.SpecialFeatures Q-217):",
    "description": "The character holds blatant, unshakeable moral convictions aligned either with cosmic forces (Good, Evil, Lawful, or Chaotic) or with an uncompromising LAW-37 secular philosophical, civic, humanitarian, or factional doctrine. They are physically incapable—or psychologically unwilling to the point of physical pain or metaphysical feedback—of acting against their alignment or sworn ethos, and the intensity of their conviction registers visibly to Sense (Morality) abilities (1.08.SpecialFeatures Q-217):",
    "mechanics": "### Tiers & Effects\n- **Minor (4 CP):** Will simply refuse to personally perform any action contrary to their moral alignment or secular ethos (*Petty / Minor conviction aura*).\n- **Moderate (8 CP):** Will actively intervene to stop party members, employers, or bystanders from violating their ethos (*Moderate conviction aura: **+50 percent** detection range and **+5** bonus for observers to detect*).\n- **Major (12 CP):** Will violently and uncompromisingly oppose the antithesis of their morality on sight, even if it means facing overwhelming odds or certain death (*Extreme conviction aura: **2x** detection range and **+10** bonus to detect; personal creation bonus capped at **+10 CP**, **10 AP** cap-adjusted buy-off under LAW-24*).",
    "mechanic": "### Tiers & Effects\n- **Minor (4 CP):** Will simply refuse to personally perform any action contrary to their moral alignment or secular ethos (*Petty / Minor conviction aura*).\n- **Moderate (8 CP):** Will actively intervene to stop party members, employers, or bystanders from violating their ethos (*Moderate conviction aura: **+50 percent** detection range and **+5** bonus for observers to detect*).\n- **Major (12 CP):** Will violently and uncompromisingly oppose the antithesis of their morality on sight, even if it means facing overwhelming odds or certain death (*Extreme conviction aura: **2x** detection range and **+10** bonus to detect; personal creation bonus capped at **+10 CP**, **10 AP** cap-adjusted buy-off under LAW-24*).",
    "mitigation": "Nondetection wards or Illusion shrouds (4.00 METAPHYSICS) contest Sense (Morality) scans without relaxing behavioral vows.",
    "buyoff_rule": "Profound ideological or spiritual crisis resolved across a campaign arc plus 4, 8, or 10 AP (cap-adjusted on 12 CP Major; 12 AP under a 15 CP tragic cap).",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Nondetection wards or Illusion shrouds (4.00 METAPHYSICS) contest Sense (Morality) scans without relaxing behavioral vows.\n\n**Permanent Buy-Off (LAW-24):** Profound ideological or spiritual crisis resolved across a campaign arc plus 4, 8, or 10 AP (cap-adjusted on 12 CP Major; 12 AP under a 15 CP tragic cap).",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Nondetection wards or Illusion shrouds (4.00 METAPHYSICS) contest Sense (Morality) scans without relaxing behavioral vows.\n\n**Permanent Buy-Off (LAW-24):** Profound ideological or spiritual crisis resolved across a campaign arc plus 4, 8, or 10 AP (cap-adjusted on 12 CP Major; 12 AP under a 15 CP tragic cap).",
    "severity_tiers": [
      {
        "label": "Minor (4 CP)",
        "cp": 4,
        "text": "Will simply refuse to personally perform any action contrary to their moral alignment or secular ethos (*Petty / Minor conviction aura*)."
      },
      {
        "label": "Moderate (8 CP)",
        "cp": 8,
        "text": "Will actively intervene to stop party members, employers, or bystanders from violating their ethos (*Moderate conviction aura: **+50 percent** detection range and **+5** bonus for observers to detect*)."
      },
      {
        "label": "Major (12 CP)",
        "cp": 12,
        "text": "Will violently and uncompromisingly oppose the antithesis of their morality on sight, even if it means facing overwhelming odds or certain death (*Extreme conviction aura: **2x** detection range and **+10** bonus to detect; personal creation bonus capped at **+10 CP**, **10 AP** cap-adjusted buy-off under LAW-24*)."
      }
    ],
    "tier_costs": [
      4,
      8,
      12
    ],
    "keywords": "extreme morality, hindrance, penalty, general, unshakeable, aligned",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Secular philosophical",
        "type": "skill",
        "value": -37,
        "mode": "penalty",
        "description": "-37 to Secular philosophical"
      },
      {
        "target": "Civic",
        "type": "skill",
        "value": -37,
        "mode": "penalty",
        "description": "-37 to Civic"
      },
      {
        "target": "Humanitarian",
        "type": "skill",
        "value": -37,
        "mode": "penalty",
        "description": "-37 to Humanitarian"
      }
    ],
    "body": "# Extreme Morality\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 4 CP (Minor) / 8 CP (Moderate) / 12 CP (Major)  \n**Classification**: Psychological / Metaphysical\n\n## Description\nThe character holds blatant, unshakeable moral convictions aligned either with cosmic forces (Good, Evil, Lawful, or Chaotic) or with an uncompromising LAW-37 secular philosophical, civic, humanitarian, or factional doctrine. They are physically incapable—or psychologically unwilling to the point of physical pain or metaphysical feedback—of acting against their alignment or sworn ethos, and the intensity of their conviction registers visibly to Sense (Morality) abilities (1.08.SpecialFeatures Q-217):\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (4 CP):** Will simply refuse to personally perform any action contrary to their moral alignment or secular ethos (*Petty / Minor conviction aura*).\n- **Moderate (8 CP):** Will actively intervene to stop party members, employers, or bystanders from violating their ethos (*Moderate conviction aura: **+50 percent** detection range and **+5** bonus for observers to detect*).\n- **Major (12 CP):** Will violently and uncompromisingly oppose the antithesis of their morality on sight, even if it means facing overwhelming odds or certain death (*Extreme conviction aura: **2x** detection range and **+10** bonus to detect; personal creation bonus capped at **+10 CP**, **10 AP** cap-adjusted buy-off under LAW-24*).\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Nondetection wards or Illusion shrouds (4.00 METAPHYSICS) contest Sense (Morality) scans without relaxing behavioral vows.\n\n**Permanent Buy-Off (LAW-24):** Profound ideological or spiritual crisis resolved across a campaign arc plus 4, 8, or 10 AP (cap-adjusted on 12 CP Major; 12 AP under a 15 CP tragic cap).",
    "full_text": "# Extreme Morality\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 4 CP (Minor) / 8 CP (Moderate) / 12 CP (Major)  \n**Classification**: Psychological / Metaphysical\n\n## Description\nThe character holds blatant, unshakeable moral convictions aligned either with cosmic forces (Good, Evil, Lawful, or Chaotic) or with an uncompromising LAW-37 secular philosophical, civic, humanitarian, or factional doctrine. They are physically incapable—or psychologically unwilling to the point of physical pain or metaphysical feedback—of acting against their alignment or sworn ethos, and the intensity of their conviction registers visibly to Sense (Morality) abilities (1.08.SpecialFeatures Q-217):\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (4 CP):** Will simply refuse to personally perform any action contrary to their moral alignment or secular ethos (*Petty / Minor conviction aura*).\n- **Moderate (8 CP):** Will actively intervene to stop party members, employers, or bystanders from violating their ethos (*Moderate conviction aura: **+50 percent** detection range and **+5** bonus for observers to detect*).\n- **Major (12 CP):** Will violently and uncompromisingly oppose the antithesis of their morality on sight, even if it means facing overwhelming odds or certain death (*Extreme conviction aura: **2x** detection range and **+10** bonus to detect; personal creation bonus capped at **+10 CP**, **10 AP** cap-adjusted buy-off under LAW-24*).\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Nondetection wards or Illusion shrouds (4.00 METAPHYSICS) contest Sense (Morality) scans without relaxing behavioral vows.\n\n**Permanent Buy-Off (LAW-24):** Profound ideological or spiritual crisis resolved across a campaign arc plus 4, 8, or 10 AP (cap-adjusted on 12 CP Major; 12 AP under a 15 CP tragic cap).",
    "source_doc": "operator/hindrances/1.09.MentalAndPsychological",
    "schema_version": "v6.309",
    "notes": "[Penalty] -37 to Secular philosophical\n[Penalty] -37 to Civic\n[Penalty] -37 to Humanitarian\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Penalty] -37 to Secular philosophical",
      "[Penalty] -37 to Civic",
      "[Penalty] -37 to Humanitarian",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-fragile-frame",
    "code": "fragile-frame",
    "name": "Fragile Frame",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "General",
    "sub_category": "General",
    "classification": "General",
    "type": "General",
    "severity": "Fixed (2 CP)",
    "cp_label": "2 CP",
    "cp_granted_label": "2 CP",
    "refundCP": 2,
    "refundBP": 2,
    "cp_refund": 2,
    "cp_granted": 2,
    "cp": -2,
    "bp": -2,
    "costs": {
      "cp": -2,
      "bp": -2
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "Outside of a mecha or protective containment pod, the organism has an extremely fragile physiology and suffers a -2 penalty to all physical saving throws.",
    "description": "Outside of a mecha or protective containment pod, the organism has an extremely fragile physiology and suffers a -2 penalty to all physical saving throws.",
    "mechanics": "* **Physical Save Penalty:** Outside of a mecha cockpit or armored containment pod, the character suffers a **-2 penalty to all physical saving throws** (Fortitude, Reflex, and Stamina-based endurance checks).\n* **Vulnerable to Trauma:** When exposed directly to kinetic explosions or bludgeoning attacks, any knockdown or stagger condition applied to the character increases in duration by 1 round.",
    "mechanic": "* **Physical Save Penalty:** Outside of a mecha cockpit or armored containment pod, the character suffers a **-2 penalty to all physical saving throws** (Fortitude, Reflex, and Stamina-based endurance checks).\n* **Vulnerable to Trauma:** When exposed directly to kinetic explosions or bludgeoning attacks, any knockdown or stagger condition applied to the character increases in duration by 1 round.",
    "mitigation": "",
    "buyoff_rule": "",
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
    "full_text": "# Fragile Frame\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted / Refund**: 2 CP  \n**Type**: Physical  \n\n## Description\nThe Syndess has evolved strictly for symbiotic cybernetic integration. In their exposed larval state outside a biomorphic mecha chassis or sealed nutrient tube, their soft translucent dermis and slender segmental frame lack structural reinforcement against concussive forces, environmental shocks, and atmospheric pressures.\n\n## Mechanics & Severity\n* **Physical Save Penalty:** Outside of a mecha cockpit or armored containment pod, the character suffers a **-2 penalty to all physical saving throws** (Fortitude, Reflex, and Stamina-based endurance checks).\n* **Vulnerable to Trauma:** When exposed directly to kinetic explosions or bludgeoning attacks, any knockdown or stagger condition applied to the character increases in duration by 1 round.",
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
    "domain": "General",
    "sub_category": "General",
    "classification": "General",
    "type": "General",
    "severity": "Fixed (1 CP)",
    "cp_label": "1 CP",
    "cp_granted_label": "1 CP",
    "refundCP": 1,
    "refundBP": 1,
    "cp_refund": 1,
    "cp_granted": 1,
    "cp": -1,
    "bp": -1,
    "costs": {
      "cp": -1,
      "bp": -1
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "An ingrained behavioral tic, ritual, or mild vice that grates on others or distracts the character.",
    "description": "An ingrained behavioral tic, ritual, or mild vice that grates on others or distracts the character.",
    "mechanics": "### Tiers & Effects\n- **Minor (1 CP)**: Quirky tic or habit.\n- **Moderate (2 CP)**: Distracting compulsion (`-1` to social or concentration checks when denied).\n- **Major (3 CP)**: Severe ritualistic habit (`-2` to Will/Social checks when prevented).",
    "mechanic": "### Tiers & Effects\n- **Minor (1 CP)**: Quirky tic or habit.\n- **Moderate (2 CP)**: Distracting compulsion (`-1` to social or concentration checks when denied).\n- **Major (3 CP)**: Severe ritualistic habit (`-2` to Will/Social checks when prevented).",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "tier_costs": [
      1,
      2,
      3
    ],
    "notes": "[Penalty] -2 on Will Checks\n[Penalty] -1 to Social\n[Penalty] -2 to Social\n[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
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
    "body": "# Habit\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Psychological\n\n## Description\nAn ingrained behavioral tic, ritual, or mild vice that grates on others or distracts the character.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Quirky tic or habit.\n- **Moderate (2 CP)**: Distracting compulsion (`-1` to social or concentration checks when denied).\n- **Major (3 CP)**: Severe ritualistic habit (`-2` to Will/Social checks when prevented).",
    "full_text": "# Habit\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Psychological\n\n## Description\nAn ingrained behavioral tic, ritual, or mild vice that grates on others or distracts the character.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Quirky tic or habit.\n- **Moderate (2 CP)**: Distracting compulsion (`-1` to social or concentration checks when denied).\n- **Major (3 CP)**: Severe ritualistic habit (`-2` to Will/Social checks when prevented)."
  },
  {
    "id": "disadvantage-hatred",
    "v6_id": "hindrance_hatred",
    "code": "hatred",
    "name": "Hatred",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Mental & Psychological",
    "sub_category": "Psychological",
    "classification": "Mental & Psychological",
    "type": "Mental & Psychological",
    "severity": "Multi-Tier (3 / 6 / 9 CP)",
    "cp_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)",
    "cp_granted_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)",
    "refundCP": 3,
    "refundBP": 3,
    "cp_refund": 3,
    "cp_granted": 3,
    "cp": -3,
    "bp": -3,
    "costs": {
      "cp": -3,
      "bp": -3
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character bears a deep-seated grudge, ideological enmity, or blood vendetta against a specific identifiable group (Species, Faction, Secular Doctrine, Religious Creed, or Organization per LAW-37):",
    "description": "The character bears a deep-seated grudge, ideological enmity, or blood vendetta against a specific identifiable group (Species, Faction, Secular Doctrine, Religious Creed, or Organization per LAW-37):",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP — Disgust / Prejudice):** Suffers a **-2 penalty to all Social interactions** (1.07.Social.Manipulation Q-204) with members of the target group.\n- **Moderate (`6 CP` — Loathing):** Must succeed on a **Willpower Save (`CR 15`)** in order to assist, stabilize, heal, or cooperate tactically with a member of the target group.\n- **Major (`9 CP` — Blood Feud / Violence):** Must succeed on a **Willpower Save (`CR 20`)** *not* to attack, ambush, or actively sabotage members of the target group on sight.",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP — Disgust / Prejudice):** Suffers a **-2 penalty to all Social interactions** (1.07.Social.Manipulation Q-204) with members of the target group.\n- **Moderate (`6 CP` — Loathing):** Must succeed on a **Willpower Save (`CR 15`)** in order to assist, stabilize, heal, or cooperate tactically with a member of the target group.\n- **Major (`9 CP` — Blood Feud / Violence):** Must succeed on a **Willpower Save (`CR 20`)** *not* to attack, ambush, or actively sabotage members of the target group on sight.",
    "mitigation": "Squad intermediaries handling negotiations; 1 KP \"I Got This\" grants Willpower Save Advantage on CR 15 / CR 20 restraint checks.",
    "buyoff_rule": "Earned reconciliation arc with the target Species, Faction, or Creed plus 3, 6, or 9 AP steps down or removes Hatred.",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Squad intermediaries handling negotiations; 1 KP \"I Got This\" grants Willpower Save Advantage on CR 15 / CR 20 restraint checks.\n\n**Permanent Buy-Off (LAW-24):** Earned reconciliation arc with the target Species, Faction, or Creed plus 3, 6, or 9 AP steps down or removes Hatred.",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Squad intermediaries handling negotiations; 1 KP \"I Got This\" grants Willpower Save Advantage on CR 15 / CR 20 restraint checks.\n\n**Permanent Buy-Off (LAW-24):** Earned reconciliation arc with the target Species, Faction, or Creed plus 3, 6, or 9 AP steps down or removes Hatred.",
    "severity_tiers": [
      {
        "label": "Minor (3 CP — Disgust / Prejudice)",
        "cp": 3,
        "text": "Suffers a **-2 penalty to all Social interactions** (1.07.Social.Manipulation Q-204) with members of the target group."
      },
      {
        "label": "Moderate (6 CP — Loathing)",
        "cp": 6,
        "text": "Must succeed on a **Willpower Save (`CR 15`)** in order to assist, stabilize, heal, or cooperate tactically with a member of the target group."
      },
      {
        "label": "Major (9 CP — Blood Feud / Violence)",
        "cp": 9,
        "text": "Must succeed on a **Willpower Save (`CR 20`)** *not* to attack, ambush, or actively sabotage members of the target group on sight."
      }
    ],
    "tier_costs": [
      3,
      6,
      9
    ],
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
    "body": "# Hatred\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  \n**Classification**: Psychological\n\n## Description\nThe character bears a deep-seated grudge, ideological enmity, or blood vendetta against a specific identifiable group (Species, Faction, Secular Doctrine, Religious Creed, or Organization per LAW-37):\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP — Disgust / Prejudice):** Suffers a **-2 penalty to all Social interactions** (1.07.Social.Manipulation Q-204) with members of the target group.\n- **Moderate (`6 CP` — Loathing):** Must succeed on a **Willpower Save (`CR 15`)** in order to assist, stabilize, heal, or cooperate tactically with a member of the target group.\n- **Major (`9 CP` — Blood Feud / Violence):** Must succeed on a **Willpower Save (`CR 20`)** *not* to attack, ambush, or actively sabotage members of the target group on sight.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Squad intermediaries handling negotiations; 1 KP \"I Got This\" grants Willpower Save Advantage on CR 15 / CR 20 restraint checks.\n\n**Permanent Buy-Off (LAW-24):** Earned reconciliation arc with the target Species, Faction, or Creed plus 3, 6, or 9 AP steps down or removes Hatred.",
    "full_text": "# Hatred\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  \n**Classification**: Psychological\n\n## Description\nThe character bears a deep-seated grudge, ideological enmity, or blood vendetta against a specific identifiable group (Species, Faction, Secular Doctrine, Religious Creed, or Organization per LAW-37):\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP — Disgust / Prejudice):** Suffers a **-2 penalty to all Social interactions** (1.07.Social.Manipulation Q-204) with members of the target group.\n- **Moderate (`6 CP` — Loathing):** Must succeed on a **Willpower Save (`CR 15`)** in order to assist, stabilize, heal, or cooperate tactically with a member of the target group.\n- **Major (`9 CP` — Blood Feud / Violence):** Must succeed on a **Willpower Save (`CR 20`)** *not* to attack, ambush, or actively sabotage members of the target group on sight.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Squad intermediaries handling negotiations; 1 KP \"I Got This\" grants Willpower Save Advantage on CR 15 / CR 20 restraint checks.\n\n**Permanent Buy-Off (LAW-24):** Earned reconciliation arc with the target Species, Faction, or Creed plus 3, 6, or 9 AP steps down or removes Hatred.",
    "source_doc": "operator/hindrances/1.09.MentalAndPsychological",
    "schema_version": "v6.309",
    "notes": "[Penalty] -2 to Social\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Penalty] -2 to Social",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-honorable",
    "v6_id": "hindrance_honorable",
    "code": "honorable",
    "name": "Honorable",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Mental & Psychological",
    "sub_category": "Psychological",
    "classification": "Mental & Psychological",
    "type": "Mental & Psychological",
    "severity": "Multi-Tier (3 / 6 / 9 CP)",
    "cp_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)",
    "cp_granted_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)",
    "refundCP": 3,
    "refundBP": 3,
    "cp_refund": 3,
    "cp_granted": 3,
    "cp": -3,
    "bp": -3,
    "costs": {
      "cp": -3,
      "bp": -3
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character is bound by a strict personal code of morals, martial etiquette, or sworn rules of engagement:",
    "description": "The character is bound by a strict personal code of morals, martial etiquette, or sworn rules of engagement:",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP):** General gentlemanly and fair conduct; will not cheat at cards or games, rob the helpless, break a fair contract, or ambush non-combatant innocents.\n- **Moderate (6 CP):** Strict knightly, monastic, or martial honor code; will never attack an unarmed or flat-footed opponent, lie or bear false witness under oath, or abandon a fallen comrade on the field.\n- **Major (9 CP):** Absolute Pacifism or Absolute Truth; cannot break their sworn word, non-violence vow, or code of conduct even to save their own life.",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP):** General gentlemanly and fair conduct; will not cheat at cards or games, rob the helpless, break a fair contract, or ambush non-combatant innocents.\n- **Moderate (6 CP):** Strict knightly, monastic, or martial honor code; will never attack an unarmed or flat-footed opponent, lie or bear false witness under oath, or abandon a fallen comrade on the field.\n- **Major (9 CP):** Absolute Pacifism or Absolute Truth; cannot break their sworn word, non-violence vow, or code of conduct even to save their own life.",
    "mitigation": "Non-lethal stun weaponry and transparent parley protocols satisfy martial and pacifist codes without forfeiting combat effectiveness.",
    "buyoff_rule": "Architect-approved oath fulfillment, monastic release, or code reformation plus 3, 6, or 9 AP modifies or buys off Honorable.",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Non-lethal stun weaponry and transparent parley protocols satisfy martial and pacifist codes without forfeiting combat effectiveness.\n\n**Permanent Buy-Off (LAW-24):** Architect-approved oath fulfillment, monastic release, or code reformation plus 3, 6, or 9 AP modifies or buys off Honorable.",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Non-lethal stun weaponry and transparent parley protocols satisfy martial and pacifist codes without forfeiting combat effectiveness.\n\n**Permanent Buy-Off (LAW-24):** Architect-approved oath fulfillment, monastic release, or code reformation plus 3, 6, or 9 AP modifies or buys off Honorable.",
    "severity_tiers": [
      {
        "label": "Minor (3 CP)",
        "cp": 3,
        "text": "General gentlemanly and fair conduct; will not cheat at cards or games, rob the helpless, break a fair contract, or ambush non-combatant innocents."
      },
      {
        "label": "Moderate (6 CP)",
        "cp": 6,
        "text": "Strict knightly, monastic, or martial honor code; will never attack an unarmed or flat-footed opponent, lie or bear false witness under oath, or abandon a fallen comrade on the field."
      },
      {
        "label": "Major (9 CP)",
        "cp": 9,
        "text": "Absolute Pacifism or Absolute Truth; cannot break their sworn word, non-violence vow, or code of conduct even to save their own life."
      }
    ],
    "tier_costs": [
      3,
      6,
      9
    ],
    "keywords": "honorable, hindrance, penalty, general, inflexible, chivalry",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "CP solely in tragic campaigns",
        "type": "skill",
        "value": 15,
        "mode": "inherent",
        "description": "+15 to CP solely in tragic campaigns"
      }
    ],
    "body": "# Honorable\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  \n**Classification**: Psychological\n\n## Description\nThe character is bound by a strict personal code of morals, martial etiquette, or sworn rules of engagement:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP):** General gentlemanly and fair conduct; will not cheat at cards or games, rob the helpless, break a fair contract, or ambush non-combatant innocents.\n- **Moderate (6 CP):** Strict knightly, monastic, or martial honor code; will never attack an unarmed or flat-footed opponent, lie or bear false witness under oath, or abandon a fallen comrade on the field.\n- **Major (9 CP):** Absolute Pacifism or Absolute Truth; cannot break their sworn word, non-violence vow, or code of conduct even to save their own life.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Non-lethal stun weaponry and transparent parley protocols satisfy martial and pacifist codes without forfeiting combat effectiveness.\n\n**Permanent Buy-Off (LAW-24):** Architect-approved oath fulfillment, monastic release, or code reformation plus 3, 6, or 9 AP modifies or buys off Honorable.",
    "full_text": "# Honorable\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  \n**Classification**: Psychological\n\n## Description\nThe character is bound by a strict personal code of morals, martial etiquette, or sworn rules of engagement:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP):** General gentlemanly and fair conduct; will not cheat at cards or games, rob the helpless, break a fair contract, or ambush non-combatant innocents.\n- **Moderate (6 CP):** Strict knightly, monastic, or martial honor code; will never attack an unarmed or flat-footed opponent, lie or bear false witness under oath, or abandon a fallen comrade on the field.\n- **Major (9 CP):** Absolute Pacifism or Absolute Truth; cannot break their sworn word, non-violence vow, or code of conduct even to save their own life.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Non-lethal stun weaponry and transparent parley protocols satisfy martial and pacifist codes without forfeiting combat effectiveness.\n\n**Permanent Buy-Off (LAW-24):** Architect-approved oath fulfillment, monastic release, or code reformation plus 3, 6, or 9 AP modifies or buys off Honorable.",
    "source_doc": "operator/hindrances/1.09.MentalAndPsychological",
    "schema_version": "v6.309",
    "notes": "[Modifier] +15 to CP solely in tragic campaigns\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Modifier] +15 to CP solely in tragic campaigns",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-humorless",
    "v6_id": "hindrance_humorless",
    "code": "humorless",
    "name": "Humorless",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Social & Background",
    "sub_category": "Social",
    "classification": "Social & Background",
    "type": "Social & Background",
    "severity": "Fixed (2 CP)",
    "cp_label": "2 CP",
    "cp_granted_label": "2 CP",
    "refundCP": 2,
    "refundBP": 2,
    "cp_refund": 2,
    "cp_granted": 2,
    "cp": -2,
    "bp": -2,
    "costs": {
      "cp": -2,
      "bp": -2
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character interprets statements completely literally and lacks an intuitive filter for levity, irony, or wordplay.",
    "description": "The character interprets statements completely literally and lacks an intuitive filter for levity, irony, or wordplay.",
    "mechanics": "Suffers a **-2 penalty** to WIS-based Social Perception (**Insight**: 2d10 + WIS + Insight Rank + INT Mod in 1.01.Perception Q-009 & 1.07.Social.Manipulation Q-204), **Expression (Comedy)** (1.07.Social.Expression Q-202), and Social checks whenever interpreting nuance, sarcasm, double entendres, innuendo, idioms, or metaphors. They frequently become the unwitting butt of jokes they do not realize were told at their expense.",
    "mechanic": "Suffers a **-2 penalty** to WIS-based Social Perception (**Insight**: 2d10 + WIS + Insight Rank + INT Mod in 1.01.Perception Q-009 & 1.07.Social.Manipulation Q-204), **Expression (Comedy)** (1.07.Social.Expression Q-202), and Social checks whenever interpreting nuance, sarcasm, double entendres, innuendo, idioms, or metaphors. They frequently become the unwitting butt of jokes they do not realize were told at their expense.",
    "mitigation": "Relying on allies for subtext checks or confirming literal contract terms in writing.",
    "buyoff_rule": "Sustained cultural and interpersonal acclimation plus 2 AP removes Humorless.",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Relying on allies for subtext checks or confirming literal contract terms in writing.\n\n**Permanent Buy-Off (LAW-24):** Sustained cultural and interpersonal acclimation plus 2 AP removes Humorless.",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Relying on allies for subtext checks or confirming literal contract terms in writing.\n\n**Permanent Buy-Off (LAW-24):** Sustained cultural and interpersonal acclimation plus 2 AP removes Humorless.",
    "severity_tiers": [],
    "tier_costs": [
      2
    ],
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
    "body": "# Humorless\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 2 CP  \n**Classification**: Social\n\n## Description\nThe character interprets statements completely literally and lacks an intuitive filter for levity, irony, or wordplay.\n\n## Mechanics & Severity\nSuffers a **-2 penalty** to WIS-based Social Perception (**Insight**: 2d10 + WIS + Insight Rank + INT Mod in 1.01.Perception Q-009 & 1.07.Social.Manipulation Q-204), **Expression (Comedy)** (1.07.Social.Expression Q-202), and Social checks whenever interpreting nuance, sarcasm, double entendres, innuendo, idioms, or metaphors. They frequently become the unwitting butt of jokes they do not realize were told at their expense.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Relying on allies for subtext checks or confirming literal contract terms in writing.\n\n**Permanent Buy-Off (LAW-24):** Sustained cultural and interpersonal acclimation plus 2 AP removes Humorless.",
    "full_text": "# Humorless\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 2 CP  \n**Classification**: Social\n\n## Description\nThe character interprets statements completely literally and lacks an intuitive filter for levity, irony, or wordplay.\n\n## Mechanics & Severity\nSuffers a **-2 penalty** to WIS-based Social Perception (**Insight**: 2d10 + WIS + Insight Rank + INT Mod in 1.01.Perception Q-009 & 1.07.Social.Manipulation Q-204), **Expression (Comedy)** (1.07.Social.Expression Q-202), and Social checks whenever interpreting nuance, sarcasm, double entendres, innuendo, idioms, or metaphors. They frequently become the unwitting butt of jokes they do not realize were told at their expense.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Relying on allies for subtext checks or confirming literal contract terms in writing.\n\n**Permanent Buy-Off (LAW-24):** Sustained cultural and interpersonal acclimation plus 2 AP removes Humorless.",
    "source_doc": "operator/hindrances/1.09.SocialAndBackground",
    "schema_version": "v6.309",
    "notes": "[Penalty] -2 to Insight\n[Penalty] -2 to Social\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Penalty] -2 to Insight",
      "[Penalty] -2 to Social",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-impaired-sense",
    "v6_id": "hindrance_impaired_sense",
    "code": "impaired-sense",
    "name": "Impaired Sense",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Physical",
    "sub_category": "Physical / Sensory",
    "classification": "Physical",
    "type": "Physical",
    "severity": "Fixed (4 CP)",
    "cp_label": "4 CP",
    "cp_granted_label": "4 CP",
    "refundCP": 4,
    "refundBP": 4,
    "cp_refund": 4,
    "cp_granted": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "One of the character's five primary senses (Vision, Hearing, Smell, Taste, or Touch) is chronically damaged, dulled, or congenitally weak, though not completely absent (such as severe Near-Sightedness / Myopia, Hard of Hearing / Tinnitus, or dulled peripheral nerve endings).",
    "description": "One of the character's five primary senses (Vision, Hearing, Smell, Taste, or Touch) is chronically damaged, dulled, or congenitally weak, though not completely absent (such as severe Near-Sightedness / Myopia, Hard of Hearing / Tinnitus, or dulled peripheral nerve endings).",
    "mechanics": "All WIS-based Default Perception (**Alertness**: 2d10 + WIS + Alertness Rank + INT Bonus/Penalty in 1.01.Perception Q-009) and sensory detection checks relying on the chosen impaired sense are rolled with **Disadvantage** (2d10 + 1d10, keep lowest 2 dice). Corrective mundane aids (such as prescription lenses or basic ear-amplifiers) may mitigate routine reading or quiet conversation at the Architect's discretion, but if knocked loose, EMP-disrupted, submerged, or stressed in active combat, the full Disadvantage applies immediately. A character cannot simultaneously possess *Uncanny Sense* or LAW-28 *Advanced Sense* (1.08.SpecialFeatures Q-217) in the exact same sensory modality unless *Impaired Sense* is first bought off for **4 AP**.",
    "mechanic": "All WIS-based Default Perception (**Alertness**: 2d10 + WIS + Alertness Rank + INT Bonus/Penalty in 1.01.Perception Q-009) and sensory detection checks relying on the chosen impaired sense are rolled with **Disadvantage** (2d10 + 1d10, keep lowest 2 dice). Corrective mundane aids (such as prescription lenses or basic ear-amplifiers) may mitigate routine reading or quiet conversation at the Architect's discretion, but if knocked loose, EMP-disrupted, submerged, or stressed in active combat, the full Disadvantage applies immediately. A character cannot simultaneously possess *Uncanny Sense* or LAW-28 *Advanced Sense* (1.08.SpecialFeatures Q-217) in the exact same sensory modality unless *Impaired Sense* is first bought off for **4 AP**.",
    "mitigation": "Corrective spectacles, civilian visors, or basic ear-amplifiers permit routine non-combat tasks while intact, but combat blasts, submersion, smoke, EMP, or grapples immediately re-impose Disadvantage on WIS-based Alertness checks.",
    "buyoff_rule": "Cybernetic optical/auditory implants, cloned sensory tissue, or regenerative surgery permanently remove Impaired Sense only when both EUFT Cr/WS clinical/hardware costs and4 AP are paid (LAW-13). Cannot take Uncanny Sense or LAW-28 Advanced Sense in the exact same sense until bought off.",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Corrective spectacles, civilian visors, or basic ear-amplifiers permit routine non-combat tasks while intact, but combat blasts, submersion, smoke, EMP, or grapples immediately re-impose Disadvantage on WIS-based Alertness checks.\n\n**Permanent Buy-Off (LAW-24):** Cybernetic optical/auditory implants, cloned sensory tissue, or regenerative surgery permanently remove Impaired Sense only when both EUFT Cr/WS clinical/hardware costs and4 AP are paid (LAW-13). Cannot take Uncanny Sense or LAW-28 Advanced Sense in the exact same sense until bought off.",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Corrective spectacles, civilian visors, or basic ear-amplifiers permit routine non-combat tasks while intact, but combat blasts, submersion, smoke, EMP, or grapples immediately re-impose Disadvantage on WIS-based Alertness checks.\n\n**Permanent Buy-Off (LAW-24):** Cybernetic optical/auditory implants, cloned sensory tissue, or regenerative surgery permanently remove Impaired Sense only when both EUFT Cr/WS clinical/hardware costs and4 AP are paid (LAW-13). Cannot take Uncanny Sense or LAW-28 Advanced Sense in the exact same sense until bought off.",
    "severity_tiers": [],
    "tier_costs": [
      4
    ],
    "keywords": "impaired sense, hindrance, penalty, general, primary, sensory",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "WIS-based Alertness",
        "type": "check_advantage",
        "value": 1,
        "mode": "inherent",
        "description": "Advantage on WIS-based Alertness Checks"
      },
      {
        "target": "Sensory detection",
        "type": "skill",
        "value": -9,
        "mode": "penalty",
        "description": "-9 to Sensory detection"
      }
    ],
    "body": "# Impaired Sense\n\n**Category**: Hindrances & Disadvantages (Physical)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 4 CP  \n**Classification**: Physical / Sensory\n\n## Description\nOne of the character's five primary senses (Vision, Hearing, Smell, Taste, or Touch) is chronically damaged, dulled, or congenitally weak, though not completely absent (such as severe Near-Sightedness / Myopia, Hard of Hearing / Tinnitus, or dulled peripheral nerve endings).\n\n## Mechanics & Severity\nAll WIS-based Default Perception (**Alertness**: 2d10 + WIS + Alertness Rank + INT Bonus/Penalty in 1.01.Perception Q-009) and sensory detection checks relying on the chosen impaired sense are rolled with **Disadvantage** (2d10 + 1d10, keep lowest 2 dice). Corrective mundane aids (such as prescription lenses or basic ear-amplifiers) may mitigate routine reading or quiet conversation at the Architect's discretion, but if knocked loose, EMP-disrupted, submerged, or stressed in active combat, the full Disadvantage applies immediately. A character cannot simultaneously possess *Uncanny Sense* or LAW-28 *Advanced Sense* (1.08.SpecialFeatures Q-217) in the exact same sensory modality unless *Impaired Sense* is first bought off for **4 AP**.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Corrective spectacles, civilian visors, or basic ear-amplifiers permit routine non-combat tasks while intact, but combat blasts, submersion, smoke, EMP, or grapples immediately re-impose Disadvantage on WIS-based Alertness checks.\n\n**Permanent Buy-Off (LAW-24):** Cybernetic optical/auditory implants, cloned sensory tissue, or regenerative surgery permanently remove Impaired Sense only when both EUFT Cr/WS clinical/hardware costs and4 AP are paid (LAW-13). Cannot take Uncanny Sense or LAW-28 Advanced Sense in the exact same sense until bought off.",
    "full_text": "# Impaired Sense\n\n**Category**: Hindrances & Disadvantages (Physical)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 4 CP  \n**Classification**: Physical / Sensory\n\n## Description\nOne of the character's five primary senses (Vision, Hearing, Smell, Taste, or Touch) is chronically damaged, dulled, or congenitally weak, though not completely absent (such as severe Near-Sightedness / Myopia, Hard of Hearing / Tinnitus, or dulled peripheral nerve endings).\n\n## Mechanics & Severity\nAll WIS-based Default Perception (**Alertness**: 2d10 + WIS + Alertness Rank + INT Bonus/Penalty in 1.01.Perception Q-009) and sensory detection checks relying on the chosen impaired sense are rolled with **Disadvantage** (2d10 + 1d10, keep lowest 2 dice). Corrective mundane aids (such as prescription lenses or basic ear-amplifiers) may mitigate routine reading or quiet conversation at the Architect's discretion, but if knocked loose, EMP-disrupted, submerged, or stressed in active combat, the full Disadvantage applies immediately. A character cannot simultaneously possess *Uncanny Sense* or LAW-28 *Advanced Sense* (1.08.SpecialFeatures Q-217) in the exact same sensory modality unless *Impaired Sense* is first bought off for **4 AP**.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Corrective spectacles, civilian visors, or basic ear-amplifiers permit routine non-combat tasks while intact, but combat blasts, submersion, smoke, EMP, or grapples immediately re-impose Disadvantage on WIS-based Alertness checks.\n\n**Permanent Buy-Off (LAW-24):** Cybernetic optical/auditory implants, cloned sensory tissue, or regenerative surgery permanently remove Impaired Sense only when both EUFT Cr/WS clinical/hardware costs and4 AP are paid (LAW-13). Cannot take Uncanny Sense or LAW-28 Advanced Sense in the exact same sense until bought off.",
    "source_doc": "operator/hindrances/1.09.Physical",
    "schema_version": "v6.309",
    "notes": "[Modifier] Advantage on WIS-based Alertness Checks\n[Penalty] -9 to Sensory detection\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Modifier] Advantage on WIS-based Alertness Checks",
      "[Penalty] -9 to Sensory detection",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-species-light-blindness",
    "code": "light-blindness",
    "name": "Light Blindness",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "domain": "Species Trait",
    "sub_category": "Sensory",
    "classification": "Sensory",
    "type": "Sensory",
    "severity": "Fixed (4 CP Species Flaw)",
    "cp_label": "4 CP",
    "cp_granted_label": "4 CP",
    "refundCP": 4,
    "refundBP": 4,
    "cp_refund": 4,
    "cp_granted": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "cap_exempt": true,
    "prerequisite": "Darkvision / Dark Sight",
    "desc": "Abrupt exposure to bright light blinds for 1 round; then dazzled. Req: Darkvision.",
    "description": "Abrupt exposure to bright light blinds for 1 round; then dazzled. Req: Darkvision.",
    "mechanics": "Requirements: Darkvision / Dark Sight. Abrupt exposure to bright sunlight, flashbangs, or intense illumination permanently tuned to subterranean darkness blinds the creature for 1 full combat round. In subsequent rounds of continuous exposure, the character remains Dazzled (–1 penalty on attack rolls and sight-based Perception checks).",
    "mechanic": "Requirements: Darkvision / Dark Sight. Abrupt exposure to bright sunlight, flashbangs, or intense illumination permanently tuned to subterranean darkness blinds the creature for 1 full combat round. In subsequent rounds of continuous exposure, the character remains Dazzled (–1 penalty on attack rolls and sight-based Perception checks).",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package offset.",
    "special_rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package offset.",
    "keywords": "light blindness, hindrance, penalty, sensory, abrupt, exposure",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Light Blindness\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Sensory  \n**Prerequisites**: Darkvision / Dark Sight  \n\n## Description\nAbrupt exposure to bright light blinds for 1 round; then dazzled. Req: Darkvision.\n\n## Mechanics & Severity\nRequirements: Darkvision / Dark Sight. Abrupt exposure to bright sunlight, flashbangs, or intense illumination permanently tuned to subterranean darkness blinds the creature for 1 full combat round. In subsequent rounds of continuous exposure, the character remains Dazzled (–1 penalty on attack rolls and sight-based Perception checks).",
    "full_text": "# Light Blindness\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Sensory  \n**Prerequisites**: Darkvision / Dark Sight  \n\n## Description\nAbrupt exposure to bright light blinds for 1 round; then dazzled. Req: Darkvision.\n\n## Mechanics & Severity\nRequirements: Darkvision / Dark Sight. Abrupt exposure to bright sunlight, flashbangs, or intense illumination permanently tuned to subterranean darkness blinds the creature for 1 full combat round. In subsequent rounds of continuous exposure, the character remains Dazzled (–1 penalty on attack rolls and sight-based Perception checks).",
    "notes": "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package o...\n[Prerequisite] Darkvision / Dark Sight",
    "notesList": [
      "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package o...",
      "[Prerequisite] Darkvision / Dark Sight"
    ]
  },
  {
    "id": "disadvantage-species-light-sensitivity",
    "code": "light-sensitivity",
    "name": "Light Sensitivity",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "domain": "Species Trait",
    "sub_category": "Sensory",
    "classification": "Sensory",
    "type": "Sensory",
    "severity": "Fixed (2 CP Species Flaw)",
    "cp_label": "2 CP",
    "cp_granted_label": "2 CP",
    "refundCP": 2,
    "refundBP": 2,
    "cp_refund": 2,
    "cp_granted": 2,
    "cp": -2,
    "bp": -2,
    "costs": {
      "cp": -2,
      "bp": -2
    },
    "cap_exempt": true,
    "prerequisite": "Darkvision / Dark Sight",
    "desc": "Dazzled in bright sunlight. Req: Darkvision.",
    "description": "Dazzled in bright sunlight. Req: Darkvision.",
    "mechanics": "Requirements: Darkvision / Dark Sight. Optical photoreceptors are overly sensitive to solar radiation. While operating in direct, unshielded bright sunlight or equivalent daylight-level illumination, the character is permanently Dazzled (–1 penalty on attack rolls and sight-based Perception checks).",
    "mechanic": "Requirements: Darkvision / Dark Sight. Optical photoreceptors are overly sensitive to solar radiation. While operating in direct, unshielded bright sunlight or equivalent daylight-level illumination, the character is permanently Dazzled (–1 penalty on attack rolls and sight-based Perception checks).",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package offset.",
    "special_rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package offset.",
    "keywords": "light sensitivity, hindrance, penalty, sensory, dazzled, bright",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Light Sensitivity\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +2 CP (Cost: -2 CP)  \n**Type**: Sensory  \n**Prerequisites**: Darkvision / Dark Sight  \n\n## Description\nDazzled in bright sunlight. Req: Darkvision.\n\n## Mechanics & Severity\nRequirements: Darkvision / Dark Sight. Optical photoreceptors are overly sensitive to solar radiation. While operating in direct, unshielded bright sunlight or equivalent daylight-level illumination, the character is permanently Dazzled (–1 penalty on attack rolls and sight-based Perception checks).",
    "full_text": "# Light Sensitivity\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +2 CP (Cost: -2 CP)  \n**Type**: Sensory  \n**Prerequisites**: Darkvision / Dark Sight  \n\n## Description\nDazzled in bright sunlight. Req: Darkvision.\n\n## Mechanics & Severity\nRequirements: Darkvision / Dark Sight. Optical photoreceptors are overly sensitive to solar radiation. While operating in direct, unshielded bright sunlight or equivalent daylight-level illumination, the character is permanently Dazzled (–1 penalty on attack rolls and sight-based Perception checks).",
    "notes": "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package o...\n[Prerequisite] Darkvision / Dark Sight",
    "notesList": [
      "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package o...",
      "[Prerequisite] Darkvision / Dark Sight"
    ]
  },
  {
    "id": "disadvantage-species-limbless",
    "code": "limbless",
    "name": "Limbless",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "domain": "Species Trait",
    "sub_category": "Physical",
    "classification": "Physical",
    "type": "Physical",
    "severity": "Fixed (9 CP Species Flaw)",
    "cp_label": "9 CP",
    "cp_granted_label": "9 CP",
    "refundCP": 9,
    "refundBP": 9,
    "cp_refund": 9,
    "cp_granted": 9,
    "cp": -9,
    "bp": -9,
    "costs": {
      "cp": -9,
      "bp": -9
    },
    "cap_exempt": true,
    "prerequisite": "None",
    "desc": "Completely devoid of arms, hands, legs, or feet.",
    "description": "Completely devoid of arms, hands, legs, or feet.",
    "mechanics": "Innate structural absence of all arms, hands, legs, and feet. Relies exclusively on telekinesis or metaphysical abilities for physical manipulation and hovering/flight for locomotion, and cannot wield physical weapons or wear limb-mounted armor, garments, or limb prosthetics.",
    "mechanic": "Innate structural absence of all arms, hands, legs, and feet. Relies exclusively on telekinesis or metaphysical abilities for physical manipulation and hovering/flight for locomotion, and cannot wield physical weapons or wear limb-mounted armor, garments, or limb prosthetics.",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -9 CP package offset.",
    "special_rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -9 CP package offset.",
    "keywords": "limbless, hindrance, penalty, physical, floating, armless",
    "negative_keywords": "quadruped, humanoid limbs, grasping hands, bipedal",
    "modifiers": [],
    "body": "# Limbless\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +9 CP (Cost: -9 CP)  \n**Type**: Physical  \n\n## Description\nCompletely devoid of arms, hands, legs, or feet.\n\n## Mechanics & Severity\nInnate structural absence of all arms, hands, legs, and feet. Relies exclusively on telekinesis or metaphysical abilities for physical manipulation and hovering/flight for locomotion, and cannot wield physical weapons or wear limb-mounted armor, garments, or limb prosthetics.",
    "full_text": "# Limbless\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +9 CP (Cost: -9 CP)  \n**Type**: Physical  \n\n## Description\nCompletely devoid of arms, hands, legs, or feet.\n\n## Mechanics & Severity\nInnate structural absence of all arms, hands, legs, and feet. Relies exclusively on telekinesis or metaphysical abilities for physical manipulation and hovering/flight for locomotion, and cannot wield physical weapons or wear limb-mounted armor, garments, or limb prosthetics.",
    "notes": "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -9 CP package o...",
    "notesList": [
      "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -9 CP package o..."
    ]
  },
  {
    "id": "disadvantage-lost-sense",
    "v6_id": "hindrance_lost_sense",
    "code": "lost-sense",
    "name": "Lost Sense",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Physical",
    "sub_category": "Physical / Sensory",
    "classification": "Physical",
    "type": "Physical",
    "severity": "Multi-Tier (3 / 6 / 9 CP)",
    "cp_label": "3 CP / 6 CP / 9 CP",
    "cp_granted_label": "3 CP / 6 CP / 9 CP",
    "refundCP": 3,
    "refundBP": 3,
    "cp_refund": 3,
    "cp_granted": 3,
    "cp": -3,
    "bp": -3,
    "costs": {
      "cp": -3,
      "bp": -3
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "One of the character's primary sensory modalities is completely and permanently absent:",
    "description": "One of the character's primary sensory modalities is completely and permanently absent:",
    "mechanics": "### Tiers & Effects\n- **Loss of Taste or Smell (3 CP — Ageusia / Anosmia):**\n- **Effect:** Automatically fails all olfactory and gustatory *Alertness* detection checks (cannot smell gas leaks, smoke, spoiled rations, chemical reagents, or ingested contact poisons by taste or scent), though the character is immune to purely scent-triggered nausea effects.\n- **Loss of Touch or Hearing (6 CP — Peripheral Neuropathy / Deafness):**\n- **Loss of Touch (Numbness):** Suffers a **-4 penalty** to all fine manual Agility checks—including **Expression (Legerdemain)** (1.07.Social.Expression Q-202), delicate mechanical lock/trap bypass via **Knowledge (Sabotage)** (1.07.Mental.Knowledge.N_T Q-197, LAW-46), and micro-electronics assembly or repair via **Vocation (Engineer)** (1.07.Mental.Vocation Q-198, LAW-43)—and may fail to notice minor lacerations or burns immediately.\n- **Loss of Hearing (Deafness):** Automatically fails all auditory *Alertness* checks (1.01.Perception Q-009, LAW-44), cannot understand spoken dialogue without visual lip-reading or text display, and suffers a **-2 penalty to Initiative** (3.00 COMBAT).\n- **Loss of Sight (9 CP — Blindness):**\n- **Effect:** The character is permanently **Blinded** (3.00.StatusEffects). All purely visual checks automatically fail, movement speed across unfamiliar or hazardous terrain is **halved (50%)**, and combat rolls suffer **-5 to Strike and Defense** alongside a **50 percent miss chance** unless actively compensated within range by alternative spatial senses (*Echolocation*, *Blindsight*, *Tremorsense*, *Uncanny Sense [Hearing or Scent]*, or Metaphysical *Shared Senses* / *Sense [Life]* in 1.08.SpecialFeatures Q-217).",
    "mechanic": "### Tiers & Effects\n- **Loss of Taste or Smell (3 CP — Ageusia / Anosmia):**\n- **Effect:** Automatically fails all olfactory and gustatory *Alertness* detection checks (cannot smell gas leaks, smoke, spoiled rations, chemical reagents, or ingested contact poisons by taste or scent), though the character is immune to purely scent-triggered nausea effects.\n- **Loss of Touch or Hearing (6 CP — Peripheral Neuropathy / Deafness):**\n- **Loss of Touch (Numbness):** Suffers a **-4 penalty** to all fine manual Agility checks—including **Expression (Legerdemain)** (1.07.Social.Expression Q-202), delicate mechanical lock/trap bypass via **Knowledge (Sabotage)** (1.07.Mental.Knowledge.N_T Q-197, LAW-46), and micro-electronics assembly or repair via **Vocation (Engineer)** (1.07.Mental.Vocation Q-198, LAW-43)—and may fail to notice minor lacerations or burns immediately.\n- **Loss of Hearing (Deafness):** Automatically fails all auditory *Alertness* checks (1.01.Perception Q-009, LAW-44), cannot understand spoken dialogue without visual lip-reading or text display, and suffers a **-2 penalty to Initiative** (3.00 COMBAT).\n- **Loss of Sight (9 CP — Blindness):**\n- **Effect:** The character is permanently **Blinded** (3.00.StatusEffects). All purely visual checks automatically fail, movement speed across unfamiliar or hazardous terrain is **halved (50%)**, and combat rolls suffer **-5 to Strike and Defense** alongside a **50 percent miss chance** unless actively compensated within range by alternative spatial senses (*Echolocation*, *Blindsight*, *Tremorsense*, *Uncanny Sense [Hearing or Scent]*, or Metaphysical *Shared Senses* / *Sense [Life]* in 1.08.SpecialFeatures Q-217).",
    "mitigation": "Trained guide companions (Q-217), tactile canes, lip-reading, or audio-ping beacons assist non-combat navigation (still at 1/2 unfamiliar speed on Blindness).",
    "buyoff_rule": "Compensating for Blindness via Echolocation, Blindsight, Tremorsense, Uncanny Sense (Hearing/Scent), Shared Senses, or Sense (Life) (Q-217) mitigates melee/close-range targeting penalties within that sense's radius (typically 20–30 ft [6–9 m]), while long-range visual targeting, reading screens, and color recognition remain impossible unless Lost Sense is bought off (3 / 6 / 9 AP + EUFT Cr/WS implant or cloned organ per LAW-13).",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Trained guide companions (Q-217), tactile canes, lip-reading, or audio-ping beacons assist non-combat navigation (still at 1/2 unfamiliar speed on Blindness).\n\n**Permanent Buy-Off (LAW-24):** Compensating for Blindness via Echolocation, Blindsight, Tremorsense, Uncanny Sense (Hearing/Scent), Shared Senses, or Sense (Life) (Q-217) mitigates melee/close-range targeting penalties within that sense's radius (typically 20–30 ft [6–9 m]), while long-range visual targeting, reading screens, and color recognition remain impossible unless Lost Sense is bought off (3 / 6 / 9 AP + EUFT Cr/WS implant or cloned organ per LAW-13).",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Trained guide companions (Q-217), tactile canes, lip-reading, or audio-ping beacons assist non-combat navigation (still at 1/2 unfamiliar speed on Blindness).\n\n**Permanent Buy-Off (LAW-24):** Compensating for Blindness via Echolocation, Blindsight, Tremorsense, Uncanny Sense (Hearing/Scent), Shared Senses, or Sense (Life) (Q-217) mitigates melee/close-range targeting penalties within that sense's radius (typically 20–30 ft [6–9 m]), while long-range visual targeting, reading screens, and color recognition remain impossible unless Lost Sense is bought off (3 / 6 / 9 AP + EUFT Cr/WS implant or cloned organ per LAW-13).",
    "severity_tiers": [
      {
        "label": "Loss of Taste or Smell (3 CP — Ageusia / Anosmia)",
        "cp": 3,
        "text": "**Effect:** Automatically fails all olfactory and gustatory *Alertness* detection checks (cannot smell gas leaks, smoke, spoiled rations, chemical reagents, or ingested contact poisons by taste or scent), though the character is immune to purely scent-triggered nausea effects."
      },
      {
        "label": "Loss of Touch or Hearing (6 CP — Peripheral Neuropathy / Deafness)",
        "cp": 6,
        "text": "**Loss of Touch (Numbness):** Suffers a **-4 penalty** to all fine manual Agility checks—including **Expression (Legerdemain)** (1.07.Social.Expression Q-202), delicate mechanical lock/trap bypass via **Knowledge (Sabotage)** (1.07.Mental.Knowledge.N_T Q-197, LAW-46), and micro-electronics assembly or repair via **Vocation (Engineer)** (1.07.Mental.Vocation Q-198, LAW-43)—and may fail to notice minor lacerations or burns immediately. **Loss of Hearing (Deafness):** Automatically fails all auditory *Alertness* checks (1.01.Perception Q-009, LAW-44), cannot understand spoken dialogue without visual lip-reading or text display, and suffers a **-2 penalty to Initiative** (3.00 COMBAT)."
      },
      {
        "label": "Loss of Sight (9 CP — Blindness)",
        "cp": 9,
        "text": "**Effect:** The character is permanently **Blinded** (3.00.StatusEffects). All purely visual checks automatically fail, movement speed across unfamiliar or hazardous terrain is **halved (50%)**, and combat rolls suffer **-5 to Strike and Defense** alongside a **50 percent miss chance** unless actively compensated within range by alternative spatial senses (*Echolocation*, *Blindsight*, *Tremorsense*, *Uncanny Sense [Hearing or Scent]*, or Metaphysical *Shared Senses* / *Sense [Life]* in 1.08.SpecialFeatures Q-217)."
      }
    ],
    "tier_costs": [
      3,
      6,
      9
    ],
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
    "body": "# Lost Sense\n\n**Category**: Hindrances & Disadvantages (Physical)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP / 6 CP / 9 CP  \n**Classification**: Physical / Sensory\n\n## Description\nOne of the character's primary sensory modalities is completely and permanently absent:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Loss of Taste or Smell (3 CP — Ageusia / Anosmia):**\n- **Effect:** Automatically fails all olfactory and gustatory *Alertness* detection checks (cannot smell gas leaks, smoke, spoiled rations, chemical reagents, or ingested contact poisons by taste or scent), though the character is immune to purely scent-triggered nausea effects.\n- **Loss of Touch or Hearing (6 CP — Peripheral Neuropathy / Deafness):**\n- **Loss of Touch (Numbness):** Suffers a **-4 penalty** to all fine manual Agility checks—including **Expression (Legerdemain)** (1.07.Social.Expression Q-202), delicate mechanical lock/trap bypass via **Knowledge (Sabotage)** (1.07.Mental.Knowledge.N_T Q-197, LAW-46), and micro-electronics assembly or repair via **Vocation (Engineer)** (1.07.Mental.Vocation Q-198, LAW-43)—and may fail to notice minor lacerations or burns immediately.\n- **Loss of Hearing (Deafness):** Automatically fails all auditory *Alertness* checks (1.01.Perception Q-009, LAW-44), cannot understand spoken dialogue without visual lip-reading or text display, and suffers a **-2 penalty to Initiative** (3.00 COMBAT).\n- **Loss of Sight (9 CP — Blindness):**\n- **Effect:** The character is permanently **Blinded** (3.00.StatusEffects). All purely visual checks automatically fail, movement speed across unfamiliar or hazardous terrain is **halved (50%)**, and combat rolls suffer **-5 to Strike and Defense** alongside a **50 percent miss chance** unless actively compensated within range by alternative spatial senses (*Echolocation*, *Blindsight*, *Tremorsense*, *Uncanny Sense [Hearing or Scent]*, or Metaphysical *Shared Senses* / *Sense [Life]* in 1.08.SpecialFeatures Q-217).\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Trained guide companions (Q-217), tactile canes, lip-reading, or audio-ping beacons assist non-combat navigation (still at 1/2 unfamiliar speed on Blindness).\n\n**Permanent Buy-Off (LAW-24):** Compensating for Blindness via Echolocation, Blindsight, Tremorsense, Uncanny Sense (Hearing/Scent), Shared Senses, or Sense (Life) (Q-217) mitigates melee/close-range targeting penalties within that sense's radius (typically 20–30 ft [6–9 m]), while long-range visual targeting, reading screens, and color recognition remain impossible unless Lost Sense is bought off (3 / 6 / 9 AP + EUFT Cr/WS implant or cloned organ per LAW-13).",
    "full_text": "# Lost Sense\n\n**Category**: Hindrances & Disadvantages (Physical)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP / 6 CP / 9 CP  \n**Classification**: Physical / Sensory\n\n## Description\nOne of the character's primary sensory modalities is completely and permanently absent:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Loss of Taste or Smell (3 CP — Ageusia / Anosmia):**\n- **Effect:** Automatically fails all olfactory and gustatory *Alertness* detection checks (cannot smell gas leaks, smoke, spoiled rations, chemical reagents, or ingested contact poisons by taste or scent), though the character is immune to purely scent-triggered nausea effects.\n- **Loss of Touch or Hearing (6 CP — Peripheral Neuropathy / Deafness):**\n- **Loss of Touch (Numbness):** Suffers a **-4 penalty** to all fine manual Agility checks—including **Expression (Legerdemain)** (1.07.Social.Expression Q-202), delicate mechanical lock/trap bypass via **Knowledge (Sabotage)** (1.07.Mental.Knowledge.N_T Q-197, LAW-46), and micro-electronics assembly or repair via **Vocation (Engineer)** (1.07.Mental.Vocation Q-198, LAW-43)—and may fail to notice minor lacerations or burns immediately.\n- **Loss of Hearing (Deafness):** Automatically fails all auditory *Alertness* checks (1.01.Perception Q-009, LAW-44), cannot understand spoken dialogue without visual lip-reading or text display, and suffers a **-2 penalty to Initiative** (3.00 COMBAT).\n- **Loss of Sight (9 CP — Blindness):**\n- **Effect:** The character is permanently **Blinded** (3.00.StatusEffects). All purely visual checks automatically fail, movement speed across unfamiliar or hazardous terrain is **halved (50%)**, and combat rolls suffer **-5 to Strike and Defense** alongside a **50 percent miss chance** unless actively compensated within range by alternative spatial senses (*Echolocation*, *Blindsight*, *Tremorsense*, *Uncanny Sense [Hearing or Scent]*, or Metaphysical *Shared Senses* / *Sense [Life]* in 1.08.SpecialFeatures Q-217).\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Trained guide companions (Q-217), tactile canes, lip-reading, or audio-ping beacons assist non-combat navigation (still at 1/2 unfamiliar speed on Blindness).\n\n**Permanent Buy-Off (LAW-24):** Compensating for Blindness via Echolocation, Blindsight, Tremorsense, Uncanny Sense (Hearing/Scent), Shared Senses, or Sense (Life) (Q-217) mitigates melee/close-range targeting penalties within that sense's radius (typically 20–30 ft [6–9 m]), while long-range visual targeting, reading screens, and color recognition remain impossible unless Lost Sense is bought off (3 / 6 / 9 AP + EUFT Cr/WS implant or cloned organ per LAW-13).",
    "source_doc": "operator/hindrances/1.09.Physical",
    "schema_version": "v6.309",
    "notes": "[Penalty] -4 to Fine Agility if Numb\n[Penalty] -4 to Auto-fail all acoustic\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Penalty] -4 to Fine Agility if Numb",
      "[Penalty] -4 to Auto-fail all acoustic",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-mental-issues",
    "v6_id": "hindrance_mental_issues",
    "code": "mental-issues",
    "name": "Mental Issues",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Mental & Psychological",
    "sub_category": "Mental",
    "classification": "Mental & Psychological",
    "type": "Mental & Psychological",
    "severity": "Multi-Tier (3 / 6 / 9 / 12 CP)",
    "cp_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)",
    "cp_granted_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)",
    "refundCP": 3,
    "refundBP": 3,
    "cp_refund": 3,
    "cp_granted": 3,
    "cp": -3,
    "bp": -3,
    "costs": {
      "cp": -3,
      "bp": -3
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "General category for neurodivergence, cognitive processing blocks, acute dissociation, severe paranoia, or sensory-reality distortions that hinder standard field operation under duress:",
    "description": "General category for neurodivergence, cognitive processing blocks, acute dissociation, severe paranoia, or sensory-reality distortions that hinder standard field operation under duress:",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP):** Mild cognitive distraction or intrusive fixation; suffers a **-2 penalty to Concentration checks** (sustained Metaphysical focus checks in 1.07.Metaphysics Q-206 and Willpower focus checks).\n- **Moderate (6 CP):** Confused or disoriented state under stress; whenever under duress, combat fire, or a time-critical crisis, the character suffers a **-2 penalty to all Mental checks** (Intellect- and Wisdom-governed checks).\n- **Major (9 CP):** Dissociated or hallucinatory episodes. The Architect may dictate that the character perceives phantom visual or auditory stimuli that are not there, or struggles to distinguish hallucination from reality, and the character suffers a permanent **-4 penalty** to all **LAW-44** WIS-based Perception checks (*Alertness* in 1.07.Mental.Core Q-195, *Insight* in Q-204, *Knowledge [Technology]* in Q-197, and *Attune* in Q-206 / 1.01.Perception Q-009) involving situational awareness.\n- **Severe (12 CP):** Catatonic shutdown or paralyzing anxiety. When exposed to their trigger conditions, the character is overcome by their mental block and is unable to take any meaningful offensive or complex action for the duration (or until the specific trigger is removed); they may take **only passive defensive actions** (such as dodging or bracing behind cover) and cannot initiate attacks, invocations, or complex technical/social interactions. *(Personal creation bonus capped at **+10 CP**; **10 AP** cap-adjusted buy-off under LAW-24).*",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP):** Mild cognitive distraction or intrusive fixation; suffers a **-2 penalty to Concentration checks** (sustained Metaphysical focus checks in 1.07.Metaphysics Q-206 and Willpower focus checks).\n- **Moderate (6 CP):** Confused or disoriented state under stress; whenever under duress, combat fire, or a time-critical crisis, the character suffers a **-2 penalty to all Mental checks** (Intellect- and Wisdom-governed checks).\n- **Major (9 CP):** Dissociated or hallucinatory episodes. The Architect may dictate that the character perceives phantom visual or auditory stimuli that are not there, or struggles to distinguish hallucination from reality, and the character suffers a permanent **-4 penalty** to all **LAW-44** WIS-based Perception checks (*Alertness* in 1.07.Mental.Core Q-195, *Insight* in Q-204, *Knowledge [Technology]* in Q-197, and *Attune* in Q-206 / 1.01.Perception Q-009) involving situational awareness.\n- **Severe (12 CP):** Catatonic shutdown or paralyzing anxiety. When exposed to their trigger conditions, the character is overcome by their mental block and is unable to take any meaningful offensive or complex action for the duration (or until the specific trigger is removed); they may take **only passive defensive actions** (such as dodging or bracing behind cover) and cannot initiate attacks, invocations, or complex technical/social interactions. *(Personal creation bonus capped at **+10 CP**; **10 AP** cap-adjusted buy-off under LAW-24).*",
    "mitigation": "Neuro-stabilizers, quiet anchor routines, or ally reality-checks mitigate non-combat triggers without removing combat/perception penalties.",
    "buyoff_rule": "Specialized neuro-therapy or synaptic stabilization (EUFT Cr/WS clinical cost + LAW-13 if implant-assisted) plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe).",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Neuro-stabilizers, quiet anchor routines, or ally reality-checks mitigate non-combat triggers without removing combat/perception penalties.\n\n**Permanent Buy-Off (LAW-24):** Specialized neuro-therapy or synaptic stabilization (EUFT Cr/WS clinical cost + LAW-13 if implant-assisted) plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe).",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Neuro-stabilizers, quiet anchor routines, or ally reality-checks mitigate non-combat triggers without removing combat/perception penalties.\n\n**Permanent Buy-Off (LAW-24):** Specialized neuro-therapy or synaptic stabilization (EUFT Cr/WS clinical cost + LAW-13 if implant-assisted) plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe).",
    "severity_tiers": [
      {
        "label": "Minor (3 CP)",
        "cp": 3,
        "text": "Mild cognitive distraction or intrusive fixation; suffers a **-2 penalty to Concentration checks** (sustained Metaphysical focus checks in 1.07.Metaphysics Q-206 and Willpower focus checks)."
      },
      {
        "label": "Moderate (6 CP)",
        "cp": 6,
        "text": "Confused or disoriented state under stress; whenever under duress, combat fire, or a time-critical crisis, the character suffers a **-2 penalty to all Mental checks** (Intellect- and Wisdom-governed checks)."
      },
      {
        "label": "Major (9 CP)",
        "cp": 9,
        "text": "Dissociated or hallucinatory episodes. The Architect may dictate that the character perceives phantom visual or auditory stimuli that are not there, or struggles to distinguish hallucination from reality, and the character suffers a permanent **-4 penalty** to all **LAW-44** WIS-based Perception checks (*Alertness* in 1.07.Mental.Core Q-195, *Insight* in Q-204, *Knowledge [Technology]* in Q-197, and *Attune* in Q-206 / 1.01.Perception Q-009) involving situational awareness."
      },
      {
        "label": "Severe (12 CP)",
        "cp": 12,
        "text": "Catatonic shutdown or paralyzing anxiety. When exposed to their trigger conditions, the character is overcome by their mental block and is unable to take any meaningful offensive or complex action for the duration (or until the specific trigger is removed); they may take **only passive defensive actions** (such as dodging or bracing behind cover) and cannot initiate attacks, invocations, or complex technical/social interactions. *(Personal creation bonus capped at **+10 CP**; **10 AP** cap-adjusted buy-off under LAW-24).*"
      }
    ],
    "tier_costs": [
      3,
      6,
      9,
      12
    ],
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
    "body": "# Mental Issues\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)  \n**Classification**: Mental\n\n## Description\nGeneral category for neurodivergence, cognitive processing blocks, acute dissociation, severe paranoia, or sensory-reality distortions that hinder standard field operation under duress:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP):** Mild cognitive distraction or intrusive fixation; suffers a **-2 penalty to Concentration checks** (sustained Metaphysical focus checks in 1.07.Metaphysics Q-206 and Willpower focus checks).\n- **Moderate (6 CP):** Confused or disoriented state under stress; whenever under duress, combat fire, or a time-critical crisis, the character suffers a **-2 penalty to all Mental checks** (Intellect- and Wisdom-governed checks).\n- **Major (9 CP):** Dissociated or hallucinatory episodes. The Architect may dictate that the character perceives phantom visual or auditory stimuli that are not there, or struggles to distinguish hallucination from reality, and the character suffers a permanent **-4 penalty** to all **LAW-44** WIS-based Perception checks (*Alertness* in 1.07.Mental.Core Q-195, *Insight* in Q-204, *Knowledge [Technology]* in Q-197, and *Attune* in Q-206 / 1.01.Perception Q-009) involving situational awareness.\n- **Severe (12 CP):** Catatonic shutdown or paralyzing anxiety. When exposed to their trigger conditions, the character is overcome by their mental block and is unable to take any meaningful offensive or complex action for the duration (or until the specific trigger is removed); they may take **only passive defensive actions** (such as dodging or bracing behind cover) and cannot initiate attacks, invocations, or complex technical/social interactions. *(Personal creation bonus capped at **+10 CP**; **10 AP** cap-adjusted buy-off under LAW-24).*\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Neuro-stabilizers, quiet anchor routines, or ally reality-checks mitigate non-combat triggers without removing combat/perception penalties.\n\n**Permanent Buy-Off (LAW-24):** Specialized neuro-therapy or synaptic stabilization (EUFT Cr/WS clinical cost + LAW-13 if implant-assisted) plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe).",
    "full_text": "# Mental Issues\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)  \n**Classification**: Mental\n\n## Description\nGeneral category for neurodivergence, cognitive processing blocks, acute dissociation, severe paranoia, or sensory-reality distortions that hinder standard field operation under duress:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP):** Mild cognitive distraction or intrusive fixation; suffers a **-2 penalty to Concentration checks** (sustained Metaphysical focus checks in 1.07.Metaphysics Q-206 and Willpower focus checks).\n- **Moderate (6 CP):** Confused or disoriented state under stress; whenever under duress, combat fire, or a time-critical crisis, the character suffers a **-2 penalty to all Mental checks** (Intellect- and Wisdom-governed checks).\n- **Major (9 CP):** Dissociated or hallucinatory episodes. The Architect may dictate that the character perceives phantom visual or auditory stimuli that are not there, or struggles to distinguish hallucination from reality, and the character suffers a permanent **-4 penalty** to all **LAW-44** WIS-based Perception checks (*Alertness* in 1.07.Mental.Core Q-195, *Insight* in Q-204, *Knowledge [Technology]* in Q-197, and *Attune* in Q-206 / 1.01.Perception Q-009) involving situational awareness.\n- **Severe (12 CP):** Catatonic shutdown or paralyzing anxiety. When exposed to their trigger conditions, the character is overcome by their mental block and is unable to take any meaningful offensive or complex action for the duration (or until the specific trigger is removed); they may take **only passive defensive actions** (such as dodging or bracing behind cover) and cannot initiate attacks, invocations, or complex technical/social interactions. *(Personal creation bonus capped at **+10 CP**; **10 AP** cap-adjusted buy-off under LAW-24).*\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Neuro-stabilizers, quiet anchor routines, or ally reality-checks mitigate non-combat triggers without removing combat/perception penalties.\n\n**Permanent Buy-Off (LAW-24):** Specialized neuro-therapy or synaptic stabilization (EUFT Cr/WS clinical cost + LAW-13 if implant-assisted) plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe).",
    "source_doc": "operator/hindrances/1.09.MentalAndPsychological",
    "schema_version": "v6.309",
    "notes": "[Penalty] -2 on Concentration Checks\n[Penalty] -2 to Mental\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Penalty] -2 on Concentration Checks",
      "[Penalty] -2 to Mental",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-metaphysically-impaired",
    "v6_id": "hindrance_metaphysically_impaired_low_meta",
    "aliases": [
      "Metaphysically Impaired"
    ],
    "code": "metaphysically-impaired",
    "name": "Metaphysically Impaired (Low Meta)",
    "category": "disadvantages",
    "disadvantage_type": "Choice-Bank Hindrance (Cap-Exempt)",
    "domain": "Mental & Psychological",
    "sub_category": "Metaphysical / Choice Bank",
    "classification": "Mental & Psychological",
    "type": "Mental & Psychological",
    "severity": "Choice-Bank (10 / 20 / 30 CP Cap-Exempt)",
    "cp_label": "10 CP / 20 CP / 30 CP (100% Cap-Exempt within the Species & Faction TL / ML Choice Bank per LAW-34)",
    "cp_granted_label": "10 CP / 20 CP / 30 CP (100% Cap-Exempt within the Species & Faction TL / ML Choice Bank per LAW-34)",
    "refundCP": 10,
    "refundBP": 10,
    "cp_refund": 10,
    "cp_granted": 10,
    "cp": -10,
    "bp": -10,
    "costs": {
      "cp": -10,
      "bp": -10
    },
    "cap_exempt": true,
    "prerequisite": "None",
    "desc": "Symmetric Choice-Bank counterpart to Technologically Impaired (Low Tech) (00.02 BASTION CORE FORMULAS & ERRATA ENGINE Section III.4 & 1.01.StartingWealthAndMeta Q-007). Every playable Operator begins on a universal Metafocus Level 3 (ML 3 — Standard Resonance Integration) baseline at 0 CP (2 x ML = Rank 6 starting awakened Metaphysical Discipline Focus cap). Players representing null-resonant civilizations, strictly materialist upbringing, or dampened metaphysical attunement may voluntarily reduce their personal Metafocus Level within the Species & Faction TL / ML Choice Bank, gaining +10 CP per -1 ML step completely EXEMPT from the +10 CP Personal Hindrance Cap:",
    "description": "Symmetric Choice-Bank counterpart to Technologically Impaired (Low Tech) (00.02 BASTION CORE FORMULAS & ERRATA ENGINE Section III.4 & 1.01.StartingWealthAndMeta Q-007). Every playable Operator begins on a universal Metafocus Level 3 (ML 3 — Standard Resonance Integration) baseline at 0 CP (2 x ML = Rank 6 starting awakened Metaphysical Discipline Focus cap). Players representing null-resonant civilizations, strictly materialist upbringing, or dampened metaphysical attunement may voluntarily reduce their personal Metafocus Level within the Species & Faction TL / ML Choice Bank, gaining +10 CP per -1 ML step completely EXEMPT from the +10 CP Personal Hindrance Cap:",
    "mechanics": "### Tiers & Effects\n- **10 CP (-1 Metafocus Level — ML 2 Selective):** Reduces starting awakened Metaphysical Discipline Focus Skill ceiling to **Rank 4** (2 x ML 2 across the 12 Focus Skills in 1.07.Metaphysics Q-206 and 1.08.DisciplineFeatures Q-211; *Attune* remains uncapped up to Rank 11 if *Awakened*).\n- **20 CP (-2 Metafocus Level — ML 1 Rare):** Reduces starting awakened Metaphysical Discipline Focus Skill ceiling to **Rank 2** (2 x ML 1); restricts initial shaping to nascent Stage 1 Novice basics if *Awakened*.\n- **30 CP (-3 Metafocus Level — ML 0 Null-Resonant):** Reduces starting awakened Metaphysical Discipline Focus Skill ceiling to **Rank 0** (2 x ML 0); the character cannot purchase *Awakened* or active Discipline Focus ranks at character creation (innate non-Focus species traits function as written in 1.03 SPECIES Q-022; advancing personal ML in play costs **10 AP** per +1 ML step under LAW-24).",
    "mechanic": "### Tiers & Effects\n- **10 CP (-1 Metafocus Level — ML 2 Selective):** Reduces starting awakened Metaphysical Discipline Focus Skill ceiling to **Rank 4** (2 x ML 2 across the 12 Focus Skills in 1.07.Metaphysics Q-206 and 1.08.DisciplineFeatures Q-211; *Attune* remains uncapped up to Rank 11 if *Awakened*).\n- **20 CP (-2 Metafocus Level — ML 1 Rare):** Reduces starting awakened Metaphysical Discipline Focus Skill ceiling to **Rank 2** (2 x ML 1); restricts initial shaping to nascent Stage 1 Novice basics if *Awakened*.\n- **30 CP (-3 Metafocus Level — ML 0 Null-Resonant):** Reduces starting awakened Metaphysical Discipline Focus Skill ceiling to **Rank 0** (2 x ML 0); the character cannot purchase *Awakened* or active Discipline Focus ranks at character creation (innate non-Focus species traits function as written in 1.03 SPECIES Q-022; advancing personal ML in play costs **10 AP** per +1 ML step under LAW-24).",
    "mitigation": "Mundane high-TL technology, cybernetics, and un-awakened skills operate at full efficiency with zero penalty.",
    "buyoff_rule": "Downtime metaphysical attunement study (1.07.Mechanics.Learning Q-191) plus 10 AP per +1 ML step raises personal ML back toward ML 3 (LAW-24 & LAW-34).",
    "rules": "LAW-34 Choice-Bank Exemption: Grants +10 / +20 / +30 CP and is 100% exempt from the +10 CP Personal Hindrance creation cap.\n\n**Field Mitigation:** Mundane high-TL technology, cybernetics, and un-awakened skills operate at full efficiency with zero penalty.\n\n**Permanent Buy-Off (LAW-24):** Downtime metaphysical attunement study (1.07.Mechanics.Learning Q-191) plus 10 AP per +1 ML step raises personal ML back toward ML 3 (LAW-24 & LAW-34).",
    "special_rules": "LAW-34 Choice-Bank Exemption: Grants +10 / +20 / +30 CP and is 100% exempt from the +10 CP Personal Hindrance creation cap.\n\n**Field Mitigation:** Mundane high-TL technology, cybernetics, and un-awakened skills operate at full efficiency with zero penalty.\n\n**Permanent Buy-Off (LAW-24):** Downtime metaphysical attunement study (1.07.Mechanics.Learning Q-191) plus 10 AP per +1 ML step raises personal ML back toward ML 3 (LAW-24 & LAW-34).",
    "severity_tiers": [
      {
        "label": "10 CP (-1 Metafocus Level — ML 2 Selective)",
        "cp": 10,
        "text": "Reduces starting awakened Metaphysical Discipline Focus Skill ceiling to **Rank 4** (2 x ML 2 across the 12 Focus Skills in 1.07.Metaphysics Q-206 and 1.08.DisciplineFeatures Q-211; *Attune* remains uncapped up to Rank 11 if *Awakened*)."
      },
      {
        "label": "20 CP (-2 Metafocus Level — ML 1 Rare)",
        "cp": 20,
        "text": "Reduces starting awakened Metaphysical Discipline Focus Skill ceiling to **Rank 2** (2 x ML 1); restricts initial shaping to nascent Stage 1 Novice basics if *Awakened*."
      },
      {
        "label": "30 CP (-3 Metafocus Level — ML 0 Null-Resonant)",
        "cp": 30,
        "text": "Reduces starting awakened Metaphysical Discipline Focus Skill ceiling to **Rank 0** (2 x ML 0); the character cannot purchase *Awakened* or active Discipline Focus ranks at character creation (innate non-Focus species traits function as written in 1.03 SPECIES Q-022; advancing personal ML in play costs **10 AP** per +1 ML step under LAW-24)."
      }
    ],
    "tier_costs": [
      10,
      20,
      30
    ],
    "keywords": "metaphysically impaired (low meta), hindrance, penalty, mental & psychological, metaphysically, impaired, meta",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Metaphysically Impaired (Low Meta)\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Choice-Bank Hindrance (Cap-Exempt)  \n**CP Granted**: 10 CP / 20 CP / 30 CP (100% Cap-Exempt within the Species & Faction TL / ML Choice Bank per LAW-34)  \n**Classification**: Metaphysical / Choice Bank\n\n## Description\nSymmetric Choice-Bank counterpart to Technologically Impaired (Low Tech) (00.02 BASTION CORE FORMULAS & ERRATA ENGINE Section III.4 & 1.01.StartingWealthAndMeta Q-007). Every playable Operator begins on a universal Metafocus Level 3 (ML 3 — Standard Resonance Integration) baseline at 0 CP (2 x ML = Rank 6 starting awakened Metaphysical Discipline Focus cap). Players representing null-resonant civilizations, strictly materialist upbringing, or dampened metaphysical attunement may voluntarily reduce their personal Metafocus Level within the Species & Faction TL / ML Choice Bank, gaining +10 CP per -1 ML step completely EXEMPT from the +10 CP Personal Hindrance Cap:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **10 CP (-1 Metafocus Level — ML 2 Selective):** Reduces starting awakened Metaphysical Discipline Focus Skill ceiling to **Rank 4** (2 x ML 2 across the 12 Focus Skills in 1.07.Metaphysics Q-206 and 1.08.DisciplineFeatures Q-211; *Attune* remains uncapped up to Rank 11 if *Awakened*).\n- **20 CP (-2 Metafocus Level — ML 1 Rare):** Reduces starting awakened Metaphysical Discipline Focus Skill ceiling to **Rank 2** (2 x ML 1); restricts initial shaping to nascent Stage 1 Novice basics if *Awakened*.\n- **30 CP (-3 Metafocus Level — ML 0 Null-Resonant):** Reduces starting awakened Metaphysical Discipline Focus Skill ceiling to **Rank 0** (2 x ML 0); the character cannot purchase *Awakened* or active Discipline Focus ranks at character creation (innate non-Focus species traits function as written in 1.03 SPECIES Q-022; advancing personal ML in play costs **10 AP** per +1 ML step under LAW-24).\n\n## Special Rules & Buy-Off\nLAW-34 Choice-Bank Exemption: Grants +10 / +20 / +30 CP and is 100% exempt from the +10 CP Personal Hindrance creation cap.\n\n**Field Mitigation:** Mundane high-TL technology, cybernetics, and un-awakened skills operate at full efficiency with zero penalty.\n\n**Permanent Buy-Off (LAW-24):** Downtime metaphysical attunement study (1.07.Mechanics.Learning Q-191) plus 10 AP per +1 ML step raises personal ML back toward ML 3 (LAW-24 & LAW-34).",
    "full_text": "# Metaphysically Impaired (Low Meta)\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Choice-Bank Hindrance (Cap-Exempt)  \n**CP Granted**: 10 CP / 20 CP / 30 CP (100% Cap-Exempt within the Species & Faction TL / ML Choice Bank per LAW-34)  \n**Classification**: Metaphysical / Choice Bank\n\n## Description\nSymmetric Choice-Bank counterpart to Technologically Impaired (Low Tech) (00.02 BASTION CORE FORMULAS & ERRATA ENGINE Section III.4 & 1.01.StartingWealthAndMeta Q-007). Every playable Operator begins on a universal Metafocus Level 3 (ML 3 — Standard Resonance Integration) baseline at 0 CP (2 x ML = Rank 6 starting awakened Metaphysical Discipline Focus cap). Players representing null-resonant civilizations, strictly materialist upbringing, or dampened metaphysical attunement may voluntarily reduce their personal Metafocus Level within the Species & Faction TL / ML Choice Bank, gaining +10 CP per -1 ML step completely EXEMPT from the +10 CP Personal Hindrance Cap:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **10 CP (-1 Metafocus Level — ML 2 Selective):** Reduces starting awakened Metaphysical Discipline Focus Skill ceiling to **Rank 4** (2 x ML 2 across the 12 Focus Skills in 1.07.Metaphysics Q-206 and 1.08.DisciplineFeatures Q-211; *Attune* remains uncapped up to Rank 11 if *Awakened*).\n- **20 CP (-2 Metafocus Level — ML 1 Rare):** Reduces starting awakened Metaphysical Discipline Focus Skill ceiling to **Rank 2** (2 x ML 1); restricts initial shaping to nascent Stage 1 Novice basics if *Awakened*.\n- **30 CP (-3 Metafocus Level — ML 0 Null-Resonant):** Reduces starting awakened Metaphysical Discipline Focus Skill ceiling to **Rank 0** (2 x ML 0); the character cannot purchase *Awakened* or active Discipline Focus ranks at character creation (innate non-Focus species traits function as written in 1.03 SPECIES Q-022; advancing personal ML in play costs **10 AP** per +1 ML step under LAW-24).\n\n## Special Rules & Buy-Off\nLAW-34 Choice-Bank Exemption: Grants +10 / +20 / +30 CP and is 100% exempt from the +10 CP Personal Hindrance creation cap.\n\n**Field Mitigation:** Mundane high-TL technology, cybernetics, and un-awakened skills operate at full efficiency with zero penalty.\n\n**Permanent Buy-Off (LAW-24):** Downtime metaphysical attunement study (1.07.Mechanics.Learning Q-191) plus 10 AP per +1 ML step raises personal ML back toward ML 3 (LAW-24 & LAW-34).",
    "source_doc": "operator/hindrances/1.09.MentalAndPsychological",
    "schema_version": "v6.309",
    "notes": "[Rule] LAW-34 Choice-Bank Exemption: Grants +10 / +20 / +30 CP and is 100% exempt from the +10 CP Personal ...",
    "notesList": [
      "[Rule] LAW-34 Choice-Bank Exemption: Grants +10 / +20 / +30 CP and is 100% exempt from the +10 CP Personal ..."
    ]
  },
  {
    "id": "disadvantage-minority",
    "v6_id": "hindrance_minority",
    "code": "minority",
    "name": "Minority",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Social & Background",
    "sub_category": "Social",
    "classification": "Social & Background",
    "type": "Social & Background",
    "severity": "Multi-Tier (2 / 4 / 6 CP)",
    "cp_label": "2+ CP (2 CP Minor / 4 CP Moderate / 6 CP Severe — Scaled to Campaign Setting)",
    "cp_granted_label": "2+ CP (2 CP Minor / 4 CP Moderate / 6 CP Severe — Scaled to Campaign Setting)",
    "refundCP": 2,
    "refundBP": 2,
    "cp_refund": 2,
    "cp_granted": 2,
    "cp": -2,
    "bp": -2,
    "costs": {
      "cp": -2,
      "bp": -2
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character belongs to a demographic (Species, Creed, Ethnicity, Gender Identity, Sexual Orientation, Offshoot, or Cultural Sect) that is systematically marginalized, distrusted, or oppressed within the campaign's dominant society. This marginalization can manifest as institutional legal oppression, overt street prejudice, or a combination of both.",
    "description": "The character belongs to a demographic (Species, Creed, Ethnicity, Gender Identity, Sexual Orientation, Offshoot, or Cultural Sect) that is systematically marginalized, distrusted, or oppressed within the campaign's dominant society. This marginalization can manifest as institutional legal oppression, overt street prejudice, or a combination of both.",
    "mechanics": "Personal *Minority* counts toward the **+10 CP** Personal Hindrance Cap and may **never double-dip** with an innate Species *Xeno*, *Synthetic*, or *Animal* Stigma already refunded in the character's 1.03 SPECIES Q-022 package (which is 100% cap-exempt and governed by **LAW-31** Bidirectional Stigma Reciprocity and Alien Mind Factor in 1.07.Social.Manipulation Q-204); instead, a player selects *Minority* when playing an otherwise majority/un-stigmatized lineage—or a specific persecuted creed, offshoot, or displaced diaspora—facing systemic discrimination in the active campaign setting:\n  * **Social & Economic Friction:** Incurs a **-2 (2 CP)**, **-4 (4 CP)**, or **-6 (6 CP)** Social Stigma penalty on Social checks with biased officials and populations. Prices for commercial goods, lodging, and services are typically marked up, law enforcement and customs inspections are stricter and overtly suspicious in demeanor, and initial NPC attitudes on the canonical **5-step NPC Attitude Ladder** (*Hostile, Unfriendly, Indifferent, Friendly, Helpful* in Q-204) shift **one step lower** (starting at *Unfriendly* rather than *Indifferent*), potentially leading to refusal of service, difficulty securing employment or permits, restricted access to community districts, or unwarranted legal challenges.",
    "mechanic": "Personal *Minority* counts toward the **+10 CP** Personal Hindrance Cap and may **never double-dip** with an innate Species *Xeno*, *Synthetic*, or *Animal* Stigma already refunded in the character's 1.03 SPECIES Q-022 package (which is 100% cap-exempt and governed by **LAW-31** Bidirectional Stigma Reciprocity and Alien Mind Factor in 1.07.Social.Manipulation Q-204); instead, a player selects *Minority* when playing an otherwise majority/un-stigmatized lineage—or a specific persecuted creed, offshoot, or displaced diaspora—facing systemic discrimination in the active campaign setting:\n  * **Social & Economic Friction:** Incurs a **-2 (2 CP)**, **-4 (4 CP)**, or **-6 (6 CP)** Social Stigma penalty on Social checks with biased officials and populations. Prices for commercial goods, lodging, and services are typically marked up, law enforcement and customs inspections are stricter and overtly suspicious in demeanor, and initial NPC attitudes on the canonical **5-step NPC Attitude Ladder** (*Hostile, Unfriendly, Indifferent, Friendly, Helpful* in Q-204) shift **one step lower** (starting at *Unfriendly* rather than *Indifferent*), potentially leading to refusal of service, difficulty securing employment or permits, restricted access to community districts, or unwarranted legal challenges.",
    "mitigation": "Operating through local brokers (Contacts in [Q-212]), cosmopolitan enclaves, or Benefit (Status / Diplomatic Immunity).",
    "buyoff_rule": "Relocating permanently to an egalitarian sector, securing legal emancipation/status reform, and spending 2, 4, or 6 AP buys off personal Minority (innate [1.03 SPECIES] Stigmas remain governed by LAW-31).",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Operating through local brokers (Contacts in [Q-212]), cosmopolitan enclaves, or Benefit (Status / Diplomatic Immunity).\n\n**Permanent Buy-Off (LAW-24):** Relocating permanently to an egalitarian sector, securing legal emancipation/status reform, and spending 2, 4, or 6 AP buys off personal Minority (innate [1.03 SPECIES] Stigmas remain governed by LAW-31).",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Operating through local brokers (Contacts in [Q-212]), cosmopolitan enclaves, or Benefit (Status / Diplomatic Immunity).\n\n**Permanent Buy-Off (LAW-24):** Relocating permanently to an egalitarian sector, securing legal emancipation/status reform, and spending 2, 4, or 6 AP buys off personal Minority (innate [1.03 SPECIES] Stigmas remain governed by LAW-31).",
    "severity_tiers": [],
    "tier_costs": [
      2,
      4,
      6
    ],
    "keywords": "minority, hindrance, penalty, general, belonging, oppressed",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Cosmopolitan enclaves",
        "type": "skill",
        "value": -212,
        "mode": "penalty",
        "description": "-212 to Cosmopolitan enclaves"
      },
      {
        "target": "Benefit Status",
        "type": "skill",
        "value": -212,
        "mode": "penalty",
        "description": "-212 to Benefit Status"
      },
      {
        "target": "Diplomatic Immunity",
        "type": "skill",
        "value": -212,
        "mode": "penalty",
        "description": "-212 to Diplomatic Immunity"
      }
    ],
    "body": "# Minority\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 2+ CP (2 CP Minor / 4 CP Moderate / 6 CP Severe — Scaled to Campaign Setting)  \n**Classification**: Social\n\n## Description\nThe character belongs to a demographic (Species, Creed, Ethnicity, Gender Identity, Sexual Orientation, Offshoot, or Cultural Sect) that is systematically marginalized, distrusted, or oppressed within the campaign's dominant society. This marginalization can manifest as institutional legal oppression, overt street prejudice, or a combination of both.\n\n## Mechanics & Severity\nPersonal *Minority* counts toward the **+10 CP** Personal Hindrance Cap and may **never double-dip** with an innate Species *Xeno*, *Synthetic*, or *Animal* Stigma already refunded in the character's 1.03 SPECIES Q-022 package (which is 100% cap-exempt and governed by **LAW-31** Bidirectional Stigma Reciprocity and Alien Mind Factor in 1.07.Social.Manipulation Q-204); instead, a player selects *Minority* when playing an otherwise majority/un-stigmatized lineage—or a specific persecuted creed, offshoot, or displaced diaspora—facing systemic discrimination in the active campaign setting:\n  * **Social & Economic Friction:** Incurs a **-2 (2 CP)**, **-4 (4 CP)**, or **-6 (6 CP)** Social Stigma penalty on Social checks with biased officials and populations. Prices for commercial goods, lodging, and services are typically marked up, law enforcement and customs inspections are stricter and overtly suspicious in demeanor, and initial NPC attitudes on the canonical **5-step NPC Attitude Ladder** (*Hostile, Unfriendly, Indifferent, Friendly, Helpful* in Q-204) shift **one step lower** (starting at *Unfriendly* rather than *Indifferent*), potentially leading to refusal of service, difficulty securing employment or permits, restricted access to community districts, or unwarranted legal challenges.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Operating through local brokers (Contacts in [Q-212]), cosmopolitan enclaves, or Benefit (Status / Diplomatic Immunity).\n\n**Permanent Buy-Off (LAW-24):** Relocating permanently to an egalitarian sector, securing legal emancipation/status reform, and spending 2, 4, or 6 AP buys off personal Minority (innate [1.03 SPECIES] Stigmas remain governed by LAW-31).",
    "full_text": "# Minority\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 2+ CP (2 CP Minor / 4 CP Moderate / 6 CP Severe — Scaled to Campaign Setting)  \n**Classification**: Social\n\n## Description\nThe character belongs to a demographic (Species, Creed, Ethnicity, Gender Identity, Sexual Orientation, Offshoot, or Cultural Sect) that is systematically marginalized, distrusted, or oppressed within the campaign's dominant society. This marginalization can manifest as institutional legal oppression, overt street prejudice, or a combination of both.\n\n## Mechanics & Severity\nPersonal *Minority* counts toward the **+10 CP** Personal Hindrance Cap and may **never double-dip** with an innate Species *Xeno*, *Synthetic*, or *Animal* Stigma already refunded in the character's 1.03 SPECIES Q-022 package (which is 100% cap-exempt and governed by **LAW-31** Bidirectional Stigma Reciprocity and Alien Mind Factor in 1.07.Social.Manipulation Q-204); instead, a player selects *Minority* when playing an otherwise majority/un-stigmatized lineage—or a specific persecuted creed, offshoot, or displaced diaspora—facing systemic discrimination in the active campaign setting:\n  * **Social & Economic Friction:** Incurs a **-2 (2 CP)**, **-4 (4 CP)**, or **-6 (6 CP)** Social Stigma penalty on Social checks with biased officials and populations. Prices for commercial goods, lodging, and services are typically marked up, law enforcement and customs inspections are stricter and overtly suspicious in demeanor, and initial NPC attitudes on the canonical **5-step NPC Attitude Ladder** (*Hostile, Unfriendly, Indifferent, Friendly, Helpful* in Q-204) shift **one step lower** (starting at *Unfriendly* rather than *Indifferent*), potentially leading to refusal of service, difficulty securing employment or permits, restricted access to community districts, or unwarranted legal challenges.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Operating through local brokers (Contacts in [Q-212]), cosmopolitan enclaves, or Benefit (Status / Diplomatic Immunity).\n\n**Permanent Buy-Off (LAW-24):** Relocating permanently to an egalitarian sector, securing legal emancipation/status reform, and spending 2, 4, or 6 AP buys off personal Minority (innate [1.03 SPECIES] Stigmas remain governed by LAW-31).",
    "source_doc": "operator/hindrances/1.09.SocialAndBackground",
    "schema_version": "v6.309",
    "notes": "[Penalty] -212 to Cosmopolitan enclaves\n[Penalty] -212 to Benefit Status\n[Penalty] -212 to Diplomatic Immunity\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Penalty] -212 to Cosmopolitan enclaves",
      "[Penalty] -212 to Benefit Status",
      "[Penalty] -212 to Diplomatic Immunity",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-mute",
    "v6_id": "hindrance_mute",
    "code": "mute",
    "name": "Mute",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Physical",
    "sub_category": "Physical",
    "classification": "Physical",
    "type": "Physical",
    "severity": "Fixed (2 CP)",
    "cp_label": "2 CP",
    "cp_granted_label": "2 CP",
    "refundCP": 2,
    "refundBP": 2,
    "cp_refund": 2,
    "cp_granted": 2,
    "cp": -2,
    "bp": -2,
    "costs": {
      "cp": -2,
      "bp": -2
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "Due to vocal-cord trauma, congenital aphonia, species anatomy, or neural disconnection, the character cannot produce spoken vocalizations.",
    "description": "Due to vocal-cord trauma, congenital aphonia, species anatomy, or neural disconnection, the character cannot produce spoken vocalizations.",
    "mechanics": "The character cannot perform Metaphysic Invocations requiring **Vocal** components (1.07.Metaphysics Q-206; silent Mental and Psionic powers lacking Vocal components operate normally), cannot issue spoken battlefield commands over standard audio comms, and must rely on sign language, written or digital text transmission (typing a message on a wrist datapad during active combat requires one free hand and consumes an action along the **LAW-45** 7-action successive line), synthetic text-to-speech pads, or **Telepathy** (1.08.SpecialFeatures Q-217) to communicate with allies and NPCs.",
    "mechanic": "The character cannot perform Metaphysic Invocations requiring **Vocal** components (1.07.Metaphysics Q-206; silent Mental and Psionic powers lacking Vocal components operate normally), cannot issue spoken battlefield commands over standard audio comms, and must rely on sign language, written or digital text transmission (typing a message on a wrist datapad during active combat requires one free hand and consumes an action along the **LAW-45** 7-action successive line), synthetic text-to-speech pads, or **Telepathy** (1.08.SpecialFeatures Q-217) to communicate with allies and NPCs.",
    "mitigation": "Line-of-sight tactical hand-signaling or one-handed wrist-datapad text entry (consumes an action on the LAW-45 7-action successive line during combat).",
    "buyoff_rule": "Telepathy (3 CP Special Feature in Q-217, 100–500 ft [30–150 m] mental speech to aware, willing minds) enables silent mental communication with teammates, though Vocal Invocation components (Q-206) remain barred unless vocal synthesis/regeneration is bought off (EUFT Cr/WS + 2 AP per LAW-13).",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Line-of-sight tactical hand-signaling or one-handed wrist-datapad text entry (consumes an action on the LAW-45 7-action successive line during combat).\n\n**Permanent Buy-Off (LAW-24):** Telepathy (3 CP Special Feature in Q-217, 100–500 ft [30–150 m] mental speech to aware, willing minds) enables silent mental communication with teammates, though Vocal Invocation components (Q-206) remain barred unless vocal synthesis/regeneration is bought off (EUFT Cr/WS + 2 AP per LAW-13).",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Line-of-sight tactical hand-signaling or one-handed wrist-datapad text entry (consumes an action on the LAW-45 7-action successive line during combat).\n\n**Permanent Buy-Off (LAW-24):** Telepathy (3 CP Special Feature in Q-217, 100–500 ft [30–150 m] mental speech to aware, willing minds) enables silent mental communication with teammates, though Vocal Invocation components (Q-206) remain barred unless vocal synthesis/regeneration is bought off (EUFT Cr/WS + 2 AP per LAW-13).",
    "severity_tiers": [],
    "tier_costs": [
      2
    ],
    "keywords": "mute, hindrance, penalty, general, lacking, biological",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "Communicate with allies",
        "type": "skill",
        "value": -217,
        "mode": "penalty",
        "description": "-217 to Communicate with allies"
      },
      {
        "target": "NPCs",
        "type": "skill",
        "value": -217,
        "mode": "penalty",
        "description": "-217 to NPCs"
      }
    ],
    "body": "# Mute\n\n**Category**: Hindrances & Disadvantages (Physical)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 2 CP  \n**Classification**: Physical\n\n## Description\nDue to vocal-cord trauma, congenital aphonia, species anatomy, or neural disconnection, the character cannot produce spoken vocalizations.\n\n## Mechanics & Severity\nThe character cannot perform Metaphysic Invocations requiring **Vocal** components (1.07.Metaphysics Q-206; silent Mental and Psionic powers lacking Vocal components operate normally), cannot issue spoken battlefield commands over standard audio comms, and must rely on sign language, written or digital text transmission (typing a message on a wrist datapad during active combat requires one free hand and consumes an action along the **LAW-45** 7-action successive line), synthetic text-to-speech pads, or **Telepathy** (1.08.SpecialFeatures Q-217) to communicate with allies and NPCs.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Line-of-sight tactical hand-signaling or one-handed wrist-datapad text entry (consumes an action on the LAW-45 7-action successive line during combat).\n\n**Permanent Buy-Off (LAW-24):** Telepathy (3 CP Special Feature in Q-217, 100–500 ft [30–150 m] mental speech to aware, willing minds) enables silent mental communication with teammates, though Vocal Invocation components (Q-206) remain barred unless vocal synthesis/regeneration is bought off (EUFT Cr/WS + 2 AP per LAW-13).",
    "full_text": "# Mute\n\n**Category**: Hindrances & Disadvantages (Physical)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 2 CP  \n**Classification**: Physical\n\n## Description\nDue to vocal-cord trauma, congenital aphonia, species anatomy, or neural disconnection, the character cannot produce spoken vocalizations.\n\n## Mechanics & Severity\nThe character cannot perform Metaphysic Invocations requiring **Vocal** components (1.07.Metaphysics Q-206; silent Mental and Psionic powers lacking Vocal components operate normally), cannot issue spoken battlefield commands over standard audio comms, and must rely on sign language, written or digital text transmission (typing a message on a wrist datapad during active combat requires one free hand and consumes an action along the **LAW-45** 7-action successive line), synthetic text-to-speech pads, or **Telepathy** (1.08.SpecialFeatures Q-217) to communicate with allies and NPCs.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Line-of-sight tactical hand-signaling or one-handed wrist-datapad text entry (consumes an action on the LAW-45 7-action successive line during combat).\n\n**Permanent Buy-Off (LAW-24):** Telepathy (3 CP Special Feature in Q-217, 100–500 ft [30–150 m] mental speech to aware, willing minds) enables silent mental communication with teammates, though Vocal Invocation components (Q-206) remain barred unless vocal synthesis/regeneration is bought off (EUFT Cr/WS + 2 AP per LAW-13).",
    "source_doc": "operator/hindrances/1.09.Physical",
    "schema_version": "v6.309",
    "notes": "[Penalty] -217 to Communicate with allies\n[Penalty] -217 to NPCs\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Penalty] -217 to Communicate with allies",
      "[Penalty] -217 to NPCs",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-species-negative-energy-affinity",
    "code": "negative-energy-affinity",
    "name": "Negative Energy Affinity",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "domain": "Species Trait",
    "sub_category": "Meta",
    "classification": "Meta",
    "type": "Meta",
    "severity": "Fixed (4 CP Species Flaw)",
    "cp_label": "4 CP",
    "cp_granted_label": "4 CP",
    "refundCP": 4,
    "refundBP": 4,
    "cp_refund": 4,
    "cp_granted": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "cap_exempt": true,
    "prerequisite": "None",
    "desc": "Alive, but harmed by positive/healed by negative energy (like undead).",
    "description": "Alive, but harmed by positive/healed by negative energy (like undead).",
    "mechanics": "Though biologically alive, the creature's metaphysical matrix reacts inversely to life force energies: positive/radiant healing spells and standard medical nanites cause damage instead of healing, while negative/entropic/necrotic energy effects restore Health and Vitality.",
    "mechanic": "Though biologically alive, the creature's metaphysical matrix reacts inversely to life force energies: positive/radiant healing spells and standard medical nanites cause damage instead of healing, while negative/entropic/necrotic energy effects restore Health and Vitality.",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package offset.",
    "special_rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package offset.",
    "keywords": "negative energy affinity, hindrance, penalty, meta, harmed, positive/healed",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Negative Energy Affinity\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Meta  \n\n## Description\nAlive, but harmed by positive/healed by negative energy (like undead).\n\n## Mechanics & Severity\nThough biologically alive, the creature's metaphysical matrix reacts inversely to life force energies: positive/radiant healing spells and standard medical nanites cause damage instead of healing, while negative/entropic/necrotic energy effects restore Health and Vitality.",
    "full_text": "# Negative Energy Affinity\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Meta  \n\n## Description\nAlive, but harmed by positive/healed by negative energy (like undead).\n\n## Mechanics & Severity\nThough biologically alive, the creature's metaphysical matrix reacts inversely to life force energies: positive/radiant healing spells and standard medical nanites cause damage instead of healing, while negative/entropic/necrotic energy effects restore Health and Vitality.",
    "notes": "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package o...",
    "notesList": [
      "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package o..."
    ]
  },
  {
    "id": "disadvantage-nightmares",
    "v6_id": "hindrance_nightmares",
    "code": "nightmares",
    "name": "Nightmares",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Mental & Psychological",
    "sub_category": "Mental",
    "classification": "Mental & Psychological",
    "type": "Mental & Psychological",
    "severity": "Fixed (2 CP)",
    "cp_label": "2 CP",
    "cp_granted_label": "2 CP",
    "refundCP": 2,
    "refundBP": 2,
    "cp_refund": 2,
    "cp_granted": 2,
    "cp": -2,
    "bp": -2,
    "costs": {
      "cp": -2,
      "bp": -2
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character is plagued by vivid, horrific, recurring night-terrors or psychic trauma flashbacks whenever they rest.",
    "description": "The character is plagued by vivid, horrific, recurring night-terrors or psychic trauma flashbacks whenever they rest.",
    "mechanics": "Every time the character takes their **1/24-hour Full Rest** (1.01.RestAndDying Q-013)—or their 4-hour recuperative trance if possessing *Sleepless* (1.08.SpecialFeatures Q-217)—roll **1d10**. On a natural result of **1** (10 percent probability), a cycle of unrelenting terror prevents recovery: the character gains **zero mechanical benefit from the rest** (recovering 0 Vitality, 0 Health, and 0 Essence from that Full Rest) and begins the following day **Fatigued (-2 penalty to all actions)** (3.00.StatusEffects). Spending **1 KP** on *\"Shake it Off\"* (1.01.Karma Q-011) clears the *Fatigued* condition during the day, though unrecovered Health must wait for the next eligible 24-hour Full Rest window.",
    "mechanic": "Every time the character takes their **1/24-hour Full Rest** (1.01.RestAndDying Q-013)—or their 4-hour recuperative trance if possessing *Sleepless* (1.08.SpecialFeatures Q-217)—roll **1d10**. On a natural result of **1** (10 percent probability), a cycle of unrelenting terror prevents recovery: the character gains **zero mechanical benefit from the rest** (recovering 0 Vitality, 0 Health, and 0 Essence from that Full Rest) and begins the following day **Fatigued (-2 penalty to all actions)** (3.00.StatusEffects). Spending **1 KP** on *\"Shake it Off\"* (1.01.Karma Q-011) clears the *Fatigued* condition during the day, though unrecovered Health must wait for the next eligible 24-hour Full Rest window.",
    "mitigation": "1 KP \"Shake it Off\" clears the next-day Fatigued (-2) state; 1 KP \"Second Wind\" restores 10 + STA Vitality (missed Health awaits next Full Rest).",
    "buyoff_rule": "Resolving the haunting trauma, curse, or psychic link in play plus 2 AP permanently removes Nightmares.",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** 1 KP \"Shake it Off\" clears the next-day Fatigued (-2) state; 1 KP \"Second Wind\" restores 10 + STA Vitality (missed Health awaits next Full Rest).\n\n**Permanent Buy-Off (LAW-24):** Resolving the haunting trauma, curse, or psychic link in play plus 2 AP permanently removes Nightmares.",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** 1 KP \"Shake it Off\" clears the next-day Fatigued (-2) state; 1 KP \"Second Wind\" restores 10 + STA Vitality (missed Health awaits next Full Rest).\n\n**Permanent Buy-Off (LAW-24):** Resolving the haunting trauma, curse, or psychic link in play plus 2 AP permanently removes Nightmares.",
    "severity_tiers": [],
    "tier_costs": [
      2
    ],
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
    "body": "# Nightmares\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 2 CP  \n**Classification**: Mental\n\n## Description\nThe character is plagued by vivid, horrific, recurring night-terrors or psychic trauma flashbacks whenever they rest.\n\n## Mechanics & Severity\nEvery time the character takes their **1/24-hour Full Rest** (1.01.RestAndDying Q-013)—or their 4-hour recuperative trance if possessing *Sleepless* (1.08.SpecialFeatures Q-217)—roll **1d10**. On a natural result of **1** (10 percent probability), a cycle of unrelenting terror prevents recovery: the character gains **zero mechanical benefit from the rest** (recovering 0 Vitality, 0 Health, and 0 Essence from that Full Rest) and begins the following day **Fatigued (-2 penalty to all actions)** (3.00.StatusEffects). Spending **1 KP** on *\"Shake it Off\"* (1.01.Karma Q-011) clears the *Fatigued* condition during the day, though unrecovered Health must wait for the next eligible 24-hour Full Rest window.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** 1 KP \"Shake it Off\" clears the next-day Fatigued (-2) state; 1 KP \"Second Wind\" restores 10 + STA Vitality (missed Health awaits next Full Rest).\n\n**Permanent Buy-Off (LAW-24):** Resolving the haunting trauma, curse, or psychic link in play plus 2 AP permanently removes Nightmares.",
    "full_text": "# Nightmares\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 2 CP  \n**Classification**: Mental\n\n## Description\nThe character is plagued by vivid, horrific, recurring night-terrors or psychic trauma flashbacks whenever they rest.\n\n## Mechanics & Severity\nEvery time the character takes their **1/24-hour Full Rest** (1.01.RestAndDying Q-013)—or their 4-hour recuperative trance if possessing *Sleepless* (1.08.SpecialFeatures Q-217)—roll **1d10**. On a natural result of **1** (10 percent probability), a cycle of unrelenting terror prevents recovery: the character gains **zero mechanical benefit from the rest** (recovering 0 Vitality, 0 Health, and 0 Essence from that Full Rest) and begins the following day **Fatigued (-2 penalty to all actions)** (3.00.StatusEffects). Spending **1 KP** on *\"Shake it Off\"* (1.01.Karma Q-011) clears the *Fatigued* condition during the day, though unrecovered Health must wait for the next eligible 24-hour Full Rest window.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** 1 KP \"Shake it Off\" clears the next-day Fatigued (-2) state; 1 KP \"Second Wind\" restores 10 + STA Vitality (missed Health awaits next Full Rest).\n\n**Permanent Buy-Off (LAW-24):** Resolving the haunting trauma, curse, or psychic link in play plus 2 AP permanently removes Nightmares.",
    "source_doc": "operator/hindrances/1.09.MentalAndPsychological",
    "schema_version": "v6.309",
    "notes": "[Penalty] Inflicts Fatigued condition (-2 to all actions)\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Penalty] Inflicts Fatigued condition (-2 to all actions)",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-obligation",
    "v6_id": "hindrance_obligation",
    "code": "obligation",
    "name": "Obligation",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Social & Background",
    "sub_category": "Social / Background",
    "classification": "Social & Background",
    "type": "Social & Background",
    "severity": "Multi-Tier (3 / 6 / 9 CP)",
    "cp_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)",
    "cp_granted_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)",
    "refundCP": 3,
    "refundBP": 3,
    "cp_refund": 3,
    "cp_granted": 3,
    "cp": -3,
    "bp": -3,
    "costs": {
      "cp": -3,
      "bp": -3
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character owes binding duty, military reserve service, feudal fealty, or recurring tithes to an organization, noble house, corporate directorate, or metaphysical patron (1.04 FACTIONS Q-117 & 1.06 OCCUPATIONS Q-172):",
    "description": "The character owes binding duty, military reserve service, feudal fealty, or recurring tithes to an organization, noble house, corporate directorate, or metaphysical patron (1.04 FACTIONS Q-117 & 1.06 OCCUPATIONS Q-172):",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP):** Mandatory weekly intelligence report-ins, reserve muster drills, or modest guild/fraternity dues.\n- **Moderate (6 CP):** Must execute assigned operational missions on command when summoned, or remit **25 percent of all liquid earnings** to the patron organization.\n- **Major (9 CP):** Total indentured servitude, legal thralldom, or sworn avatar status; the character owns nothing of major value independently—everything they carry or earn ultimately belongs to their patron.",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP):** Mandatory weekly intelligence report-ins, reserve muster drills, or modest guild/fraternity dues.\n- **Moderate (6 CP):** Must execute assigned operational missions on command when summoned, or remit **25 percent of all liquid earnings** to the patron organization.\n- **Major (9 CP):** Total indentured servitude, legal thralldom, or sworn avatar status; the character owns nothing of major value independently—everything they carry or earn ultimately belongs to their patron.",
    "mitigation": "Negotiating mission extensions or remitting the 25 percent Moderate liquid tithe promptly avoids patron enforcement penalties.",
    "buyoff_rule": "Fulfilling the indenture contract, buying out the charter in EUFT Credits, or overthrowing the patron plus 3, 6, or 9 AP discharges Obligation.",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Negotiating mission extensions or remitting the 25 percent Moderate liquid tithe promptly avoids patron enforcement penalties.\n\n**Permanent Buy-Off (LAW-24):** Fulfilling the indenture contract, buying out the charter in EUFT Credits, or overthrowing the patron plus 3, 6, or 9 AP discharges Obligation.",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Negotiating mission extensions or remitting the 25 percent Moderate liquid tithe promptly avoids patron enforcement penalties.\n\n**Permanent Buy-Off (LAW-24):** Fulfilling the indenture contract, buying out the charter in EUFT Credits, or overthrowing the patron plus 3, 6, or 9 AP discharges Obligation.",
    "severity_tiers": [
      {
        "label": "Minor (3 CP)",
        "cp": 3,
        "text": "Mandatory weekly intelligence report-ins, reserve muster drills, or modest guild/fraternity dues."
      },
      {
        "label": "Moderate (6 CP)",
        "cp": 6,
        "text": "Must execute assigned operational missions on command when summoned, or remit **25 percent of all liquid earnings** to the patron organization."
      },
      {
        "label": "Major (9 CP)",
        "cp": 9,
        "text": "Total indentured servitude, legal thralldom, or sworn avatar status; the character owns nothing of major value independently—everything they carry or earn ultimately belongs to their patron."
      }
    ],
    "tier_costs": [
      3,
      6,
      9
    ],
    "keywords": "obligation, hindrance, penalty, general, contractual, feudal",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "CP solely in tragic campaigns",
        "type": "skill",
        "value": 15,
        "mode": "inherent",
        "description": "+15 to CP solely in tragic campaigns"
      }
    ],
    "body": "# Obligation\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  \n**Classification**: Social / Background\n\n## Description\nThe character owes binding duty, military reserve service, feudal fealty, or recurring tithes to an organization, noble house, corporate directorate, or metaphysical patron (1.04 FACTIONS Q-117 & 1.06 OCCUPATIONS Q-172):\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP):** Mandatory weekly intelligence report-ins, reserve muster drills, or modest guild/fraternity dues.\n- **Moderate (6 CP):** Must execute assigned operational missions on command when summoned, or remit **25 percent of all liquid earnings** to the patron organization.\n- **Major (9 CP):** Total indentured servitude, legal thralldom, or sworn avatar status; the character owns nothing of major value independently—everything they carry or earn ultimately belongs to their patron.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Negotiating mission extensions or remitting the 25 percent Moderate liquid tithe promptly avoids patron enforcement penalties.\n\n**Permanent Buy-Off (LAW-24):** Fulfilling the indenture contract, buying out the charter in EUFT Credits, or overthrowing the patron plus 3, 6, or 9 AP discharges Obligation.",
    "full_text": "# Obligation\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  \n**Classification**: Social / Background\n\n## Description\nThe character owes binding duty, military reserve service, feudal fealty, or recurring tithes to an organization, noble house, corporate directorate, or metaphysical patron (1.04 FACTIONS Q-117 & 1.06 OCCUPATIONS Q-172):\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP):** Mandatory weekly intelligence report-ins, reserve muster drills, or modest guild/fraternity dues.\n- **Moderate (6 CP):** Must execute assigned operational missions on command when summoned, or remit **25 percent of all liquid earnings** to the patron organization.\n- **Major (9 CP):** Total indentured servitude, legal thralldom, or sworn avatar status; the character owns nothing of major value independently—everything they carry or earn ultimately belongs to their patron.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Negotiating mission extensions or remitting the 25 percent Moderate liquid tithe promptly avoids patron enforcement penalties.\n\n**Permanent Buy-Off (LAW-24):** Fulfilling the indenture contract, buying out the charter in EUFT Credits, or overthrowing the patron plus 3, 6, or 9 AP discharges Obligation.",
    "source_doc": "operator/hindrances/1.09.SocialAndBackground",
    "schema_version": "v6.309",
    "notes": "[Modifier] +15 to CP solely in tragic campaigns\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Modifier] +15 to CP solely in tragic campaigns",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-obsession",
    "code": "obsession",
    "name": "Obsession",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "domain": "General",
    "sub_category": "General",
    "classification": "General",
    "type": "General",
    "severity": "Fixed (1 CP)",
    "cp_label": "1 CP",
    "cp_granted_label": "1 CP",
    "refundCP": 1,
    "refundBP": 1,
    "cp_refund": 1,
    "cp_granted": 1,
    "cp": -1,
    "bp": -1,
    "costs": {
      "cp": -1,
      "bp": -1
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "An all-consuming fixation on a goal, mystery, person, or ideal that overrides caution.",
    "description": "An all-consuming fixation on a goal, mystery, person, or ideal that overrides caution.",
    "mechanics": "### Tiers & Effects\n- **Minor (1 CP)**: Persistent preoccupation.\n- **Moderate (2 CP)**: Requires a Will Save (DC 15) to ignore a lead related to the obsession.\n- **Major (3 CP)**: Consuming monomania; prioritizes the obsession over personal survival.",
    "mechanic": "### Tiers & Effects\n- **Minor (1 CP)**: Persistent preoccupation.\n- **Moderate (2 CP)**: Requires a Will Save (DC 15) to ignore a lead related to the obsession.\n- **Major (3 CP)**: Consuming monomania; prioritizes the obsession over personal survival.",
    "mitigation": "",
    "buyoff_rule": "",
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
    "body": "# Obsession\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Psychological\n\n## Description\nAn all-consuming fixation on a goal, mystery, person, or ideal that overrides caution.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Persistent preoccupation.\n- **Moderate (2 CP)**: Requires a Will Save (DC 15) to ignore a lead related to the obsession.\n- **Major (3 CP)**: Consuming monomania; prioritizes the obsession over personal survival.",
    "full_text": "# Obsession\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Psychological\n\n## Description\nAn all-consuming fixation on a goal, mystery, person, or ideal that overrides caution.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Persistent preoccupation.\n- **Moderate (2 CP)**: Requires a Will Save (DC 15) to ignore a lead related to the obsession.\n- **Major (3 CP)**: Consuming monomania; prioritizes the obsession over personal survival."
  },
  {
    "id": "disadvantage-phobia",
    "code": "phobia",
    "name": "Phobia",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "domain": "General",
    "sub_category": "General",
    "classification": "General",
    "type": "General",
    "severity": "Fixed (1 CP)",
    "cp_label": "1 CP",
    "cp_granted_label": "1 CP",
    "refundCP": 1,
    "refundBP": 1,
    "cp_refund": 1,
    "cp_granted": 1,
    "cp": -1,
    "bp": -1,
    "costs": {
      "cp": -1,
      "bp": -1
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "An irrational, visceral terror of a specific stimulus, environment, or creature type.",
    "description": "An irrational, visceral terror of a specific stimulus, environment, or creature type.",
    "mechanics": "### Tiers & Effects\n- **Minor (1 CP)**: Unsettled (`-1` to checks in presence of trigger).\n- **Moderate (2 CP)**: Shaken (`-2` to checks; Will Save DC 15 to approach).\n- **Major (3 CP)**: Panicked (Will Save DC 18 or flee/freeze when confronted with trigger).",
    "mechanic": "### Tiers & Effects\n- **Minor (1 CP)**: Unsettled (`-1` to checks in presence of trigger).\n- **Moderate (2 CP)**: Shaken (`-2` to checks; Will Save DC 15 to approach).\n- **Major (3 CP)**: Panicked (Will Save DC 18 or flee/freeze when confronted with trigger).",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "special_rules": "Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
    "tier_costs": [
      1,
      2,
      3
    ],
    "notes": "[Penalty] -1 to Checks in presence of trigger\n[Rule] Hindrance: Grants 1 / 2 / 3 CP refund upon selection.",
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
    "body": "# Phobia\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Psychological\n\n## Description\nAn irrational, visceral terror of a specific stimulus, environment, or creature type.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Unsettled (`-1` to checks in presence of trigger).\n- **Moderate (2 CP)**: Shaken (`-2` to checks; Will Save DC 15 to approach).\n- **Major (3 CP)**: Panicked (Will Save DC 18 or flee/freeze when confronted with trigger).",
    "full_text": "# Phobia\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Psychological\n\n## Description\nAn irrational, visceral terror of a specific stimulus, environment, or creature type.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Unsettled (`-1` to checks in presence of trigger).\n- **Moderate (2 CP)**: Shaken (`-2` to checks; Will Save DC 15 to approach).\n- **Major (3 CP)**: Panicked (Will Save DC 18 or flee/freeze when confronted with trigger)."
  },
  {
    "id": "disadvantage-species-ponderous",
    "code": "ponderous",
    "name": "Ponderous (Disadvantage)",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "domain": "Species Trait",
    "sub_category": "Movement",
    "classification": "Movement",
    "type": "Movement",
    "severity": "Fixed (4 CP Species Flaw)",
    "cp_label": "4 CP",
    "cp_granted_label": "4 CP",
    "refundCP": 4,
    "refundBP": 4,
    "cp_refund": 4,
    "cp_granted": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "cap_exempt": true,
    "prerequisite": "None",
    "desc": "Base Speed -20 feet. (BP Gain) *",
    "description": "Base Speed -20 feet. (BP Gain) *",
    "mechanics": "The species suffers a -20 foot penalty to their base ground movement speed (reducing standard 30 ft speed to 10 ft). Note: A species may only select one base speed modifier trait.",
    "mechanic": "The species suffers a -20 foot penalty to their base ground movement speed (reducing standard 30 ft speed to 10 ft). Note: A species may only select one base speed modifier trait.",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package offset.",
    "special_rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package offset.",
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
    "full_text": "# Ponderous (Disadvantage)\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Movement  \n\n## Description\nBase Speed -20 feet. (CP Gain) *\n\n## Mechanics & Severity\nThe species suffers a -20 foot penalty to their base ground movement speed (reducing standard 30 ft speed to 10 ft). Note: A species may only select one base speed modifier trait.",
    "notes": "[Penalty] -20 to Feet\n[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package o...",
    "notesList": [
      "[Penalty] -20 to Feet",
      "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package o..."
    ]
  },
  {
    "id": "disadvantage-poor",
    "v6_id": "hindrance_poor",
    "code": "poor",
    "name": "Poor",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Social & Background",
    "sub_category": "Resource",
    "classification": "Social & Background",
    "type": "Social & Background",
    "severity": "Multi-Tier (3 / 6 / 9 CP)",
    "cp_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)",
    "cp_granted_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)",
    "refundCP": 3,
    "refundBP": 3,
    "cp_refund": 3,
    "cp_granted": 3,
    "cp": -3,
    "bp": -3,
    "costs": {
      "cp": -3,
      "bp": -3
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character enters play with significantly diminished financial leverage, worn kit, or crushing financial baggage (1.01.StartingWealthAndMeta Q-007, 2.00 ECONOMATRIX, & 2.00.WealthAndLiquidity). Subtract the selected tier directly from the character's Composite Starting Wealth Score (Occupation Base WS + Faction WS + Origin WS + Practiced Vocation Stage Bonus [+1 to +6 WS per LAW-15] + Trait Modifiers [max +2 WS per LAW-04]; Poor does not stack with the standalone EUFT WS 0 Indebted [-5 CP] tier in 00.02 Section III.3):",
    "description": "The character enters play with significantly diminished financial leverage, worn kit, or crushing financial baggage (1.01.StartingWealthAndMeta Q-007, 2.00 ECONOMATRIX, & 2.00.WealthAndLiquidity). Subtract the selected tier directly from the character's Composite Starting Wealth Score (Occupation Base WS + Faction WS + Origin WS + Practiced Vocation Stage Bonus [+1 to +6 WS per LAW-15] + Trait Modifiers [max +2 WS per LAW-04]; Poor does not stack with the standalone EUFT WS 0 Indebted [-5 CP] tier in 00.02 Section III.3):",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP):** Apply **-4 to Starting Wealth Score (WS)**. Starts with worn, basic second-hand gear only.\n- **Moderate (6 CP):** Apply **-8 to Starting Wealth Score (WS)**. Impoverished; starts with practically nothing beyond the clothes on their back and minimal personal effects.\n- **Major (9 CP):** Apply **-12 to Starting Wealth Score (WS)**. Whenever *Poor* reduces total Wealth Score to **0 or negative**, Auto-Buy purchasing power drops to **0 Cr** and negative WS denotes active **Debt** to dangerous creditors, syndicate collectors, or loan sharks—meaning any liquid income or salvage shares earned in play are immediately garnished until both the EUFT Credit principal (Value[Target Restored WS]) and the **3, 6, or 9 AP** Hindrance buy-off (**LAW-24**) are satisfied.",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP):** Apply **-4 to Starting Wealth Score (WS)**. Starts with worn, basic second-hand gear only.\n- **Moderate (6 CP):** Apply **-8 to Starting Wealth Score (WS)**. Impoverished; starts with practically nothing beyond the clothes on their back and minimal personal effects.\n- **Major (9 CP):** Apply **-12 to Starting Wealth Score (WS)**. Whenever *Poor* reduces total Wealth Score to **0 or negative**, Auto-Buy purchasing power drops to **0 Cr** and negative WS denotes active **Debt** to dangerous creditors, syndicate collectors, or loan sharks—meaning any liquid income or salvage shares earned in play are immediately garnished until both the EUFT Credit principal (Value[Target Restored WS]) and the **3, 6, or 9 AP** Hindrance buy-off (**LAW-24**) are satisfied.",
    "mitigation": "Field-scavenged gear, squad liquid-Credit pooling (Wealth Scores themselves never pool per [00.02]), or faction-issued mission loadouts.",
    "buyoff_rule": "Paying off the EUFT Credit principal (Value[Target Restored WS] in [2.00.WealthAndLiquidity]) and spending 3, 6, or 9 AP restores the lost Wealth Score.",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Field-scavenged gear, squad liquid-Credit pooling (Wealth Scores themselves never pool per [00.02]), or faction-issued mission loadouts.\n\n**Permanent Buy-Off (LAW-24):** Paying off the EUFT Credit principal (Value[Target Restored WS] in [2.00.WealthAndLiquidity]) and spending 3, 6, or 9 AP restores the lost Wealth Score.",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Field-scavenged gear, squad liquid-Credit pooling (Wealth Scores themselves never pool per [00.02]), or faction-issued mission loadouts.\n\n**Permanent Buy-Off (LAW-24):** Paying off the EUFT Credit principal (Value[Target Restored WS] in [2.00.WealthAndLiquidity]) and spending 3, 6, or 9 AP restores the lost Wealth Score.",
    "severity_tiers": [
      {
        "label": "Minor (3 CP)",
        "cp": 3,
        "text": "Apply **-4 to Starting Wealth Score (WS)**. Starts with worn, basic second-hand gear only."
      },
      {
        "label": "Moderate (6 CP)",
        "cp": 6,
        "text": "Apply **-8 to Starting Wealth Score (WS)**. Impoverished; starts with practically nothing beyond the clothes on their back and minimal personal effects."
      },
      {
        "label": "Major (9 CP)",
        "cp": 9,
        "text": "Apply **-12 to Starting Wealth Score (WS)**. Whenever *Poor* reduces total Wealth Score to **0 or negative**, Auto-Buy purchasing power drops to **0 Cr** and negative WS denotes active **Debt** to dangerous creditors, syndicate collectors, or loan sharks—meaning any liquid income or salvage shares earned in play are immediately garnished until both the EUFT Credit principal (Value[Target Restored WS]) and the **3, 6, or 9 AP** Hindrance buy-off (**LAW-24**) are satisfied."
      }
    ],
    "tier_costs": [
      3,
      6,
      9
    ],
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
    "body": "# Poor\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  \n**Classification**: Resource\n\n## Description\nThe character enters play with significantly diminished financial leverage, worn kit, or crushing financial baggage (1.01.StartingWealthAndMeta Q-007, 2.00 ECONOMATRIX, & 2.00.WealthAndLiquidity). Subtract the selected tier directly from the character's Composite Starting Wealth Score (Occupation Base WS + Faction WS + Origin WS + Practiced Vocation Stage Bonus [+1 to +6 WS per LAW-15] + Trait Modifiers [max +2 WS per LAW-04]; Poor does not stack with the standalone EUFT WS 0 Indebted [-5 CP] tier in 00.02 Section III.3):\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP):** Apply **-4 to Starting Wealth Score (WS)**. Starts with worn, basic second-hand gear only.\n- **Moderate (6 CP):** Apply **-8 to Starting Wealth Score (WS)**. Impoverished; starts with practically nothing beyond the clothes on their back and minimal personal effects.\n- **Major (9 CP):** Apply **-12 to Starting Wealth Score (WS)**. Whenever *Poor* reduces total Wealth Score to **0 or negative**, Auto-Buy purchasing power drops to **0 Cr** and negative WS denotes active **Debt** to dangerous creditors, syndicate collectors, or loan sharks—meaning any liquid income or salvage shares earned in play are immediately garnished until both the EUFT Credit principal (Value[Target Restored WS]) and the **3, 6, or 9 AP** Hindrance buy-off (**LAW-24**) are satisfied.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Field-scavenged gear, squad liquid-Credit pooling (Wealth Scores themselves never pool per [00.02]), or faction-issued mission loadouts.\n\n**Permanent Buy-Off (LAW-24):** Paying off the EUFT Credit principal (Value[Target Restored WS] in [2.00.WealthAndLiquidity]) and spending 3, 6, or 9 AP restores the lost Wealth Score.",
    "full_text": "# Poor\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  \n**Classification**: Resource\n\n## Description\nThe character enters play with significantly diminished financial leverage, worn kit, or crushing financial baggage (1.01.StartingWealthAndMeta Q-007, 2.00 ECONOMATRIX, & 2.00.WealthAndLiquidity). Subtract the selected tier directly from the character's Composite Starting Wealth Score (Occupation Base WS + Faction WS + Origin WS + Practiced Vocation Stage Bonus [+1 to +6 WS per LAW-15] + Trait Modifiers [max +2 WS per LAW-04]; Poor does not stack with the standalone EUFT WS 0 Indebted [-5 CP] tier in 00.02 Section III.3):\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP):** Apply **-4 to Starting Wealth Score (WS)**. Starts with worn, basic second-hand gear only.\n- **Moderate (6 CP):** Apply **-8 to Starting Wealth Score (WS)**. Impoverished; starts with practically nothing beyond the clothes on their back and minimal personal effects.\n- **Major (9 CP):** Apply **-12 to Starting Wealth Score (WS)**. Whenever *Poor* reduces total Wealth Score to **0 or negative**, Auto-Buy purchasing power drops to **0 Cr** and negative WS denotes active **Debt** to dangerous creditors, syndicate collectors, or loan sharks—meaning any liquid income or salvage shares earned in play are immediately garnished until both the EUFT Credit principal (Value[Target Restored WS]) and the **3, 6, or 9 AP** Hindrance buy-off (**LAW-24**) are satisfied.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Field-scavenged gear, squad liquid-Credit pooling (Wealth Scores themselves never pool per [00.02]), or faction-issued mission loadouts.\n\n**Permanent Buy-Off (LAW-24):** Paying off the EUFT Credit principal (Value[Target Restored WS] in [2.00.WealthAndLiquidity]) and spending 3, 6, or 9 AP restores the lost Wealth Score.",
    "source_doc": "operator/hindrances/1.09.SocialAndBackground",
    "schema_version": "v6.309",
    "notes": "[Penalty] -4 to Wealth Score\n[Penalty] -8 to Wealth Score\n[Penalty] -12 to Wealth Score\n[Penalty] -4 Wealth Score\n[Penalty] -8 Wealth Score\n[Penalty] -12 Wealth Score\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Penalty] -4 to Wealth Score",
      "[Penalty] -8 to Wealth Score",
      "[Penalty] -12 to Wealth Score",
      "[Penalty] -4 Wealth Score",
      "[Penalty] -8 Wealth Score",
      "[Penalty] -12 Wealth Score",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-psionic-static-susceptibility",
    "code": "psionic-static-susceptibility",
    "name": "Psionic Static Susceptibility",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "General",
    "sub_category": "General",
    "classification": "General",
    "type": "General",
    "severity": "Fixed (4 CP)",
    "cp_label": "4 CP",
    "cp_granted_label": "4 CP",
    "refundCP": 4,
    "refundBP": 4,
    "cp_refund": 4,
    "cp_granted": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "Severe psionic disruption and physical pain caused by Riezen frequency static or chaotic dissonant telepathic noise, imposing Disadvantage on Concentration and Metaphysics.",
    "description": "Severe psionic disruption and physical pain caused by Riezen frequency static or chaotic dissonant telepathic noise, imposing Disadvantage on Concentration and Metaphysics.",
    "mechanics": "* **Psionic Disruption:** While within telepathic broadcast proximity (typically within line of sight or within 100 meters) of an active Riezen swarm or an artificial psionic scrambler, the character suffers **Disadvantage** on all Concentration, Metaphysics, Insight, and Initiative checks.\n* **Neuro-Sensory Agony:** Each round the character begins their turn within active Riezen static, they must make a **DC 12 Willpower / Stamina check** or suffer 1 point of non-lethal Mental Strain / bio-neural headache and lose their Minor Action.\n* **Chorus Disconnect:** Direct exposure to concentrated static temporarily suppresses Hive-Link communication until the source is neutralized or out of range.",
    "mechanic": "* **Psionic Disruption:** While within telepathic broadcast proximity (typically within line of sight or within 100 meters) of an active Riezen swarm or an artificial psionic scrambler, the character suffers **Disadvantage** on all Concentration, Metaphysics, Insight, and Initiative checks.\n* **Neuro-Sensory Agony:** Each round the character begins their turn within active Riezen static, they must make a **DC 12 Willpower / Stamina check** or suffer 1 point of non-lethal Mental Strain / bio-neural headache and lose their Minor Action.\n* **Chorus Disconnect:** Direct exposure to concentrated static temporarily suppresses Hive-Link communication until the source is neutralized or out of range.",
    "mitigation": "",
    "buyoff_rule": "",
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
    "full_text": "# Psionic Static Susceptibility (Riezen Disruption)\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted / Refund**: 4 CP  \n**Type**: Metaphysical / Neural  \n\n## Description\nBecause the character's nervous system is tightly calibrated to the structured carrier wave of the Chorus, chaotic or discordant psionic broadcasts inflict acute neuro-biological shock. The discordant frequency emitted by Riezen swarms or unaligned psychic turbulence violently clashes with the character's mental pathways, triggering intense cranial agony and cognitive disorientation.\n\n## Mechanics & Severity\n* **Psionic Disruption:** While within telepathic broadcast proximity (typically within line of sight or within 100 meters) of an active Riezen swarm or an artificial psionic scrambler, the character suffers **Disadvantage** on all Concentration, Metaphysics, Insight, and Initiative checks.\n* **Neuro-Sensory Agony:** Each round the character begins their turn within active Riezen static, they must make a **DC 12 Willpower / Stamina check** or suffer 1 point of non-lethal Mental Strain / bio-neural headache and lose their Minor Action.\n* **Chorus Disconnect:** Direct exposure to concentrated static temporarily suppresses Hive-Link communication until the source is neutralized or out of range.",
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
    "domain": "General",
    "sub_category": "General",
    "classification": "General",
    "type": "General",
    "severity": "Fixed (1 CP)",
    "cp_label": "1 CP",
    "cp_granted_label": "1 CP",
    "refundCP": 1,
    "refundBP": 1,
    "cp_refund": 1,
    "cp_granted": 1,
    "cp": -1,
    "bp": -1,
    "costs": {
      "cp": -1,
      "bp": -1
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "A persistent professional, academic, or social competitor who seeks to outshine and undercut the character.",
    "description": "A persistent professional, academic, or social competitor who seeks to outshine and undercut the character.",
    "mechanics": "### Tiers & Effects\n- **Minor (1 CP)**: Friendly or annoying peer competitor.\n- **Moderate (2 CP)**: Aggressive rival who Poaches contracts and prestige.\n- **Major (3 CP)**: Bitter rival with superior backing who actively sabotages the character's standing.",
    "mechanic": "### Tiers & Effects\n- **Minor (1 CP)**: Friendly or annoying peer competitor.\n- **Moderate (2 CP)**: Aggressive rival who Poaches contracts and prestige.\n- **Major (3 CP)**: Bitter rival with superior backing who actively sabotages the character's standing.",
    "mitigation": "",
    "buyoff_rule": "",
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
    "body": "# Rival\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Social\n\n## Description\nA persistent professional, academic, or social competitor who seeks to outshine and undercut the character.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Friendly or annoying peer competitor.\n- **Moderate (2 CP)**: Aggressive rival who Poaches contracts and prestige.\n- **Major (3 CP)**: Bitter rival with superior backing who actively sabotages the character's standing.",
    "full_text": "# Rival\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Social\n\n## Description\nA persistent professional, academic, or social competitor who seeks to outshine and undercut the character.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Friendly or annoying peer competitor.\n- **Moderate (2 CP)**: Aggressive rival who Poaches contracts and prestige.\n- **Major (3 CP)**: Bitter rival with superior backing who actively sabotages the character's standing."
  },
  {
    "id": "disadvantage-secret",
    "v6_id": "hindrance_secret",
    "code": "secret",
    "name": "Secret",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Social & Background",
    "sub_category": "Background / Social",
    "classification": "Social & Background",
    "type": "Social & Background",
    "severity": "Multi-Tier (3 / 6 / 9 CP)",
    "cp_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)",
    "cp_granted_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)",
    "refundCP": 3,
    "refundBP": 3,
    "cp_refund": 3,
    "cp_granted": 3,
    "cp": -3,
    "bp": -3,
    "costs": {
      "cp": -3,
      "bp": -3
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character hides a volatile truth from their past or present identity that, if revealed, would cause personal, professional, or fatal ruin:",
    "description": "The character hides a volatile truth from their past or present identity that, if revealed, would cause personal, professional, or fatal ruin:",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP — Reputation Damage):** Exposure causes public scandal, social ostracism, or professional disgrace (for example, *\"I falsified or cheated on my academy exams\"* or a concealed dishonorable discharge).\n- **Moderate (6 CP — Harm, Imprisonment, or Exile):** Exposure results in violent reprisal, arrest, asset seizure, or planetary exile (for example, *\"I am actually a covert spy for an enemy faction\"* or *\"I have an active felony criminal record\"*).\n- **Major (9 CP — Summary Execution / Death):** Exposure immediately triggers assassination squads, bounty kill-orders, or summary execution (for example, *\"I am the hunted heir to a deposed royal throne hiding from assassins,\"* *\"I am an escaped Silverglass black-site specimen,\"* or *\"I am wanted under a capital warrant\"*).",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP — Reputation Damage):** Exposure causes public scandal, social ostracism, or professional disgrace (for example, *\"I falsified or cheated on my academy exams\"* or a concealed dishonorable discharge).\n- **Moderate (6 CP — Harm, Imprisonment, or Exile):** Exposure results in violent reprisal, arrest, asset seizure, or planetary exile (for example, *\"I am actually a covert spy for an enemy faction\"* or *\"I have an active felony criminal record\"*).\n- **Major (9 CP — Summary Execution / Death):** Exposure immediately triggers assassination squads, bounty kill-orders, or summary execution (for example, *\"I am the hunted heir to a deposed royal throne hiding from assassins,\"* *\"I am an escaped Silverglass black-site specimen,\"* or *\"I am wanted under a capital warrant\"*).",
    "mitigation": "Encrypted data-hygiene, Expression (Disguise), or hush-money payments suppress leaks temporarily.",
    "buyoff_rule": "Achieving legal pardon, exoneration, or surviving public exposure (converting an exposed Secret into an equivalent Adversary or Social Issues Hindrance at 0 AP, or resolving its fallout cleanly for 3, 6, or 9 AP).",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Encrypted data-hygiene, Expression (Disguise), or hush-money payments suppress leaks temporarily.\n\n**Permanent Buy-Off (LAW-24):** Achieving legal pardon, exoneration, or surviving public exposure (converting an exposed Secret into an equivalent Adversary or Social Issues Hindrance at 0 AP, or resolving its fallout cleanly for 3, 6, or 9 AP).",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Encrypted data-hygiene, Expression (Disguise), or hush-money payments suppress leaks temporarily.\n\n**Permanent Buy-Off (LAW-24):** Achieving legal pardon, exoneration, or surviving public exposure (converting an exposed Secret into an equivalent Adversary or Social Issues Hindrance at 0 AP, or resolving its fallout cleanly for 3, 6, or 9 AP).",
    "severity_tiers": [
      {
        "label": "Minor (3 CP — Reputation Damage)",
        "cp": 3,
        "text": "Exposure causes public scandal, social ostracism, or professional disgrace (for example, *\"I falsified or cheated on my academy exams\"* or a concealed dishonorable discharge)."
      },
      {
        "label": "Moderate (6 CP — Harm, Imprisonment, or Exile)",
        "cp": 6,
        "text": "Exposure results in violent reprisal, arrest, asset seizure, or planetary exile (for example, *\"I am actually a covert spy for an enemy faction\"* or *\"I have an active felony criminal record\"*)."
      },
      {
        "label": "Major (9 CP — Summary Execution / Death)",
        "cp": 9,
        "text": "Exposure immediately triggers assassination squads, bounty kill-orders, or summary execution (for example, *\"I am the hunted heir to a deposed royal throne hiding from assassins,\"* *\"I am an escaped Silverglass black-site specimen,\"* or *\"I am wanted under a capital warrant\"*)."
      }
    ],
    "tier_costs": [
      3,
      6,
      9
    ],
    "keywords": "secret, hindrance, penalty, general, hiding, dangerous",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [
      {
        "target": "CP solely in tragic campaigns",
        "type": "skill",
        "value": 15,
        "mode": "inherent",
        "description": "+15 to CP solely in tragic campaigns"
      }
    ],
    "body": "# Secret\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  \n**Classification**: Background / Social\n\n## Description\nThe character hides a volatile truth from their past or present identity that, if revealed, would cause personal, professional, or fatal ruin:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP — Reputation Damage):** Exposure causes public scandal, social ostracism, or professional disgrace (for example, *\"I falsified or cheated on my academy exams\"* or a concealed dishonorable discharge).\n- **Moderate (6 CP — Harm, Imprisonment, or Exile):** Exposure results in violent reprisal, arrest, asset seizure, or planetary exile (for example, *\"I am actually a covert spy for an enemy faction\"* or *\"I have an active felony criminal record\"*).\n- **Major (9 CP — Summary Execution / Death):** Exposure immediately triggers assassination squads, bounty kill-orders, or summary execution (for example, *\"I am the hunted heir to a deposed royal throne hiding from assassins,\"* *\"I am an escaped Silverglass black-site specimen,\"* or *\"I am wanted under a capital warrant\"*).\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Encrypted data-hygiene, Expression (Disguise), or hush-money payments suppress leaks temporarily.\n\n**Permanent Buy-Off (LAW-24):** Achieving legal pardon, exoneration, or surviving public exposure (converting an exposed Secret into an equivalent Adversary or Social Issues Hindrance at 0 AP, or resolving its fallout cleanly for 3, 6, or 9 AP).",
    "full_text": "# Secret\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  \n**Classification**: Background / Social\n\n## Description\nThe character hides a volatile truth from their past or present identity that, if revealed, would cause personal, professional, or fatal ruin:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP — Reputation Damage):** Exposure causes public scandal, social ostracism, or professional disgrace (for example, *\"I falsified or cheated on my academy exams\"* or a concealed dishonorable discharge).\n- **Moderate (6 CP — Harm, Imprisonment, or Exile):** Exposure results in violent reprisal, arrest, asset seizure, or planetary exile (for example, *\"I am actually a covert spy for an enemy faction\"* or *\"I have an active felony criminal record\"*).\n- **Major (9 CP — Summary Execution / Death):** Exposure immediately triggers assassination squads, bounty kill-orders, or summary execution (for example, *\"I am the hunted heir to a deposed royal throne hiding from assassins,\"* *\"I am an escaped Silverglass black-site specimen,\"* or *\"I am wanted under a capital warrant\"*).\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Encrypted data-hygiene, Expression (Disguise), or hush-money payments suppress leaks temporarily.\n\n**Permanent Buy-Off (LAW-24):** Achieving legal pardon, exoneration, or surviving public exposure (converting an exposed Secret into an equivalent Adversary or Social Issues Hindrance at 0 AP, or resolving its fallout cleanly for 3, 6, or 9 AP).",
    "source_doc": "operator/hindrances/1.09.SocialAndBackground",
    "schema_version": "v6.309",
    "notes": "[Modifier] +15 to CP solely in tragic campaigns\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Modifier] +15 to CP solely in tragic campaigns",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-species-slow",
    "code": "slow",
    "name": "Slow (Disadvantage)",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "domain": "Species Trait",
    "sub_category": "Movement",
    "classification": "Movement",
    "type": "Movement",
    "severity": "Fixed (2 CP Species Flaw)",
    "cp_label": "2 CP",
    "cp_granted_label": "2 CP",
    "refundCP": 2,
    "refundBP": 2,
    "cp_refund": 2,
    "cp_granted": 2,
    "cp": -2,
    "bp": -2,
    "costs": {
      "cp": -2,
      "bp": -2
    },
    "cap_exempt": true,
    "prerequisite": "None",
    "desc": "Base Speed -10 feet. (BP Gain) *",
    "description": "Base Speed -10 feet. (BP Gain) *",
    "mechanics": "The species suffers a -10 foot penalty to their base ground movement speed (reducing standard 30 ft speed to 20 ft). Note: A species may only select one base speed modifier trait.",
    "mechanic": "The species suffers a -10 foot penalty to their base ground movement speed (reducing standard 30 ft speed to 20 ft). Note: A species may only select one base speed modifier trait.",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package offset.",
    "special_rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package offset.",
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
    "full_text": "# Slow (Disadvantage)\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +2 CP (Cost: -2 CP)  \n**Type**: Movement  \n\n## Description\nBase Speed -10 feet. (CP Gain) *\n\n## Mechanics & Severity\nThe species suffers a -10 foot penalty to their base ground movement speed (reducing standard 30 ft speed to 20 ft). Note: A species may only select one base speed modifier trait.",
    "notes": "[Penalty] -10 to Feet\n[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package o...",
    "notesList": [
      "[Penalty] -10 to Feet",
      "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package o..."
    ]
  },
  {
    "id": "disadvantage-social-issues",
    "v6_id": "hindrance_social_issues",
    "code": "social-issues",
    "name": "Social Issues",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Social & Background",
    "sub_category": "Social",
    "classification": "Social & Background",
    "type": "Social & Background",
    "severity": "Multi-Tier (3 / 6 / 9 / 12 CP)",
    "cp_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)",
    "cp_granted_label": "3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)",
    "refundCP": 3,
    "refundBP": 3,
    "cp_refund": 3,
    "cp_granted": 3,
    "cp": -3,
    "bp": -3,
    "costs": {
      "cp": -3,
      "bp": -3
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "The character is socially awkward, painfully shy, gratingly abrasive, or simply terrible with people—manifesting as an inability to read social cues, an off-putting demeanor, a notorious reputation, or genuine disdain for interpersonal interaction:",
    "description": "The character is socially awkward, painfully shy, gratingly abrasive, or simply terrible with people—manifesting as an inability to read social cues, an off-putting demeanor, a notorious reputation, or genuine disdain for interpersonal interaction:",
    "mechanics": "### Tiers & Effects\n- **Minor (3 CP — Shy / Introverted):** The character avoids social interaction and the public spotlight, though they are not actively offensive; suffers a **-2 penalty to Diplomacy** checks (1.07.Social.Manipulation Q-204).\n- **Moderate (6 CP — Abrasive / Rude OR Inept / Clueless):** The character either actively offends people or constantly misreads social situations, sparking frequent misunderstandings; suffers a **-4 penalty to Diplomacy** checks, and initial NPC attitudes on the **5-step NPC Attitude Ladder** start **one step lower** (*Hostile* instead of *Unfriendly*, *Unfriendly* instead of *Indifferent*, *Indifferent* instead of *Friendly*, or *Friendly* instead of *Helpful*).\n- **Major (9 CP — Antisocial / Sociopathic OR Repellent Personality):** The character either fundamentally struggles to empathize or projects such an outwardly unpleasant presence that most strangers immediately dislike them. Cannot naturally improve NPC attitudes through casual interaction (requiring significant role-playing or exceptional deeds), and **all Social checks (*Diplomacy*, *Bluff*, *Intimidate*, and *Barter*) are rolled with Disadvantage** (2d10 + 1d10, keep lowest 2; active Disadvantage overrides routine **LAW-50** *Golden Smile* Take 10 in 1.08.SkillFeatures.M_Z Q-216]).\n- **Severe (12 CP — Social Pariah / Ostracized):** The character bears a notorious reputation or an unavoidable quality that makes social interaction extraordinarily difficult. Most NPCs refuse to interact with the character unless forced by necessity, and those who do start immediately *Unfriendly* (suspicious) or *Hostile*. **All Social checks are rolled with Disadvantage**, AND the character suffers a flat **-2 penalty on all Charisma-based skills**, even when applied to non-social tasks—such as commanding an animal via **Vocation (Handler)** (1.07.Mental.Vocation.H_W Q-201) or channeling Charisma-based **Attune** / Discipline invocations (1.07.Metaphysics Q-206). *(Personal creation bonus capped at **+10 CP**; **10 AP** cap-adjusted buy-off under LAW-24).*",
    "mechanic": "### Tiers & Effects\n- **Minor (3 CP — Shy / Introverted):** The character avoids social interaction and the public spotlight, though they are not actively offensive; suffers a **-2 penalty to Diplomacy** checks (1.07.Social.Manipulation Q-204).\n- **Moderate (6 CP — Abrasive / Rude OR Inept / Clueless):** The character either actively offends people or constantly misreads social situations, sparking frequent misunderstandings; suffers a **-4 penalty to Diplomacy** checks, and initial NPC attitudes on the **5-step NPC Attitude Ladder** start **one step lower** (*Hostile* instead of *Unfriendly*, *Unfriendly* instead of *Indifferent*, *Indifferent* instead of *Friendly*, or *Friendly* instead of *Helpful*).\n- **Major (9 CP — Antisocial / Sociopathic OR Repellent Personality):** The character either fundamentally struggles to empathize or projects such an outwardly unpleasant presence that most strangers immediately dislike them. Cannot naturally improve NPC attitudes through casual interaction (requiring significant role-playing or exceptional deeds), and **all Social checks (*Diplomacy*, *Bluff*, *Intimidate*, and *Barter*) are rolled with Disadvantage** (2d10 + 1d10, keep lowest 2; active Disadvantage overrides routine **LAW-50** *Golden Smile* Take 10 in 1.08.SkillFeatures.M_Z Q-216]).\n- **Severe (12 CP — Social Pariah / Ostracized):** The character bears a notorious reputation or an unavoidable quality that makes social interaction extraordinarily difficult. Most NPCs refuse to interact with the character unless forced by necessity, and those who do start immediately *Unfriendly* (suspicious) or *Hostile*. **All Social checks are rolled with Disadvantage**, AND the character suffers a flat **-2 penalty on all Charisma-based skills**, even when applied to non-social tasks—such as commanding an animal via **Vocation (Handler)** (1.07.Mental.Vocation.H_W Q-201) or channeling Charisma-based **Attune** / Discipline invocations (1.07.Metaphysics Q-206). *(Personal creation bonus capped at **+10 CP**; **10 AP** cap-adjusted buy-off under LAW-24).*",
    "mitigation": "Letting high-Charisma teammates lead negotiations while contributing non-Charisma technical or combat expertise.",
    "buyoff_rule": "Sustained social rehabilitation or public redemption across adventures plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe; 12 AP under a 15 CP tragic cap) steps down or removes Social Issues.",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Letting high-Charisma teammates lead negotiations while contributing non-Charisma technical or combat expertise.\n\n**Permanent Buy-Off (LAW-24):** Sustained social rehabilitation or public redemption across adventures plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe; 12 AP under a 15 CP tragic cap) steps down or removes Social Issues.",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Letting high-Charisma teammates lead negotiations while contributing non-Charisma technical or combat expertise.\n\n**Permanent Buy-Off (LAW-24):** Sustained social rehabilitation or public redemption across adventures plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe; 12 AP under a 15 CP tragic cap) steps down or removes Social Issues.",
    "severity_tiers": [
      {
        "label": "Minor (3 CP — Shy / Introverted)",
        "cp": 3,
        "text": "The character avoids social interaction and the public spotlight, though they are not actively offensive; suffers a **-2 penalty to Diplomacy** checks (1.07.Social.Manipulation Q-204)."
      },
      {
        "label": "Moderate (6 CP — Abrasive / Rude OR Inept / Clueless)",
        "cp": 6,
        "text": "The character either actively offends people or constantly misreads social situations, sparking frequent misunderstandings; suffers a **-4 penalty to Diplomacy** checks, and initial NPC attitudes on the **5-step NPC Attitude Ladder** start **one step lower** (*Hostile* instead of *Unfriendly*, *Unfriendly* instead of *Indifferent*, *Indifferent* instead of *Friendly*, or *Friendly* instead of *Helpful*)."
      },
      {
        "label": "Major (9 CP — Antisocial / Sociopathic OR Repellent Personality)",
        "cp": 9,
        "text": "The character either fundamentally struggles to empathize or projects such an outwardly unpleasant presence that most strangers immediately dislike them. Cannot naturally improve NPC attitudes through casual interaction (requiring significant role-playing or exceptional deeds), and **all Social checks (*Diplomacy*, *Bluff*, *Intimidate*, and *Barter*) are rolled with Disadvantage** (2d10 + 1d10, keep lowest 2; active Disadvantage overrides routine **LAW-50** *Golden Smile* Take 10 in 1.08.SkillFeatures.M_Z Q-216])."
      },
      {
        "label": "Severe (12 CP — Social Pariah / Ostracized)",
        "cp": 12,
        "text": "The character bears a notorious reputation or an unavoidable quality that makes social interaction extraordinarily difficult. Most NPCs refuse to interact with the character unless forced by necessity, and those who do start immediately *Unfriendly* (suspicious) or *Hostile*. **All Social checks are rolled with Disadvantage**, AND the character suffers a flat **-2 penalty on all Charisma-based skills**, even when applied to non-social tasks—such as commanding an animal via **Vocation (Handler)** (1.07.Mental.Vocation.H_W Q-201) or channeling Charisma-based **Attune** / Discipline invocations (1.07.Metaphysics Q-206). *(Personal creation bonus capped at **+10 CP**; **10 AP** cap-adjusted buy-off under LAW-24).*"
      }
    ],
    "tier_costs": [
      3,
      6,
      9,
      12
    ],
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
    "body": "# Social Issues\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)  \n**Classification**: Social\n\n## Description\nThe character is socially awkward, painfully shy, gratingly abrasive, or simply terrible with people—manifesting as an inability to read social cues, an off-putting demeanor, a notorious reputation, or genuine disdain for interpersonal interaction:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP — Shy / Introverted):** The character avoids social interaction and the public spotlight, though they are not actively offensive; suffers a **-2 penalty to Diplomacy** checks (1.07.Social.Manipulation Q-204).\n- **Moderate (6 CP — Abrasive / Rude OR Inept / Clueless):** The character either actively offends people or constantly misreads social situations, sparking frequent misunderstandings; suffers a **-4 penalty to Diplomacy** checks, and initial NPC attitudes on the **5-step NPC Attitude Ladder** start **one step lower** (*Hostile* instead of *Unfriendly*, *Unfriendly* instead of *Indifferent*, *Indifferent* instead of *Friendly*, or *Friendly* instead of *Helpful*).\n- **Major (9 CP — Antisocial / Sociopathic OR Repellent Personality):** The character either fundamentally struggles to empathize or projects such an outwardly unpleasant presence that most strangers immediately dislike them. Cannot naturally improve NPC attitudes through casual interaction (requiring significant role-playing or exceptional deeds), and **all Social checks (*Diplomacy*, *Bluff*, *Intimidate*, and *Barter*) are rolled with Disadvantage** (2d10 + 1d10, keep lowest 2; active Disadvantage overrides routine **LAW-50** *Golden Smile* Take 10 in 1.08.SkillFeatures.M_Z Q-216]).\n- **Severe (12 CP — Social Pariah / Ostracized):** The character bears a notorious reputation or an unavoidable quality that makes social interaction extraordinarily difficult. Most NPCs refuse to interact with the character unless forced by necessity, and those who do start immediately *Unfriendly* (suspicious) or *Hostile*. **All Social checks are rolled with Disadvantage**, AND the character suffers a flat **-2 penalty on all Charisma-based skills**, even when applied to non-social tasks—such as commanding an animal via **Vocation (Handler)** (1.07.Mental.Vocation.H_W Q-201) or channeling Charisma-based **Attune** / Discipline invocations (1.07.Metaphysics Q-206). *(Personal creation bonus capped at **+10 CP**; **10 AP** cap-adjusted buy-off under LAW-24).*\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Letting high-Charisma teammates lead negotiations while contributing non-Charisma technical or combat expertise.\n\n**Permanent Buy-Off (LAW-24):** Sustained social rehabilitation or public redemption across adventures plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe; 12 AP under a 15 CP tragic cap) steps down or removes Social Issues.",
    "full_text": "# Social Issues\n\n**Category**: Hindrances & Disadvantages (Social & Background)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major) / 12 CP (Severe)  \n**Classification**: Social\n\n## Description\nThe character is socially awkward, painfully shy, gratingly abrasive, or simply terrible with people—manifesting as an inability to read social cues, an off-putting demeanor, a notorious reputation, or genuine disdain for interpersonal interaction:\n\n## Mechanics & Severity\n### Tiers & Effects\n- **Minor (3 CP — Shy / Introverted):** The character avoids social interaction and the public spotlight, though they are not actively offensive; suffers a **-2 penalty to Diplomacy** checks (1.07.Social.Manipulation Q-204).\n- **Moderate (6 CP — Abrasive / Rude OR Inept / Clueless):** The character either actively offends people or constantly misreads social situations, sparking frequent misunderstandings; suffers a **-4 penalty to Diplomacy** checks, and initial NPC attitudes on the **5-step NPC Attitude Ladder** start **one step lower** (*Hostile* instead of *Unfriendly*, *Unfriendly* instead of *Indifferent*, *Indifferent* instead of *Friendly*, or *Friendly* instead of *Helpful*).\n- **Major (9 CP — Antisocial / Sociopathic OR Repellent Personality):** The character either fundamentally struggles to empathize or projects such an outwardly unpleasant presence that most strangers immediately dislike them. Cannot naturally improve NPC attitudes through casual interaction (requiring significant role-playing or exceptional deeds), and **all Social checks (*Diplomacy*, *Bluff*, *Intimidate*, and *Barter*) are rolled with Disadvantage** (2d10 + 1d10, keep lowest 2; active Disadvantage overrides routine **LAW-50** *Golden Smile* Take 10 in 1.08.SkillFeatures.M_Z Q-216]).\n- **Severe (12 CP — Social Pariah / Ostracized):** The character bears a notorious reputation or an unavoidable quality that makes social interaction extraordinarily difficult. Most NPCs refuse to interact with the character unless forced by necessity, and those who do start immediately *Unfriendly* (suspicious) or *Hostile*. **All Social checks are rolled with Disadvantage**, AND the character suffers a flat **-2 penalty on all Charisma-based skills**, even when applied to non-social tasks—such as commanding an animal via **Vocation (Handler)** (1.07.Mental.Vocation.H_W Q-201) or channeling Charisma-based **Attune** / Discipline invocations (1.07.Metaphysics Q-206). *(Personal creation bonus capped at **+10 CP**; **10 AP** cap-adjusted buy-off under LAW-24).*\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Letting high-Charisma teammates lead negotiations while contributing non-Charisma technical or combat expertise.\n\n**Permanent Buy-Off (LAW-24):** Sustained social rehabilitation or public redemption across adventures plus 3, 6, 9, or 10 AP (cap-adjusted on 12 CP Severe; 12 AP under a 15 CP tragic cap) steps down or removes Social Issues.",
    "source_doc": "operator/hindrances/1.09.SocialAndBackground",
    "schema_version": "v6.309",
    "notes": "[Penalty] -2 to Persuasion\n[Penalty] -2 to Charisma\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Penalty] -2 to Persuasion",
      "[Penalty] -2 to Charisma",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-stigma-xeno-mimetic",
    "code": "stigma-xeno-mimetic",
    "name": "Stigma: Minor Xeno (Hidden) / Severe Xeno (Revealed)",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Species Trait",
    "sub_category": "Physical",
    "classification": "Physical",
    "type": "Physical",
    "severity": "Fixed (2 CP Species Flaw)",
    "cp_label": "2 CP",
    "cp_granted_label": "2 CP",
    "refundCP": 2,
    "refundBP": 2,
    "cp_refund": 2,
    "cp_granted": 2,
    "cp": -2,
    "bp": -2,
    "costs": {
      "cp": -2,
      "bp": -2
    },
    "cap_exempt": true,
    "prerequisite": "None",
    "desc": "The character carries a latent alien physiology. When disguised and antennae are concealed, they suffer Minor Xeno stigma; when revealed, society reacts with Severe Xeno revulsion.",
    "description": "The character carries a latent alien physiology. When disguised and antennae are concealed, they suffer Minor Xeno stigma; when revealed, society reacts with Severe Xeno revulsion.",
    "mechanics": "* **Concealed State (Minor Xeno -2):** As long as antennae, sharp needle teeth, and green blood remain concealed, the character incurs only a **Minor Xeno penalty (-1 to -2)** on social negotiations with suspicious outsiders or xenophobic factions.\n* **Revealed State (Severe Xeno -4):** If the character's antennae are exposed, green blood is spilled in public, or their insectoid nature is discovered, their social penalty worsens immediately to **Severe Xeno (-4)**. Prices increase by 50–100%, authorities are notified, and initial NPC reactions become automatically Unfriendly or Hostile.",
    "mechanic": "* **Concealed State (Minor Xeno -2):** As long as antennae, sharp needle teeth, and green blood remain concealed, the character incurs only a **Minor Xeno penalty (-1 to -2)** on social negotiations with suspicious outsiders or xenophobic factions.\n* **Revealed State (Severe Xeno -4):** If the character's antennae are exposed, green blood is spilled in public, or their insectoid nature is discovered, their social penalty worsens immediately to **Severe Xeno (-4)**. Prices increase by 50–100%, authorities are notified, and initial NPC reactions become automatically Unfriendly or Hostile.",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package offset.",
    "special_rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package offset.",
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
    "full_text": "# Stigma: Minor Xeno (Hidden) / Severe Xeno (Revealed)\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted / Refund**: 2 CP (Minor Hidden) / 4 CP (Severe Revealed)  \n**Type**: Social  \n\n## Description\nThe character is an insectoid mimetic organism operating within predominantly human or conventional carbon-based societies. While superficially humanoid, unnatural biological traits (emerald copper blood, needle-like teeth, cranial antennae) mark them as an alien outsider.\n\n## Mechanics & Severity\n* **Concealed State (Minor Xeno -2):** As long as antennae, sharp needle teeth, and green blood remain concealed, the character incurs only a **Minor Xeno penalty (-1 to -2)** on social negotiations with suspicious outsiders or xenophobic factions.\n* **Revealed State (Severe Xeno -4):** If the character's antennae are exposed, green blood is spilled in public, or their insectoid nature is discovered, their social penalty worsens immediately to **Severe Xeno (-4)**. Prices increase by 50–100%, authorities are notified, and initial NPC reactions become automatically Unfriendly or Hostile.",
    "notes": "[Penalty] -2 to Xenophobic f\n[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package o...",
    "notesList": [
      "[Penalty] -2 to Xenophobic f",
      "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -2 CP package o..."
    ]
  },
  {
    "id": "disadvantage-stigma-monstrous",
    "code": "stigma-monstrous",
    "name": "Stigma: Severe Xeno / Monstrous",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Species Trait",
    "sub_category": "Physical",
    "classification": "Physical",
    "type": "Physical",
    "severity": "Fixed (4 CP Species Flaw)",
    "cp_label": "4 CP",
    "cp_granted_label": "4 CP",
    "refundCP": 4,
    "refundBP": 4,
    "cp_refund": 4,
    "cp_granted": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "cap_exempt": true,
    "prerequisite": "None",
    "desc": "The character possesses an overtly monstrous, alien, or arachno-tauric physiology that elicits visceral terror and hostility from standard civil societies (-4 social penalty).",
    "description": "The character possesses an overtly monstrous, alien, or arachno-tauric physiology that elicits visceral terror and hostility from standard civil societies (-4 social penalty).",
    "mechanics": "- **Severe Social Penalty (-4)**: The character suffers a **-4 penalty** on all social negotiation, diplomacy, and persuasion checks with standard civil populations and non-hive factions.\n- **Immediate Hostility**: Non-allied civilian NPCs generally react with terror or hostile defensiveness upon sight unless pacified through overwhelming psionic presence or diplomatic intermediaries.\n- **Surcharges & Confinement**: Commercial vendors charge 50–100% surcharges, and municipal planetary laws often restrict monstrous aberrations from free transit without armed chaperones or permits.",
    "mechanic": "- **Severe Social Penalty (-4)**: The character suffers a **-4 penalty** on all social negotiation, diplomacy, and persuasion checks with standard civil populations and non-hive factions.\n- **Immediate Hostility**: Non-allied civilian NPCs generally react with terror or hostile defensiveness upon sight unless pacified through overwhelming psionic presence or diplomatic intermediaries.\n- **Surcharges & Confinement**: Commercial vendors charge 50–100% surcharges, and municipal planetary laws often restrict monstrous aberrations from free transit without armed chaperones or permits.",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package offset.",
    "special_rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package offset.",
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
    "full_text": "# Stigma: Severe Xeno / Monstrous\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted / Refund**: 4 CP  \n**Type**: Social  \n\n## Description\nThe character is an overt alien aberration—such as an intimidating arachno-tauric organism with multi-jointed limbs, clicking mandibles, and an obsidian chitinous lower abdomen. Their appearance triggers immediate fear, revulsion, and instinctive panic in standard humanoid societies.\n\n## Mechanics & Severity\n- **Severe Social Penalty (-4)**: The character suffers a **-4 penalty** on all social negotiation, diplomacy, and persuasion checks with standard civil populations and non-hive factions.\n- **Immediate Hostility**: Non-allied civilian NPCs generally react with terror or hostile defensiveness upon sight unless pacified through overwhelming psionic presence or diplomatic intermediaries.\n- **Surcharges & Confinement**: Commercial vendors charge 50–100% surcharges, and municipal planetary laws often restrict monstrous aberrations from free transit without armed chaperones or permits.",
    "notes": "[Penalty] -4 to Social negotiation\n[Penalty] -4 to Diplomacy\n[Penalty] -4 to Persuasion\n[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package o...",
    "notesList": [
      "[Penalty] -4 to Social negotiation",
      "[Penalty] -4 to Diplomacy",
      "[Penalty] -4 to Persuasion",
      "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package o..."
    ]
  },
  {
    "id": "disadvantage-species-sunlight-powerlessness",
    "code": "sunlight-powerlessness",
    "name": "Sunlight Powerlessness",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "domain": "Species Trait",
    "sub_category": "Meta",
    "classification": "Meta",
    "type": "Meta",
    "severity": "Fixed (6 CP Species Flaw)",
    "cp_label": "6 CP",
    "cp_granted_label": "6 CP",
    "refundCP": 6,
    "refundBP": 6,
    "cp_refund": 6,
    "cp_granted": 6,
    "cp": -6,
    "bp": -6,
    "costs": {
      "cp": -6,
      "bp": -6
    },
    "cap_exempt": true,
    "prerequisite": "Undead / Half-Undead / Non-Living",
    "desc": "Staggered/Helpless in direct sunlight. Req: Undead/Half-Undead.",
    "description": "Staggered/Helpless in direct sunlight. Req: Undead/Half-Undead.",
    "mechanics": "Requirements: Undead / Half-Undead or Non-Living lineage. Exposure to direct solar radiation completely paralyzes internal energetic channels. While exposed to natural direct sunlight, the character is Staggered and Helpless, able to take only a single standard action per round with severe disadvantage.",
    "mechanic": "Requirements: Undead / Half-Undead or Non-Living lineage. Exposure to direct solar radiation completely paralyzes internal energetic channels. While exposed to natural direct sunlight, the character is Staggered and Helpless, able to take only a single standard action per round with severe disadvantage.",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -6 CP package offset.",
    "special_rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -6 CP package offset.",
    "keywords": "sunlight powerlessness, hindrance, penalty, meta, staggered/helpless, direct",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Sunlight Powerlessness\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +6 CP (Cost: -6 CP)  \n**Type**: Meta  \n**Prerequisites**: Undead / Half-Undead / Non-Living  \n\n## Description\nStaggered/Helpless in direct sunlight. Req: Undead/Half-Undead.\n\n## Mechanics & Severity\nRequirements: Undead / Half-Undead or Non-Living lineage. Exposure to direct solar radiation completely paralyzes internal energetic channels. While exposed to natural direct sunlight, the character is Staggered and Helpless, able to take only a single standard action per round with severe disadvantage.",
    "full_text": "# Sunlight Powerlessness\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +6 CP (Cost: -6 CP)  \n**Type**: Meta  \n**Prerequisites**: Undead / Half-Undead / Non-Living  \n\n## Description\nStaggered/Helpless in direct sunlight. Req: Undead/Half-Undead.\n\n## Mechanics & Severity\nRequirements: Undead / Half-Undead or Non-Living lineage. Exposure to direct solar radiation completely paralyzes internal energetic channels. While exposed to natural direct sunlight, the character is Staggered and Helpless, able to take only a single standard action per round with severe disadvantage.",
    "notes": "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -6 CP package o...\n[Prerequisite] Undead / Half-Undead / Non-Living",
    "notesList": [
      "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -6 CP package o...",
      "[Prerequisite] Undead / Half-Undead / Non-Living"
    ]
  },
  {
    "id": "disadvantage-technologically-impaired",
    "v6_id": "hindrance_technologically_impaired_low_tech",
    "aliases": [
      "Technologically Impaired"
    ],
    "code": "technologically-impaired",
    "name": "Technologically Impaired (Low Tech)",
    "category": "disadvantages",
    "disadvantage_type": "Choice-Bank Hindrance (Cap-Exempt)",
    "domain": "Mental & Psychological",
    "sub_category": "Mental / Background",
    "classification": "Mental & Psychological",
    "type": "Mental & Psychological",
    "severity": "Choice-Bank (10 / 20 / 30 CP Cap-Exempt)",
    "cp_label": "10 CP / 20 CP / 30 CP (100% Cap-Exempt within the Species & Faction TL / ML Choice Bank per LAW-34)",
    "cp_granted_label": "10 CP / 20 CP / 30 CP (100% Cap-Exempt within the Species & Faction TL / ML Choice Bank per LAW-34)",
    "refundCP": 10,
    "refundBP": 10,
    "cp_refund": 10,
    "cp_granted": 10,
    "cp": -10,
    "bp": -10,
    "costs": {
      "cp": -10,
      "bp": -10
    },
    "cap_exempt": true,
    "prerequisite": "None",
    "desc": "Common among Primitive world origins (1.05 ORIGINS Q-160), isolated frontier enclaves, or sheltered arcane purists, the character is baffled by standard Space Age technology. Every playable Operator begins on a universal Tech Level 3 (TL 3 — Space Age) baseline at 0 CP. Voluntarily reducing personal Tech Level within the Species & Faction TL / ML Choice Bank grants +10 CP per -1 TL step completely EXEMPT from the +10 CP Personal Hindrance Cap (LAW-34). Under LAW-35 (99.Tech.Equipment.Framework), unfamiliarity penalties apply strictly to hardware above the character's reduced personal TL (-5 per TL step on technical operation, repair, medical, computer, and piloting checks; -1 per TL step on weapon Attack Rolls; 0 penalty on equipment at or below their personal TL):",
    "description": "Common among Primitive world origins (1.05 ORIGINS Q-160), isolated frontier enclaves, or sheltered arcane purists, the character is baffled by standard Space Age technology. Every playable Operator begins on a universal Tech Level 3 (TL 3 — Space Age) baseline at 0 CP. Voluntarily reducing personal Tech Level within the Species & Faction TL / ML Choice Bank grants +10 CP per -1 TL step completely EXEMPT from the +10 CP Personal Hindrance Cap (LAW-34). Under LAW-35 (99.Tech.Equipment.Framework), unfamiliarity penalties apply strictly to hardware above the character's reduced personal TL (-5 per TL step on technical operation, repair, medical, computer, and piloting checks; -1 per TL step on weapon Attack Rolls; 0 penalty on equipment at or below their personal TL):",
    "mechanics": "### Tiers & Effects\n- **10 CP (-1 Tech Level — TL 2 Industrial / Modern):** Operates TL 0–2 tools, vehicles, and chemical-propellant firearms at **0 penalty**, while treating standard **TL 3** Space Age electronics, computers, and energy weapons as unfamiliar (**-5** technical checks / **-1** weapon Attack Rolls; -10 / -2 on TL 4; -15 / -3 on TL 5).\n- **20 CP (-2 Tech Level — TL 1 Pre-Industrial / Metallurgical):** Operates TL 0–1 blades, bows, armor, and pre-industrial craft at **0 penalty**, while struggling with **TL 2** industrial machinery (**-5** technical / **-1** weapon) and **TL 3** Space Age gear (**-10** technical / **-2** weapon).\n- **30 CP (-3 Tech Level — TL 0 Stone / Primitive Luddite):** Effectively a technological Luddite proficient natively only with **TL 0** primitive tools and weapons (**0 penalty**); suffers **-15** on technical/computer/piloting checks and **-3** on weapon Attack Rolls when attempting to use **TL 3** Space Age hardware (advancing personal TL in play costs **10 AP** per +1 TL step under LAW-24).",
    "mechanic": "### Tiers & Effects\n- **10 CP (-1 Tech Level — TL 2 Industrial / Modern):** Operates TL 0–2 tools, vehicles, and chemical-propellant firearms at **0 penalty**, while treating standard **TL 3** Space Age electronics, computers, and energy weapons as unfamiliar (**-5** technical checks / **-1** weapon Attack Rolls; -10 / -2 on TL 4; -15 / -3 on TL 5).\n- **20 CP (-2 Tech Level — TL 1 Pre-Industrial / Metallurgical):** Operates TL 0–1 blades, bows, armor, and pre-industrial craft at **0 penalty**, while struggling with **TL 2** industrial machinery (**-5** technical / **-1** weapon) and **TL 3** Space Age gear (**-10** technical / **-2** weapon).\n- **30 CP (-3 Tech Level — TL 0 Stone / Primitive Luddite):** Effectively a technological Luddite proficient natively only with **TL 0** primitive tools and weapons (**0 penalty**); suffers **-15** on technical/computer/piloting checks and **-3** on weapon Attack Rolls when attempting to use **TL 3** Space Age hardware (advancing personal TL in play costs **10 AP** per +1 TL step under LAW-24).",
    "mitigation": "Equipping clean Down-Tier fabricated gear at or below personal TL (99.Tech.Equipment.Framework LAW-35) incurs 0 unfamiliarity penalty.",
    "buyoff_rule": "Acculturation and technical downtime study (1.07 SKILLS Q-186) plus 10 AP per +1 TL step (or 5 Technologist fields in Q-217) advances personal TL.",
    "rules": "LAW-34 Choice-Bank Exemption: Grants +10 / +20 / +30 CP and is 100% exempt from the +10 CP Personal Hindrance creation cap.\n\n**Field Mitigation:** Equipping clean Down-Tier fabricated gear at or below personal TL (99.Tech.Equipment.Framework LAW-35) incurs 0 unfamiliarity penalty.\n\n**Permanent Buy-Off (LAW-24):** Acculturation and technical downtime study (1.07 SKILLS Q-186) plus 10 AP per +1 TL step (or 5 Technologist fields in Q-217) advances personal TL.",
    "special_rules": "LAW-34 Choice-Bank Exemption: Grants +10 / +20 / +30 CP and is 100% exempt from the +10 CP Personal Hindrance creation cap.\n\n**Field Mitigation:** Equipping clean Down-Tier fabricated gear at or below personal TL (99.Tech.Equipment.Framework LAW-35) incurs 0 unfamiliarity penalty.\n\n**Permanent Buy-Off (LAW-24):** Acculturation and technical downtime study (1.07 SKILLS Q-186) plus 10 AP per +1 TL step (or 5 Technologist fields in Q-217) advances personal TL.",
    "severity_tiers": [
      {
        "label": "10 CP (-1 Tech Level — TL 2 Industrial / Modern)",
        "cp": 10,
        "text": "Operates TL 0–2 tools, vehicles, and chemical-propellant firearms at **0 penalty**, while treating standard **TL 3** Space Age electronics, computers, and energy weapons as unfamiliar (**-5** technical checks / **-1** weapon Attack Rolls; -10 / -2 on TL 4; -15 / -3 on TL 5)."
      },
      {
        "label": "20 CP (-2 Tech Level — TL 1 Pre-Industrial / Metallurgical)",
        "cp": 20,
        "text": "Operates TL 0–1 blades, bows, armor, and pre-industrial craft at **0 penalty**, while struggling with **TL 2** industrial machinery (**-5** technical / **-1** weapon) and **TL 3** Space Age gear (**-10** technical / **-2** weapon)."
      },
      {
        "label": "30 CP (-3 Tech Level — TL 0 Stone / Primitive Luddite)",
        "cp": 30,
        "text": "Effectively a technological Luddite proficient natively only with **TL 0** primitive tools and weapons (**0 penalty**); suffers **-15** on technical/computer/piloting checks and **-3** on weapon Attack Rolls when attempting to use **TL 3** Space Age hardware (advancing personal TL in play costs **10 AP** per +1 TL step under LAW-24)."
      }
    ],
    "tier_costs": [
      10,
      20,
      30
    ],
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
    "body": "# Technologically Impaired (Low Tech)\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Choice-Bank Hindrance (Cap-Exempt)  \n**CP Granted**: 10 CP / 20 CP / 30 CP (100% Cap-Exempt within the Species & Faction TL / ML Choice Bank per LAW-34)  \n**Classification**: Mental / Background\n\n## Description\nCommon among Primitive world origins (1.05 ORIGINS Q-160), isolated frontier enclaves, or sheltered arcane purists, the character is baffled by standard Space Age technology. Every playable Operator begins on a universal Tech Level 3 (TL 3 — Space Age) baseline at 0 CP. Voluntarily reducing personal Tech Level within the Species & Faction TL / ML Choice Bank grants +10 CP per -1 TL step completely EXEMPT from the +10 CP Personal Hindrance Cap (LAW-34). Under LAW-35 (99.Tech.Equipment.Framework), unfamiliarity penalties apply strictly to hardware above the character's reduced personal TL (-5 per TL step on technical operation, repair, medical, computer, and piloting checks; -1 per TL step on weapon Attack Rolls; 0 penalty on equipment at or below their personal TL):\n\n## Mechanics & Severity\n### Tiers & Effects\n- **10 CP (-1 Tech Level — TL 2 Industrial / Modern):** Operates TL 0–2 tools, vehicles, and chemical-propellant firearms at **0 penalty**, while treating standard **TL 3** Space Age electronics, computers, and energy weapons as unfamiliar (**-5** technical checks / **-1** weapon Attack Rolls; -10 / -2 on TL 4; -15 / -3 on TL 5).\n- **20 CP (-2 Tech Level — TL 1 Pre-Industrial / Metallurgical):** Operates TL 0–1 blades, bows, armor, and pre-industrial craft at **0 penalty**, while struggling with **TL 2** industrial machinery (**-5** technical / **-1** weapon) and **TL 3** Space Age gear (**-10** technical / **-2** weapon).\n- **30 CP (-3 Tech Level — TL 0 Stone / Primitive Luddite):** Effectively a technological Luddite proficient natively only with **TL 0** primitive tools and weapons (**0 penalty**); suffers **-15** on technical/computer/piloting checks and **-3** on weapon Attack Rolls when attempting to use **TL 3** Space Age hardware (advancing personal TL in play costs **10 AP** per +1 TL step under LAW-24).\n\n## Special Rules & Buy-Off\nLAW-34 Choice-Bank Exemption: Grants +10 / +20 / +30 CP and is 100% exempt from the +10 CP Personal Hindrance creation cap.\n\n**Field Mitigation:** Equipping clean Down-Tier fabricated gear at or below personal TL (99.Tech.Equipment.Framework LAW-35) incurs 0 unfamiliarity penalty.\n\n**Permanent Buy-Off (LAW-24):** Acculturation and technical downtime study (1.07 SKILLS Q-186) plus 10 AP per +1 TL step (or 5 Technologist fields in Q-217) advances personal TL.",
    "full_text": "# Technologically Impaired (Low Tech)\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Choice-Bank Hindrance (Cap-Exempt)  \n**CP Granted**: 10 CP / 20 CP / 30 CP (100% Cap-Exempt within the Species & Faction TL / ML Choice Bank per LAW-34)  \n**Classification**: Mental / Background\n\n## Description\nCommon among Primitive world origins (1.05 ORIGINS Q-160), isolated frontier enclaves, or sheltered arcane purists, the character is baffled by standard Space Age technology. Every playable Operator begins on a universal Tech Level 3 (TL 3 — Space Age) baseline at 0 CP. Voluntarily reducing personal Tech Level within the Species & Faction TL / ML Choice Bank grants +10 CP per -1 TL step completely EXEMPT from the +10 CP Personal Hindrance Cap (LAW-34). Under LAW-35 (99.Tech.Equipment.Framework), unfamiliarity penalties apply strictly to hardware above the character's reduced personal TL (-5 per TL step on technical operation, repair, medical, computer, and piloting checks; -1 per TL step on weapon Attack Rolls; 0 penalty on equipment at or below their personal TL):\n\n## Mechanics & Severity\n### Tiers & Effects\n- **10 CP (-1 Tech Level — TL 2 Industrial / Modern):** Operates TL 0–2 tools, vehicles, and chemical-propellant firearms at **0 penalty**, while treating standard **TL 3** Space Age electronics, computers, and energy weapons as unfamiliar (**-5** technical checks / **-1** weapon Attack Rolls; -10 / -2 on TL 4; -15 / -3 on TL 5).\n- **20 CP (-2 Tech Level — TL 1 Pre-Industrial / Metallurgical):** Operates TL 0–1 blades, bows, armor, and pre-industrial craft at **0 penalty**, while struggling with **TL 2** industrial machinery (**-5** technical / **-1** weapon) and **TL 3** Space Age gear (**-10** technical / **-2** weapon).\n- **30 CP (-3 Tech Level — TL 0 Stone / Primitive Luddite):** Effectively a technological Luddite proficient natively only with **TL 0** primitive tools and weapons (**0 penalty**); suffers **-15** on technical/computer/piloting checks and **-3** on weapon Attack Rolls when attempting to use **TL 3** Space Age hardware (advancing personal TL in play costs **10 AP** per +1 TL step under LAW-24).\n\n## Special Rules & Buy-Off\nLAW-34 Choice-Bank Exemption: Grants +10 / +20 / +30 CP and is 100% exempt from the +10 CP Personal Hindrance creation cap.\n\n**Field Mitigation:** Equipping clean Down-Tier fabricated gear at or below personal TL (99.Tech.Equipment.Framework LAW-35) incurs 0 unfamiliarity penalty.\n\n**Permanent Buy-Off (LAW-24):** Acculturation and technical downtime study (1.07 SKILLS Q-186) plus 10 AP per +1 TL step (or 5 Technologist fields in Q-217) advances personal TL.",
    "source_doc": "operator/hindrances/1.09.MentalAndPsychological",
    "schema_version": "v6.309",
    "notes": "[Penalty] -3 to Tech Level Luddite\n[Penalty] -2 to Penalty\n[Penalty] -4 to Penalty\n[Penalty] -1 Tech Level\n[Rule] LAW-34 Choice-Bank Exemption: Grants +10 / +20 / +30 CP and is 100% exempt from the +10 CP Personal ...",
    "notesList": [
      "[Penalty] -3 to Tech Level Luddite",
      "[Penalty] -2 to Penalty",
      "[Penalty] -4 to Penalty",
      "[Penalty] -1 Tech Level",
      "[Rule] LAW-34 Choice-Bank Exemption: Grants +10 / +20 / +30 CP and is 100% exempt from the +10 CP Personal ..."
    ]
  },
  {
    "id": "disadvantage-species-tiburon-taboo",
    "code": "tiburon-taboo",
    "name": "Tiburon Taboo",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "domain": "Species Trait",
    "sub_category": "Mental",
    "classification": "Mental",
    "type": "Mental",
    "severity": "Fixed (5 CP Species Flaw)",
    "cp_label": "5 CP",
    "cp_granted_label": "5 CP",
    "refundCP": 5,
    "refundBP": 5,
    "cp_refund": 5,
    "cp_granted": 5,
    "cp": -5,
    "bp": -5,
    "costs": {
      "cp": -5,
      "bp": -5
    },
    "cap_exempt": true,
    "prerequisite": "None",
    "desc": "R-Brain hypertrophy and neurological taboo triggered by consuming mammalian or red meat.",
    "description": "R-Brain hypertrophy and neurological taboo triggered by consuming mammalian or red meat.",
    "mechanics": "Consuming mammalian or red meat induces hyper-plastic growth in the R-Brain and overt feral changes, imposing social Taboo stigma and involuntary frenzy checks.",
    "mechanic": "Consuming mammalian or red meat induces hyper-plastic growth in the R-Brain and overt feral changes, imposing social Taboo stigma and involuntary frenzy checks.",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -5 CP package offset.",
    "special_rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -5 CP package offset.",
    "keywords": "tiburon, taboo, neurological, frenzy, diet, aquarian, hindrance",
    "negative_keywords": "carnivore immunity, omnivore, calm composure",
    "modifiers": [],
    "body": "# Tiburon Taboo\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +5 CP (Cost: -5 CP)  \n**Type**: Mental  \n\n## Description\nR-Brain hypertrophy and neurological taboo triggered by consuming mammalian or red meat.\n\n## Mechanics & Severity\nConsuming mammalian or red meat induces hyper-plastic growth in the R-Brain and overt feral changes, imposing social Taboo stigma and involuntary frenzy checks.",
    "full_text": "# Tiburon Taboo\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +5 CP (Cost: -5 CP)  \n**Type**: Mental  \n\n## Description\nR-Brain hypertrophy and neurological taboo triggered by consuming mammalian or red meat.\n\n## Mechanics & Severity\nConsuming mammalian or red meat induces hyper-plastic growth in the R-Brain and overt feral changes, imposing social Taboo stigma and involuntary frenzy checks.",
    "notes": "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -5 CP package o...",
    "notesList": [
      "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -5 CP package o..."
    ]
  },
  {
    "id": "disadvantage-unlucky",
    "v6_id": "hindrance_unlucky",
    "code": "unlucky",
    "name": "Unlucky",
    "category": "disadvantages",
    "disadvantage_type": "Personal Hindrance",
    "domain": "Mental & Psychological",
    "sub_category": "Metaphysical / Karma",
    "classification": "Mental & Psychological",
    "type": "Mental & Psychological",
    "severity": "Multi-Tier (3 / 6 / 9 CP)",
    "cp_label": "3 CP / 6 CP / 9 CP",
    "cp_granted_label": "3 CP / 6 CP / 9 CP",
    "refundCP": 3,
    "refundBP": 3,
    "cp_refund": 3,
    "cp_granted": 3,
    "cp": -3,
    "bp": -3,
    "costs": {
      "cp": -3,
      "bp": -3
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "Probability and cosmic synchronicity actively conspire against the character.",
    "description": "Probability and cosmic synchronicity actively conspire against the character.",
    "mechanics": "Permanently reduces the character's maximum **Karma Pool** (1.01.Karma Q-011 Base 3 KP, resetting per game session rather than via rest) by:\n  * **3 CP:** **-2** to Karma Pool maximum (Base 3 KP becomes **1 KP** before *Karmic Blessing* purchases in 1.08.KarmaFeatures Q-214).\n  * **6 CP:** **-4** to Karma Pool maximum (Base 3 KP becomes **-1 KP** Karmic Debt).\n  * **9 CP:** **-6** to Karma Pool maximum (Base 3 KP becomes **-3 KP** Karmic Debt).\n\n**Karmic Debt (0 or Negative Pool & -(CHA + 1) Floor):**\nThere is no minimum floor above the character's **-(CHA + 1)** Karmic Debt ceiling (**LAW-19**). If *Unlucky* reduces a character's maximum Karma Pool to 0 or into negative numbers (**Karmic Debt**), the character begins every game session owing the Architect automatic bad-luck reversals, imposed Disadvantage rolls, or complications equal to their negative Karma balance before they can accumulate positive Karma in play.",
    "mechanic": "Permanently reduces the character's maximum **Karma Pool** (1.01.Karma Q-011 Base 3 KP, resetting per game session rather than via rest) by:\n  * **3 CP:** **-2** to Karma Pool maximum (Base 3 KP becomes **1 KP** before *Karmic Blessing* purchases in 1.08.KarmaFeatures Q-214).\n  * **6 CP:** **-4** to Karma Pool maximum (Base 3 KP becomes **-1 KP** Karmic Debt).\n  * **9 CP:** **-6** to Karma Pool maximum (Base 3 KP becomes **-3 KP** Karmic Debt).\n\n**Karmic Debt (0 or Negative Pool & -(CHA + 1) Floor):**\nThere is no minimum floor above the character's **-(CHA + 1)** Karmic Debt ceiling (**LAW-19**). If *Unlucky* reduces a character's maximum Karma Pool to 0 or into negative numbers (**Karmic Debt**), the character begins every game session owing the Architect automatic bad-luck reversals, imposed Disadvantage rolls, or complications equal to their negative Karma balance before they can accumulate positive Karma in play.",
    "mitigation": "Purchasing Karmic Blessing (Q-214) offsets reduced Max KP within the LAW-19 ceiling, or accepting early-session Karmic Debt complications clears negative balance.",
    "buyoff_rule": "Breaking the underlying jinx, planar curse, or karmic imbalance in play plus 3, 6, or 9 AP permanently buys off Unlucky.",
    "rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Purchasing Karmic Blessing (Q-214) offsets reduced Max KP within the LAW-19 ceiling, or accepting early-session Karmic Debt complications clears negative balance.\n\n**Permanent Buy-Off (LAW-24):** Breaking the underlying jinx, planar curse, or karmic imbalance in play plus 3, 6, or 9 AP permanently buys off Unlucky.",
    "special_rules": "LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Purchasing Karmic Blessing (Q-214) offsets reduced Max KP within the LAW-19 ceiling, or accepting early-session Karmic Debt complications clears negative balance.\n\n**Permanent Buy-Off (LAW-24):** Breaking the underlying jinx, planar curse, or karmic imbalance in play plus 3, 6, or 9 AP permanently buys off Unlucky.",
    "severity_tiers": [
      {
        "label": "3 CP",
        "cp": 3,
        "text": "**-2** to Karma Pool maximum (Base 3 KP becomes **1 KP** before *Karmic Blessing* purchases in 1.08.KarmaFeatures Q-214)."
      },
      {
        "label": "6 CP",
        "cp": 6,
        "text": "**-4** to Karma Pool maximum (Base 3 KP becomes **-1 KP** Karmic Debt)."
      },
      {
        "label": "9 CP",
        "cp": 9,
        "text": "**-6** to Karma Pool maximum (Base 3 KP becomes **-3 KP** Karmic Debt)."
      }
    ],
    "tier_costs": [
      3,
      6,
      9
    ],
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
    "body": "# Unlucky\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP / 6 CP / 9 CP  \n**Classification**: Metaphysical / Karma\n\n## Description\nProbability and cosmic synchronicity actively conspire against the character.\n\n## Mechanics & Severity\nPermanently reduces the character's maximum **Karma Pool** (1.01.Karma Q-011 Base 3 KP, resetting per game session rather than via rest) by:\n  * **3 CP:** **-2** to Karma Pool maximum (Base 3 KP becomes **1 KP** before *Karmic Blessing* purchases in 1.08.KarmaFeatures Q-214).\n  * **6 CP:** **-4** to Karma Pool maximum (Base 3 KP becomes **-1 KP** Karmic Debt).\n  * **9 CP:** **-6** to Karma Pool maximum (Base 3 KP becomes **-3 KP** Karmic Debt).\n\n**Karmic Debt (0 or Negative Pool & -(CHA + 1) Floor):**\nThere is no minimum floor above the character's **-(CHA + 1)** Karmic Debt ceiling (**LAW-19**). If *Unlucky* reduces a character's maximum Karma Pool to 0 or into negative numbers (**Karmic Debt**), the character begins every game session owing the Architect automatic bad-luck reversals, imposed Disadvantage rolls, or complications equal to their negative Karma balance before they can accumulate positive Karma in play.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Purchasing Karmic Blessing (Q-214) offsets reduced Max KP within the LAW-19 ceiling, or accepting early-session Karmic Debt complications clears negative balance.\n\n**Permanent Buy-Off (LAW-24):** Breaking the underlying jinx, planar curse, or karmic imbalance in play plus 3, 6, or 9 AP permanently buys off Unlucky.",
    "full_text": "# Unlucky\n\n**Category**: Hindrances & Disadvantages (Mental & Psychological)  \n**Disadvantage Type**: Personal Hindrance  \n**CP Granted**: 3 CP / 6 CP / 9 CP  \n**Classification**: Metaphysical / Karma\n\n## Description\nProbability and cosmic synchronicity actively conspire against the character.\n\n## Mechanics & Severity\nPermanently reduces the character's maximum **Karma Pool** (1.01.Karma Q-011 Base 3 KP, resetting per game session rather than via rest) by:\n  * **3 CP:** **-2** to Karma Pool maximum (Base 3 KP becomes **1 KP** before *Karmic Blessing* purchases in 1.08.KarmaFeatures Q-214).\n  * **6 CP:** **-4** to Karma Pool maximum (Base 3 KP becomes **-1 KP** Karmic Debt).\n  * **9 CP:** **-6** to Karma Pool maximum (Base 3 KP becomes **-3 KP** Karmic Debt).\n\n**Karmic Debt (0 or Negative Pool & -(CHA + 1) Floor):**\nThere is no minimum floor above the character's **-(CHA + 1)** Karmic Debt ceiling (**LAW-19**). If *Unlucky* reduces a character's maximum Karma Pool to 0 or into negative numbers (**Karmic Debt**), the character begins every game session owing the Architect automatic bad-luck reversals, imposed Disadvantage rolls, or complications equal to their negative Karma balance before they can accumulate positive Karma in play.\n\n## Special Rules & Buy-Off\nLAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.\n\n**Field Mitigation:** Purchasing Karmic Blessing (Q-214) offsets reduced Max KP within the LAW-19 ceiling, or accepting early-session Karmic Debt complications clears negative balance.\n\n**Permanent Buy-Off (LAW-24):** Breaking the underlying jinx, planar curse, or karmic imbalance in play plus 3, 6, or 9 AP permanently buys off Unlucky.",
    "source_doc": "operator/hindrances/1.09.MentalAndPsychological",
    "schema_version": "v6.309",
    "notes": "[Penalty] -2 to Karma Pool maximum\n[Penalty] -4 to Karma Pool maximum\n[Penalty] -6 to Karma Pool maximum\n[Penalty] -2 to Karma Pool\n[Penalty] -4 to Karma Pool\n[Penalty] -6 to Karma Pool\n[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ...",
    "notesList": [
      "[Penalty] -2 to Karma Pool maximum",
      "[Penalty] -4 to Karma Pool maximum",
      "[Penalty] -6 to Karma Pool maximum",
      "[Penalty] -2 to Karma Pool",
      "[Penalty] -4 to Karma Pool",
      "[Penalty] -6 to Karma Pool",
      "[Rule] LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 ..."
    ]
  },
  {
    "id": "disadvantage-vow",
    "code": "vow",
    "name": "Vow",
    "category": "disadvantages",
    "disadvantage_type": "Disadvantage",
    "domain": "General",
    "sub_category": "General",
    "classification": "General",
    "type": "General",
    "severity": "Fixed (1 CP)",
    "cp_label": "1 CP",
    "cp_granted_label": "1 CP",
    "refundCP": 1,
    "refundBP": 1,
    "cp_refund": 1,
    "cp_granted": 1,
    "cp": -1,
    "bp": -1,
    "costs": {
      "cp": -1,
      "bp": -1
    },
    "cap_exempt": false,
    "prerequisite": "None",
    "desc": "A sacred oath or personal pledge that restricts behavior and demands personal sacrifice.",
    "description": "A sacred oath or personal pledge that restricts behavior and demands personal sacrifice.",
    "mechanics": "### Tiers & Effects\n- **Minor (1 CP)**: Abstinence, vegetarianism, or minor behavioral pledge.\n- **Moderate (2 CP)**: Strict oath of poverty, chastity, or protection.\n- **Major (3 CP)**: Life-defining sacred vow that dictates all major decisions.",
    "mechanic": "### Tiers & Effects\n- **Minor (1 CP)**: Abstinence, vegetarianism, or minor behavioral pledge.\n- **Moderate (2 CP)**: Strict oath of poverty, chastity, or protection.\n- **Major (3 CP)**: Life-defining sacred vow that dictates all major decisions.",
    "mitigation": "",
    "buyoff_rule": "",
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
    "body": "# Vow\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Psychological / Social\n\n## Description\nA sacred oath or personal pledge that restricts behavior and demands personal sacrifice.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Abstinence, vegetarianism, or minor behavioral pledge.\n- **Moderate (2 CP)**: Strict oath of poverty, chastity, or protection.\n- **Major (3 CP)**: Life-defining sacred vow that dictates all major decisions.",
    "full_text": "# Vow\n\n**Category**: Hindrances & Disadvantages  \n**CP Granted**: 1 / 2 / 3 CP  \n**Type**: Psychological / Social\n\n## Description\nA sacred oath or personal pledge that restricts behavior and demands personal sacrifice.\n\n## Mechanics\n### Tiers & Effects\n- **Minor (1 CP)**: Abstinence, vegetarianism, or minor behavioral pledge.\n- **Moderate (2 CP)**: Strict oath of poverty, chastity, or protection.\n- **Major (3 CP)**: Life-defining sacred vow that dictates all major decisions."
  },
  {
    "id": "disadvantage-species-vulnerable-to-sunlight",
    "code": "vulnerable-to-sunlight",
    "name": "Vulnerable to Sunlight",
    "category": "disadvantages",
    "disadvantage_type": "Species Disadvantage",
    "domain": "Species Trait",
    "sub_category": "Meta",
    "classification": "Meta",
    "type": "Meta",
    "severity": "Fixed (4 CP Species Flaw)",
    "cp_label": "4 CP",
    "cp_granted_label": "4 CP",
    "refundCP": 4,
    "refundBP": 4,
    "cp_refund": 4,
    "cp_granted": 4,
    "cp": -4,
    "bp": -4,
    "costs": {
      "cp": -4,
      "bp": -4
    },
    "cap_exempt": true,
    "prerequisite": "Native to Darklands / Shadow Realms",
    "desc": "Take 1 Sta damage per hour in sunlight. Req: Native to Darklands/Shadow.",
    "description": "Take 1 Sta damage per hour in sunlight. Req: Native to Darklands/Shadow.",
    "mechanics": "Requirements: Native to Darklands / Shadow Realms. Cellular and metaphysical degradation occurs under direct solar ultraviolet bombardment. The character suffers 1 point of Stamina damage for every cumulative hour spent in direct sunlight without specialized protective full-body thermal cloaks.",
    "mechanic": "Requirements: Native to Darklands / Shadow Realms. Cellular and metaphysical degradation occurs under direct solar ultraviolet bombardment. The character suffers 1 point of Stamina damage for every cumulative hour spent in direct sunlight without specialized protective full-body thermal cloaks.",
    "mitigation": "",
    "buyoff_rule": "",
    "rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package offset.",
    "special_rules": "Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package offset.",
    "keywords": "vulnerable to sunlight, hindrance, penalty, meta, damage, sunlight",
    "negative_keywords": "perfection, flawless, unyielding, invulnerable",
    "modifiers": [],
    "body": "# Vulnerable to Sunlight\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Meta  \n**Prerequisites**: Native to Darklands / Shadow Realms  \n\n## Description\nTake 1 Sta damage per hour in sunlight. Req: Native to Darklands/Shadow.\n\n## Mechanics & Severity\nRequirements: Native to Darklands / Shadow Realms. Cellular and metaphysical degradation occurs under direct solar ultraviolet bombardment. The character suffers 1 point of Stamina damage for every cumulative hour spent in direct sunlight without specialized protective full-body thermal cloaks.",
    "full_text": "# Vulnerable to Sunlight\n\n**Category**: Species Disadvantages (CP Reduction)  \n**CP Refund**: +4 CP (Cost: -4 CP)  \n**Type**: Meta  \n**Prerequisites**: Native to Darklands / Shadow Realms  \n\n## Description\nTake 1 Sta damage per hour in sunlight. Req: Native to Darklands/Shadow.\n\n## Mechanics & Severity\nRequirements: Native to Darklands / Shadow Realms. Cellular and metaphysical degradation occurs under direct solar ultraviolet bombardment. The character suffers 1 point of Stamina damage for every cumulative hour spent in direct sunlight without specialized protective full-body thermal cloaks.",
    "notes": "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package o...\n[Prerequisite] Native to Darklands / Shadow Realms",
    "notesList": [
      "[Rule] Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -4 CP package o...",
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
  const normStrip = (s) => String(s || '').toLowerCase().replace(/\((?:low\s+tech|low\s+meta)\)/gi, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const strippedRawName = normStrip(rawName);

  const canonical = DEFAULT_SPECIES_DISADVANTAGES.find(d =>
    (d.id && (d.id.toLowerCase() === cleanId.toLowerCase() || d.id.toLowerCase().replace(/^disadvantage-/, '') === cleanId.toLowerCase().replace(/^disadvantage-/, ''))) ||
    (d.v6_id && d.v6_id.toLowerCase() === cleanId.toLowerCase()) ||
    (d.name && (d.name.toLowerCase() === rawName.toLowerCase() || (strippedRawName && normStrip(d.name) === strippedRawName))) ||
    (Array.isArray(d.aliases) && d.aliases.some(a => String(a).toLowerCase() === rawName.toLowerCase())) ||
    (d.code && d.code.toLowerCase() === rawName.toLowerCase())
  );

  const name = canonical?.name || rawName;
  const id = rawObj.id || canonical?.id || cleanId;
  const category = 'disadvantages';
  const disadvantage_type = rawObj.disadvantage_type || canonical?.disadvantage_type || rawObj.type || canonical?.type || 'Personal Hindrance';
  const domain = rawObj.domain || canonical?.domain || rawObj.classification || canonical?.classification || 'General';
  const classification = rawObj.classification || canonical?.classification || domain;
  const refundCP = Number(rawObj.refundCP ?? canonical?.refundCP ?? rawObj.cp_refund ?? (rawObj.cp !== undefined ? Math.abs(Number(rawObj.cp)) : (canonical?.cp !== undefined ? Math.abs(Number(canonical.cp)) : 3))) || 0;
  const cp = rawObj.cp !== undefined ? Number(rawObj.cp) : (canonical?.cp !== undefined ? Number(canonical.cp) : -refundCP);
  const bp = rawObj.bp !== undefined ? Number(rawObj.bp) : (canonical?.bp !== undefined ? Number(canonical.bp) : cp);
  const desc = rawObj.description || rawObj.desc || canonical?.description || canonical?.desc || '';
  const mechanic = rawObj.mechanic || rawObj.mechanics || canonical?.mechanic || canonical?.mechanics || '';
  const prerequisite = rawObj.prerequisite || canonical?.prerequisite || 'None';
  const rules = rawObj.rules || rawObj.special_rules || canonical?.rules || canonical?.special_rules || `Hindrance: Grants ${refundCP} CP refund upon selection.`;
  const body = rawObj.body || rawObj.full_text || canonical?.body || canonical?.full_text || '';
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
    domain,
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
    cap_exempt: rawObj.cap_exempt !== undefined ? Boolean(rawObj.cap_exempt) : Boolean(canonical?.cap_exempt),
    prerequisite,
    desc,
    description: desc,
    mechanic,
    mechanics: mechanic,
    rules,
    special_rules: rules,
    body,
    full_text: body,
    modifiers,
    notes,
    notesList
  };
};

export const getEnrichedDisadvantageData = getEnrichedHindranceData;
