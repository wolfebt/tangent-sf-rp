---
id: disadvantage-poor
v6_id: hindrance_poor
name: Poor
category: disadvantages
disadvantage_type: Personal Hindrance
domain: Social & Background
sub_category: Resource
classification: Social & Background
type: Social & Background
severity: Multi-Tier (3 / 6 / 9 CP)
cp_label: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)
cp_granted_label: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)
bp_granted: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)
cp_granted: 3
refundCP: 3
refundBP: 3
cp_refund: 3
cp: -3
bp: -3
costs:
  cp: -3
  bp: -3
cap_exempt: false
tier_costs:
  - 3
  - 6
  - 9
severity_tiers:
  - label: Minor (3 CP)
    cp: 3
    text: >-
      Apply **-4 to Starting Wealth Score (WS)**. Starts with worn, basic
      second-hand gear only.
  - label: Moderate (6 CP)
    cp: 6
    text: >-
      Apply **-8 to Starting Wealth Score (WS)**. Impoverished; starts with
      practically nothing beyond the clothes on their back and minimal personal
      effects.
  - label: Major (9 CP)
    cp: 9
    text: >-
      Apply **-12 to Starting Wealth Score (WS)**. Whenever *Poor* reduces total
      Wealth Score to **0 or negative**, Auto-Buy purchasing power drops to **0
      Cr** and negative WS denotes active **Debt** to dangerous creditors,
      syndicate collectors, or loan sharks—meaning any liquid income or salvage
      shares earned in play are immediately garnished until both the EUFT Credit
      principal (Value[Target Restored WS]) and the **3, 6, or 9 AP** Hindrance
      buy-off (**LAW-24**) are satisfied.
description: >-
  The character enters play with significantly diminished financial leverage,
  worn kit, or crushing financial baggage (1.01.StartingWealthAndMeta Q-007,
  2.00 ECONOMATRIX, & 2.00.WealthAndLiquidity). Subtract the selected tier
  directly from the character's Composite Starting Wealth Score (Occupation Base
  WS + Faction WS + Origin WS + Practiced Vocation Stage Bonus [+1 to +6 WS per
  LAW-15] + Trait Modifiers [max +2 WS per LAW-04]; Poor does not stack with the
  standalone EUFT WS 0 Indebted [-5 CP] tier in 00.02 Section III.3):
mechanic: >-
  ### Tiers & Effects

  - **Minor (3 CP):** Apply **-4 to Starting Wealth Score (WS)**. Starts with
  worn, basic second-hand gear only.

  - **Moderate (6 CP):** Apply **-8 to Starting Wealth Score (WS)**.
  Impoverished; starts with practically nothing beyond the clothes on their back
  and minimal personal effects.

  - **Major (9 CP):** Apply **-12 to Starting Wealth Score (WS)**. Whenever
  *Poor* reduces total Wealth Score to **0 or negative**, Auto-Buy purchasing
  power drops to **0 Cr** and negative WS denotes active **Debt** to dangerous
  creditors, syndicate collectors, or loan sharks—meaning any liquid income or
  salvage shares earned in play are immediately garnished until both the EUFT
  Credit principal (Value[Target Restored WS]) and the **3, 6, or 9 AP**
  Hindrance buy-off (**LAW-24**) are satisfied.
mitigation: >-
  Field-scavenged gear, squad liquid-Credit pooling (Wealth Scores themselves
  never pool per [00.02]), or faction-issued mission loadouts.
buyoff_rule: >-
  Paying off the EUFT Credit principal (Value[Target Restored WS] in
  [2.00.WealthAndLiquidity]) and spending 3, 6, or 9 AP restores the lost Wealth
  Score.
rules: >-
  LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP
  cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation
  buy-off costs 1 AP per 1 CP actually gained.


  **Field Mitigation:** Field-scavenged gear, squad liquid-Credit pooling
  (Wealth Scores themselves never pool per [00.02]), or faction-issued mission
  loadouts.


  **Permanent Buy-Off (LAW-24):** Paying off the EUFT Credit principal
  (Value[Target Restored WS] in [2.00.WealthAndLiquidity]) and spending 3, 6, or
  9 AP restores the lost Wealth Score.
modifiers:
  - target: Wealth Score
    type: skill
    value: -4
    mode: penalty
    description: '-4 to Wealth Score'
  - target: Wealth Score
    type: skill
    value: -8
    mode: penalty
    description: '-8 to Wealth Score'
  - target: Wealth Score
    type: skill
    value: -12
    mode: penalty
    description: '-12 to Wealth Score'
  - target: Wealth
    type: wealth
    value: -4
    mode: penalty
    description: '-4 Wealth Score'
  - target: Wealth
    type: wealth
    value: -8
    mode: penalty
    description: '-8 Wealth Score'
  - target: Wealth
    type: wealth
    value: -12
    mode: penalty
    description: '-12 Wealth Score'
keywords: 'poor, hindrance, penalty, general, starting, severe'
negative_keywords: 'perfection, flawless, unyielding, invulnerable'
source_doc: operator/hindrances/1.09.SocialAndBackground
schema_version: v6.309
---
# Poor

**Category**: Hindrances & Disadvantages (Social & Background)  
**Disadvantage Type**: Personal Hindrance  
**CP Granted**: 3 CP (Minor) / 6 CP (Moderate) / 9 CP (Major)  
**Classification**: Resource

## Description
The character enters play with significantly diminished financial leverage, worn kit, or crushing financial baggage (1.01.StartingWealthAndMeta Q-007, 2.00 ECONOMATRIX, & 2.00.WealthAndLiquidity). Subtract the selected tier directly from the character's Composite Starting Wealth Score (Occupation Base WS + Faction WS + Origin WS + Practiced Vocation Stage Bonus [+1 to +6 WS per LAW-15] + Trait Modifiers [max +2 WS per LAW-04]; Poor does not stack with the standalone EUFT WS 0 Indebted [-5 CP] tier in 00.02 Section III.3):

## Mechanics & Severity
### Tiers & Effects
- **Minor (3 CP):** Apply **-4 to Starting Wealth Score (WS)**. Starts with worn, basic second-hand gear only.
- **Moderate (6 CP):** Apply **-8 to Starting Wealth Score (WS)**. Impoverished; starts with practically nothing beyond the clothes on their back and minimal personal effects.
- **Major (9 CP):** Apply **-12 to Starting Wealth Score (WS)**. Whenever *Poor* reduces total Wealth Score to **0 or negative**, Auto-Buy purchasing power drops to **0 Cr** and negative WS denotes active **Debt** to dangerous creditors, syndicate collectors, or loan sharks—meaning any liquid income or salvage shares earned in play are immediately garnished until both the EUFT Credit principal (Value[Target Restored WS]) and the **3, 6, or 9 AP** Hindrance buy-off (**LAW-24**) are satisfied.

## Special Rules & Buy-Off
LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.

**Field Mitigation:** Field-scavenged gear, squad liquid-Credit pooling (Wealth Scores themselves never pool per [00.02]), or faction-issued mission loadouts.

**Permanent Buy-Off (LAW-24):** Paying off the EUFT Credit principal (Value[Target Restored WS] in [2.00.WealthAndLiquidity]) and spending 3, 6, or 9 AP restores the lost Wealth Score.
