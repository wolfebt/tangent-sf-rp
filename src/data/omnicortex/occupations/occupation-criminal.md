---
id: occupation-criminal
v6_id: occupation_criminal
queue_id: Q-177
name: Criminal
category: occupations
field: Underworld & Illicit
base_ws: 4
starting_wealth: 4
wealth_modifier: Base WS 4
economic_context: >-
  30 Cr unadorned off-ledger underworld liquidity baseline under
  1.01.StartingWealthAndMeta and 2.00.WealthAndLiquidity, where hot contraband
  liquidates through fences at 20%–25% EUFT Value vs. 50% legal resale; combines
  with Origin WS Mod, Faction WS Mod, +1 WS per 5-Rank practiced Vocation stage
  across Stages 1–6 per LAW-15, and Background Trait adjustments up to the
  global Max +2 WS Background Trait Cap** per LAW-04
overview: ''
recommended_feature_category: Skill Features
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
professional_skills: &ref_0
  - Bluff
  - Diplomacy
  - Alertness
  - Stealth
  - Knowledge (Any)
  - Vocation (Any)
recommended_skills: *ref_0
archetypes:
  - The Smuggler
  - The Broker
  - The Silent Blade
  - The Grifter
  - The Kingpin
  - The Saboteur
  - The Munitions Magnate
  - The Raider
  - The Decker
traits:
  - Background
  - Trade Tools
  - High Pay
  - Professionalism
  - Aggressiveness
  - B&E — Breaking & Entering
  - Combat Training
  - Deception
  - Hacking
  - Networking
  - Resourcefulness
  - Risk-Taking
  - Self-Preservation
  - Smooth
  - Stalker
  - Street Smarts
traits_detail:
  - id: trait-background
    name: Background
    tier: Common
    classification: Occupational Trait
    description: >-
      Former legitimate career as a security constable, shuttle pilot, corporate
      clerk, or enlisted soldier before turning to the underworld.
    desc: >-
      Former legitimate career as a security constable, shuttle pilot, corporate
      clerk, or enlisted soldier before turning to the underworld.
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
      Custom lockpick bypass rigs, slicing decks, signal jammers, micro-grav
      grapple lines, concealed holsters, or biometric spoofers.
    desc: >-
      Custom lockpick bypass rigs, slicing decks, signal jammers, micro-grav
      grapple lines, concealed holsters, or biometric spoofers.
    mechanic: >-
      +2 Equipment bonus for occupational gear requisition and job-specific
      intrusion, slicing, stealth, or underworld tool checks
      (2.00.CraftingAndValuation).
    mechanics: >-
      +2 Equipment bonus for occupational gear requisition and job-specific
      intrusion, slicing, stealth, or underworld tool checks
      (2.00.CraftingAndValuation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-high-pay
    name: High Pay
    tier: Common
    classification: Occupational Trait
    description: >-
      Major heist scores, cartel retainers, or lucrative high-risk contraband
      routes.
    desc: >-
      Major heist scores, cartel retainers, or lucrative high-risk contraband
      routes.
    mechanic: >-
      +2 Starting Wealth Score (WS) bonus (subject to the global Max +2 WS
      Background Trait Cap across all Faction, Origin, and Occupation Traits
      combined; further starting Wealth increases use Benefit [Wealth] in
      1.08.GeneralFeatures or EUFT CP-to-WS tiers in 2.00.WealthAndLiquidity).
    mechanics: >-
      +2 Starting Wealth Score (WS) bonus (subject to the global Max +2 WS
      Background Trait Cap across all Faction, Origin, and Occupation Traits
      combined; further starting Wealth increases use Benefit [Wealth] in
      1.08.GeneralFeatures or EUFT CP-to-WS tiers in 2.00.WealthAndLiquidity).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-professionalism
    name: Professionalism
    tier: Common
    classification: Occupational Trait
    description: >-
      Ironclad reputation among fences, fixers, and syndicate bosses for
      discretion and contract completion.
    desc: >-
      Ironclad reputation among fences, fixers, and syndicate bosses for
      discretion and contract completion.
    mechanic: >-
      +2 Reputation bonus within relevant underworld syndicates, black markets,
      or guild circles.
    mechanics: >-
      +2 Reputation bonus within relevant underworld syndicates, black markets,
      or guild circles.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-aggressiveness
    name: Aggressiveness
    tier: Basic
    classification: Occupational Trait
    description: >-
      Criminals may be more prone to violence and aggression than the average
      person.
    desc: >-
      Criminals may be more prone to violence and aggression than the average
      person.
    mechanic: +2 bonus to Intimidate checks (1.07.Social.Manipulation).
    mechanics: +2 bonus to Intimidate checks (1.07.Social.Manipulation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-b-e-breaking-entering
    name: B&E — Breaking & Entering
    tier: Basic
    classification: Occupational Trait
    description: Experience with breaking and entering into secure locations.
    desc: Experience with breaking and entering into secure locations.
    mechanic: >-
      +2 bonus to all Skill Checks made for the physical infiltration of a
      secure location (applying to Legerdemain, Knowledge [Technology], and
      Vocation [Electrician, Mechanic, or Demolitionist] checks used to defeat
      physical locks, perimeter alarms, vaults, and security traps; non-stacking
      with other Background Trait bonuses on the same roll per LAW-04).
    mechanics: >-
      +2 bonus to all Skill Checks made for the physical infiltration of a
      secure location (applying to Legerdemain, Knowledge [Technology], and
      Vocation [Electrician, Mechanic, or Demolitionist] checks used to defeat
      physical locks, perimeter alarms, vaults, and security traps; non-stacking
      with other Background Trait bonuses on the same roll per LAW-04).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-combat-training
    name: Combat Training
    tier: Basic
    classification: Occupational Trait
    description: >-
      Criminals may have experience with hand-to-hand combat or the use of
      weapons.
    desc: >-
      Criminals may have experience with hand-to-hand combat or the use of
      weapons.
    mechanic: >-
      +2 bonus to one chosen Combat Skill (1.07.Combat: Defense, Melee, Ranged,
      Unarmed, Ballistic, Heavy Weapons, Energy, or Heavy Energy).
    mechanics: >-
      +2 bonus to one chosen Combat Skill (1.07.Combat: Defense, Melee, Ranged,
      Unarmed, Ballistic, Heavy Weapons, Energy, or Heavy Energy).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-deception
    name: Deception
    tier: Basic
    classification: Occupational Trait
    description: >-
      Criminals are often skilled at lying and manipulating others to get what
      they want.
    desc: >-
      Criminals are often skilled at lying and manipulating others to get what
      they want.
    mechanic: >-
      +1 bonus to all Social Manipulation Skills (Barter, Bluff, Diplomacy,
      Intimidate, Leadership, and Streetwise in 1.07.Social.Manipulation; per
      LAW-04 Non-Stacking, when rolling Bluff, Intimidate, or Streetwise
      alongside Smooth, Aggressiveness, or Street Smarts, apply the higher +2
      trait bonus rather than +3).
    mechanics: >-
      +1 bonus to all Social Manipulation Skills (Barter, Bluff, Diplomacy,
      Intimidate, Leadership, and Streetwise in 1.07.Social.Manipulation; per
      LAW-04 Non-Stacking, when rolling Bluff, Intimidate, or Streetwise
      alongside Smooth, Aggressiveness, or Street Smarts, apply the higher +2
      trait bonus rather than +3).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-hacking
    name: Hacking
    tier: Basic
    classification: Occupational Trait
    description: Experience with hacking into computer systems and stealing information.
    desc: Experience with hacking into computer systems and stealing information.
    mechanic: >-
      +2 bonus to all Computers (1.07.Mental.Core) and Technology
      (INT + WIS, 1.07.Mental.Knowledge.N_T) checks made to infiltrate a digital
      domain, slice ICE, or spoof electronic security.
    mechanics: >-
      +2 bonus to all Computers (1.07.Mental.Core) and Technology
      (INT + WIS, 1.07.Mental.Knowledge.N_T) checks made to infiltrate a digital
      domain, slice ICE, or spoof electronic security.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-networking
    name: Networking
    tier: Basic
    classification: Occupational Trait
    description: >-
      Criminals may have a network of contacts and associates that they can call
      upon for assistance.
    desc: >-
      Criminals may have a network of contacts and associates that they can call
      upon for assistance.
    mechanic: >-
      Roll Gather Information (Streetwise / Diplomacy) checks at Advantage
      (+1d10, keep highest 2 dice per 1.07.Mechanics.SynergyAndAdvantage).
    mechanics: >-
      Roll Gather Information (Streetwise / Diplomacy) checks at Advantage
      (+1d10, keep highest 2 dice per 1.07.Mechanics.SynergyAndAdvantage).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-resourcefulness
    name: Resourcefulness
    tier: Basic
    classification: Occupational Trait
    description: >-
      Criminals may have a knack at finding creative solutions to problems,
      especially those related to their criminal activities, and should be able
      to improvise and adapt to changing circumstances.
    desc: >-
      Criminals may have a knack at finding creative solutions to problems,
      especially those related to their criminal activities, and should be able
      to improvise and adapt to changing circumstances.
    mechanic: >-
      Once per day (refreshing on a Full Rest), roll any one Skill Check of
      choice at Advantage.
    mechanics: >-
      Once per day (refreshing on a Full Rest), roll any one Skill Check of
      choice at Advantage.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-risk-taking
    name: Risk-Taking
    tier: Basic
    classification: Occupational Trait
    description: >-
      Criminals may be more willing to take risks and engage in dangerous
      behavior.
    desc: >-
      Criminals may be more willing to take risks and engage in dangerous
      behavior.
    mechanic: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; stacks with Self-Preservation if
      both distinct grit traits are purchased; 0 KP may ever be spent on
      Metaphysics per LAW-20).
    mechanics: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; stacks with Self-Preservation if
      both distinct grit traits are purchased; 0 KP may ever be spent on
      Metaphysics per LAW-20).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-self-preservation
    name: Self-Preservation
    tier: Basic
    classification: Occupational Trait
    description: >-
      Criminals may be skilled at protecting themselves and avoiding capture by
      law enforcement.
    desc: >-
      Criminals may be skilled at protecting themselves and avoiding capture by
      law enforcement.
    mechanic: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP on Metaphysics per LAW-20).
    mechanics: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1 above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; 0 KP on Metaphysics per LAW-20).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-smooth
    name: Smooth
    tier: Basic
    classification: Occupational Trait
    description: >-
      Criminals may be charming and persuasive, able to talk their way out of
      difficult situations.
    desc: >-
      Criminals may be charming and persuasive, able to talk their way out of
      difficult situations.
    mechanic: +2 bonus to Bluff checks (1.07.Social.Manipulation).
    mechanics: +2 bonus to Bluff checks (1.07.Social.Manipulation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-stalker
    name: Stalker
    tier: Basic
    classification: Occupational Trait
    description: Skilled at moving quietly and avoiding detection.
    desc: Skilled at moving quietly and avoiding detection.
    mechanic: May Take 10 on Stealth checks even under pressure or active distraction.
    mechanics: May Take 10 on Stealth checks even under pressure or active distraction.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-street-smarts
    name: Street Smarts
    tier: Basic
    classification: Occupational Trait
    description: >-
      Criminals may have a deep understanding of the criminal underworld and how
      to navigate it.
    desc: >-
      Criminals may have a deep understanding of the criminal underworld and how
      to navigate it.
    mechanic: +2 bonus to Streetwise checks (1.07.Social.Manipulation).
    mechanics: +2 bonus to Streetwise checks (1.07.Social.Manipulation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
recommended_features: &ref_1
  - Skill Features
  - Computer Specialist
  - Deceitful
  - Nimble Fingers
  - Social
  - Stealthy
  - Veiled Threat
  - Benefit (Identity)
  - Contacts
  - Well Informed
  - Sneak Attack
features: *ref_1
recommended_species:
  - Doppelganger (Shifter)
  - Changeling (Doppelganger Hybrid)
  - Scrap (Junkframe Synthetic)
  - Kovian
  - Cyberform Human
  - Danai (Davae Hybrid)
  - Kizin
  - B’Dren Human
  - Human (Base)
  - Skin (Infiltrator Synthetic)
  - Brae Human
recommended_factions:
  - Criminal Faction Template
  - Space Pirate Faction Template
  - Incorporated Planetary Syndication (The Syndicate)
  - The Outworlds
  - Kovian Tribunal
  - Rebel Faction Template
  - Coalition of Independent Worlds
  - The Silvermoon Vanguard
  - Cosmic Horror Faction Template
  - Mutant Faction Template
  - Post-apocalyptic Faction Template
recommended_origins:
  - Urban
  - Hostile
  - Spacer
  - Leisure
keywords: >-
  underworld-syndicate, black-market, illicit-contraband, pickpocket,
  safe-cracker, getaway-pilot, loan-shark, forged-credentials, speakeasy,
  fence-broker, shadow-economy, hideout, extortion, street-gang, numbers-runner,
  razor-knife
negative_keywords: >-
  strict-law-enforcer, incorruptible-judge, transparent-accountability,
  paladin-virtue, naive-honesty, municipal-hall-bureaucrat, pacifist-monk,
  royal-chivalry
description: >-
  The complete underworld enterprise, blockade smuggling, MESH slicing, physical
  infiltration, forgery, contract brokerage, and illicit syndicate career module
  for 05. Criminal (Base WS 4) in Tangent SF RP, uniting 100% of dual-archive
  career lore, the 5-Hub Black-Market Ports, Shadow Syndicates & Slicer Covens
  Gazetteer, 20-SP Larceny & Underworld Professional Skill rules, Dual-Access
  Recommended Features (100% Skill Features + 10 Curated Signature 1.08
  Features), 11 Playable Career Archetypes + 4 Layer-1 Persona Seeds, 16 Unified
  Occupational Traits (4 Universal + 12 Specialized), a deterministic 6-Row CR
  12–32 EUFT Intrusion, Slicing & Contraband Kit Table, and the 11-Polity
  Composable Layer-1 + Layer-2 HI-FI CHROMA Character Visual Matrix.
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

# ***1.06.05. OCCUPATION***

## ***CRIMINAL (BASE WS 4\)***

* **Queue ID and Roster Classification: `Q-177 — BACKGROUND MODULE — CLEAN EDITION`** (Playable Occupation `05` of `13` in [operator/occupations/](https://drive.google.com/drive/folders/1uR5yP70lOAPrCYZit442Dw5-wju4DANc) within the `309` Active Native Google Documents of [Tangent SFRP v1.0](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** `Tangent SFRP v1.0/operator/occupations/1.06.Criminal`  
* **Breadcrumb and Symmetrical Background Authority (`LAW-01` through `LAW-43`):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (`Q-001`), standalone aesthetic engine [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`00.03`), [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (`Q-004`), [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) (`Q-007`), [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) (`Q-009`), [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) (`Q-011`), adjacent background hubs [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) (`Q-117`, including [1.04.Criminal](https://docs.google.com/document/d/1K3Op9baRsN6rpVVbbMl15IQXs_uvS1hpBkO3kQtmAEc/edit)) and [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (`Q-160`), and parent career hub [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) (`Q-172`). Every Operator receives **`60 Background Skill Ranks`** at `0 CP` (`20 SR` Faction \+ `20 SR` Origin \+ `20 SR` Occupation; `Rank 11` Base Skill Creation Cap, `Rank 6+` Spec prerequisite per `LAW-05`, **`+1 WS` per `5-Rank` practiced Vocation stage** across Stages `1–6`, and **2 x Personal ML starting cap on Metafocus Discipline Focus Skills** per `LAW-15`), **6 Free Background Traits** at `0 CP` (`2` Faction \+ `2` Origin \+ `2` Occupation; `+1 CP / 1 AP` per extra trait, governed by Cross-Pillar Non-Stacking and **Max `+2 WS` total** across all Background Traits per `LAW-04`), and Dual-Access Recommended Features (`-1 CP` discount to `2 CP`, minimum `1 CP` floor per `RIP-006`). Enforces `2d10` Defender Wins All Ties, `Base Score - 10` fumble, & `0` Vitality-to-Health critical bypass (`LAW-06`, `LAW-10`), `AP` \= Award Points vs. `MP` \= Matrix Points & Weapon Penetration (`LAW-02`), Cross-Domain Diminishing Returns Armor DR (`LAW-03`), **Vocation (Engineer) Rank 6+ Synthetic/Vehicle Structure Point repair** (`CR = 15 + Area Structure Damage` per `LAW-12`), **LAW-44 WIS Perception Track** (**WIS \+ Skill Rank \+ INT bonus/penalty** for Alertness, Insight, and Technology), **0 KP Essence-only Metaphysics** (`LAW-20`), mandatory EUFT `Ꞓ / WS` hardware cost on all augmentations (`LAW-13`), `20%–25%` EUFT Black-Market Fencing valuation ([2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)), Personal **`TL 3 / ML 3` at `0 CP` baseline** (`LAW-32`, `LAW-34`, `LAW-35`), and strict `27`\-Vocation vs. `20`\-Knowledge skill taxonomy (`LAW-43`).  
* **Codex Lore & Visual Authorities:** [1.06 OCCUPATION \- CRIMINAL](https://docs.google.com/document/d/1OqkJcT5Qyk70XKf6yOBCrKLz6DhtPhcY2hCIelOMkIg/edit) and [1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit)  
* **Archive Provenance:** Synthesized `100%` unabridged from Source A ([1.06.Criminal.md](https://drive.google.com/file/d/1yPXw3FFD8jr8BdLAVan0aZ4P_Q-dt34V/view)) and Source B ([1.06 OCCUPATION \- CRIMINAL](https://docs.google.com/document/d/1OqkJcT5Qyk70XKf6yOBCrKLz6DhtPhcY2hCIelOMkIg/edit) & [1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit)), with resolved Stage-2 discrepancies archived in [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) and indexed in [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Focus Statement:** The complete underworld enterprise, blockade smuggling, MESH slicing, physical infiltration, forgery, contract brokerage, and illicit syndicate career module for **05\. Criminal (`Base WS 4`)** in **Tangent SF RP**, uniting `100%` of dual-archive career lore, the `5`\-Hub Black-Market Ports, Shadow Syndicates & Slicer Covens Gazetteer, `20-SR` Larceny & Underworld Professional Skill rules, Dual-Access Recommended Features (`100%` `Skill Features` \+ `10` Curated Signature `1.08` Features), `11` Playable Career Archetypes \+ `4` Layer-1 Persona Seeds, `16` Unified Occupational Traits (`4` Universal \+ `12` Specialized), a deterministic `6`\-Row `CR 12–32` EUFT Intrusion, Slicing & Contraband Kit Table, and the `11`\-Polity Composable Layer-1 \+ Layer-2 `Tri-Modal HI-FI` Character Visual Matrix.

# ***PART I — ALIGNMENT AND SUMMARY MATRIX***

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Career Lore, Shadow Ports Gazetteer, Skills, Features & Archetypes** | Source A ([1.06.Criminal.md](https://drive.google.com/file/d/1yPXw3FFD8jr8BdLAVan0aZ4P_Q-dt34V/view)) \+ Source B ([1.06 OCCUPATION \- CRIMINAL](https://docs.google.com/document/d/1OqkJcT5Qyk70XKf6yOBCrKLz6DhtPhcY2hCIelOMkIg/edit)) \+ [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **Base WS 4** (20%–25% Black-Market Fencing); 20 SR Professional Skills (Bluff, Diplomacy, Alertness \[LAW-44\], Stealth, & 1 Knowledge or Vocation Skill to Rank 11 per LAW-15, LAW-44, & LAW-43); Dual-Access \-1 CP Features (RIP-006) | Establishes crime-for-profit career identity, 5 canonical Black-Market Ports & Shadow Syndicates, 100% Skill Features \+ 10 Curated 1.08 Features, and 11 Career Tracks \+ 4 Layer-1 Persona Seeds. |
| **Part III — Unified 16-Trait Catalog & EUFT Intrusion / Slicing / Contraband Kit** | Source A (4 Universal \+ 12 Specialized) \+ Source B ([1.06 OCCUPATION \- CRIMINAL](https://docs.google.com/document/d/1OqkJcT5Qyk70XKf6yOBCrKLz6DhtPhcY2hCIelOMkIg/edit)) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (LAW-03, LAW-04, LAW-13, LAW-19, LAW-20, LAW-43) | Select 2 Free Occupational Traits (0 CP) from 16 Unified Options; \+1 CP / 1 AP per Extra Trait; LAW-43 *Street Smarts* (*Streetwise*), *B\&E* / *Hacking* 1.07 mapping, LAW-04 Max \+2 WS Cap, & LAW-19 \+1 Max KP | Preserves 100% of Source A and Source B Criminal traits sequentially (1–16) with zero double-printing alongside deterministic CR 12–32 EUFT forged ID-slates, holdout stun/needler pistols, bypass rigs, shadow-silk suits, slicing cyber-decks, and smuggler wetware. |
| **Part IV — Composable Layer-1 \+ Layer-2 Tri-Modal HI-FI Matrix (11 Polities)** | Source B ([1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit) — 05\. CRIMINAL) \+ Source A (*Severed Strain* Bio-Smuggler) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (LAW-36–LAW-43) | 11 Major Polities (10 Core Factions \+ [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) Composable Layer-1 (\[CONTENT PROMPT\]) \+ Layer-2 (\[GUIDANCE PROMPT\]) Profiles | Pure Tangent underworld silhouettes, secular [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) patrician relic-thief & [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) Black-ICE slicer, TL 3 [1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) turf enforcer, zero-organic [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) *Rogue Process*, and *Severed-Strain* bio-smugglers paired with 00.03. |

# ***PART II — SOCIOLOGICAL CAREER PROFILE, SHADOW PORTS GAZETTEER, PROFESSIONAL SKILLS, RECOMMENDED FEATURES AND PLAYABLE ARCHETYPES***

## ***1\. SOCIOLOGICAL CAREER LORE, OPERATIONAL IDENTITY AND SHADOW PORTS GAZETTEER***

* **Occupation Designation: `05. Criminal`** (`Q-177` — Underworld Enterprise: Heists, Smuggling, MESH Slicing, Forgery, Fixers, and Black-Market Syndicates)  
* **EUFT Base Wealth Score: `Base WS 4`** (`30 Ꞓ` unadorned off-ledger underworld liquidity baseline under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit), where hot contraband liquidates through fences at **`20%–25%` EUFT Value** vs. `50%` legal resale; combines with Origin WS Mod, Faction WS Mod, **`+1 WS` per `5-Rank` practiced `Vocation` stage** across Stages `1–6` per `LAW-15`, and Background Trait adjustments up to the global **Max `+2 WS` Background Trait Cap** per `LAW-04`)  
* **Sociological Career Overview:**  
  * A Criminal is a character who engages in illegal activities for personal gain or as part of an organized group. This can include roles such as thieves, con artists, burglars, assassins, and members of criminal organizations. Criminal characters often possess skills in stealth, deception, and combat, allowing them to navigate the dangerous underworld and accomplish their objectives.  
  * Many Criminals can be quite brutish, while some will be quite professional and honorable, bound by strict syndicate codes ([1.04.Criminal](https://docs.google.com/document/d/1K3Op9baRsN6rpVVbbMl15IQXs_uvS1hpBkO3kQtmAEc/edit)). Though others commit a myriad assortment of crimes on a regular basis, no one is as good at crime-for-profit as an actual Criminal.  
* **Canonical Exemplar Black-Market Ports, Underworld Syndicates and Slicer Covens (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)**):**  
  * **Scrapyard & Free-Orbit Shadow Anchorages (**[1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) **&** [1.05.Spacer](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit)**):** Unregulated asteroid drydocks, transponder-scrubbing bays, and hidden-hold smuggling exchanges where Void-Corsairs, Arms Dealers, and Fixers broker untraceable cargo across rim hyperlanes ([2.00.InterstellarTrade](https://docs.google.com/document/d/1zGv7qJmhLBBIbdffA4lahEKo9wESIO5D5f-pIEVmfMY/edit)).  
  * **Copia Under-Spire Alley Cartels & Sub-Grid Markets (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) **&** [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)**):** Neon-lit `TL 3` sub-level districts (`LAW-35`) ruled by territorial street crews, biometric forgers, and shadow clinics fencing black-market cybernetics (`LAW-13`).  
  * **Premius Sub-Conduit Black-ICE Slicer Cells (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit)**):** Strictly secular white-collar data-theft rings and off-ledger corporate Ghost-Brokers (`LAW-37`) siphoning proprietary schematics and bearer Credits (Ꞓ) through encrypted MESH trunks.  
  * **Entari High-Limit Velvet Lounges & Silvermoon Cutout Brokerages (**[1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) **&** [1.04.AeldProvidence.SilvermoonVanguard](https://docs.google.com/document/d/1tHE9W-exdRo_QRcb-ehiIsWLg8L91SNX8qpBVqdQic4/edit)**):** Glittering orbital casino suites where velvet-glove card-mechanics and Information Brokers trade kompromat alongside [1.03.Aeld.Doppelganger (Silvermoon)](https://docs.google.com/document/d/16veHxGOSZoB9ptsz3K2Hh4XT0Ehs4U8Mu7Db5kL92ug/edit) identity-brokers (whose morphic shifts occur strictly off-camera behind sealed safe-house doors per `LAW-38`).  
  * **Aurelia Contraband Relic Vaults & Severed-Strain Underhive Tunnels (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **&** [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)**):** Secular patrician black-markets trafficking restricted Imperial Heirloom tech (`LAW-37`), contrasted against psionic-static under-spire conduits where Severed-Strain smugglers move illicit *Proto-Flux* wetware.

## ***2\. CANONICAL PROFESSIONAL SKILLS (20 SR ALLOCATION AT 0 CP — RANK 11 CREATION CAP, LAW-05, LAW-12, LAW-15, LAW-43 & LAW-44 GOVERNANCE)***

Operators selecting **Criminal** receive **`20 Skill Ranks (SR)`** at `0 CP` to distribute across the **5 Career Skill Slots** below (`1 SR = 1 Skill Rank`; `Rank 11` Base Skill Creation Cap across combined background and customization points, `Rank 6` Trained recommended operational baseline):

* 

| Eligible Professional Skill | Governing Base & Creation Cap | Criminal Underworld, Heist & Contraband Application (LAW-43) |
| :---- | :---- | :---- |
| **Bluff** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)) | **Charisma (CHA) \| Rank 11 Cap** | Con artistry, fast-talking customs patrols, passing forged transit manifests, feinting in close quarters, and sustaining alibis. |
| **Diplomacy** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)) | **Charisma (CHA) \| Rank 11 Cap** | Brokering syndicate truces, negotiating heist splits, formal *Gather Information*, and operating smoothly inside high-society lounges. |
| **Alertness** ([1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) & [1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)) | **LAW-44 WIS Perception Track \| Rank 11 Cap** | Spotting silent security sweeps, laser tripwires, undercover constables, surveillance drones, and double-crosses in time to react. |
| **Stealth** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) | **Agility (AGI) \| Rank 11 Cap** | Vault infiltration, shadow tailing, smuggling concealment, bypassing perimeter patrols, and setting up unseen *Sneak Attack* angles. |
| **1 Knowledge or Vocation Skill of Choice** ([1.07.Mental.Knowledge](https://docs.google.com/document/d/1QJ3jGkq1fieYPAjzCAPZdXz16Bt3obI_i6d8htrQzbA/edit), [1.07.Mental.Knowledge.N\_T](https://docs.google.com/document/d/1AmOuk-CL7Qr8MNy0nv7e_E1DX7Qf4PY7RQbPipmlbEE/edit), or [1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) | **INT, WIS, or INT \+ WIS \| Rank 11 Cap (+1 WS per 5-Rank practiced Vocation stage across Stages 1–6 per LAW-15)** | Specializes the underworld trade (LAW-43): *Knowledge (Appraisal, Business, Culture, Investigation, Logistics, Trade)* or *Technology (LAW-44)* for fences/tech-thieves, or *Vocation (Broker, Transporter, Demolitionist, Salvager, Electrician, Mechanic, Engineer \[Rank 6+ SP repair per LAW-12\], Alchemist, Artificer, or Courtesan)* for professional specialists. |

* **Cross-Pillar Routing for `Computers`, `Legerdemain`, `Streetwise`, `Piloting` & `Combat` (`LAW-05` & `LAW-43`):** Criminal's `20-SR` career pool locks in core confidence/infiltration fundamentals (`Bluff`, `Diplomacy`, `Alertness`, `Stealth`, \+ `1` `Knowledge`/`Vocation`). *Hackers* (`Computers`), *Tech Thieves / Card-Mechanics* (`Legerdemain`), *Fixers* (`Streetwise` / `Barter`), *Smugglers* (`Piloting`), and *Assassins / Enforcers* ([1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit)) pair this pool seamlessly with their `40 SR` from [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) (such as [1.04.Criminal](https://docs.google.com/document/d/1K3Op9baRsN6rpVVbbMl15IQXs_uvS1hpBkO3kQtmAEc/edit)) and [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (such as [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit) or [1.05.Spacer](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit)), their `80-CP` [1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit) Chassis, or `70-CP` Customization (`1-SR` Skill Specializations require **Base Skill Rank 6+** per `LAW-05`).

## ***3\. DUAL-ACCESS RECOMMENDED FEATURES (-1 CP DISCOUNT: 2 CP INSTEAD OF 3 CP, MIN 1 CP FLOOR — RIP-006)***

Per **LAW-04** and **RIP-006** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) Sec. III), selecting **Criminal** (as Primary Occupation, or Secondary Occupation via *Background*) grants **`-1 CP` Recommended Feature discount eligibility** (`2 CP` instead of `3 CP`, stacking with Species, Faction, and Origin discounts down to a **`1 CP` minimum floor**) across **`100%` of** [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) **and** [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) **PLUS** the **`10` Curated Signature Criminal Features** below:

| Recommended Feature | Compendium Module | Discounted Cost | Criminal Heist, Slicing & Syndicate Synergy |
| :---- | :---- | :---- | :---- |
| **All Skill Features (Full Category)** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) & [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Complete category access across larceny, slicing, forgery, confidence artistry, lock-bypassing, and specialized underworld trades. |
| **Computer Specialist** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | 2 CP (min 1 CP) | Core intrusion mastery for *Hackers* and *Slicers* breaching corporate ICE, ghosting camera feeds, and siphoning off-ledger Credits. |
| **Deceitful** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | 2 CP (min 1 CP) | Sharpens Bluff and Disguise execution for con artists, forgers, and undercover smugglers. |
| **Nimble Fingers** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Elevates Legerdemain and physical security-bypass checks for cat-burglars, pickpockets, and high-stakes card-mechanics. |
| **Social** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Boosts underworld rapport, fence negotiations, and syndicate table politics for *Fixers* and *Crime Bosses*. |
| **Stealthy** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Enhances Stealth and Legerdemain for silent vault entry, contraband drops, and ambush positioning. |
| **Veiled Threat** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | 2 CP (min 1 CP) | Enables deniable Intimidate coercion in polite venues without alerting nearby security patrols. |
| **Benefit (Identity)** *(Cross-Category Staple)* | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | 2 CP (min 1 CP) | Provides clean secondary biometric legends, false ship registries, and burnable transit credentials. |
| **Contacts** *(Cross-Category Staple)* | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | 2 CP (min 1 CP) | Connects the Operator to fences, chop-shops, corrupt dock-masters, and shadow brokers across major ports. |
| **Well Informed** *(Cross-Category Staple)* | [1.08.GeneralFeatures.N\_Z](https://docs.google.com/document/d/1BPR8YQ8wU7Fx0W7UXw-u29SEg4pLSTtOac_Ut6CTppE/edit) | 2 CP (min 1 CP) | Supplies immediate Streetwise / Diplomacy intelligence checks on local cartels, bounties, and patrol schedules. |
| **Sneak Attack** *(Cross-Category Staple)* | [1.08.SpecialFeatures](https://docs.google.com/document/d/1pLY8QKc1mc3TaLAEi2Ox_6UfppOd6OfzgzkMrBKrK7c/edit) | 2 CP (min 1 CP) | Signature precision strike bonus damage against flat-footed or flanked targets for *Assassins*, *Enforcers*, and *Infiltrators*. |

## ***4\. PLAYABLE CRIMINAL CAREER ARCHETYPES (ALL 11 CANONICAL SPECIALIZATIONS) AND LAYER-1 PERSONA SEEDS***

Uniting `100%` of Source A ([1.06.Criminal.md](https://drive.google.com/file/d/1yPXw3FFD8jr8BdLAVan0aZ4P_Q-dt34V/view)) and Source B ([1.06 OCCUPATION \- CRIMINAL](https://docs.google.com/document/d/1OqkJcT5Qyk70XKf6yOBCrKLz6DhtPhcY2hCIelOMkIg/edit)) career specializations without omission (`LAW-27`), mapped to **Optional 80-CP Suggested Archetype Guidance Packages (LAW-58)** ([1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit), `LAW-25`):

1. **Smuggler:** Blockade-runners, hidden-hold freighter captains, and customs-evading couriers moving restricted tech, spice, and VIP passengers across patrolled borders — pairs with *\#31 The Smuggler* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Bluff`, `Piloting`, and `Vocation (Transporter)`.  
2. **Fixer:** Connected underworld middlemen and contract brokers who assemble heist crews, launder funds, source illicit gear, and negotiate truces between rival syndicates — pairs with *\#14 The Broker* ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), `Diplomacy`, `Streetwise`, *Networking*, and *Contacts*.  
3. **Assassin:** Contract killers, poisoners, and precision marksmen retained by cartels, noble houses, or megacorporate shadow boards to eliminate high-value targets cleanly — pairs with *\#49 The Assassin* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Stealth`, *Sneak Attack*, and *Combat Training*.  
4. **Forger:** Master counterfeiters and identity sculptors crafting unimpeachable transit visas, biometric spoofs, corporate bearer bonds, and heirloom replicas — pairs with *\#85 The Chief Engineer* or *\#41 The Infiltrator* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Vocation (Artificer / Artist)`, `Computers`, and *Benefit (Identity)*.  
5. **Crime Boss:** Syndicate lieutenants, triad capos, and cartel kingpins who command street territory, protection rackets, and illicit supply networks — pairs with *\#20 The High Commander* ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)) and *\#76 The Strategist* ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Intimidate`, `Leadership`, and *Veiled Threat*.  
6. **Tech Thief:** High-end cat-burglars and vault specialists who defeat biometric locks, laser grids, and arcane wards to liberate prototypes and priceless relics — pairs with *\#41 The Infiltrator* and *\#48 The Shadow-Stepper* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), **Technology (LAW-44)**, `Legerdemain`, and *B\&E*.  
7. **Saboteur:** Clandestine demolitionists and industrial wreckers hired to cripple rival shipyards, power grids, or corporate laboratories without leaving attribution — pairs with *\#50 The Combat-Saboteur* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Vocation (Demolitionist / Electrician)`, and `Stealth`.  
8. **Information Broker:** Shadow data-merchants who traffic in blackmail dossiers, patrol schedules, corporate trade secrets, and encrypted diplomatic leaks — pairs with *\#44 The Investigator* ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Knowledge (Investigation)`, *Networking*, and *Well Informed*.  
9. **Arms Dealer:** Black-market ordnance traffickers supplying military-grade weapons, combat cybernetics, and prohibited munitions to insurgents and mercenaries — pairs with *\#03 The Quartermaster* ([1.02.Sentinels](https://docs.google.com/document/d/1Lhq1NSt0G7BlDKkvQ5qsGJgba6hKcvtOZHSUuLY64Gg/edit)), `Vocation (Broker / Weaponsmith)`, and `Knowledge (Trade)`.  
10. **Slaver (Session Zero Lines/Veils & Antagonist Governance):** Ruthless flesh-peddlers, indentured-contract traffickers, and press-gang raiders operating in lawless Outer Rim sectors — preserved `100%` unabridged per `LAW-27` primarily as a **campaign antagonist / syndicate target archetype** (or a reformed defector/abolitionist backstory subject to unanimous Session Zero **Lines & Veils** table consent per [1.04.Criminal](https://docs.google.com/document/d/1K3Op9baRsN6rpVVbbMl15IQXs_uvS1hpBkO3kQtmAEc/edit)).  
11. **Hacker:** Slicers, deckers, and digital bank-robbers who siphon off-ledger Credits (Ꞓ), ghost security feeds, and crack encrypted corporate mainframes — pairs with *\#88 The Cyberneticist* and *\#87 The Hacker* ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)), `Computers`, **Technology (LAW-44)**, *Computer Specialist*, and *Hacking*.  
* **Composable Layer-1 (`[CONTENT PROMPT]`) Criminal Persona Seeds (`LAW-42`):**  
  * **Premius Sub-Spire Black-ICE Slicer (`LAW-37`):** Wired [1.03.Humans.Premian](https://docs.google.com/document/d/16Cnj_eZxoodQMveNCzKDh2C-hy__GxGcSdeKbZt84H0/edit) Criminal (*\#87 The Hacker*, raised in [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)) in a loosened charcoal executive suit crouched inside a cooled maintenance conduit, braided fiber-optic leads linking a custom matte-black cyber-deck into an encrypted MESH junction.  
  * **Alterian Shadow-Silk Vault Phantom:** Lithe Alterian Criminal (*\#41 The Infiltrator*, affiliated with [1.04.AeldProvidence.KovianTribunal](https://docs.google.com/document/d/18b5CFifd_C68EcLBAUXFd0mvaXM8NA-XjVB6UzLR7Xs/edit)) suspended silently from a gossamer micro-grav tether in a light-drinking Shadow-Silk intrusion bodysuit, lifting a warded Aether-prism into a null-velvet satchel.  
  * **Entari High-Roller Lounge Fixer (`LAW-39`):** Impeccably tailored [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) Criminal (*\#31 The Smuggler*) in a black-and-gold evening jacket leaning across an amber-lit holo-card table, palming a Platinum Credit plaque with a disarming smile.  
  * **Outworld Boarding-Bay Void Corsair:** Scarred [1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) Criminal (*\#50 The Combat-Saboteur*, raised in [1.05.Spacer](https://docs.google.com/document/d/1wIlhP0b5A3olxdTcgLb9zUzaQSpMj5f4vZ1JfCHwLrw/edit)) in patched vacuum-leathers slung with glowing plasma-cell bandoliers, resting a modified boarding blaster atop a pried-open hyper-coil crate.

# ***PART III — UNIFIED 16-TRAIT CATALOG (4 UNIVERSAL \+ 12 SPECIALIZED) AND EUFT INTRUSION, SLICING & CONTRABAND KIT***

## ***1\. UNIFIED CRIMINAL OCCUPATIONAL TRAITS (SELECT 2 FREE AT 0 CP \| \+1 CP / 1 AP PER EXTRA TRAIT)***

Every **Criminal** selects **`2 Free Occupational Traits at 0 CP`** from the `16` unified options below (`1–4` Universal Common Traits and `5–16` Specialized Criminal Traits, preserving `100%` of Source A and Source B prose without duplicate tables per `LAW-27`), and may purchase additional traits at **`1 CP each`** during creation or **`1 AP each`** in play. All selections obey the **Cross-Pillar Non-Stacking Same-Bonus Guardrail** and the **Maximum \+2 WS Background Trait Cap** (`LAW-04`):

### ***UNIVERSAL COMMON OCCUPATIONAL TRAITS (1–4)***

* **1\. Background (Secondary Occupation Access):**  
  * **Unabridged Career Description:** Former legitimate career as a security constable, shuttle pilot, corporate clerk, or enlisted soldier before turning to the underworld.  
  * **Canonical Mechanical Benefit:** **Gain 1 Occupational Trait from a chosen Secondary Occupation** (and unlock that Secondary Occupation's trait roster and Curated Recommended Features at `-1 CP` for subsequent `1-CP / 1-AP` customization; does not grant a second `20-SR` pool or second `Base WS`). May be taken multiple times, selecting a different trait each time.  
* **2\. Trade Tools (Universal):**  
  * **Unabridged Career Description:** Custom lockpick bypass rigs, slicing decks, signal jammers, micro-grav grapple lines, concealed holsters, or biometric spoofers.  
  * **Canonical Mechanical Benefit:** **`+2` Equipment bonus** for occupational gear requisition and job-specific intrusion, slicing, stealth, or underworld tool checks ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit)).  
* **3\. High Pay (Universal — LAW-04 Bound):**  
  * **Unabridged Career Description:** Major heist scores, cartel retainers, or lucrative high-risk contraband routes.  
  * **Canonical Mechanical Benefit (LAW-04):** **`+2` Starting Wealth Score (WS) bonus** *(subject to the global* **Max \+2 WS Background Trait Cap** *across all Faction, Origin, and Occupation Traits combined; further starting Wealth increases use Benefit \[Wealth\] in* [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) *or EUFT CP-to-WS tiers in* [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)*)*.  
* **4\. Professionalism (Universal):**  
  * **Unabridged Career Description:** Ironclad reputation among fences, fixers, and syndicate bosses for discretion and contract completion.  
  * **Canonical Mechanical Benefit:** **`+2` Reputation bonus** within relevant underworld syndicates, black markets, or guild circles.

### ***SPECIALIZED CRIMINAL CAREER TRAITS (5–16)***

* **5\. Aggressiveness (Source A & Source B — LAW-43 Normalized):**  
  * **Unabridged Career Description:** Criminals may be more prone to violence and aggression than the average person.  
  * **Canonical Mechanical Benefit:** **`+2` bonus to `Intimidate` checks** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)).  
* **6\. B\&E — Breaking & Entering (Source A & Source B — LAW-43 Mapped):**  
  * **Unabridged Career Description:** Experience with breaking and entering into secure locations.  
  * **Canonical Mechanical Benefit:** **`+2` bonus to all Skill Checks made for the physical infiltration of a secure location** (applying to `Legerdemain`, **Technology (LAW-44)**, and `Vocation [Electrician, Mechanic, or Demolitionist]` checks used to defeat physical locks, perimeter alarms, vaults, and security traps; non-stacking with other Background Trait bonuses on the same roll per `LAW-04`).  
* **7\. Combat Training (Source A & Source B):**  
  * **Unabridged Career Description:** Criminals may have experience with hand-to-hand combat or the use of weapons.  
  * **Canonical Mechanical Benefit:** **`+2` bonus to one chosen `Combat` Skill** ([1.07.Combat](https://docs.google.com/document/d/1V-dpa2FipqAYWAg9FtwxIdg41uCMNX-VxyVj_5a9_zw/edit): *Defense*, *Melee*, *Ranged*, *Unarmed*, *Ballistic*, *Heavy Weapons*, *Energy*, or *Heavy Energy*).  
* **8\. Deception (Source A & Source B):**  
  * **Unabridged Career Description:** Criminals are often skilled at lying and manipulating others to get what they want.  
  * **Canonical Mechanical Benefit:** **`+1` bonus to all `Social Manipulation` Skills** (*Barter*, *Bluff*, *Diplomacy*, *Intimidate*, *Leadership*, and *Streetwise* in [1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit); per `LAW-04` Non-Stacking, when rolling `Bluff`, `Intimidate`, or `Streetwise` alongside *Smooth*, *Aggressiveness*, or *Street Smarts*, apply the higher `+2` trait bonus rather than `+3`).  
* **9\. Hacking (Source A & Source B — LAW-43 & LAW-44 Mapped):**  
  * **Unabridged Career Description:** Experience with hacking into computer systems and stealing information.  
  * **Canonical Mechanical Benefit:** **`+2` bonus to all `Computers` (**[1.07.Mental.Core](https://docs.google.com/document/d/1F9LzwzE3o2NZQdcicAAVj3XeRMWFsklQN1LJ8cH52Vk/edit)**) and Technology (LAW-44) checks made to infiltrate a digital domain, slice ICE, or spoof electronic security.**  
* **10\. Networking (Source A & Source B):**  
  * **Unabridged Career Description:** Criminals may have a network of contacts and associates that they can call upon for assistance.  
  * **Canonical Mechanical Benefit:** **Roll Gather Information (`Streetwise` / `Diplomacy`) checks at Advantage** (`+1d10`, keep highest `2` dice per [1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)).  
* **11\. Resourcefulness (Source A & Source B):**  
  * **Unabridged Career Description:** Criminals may have a knack at finding creative solutions to problems, especially those related to their criminal activities, and should be able to improvise and adapt to changing circumstances.  
  * **Canonical Mechanical Benefit:** **Once per day (refreshing on a Full Rest), roll any one Skill Check of choice at Advantage.**  
* **12\. Risk-Taking (Source A & Source B — LAW-19 & LAW-20 Bound):**  
  * **Unabridged Career Description:** Criminals may be more willing to take risks and engage in dangerous behavior.  
  * **Canonical Mechanical Benefit (LAW-19 & LAW-20):** **Permanently increases Maximum Karma Pool (`Max KP`) by `+1`** above *Base 3 \+ max(0, Sum of 6 Attributes)* ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *stacks with Self-Preservation if both distinct grit traits are purchased; 0 KP may ever be spent on Metaphysics per LAW-20*).  
* **13\. Self-Preservation (Source A & Source B — `LAW-19` & `LAW-20` Bound):**  
  * **Unabridged Career Description:** Criminals may be skilled at protecting themselves and avoiding capture by law enforcement.  
  * **Canonical Mechanical Benefit (LAW-19 & LAW-20):** **Permanently increases Maximum Karma Pool (`Max KP`) by `+1`** above *Base 3 \+ max(0, Sum of 6 Attributes)* ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *0 KP on Metaphysics per LAW-20*).  
* **14\. Smooth (Source A & Source B):**  
  * **Unabridged Career Description:** Criminals may be charming and persuasive, able to talk their way out of difficult situations.  
  * **Canonical Mechanical Benefit:** **`+2` bonus to `Bluff` checks** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)).  
* **15\. Stalker (Source A, Source B & Q-172 Hub):**  
  * **Unabridged Career Description:** Skilled at moving quietly and avoiding detection.  
  * **Canonical Mechanical Benefit:** **May Take 10 on `Stealth` checks even under pressure or active distraction.**  
* **16\. Street Smarts (Source A & Source B — LAW-43 Calibrated):**  
  * **Unabridged Career Description:** Criminals may have a deep understanding of the criminal underworld and how to navigate it.  
  * **Canonical Mechanical Benefit (LAW-43):** **`+2` bonus to `Streetwise` checks** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)).

## ***2\. DETERMINISTIC EUFT INTRUSION, SLICING AND CONTRABAND KIT (CR 12–CR 32 — LAW-08, LAW-13, LAW-35)***

Grounded in [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), [2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit), [2.00.WeaponModifications](https://docs.google.com/document/d/1nKM_0GmJTmTvax8fqHlNyViCTyAKKMI_zH56f-kzafI/edit), [2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit), and [2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit) (`Item CR <= WS` auto-buys for `0` liquid `Ꞓ`; hot stolen goods fence on the Black Market at **`20%–25%` EUFT Value** per [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit); Clean Down-Tier `-1 TL` drops `-5 CR` & `75%` `Ꞓ` with `0` Flaw vs. Jury-Rigged `-5 CR` rolling `2d10` Unreliable on Nat `2–3` per `LAW-35`):

| Underworld / Intrusion Item & Category | Tech / Meta | Crafting CR | Exact EUFT Value | UDU, Armor Domain & Mechanical Utility (LAW-03, LAW-10, LAW-13) |
| :---- | :---- | :---- | :---- | :---- |
| **Forged Multi-Jurisdiction Cipher ID-Slate** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 12** | **280 Ꞓ** | 1 Node; Base 10 (160 Ꞓ) x 1.75 (+2 CR); burnable biometric transit legend and cargo-manifest transponder granting \+2 Equipment support to Bluff and Cover Identity checks (56–70 Ꞓ Black-Market fence). |
| **Concealed Holdout Needler / Stun-Dart Pistol** ([2.00.WeaponModifications](https://docs.google.com/document/d/1nKM_0GmJTmTvax8fqHlNyViCTyAKKMI_zH56f-kzafI/edit)) | TL 3 | **CR 15** | **640 Ꞓ** | 2 Nodes; Base 15 (640 Ꞓ) x 1.00; palm-sized composite pistol (+4 Legerdemain / Stealth concealment) firing silent subsonic darts (1d6 Lethal Health damage or 1d8 Non-Lethal Stun to Vitality per LAW-10). |
| **Mag-Lock Bypass & Laser-Grid Spoofer Rig** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 3 | **CR 18** | **1,472 Ꞓ** | 1 Socket; Base 15 (640 Ꞓ) x 2.30 (+3 CR); harmonic lock-decoder, fiber-optic keyhole snake, and prism mirror-pins granting \+2 Equipment support to Legerdemain and Technology physical infiltration checks. |
| **Shadow-Silk Acoustic Intrusion Bodysuit** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | TL 3 | **CR 22** | **4,480 Ꞓ** | 1 Socket; Base 20 (2,560 Ꞓ) x 1.75 (+2 CR); **Wearable Domain DR 5** (+1 Diminishing Returns bonus DR when layered across distinct domains per LAW-03), matte void black thermal-baffled weave granting \+2 Equipment bonus to Stealth and integrated micro-grav grapple harness. |
| **Custom Black-ICE Slicing Cyber-Deck** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | TL 4 | **CR 26** | **13,312 Ꞓ** | 1 Socket; Base 25 (10,240 Ꞓ) x 1.30 (+1 CR); shielded intrusion deck with hardware trace-scramblers granting \+3 Equipment bonus to Computers and Technology slicing checks (Clean TL 3 Down-Tier CR 21 \= 3,328 Ꞓ per LAW-35). |
| **Subdermal Smuggler's Shielded Stash & Neural Dampener** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | TL 4 | **CR 32** | **71,680 Ꞓ** | 2 Nodes (2 CP Cybernetic Augmentation \+ mandatory 71,680 Ꞓ / WS 32 hardware cost per **LAW-13**); scan-baffled 2-Node subdermal contraband pocket (+6 vs. customs sensor sweeps) paired with a cranial static-dampener (+2 Willpower Save vs. telepathic/electronic trace). |

# ***PART IV — COMPOSABLE LAYER-1 \+ LAYER-2 TRI-MODAL HI-FI CHARACTER VISUAL MATRIX (11 POLITIES)***

## ***1\. MODULAR 3-LAYER TRI-MODAL HI-FI ASSEMBLY LINK (LAW-36–LAW-42 / 00.03)***

Per **`LAW-42` (`RIP-079`)**, all static rendering tokens, technical shot framing templates (**FORM 1 through FORM 6**), and `NEGATIVE PROMPT` guardrails reside **exclusively** in standalone root authority [00.03 AESTHETICS — HI-FI IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) and are never duplicated here. Combine **(Layer 1\) \[CONTENT PROMPT\]** (`CONTEXT` persona, species anatomy from [1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit), wardrobe, and intrusion/contraband kit below) \+ **(Layer 2\) \[GUIDANCE PROMPT\]** (`STYLE`, `PALETTE`, and `ATMOSPHERE / TOKENS` below, plus optional habitat scenery from [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)) \+ **(Layer 3\) \[RENDERING PROMPT\]** (*1\. MASTER*, *2\. CLOSE-UP*, or *3\. CHARACTER CONCEPT SHEET* in [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)).  
**Career Persona Spectrum:** High-Stakes Infiltrator, Contraband Smuggler, MESH Slicer, Syndicate Fixer. **Core Visual Focus:** Illicit Enterprise, Contraband Wealth, Concealed Edge.

## ***2\. UNABRIDGED 11-POLITY CRIMINAL CHARACTER PROFILES (01–11)***

**IMPYRIUM DOMINION (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) **— Patrician Relic-Thief, LAW-37 & LAW-40):**  
**CONTEXT (\[CONTENT PROMPT\]):** A Disgraced Imperial Patrician Relic-Thief outwardly dressed in high-born white-and-gold courtly attire, revealing illicit uncertified silver neural-jack sockets along the temple as they lift a sealed Heirloom device from a security vitrine (`LAW-37` secular state contraband).  
**STYLE (\[GUIDANCE PROMPT\]):** Patrician Contraband Heist, Disgraced Courtier Smuggler.  
**PALETTE:** Vault Shadow Grey, Illicit Chrome-Silver Sockets, Stolen Imperial Gold.  
**ATMOSPHERE / TOKENS:** Unlicensed neural-ports, bypassed stasis-case, stolen Heirloom relic, calculated defiance of state edict.  
**SYNDICATE (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) **— Corporate Black-ICE Slicer, LAW-37):**  
**CONTEXT (\[CONTENT PROMPT\]):** A Corporate Black-ICE Slicer crouched inside a darkened sub-spire server conduit, fiber-optic jack-cables running from a custom cyber-deck into an encrypted corporate MESH junction while cascading green intrusion matrices reflect across sweat-sheened features.  
**STYLE (\[GUIDANCE PROMPT\]):** High-Spire Data Espionage, Corporate MESH Intrusion.  
**PALETTE:** Intrusion Matrix Green, Server-Rack Cooling Blue, Conduit Shadow Black.  
**ATMOSPHERE / TOKENS:** Custom cyber-deck, braided fiber-cables, rumpled executive suit, countdown telemetry.  
**DRACON DYNASTY (**[1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) **— Highland Crown-Preserve Poacher):**  
**CONTEXT (\[CONTENT PROMPT\]):** A Highland Crown-Preserve Poacher crouched among mossy boulders in a lord's restricted hunting timberland, wrapped in dark stolen pelts with a high-tension alloy arbalest-crossbow leveled through the mist.  
**STYLE (\[GUIDANCE PROMPT\]):** Feudal Timberland Outlaw, Borderland Brigand.  
**PALETTE:** Deep Pine Green, Oiled Leather Brown, Crimson Trophy-Stain, Slate Mist.  
**ATMOSPHERE / TOKENS:** Alloy crossbow, hooded pelt cloak, poached game-satchel, muddy forest floor.  
**OUTWORLDS (**[1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) **— Rim Void-Corsair):**  
**CONTEXT (\[CONTENT PROMPT\]):** A Rim Void-Corsair lounging atop a stenciled cargo crate of hijacked hyper-coils, wearing patched vacuum-leathers slung with glowing power-cell bandoliers and resting a scarred heavy plasma-blaster across one knee with a gold-toothed grin.  
**STYLE (\[GUIDANCE PROMPT\]):** Outer-Belt Void Marauder, Boarding-Party Raider.  
**PALETTE:** Hull-Breach Crimson, Oxidized Rust, Vacuum Black, Glinting Gold.  
**ATMOSPHERE / TOKENS:** Shipboard tattoos, plasma-scars, heavy boarding blaster, pried-open loot crates.  
**COALITION (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) **— Under-Block Turf Enforcer, LAW-35):**  
**CONTEXT (\[CONTENT PROMPT\]):** An Under-Block Turf Enforcer sporting a luminescent neon crest and studded synth-leather jacket, resting a weighted alloy shock-maul across one shoulder inside a holo-tagged service alley.  
**STYLE (\[GUIDANCE PROMPT\]):** Under-Spire Street Syndicate, Neon-Alley Enforcer.  
**PALETTE:** Electric Neon Green and Magenta, Scuffed Synth-Leather Black, Spray-Pigment Vivid Hues.  
**ATMOSPHERE / TOKENS:** Dermal studs, spiked shoulder-guards, aerosol pigment canisters, territorial swagger.  
**AULURAN CLANS (**[1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit) **— Rogue Bio-Saboteur):**  
**CONTEXT (\[CONTENT PROMPT\]):** A Rogue Bio-Saboteur in mottled leaf-pattern camouflage pressing volatile, fast-germinating rupture-pods onto an off-world strip-refinery bulkhead while breathing through an organic reed-filter mask.  
**STYLE (\[GUIDANCE PROMPT\]):** Biomorphic Spore-Saboteur, Canopy Eco-Insurgent.  
**PALETTE:** Venomous Acid Green, Refinery Shadow Grey, Bio-Hazard Crimson.  
**ATMOSPHERE / TOKENS:** Volatile seed-charges, creeping strangler-vines, organic respirator mask, covert sabotage.  
**ALTERIAN ENCLAVE (**[1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) **— Phantom Vault-Breaker):**  
**CONTEXT (\[CONTENT PROMPT\]):** An Alterian Phantom Vault-Breaker clad in a form-fitting bodysuit of light-drinking Shadow-Silk, suspended upside-down on a gossamer grav-tether while lifting a levitating Aether-prism from a warded pedestal.  
**STYLE (\[GUIDANCE PROMPT\]):** Astral Vault Heist, Arcane Shadow-Acrobat.  
**PALETTE:** Deep Eclipse Blue, Prism Core Cyan-Violet, Velvet Shadow Black.  
**ATMOSPHERE / TOKENS:** Micro-grav tether line, ward-nullifying velvet pouch, suspended crystal relic, total silence.  
**IMPYRIUM ASCENDANCY (**[1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) **— Underground Dissident Courier, LAW-40):**  
**CONTEXT (\[CONTENT PROMPT\]):** An Unsanctioned Underground Dissident dressed in ordinary Ascendancy civilian attire, covertly passing unindexed physical data-chits in a quiet transit arcade while thumbing a palm-sized signal-scrambler inside their coat pocket.  
**STYLE (\[GUIDANCE PROMPT\]):** Clandestine Dissident Cell, Counter-Surveillance Courier.  
**PALETTE:** Transit Neutral Grey, Unbleached Data-Card White, Alert Pulse Red.  
**ATMOSPHERE / TOKENS:** Printed manifest slips, pocket signal-jammer, watchful peripheral glance, covert handoff.  
**ENTARI COMBINE (**[1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) **— High-Limit Casino Card-Mechanic, LAW-39):**  
**CONTEXT (\[CONTENT PROMPT\]):** A High-Limit Casino Card-Mechanic in an immaculate black-and-gold evening jacket, smoothly palming a high-denomination Platinum Credit chip across a floating holo-card table behind an effortless, disarming smile.  
**STYLE (\[GUIDANCE PROMPT\]):** High-Roller Lounge Hustler, Velvet-Glove Confidence Artist.  
**PALETTE:** Formal Evening Black, Mint Gold, Card-Holo Crimson, Warm Amber Uplight.  
**ATMOSPHERE / TOKENS:** Refractive holo-cards, stacked Credit plaques, crystal stemware, effortless legerdemain.  
**MEKAN COLLECTIVE (**[1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) **— Severed Rogue Process, LAW-39):**  
**CONTEXT (\[CONTENT PROMPT\]):** A Severed Rogue Process — a corrupted, zero-organic Consensus maintenance chassis with flickering crimson optical arrays and desynchronized, erratic limb geometry, rotary-sawing into a shielded trunk data-conduit.  
**STYLE (\[GUIDANCE PROMPT\]):** Corrupted Consensus Anomaly, Rogue Machine Intrusion.  
**PALETTE:** Fault-Code Crimson, Arc-Spark White, Scorched Gunmetal.  
**ATMOSPHERE / TOKENS:** Severed fiber-optic bundles, showering white sparks, asymmetrical damaged plating, rogue autonomy.  
**KITIN COLLECTIVE — THE STAR HIVE (**[1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit) **— Severed-Strain Rogue Bio-Smuggler):**  
**CONTEXT (\[CONTENT PROMPT\]):** A Severed-Strain Rogue Bio-Smuggler trafficking restricted Genomatrix *Proto-Flux* vials and unlicensed wetware grafts through dim under-spire conduits, masked from the *Chorus* behind crackling psionic-static dampeners.  
**STYLE (\[GUIDANCE PROMPT\]):** Bio-Contraband Trafficker, Severed-Chorus Wetware Broker.  
**PALETTE:** Oil-Slick Obsidian, Toxic Proto-Flux Emerald, Static Dampener Violet, Sealed Amber Vials.  
**ATMOSPHERE / TOKENS:** Pressurized Proto-Flux canisters, cranial static-dampener, concealed chitin wrist-blade, wetware graft ports.
