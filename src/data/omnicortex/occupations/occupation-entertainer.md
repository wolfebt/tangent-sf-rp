---
id: occupation-entertainer
v6_id: occupation_entertainer
queue_id: Q-179
name: Entertainer
category: occupations
field: Arts & Performance
base_ws: 5
starting_wealth: 5
wealth_modifier: Base WS 5
economic_context: >-
  40 Cr unadorned celebrity patronage, touring booking, and broadcast
  syndication baseline under 1.01.StartingWealthAndMeta and
  2.00.WealthAndLiquidity; combines with Origin WS Mod, Faction WS Mod, +1 WS
  per 5-Rank practiced Vocation stage across Stages 1–6 per LAW-15, and
  Background Trait adjustments up to the global Max +2 WS Background Trait Cap
  per LAW-04
overview: ''
recommended_feature_category: Skill Features
skill_points: 20
free_skill_ranks: 20
free_background_traits: 2
recommended_feature_discount_cp: 1
professional_skills: &ref_0
  - Expression (Any)
  - Social (Any)
  - Vocation (Celebrity)
  - Vocation (Courtesan)
  - Vocation (Artist)
  - Acrobatics
recommended_skills: *ref_0
archetypes:
  - The Virtuoso
  - The Thespian
  - The Acrobat
  - The Chronicler
  - The Socialite
traits:
  - Background
  - Trade Tools
  - High Pay
  - Professionalism
  - Adaptable
  - Charismatic
  - Confident
  - Creative
  - Fellow Artists
  - Freedom
  - Fun
  - Venues
traits_detail:
  - id: trait-background
    name: Background
    tier: Common
    classification: Occupational Trait
    description: >-
      Prior experience as a diplomatic attaché, street drifter, mystic adept, or
      con-artist before stepping onto the stage.
    desc: >-
      Prior experience as a diplomatic attaché, street drifter, mystic adept, or
      con-artist before stepping onto the stage.
    mechanic: >-
      Gain 1 Occupational Trait from a chosen Secondary Occupation** (and unlock
      that Secondary Occupation's trait roster and Curated Recommended Features
      at -1 CP for subsequent 1-CP / 1-AP customization; does not grant a second
      20-SP pool or second Base WS). May be taken multiple times, selecting a
      different trait each time.
    mechanics: >-
      Gain 1 Occupational Trait from a chosen Secondary Occupation** (and unlock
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
      Masterwork instruments, holographic wardrobe projectors, orbiting drone
      microphones, volumetric capture rigs, or stage makeup kits.
    desc: >-
      Masterwork instruments, holographic wardrobe projectors, orbiting drone
      microphones, volumetric capture rigs, or stage makeup kits.
    mechanic: >-
      +2 Equipment bonus** for occupational gear requisition and job-specific
      performance, broadcast, or stagecraft tool checks
      (2.00.CraftingAndValuation).
    mechanics: >-
      +2 Equipment bonus** for occupational gear requisition and job-specific
      performance, broadcast, or stagecraft tool checks
      (2.00.CraftingAndValuation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-high-pay
    name: High Pay
    tier: Common
    classification: Occupational Trait
    description: >-
      Headliner syndication royalties, noble patronage, or exclusive gala
      appearance fees.
    desc: >-
      Headliner syndication royalties, noble patronage, or exclusive gala
      appearance fees.
    mechanic: >-
      +2 Starting Wealth Score (WS) bonus**(subject to the global Max +2 WS
      Background Trait Cap across all Faction, Origin, and Occupation Traits
      combined — including Fans and Venues; further starting Wealth increases
      use Benefit [Wealth] in 1.08.GeneralFeatures or EUFT CP-to-WS tiers in
      2.00.WealthAndLiquidity).
    mechanics: >-
      +2 Starting Wealth Score (WS) bonus**(subject to the global Max +2 WS
      Background Trait Cap across all Faction, Origin, and Occupation Traits
      combined — including Fans and Venues; further starting Wealth increases
      use Benefit [Wealth] in 1.08.GeneralFeatures or EUFT CP-to-WS tiers in
      2.00.WealthAndLiquidity).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-professionalism
    name: Professionalism
    tier: Common
    classification: Occupational Trait
    description: >-
      Acclaimed standing among entertainment guilds, conservatory masters, and
      major broadcast promoters.
    desc: >-
      Acclaimed standing among entertainment guilds, conservatory masters, and
      major broadcast promoters.
    mechanic: >-
      +2 Reputation bonus** within relevant artistic, media, guild, or
      high-society circles.
    mechanics: >-
      +2 Reputation bonus** within relevant artistic, media, guild, or
      high-society circles.
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-adaptable
    name: Adaptable
    tier: Basic
    classification: Occupational Trait
    description: Able to adjust performances to suit different audiences.
    desc: Able to adjust performances to suit different audiences.
    mechanic: >-
      +2 bonus to one chosen Skill Check; may reassign the chosen Skill daily
      after a Full Rest.**
    mechanics: >-
      +2 bonus to one chosen Skill Check; may reassign the chosen Skill daily
      after a Full Rest.**
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-charismatic
    name: Charismatic
    tier: Basic
    classification: Occupational Trait
    description: Outgoing and charming.
    desc: Outgoing and charming.
    mechanic: May Take 10 on Diplomacy checks** (1.07.Social.Manipulation).
    mechanics: May Take 10 on Diplomacy checks** (1.07.Social.Manipulation).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-confident
    name: Confident
    tier: Basic
    classification: Occupational Trait
    description: Comfortable in the spotlight.
    desc: Comfortable in the spotlight.
    mechanic: +2 bonus to Willpower (Wisdom) Saving Throws** (1.01.Attributes).
    mechanics: +2 bonus to Willpower (Wisdom) Saving Throws** (1.01.Attributes).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-creative
    name: Creative
    tier: Basic
    classification: Occupational Trait
    description: Skilled at coming up with new ideas.
    desc: Skilled at coming up with new ideas.
    mechanic: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1* above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; stacks with Energetic if both
      distinct inspiration traits are purchased; 0 KP may ever be spent on
      Metaphysics per LAW-20*).
    mechanics: >-
      Permanently increases Maximum Karma Pool (Max KP) by +1* above Base 3 +
      max(0, Sum of 6 Attributes) (1.01.Karma; stacks with Energetic if both
      distinct inspiration traits are purchased; 0 KP may ever be spent on
      Metaphysics per LAW-20*).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-fellow-artists
    name: Fellow Artists
    tier: Basic
    classification: Occupational Trait
    description: Has close relationships with other performers.
    desc: Has close relationships with other performers.
    mechanic: >-
      Roll Gather Information (Diplomacy / Streetwise) checks at Advantage
      (+1d10, keep highest 2 dice) when dealing with the entertainment scene**
      (1.07.Mechanics.SynergyAndAdvantage).
    mechanics: >-
      Roll Gather Information (Diplomacy / Streetwise) checks at Advantage
      (+1d10, keep highest 2 dice) when dealing with the entertainment scene**
      (1.07.Mechanics.SynergyAndAdvantage).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-freedom
    name: Freedom
    tier: Basic
    classification: Occupational Trait
    description: Values independence and self-expression.
    desc: Values independence and self-expression.
    mechanic: >-
      Roll Willpower Saving Throws and Resistance Checks against Domination and
      Mind-Control effects at Advantage** (+1d10, keep highest 2 dice).
    mechanics: >-
      Roll Willpower Saving Throws and Resistance Checks against Domination and
      Mind-Control effects at Advantage** (+1d10, keep highest 2 dice).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-fun
    name: Fun
    tier: Basic
    classification: Occupational Trait
    description: Values having a good time and making others happy.
    desc: Values having a good time and making others happy.
    mechanic: >-
      Regain 1 spent Karma Point (KP, up to your Max KP ceiling, once per
      session) when a live audience or crowd genuinely enjoys your performance*
      (1.01.Karma; 0 KP on Metaphysics per LAW-20*).
    mechanics: >-
      Regain 1 spent Karma Point (KP, up to your Max KP ceiling, once per
      session) when a live audience or crowd genuinely enjoys your performance*
      (1.01.Karma; 0 KP on Metaphysics per LAW-20*).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
  - id: trait-venues
    name: Venues
    tier: Basic
    classification: Occupational Trait
    description: Has strong ties to certain performance venues.
    desc: Has strong ties to certain performance venues.
    mechanic: >-
      +1 Starting Wealth Score (WS) bonus**(subject to the global Max +2 WS
      Background Trait Cap across all Background Traits combined) AND +2
      Equipment / Safe-House (Hideout) bonus at affiliated theaters, clubs,
      arenas, and salons(retaining the full +2 Hideout / Safe-House benefit even
      when the +2 WS trait cap is already reached).
    mechanics: >-
      +1 Starting Wealth Score (WS) bonus**(subject to the global Max +2 WS
      Background Trait Cap across all Background Traits combined) AND +2
      Equipment / Safe-House (Hideout) bonus at affiliated theaters, clubs,
      arenas, and salons(retaining the full +2 Hideout / Safe-House benefit even
      when the +2 WS trait cap is already reached).
    cpCost: 1
    rules: Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).
recommended_features: &ref_1
  - Skill Features
  - Artistic
  - Attractive
  - Entertaining
  - Graceful
  - Influence
  - Silver Tongue
  - Versatile Performer
  - Benefit (Status)
  - Connected
  - Inspiring Personality
features: *ref_1
recommended_species:
  - Alterian
  - Fey (Base)
  - Ferren
  - Argynt Human
  - Brae Human
  - Davae (Gen-E)
  - Danai (Davae Hybrid)
  - Kongi
  - Human (Base)
  - Changeling (Doppelganger Hybrid)
  - Doppelganger (Shifter)
  - Qeric
  - Skin (Infiltrator Synthetic)
recommended_factions:
  - Space Tourism Faction Template
  - The Entari Combine
  - Incorporated Planetary Syndication (The Syndicate)
  - Aeld Providence
  - The Alterian Enclave
  - Corporate Faction Template
recommended_origins:
  - Leisure
  - Urban
  - Enlightened
keywords: >-
  performer, holo-stage, spotlight, virtuoso, acoustics, arena-gladiator,
  celebrity-aura, backstage-pass, charismatic-cadence, theatrical-costume,
  musical-instrument, crowd-pleaser, ovation, media-broadcast,
  vibrant-expression
negative_keywords: >-
  dull-drudgery, silent-monk-solitude, grim-trench-survival,
  sterile-lab-isolation, emotionless-drone, illiterate-labor, secretive-recluse,
  joyless-stoicism
description: >-
  The complete performance arts, volumetric holo-media stardom, musical
  virtuosity, aerial acrobatics, grand oratory, salon courtesan intrigue, and
  cultural celebrity career module for 07. Entertainer (Base WS 5) in Tangent SF
  RP, uniting 100% of dual-archive career lore, the 5-Hub Grand Amphitheaters,
  MESH Broadcast Arenas & Orbital Galas Gazetteer, 20-SP Expression, Social
  Manipulation, Celebrity/Courtesan/Artist Vocation & Acrobatics Professional
  Skill rules, Dual-Access Recommended Features (100% Skill Features + 10
  Curated Signature 1.08 Features), 9 Playable Career Archetypes + 4 Layer-1
  Persona Seeds, 14 Unified Occupational Traits (4 Universal + 10 Specialized),
  a deterministic 6-Row CR 14–35 EUFT Performance, Broadcast & Couture Kit
  Table, and the 11-Polity Composable Layer-1 + Layer-2 HI-FI CHROMA Character
  Visual Matrix.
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

# **1.06.07. OCCUPATION: ENTERTAINER (BASE WS 5\)**

* **Queue ID and Roster Classification:** **Q-179 — BACKGROUND MODULE — CLEAN EDITION** (Playable Occupation `07` of `13` in [operator/occupations/](https://drive.google.com/drive/folders/1uR5yP70lOAPrCYZit442Dw5-wju4DANc) within the `309` Active Native Google Documents of [TANGENT\_RP\_CONSOLIDATED\_COMPENDIUM](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3))  
* **Compendium Path:** `TANGENT_RP_CONSOLIDATED_COMPENDIUM/operator/occupations/1.06.Entertainer`  
* **Breadcrumb and Symmetrical Background Authority (`LAW-01` through `LAW-43`):** Governed by pinned mathematical engine [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (`Q-001`), standalone aesthetic engine [00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`00.03`), [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) (`Q-004`), [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) (`Q-007`), [1.01.Perception](https://docs.google.com/document/d/1_bqVONbb9hDu4x1sDg-KCsFPVAFEJlvXZsX8YAd8aCA/edit) (`Q-009`), [1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit) (`Q-011`), adjacent background hubs [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) (`Q-117`) and [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) (`Q-160`), and parent career hub [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) (`Q-172`). Every Operator receives **`60 Background Skill Ranks`** at `0 CP` (`20 SP` Faction \+ `20 SP` Origin \+ `20 SP` Occupation; `Rank 11` Base Skill Creation Cap, `Rank 6+` Spec prerequisite per `LAW-05`, **`+1 WS` per `5-Rank` practiced Vocation stage** across Stages `1–6`, and **`2 x Personal ML` starting cap on Metafocus Discipline Focus Skills** per `LAW-15`), **`6 Free Background Traits`** at `0 CP` (`2` Faction \+ `2` Origin \+ `2` Occupation; `+1 CP / 1 AP` per extra trait, governed by Cross-Pillar Non-Stacking and **Max `+2 WS` total** across all Background Traits per `LAW-04`), and **Dual-Access Recommended Features** (`-1 CP` discount to `2 CP`, minimum `1 CP` floor per `RIP-006`). Enforces `2d10` Defender Wins All Ties, `Base Score - 10` fumble, & `0` Vitality-to-Health critical bypass (`LAW-06`, `LAW-10`), `AP` \= Award Points vs. `MP` \= Matrix Points & Weapon Penetration (`LAW-02`), Cross-Domain Diminishing Returns Armor DR (`LAW-03`), **Vocation (Engineer) Rank 6+ Synthetic/Vehicle Structure Point repair** (`CR = 15 + Area Structure Damage` per `LAW-12`), **INT \+ WIS Perception Base** (`LAW-17`), **0 KP Essence-only Metaphysics** (`LAW-20`), mandatory EUFT `Cr / WS` hardware cost on all augmentations (`LAW-13`), Personal **`TL 3 / ML 3` at `0 CP` baseline** (`LAW-32`, `LAW-34`, `LAW-35`), and strict `27`\-Vocation vs. `20`\-Knowledge skill taxonomy (`LAW-43`).  
* **Archive Provenance:** Synthesized `100%` unabridged from Source A ([1.06.Entertainer.md](https://drive.google.com/file/d/1i_bv8ynulEtTNtyPsyG8CffC5oFJeP7h/view)) and Source B ([1.06 OCCUPATION \- ENTERTAINER](https://docs.google.com/document/d/1BMYYCKA_itsPGQBYjBAmm1-DDF06X6e0oFd-MeeBTeg/edit) & [1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit)), with resolved Stage-2 discrepancies archived in [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) and indexed in [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit).  
* **Focus Statement:** The complete performance arts, volumetric holo-media stardom, musical virtuosity, aerial acrobatics, grand oratory, salon courtesan intrigue, and cultural celebrity career module for **07\. Entertainer (`Base WS 5`)** in **Tangent SF RP**, uniting `100%` of dual-archive career lore, the `5`\-Hub Grand Amphitheaters, MESH Broadcast Arenas & Orbital Galas Gazetteer, `20-SP` Expression, Social Manipulation, Celebrity/Courtesan/Artist Vocation & Acrobatics Professional Skill rules, Dual-Access Recommended Features (`100%` `Skill Features` \+ `10` Curated Signature `1.08` Features), `9` Playable Career Archetypes \+ `4` Layer-1 Persona Seeds, `14` Unified Occupational Traits (`4` Universal \+ `10` Specialized), a deterministic `6`\-Row `CR 14–35` EUFT Performance, Broadcast & Couture Kit Table, and the `11`\-Polity Composable Layer-1 \+ Layer-2 `HI-FI INK` Character Visual Matrix.

# **Part I — Alignment and Summary Matrix**

| Section / Entry | Canonical Source Alignment | Mechanical Allocation / Parameters | Operational and Narrative Scope |
| :---- | :---- | :---- | :---- |
| **Part II — Career Lore, Grand Stages Gazetteer, Skills, Features & Archetypes** | Source A ([1.06.Entertainer.md](https://drive.google.com/file/d/1i_bv8ynulEtTNtyPsyG8CffC5oFJeP7h/view)) \+ Source B ([1.06 OCCUPATION \- ENTERTAINER](https://docs.google.com/document/d/1BMYYCKA_itsPGQBYjBAmm1-DDF06X6e0oFd-MeeBTeg/edit)) \+ [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) \+ [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) | **`Base WS 5`**; `20 SP` Professional Skills (`Expression`, `Social Manipulation`, `Vocation [Celebrity, Courtesan, Artist]`, & `Acrobatics` to `Rank 11` per `LAW-15` & `LAW-43`); Dual-Access `-1 CP` Features (`RIP-006`) | Establishes performance & celebrity career identity, `5` canonical Grand Amphitheaters & MESH Arenas, `100%` `Skill Features` \+ `10` Curated `1.08` Features, and `9` Career Tracks \+ `4` Layer-1 Persona Seeds. |
| **Part III — Unified 14-Trait Catalog & EUFT Performance / Broadcast / Couture Kit** | Source A (`4` Universal \+ `10` Specialized) \+ Source B ([1.06 OCCUPATION \- ENTERTAINER](https://docs.google.com/document/d/1BMYYCKA_itsPGQBYjBAmm1-DDF06X6e0oFd-MeeBTeg/edit)) \+ [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) (`LAW-03`, `LAW-04`, `LAW-13`, `LAW-19`, `LAW-20`) | Select `2` Free Occupational Traits (`0 CP`) from `14` Unified Options; `+1 CP / 1 AP` per Extra Trait; `LAW-04` Max `+2 WS` Cap across *High Pay* / *Fans* / *Venues*, `Willpower` Save *Confident*, & `LAW-19` `+1 Max KP` | Preserves `100%` of Source A and Source B Entertainer traits sequentially (`1`–`14`) with zero double-printing alongside deterministic `CR 14–35` EUFT instruments, broadcast mic-drones, reactive stage couture, volumetric rigs, vocal implants, and VIP yacht suites. |
| **Part IV — Composable Layer-1 \+ Layer-2 `HI-FI INK` Matrix (`11` Polities)** | Source B ([1.06 OCCUPATION GUIDELINES](https://docs.google.com/document/d/1hlkBp-xS6Jdhle8R_DkJIUV9gWdm9Em3ImxDJ1LXPzc/edit) — `07. ENTERTAINER`) \+ Source A (*Manelli* Harmonic Siren) \+ [00.03 AESTHETICS](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`LAW-36`–`LAW-43`) | `11` Major Polities (`10` Core Factions \+ [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)) Composable Layer-1 (`[CONTENT PROMPT]`) \+ Layer-2 (`[GUIDANCE PROMPT]`) Profiles | Pure Tangent performer silhouettes, secular [1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) state orator & [1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) MESH pop-idol, [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) volumetric stage actor, zero-organic [1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) *Harmonic Polyhedron Array*, and *Manelli* sirens paired with `00.03`. |

# **Part II — Sociological Career Profile, Grand Stages Gazetteer, Professional Skills, Recommended Features and Playable Archetypes**

## **1\. Sociological Career Lore, Operational Identity and Grand Stages Gazetteer**

* **Occupation Designation:** **07\. Entertainer** (`Q-179` — Performance Arts: Holo-Media Stardom, Musical Virtuosity, Acrobatics, Oratory, Courtesan Intrigue, and Cultural Influence)  
* **EUFT Base Wealth Score:** **`Base WS 5`** (`40 Cr` unadorned celebrity patronage, touring booking, and broadcast syndication baseline under [1.01.StartingWealthAndMeta](https://docs.google.com/document/d/1W8WflPtBjsKAcWcFCaqSj215mFKUnTMdWUlYyfDjocQ/edit) and [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit); combines with Origin WS Mod, Faction WS Mod, **`+1 WS` per `5-Rank` practiced `Vocation` stage** across Stages `1–6` per `LAW-15`, and Background Trait adjustments up to the global **Max `+2 WS` Background Trait Cap** per `LAW-04`)  
* **Sociological Career Overview (`LAW-27` Verbatim Restoration):**  
  * Entertainers might perform in various forms of art, such as music, dance, acting, or even virtual reality experiences. They could use advanced technology to create immersive and captivating performances, reaching audiences across different planets and star systems.  
  * Entertainers in the future may perform in a variety of ways, including music, dance, acting, and even virtual reality experiences. They can use advanced technology to create immersive and captivating performances that can reach audiences across different planets and star systems. The possibilities for entertainment are truly endless. As technology continues to evolve, so will the ways we can be entertained.  
* **Canonical Exemplar Grand Amphitheaters, MESH Broadcast Arenas and Orbital Galas (**[99\. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit)):  
  * **Premius & Leisure-Spire MESH Broadcast Domes (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) & [1.05.Leisure](https://docs.google.com/document/d/1fEvVkCSLTl66kXXiKhLGmVlaUI4jdnLHZ8sYAPeCw0o/edit)): Strictly secular multi-tier holographic concert arenas (`LAW-37`) where corporate-sponsored Pop-Idols project stadium-tall hard-light avatars simultaneously across dozens of planetary MESH feeds.  
  * **Entari Orbital Couture Promenades & High-Salon Pavilions (**[1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit)): Glittering ring-gate gala steps, floating hydro-silk runways, and velvet diplomatic salons (`LAW-39`) where Couture Icons and high-society Courtesans shape sector-wide taste and treaty whispers.  
  * **Aurelia Marble Civic Rostrums & Ascendancy Volumetric Rings (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) & [1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit)): Secular Dominion stone amphitheaters echoing with heroic civic declamation (`LAW-37`), contrasted against minimalist Ascendancy *Psycholith* projection rings (`LAW-40`) staging full-immersion volumetric dramas.  
  * **Copia Sub-Vault Bass Warehouses & Outworld Starport Cabarets (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) & [1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit)): Underground `TL 3` industrial synth-clubs (`LAW-35`) pulsing with cyber-decked bass-waves alongside neon-haze frontier cantina lounges where torch-singers and comedians hold court.  
  * **Alterian Crystal Rotundas & Manelli Diplomatic Recital Spires (**[1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) & [1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit)): Prismatic Aeld illusion theaters and Star-Hive diplomatic chambers where [1.03.Kitin.Manelli](https://docs.google.com/document/d/1HiCjPprZmtlP1D2eCzyLqG9vO8YfpuiAdgEmest5uu8/edit) Harmonic Sirens weave resonant psionic-acoustic overtones.

## **2\. Canonical Professional Skills (`20 SP` Allocation at `0 CP` — `Rank 11` Creation Cap, `LAW-05`, `LAW-15`, `LAW-20` & `LAW-43` Governance)**

Operators selecting **Entertainer** receive **`20 Skill Points (SP)`** at `0 CP` to distribute across **Expression Skills**, **Social Manipulation Skills**, **Vocation (Celebrity, Courtesan, Artist)**, and **Acrobatics** (`1 SP = 1 Skill Rank`; `Rank 11` Base Skill Creation Cap across combined background and customization points, `Rank 6` Trained recommended operational baseline):

| Eligible Professional Skill | Governing Base & Creation Cap | Entertainer Stagecraft, Media & Salon Application (LAW-43) |
| :---- | :---- | :---- |
| **All Expression Skills** ([1.07.Social.Expression](https://docs.google.com/document/d/1mJbUSNe8oIMs5VHG1IuysXGxhK5ZZ7vZscQLBM370bo/edit)) | **Charisma (`CHA`) \| `Rank 11` Cap** | Core artistic performance across `Acting`, `Comedy`, `Dance`, `Disguise`, `Music`, `Oratory`, `Seduction`, and `Writing` (stage scripts, lyrics, and holo-dramas). |
| **All Social Manipulation Skills** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)) | **Charisma (`CHA`) \| `Rank 11` Cap** | `Diplomacy` (working high-society galas, patrons, and press), `Bluff`, `Barter` (booking contracts), `Intimidate` (dramatic presence), `Leadership`, and `Streetwise`. |
| **Vocation (Celebrity, Courtesan, Artist)** ([1.07.Mental.Vocation](https://docs.google.com/document/d/1gLrQDkVme84NiMA8QZD7SjrX_f-8aqVDjuWF8G3Cl-w/edit)) | **CHA or INT / WIS \| `Rank 11` Cap (`+1 WS` per `5-Rank` practiced stage** across Stages `1–6` per `LAW-15`) | Professional brand management and media syndication (`Vocation [Celebrity]`), salon statecraft and aristocratic companionship (`Vocation [Courtesan]`), and visual/sculptural or holographic set design (`Vocation [Artist]`) per `LAW-43`. |
| **Acrobatics** ([1.07.Physical](https://docs.google.com/document/d/13xcJNetHCVda9_cmYDlqwTcEiLtzjcrM5jCO5v_dPTc/edit)) | **Agility (`AGI`) \| `Rank 11` Cap** | Zero-G aerial silks, tumbling, contortion, high-wire stunt choreography, and fluid ribbon-dance execution for *Circus Performers* and *Dancers*. |

* **Specializations & Psionic / Illusionist Entertainer Caps (`LAW-05`, `LAW-15`, `LAW-20`):** Purchasing any `1-SP` Skill Specialization (`Ranks 1–10`, [1.07.Mechanics.Specialization](https://docs.google.com/document/d/17eBeZumKO-iLADA-ULiT74NWRQMXr96pq2kdTDK1afM/edit)) — such as *Volumetric Motion-Capture*, *Resonant Lute*, *Stand-Up Satire*, or *Courtly Salon Intrigue* — requires **Base Skill Rank 6+** in the parent skill. Entertainers pursuing the *Psionic Entertainer* or arcane *Illusionist* track who unlock [4.00.Mental](https://docs.google.com/document/d/1HjcBpX83gSPxpQHwMsAXhyf8v8q6w2zBq7dG39CqFd0/edit) or [4.00.Illusion](https://docs.google.com/document/d/1RiBfbS8GmPC-bvM93JSr7irxyTbjVjSPIWWXkIlH9mc/edit) via *Awakened* remain governed by the **`2 x Personal ML` starting Focus cap** (`Rank 6` at default `ML 3` per `LAW-15`) and **`0 KP` Essence-only Metaphysics** (`LAW-20`).

## **3\. Dual-Access Recommended Features (`-1 CP` Discount: `2 CP` Instead of `3 CP`, Min `1 CP` Floor — `RIP-006`)**

Per **`LAW-04`** and **`RIP-006`** ([1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) Sec. III), selecting **Entertainer** (as Primary Occupation, or Secondary Occupation via *Background*) grants **`-1 CP` Recommended Feature discount eligibility** (`2 CP` instead of `3 CP`, stacking with Species, Faction, and Origin discounts down to a **`1 CP` minimum floor**) across **100% of [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) and [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit)PLUS** the **`10` Curated Signature Entertainer Features** below:

| Recommended Feature | Compendium Module | Discounted Cost | Entertainer Stagecraft, Stardom & Salon Synergy |
| :---- | :---- | :---- | :---- |
| **All Skill Features (Full Category)** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) & [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Complete category access across artistic expression, stage poise, physical grace, social magnetism, and multi-medium virtuosity. |
| **Artistic** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Core bonus to `Vocation (Artist)`, visual composition, and holographic stage-craft. |
| **Attractive** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Magnetic visual presence for *Pop-Idols*, *Couture Icons*, *Actors*, and *Courtesans*. |
| **Entertaining** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Elevates live `Expression` checks (`Music`, `Dance`, `Comedy`, `Acting`, `Oratory`) to captivate crowds. |
| **Graceful** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Enhances `Acrobatics` and `Dance` fluidity for aerialists, ribbon-dancers, and physical performers. |
| **Influence** | [1.08.SkillFeatures](https://docs.google.com/document/d/10z8d-5oDhSyhKaf8zKKaCTtbjuVczBt9ibAGr0u-FdM/edit) | `2 CP` (min `1 CP`) | Converts celebrity acclaim and salon poise into actionable social sway over audiences and patrons. |
| **Silver Tongue** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Sharpens rapid-fire wit, `Bluff`, and `Diplomacy` for *Comedians*, *Storytellers*, and *Courtesans*. |
| **Versatile Performer** | [1.08.SkillFeatures.M\_Z](https://docs.google.com/document/d/1dJl4FISXuR4gb6auduhCajv7gz97lwz564QFdYJW8IA/edit) | `2 CP` (min `1 CP`) | Allows a primary `Expression` mastery to cross-apply across secondary performance disciplines. |
| **Benefit (Status)***(Cross-Category Staple)* | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Grants VIP gala invitations, conservatory laureate standing, or courtly salon immunity. |
| **Connected***(Cross-Category Staple)* | [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) | `2 CP` (min `1 CP`) | Calls upon wealthy patrons, media producers, promoters, and devoted fan networks via `Diplomacy`. |
| **Inspiring Personality***(Cross-Category Staple)* | [1.08.AbilityFeatures](https://docs.google.com/document/d/1A_Bnm1ysgoS7iDRv2WN9QmZKe-SZORuzn57ENEYg-QY/edit) | `2 CP` (min `1 CP`) | Rallies allies' morale and resolve in crisis through sheer charismatic presence (`CHA`). |

## **4\. Playable Entertainer Career Archetypes (All `9` Canonical Specializations) and Layer-1 Persona Seeds**

Uniting `100%` of Source A ([1.06.Entertainer.md](https://drive.google.com/file/d/1i_bv8ynulEtTNtyPsyG8CffC5oFJeP7h/view)) and Source B ([1.06 OCCUPATION \- ENTERTAINER](https://docs.google.com/document/d/1BMYYCKA_itsPGQBYjBAmm1-DDF06X6e0oFd-MeeBTeg/edit)) career specializations without omission (`LAW-27`, normalized under `LAW-36`), mapped to canonical `80-CP`[1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) (`LAW-25`):

1. **Holographic Performer:** MESH pop-idols, hard-light illusionists, and volumetric stage stars whose concerts project interactive avatars across entire arenas and hypernet feeds — pairs with `#61 The Virtuoso` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)), `Vocation (Celebrity)`, `Music / Dance`, and *Fans*.  
2. **Psionic Entertainer:** Empathic sirens, telepathic dramatists, and sensory weavers who project shared emotional crescendos directly into the minds of their audience (*Awakened* \+ **`2 x Personal ML` starting Focus cap** per `LAW-15` and **`0 KP` Essence-only channeling** per `LAW-20`) — pairs with `#96 The Psion` ([1.02.Savants](https://docs.google.com/document/d/1lZtpeTt7TKinTLYKuVj1qU7toqCuOFwZQtxuqZBzKTI/edit)) and `#65 The Mystic` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)).  
3. **Circus Performer:** Zero-G aerialists, contortionists, stunt acrobats, and exotic beast-troupe showmen dazzling crowds with physical daring — pairs with `#36 The Acrobat` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Acrobatics`, and *Graceful*.  
4. **Comedian:** Sharp-tongued satirists, court wits, and broadcast humorists whose comedic timing disarms tension, punctures arrogance, and shifts public opinion — pairs with `#26 The Thespian` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Comedy`, *Silver Tongue*, and *Fun*.  
5. **Dancer:** Classical, interpretive, bioluminescent-ribbon, and sub-spire club performers expressing narrative and emotion through precision movement — pairs with `#36 The Acrobat` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)) and `#61 The Virtuoso` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)), `Dance`, and `Acrobatics`.  
6. **Storyteller:** Skaldic chroniclers, epic orators, and oral historians preserving cultural memory and stirring crowds to action through spoken word — pairs with `#51 The Advocate` and `#61 The Virtuoso` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)), `Oratory`, and *Inspiring Personality*.  
7. **Musician:** Instrumentalists, vocalists, harmonic-crystal players, and synth-deck jockeys commanding every register of acoustic and electronic sound — pairs with `#61 The Virtuoso` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)), `Music`, and *Entertaining*.  
8. **Actor:** Stage tragedians, volumetric motion-capture stars, and method chameleons equally at home under amphitheater spotlights or deep undercover — pairs with `#26 The Thespian` ([1.02.Operatives](https://docs.google.com/document/d/1wrDqjndXyQuSBSHL5mtS9T28jPeNkYGJIss4ibLOpKk/edit)), `Acting`, `Disguise`, and *Adaptable*.  
9. **Courtesan:** High-society companions, salon hosts, and courtly confidants trained in etiquette, conversation, art, and subtle political intrigue — pairs with `#53 The Envoy` and `#57 The Aristocrat` ([1.02.Visionaries](https://docs.google.com/document/d/1Jyb3gyabjhfzwP94FzSk-f3nkb8EdnubCOHvOvtY0o0/edit)), `Vocation (Courtesan)`, `Diplomacy`, `Seduction`, and *Charismatic*.  
* **Composable Layer-1 (`[CONTENT PROMPT]`) Entertainer Persona Seeds (`LAW-42`):**  
  1. **Premius MESH Arena Pop-Idol (`LAW-37`):** Radiant [1.03.Humans.Premian](https://docs.google.com/document/d/16Cnj_eZxoodQMveNCzKDh2C-hy__GxGcSdeKbZt84H0/edit) Entertainer (*\#61 The Virtuoso*, raised in [1.05.Leisure](https://docs.google.com/document/d/1fEvVkCSLTl66kXXiKhLGmVlaUI4jdnLHZ8sYAPeCw0o/edit)) with color-shifting hard-light hair ribbons and reactive fiber-optic stage couture singing into an orbiting chrome acoustic-capture drone.  
  2. **Manelli Diplomatic Amphitheater Siren:** Poised [1.03.Kitin.Manelli](https://docs.google.com/document/d/1HiCjPprZmtlP1D2eCzyLqG9vO8YfpuiAdgEmest5uu8/edit) Entertainer (*\#96 The Psion*) draped in emerald bio-silk over iridescent obsidian chitin, cranial antennae vibrating as visible cyan acoustic shimmer-rings ripple across a hushed recital hall.  
  3. **Entari Hydro-Silk Gala Icon (`LAW-39`):** Regal [1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) Courtesan-Celebrity (*\#57 The Aristocrat*) ascending crimson concourse steps in a gravity-sculpted gown of circulating azure water-ribbons and spun gold beneath flashing press-imaging drones.  
  4. **Copia Sub-Vault Four-Arm Synth-Jockey (`LAW-35`, `LAW-13`):** High-energy [1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) Musician (*\#61 The Virtuoso*, raised in [1.05.Urban](https://docs.google.com/document/d/1UAp6VZiVr-uJn-GvRuop1nNp1HfgVm2qTH3AIegZ9aE/edit)) with twin auxiliary prosthetic mixer-arms (`LAW-13`) sculpting laser-green holographic sound-platters above a packed `TL 3` warehouse crowd.

# **Part III — Unified `14`\-Trait Catalog (`4` Universal \+ `10` Specialized) and EUFT Performance, Broadcast & Couture Kit**

## **1\. Unified Entertainer Occupational Traits (*Select 2 Free at 0 CP* \| `+1 CP / 1 AP` per Extra Trait)**

Every **Entertainer** selects **2 Free Occupational Traits at `0 CP`** from the `14` unified options below (`1–4` Universal Common Traits and `5–14` Specialized Entertainer Traits, preserving `100%` of Source A and Source B prose without duplicate tables per `LAW-27`), and may purchase additional traits at **`1 CP` each** during creation or **`1 AP` each** in play. All selections obey the **Cross-Pillar Non-Stacking Same-Bonus Guardrail** and the **Maximum `+2 WS` Background Trait Cap** (`LAW-04`):

### **Universal Common Occupational Traits (`1`–`4`)**

1. **Background (Secondary Occupation Access):**  
   1. **Unabridged Career Description:** Prior experience as a diplomatic attaché, street drifter, mystic adept, or con-artist before stepping onto the stage.  
   2. **Canonical Mechanical Benefit:Gain `1` Occupational Trait from a chosen Secondary Occupation** (and unlock that Secondary Occupation's trait roster and Curated Recommended Features at `-1 CP` for subsequent `1-CP / 1-AP` customization; does not grant a second `20-SP` pool or second `Base WS`). May be taken multiple times, selecting a different trait each time.  
2. **Trade Tools (Universal):**  
   1. **Unabridged Career Description:** Masterwork instruments, holographic wardrobe projectors, orbiting drone microphones, volumetric capture rigs, or stage makeup kits.  
   2. **Canonical Mechanical Benefit:`+2` Equipment bonus** for occupational gear requisition and job-specific performance, broadcast, or stagecraft tool checks ([2.00.CraftingAndValuation](https://docs.google.com/document/d/17dcfU-XlDvwObMmSB5K3NIOFsqFt5Q7M4BFGyIhUDKk/edit)).  
3. **High Pay (Universal — `LAW-04` Bound):**  
   1. **Unabridged Career Description:** Headliner syndication royalties, noble patronage, or exclusive gala appearance fees.  
   2. **Canonical Mechanical Benefit (`LAW-04`):`+2` Starting Wealth Score (`WS`) bonus***(subject to the global* **Max `+2 WS` Background Trait Cap** *across all Faction, Origin, and Occupation Traits combined — including Fans and Venues; further starting Wealth increases use `Benefit [Wealth]` in* [1.08.GeneralFeatures](https://docs.google.com/document/d/13JtQQfAjS89BKDcA7GQGArFXDB9jJHhiKttYECeLFHk/edit) *or EUFT CP-to-WS tiers in* [2.00.WealthAndLiquidity](https://docs.google.com/document/d/1IrGPES5a8AQMVb2n0O4ilMCxHkqrjBrUo47kPmV0CG8/edit)*)*.  
4. **Professionalism (Universal):**  
   1. **Unabridged Career Description:** Acclaimed standing among entertainment guilds, conservatory masters, and major broadcast promoters.  
   2. **Canonical Mechanical Benefit:`+2` Reputation bonus** within relevant artistic, media, guild, or high-society circles.

### **Specialized Entertainer Career Traits (`5`–`14`)**

5. **Adaptable (Source A & Source B):**  
   1. **Unabridged Career Description:** Able to adjust performances to suit different audiences.  
   2. **Canonical Mechanical Benefit:`+2` bonus to one chosen Skill Check; may reassign the chosen Skill daily after a Full Rest.**  
6. **Charismatic (Source A & Source B):**  
   1. **Unabridged Career Description:** Outgoing and charming.  
   2. **Canonical Mechanical Benefit:May `Take 10` on `Diplomacy` checks** ([1.07.Social.Manipulation](https://docs.google.com/document/d/1SFFQ7RpAnRG06xeQoKpzYScmyFn2D3EWvKHDSvFCOAM/edit)).  
7. **Confident (Source A, Source B & `Q-172` Hub):**  
   1. **Unabridged Career Description:** Comfortable in the spotlight.  
   2. **Canonical Mechanical Benefit:`+2` bonus to `Willpower (Wisdom)` Saving Throws** ([1.01.Attributes](https://docs.google.com/document/d/1a3Yn21-bvpa1EH6uMJODTaIQ79A6YTkZlfpeE9ZSIFc/edit)).  
8. **Creative (Source A & Source B — `LAW-19` & `LAW-20` Bound):**  
   1. **Unabridged Career Description:** Skilled at coming up with new ideas.  
   2. **Canonical Mechanical Benefit (`LAW-19` & `LAW-20`):Permanently increases Maximum Karma Pool (`Max KP`) by `+1`** above `Base 3 + max(0, Sum of 6 Attributes)` ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *stacks with Energetic if both distinct inspiration traits are purchased; `0 KP` may ever be spent on Metaphysics per `LAW-20`*).  
9. **Fellow Artists (Source A & Source B):**  
   1. **Unabridged Career Description:** Has close relationships with other performers.  
   2. **Canonical Mechanical Benefit:Roll Gather Information (`Diplomacy` / `Streetwise`) checks at Advantage (`+1d10`, keep highest `2` dice) when dealing with the entertainment scene** ([1.07.Mechanics.SynergyAndAdvantage](https://docs.google.com/document/d/1DBNZ_dwGuDiOqxAHWoUE9uBwqh86MNF0Q4-KQw3F-RQ/edit)).  
10. **Freedom (Source A & Source B):**  
    1. **Unabridged Career Description:** Values independence and self-expression.  
    2. **Canonical Mechanical Benefit:Roll `Willpower` Saving Throws and Resistance Checks against Domination and Mind-Control effects at Advantage** (`+1d10`, keep highest `2` dice).  
11. **Fun (Source A, Source B & `Q-172` Hub — `LAW-19` & `LAW-20` Bound):**  
    1. **Unabridged Career Description:** Values having a good time and making others happy.  
    2. **Canonical Mechanical Benefit (`LAW-19` & `LAW-20`):Regain `1` spent Karma Point (`KP`, up to your `Max KP` ceiling, once per session) when a live audience or crowd genuinely enjoys your performance** ([1.01.Karma](https://docs.google.com/document/d/17L3kQWg1uSY7PW81_1PbQHsH2Kq2DFm8ftDwdarUMnc/edit); *`0 KP` on Metaphysics per `LAW-20`*).  
12. **Venues (Source A, Source B & `Q-172` Hub — `LAW-04` Bound):**  
    1. **Unabridged Career Description:** Has strong ties to certain performance venues.  
    2. **Canonical Mechanical Benefit (`LAW-04`):`+1` Starting Wealth Score (`WS`) bonus***(subject to the global* **Max `+2 WS` Background Trait Cap** *across all Background Traits combined)* **AND `+2` Equipment / Safe-House (`Hideout`) bonus at affiliated theaters, clubs, arenas, and salons***(retaining the full `+2` Hideout / Safe-House benefit even when the `+2 WS` trait cap is already reached)*.

## **2\. Deterministic EUFT Performance, Broadcast and Couture Kit (`CR 14`–`CR 35` — `LAW-08`, `LAW-13`, `LAW-35`)**

Grounded in [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit), [2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit), [2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit), [2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit), and [2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit) (`Item CR <= WS` auto-buys for `0` liquid `Cr`; Clean Down-Tier `-1 TL` drops `-5 CR` & `75%` `Cr` with `0` Flaw vs. Jury-Rigged `-5 CR` rolling `2d10` Unreliable on Nat `2–3` per `LAW-35`):

| Performance / Media Item & Category | Tech / Meta | Crafting CR | Exact EUFT Value | UDU, Armor Domain & Mechanical Utility (LAW-03, LAW-13, LAW-35) |
| :---- | :---- | :---- | :---- | :---- |
| **Masterwork Resonant Multi-Timbre Instrument** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 14`** | **`480 Cr`** | `1 Socket`; `Base 10 (160 Cr) x 3.00 (+4 CR)`; custom-voiced acoustic/synth lute, crystal harp, or portable holo-mixer granting `+2` Masterwork Equipment bonus to `Music` performance checks. |
| **Orbiting Acoustic & Volumetric Mic-Drone** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 3` | **`CR 18`** | **`1,472 Cr`** | `2 Nodes`; `Base 15 (640 Cr) x 2.30 (+3 CR)`; silent hovering spherical capture-drone with directional spotlighting and MESH uplink granting `+2` Equipment support to `Oratory`, `Comedy`, `Music`, and `Vocation (Celebrity)` live broadcasts. |
| **Reactive Hard-Light & Hydro-Silk Stage Couture** ([2.00.Armor](https://docs.google.com/document/d/1U1DNATMtHXhL0z1CBo6QmpLAxhG17vclxYWT--5w_9Y/edit)) | `TL 4` | **`CR 22`** | **`4,480 Cr`** | `1 Socket`; `Base 20 (2,560 Cr) x 1.75 (+2 CR)`; **Wearable Domain DR 3** ballistic-silk weave (`+1` Diminishing Returns bonus DR when layered across distinct domains per `LAW-03`) with programmable color-shifting luminescence granting `+2` Equipment bonus to `Dance`, `Disguise`, and gala `Diplomacy` (`TL 3` Clean Down-Tier `CR 17 = 1,120 Cr` per `LAW-35`). |
| **Portable Arena Volumetric Stage-Projector Rig** ([2.00.Equipment](https://docs.google.com/document/d/1r3SmGb_ADZ_c09b58dLp6W1IzCv449scQwUHsBHVVms/edit)) | `TL 4` | **`CR 26`** | **`13,312 Cr`** | `4 Sockets` (flight-case emitter array \+ optical capture bodysuit); `Base 25 (10,240 Cr) x 1.30 (+1 CR)`; projects `20 ft` volumetric avatars and scenic backdrops granting `+3` Equipment bonus to `Acting` and `Vocation (Artist / Celebrity)` spectacles. |
| **Vocal-Harmonic & Pheromonal Modulation Implant** ([2.00.Augmentations](https://docs.google.com/document/d/1Eg9B-1_0vp2CiL14u1CeRnLVBiNfmBmDbRB1pfvta-A/edit)) | `TL 4` | **`CR 30`** | **`40,960 Cr`** | `2 Nodes` (`2 CP` Biotech/Cybernetic Augmentation \+ mandatory `40,960 Cr` / `WS 30` hardware cost per **`LAW-13`**); `Base 30 (40,960 Cr) x 1.00`; multi-octave larynx resonator and subtle pheromonal diffuser granting `+2` Equipment bonus to vocal `Music`, `Oratory`, and `Seduction` checks (subject to `LAW-31` Alien Mind Factor). |
| **Touring VIP Luxury Star-Yacht Salon Module** ([2.00.Architecture](https://docs.google.com/document/d/1XfAnQVNyGR1icDV6l-1esY40pOmPcav1YEoAOV3s4Qg/edit)) | `TL 4` | **`CR 35`** | **`163,840 Cr`** | `1 Module` (`20x20 ft` shipboard or orbital green-room suite, `2% = 3,276.8 Cr` annual upkeep); `Base 35 (163,840 Cr) x 1.00`; acoustic rehearsal studio, hydro-silk wardrobe vault, and private salon granting `+3` Equipment / Safe-House support to `Vocation (Courtesan / Celebrity)` hosting. |

# **Part IV — Composable Layer-1 \+ Layer-2 `HI-FI INK` Character Visual Matrix (`11` Polities)**

## **1\. Modular 3-Layer `HI-FI INK` Assembly Link (`LAW-36`–`LAW-42` / `00.03`)**

Per **`LAW-42` (`RIP-079`)**, all static rendering tokens, technical shot framing templates (**FORM 1 through FORM 6**), and `NEGATIVE PROMPT` guardrails reside **exclusively** in standalone root authority [00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) and are never duplicated here. Combine **(Layer 1\) `[CONTENT PROMPT]`** (`CONTEXT` persona, species anatomy from [1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit), wardrobe, and performance/couture kit below) \+ **(Layer 2\) `[GUIDANCE PROMPT]`** (`STYLE`, `PALETTE`, and `ATMOSPHERE / TOKENS` below, plus optional habitat scenery from [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit)) \+ **(Layer 3\) `[RENDERING PROMPT]`** (`1. MASTER`, `2. CLOSE-UP`, or `3. CHARACTER CONCEPT SHEET` in [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit)).

* **Career Persona Spectrum:** Holo-Idol, Virtuoso Musician, Arena Duelist, Grand Orator. **Core Visual Focus:** Stage Presence, Magnetic Charisma, Cultural Spectacle.

## **2\. Unabridged `11`\-Polity Entertainer Character Profiles (`01`–`11`)**

1. **IMPYRIUM DOMINION (**[1.04.Impyrium.Dominion](https://docs.google.com/document/d/1ZTdWmcsxMzcvCRIHPrv2w20F-IE7-J3-1NdiykbCeg8/edit) — Imperial State Orator / Monumental Sculptor, `LAW-37` & `LAW-40`):  
   1. **CONTEXT (`[CONTENT PROMPT]`):** An Imperial State Orator or Monumental Sculptor standing atop a spotlit white marble rostrum, declaiming heroic civic epics with sweeping theatrical gestures in cascading crimson-and-ivory silk robes before a hushed amphitheater.  
   2. **STYLE (`[GUIDANCE PROMPT]`):** Monumental Civic Amphitheater, Classical Imperial Stagecraft.  
   3. **PALETTE:** Amphitheater Crimson, Sharp Spotlight White, Burnished Imperial Gold.  
   4. **ATMOSPHERE / TOKENS:** Marble rostrum, dramatic hand gesture, tiered amphitheater seating, acoustic resonance.  
2. **SYNDICATE (**[1.04.Syndicate](https://docs.google.com/document/d/1VSxYjdPR-VKuv0DtO-n6tUjE5RAqpHq5GFtqG2y1H6M/edit) — Sponsored MESH Pop-Idol, `LAW-37`):  
   1. **CONTEXT (`[CONTENT PROMPT]`):** A Sponsored MESH Pop-Idol with color-shifting hard-light hair extensions and reactive fiber-optic stage couture, singing into an orbiting spherical acoustic-capture drone before millions of live holographic viewers.  
   2. **STYLE (`[GUIDANCE PROMPT]`):** High-Gloss MESH Pop-Spectacle, Neon Broadcast Idol.  
   3. **PALETTE:** Vivid Magenta-Pink, Electric Cyan-Blue, High-Gloss White, Chrome.  
   4. **ATMOSPHERE / TOKENS:** Hard-light hair ribbons, reactive luminescence couture, orbiting mic-drones, stadium holo-confetti.  
3. **DRACON DYNASTY (**[1.04.DraconDynasty](https://docs.google.com/document/d/1wOmCFCtmc8qciar6M4zUSnpa4X6a9de5gnPeA2MRriE/edit) — Clan Court-Skald):  
   1. **CONTEXT (`[CONTENT PROMPT]`):** A Clan Court-Skald strumming a multi-necked resonant lute beside a roaring great-hall hearth, dressed in a slashed velvet doublet and plumed cap while recounting ancestral dragon-slaying sagas.  
   2. **STYLE (`[GUIDANCE PROMPT]`):** Great-Hall Skaldic Minstrelsy, Feudal Hearth Performance.  
   3. **PALETTE:** Aged Oak Brown, Hearth-Fire Orange, Deep Crimson Velvet, Brass Strings.  
   4. **ATMOSPHERE / TOKENS:** Resonant multi-string lute, hammered pewter tankard, crackling hearth-sparks, rapt hall retainers.  
4. **OUTWORLDS (**[1.04.Outworlds](https://docs.google.com/document/d/1KE7bpA7LEOSv4qEwiZKwpcKeAbIPnUovM7hwIcJRTz0/edit) — Starport Cantina Torch-Singer):  
   1. **CONTEXT (`[CONTENT PROMPT]`):** A Starport Cantina Torch-Singer in a sequined crimson stage-gown and scuffed frontier riding-boots, leaning one elbow against a battered upright synth-piano in a haze-filled rim lounge.  
   2. **STYLE (`[GUIDANCE PROMPT]`):** Frontier Starport Cabaret, Neon-Haze Cantina Lounge.  
   3. **PALETTE:** Crushed Crimson Velvet, Blue Lounge-Smoke Grey, Warm Key-Spotlight White.  
   4. **ATMOSPHERE / TOKENS:** Vintage chrome stand-microphone, scarred synth-piano, cut-glass tumbler, smoky intimacy.  
5. **COALITION (**[1.04.Coalition](https://docs.google.com/document/d/15MdUKBS0tmEoEji8JJD8bmNRYJsZQUwah6Wpb2ckjLc/edit) — Sub-Basement Warehouse Synth-Jockey, `LAW-35`):  
   1. **CONTEXT (`[CONTENT PROMPT]`):** A Sub-Basement Warehouse Synth-Jockey with four high-speed prosthetic mixer-arms sculpting bass-waves across a wrap-around holographic deck before a packed `TL 3` industrial dance-floor.  
   2. **STYLE (`[GUIDANCE PROMPT]`):** Under-Spire Industrial Club-Scene, Kinetic Bass Spectacle.  
   3. **PALETTE:** Strobe White, Laser Matrix Green, Sub-Vault Void Black, Ultraviolet Violet.  
   4. **ATMOSPHERE / TOKENS:** Insulated monitor-headset, holographic mix-platters, wall-high subwoofers, misted crowd energy.  
6. **AULURAN CLANS (**[1.04.AuluranClans](https://docs.google.com/document/d/1SdnBpewbJl5vpFN3LlJW0XsvwO4RAs9QhIBVgmEj69M/edit) — Canopy Ribbon-Dancer):  
   1. **CONTEXT (`[CONTENT PROMPT]`):** A Canopy Ribbon-Dancer leaping effortlessly across twilight vine-stages, twirling trailing streamers of living bioluminescent silk that ripple like liquid starlight through the humid air.  
   2. **STYLE (`[GUIDANCE PROMPT]`):** Aerial Canopy Movement Art, Bioluminescent Flow-Dance.  
   3. **PALETTE:** Luminous Reef-Cyan and Emerald, Twilight Indigo Shadow, Warm Amber.  
   4. **ATMOSPHERE / TOKENS:** Living glow-ribbons, weightless fluid arc, twilight canopy stage, drifting spores.  
7. **ALTERIAN ENCLAVE (**[1.04.AeldProvidence.AlterianEnclave](https://docs.google.com/document/d/17-CTQxml7oAbm1H0yNez1RvcUBWjI9PoEZppXBXcv8I/edit) — Prismatic Phantasm-Weaver):  
   1. **CONTEXT (`[CONTENT PROMPT]`):** An Alterian Phantasm-Weaver conducting miniature galaxies and mythic beasts woven from sparkling hard-light Aether-motes with slender silver-ringed fingers at the center of a crystal rotunda.  
   2. **STYLE (`[GUIDANCE PROMPT]`):** Arcane Luminescence Theater, Prismatic Illusion Artistry.  
   3. **PALETTE:** Star-Spark Gold, Aether-Prism Violet, Midnight Velvet, Pearl White.  
   4. **ATMOSPHERE / TOKENS:** Crystalline conductor-wand, sculpted light-constellations, breathless audience wonder, circular stage.  
8. **IMPYRIUM ASCENDANCY (**[1.04.Impyrium.Ascendancy](https://docs.google.com/document/d/1EZJc2ItPdlWMY5tXK9gY1-7aSuvArVYqCPhIBgNU26U/edit) — Volumetric Holo-Stage Performer, `LAW-40`):  
   1. **CONTEXT (`[CONTENT PROMPT]`):** An Ascendancy Immersive Holo-Stage Performer in a sleek, sensor-studded black-and-white optical-capture bodysuit, emotive physical performance mirrored twenty feet tall above them as a luminous volumetric projection.  
   2. **STYLE (`[GUIDANCE PROMPT]`):** Volumetric Projection Drama, Clean Virtual Stagecraft.  
   3. **PALETTE:** Capture-Suit Monochrome Black and White, Volumetric Projection Cyan-Blue.  
   4. **ATMOSPHERE / TOKENS:** Optical tracking nodes, towering holographic avatar, expressive theatrical posture, minimalist stage ring.  
9. **ENTARI COMBINE (**[1.04.EntariCombine](https://docs.google.com/document/d/1eNw0EYL-aMaGULYp1WQ_RsNa2KePDgwZqLKMpZNHrcc/edit) — Orbital Couture Icon, `LAW-39`):  
   1. **CONTEXT (`[CONTENT PROMPT]`):** A Celebrated Combine Couture Icon ascending a grand orbital promenade carpet in a gravity-sculpted gown of circulating azure water-ribbons and spun gold leaf as a halo of press-imaging drones flashes around them.  
   2. **STYLE (`[GUIDANCE PROMPT]`):** Orbital Couture Gala, High-Mercantile Celebrity Runway.  
   3. **PALETTE:** Suspended Water Azure, Spun Gold, Strobe-Flash White, Deep Carpet Crimson.  
   4. **ATMOSPHERE / TOKENS:** Hydro-field gown, poised runway turn, hovering press-drones, grand concourse steps.  
10. **MEKAN COLLECTIVE (**[1.04.MekanCollective](https://docs.google.com/document/d/1fOplQ-PhzgrZxUFrZayxa0YyUwmHoXHZndp5h044wUA/edit) — Harmonic Polyhedron Array, `LAW-39`):  
    1. **CONTEXT (`[CONTENT PROMPT]`):** A Harmonic Polyhedron Array — a zero-organic, levitating Consensus kinetic sculpture of nested metallic rings and coherent laser-lattices rotating in exact mathematical cadence to broadcast multi-spectrum harmonic chords.  
    2. **STYLE (`[GUIDANCE PROMPT]`):** Zero-Organic Algorithmic Kinetic Art, Mathematical Laser Symphony.  
    3. **PALETTE:** Coherent Laser Cyan and Magenta, Mirror-Polished Titanium, Deep Void Black.  
    4. **ATMOSPHERE / TOKENS:** Nested spinning polyhedra, intersecting laser-planes, mathematical resonance, hypnotic symmetry.  
11. **KITIN COLLECTIVE — THE STAR HIVE (**[1.04.KitinCollective](https://docs.google.com/document/d/16JQ4uNXFqsaasxdAf9VEGJh_a1DC1hwr142Lv0XdDUM/edit) — Manelli Harmonic Siren):  
    1. **CONTEXT (`[CONTENT PROMPT]`):** A *Manelli* Harmonic Siren projecting intoxicating psionic-acoustic overtones and cascading bioluminescent carapace patterns that hold an entire tiered diplomatic amphitheater spellbound.  
    2. **STYLE (`[GUIDANCE PROMPT]`):** Psionic-Acoustic Virtuoso, Bioluminescent Chorus Recital.  
    3. **PALETTE:** Iridescent Obsidian, Bioluminescent Cyan, Emerald Bio-Silk, Warm Hive-Amber.  
    4. **ATMOSPHERE / TOKENS:** Vibrating cranial antennae, visible acoustic shimmer-rings, hypnotic bioluminescence, sculpted grace.
