---
id: occupation-merchant
v6_id: occupation_merchant
queue_id: Q-180
name: Merchant
category: occupations
field: Commerce & Trade
base_ws: 5
starting_wealth: 5
wealth_modifier: Base WS 5
economic_context: Commercial enterprise & capital leverage
overview: ''
recommended_feature_category: Skill Features
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
professional_skills: &ref_0
  - Social (Any)
  - Knowledge (Appraisal)
  - Knowledge (Business)
  - Knowledge (Logistics)
  - Knowledge (Trade)
  - Vocation (Broker)
  - Vocation (Transporter)
recommended_skills: *ref_0
archetypes:
  - The Quartermaster
  - The Vagabond
  - The Munitions Magnate
  - The Smuggler
  - The Pioneer
  - The Envoy
  - The Broker
  - The Archivist
traits:
  - Background
  - Trade Tools
  - High Pay
  - Professionalism
  - Adaptability
  - Appraisal
  - Business Acumen
  - Charismatic
  - Cultural Alertness
  - Languages
  - Logistics
  - Negotiation
  - Networking
  - Product Knowledge
  - Resourcefulness
  - Risk Management
traits_detail:
  - id: trait-background
    name: Background
    tier: Common
    classification: Occupational Trait
    description: >-
      Prior career as a starship pilot, syndicate administrator, frontier scout,
      or diplomatic envoy before entering independent commerce.
    desc: >-
      Prior career as a starship pilot, syndicate administrator, frontier scout,
      or diplomatic envoy before entering independent commerce.
    mechanic: >-
      Gain 1 Occupational Trait from a chosen Secondary Occupation (and unlock
      that Secondary Occupation's trait roster and Curated Recommended Features
      at -1 CP for subsequent 1-CP / 1-AP customization; does not grant a second
      20-SP pool or second Base WS). May be taken multiple times, selecting a
      different trait each time.
    mechanics: >-
      Gain 1 Occupational Trait from a chosen Secondary Occupation (and unlock
      that Secondary Occupation's trait roster and Curated Recommended Features
      at -1 CP for subsequent 1-CP / 1-AP customization; does not grant a second
      20-SP pool or second Base WS). May be taken multiple times, selecting a
      different trait each time.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-trade-tools
    name: Trade Tools
    tier: Common
    classification: Occupational Trait
    description: >-
      Molecular assay loupes, encrypted biometric escrow slates, portable stasis
      sample coffers, counterfeit detectors, or cargo manifest transponders.
    desc: >-
      Molecular assay loupes, encrypted biometric escrow slates, portable stasis
      sample coffers, counterfeit detectors, or cargo manifest transponders.
    mechanic: >-
      +2 Equipment bonus for occupational gear requisition and job-specific
      appraisal, brokerage, or cargo-handling tool checks
      (2.00.CraftingAndValuation).
    mechanics: >-
      +2 Equipment bonus for occupational gear requisition and job-specific
      appraisal, brokerage, or cargo-handling tool checks
      (2.00.CraftingAndValuation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-high-pay
    name: High Pay
    tier: Common
    classification: Occupational Trait
    description: >-
      Retained trade-house dividends, high-margin arbitrage reserves, or
      chartered merchant-prince credit lines.
    desc: >-
      Retained trade-house dividends, high-margin arbitrage reserves, or
      chartered merchant-prince credit lines.
    mechanic: >-
      +2 Starting Wealth Score (WS) bonus (subject to the global Max *+2 WS
      Background Trait Cap** across all Faction, Origin, and Occupation Traits
      combined; further starting Wealth increases use Benefit [Wealth] in
      1.08.GeneralFeatures or EUFT CP-to-WS tiers in 2.00.WealthAndLiquidity)*.
    mechanics: >-
      +2 Starting Wealth Score (WS) bonus (subject to the global Max *+2 WS
      Background Trait Cap** across all Faction, Origin, and Occupation Traits
      combined; further starting Wealth increases use Benefit [Wealth] in
      1.08.GeneralFeatures or EUFT CP-to-WS tiers in 2.00.WealthAndLiquidity)*.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-professionalism
    name: Professionalism
    tier: Common
    classification: Occupational Trait
    description: >-
      Bonded guild standing, honored letters of credit, and trusted commercial
      reputation across major exchanges and starports.
    desc: >-
      Bonded guild standing, honored letters of credit, and trusted commercial
      reputation across major exchanges and starports.
    mechanic: >-
      +2 Reputation bonus within relevant mercantile, banking, customs, or guild
      circles.
    mechanics: >-
      +2 Reputation bonus within relevant mercantile, banking, customs, or guild
      circles.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-adaptability
    name: Adaptability
    tier: Basic
    classification: Occupational Trait
    description: >-
      Merchants are adaptable and can quickly adjust their strategies to
      changing market conditions. They can thrive in different environments and
      make the most of any situation.
    desc: >-
      Merchants are adaptable and can quickly adjust their strategies to
      changing market conditions. They can thrive in different environments and
      make the most of any situation.
    mechanic: >-
      +2 bonus to one specific Skill Check; may reassign the chosen Skill daily
      after a Full Rest.
    mechanics: >-
      +2 bonus to one specific Skill Check; may reassign the chosen Skill daily
      after a Full Rest.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-appraisal
    name: Appraisal
    tier: Basic
    classification: Occupational Trait
    description: >-
      Merchants have the ability to accurately assess the value of items,
      whether it's rare artifacts, technology, or resources. They can quickly
      determine the worth of goods and negotiate fair prices.
    desc: >-
      Merchants have the ability to accurately assess the value of items,
      whether it's rare artifacts, technology, or resources. They can quickly
      determine the worth of goods and negotiate fair prices.
    mechanic: +2 bonus to Knowledge (Appraisal) checks (1.07.Mental.Knowledge).
    mechanics: +2 bonus to Knowledge (Appraisal) checks (1.07.Mental.Knowledge).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-business-acumen
    name: Business Acumen
    tier: Basic
    classification: Occupational Trait
    description: >-
      Merchants have a keen understanding of economics and market trends. They
      know how to identify profitable opportunities and make wise investments.
    desc: >-
      Merchants have a keen understanding of economics and market trends. They
      know how to identify profitable opportunities and make wise investments.
    mechanic: >-
      +2 bonus to Vocation (Broker) checks (1.07.Mental.Vocation) and Knowledge
      (Business) / Knowledge (Trade) checks (1.07.Mental.Knowledge &
      1.07.Mental.Knowledge.N_T; non-stacking on the same check per LAW-04).
    mechanics: >-
      +2 bonus to Vocation (Broker) checks (1.07.Mental.Vocation) and Knowledge
      (Business) / Knowledge (Trade) checks (1.07.Mental.Knowledge &
      1.07.Mental.Knowledge.N_T; non-stacking on the same check per LAW-04).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-charismatic
    name: Charismatic
    tier: Basic
    classification: Occupational Trait
    description: >-
      Merchants possess charisma and charm, making them persuasive and likable.
      They can easily win over potential customers and build long-lasting
      relationships.
    desc: >-
      Merchants possess charisma and charm, making them persuasive and likable.
      They can easily win over potential customers and build long-lasting
      relationships.
    mechanic: May Take 10 on Diplomacy checks (1.07.Social.Manipulation).
    mechanics: May Take 10 on Diplomacy checks (1.07.Social.Manipulation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-cultural-alertness
    name: Cultural Alertness
    tier: Basic
    classification: Occupational Trait
    description: >-
      Merchants are culturally aware and sensitive. They understand different
      customs, traditions, and etiquette, allowing them to navigate diverse
      markets and build relationships with customers from various backgrounds.
    desc: >-
      Merchants are culturally aware and sensitive. They understand different
      customs, traditions, and etiquette, allowing them to navigate diverse
      markets and build relationships with customers from various backgrounds.
    mechanic: +2 bonus to Knowledge (Culture) checks (1.07.Mental.Knowledge).
    mechanics: +2 bonus to Knowledge (Culture) checks (1.07.Mental.Knowledge).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-languages
    name: Languages
    tier: Basic
    classification: Occupational Trait
    description: >-
      Merchants often possess linguistic skills, enabling them to communicate
      with customers and suppliers who speak different languages. This skill can
      help them expand their reach and negotiate better deals.
    desc: >-
      Merchants often possess linguistic skills, enabling them to communicate
      with customers and suppliers who speak different languages. This skill can
      help them expand their reach and negotiate better deals.
    mechanic: +2 bonus to Knowledge (Language) checks (1.07.Mental.Knowledge).
    mechanics: +2 bonus to Knowledge (Language) checks (1.07.Mental.Knowledge).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-logistics
    name: Logistics
    tier: Basic
    classification: Occupational Trait
    description: >-
      Merchants have a strong understanding of logistics and supply chain
      management. They can efficiently transport goods, manage inventory, and
      optimize distribution to maximize efficiency and minimize costs.
    desc: >-
      Merchants have a strong understanding of logistics and supply chain
      management. They can efficiently transport goods, manage inventory, and
      optimize distribution to maximize efficiency and minimize costs.
    mechanic: >-
      +2 bonus to EUFT Wealth Checks (2.00.WealthAndLiquidity) and Knowledge
      (Logistics) checks (1.07.Mental.Knowledge).
    mechanics: >-
      +2 bonus to EUFT Wealth Checks (2.00.WealthAndLiquidity) and Knowledge
      (Logistics) checks (1.07.Mental.Knowledge).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-negotiation
    name: Negotiation
    tier: Basic
    classification: Occupational Trait
    description: >-
      Merchants excel at bargaining and negotiating deals. They have the ability
      to persuade others and get the best prices for their goods or services.
    desc: >-
      Merchants excel at bargaining and negotiating deals. They have the ability
      to persuade others and get the best prices for their goods or services.
    mechanic: >-
      +1 bonus to all Social Manipulation Skills (1.07.Social.Manipulation;
      obeys Cross-Pillar Non-Stacking with identical +1 Social Manipulation
      background traits).
    mechanics: >-
      +1 bonus to all Social Manipulation Skills (1.07.Social.Manipulation;
      obeys Cross-Pillar Non-Stacking with identical +1 Social Manipulation
      background traits).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-networking
    name: Networking
    tier: Basic
    classification: Occupational Trait
    description: >-
      Merchants have a wide network of contacts and connections. They know the
      right people to get information, find buyers or sellers, and establish
      lucrative partnerships.
    desc: >-
      Merchants have a wide network of contacts and connections. They know the
      right people to get information, find buyers or sellers, and establish
      lucrative partnerships.
    mechanic: >-
      Roll Gather Information (Diplomacy / Streetwise) checks at Advantage
      (+1d10, keep highest 2 dice; 1.07.Mechanics.SynergyAndAdvantage).
    mechanics: >-
      Roll Gather Information (Diplomacy / Streetwise) checks at Advantage
      (+1d10, keep highest 2 dice; 1.07.Mechanics.SynergyAndAdvantage).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-product-knowledge
    name: Product Knowledge
    tier: Basic
    classification: Occupational Trait
    description: >-
      Merchants have in-depth knowledge about the products they sell. They
      understand their features, benefits, and potential uses, allowing them to
      effectively market and sell their goods.
    desc: >-
      Merchants have in-depth knowledge about the products they sell. They
      understand their features, benefits, and potential uses, allowing them to
      effectively market and sell their goods.
    mechanic: >-
      +2 bonus to one chosen Knowledge or Vocation Skill tied to the character's
      primary traded goods (non-stacking with Appraisal or Business Acumen on
      the same skill per LAW-04).
    mechanics: >-
      +2 bonus to one chosen Knowledge or Vocation Skill tied to the character's
      primary traded goods (non-stacking with Appraisal or Business Acumen on
      the same skill per LAW-04).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-resourcefulness
    name: Resourcefulness
    tier: Basic
    classification: Occupational Trait
    description: >-
      Merchants are resourceful and can find creative solutions to problems.
      They can adapt to unexpected situations, overcome obstacles, and turn
      challenges into opportunities.
    desc: >-
      Merchants are resourceful and can find creative solutions to problems.
      They can adapt to unexpected situations, overcome obstacles, and turn
      challenges into opportunities.
    mechanic: >-
      Once per day (recharging on a Full Rest), roll one Skill Check of your
      choice at Advantage (+1d10, keep highest 2 dice).
    mechanics: >-
      Once per day (recharging on a Full Rest), roll one Skill Check of your
      choice at Advantage (+1d10, keep highest 2 dice).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-risk-management
    name: Risk Management
    tier: Basic
    classification: Occupational Trait
    description: >-
      Merchants are skilled at assessing and managing risks. They can anticipate
      potential challenges and develop contingency plans to mitigate losses.
    desc: >-
      Merchants are skilled at assessing and managing risks. They can anticipate
      potential challenges and develop contingency plans to mitigate losses.
    mechanic: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP may ever be spent on
      Metaphysics per LAW-20).
    mechanics: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP may ever be spent on
      Metaphysics per LAW-20).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
recommended_features: &ref_1
  - Skill Features
  - Influence
  - Linguist
  - Persuasive
  - Silver Tongue
  - Social
  - Trustworthy
  - Versatile Curator
  - Benefit (Wealth)
  - Connected
  - Contacts
features: *ref_1
recommended_species:
  - Human (Base)
  - Dwerg Human
  - Argynt Human
  - Kannid
  - Lin Human
  - Varen (Gatekeeper)
  - Changeling (Doppelganger Hybrid)
  - Mekan (Assimilation Unit)
  - Brae Human
  - Kheen Human
  - Premian Human
  - Qeric
recommended_factions:
  - Incorporated Planetary Syndication (The Syndicate)
  - The Entari Combine
  - Coalition of Independent Worlds
  - Corporate Faction Template
  - The Outworlds
  - Planetary Faction Template
  - Dracon Dynasty
  - Criminal Faction Template
  - Industrial Faction Template
  - Interstellar Diplomats Faction Template
  - Space Pirate Faction Template
  - Space Tourism Faction Template
recommended_origins:
  - Urban
  - Spacer
  - Leisure
  - Agricultural
keywords: >-
  trade-caravan, commercial-ledger, import-export, supply-chain, profit-margin,
  cargo-manifest, bulk-freight, bill-of-lading, market-stall, merchant-guild,
  financial-leverage, credit-chip, trade-embargo, negotiation-table,
  warehouse-depot
negative_keywords: >-
  charity-ascetic, penniless-vow, senseless-vandalism, reckless-spender,
  anti-commercial-anarchist, self-destructive-rage, gift-economy-only
description: >-
  The complete interstellar commerce, speculative cargo arbitrage, provenance
  appraisal, escrow brokerage, contraband fencing, and merchant-prince charter
  career module for 08. Merchant (Base WS 5) in Tangent SF RP, uniting 100% of
  dual-archive career lore, the 5-Hub Grand Trade Exchanges, Orbital Bazaars &
  Chartered Clearinghouses Gazetteer, 20-SP Social Manipulation, Commercial
  Knowledge (Appraisal, Business, Logistics, Trade) & Trade Vocation (Broker,
  Transporter) Professional Skill rules, Dual-Access Recommended Features (100%
  Skill Features + 10 Curated Signature 1.08 Features), 12 Playable Career
  Archetypes + 4 Layer-1 Persona Seeds, 16 Unified Occupational Traits (4
  Universal + 12 Specialized), a deterministic 6-Row CR 14–35 EUFT Commercial,
  Appraisal & Freight Kit Table, and the 11-Polity Composable Layer-1 + Layer-2
  HI-FI CHROMA Character Visual Matrix.
costs:
  cp: 0
  bp: 0
modifiers: []
modifications: []
critical_details:
  score: ''
  effect: []
  success_effect: []
  failure_effect: []
sockets:
  max: 0
  used: 0
  tier: Socket
  allocated: []
---

# **1.06.08. OCCUPATION: MERCHANT (BASE WS 5\)**

* **Queue ID and Roster Classification:** **Q-180 — BACKGROUND MODULE — CLEAN EDITION** (Playable Occupation `08` of `13` in [operator/occupations/](https://drive.google.com/drive/folders/1uR5yP70lOAPrCYZit442Dw5-wju4DANc) within the `309` Active Native Google Documents of [TANGENT\_RP\_CONSOLIDATED\_COMPENDIUM](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** `TANGENT_RP_CONSOLIDATED_COMPENDIUM/operator/occupations/1.06.Merchant`  
* **Breadcrumb and Symmetrical Background Authority (`LAW-01` through `LAW-43`):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (`Q-001`), standalone aesthetic engine [00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`00.03`), [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (`Q-004`), [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) (`Q-007`), [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) (`Q-009`), [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) (`Q-011`), adjacent background hubs [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) (`Q-117`) and [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (`Q-160`), and parent career hub [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) (`Q-172`). Every Operator receives **`60 Background Skill Ranks`** at `0 CP` (`20 SP` Faction \+ `20 SP` Origin \+ `20 SP` Occupation; `Rank 11` Base Skill Creation Cap, `Rank 6+` Spec prerequisite per `LAW-05`, **`+1 WS` per `5-Rank` practiced Vocation stage** across Stages `1–6`, and **`2 x Personal ML` starting cap on Metafocus Discipline Focus Skills** per `LAW-15`), **`6 Free Background Traits`** at `0 CP` (`2` Faction \+ `2` Origin \+ `2` Occupation; `+1 CP / 1 AP` per extra trait, governed by Cross-Pillar Non-Stacking and **Max `+2 WS` total** across all Background Traits per `LAW-04`), and Dual-Access Recommended Features (`-1 CP` discount to `2 CP`, minimum `1 CP` floor per `RIP-006`). Enforces `2d10` Defender Wins All Ties, `Base Score - 10` fumble, & `0` Vitality-to-Health critical bypass (`LAW-06`, `LAW-10`), `AP` \= Award Points vs. `MP` \= Matrix Points & Weapon Penetration (`LAW-02`), Cross-Domain Diminishing Returns Armor DR (`LAW-03`), **`Vocation (Engineer) Rank 6+` Synthetic/Vehicle Structure Point repair** (`CR = 15 + Area Structure Damage` per `LAW-12`), **`INT + WIS` Perception Base** (`LAW-17`), **`0 KP` Essence-only Metaphysics** (`LAW-20`), mandatory EUFT `Cr / WS` hardware cost on all augmentations (`LAW-13`), Personal **`TL 3 / ML 3` at `0 CP` baseline** (`LAW-32`, `LAW-34`, `LAW-35`), and strict `27`\-Vocation vs. `20`\-Knowledge skill taxonomy (`LAW-43`).  
* **Archive Provenance:** Synthesized `100%` unabridged from Source A ([1.06.Merchant.md](https://drive.google.com/file/d/1e08NDlluPYQMnJ3tNm9CRWc8sZttekm5/view)) and Source B ([1.06 OCCUPATION \- MERCHANT](https://docs.google.com/document/d/1lLDWhI2V8xzYPAs7ZvkqrN55bWvzmz4Bg1XOFoJ0OQA/edit) & [1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit)), with resolved Stage-2 discrepancies archived in [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) and indexed in [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Focus Statement:** The complete interstellar commerce, speculative cargo arbitrage, provenance appraisal, escrow brokerage, contraband fencing, and merchant-prince charter career module for **08\. Merchant (`Base WS 5`)** in **Tangent SF RP**, uniting `100%` of dual-archive career lore, the `5`\-Hub Grand Trade Exchanges, Orbital Bazaars & Chartered Clearinghouses Gazetteer, `20-SP` Social Manipulation, Commercial Knowledge (*Appraisal, Business, Logistics, Trade*) & Trade Vocation (*Broker, Transporter*) Professional Skill rules, Dual-Access Recommended Features (`100%` `Skill Features` \+ `10` Curated Signature `1.08` Features), `12` Playable Career Archetypes \+ `4` Layer-1 Persona Seeds, `16` Unified Occupational Traits (`4` Universal \+ `12` Specialized), a deterministic `6`\-Row `CR 14–35` EUFT Commercial, Appraisal & Freight Kit Table, and the `11`\-Polity Composable Layer-1 \+ Layer-2 `HI-FI INK` Character Visual Matrix.

# **Part I — Alignment and Summary Matrix**

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Career Lore, Grand Exchanges Gazetteer, Skills, Features & Archetypes** | Source A ([1.06.Merchant.md](https://drive.google.com/file/d/1e08NDlluPYQMnJ3tNm9CRWc8sZttekm5/view)) \+ Source B ([1.06 OCCUPATION \- MERCHANT](https://docs.google.com/document/d/1lLDWhI2V8xzYPAs7ZvkqrN55bWvzmz4Bg1XOFoJ0OQA/edit)) \+ [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **`Base WS 5`**; `20 SP` Professional Skills (`Social Manipulation`, `Knowledge [Appraisal, Business, Logistics, Trade]`, & `Vocation [Broker, Transporter]` to `Rank 11` per `LAW-15` & `LAW-43`); Dual-Access `-1 CP` Features (`RIP-006`) | Establishes interstellar trade & merchant-prince identity, `5` canonical Grand Exchanges & Orbital Bazaars, EUFT `50%` Legal / `20%–25%` Black-Market valuation, `100%` `Skill Features` \+ `10` Curated `1.08` Features, and `12` Career Tracks \+ `4` Layer-1 Persona Seeds. |
| **Part III — Unified 16-Trait Catalog & EUFT Appraisal / Escrow / Freight Kit** | Source A (`4` Universal \+ `12` Specialized) \+ Source B ([1.06 OCCUPATION \- MERCHANT](https://docs.google.com/document/d/1lLDWhI2V8xzYPAs7ZvkqrN55bWvzmz4Bg1XOFoJ0OQA/edit)) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (`LAW-03`, `LAW-04`, `LAW-13`, `LAW-19`, `LAW-20`, `LAW-43`) | Select **`2` Free Occupational Traits** (`0 CP`) from `16` Unified Options; `+1 CP / 1 AP` per Extra Trait; `LAW-43` *Business Acumen* (`Vocation [Broker]` & `Knowledge [Business / Trade]`), `LAW-04` Max `+2 WS` Cap, & `LAW-19` `+1 Max KP` | Preserves `100%` of Source A and Source B Merchant traits sequentially (`1`–`16`) with zero double-printing alongside deterministic `CR 14–35` EUFT assay loupes, biometric escrow slates, stasis relic coffers, `DR 4` ballistic-silk suits, subdermal market-tickers, and free-trader cargo modules. |
| **Part IV — Composable Layer-1 \+ Layer-2 `HI-FI INK` Matrix (`11` Polities)** | Source B ([1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit) — `08. MERCHANT`) \+ Source A (*Manelli* Bio-Pharmaceutical Factor) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`LAW-36`–`LAW-43`) | `11` Major Polities (`10` Core Factions \+ [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) Composable Layer-1 (`[CONTENT PROMPT]`) \+ Layer-2 (`[GUIDANCE PROMPT]`) Profiles | Pure Tangent trade silhouettes, secular [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) Chartered Antiquities Factor & [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) Acquisitions Shark, [1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) Caravan-Master, [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) Grand Bazaar-Lord, zero-organic [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) *Autonomous Exchange Terminal-Node*, and *Manelli* Factors paired with `00.03`. |

# **Part II — Sociological Career Profile, Grand Exchanges Gazetteer, Professional Skills, Recommended Features and Playable Archetypes**

## **1\. Sociological Career Lore, EUFT Arbitrage Rules and Grand Exchanges Gazetteer**

* **Occupation Designation:** **08\. Merchant** (`Q-180` — Interstellar Trade, Speculative Cargo, Brokering, Appraisal, Contraband Fencing, and Supply Chains)  
* **EUFT Base Wealth Score & Arbitrage Baseline:** **`Base WS 5`** (`40 Cr` unadorned commercial capital reserve, trade-charter credit line, and speculative liquidity baseline under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit), [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit), and [2.00.InterstellarTrade](https://docs.google.com/document/d/1zGv7qJmhLBBIbdffA4lahEKo9wESIO5D5f-pIEVmfMY/edit); combines with Origin WS Mod, Faction WS Mod, **`+1 WS` per `5-Rank` practiced `Vocation` stage** across Stages `1–6` per `LAW-15`, and Background Trait adjustments up to the global **Max `+2 WS` Background Trait Cap** per `LAW-04`). Standard EUFT market liquidation yields **`50%` Legal Resale Value** on documented goods, **`20%–25%` Black-Market Fencing Value** on hot or restricted cargo (`10%` on unrefined Scavenged Scrap), and scaled arbitrage spreads across Tech/Meta differentials in [2.00.InterstellarTrade](https://docs.google.com/document/d/1zGv7qJmhLBBIbdffA4lahEKo9wESIO5D5f-pIEVmfMY/edit)).  
* **Sociological Career Overview (`LAW-27` Verbatim Restoration):**  
  * A merchant's occupation would involve trading, negotiating, and exploring uncharted regions of space for profit and adventure. As a merchant, the character would be skilled in various aspects of commerce, diplomacy, and resource management. They would need to be able to assess the value of goods, negotiate prices, and manage their finances. They would also need to be able to build relationships with other merchants and traders, and be able to navigate the political and social landscape of the space they are in. Additionally, they would need to be able to handle the physical and mental challenges of exploring uncharted space, such as dealing with dangerous environments and creatures, and making quick decisions in high-pressure situations. They might operate a store, be a traveling merchant, or even a merchant prince, who is a powerful and wealthy individual with a license to explore and trade outside the limits of their civilization.  
* **Canonical Exemplar Grand Trade Exchanges, Orbital Bazaars and Chartered Clearinghouses (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)**):**  
  * **Entari Grand Ring-Gate Commodity Bourses (**[1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit)**):** Opulent orbital silk-and-teal trade pavilions (`LAW-39`) where Merchant Princes and Chartered Factors auction bulk spice-urns, hydro-engineered luxuries, and multi-system freight futures.  
  * **Premius High-Spire Acquisitions Floors & Escrow Vaults (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) **&** [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)**):** Strictly secular megacorporate clearinghouses (`LAW-37`) executing millisecond EUFT commodity arbitrage, corporate buyouts, and biometric smart-escrow settlements.  
  * **Aurelia Provenance Galleries & Ascendancy Orbital Relief Hubs (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **&** [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit)**):** Secular Imperial heirloom houses (`LAW-37`) brokering wax-sealed pre-Collapse antiquities alongside spotless Ascendancy *Psycholith* logistics decks (`LAW-40`) coordinating sector-wide drone freight.  
  * **Hub Station Grey-Market Arcades & Outworld Salvage Bazaars (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit)**,** [1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit)**, &** [1.05.Spacer](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit)**):** Shadowed `TL 3` transit arcades (`LAW-35`), pawn vaults, and open-air rim thruster-yards where Fences, Smugglers, and Salvage-Brokers haggle over off-ledger hardware.  
  * **Alterian Relic Sanctums, Mekan Assay Monoliths & Manelli Bio-Exchanges (**[1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit)**,** [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit)**, &** [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)**):** High-Aether curio vaults, zero-organic Consensus molecular-assay terminals (`LAW-39`), and Star-Hive treaty ports trading [1.03.Kitin.Manelli](https://docs.google.com/document/d/1HiCjPprZmtlP1D2eCzyLqG9vO8YfpuiAdgEmest5uu8/edit) regenerative Hive-Resin cylinders.

## **2\. Canonical Professional Skills (`20 SP` Allocation at `0 CP` — `Rank 11` Creation Cap, `LAW-05`, `LAW-15` & `LAW-43` Governance)**

Operators selecting Merchant receive 20 Skill Points (SP) at 0 CP to distribute across Social Manipulation Skills, Knowledge (Appraisal, Business, Logistics, Trade), and Vocation (Broker, Transporter) (1 SP \= 1 Skill Rank; Rank 11 Base Skill Creation Cap across combined background and customization points, Rank 6 Trained recommended operational baseline):

| Eligible Professional Skill | Governing Base & Creation Cap | Commercial, Brokerage & Freight Application (LAW-43) |
| :---- | :---- | :---- |
| All Social Manipulation Skills ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)) | Charisma (CHA) \| Rank 11 Cap | Barter (haggling EUFT spreads, margins, and bulk charters), Diplomacy (cultivating buyers, customs officials, and trade factors), Bluff, Intimidate, Leadership (directing caravan or ship crews), and Streetwise (locating grey-market fences and buyers). |
| Knowledge (Appraisal, Business, Logistics, Trade) ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit) & [1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit)) | Intellect (INT) \| Rank 11 Cap | Authenticating relics, gemstones, and tech provenance (Knowledge \[Appraisal\]); corporate finance, accounting, and tariff law (Knowledge \[Business\]); supply-chain routing and cargo warehousing (Knowledge \[Logistics\]); and interstellar commodity markets (Knowledge \[Trade\]) per LAW-43. |
| Vocation (Broker, Transporter) ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) | CHA / INT or WIS \| Rank 11 Cap (+1 WS per 5-Rank practiced stage across Stages 1–6 per LAW-15) | Licensed commercial deal-making, auctioneering, escrow underwriting, and information/relic brokerage (Vocation \[Broker\]), paired with chartered freight-hauling, caravan operations, and bonded courier delivery (Vocation \[Transporter\]) per LAW-43. |

* Specializations & Cross-Pillar Trade Synergies (LAW-05, LAW-12, LAW-17): Purchasing any 1-SP Skill Specialization (Ranks 1–10, [1.07.Mechanics.Specialization](https://docs.google.com/document/d/17eBeZumKO-iLADA-ULiT74NWRQMXr96pq2kdTDK1afM/edit)) — such as Pre-Collapse Antiquities, Contraband Fencing, Bulk Ore Futures, or Jump-Gate Tariff Arbitrage — requires Base Skill Rank 6+ in the parent skill. Free-traders and smugglers frequently pair Merchant 20 SP with Piloting or Knowledge (Navigation) via [1.05.Spacer](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit), Insight (INT \+ WIS per LAW-17) to read across-the-table bluffs, and Vocation (Engineer) Rank 6+ (LAW-12) to maintain cargo hulls in uncharted space.

## **3\. Dual-Access Recommended Features (`-1 CP` Discount: `2 CP` Instead of `3 CP`, Min `1 CP` Floor — `RIP-006`)**

Per **`LAW-04`** and **`RIP-006`** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) Sec. III), selecting **Merchant** (as Primary Occupation, or Secondary Occupation via *Background*) grants **`-1 CP` Recommended Feature discount eligibility** (`2 CP` instead of `3 CP`, stacking with Species, Faction, and Origin discounts down to a **`1 CP` minimum floor**) across **100% of** [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) **and** [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) **PLUS** the **`10` Curated Signature Merchant Features** below:

| Recommended Feature | Compendium Module | Discounted Cost | Commercial, Appraisal & Brokerage Synergy |
| :---- | :---- | :---: | :---- |
| **All Skill Features (Full Category)** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) & [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Complete category access across commercial negotiation, polyglot trade fluency, appraisal precision, and social leverage. |
| **Influence** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Translates commercial clout and trade-guild standing into persuasive leverage over port authorities and boards. |
| **Linguist** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Expands `Knowledge (Language)` fluency across frontier trade pidgins, guild cant, and alien commercial scripts. |
| **Persuasive** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Core bonus to `Barter` and `Diplomacy` when closing high-margin contracts and diplomatic trade charters. |
| **Silver Tongue** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Sharpens fast-talking `Bluff` and `Barter` recovery for *Smugglers*, *Fences*, and *Salvage-Brokers*. |
| **Social** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Accelerates rapport-building and Gather Information rolls across starport lounges, bazaars, and guildhalls. |
| **Trustworthy** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Reinforces credible escrow reputation for *Pawnbrokers*, *Curators*, *Art Dealers*, and *Diplomatic Traders*. |
| **Versatile Curator** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Bridges `Knowledge (Appraisal)` and `Vocation (Broker)` across rare antiquities, fine art, and xeno-curios. |
| **Benefit (Wealth)** ***(Cross-Category Staple)*** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Scales starting EUFT `WS` above the `+2 WS` Background Trait Cap (`LAW-04`) for *Merchant Princes* and syndicate magnates. |
| **Connected** ***(Cross-Category Staple)*** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Calls upon shipping lines, customs factors, financiers, and wealthy collectors via `Diplomacy`. |
| **Contacts** ***(Cross-Category Staple)*** | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Maintains an intelligence network of dockside tipsters, suppliers, and off-ledger buyers for *Information Brokers* and *Fences*. |

## **4\. Playable Merchant Career Archetypes (All `12` Canonical Specializations) and Layer-1 Persona Seeds**

Uniting **100%** of Source A ([1.06.Merchant.md](https://drive.google.com/file/d/1e08NDlluPYQMnJ3tNm9CRWc8sZttekm5/view)) and Source B ([1.06 OCCUPATION \- MERCHANT](https://docs.google.com/document/d/1lLDWhI2V8xzYPAs7ZvkqrN55bWvzmz4Bg1XOFoJ0OQA/edit)) career specializations without omission (`LAW-27`), mapped to canonical `80-CP` [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) (`LAW-25`):

* **1\. Store Owner:** Proprietors of starport outfitters, arcology emporiums, and frontier trading posts managing local inventory, credit ledgers, and community supply — pairs with `#09 The Broker` and `#15 The Quartermaster` ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), `Knowledge (Business)`, and *Product Knowledge*.  
* **2\. Traveling Merchant:** Independent free-traders, tramp-freighter captains, and overland caravan-masters hauling speculative cargo along hazardous hyper-lanes and frontier trails — pairs with `#18 The Shipmaster` ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)) and `#33 The Pioneer` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Vocation (Transporter)`, and *Logistics*.  
* **3\. Merchant Prince:** Sovereign charter-holders and dynastic trade magnates licensed to explore, establish outposts, and broker treaties beyond the borders of settled civilization — pairs with `#57 The Aristocrat` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)) and `#09 The Broker` ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), *High Pay*, and *Benefit (Wealth)*.  
* **4\. Smuggler:** Blockade-runners and discreet fast-packet couriers slipping untaxed luxuries, refugees, or restricted tech past customs cordons — pairs with `#44 The Smuggler` and `#39 The Privateer` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Bluff`, `Vocation (Transporter)`, and *Risk Management*.  
* **5\. Resource Gatherer:** Frontier prospectors, botanical harvesters, and salvage-commodity factors extracting raw ores, exotic flora, and starship components from untamed space — pairs with `#47 The Salvage-Specialist` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)) and `#100 The Xeno-Surveyor` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Knowledge (Appraisal)`, and *Resourcefulness*.  
* **6\. Diplomatic Trader:** Cross-border trade envoys and first-contact factors turning commercial accords into lasting inter-polity access — pairs with `#53 The Envoy` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)) and `#99 The Linguist` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), *Cultural Alertness*, and *Languages*.  
* **7\. Fence:** Underworld clearinghouse operators liquidating hot cargo and untraceable hardware at `20%–25%` EUFT black-market margins ([2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)) — pairs with `#29 The Grifter` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)) and `#55 The Kingpin` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)), `Streetwise`, and *Networking*.  
* **8\. Information Broker:** Whisper-merchants, data-factors, and corporate intelligence clearinghouses buying and selling encrypted secrets, jump-routes, and leverage — pairs with `#55 The Kingpin` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)) and `#43 The Slicer` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), *Contacts*, and *Networking*.  
* **9\. Art Dealer:** High-society gallery factors and orbital salon brokers trading masterwork sculptures, holo-installations, and aristocratic heirlooms — pairs with `#70 The Socialite` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)) and `#09 The Broker` ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), `Knowledge (Appraisal)`, and *Charismatic*.  
* **10\. Curator:** Museum directors, vault archivists, and private-collection stewards authenticating pre-Collapse artifacts and Aether-curios — pairs with `#83 The Archivist` and `#77 The Relic Hunter` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), *Versatile Curator*, and *Appraisal*.  
* **11\. Arms Dealer:** Bonded defense contractors and frontier ordnance brokers supplying personal weaponry, exosuits, and mercenary munitions — pairs with `#03 The Munitions Magnate` and `#21 The Armorer` ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), `Knowledge (Trade)`, and *Negotiation*.  
* **12\. Pawnbroker:** Collateral lenders, dockside assay-vault keepers, and discreet liquidity brokers extending immediate Credits against pledged gear — pairs with `#09 The Broker` ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)) and `#29 The Grifter` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Knowledge (Appraisal)`, and *Business Acumen*.  
* **Composable Layer-1 (`[CONTENT PROMPT]`) Merchant Persona Seeds (`LAW-42`):**  
  * **1\. Aurelia Chartered Antiquities Factor (`LAW-37`):** Immaculate [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) Merchant (`#83 The Archivist`) in white kidskin gloves and high-collared crimson-trimmed coat holding open a cobalt-velvet stasis coffer containing a gilded pre-Collapse astrogation sphere beneath an optical jeweler's loupe.  
  * **2\. Entari Ring-Gate Spice & Charter Prince (`LAW-39`):** Affluent [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) Merchant Prince (`#57 The Aristocrat`, raised in [1.05.Leisure](https://docs.google.com/document/d/1fEvVkCSLTl66kXXiKhLGmVlaUI4jdnLHZ8sYAPeCw0o/edit)) reclining on a levitating teal-and-gold silk divan beside sealed saffron spice-urns while projecting multi-system freight manifests from a jewelled finger-ring.  
  * **3\. Hub Station Transit-Arcade Fence (`LAW-35`):** Sharp-eyed [1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) Merchant (`#44 The Smuggler`, raised in [1.05.Spacer](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit)) parting a heavy weatherproof trench-coat inside a shadowed `TL 3` station corridor to reveal velvet-racked untraceable MESH-links and compact holdout sidearms.  
  * **4\. Manelli Bio-Pharmaceutical Export Factor:** Composed [1.03.Kitin.Manelli](https://docs.google.com/document/d/1HiCjPprZmtlP1D2eCzyLqG9vO8YfpuiAdgEmest5uu8/edit) Merchant (`#09 The Broker`) in polished obsidian carapace and emerald bio-silk extending pressurized amber stasis-cylinders of regenerative Hive-Resin beside a floating cyan EUFT assay readout.

# **Part III — Unified `16`\-Trait Catalog (`4` Universal \+ `12` Specialized) and EUFT Commercial, Appraisal & Freight Kit**

## **1\. Unified Merchant Occupational Traits (`Select 2 Free at 0 CP` \| `+1 CP / 1 AP` per Extra Trait)**

Every **Merchant** selects **`2` Free Occupational Traits at `0 CP`** from the `16` unified options below (`1–4` Universal Common Traits and `5–16` Specialized Merchant Traits, preserving `100%` of Source A and Source B prose without duplicate tables per `LAW-27`), and may purchase additional traits at **`1 CP` each** during creation or **`1 AP` each** in play. All selections obey the **Cross-Pillar Non-Stacking Same-Bonus Guardrail** and the **Maximum `+2 WS` Background Trait Cap** (`LAW-04`):

### **Universal Common Occupational Traits (`1`–`4`)**

* **1\. Background (Secondary Occupation Access):**  
  * **Unabridged Career Description:** Prior career as a starship pilot, syndicate administrator, frontier scout, or diplomatic envoy before entering independent commerce.  
  * **Canonical Mechanical Benefit:** **Gain `1` Occupational Trait from a chosen Secondary Occupation** (and unlock that Secondary Occupation's trait roster and Curated Recommended Features at `-1 CP` for subsequent `1-CP / 1-AP` customization; does not grant a second `20-SP` pool or second `Base WS`). May be taken multiple times, selecting a different trait each time.  
* **2\. Trade Tools (Universal):**  
  * **Unabridged Career Description:** Molecular assay loupes, encrypted biometric escrow slates, portable stasis sample coffers, counterfeit detectors, or cargo manifest transponders.  
  * **Canonical Mechanical Benefit:** **`+2` Equipment bonus** for occupational gear requisition and job-specific appraisal, brokerage, or cargo-handling tool checks ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit)).  
* **3\. High Pay (Universal — `LAW-04` Bound):**  
  * **Unabridged Career Description:** Retained trade-house dividends, high-margin arbitrage reserves, or chartered merchant-prince credit lines.  
  * **Canonical Mechanical Benefit (`LAW-04`):** **`+2` Starting Wealth Score (`WS`) bonus** *(subject to the global **Max*** **`+2 WS` *Background Trait Cap*** *across all Faction, Origin, and Occupation Traits combined; further starting Wealth increases use Benefit \[Wealth\] in* [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) *or EUFT CP-to-WS tiers in* [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)*)*.  
* **4\. Professionalism (Universal):**  
  * **Unabridged Career Description:** Bonded guild standing, honored letters of credit, and trusted commercial reputation across major exchanges and starports.  
  * **Canonical Mechanical Benefit:** **`+2` Reputation bonus** within relevant mercantile, banking, customs, or guild circles.

### **Specialized Merchant Career Traits (`5`–`16`)**

* **5\. Adaptability (Source A & Source B):**  
  * **Unabridged Career Description:** Merchants are adaptable and can quickly adjust their strategies to changing market conditions. They can thrive in different environments and make the most of any situation.  
  * **Canonical Mechanical Benefit:** **`+2` bonus to one specific Skill Check; may reassign the chosen Skill daily after a Full Rest.**  
* **6\. Appraisal (Source A, Source B & `Q-172` Hub — `LAW-43` Bound):**  
  * **Unabridged Career Description:** Merchants have the ability to accurately assess the value of items, whether it's rare artifacts, technology, or resources. They can quickly determine the worth of goods and negotiate fair prices.  
  * **Canonical Mechanical Benefit (`LAW-43`):** **`+2` bonus to `Knowledge (Appraisal)` checks** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit)).  
* **7\. Business Acumen (Source A, Source B & `Q-172` Hub — `LAW-43` Bound):**  
  * **Unabridged Career Description:** Merchants have a keen understanding of economics and market trends. They know how to identify profitable opportunities and make wise investments.  
  * **Canonical Mechanical Benefit (`LAW-43`):** **`+2` bonus to `Vocation (Broker)` checks** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) **and `Knowledge (Business)` / `Knowledge (Trade)` checks** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit) & [1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit); *non-stacking on the same check per* `LAW-04`).  
* **8\. Charismatic (Source A & Source B):**  
  * **Unabridged Career Description:** Merchants possess charisma and charm, making them persuasive and likable. They can easily win over potential customers and build long-lasting relationships.  
  * **Canonical Mechanical Benefit:** **May `Take 10` on `Diplomacy` checks** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)).  
* **9\. Cultural Alertness (Source A, Source B & `Q-172` Hub — `LAW-43` Bound):**  
  * **Unabridged Career Description:** Merchants are culturally aware and sensitive. They understand different customs, traditions, and etiquette, allowing them to navigate diverse markets and build relationships with customers from various backgrounds.  
  * **Canonical Mechanical Benefit (`LAW-43`):** **`+2` bonus to `Knowledge (Culture)` checks** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit)).  
* **10\. Languages (Source A, Source B & `Q-172` Hub — `LAW-43` Bound):**  
  * **Unabridged Career Description:** Merchants often possess linguistic skills, enabling them to communicate with customers and suppliers who speak different languages. This skill can help them expand their reach and negotiate better deals.  
  * **Canonical Mechanical Benefit (`LAW-43`):** **`+2` bonus to `Knowledge (Language)` checks** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit)).  
* **11\. Logistics (Source A, Source B & `Q-172` Hub — `LAW-43` Bound):**  
  * **Unabridged Career Description:** Merchants have a strong understanding of logistics and supply chain management. They can efficiently transport goods, manage inventory, and optimize distribution to maximize efficiency and minimize costs.  
  * **Canonical Mechanical Benefit (`LAW-43`):** **`+2` bonus to EUFT Wealth Checks** ([2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)) **and `Knowledge (Logistics)` checks** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit)).  
* **12\. Negotiation (Source A & Source B — `LAW-04` Non-Stacking Bound):**  
  * **Unabridged Career Description:** Merchants excel at bargaining and negotiating deals. They have the ability to persuade others and get the best prices for their goods or services.  
  * **Canonical Mechanical Benefit (`LAW-04`):** **`+1` bonus to all `Social Manipulation` Skills** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit); *obeys Cross-Pillar Non-Stacking with identical* `+1 Social Manipulation` *background traits*).  
* **13\. Networking (Source A & Source B):**  
  * **Unabridged Career Description:** Merchants have a wide network of contacts and connections. They know the right people to get information, find buyers or sellers, and establish lucrative partnerships.  
  * **Canonical Mechanical Benefit:** **Roll Gather Information (`Diplomacy` / `Streetwise`) checks at Advantage** (`+1d10`, keep highest `2` dice; [1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)).  
* **14\. Product Knowledge (Source A, Source B & `Q-172` Hub — `LAW-43` Bound):**  
  * **Unabridged Career Description:** Merchants have in-depth knowledge about the products they sell. They understand their features, benefits, and potential uses, allowing them to effectively market and sell their goods.  
  * **Canonical Mechanical Benefit (`LAW-43`):** **`+2` bonus to one chosen `Knowledge` or `Vocation` Skill** tied to the character's primary traded goods (non-stacking with *Appraisal* or *Business Acumen* on the same skill per `LAW-04`).  
* **15\. Resourcefulness (Source A & Source B):**  
  * **Unabridged Career Description:** Merchants are resourceful and can find creative solutions to problems. They can adapt to unexpected situations, overcome obstacles, and turn challenges into opportunities.  
  * **Canonical Mechanical Benefit:** **Once per day (recharging on a Full Rest), roll one Skill Check of your choice at Advantage** (`+1d10`, keep highest `2` dice).  
* **16\. Risk Management (Source A, Source B & `Q-172` Hub — `LAW-19` & `LAW-20` Bound):**  
  * **Unabridged Career Description:** Merchants are skilled at assessing and managing risks. They can anticipate potential challenges and develop contingency plans to mitigate losses.  
  * **Canonical Mechanical Benefit (`LAW-19` & `LAW-20`):** **Permanently increases Maximum Karma Pool (`Max KP`) by `+1` above** *Base 3 \+ max(0, Sum of 6 Attributes)* ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *0 KP may ever be spent on Metaphysics per* `LAW-20`).

### **2\. Deterministic EUFT Commercial, Appraisal and Freight Kit (`CR 14`–`CR 35` — `LAW-08`, `LAW-13`, `LAW-35`)**

Grounded in [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), [2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit), [2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit), [2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit), and [2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit) (`Item CR <= WS` auto-buys for `0` liquid `Cr`; Clean Down-Tier `-1 TL` drops `-5 CR` & `75%` `Cr` with `0` Flaw vs. Jury-Rigged `-5 CR` rolling `2d10` Unreliable on Nat `2–3` per `LAW-35`):

| Commercial / Trade Item & Category | Tech / Meta | Crafting `CR` | Exact EUFT Value | UDU, Armor Domain & Mechanical Utility (`LAW-03`, `LAW-13`, `LAW-35`) |
| :---- | :---: | :---- | :---- | :---- |
| **Molecular Provenance & EUFT Assay Loupe** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 14`** | **`480 Cr`** | `2 Nodes`; `Base 10 (160 Cr) x 3.00 (+4 CR)`; multi-spectrum spectrographic monocle-loupe and isotope scanner granting `+2` Masterwork Equipment bonus to `Knowledge (Appraisal)` checks to spot counterfeits, flaws, and relic age. |
| **Encrypted Biometric Escrow & Trade-Charter Slate** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 18`** | **`1,472 Cr`** | `3 Nodes`; `Base 15 (640 Cr) x 2.30 (+3 CR)`; tamper-sealed ledger pad with biometric signing-stylus and MESH customs-tariff database granting `+2` Equipment support to `Vocation (Broker)` and `Knowledge (Business / Trade)` contract drafting. |
| **Cobalt-Velvet Stasis Sample & Relic Coffer** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 4` | **`CR 22`** | **`4,480 Cr`** | `2 Sockets`; `Base 20 (2,560 Cr) x 1.75 (+2 CR)`; Shock-damped null-oxidation presentation vault preserving volatile bio-resins, star-fruits, or pre-Collapse curios indefinitely (`TL 3` Clean Down-Tier `CR 17` \= `1,120 Cr` per `LAW-35`). |
| **Executive Ballistic-Silk Pinstripe Suit** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | `TL 4` | **`CR 25`** | **`10,240 Cr`** | `1 Socket`; `Base 25 (10,240 Cr) x 1.00`; **Wearable Domain `DR 4`** concealed micro-weave tailoring (`+1` Diminishing Returns bonus DR when layered across distinct domains per `LAW-03`) passing casual boardroom or gala inspection while granting `+1` Equipment poise to executive `Diplomacy` (`TL 3` Clean Down-Tier `CR 20` \= `2,560 Cr`). |
| **Subdermal Market-Ticker & Polyglot Translator Link** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | `TL 4` | **`CR 28`** | **`23,552 Cr`** | `2 Nodes` (`2 CP` Cybernetic Augmentation \+ mandatory `23,552 Cr` / `WS 28` hardware cost per **`LAW-13`**); `Base 25 (10,240 Cr) x 2.30 (+3 CR)`; silent cochlear-retinal EUFT commodity feed and real-time trade-lexicon processor granting `+2` Equipment bonus to `Barter` arbitrage and `Knowledge (Language)` checks. |
| **Chartered Free-Trader Bazaar & Bonded Vault Module** ([2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit)) | `TL 4` | **`CR 35`** | **`163,840 Cr`** | `1 Module` (`20x20 ft` shipboard cargo-showroom or starport trading bay, `2%` \= `3,276.8 Cr` annual upkeep); `Base 35 (163,840 Cr) x 1.00`; automated molecular-assay scale, shielded escrow safe, and climate-controlled cargo racks granting `+3` Equipment support to `Knowledge (Logistics)` and `Vocation (Transporter / Broker)` operations. |

# **Part IV — Composable Layer-1 \+ Layer-2 `HI-FI INK` Character Visual Matrix (`11` Polities)**

## **1\. Modular 3-Layer `HI-FI INK` Assembly Link (`LAW-36`–`LAW-42` / `00.03`)**

Per **`LAW-42` (`RIP-079`)**, all static rendering tokens, technical shot framing templates (**`FORM 1` through `FORM 6`**), and `NEGATIVE PROMPT` guardrails reside **exclusively** in standalone root authority [00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) and are never duplicated here. Combine **(Layer 1\) `[CONTENT PROMPT]`** (`CONTEXT` persona, species anatomy from [1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit), wardrobe, and appraisal/brokerage kit below) \+ **(Layer 2\) `[GUIDANCE PROMPT]`** (`STYLE`, `PALETTE`, and `ATMOSPHERE / TOKENS` below, plus optional habitat scenery from [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)) \+ **(Layer 3\) `[RENDERING PROMPT]`** (`1. MASTER`, `2. CLOSE-UP`, or `3. CHARACTER CONCEPT SHEET` in [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)).

* **Career Persona Spectrum:** Free-Trader, Antiquities Factor, Syndicate Deal-Maker, Trade Prince. **Core Visual Focus:** High-Value Cargo, Capital Leverage, Calculated Negotiation.

## **2\. Unabridged `11`\-Polity Merchant Character Profiles (`01`–`11`)**

* **1\. IMPYRIUM DOMINION (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **— Chartered Imperial Antiquities Factor, `LAW-37` & `LAW-40`):**  
  * **CONTEXT (`[CONTENT PROMPT]`):** A Chartered Imperial Antiquities Factor in immaculate white kidskin gloves, opening a cobalt-velvet stasis coffer to reveal an authenticated pre-Collapse golden astrogation device — brokering pedigree and provenance rather than bulk freight.  
  * **STYLE (`[GUIDANCE PROMPT]`):** Imperial Provenance Factor, Curated Heirloom Brokerage.  
  * **PALETTE:** Cobalt Velvet, Burnished Relic Gold, Immaculate Glove White, Dark Stone.  
  * **ATMOSPHERE / TOKENS:** Lined stasis coffer, gilded relic, optical jeweler's loupe, aristocratic composure, wax-authenticated pedigree.  
* **2\. SYNDICATE (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) **— Senior Corporate Acquisitions Executive, `LAW-37`):**  
  * **CONTEXT (`[CONTENT PROMPT]`):** A Senior Corporate Acquisitions Executive leaning forward across a glass conference table in a razor-tailored charcoal suit, extending a biometric signing-stylus beside a floating multi-clause holographic contract with a polished, predatory smile.  
  * **STYLE (`[GUIDANCE PROMPT]`):** High-Spire Acquisitions Shark, Executive Contract Brokerage.  
  * **PALETTE:** Pin-Stripe Charcoal Black, Bright White, Contract-Holo Cyan, Brushed Chrome.  
  * **ATMOSPHERE / TOKENS:** Biometric signing-stylus, floating escrow clauses, firm executive poise, razor-sharp tailoring.  
* **3\. DRACON DYNASTY (**[1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) **— Fortified Overland Caravan-Master, `LAW-36`):**  
  * **CONTEXT (`[CONTENT PROMPT]`):** A Fortified Overland Caravan-Master striding at the head of armored heavy pack-beasts laden with iron-bound spice and ore chests, clad in weather-oiled furs and layered leather with a curved clan sabre at their hip.  
  * **STYLE (`[GUIDANCE PROMPT]`):** Armored Highland Trade-Column, Frontier Factor-Captain.  
  * **PALETTE:** Trail Dust Ochre, Oiled Saddle Leather, Heavy Pelt Brown, Iron-Bound Wood.  
  * **ATMOSPHERE / TOKENS:** Armored pack-beasts, stenciled bullion chests, rolled route-parchment, sweeping pass horizon.  
* **4\. OUTWORLDS (**[1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) **— Fast-Talking Salvage-Yard Broker, `LAW-36`):**  
  * **CONTEXT (`[CONTENT PROMPT]`):** A Fast-Talking Salvage-Yard Broker perched atop a towering mound of stripped starship thruster bells, hoisting a refurbished hyper-regulator in grease-stained fingers with a broad, persuasive grin.  
  * **STYLE (`[GUIDANCE PROMPT]`):** Rim Salvage-Yard Dealer, Hard-Bargain Parts Factor.  
  * **PALETTE:** Oxidized Rust Orange, Axle-Grease Black, Iridescent Oil, Sun-Bleached Canvas.  
  * **ATMOSPHERE / TOKENS:** Stacked drive-salvage, chewed stim-stick, grease-stained palms, haggling gesture.  
* **5\. COALITION (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) **— Back-Alley Grey-Market Fence, `LAW-35`):**  
  * **CONTEXT (`[CONTENT PROMPT]`):** A Back-Alley Grey-Market Fence parting a heavy weatherproof trench-coat inside a shadowed `TL 3` transit arcade to display velvet-lined rows of untraceable MESH-links, neural chips, and compact holdout sidearms.  
  * **STYLE (`[GUIDANCE PROMPT]`):** Shadow-Arcade Contraband Fence, Off-Ledger Hardware Broker.  
  * **PALETTE:** Deep Arcade Shadow, Brushed Gunmetal Glint, Distant Neon Cyan-Pink.  
  * **ATMOSPHERE / TOKENS:** Lined coat-racks, untraceable micro-tech, compact sidearms, darting streetwise eyes.  
* **6\. AULURAN CLANS (**[1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit) **— Canopy Barter-Grower):**  
  * **CONTEXT (`[CONTENT PROMPT]`):** An Auluran Canopy Barter-Grower presiding over tiered woven-reed baskets brimming with luminous, medicinal star-fruits, aromatic resins, and cured seed-pods beneath dappled market-boughs.  
  * **STYLE (`[GUIDANCE PROMPT]`):** Canopy Botanical Exchange, Open-Bough Harvest Market.  
  * **PALETTE:** Vivid Nectar Crimson, Amber, and Emerald, Woven Reed Tan, Dappled Sunlight.  
  * **ATMOSPHERE / TOKENS:** Woven produce baskets, glowing medicinal fruits, balance-scales, warm communal hospitality.  
* **7\. ALTERIAN ENCLAVE (**[1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) **— Sanctum Curio-Archivist):**  
  * **CONTEXT (`[CONTENT PROMPT]`):** An Alterian Curio-Archivist in silver-trimmed velvet robes turning a softly pulsing Aether-relic between gloved fingers while inspecting its harmonic lattice through a floating crystalline monocle-lens.  
  * **STYLE (`[GUIDANCE PROMPT]`):** Sanctum Relic Appraiser, High-Aether Connoisseurship.  
  * **PALETTE:** Deep Amethyst Velvet, Filigree Gold, Soft Relic Cyan-Glow.  
  * **ATMOSPHERE / TOKENS:** Levitating appraisal lens, velvet handling gloves, glowing Aether-curio, refined discernment.  
* **8\. IMPYRIUM ASCENDANCY (**[1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) **— Planetary Logistics Coordinator, `LAW-40`):**  
  * **CONTEXT (`[CONTENT PROMPT]`):** An Ascendancy Planetary Logistics Coordinator standing on a spotless white orbital cargo-deck with a slim *Psycholith* manifest-slate, orchestrating synchronized formations of heavy lift-drones routing color-coded relief containers.  
  * **STYLE (`[GUIDANCE PROMPT]`):** High-Efficiency Civic Supply-Chain, Clean Orbital Logistics.  
  * **PALETTE:** Logistics Uniform Cobalt-Blue, Container Signal Red, Crisp Deck White.  
  * **ATMOSPHERE / TOKENS:** Heavy cargo lift-drones, modular smart-containers, holographic routing manifest, calm precision.  
* **9\. ENTARI COMBINE (**[1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) **— Grand Combine Trade-Prince, `LAW-36` & `LAW-39`):**  
  * **CONTEXT (`[CONTENT PROMPT]`):** A Grand Combine Trade-Prince reclining effortlessly atop a levitating silk-draped divan amidst sealed crystal spice-urns and fragrant mist-braziers, negotiating whole star-system freight charters with a flick of jewelled fingers.  
  * **STYLE (`[GUIDANCE PROMPT]`):** Grand Exchange Bazaar-Lord, Opulent Mercantile Sovereignty.  
  * **PALETTE:** Combine Teal, Spun Gold, Aromatic Spice Saffron-Orange, Rich Silk.  
  * **ATMOSPHERE / TOKENS:** Levitating silk divan, sealed crystal spice-jars, fragrant vapor-coils, effortless affluence.  
* **10\. MEKAN COLLECTIVE (**[1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) **— Autonomous Exchange Terminal-Node, `LAW-39`):**  
  * **CONTEXT (`[CONTENT PROMPT]`):** An Autonomous Exchange Terminal-Node — a stationary, zero-organic polyhedral Consensus trade-monolith displaying real-time EUFT commodity curves across a high-contrast optical face above a precision Credit-and-assay transfer chute.  
  * **STYLE (`[GUIDANCE PROMPT]`):** Zero-Organic Algorithmic Commodity Node, Automated Assay Monolith.  
  * **PALETTE:** Brushed Alloy Silver, Telemetry Display Blue, Confirmation Indicator Red.  
  * **ATMOSPHERE / TOKENS:** Real-time valuation ticker, molecular assay slot, sealed transfer drawer, frictionless machine trade.  
* **11\. KITIN COLLECTIVE — THE STAR HIVE (**[1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit) **— Manelli Bio-Pharmaceutical Factor):**  
  * **CONTEXT (`[CONTENT PROMPT]`):** A *Manelli* Bio-Pharmaceutical Factor extending chilled amber stasis-cylinders of high-grade regenerative Hive-Resin and tailored medicinal enzymes toward off-world trade envoys with cool, unblinking poise.  
  * **STYLE (`[GUIDANCE PROMPT]`):** Biomorphic Commodity Factor, Star-Hive Export Broker.  
  * **PALETTE:** Polished Obsidian Chitin, Luminous Amber Stasis-Tubes, Emerald Bio-Fluid, Cyan Telemetry.  
  * **ATMOSPHERE / TOKENS:** Pressurized amber sample-cylinders, biochemical assay readouts, calculating compound gaze, telepathic ledger.
