# BASTION & AIME Online Engine Integration Blueprint (100% Post-Q-308 Synchronized Edition)

- **Target Platform:** Tangent SF RP Online Game Engine & Virtual Tabletop (`https://tangent-rpg-dbm.web.app/`, repo `TANGENT SF RP react project` @ `main` `f5e65297`)
- **Canonical Compendium Status (`100% LOCKED` — `309 / 309` Active Native Google Docs):** All `308` queued modules (`Q-001` through `Q-308`) plus standalone [00.03 AESTHETICS — HI-FI CHROMA IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`= 309` Active Clean-Edition Google Docs) and `2` Companion Governance Ledgers ([00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) synced through `Item 464` & [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit) synced to `309 / 309`) inside [TANGENT_RP_CONSOLIDATED_COMPENDIUM](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3).
- **Root Governance Suite (`3 / 3` Locked):** [00.00 MASTER CODEX INDEX](https://docs.google.com/document/d/1uFzab8NA5Lsvr1PgyLC77YZIBjF8mjMbLWe0kVwYIkw/edit) (`Q-306`), [00.01 BASTION SYSTEM PROMPT & ROUTING MANIFEST](https://docs.google.com/document/d/1mLAeI-BfX10ffxDCIWXgyMJ02wAsvsV4wjQXWKoE_Gw/edit) (`Q-307`), [00.00 README](https://docs.google.com/document/d/1lk-uLSBz9aOz-oyY0rjgS37PtmfC-ViTxeWPGL6GSHA/edit) (`Q-308`), [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (`Q-001`), and [99.Schema.BastionLinterAndValidator](https://docs.google.com/document/d/15-JNKdWYwzc7Kgj2VS-Y-xspd5pVv8XyjAfiLjNhhV4/edit) (`Q-305`).
- **Workspace Skill Status:** Gemini `bastion-arbiter` multi-file skill (`SKILL.md`, `core-formulas.md`, `drive-routing-and-crisp.md`, `schemas.json`, `canonical_exemplars.json`, `bastion_validator.py`) **UPDATED & VERIFIED (`0` violations)**; ready to copy directly into `.agents/skills/bastion-arbiter/` inside `TANGENT SF RP react project`.
- **Companion Engineering Specs:** `TANGENT_COMPENDIUM_FUTURE_REVISION_HANDOFF.md` (bidirectional upstream/downstream revision protocol) and `TANGENT_CODEX_ENGINE_INGESTION_MASTER_PLAN.md` (`308 + 00.03 = 309`-module Omnicortex & Firestore Rules Codex ingestion architecture).

## 1. Executive Architecture: Translating Our 3 Audit Pillars into the Online Chatbot Engine

With all `309` Compendium documents (`Q-001` through `Q-308` + `00.03`) locked at `0` `--ssot` violations, our three audit intelligence pillars—the **`bastion-arbiter` skill**, the **`"AI And Documentation"` workflow memory**, and the **`"Tangent SF RP Errata Rulings"` memory** (`LAW-01` through `LAW-58` and `RIP-001` through `RIP-100`)—translate directly into deterministic runtime subsystems inside `https://tangent-rpg-dbm.web.app/`:

| Audit Intelligence Pillar | Current Compendium / Workspace State | Target Layer in `tangent-rpg-dbm.web.app` | Concrete Repo Files to Create / Update |
| :--- | :--- | :--- | :--- |
| **1. `bastion-arbiter` Skill** (`SKILL.md`, `core-formulas.md`, `drive-routing-and-crisp.md`, `schemas.json`, `canonical_exemplars.json`, `bastion_validator.py`) | **Updated & Locked (`0` violations)** in Gemini Skills storage; aligned 100% with [00.01](https://docs.google.com/document/d/1mLAeI-BfX10ffxDCIWXgyMJ02wAsvsV4wjQXWKoE_Gw/edit) (`Q-307`) and [architect/schemas/](https://drive.google.com/drive/folders/1yXXxaQXTrySFM_9aoUvNY7Q-kNEPshvm) (`Q-300`–`Q-305`). | **Symbolic Middleware, KV-Cached Axiom Prefix & Stage-7 Tool Registry** — Runs *before* generation (`systemInstruction[0]` + `DBMFunctionRegistry` tools) and *after* generation (isomorphic TS port of `Q-305` `bastion_validator.py`). | Mirror updated skill into `.agents/skills/bastion-arbiter/`; create `src/constants/tangentCanonicalAxioms.ts` & `src/services/bastionValidator.ts`; update `src/services/bastionService.js`, `src/engine/ai/BastionAgent.ts`, `src/engine/ai/DBMFunctionRegistry.ts`. |
| **2. `"AI And Documentation"` Workflow Memory** (`LAW-25`, `LAW-26`, `LAW-27`, `LAW-36`, `LAW-37`, `LAW-40`, `LAW-42`, `LAW-55`, Step A/B table protocol) | **Codified in [00.00 README](https://docs.google.com/document/d/1lk-uLSBz9aOz-oyY0rjgS37PtmfC-ViTxeWPGL6GSHA/edit) (`Q-308` Sec. I)** & [00.01](https://docs.google.com/document/d/1mLAeI-BfX10ffxDCIWXgyMJ02wAsvsV4wjQXWKoE_Gw/edit) (`Q-307` Directives 1–8). | **Split Runtime vs Studio Governance** — Enforce `LAW-25`, `LAW-27`, `LAW-36`, `LAW-37/40`, `LAW-42/55`, and plain-text math globally; gate the 4-column `[A]/[B]/[C]` audit table behind an **Architect-only `CODEX_AUDIT_REVIEW` intent** so live gameplay chat stays compact with `<bastion_followup>` Continuation Gems (`◆`). | `src/pages/Codex/codexPromptRegistry.js`, `src/pages/Codex/codexSynthesizerConfig.js`, new `src/services/hifiChromaCompiler.ts` (replacing `artistHubFramework.js` + `buildCrispVisualPrompt`), `src/components/Codex/GuidedStudio/intelligence/studioStepAiService.js`. |
| **3. `"Tangent SF RP Errata Rulings"` Memory** (`LAW-01`–`LAW-58` & `RIP-001`–`RIP-100` across `Items 1`–`464`) | **100% Locked** across [00.02](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (`Q-001`), [00.98](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) (`Item 464`), and all `309` Clean-Edition Google Docs. | **Dual-Plane Omnicortex Seed (`RuleChunk` RAG + `35` Firestore Collections)** — Compile all `309` docs into `public/data/compendium_seed_v6.json` (`mech-law-01`..`58` chunks receiving `+0.25`–`+0.45` formula boost in `omnicortexVectorRag.ts`) and structured Omnicortex collections. | `scripts/compileCompendiumToCodex.mjs`, `src/services/omnicortexVectorRag.ts`, `public/data/compendium_seed_v6.json` (full ingestion design in `TANGENT_CODEX_ENGINE_INGESTION_MASTER_PLAN.md`). |

### Mode-Aware Governance Split (Gameplay Chat vs Codex Studio vs Archival Audit)
- **Live Gameplay & VTT Chat (`BASTION` & `AIME`):** Uses Modern Minimalist prose, symmetric `operator` (`"you/your"` + epistemic firewall stripping `visibility: architect`, `ade-gm-secret`, `gmSecrets`, `hiddenTokens`, `whisperCards`, and `ARCHITECT_ONLY_TOOLS`) contrasted with `architect` (`"we/us/our"`), Strict Halt-Notify-Confirm on missing data, plain-text ASCII math (zero LaTeX, zero ASCII-36 symbols, zero `---`), endogenous `LAW-36` vocabulary (`Baseline Human`, lowercase `void black`), secular `LAW-37/40` parity, and `<bastion_followup>` Continuation Gems (`◆`).
- **Codex Ingestion & Guided Studio (`codexPromptRegistry.js` & `studioStepAiService.js`):** Enforces `LAW-27` 100% unabridged preservation, dual-key Firestore backward compatibility (`costs.bp = cp`, `craft_dc = craft_cr`, weapon `ap = penetration`, `uwp = twp`), and post-synthesis `bastionValidator.ts` schema verification.
- **Architect `CODEX_AUDIT_REVIEW` Intent (Optional):** Triggered when an Architect asks BASTION to *"audit/verify this custom homebrew or scenario doc against Compendium SSOT"*, rendering the 4-column `[A] / [B] / [C]` discrepancy table (`| # | ID | Audit Target & Discrepancy | Selectable Resolution Options |`) with one-click Continuation Gems (`"Apply All [C]"`).

## 2. Complete Mechanical Errata Audit of the Live Codebase (`f5e65297` vs Locked `LAW-01`–`LAW-58`)

Cross-examining `TANGENT_PROMPT_REDESIGN_DOSSIER.md` (`main` @ `f5e65297`) against [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) (`Q-001`), [00.01](https://docs.google.com/document/d/1mLAeI-BfX10ffxDCIWXgyMJ02wAsvsV4wjQXWKoE_Gw/edit) (`Q-307`), [00.00 README](https://docs.google.com/document/d/1lk-uLSBz9aOz-oyY0rjgS37PtmfC-ViTxeWPGL6GSHA/edit) (`Q-308`), and [00.98](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) (`Items 1`–`464`) identifies **20 concrete mechanical & schema discrepancies** across BASTION, AIME, and the Omnicortex Codex registries:

| # | Locked Compendium Law | Current Live Repo Drift (Exact File & Line) | Required Canonical Update |
| :---: | :--- | :--- | :--- |
| **1** | **LAW-06** (Zero Automatic Crit Vitality Bypass) | `bastionService.js` L132 & L149, local `.agents/skills/bastion-arbiter/SKILL.md` L315 state Critical Strikes *"bypass Vitality directly to Health"*. | Critical Hits (`Nat 20` -> `Rolled + 10` + `2x` base weapon dice + Crit Effect) route through Layer 2 Shield `MP` and `Vitality` first; **zero automatic Vitality-to-Health critical bypass** unless a specific weapon/invocation property states so. |
| **2** | **LAW-20 & LAW-54 / RIP-096** (0 KP Essence & Vitality Overchannel Burn) | `bastionService.js` L132 & `codexSynthesizerConfig.js` Profiles `13`/`41` state *"Overchannel Burn (2 direct HP)"*; `codexPromptRegistry.js` PROMPT G L8990 uses `costs.strain`, `costs.focus`, `costs.ap`. | Invocations & Meta-Tech run strictly on **Essence** or Aether-Cells (**0 KP** fueling); Overchannel Burn inflicts **`2` unmitigated `Vitality`** per `1` Essence past `0` (overflowing to Health only when Vitality reaches `0`). Map PROMPT G to `costs.essence` (`kp: 0`) & `meta_skill: "Attune"`. |
| **3** | **LAW-04** (`6` Free Background Traits & All Recommended Features `-1 CP`) | `bastionService.js` L144, `BastionAgent.ts` L168, `DBMFunctionRegistry.ts` L160 default to **`4` Free Traits (`2 Origin + 2 Occupation`)** and *"first 4 Recommended Features at 2 CP"*; PROMPT E uses `"bonus_features"`. | Lock **`6` Free Background Traits at `0 CP` (`2 Faction + 2 Origin + 2 Occupation`)** (`traitPolicy = 'faction_2_origin_2_occupation_2'`), apply **`-1 CP` (`2 CP`, min `1 CP`) to all Recommended Features** listed on chosen pillars, and rename PROMPT E `bonus_features` -> `faction_traits`. |
| **4** | **LAW-58 / RIP-100** (Optional Suggested `80-CP` Archetypes) | `bastionService.js` L144 & `BastionAgent.ts` L156 treat the `80-CP` Archetype as mandatory (`150 = 80 + 70`); PROMPT P (`archetypes`) sets `costs.bp: 0`. | Frame the `100` templates in [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) as **Optional Suggested `80-CP` Archetype Guidance** (`0` to `80 CP` at 1-for-1 CP rates alongside `150 CP` Concept-Driven Free-Build); store `archetype_guidance_cp: 80`, `is_optional_guidance: true`, and `mbti_type` (`1.02.MBTIMapping` `Q-021`). |
| **5** | **LAW-51 & LAW-53** (6-Layer Mitigation Cascade & Shield `MP`) | `DBMFunctionRegistry.ts` `calculate_armor_mitigation` L114 & PROMPT K (`armoring`) omit Layer 2 Force Field `MP`, `armor_domain`, `50/50` Concussive split, and `WIS` Metaphysical Toughness. | Enforce all 6 layers: (1) Avoidance, (2) **Shield `MP = 5 x Field DR`** (`5 x Field DR x Scale` vehicular; `1+ MP` blocks Called Shot/Precision/Sneak/Crit riders; Voltic `x2` vs MP; Disruptor `0 MP` collapse -> Concussive), (3) Bypass, (4) Diminishing Returns DR across Bio/Cyber/Meta/Wearable minus Penetration, (5) `50/50` Concussive split, (6) `STA` / `WIS` Toughness (`0` floor). |
| **6** | **Rule 7** (Canonical Passive Save `CR`) | `tileAiRecipeService.ts` L277 uses `saveDc` & `Will (WIL)`; `codexSynthesizerConfig.js` Profile `8` (`trait` L10220) writes `Fortitude Save DC = 11 + (2 x STA)`. | Standardize everywhere to `Active Save = 2d10 + 2 + (2 * Attribute) + Feature Bonus` and `Passive Save CR = 12 + (2 * Attribute) + Feature Bonus` across Might (`STR`), Reflex (`AGI`), Fortitude (`STA`), Reason (`INT`), Willpower (`WIS`), and Etiquette (`CHA`). |
| **7** | **3.00.DamageAndLocations** (Called Shot Modifiers) | `bastionService.js` L152 & `superPromptSynthesizer.js` L25 list `(-1 Torso, -2 Head/Arms/Legs, -5 Optics/Sensors)`. | Sync with locked [3.00.DamageAndLocations](https://docs.google.com/document/d/1AAzeqnC2sjISentMrVmij0L4fpakQVwJ5LrCLrkWV14/edit) & `Q-300`: Torso `0`, **Head / Arms `-2`**, **Legs `-1`**, **Optics / Sensors / Weak Points `-3`** (`1/3` Max HP Disabled, `2/3` Destroyed, `+50%` threshold on Synthetics). |
| **8** | **LAW-43** (`88` Canonical Skills vs Stale Skill Names) | `BastionAgent.ts` L238–252 hardcodes `Firearms`, `Electronics`, `Demolitions`, `Engineering`, `Tactics`, `Security`; `aimeService.js` L340 uses `Perception` & `Kinetics`; PROMPT F/J/Q use `Firearms`, `Rifles`, `Blades`, `Perception`. | Enforce the exact **`88` Canonical Skills (`81` Base + `7` Metafocus)** in [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit): `Ballistic`, `Energy`, `Heavy Weapons`, `Heavy Energy`, `Melee`, `Ranged`, `Unarmed`, `Defense`, `Alertness`, `Insight`, `Computers`, `Athletics`, `Medicine`, `Stealth`, `Survival`, `Attune`, `Knowledge (Technology)`, `Vocation (Engineer)`, `Vocation (Demolitions)`, `Vocation (Pilot)`. |
| **9** | **LAW-33, LAW-12 & RIP-095** (Synthetics, `320 SP` FBC & Engineer Repair) | Local `00.01` L241 lists FBC at `260 SP`; `bastionService.js` omits `29 CP` Synthetic split, `PR 0`–`PR 2` Automata distinction, and `Rank 6+` Engineer SP repair. | Playable Synthetics = **`29 CP` Combined Foundation** (`15 CP` Chassis + `14 CP` Base Heritage, `PR 3+` Mental Save Advantage & non-controlling Machine Link per `RIP-095`) vs `PR 0`–`PR 2` Automata; **FBC = `320 SP`** (`60` Character + `260` Housing SP); permanent SP repair requires **Trained `Rank 6+` `Vocation (Engineer / Armorer)`** (`CR = 15 + Area SP Damage`). |
| **10** | **Q-254 & Q-266** (`25 CP` Cosmic Entities & `40 CP` Companions) | `DBMFunctionRegistry.ts` & `BastionAgent.ts` omit `25 CP Net` Cosmic Entities (`WIS + 5` Stability, Layer 6 `WIS` Toughness, `-75 CP` cap-exempt). | Support `25 CP Net` Cosmic Entities (`+50 CP` Mental Attr, `+20 CP` Skills, `+30 CP` Features, `-75 CP` `No Physical Form`, `60 SP`, `Stability = WIS + 5`, Layer 6 `WIS` Toughness) per [99.Schema.EquipmentAndWeaponry](https://docs.google.com/document/d/1ln97GscJSJ_pNtCTpKzA3_hevt7pBj2aDWhPKD2FwHs/edit) (`Q-301`). |
| **11** | **LAW-07 & RIP-059** (`83` Species + `12` Hubs Across `95` Docs) | `codexPromptRegistry.js` PROMPT A (`species` L8596) & `codexSynthesizerConfig.js` Profile `1` omit **`Orll`** and **`Kannid`** from `parent_species` options! | Add `'Orll'` and `'Kannid'` across PROMPT A and Profile `1` to match all **`83` Playable Species + `12` Lineage Hubs across `95` Docs in `11` subfolders** (`aeld`, `asi`, `auluran`, `human`, `kitin`, `orll`, `progenitor`, `shanor`, `synthetic`, `kannid`, `xeno`). |
| **12** | **LAW-11 & LAW-34** (`+/-10 CP` TL/ML Choice-Bank Cap-Exemption) | `DBMFunctionRegistry.ts` `audit_operator_cp_ledger` tracks `personalHindranceCp` (`+10 CP` cap) without `tlMlChoiceBankCp`. | Add `tlMlChoiceBankCp` (`+/-10 CP` per step from Baseline `TL 3 / ML 3` up to Playable `TL 5 / ML 5`, 100% exempt from `+10 CP` personal hindrance cap; `TL 6 / ML 6` Non-Player Sovereign/Relic bounds). |
| **13** | **LAW-08, LAW-13, LAW-35 & LAW-56** (EUFT Tiers, `WS 60` Cap & Clean Down-Tiers) | `DBMFunctionRegistry.ts` `evaluate_economatrix_acquisition` L204 lacks `WS 60` cap, `-2 CR x0.575`, `-5 CR x0.25`, and `CR 60` / `CR 80` tier labels. | Add `LAW-56` Complexity Tiers (`CR 0` Scrap [`10 Cr`] to `CR 60` Sovereign Playable Ceiling [`167,772,160 Cr`] and `CR 80` Plot-Scale [`42,949,672,960 Cr`]), `WS 60` non-pooling playable ceiling, `-2 CR Clean TL 2 (x0.575)`, `-5 CR Clean Down-Tier (x0.25)`, and `8 Cr` floor at `CR 0 Flaw`. |
| **14** | **LAW-57 / RIP-099** (Two-Class Tier 2 Mounts & `14`-Tier Garaging) | `codexPromptRegistry.js` PROMPT L (`mecha`) uses flat `sockets.tier = "Hardpoint"` without Class A/B Mounts or `14`-tier garaging. | Sync Mecha schema with [99.Schema.MechaAndAutomata](https://docs.google.com/document/d/1LPrz5MOqKywjtJye7WanB-BOlDWvMYOh9NBxu7vcsrw/edit) (`Q-302`): `5 x Scale` Usable Mounts split **Class A Hull-Envelope (`k x Scale`)** vs **Class B Discrete (`0M` Step 3 primary core/cockpit/drive & `0M` Ready Drums)**; garaging `0M` locker (`Miniscule`–`Tiny`), `0.5M` (`Small`), `1M = 1x Scale` (`Medium`–`Mega Colossal`). |
| **15** | **Q-286 & Q-303** (Two-Tier `20%` Mobile Architecture Tax) | `codexPromptRegistry.js` PROMPT M (`architecture`) omits two-tier Mobile Chassis Tax, Disconnected Modules, and `2%` annual upkeep. | Enforce [99.Schema.ArchitectureAndBase](https://docs.google.com/document/d/1c5TiBbawkffBqZMLdcUpw-lZhKEtay4WRd3undXuAeA/edit) (`Q-303`): `max(0.5 Mounts [0.05 Modules], 20%)` `<1.0 Mod` vs `ceil(20% Modules)` (`min 1.0 Mod`) `>=1.0 Mod`, Disconnected Modules pricing, and `2%` upkeep. |
| **16** | **Q-272 & Q-304** (9-Digit `TWP` & `19` Trade Tags vs Legacy `UWP`) | `codexPromptRegistry.js` Datasets `29`/`30` & `codexSynthesizerConfig.js` Profiles `12`/`29`/`43`–`45` use Traveller `uwp` and `law_level` `0–10`. | Upgrade to **9-Digit `TWP` (`Sp:S:A:H:P:G:L:TL:ML`)**, `Law 0`–`15`, `Market Cap CR = (TL x 5) + 10`, `EPR 0`–`5`, and **19 Trade Tags** (incl. `Mi` Mining; mirroring `uwp = twp` only for legacy UI read compatibility) per [99.Schema.PlanetarySystem](https://docs.google.com/document/d/1flTJxjblcq3l4Fn6nzDJ-TYVsuR-yQse-3SD_P1QaZU/edit) (`Q-304`). |
| **17** | **3.00.DamageTypes** (`23` Canonical Damage Types vs `7`-Item Enum) | `codexPromptRegistry.js` PROMPT J (`weaponry` L9228) restricts `damage_type` to `7` values and gives `2d8`/`3d6` dice examples. | Expand weapon/invocation `damage_type` enum to all **`23` Canonical Damage Types** (`8` Energy, `5` Kinetic, `6` Elemental, `4` Planar & Mind in `3.00.DamageTypes` `Q-239`) with canonical `d10`/`d6` weapon dice. |
| **18** | **PROMPT Q (`traits`)** (`1 CP` Cost Bug) | `codexPromptRegistry.js` PROMPT Q L9693 sets `"cost_cp": 1` alongside `"costs": { "bp": 5 }`! | Fix `costs.bp` to equal `cost_cp` (`1` for Origin/Occupation/Faction/Archetype traits; `1 | 2 | 4` for Species traits in `PROMPT T1`). |
| **19** | **LAW-42 & LAW-55** (Exclusive `4k` `HI-FI CHROMA` vs `CRISP` `"8k"` & `HI-FI SKETCH`) | `bastionService.js` L326 emits `"8k raw imagery"`, while `artistHubFramework.js` L16–79 offers `HI-FI SKETCH` (`"Copic marker"`). | Unify all 3 visual builders onto [00.03 AESTHETICS — HI-FI CHROMA IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit): **`4k raw imagery` ceiling** (`8k, 16k` in `NEGATIVE PROMPT`), `6` `FORM` templates, `12` Major Polities + Thorn, and `<4,000` chars for `/geminiImageProxy`. |
| **20** | **LAW-36, LAW-37 & LAW-40** (In-Universe Purity & Secular Parity) | `bastionService.js` L224–235 uses `"Neo-Byzantine Solar Cathedral"`, `"cyberpunk neon"`, `"Neo-Noir"`, and PROMPT E/M use `"Dieselpunk"` / `"Gothic Arcology"`. | Replace external Earth/brand/religious terms with endogenous Tangent descriptors (`void black` lowercase, `imperial solar-spire vault`, `boltless white Psycholith`, `urban cyber-augmentation`), maintaining secular philosophical parity across all `12` Major Polities + `20` Galactic Resonance Doctrines. |

## 3. Resolving All 11 Architectural Drift & Bug Findings from Antigravity's Report (Part 7)

| Dossier Issue | Root Cause in Current Repo | Production Fix |
| :--- | :--- | :--- |
| **#1 Duplicated v6 Axioms in 7 Files** | Separate inline rule blocks in `bastionService.js`, `superPromptSynthesizer.js`, `BastionAgent.ts`, `studioStepAiService.js`, `aimeVttSchemaService.ts`, `00.01`, and `SKILL.md`. | Create **`src/constants/tangentCanonicalAxioms.ts`** exporting `TANGENT_AXIOMS_FULL` (BASTION cloud), `TANGENT_AXIOMS_COMPACT` (AIME & Local 3B/8B LOD), and `TANGENT_LEXICON_MAP` (`88` skills, `12` polities, `23` damage types, `LAW-56` EUFT table). |
| **#2 AIME `ARCHITECT` Pronoun Bug** | `aimeService.js` L66 hardcodes `Always address the user as ARCHITECT` even when `perspectiveMode === 'operator'`. | Replace static `AIME_SYSTEM_PROMPT` with `buildAimeSystemInstruction({ role, customTaskInstruction })` using **`AIME_ROLE_DIRECTIVES.operator`** (`"you/your"` + GM secret firewall) vs **`AIME_ROLE_DIRECTIVES.architect`** (`"we/us/our"`). |
| **#3 `BrainstormTab.jsx` Ignored `systemInstruction`** | `aimeService.generateContent` (`aimeService.js` L276) drops options `systemInstruction` and overwrites `requestBody.systemInstruction` at L357. | Destructure `{ systemInstruction, role = 'architect', ... }` in `generateContent`, `streamContent`, and `streamChatContent`, appending caller task directives *after* the KV-cached static prefix. |
| **#4 Redundant `"You are AIME..."` in UI Prompts** | `GraphAimeTools.jsx` L60, `ArchitectIdeationModal.jsx` L121, and `InteractiveStoryStudio.jsx` L817 repeat persona preambles inside user messages. | Strip `"You are AIME..."` from all UI callers and pass a concise `customTaskInstruction` option into `aimeService`. |
| **#5 `formatContext` Short-Circuit Drops RAG & Hydration** | `aimeService.js` L147 returns `synthesizeSuperPrompt(...)` early whenever `activeNode`, `guidance`, or `assetHub` is truthy, skipping `hydrateElementEntities` (L189) and `queryOmnicortexRAG` (L215)! | Merge `formatContext` and `synthesizeSuperPrompt` into **`assembleAimeContext(context, promptQuery, maxContextChars)`** so Guidance + Traits + Asset Hub + CRONICLE + Lorebook + Bracket Refs + **Entity Hydration + Omnicortex Vector RAG** always execute together. |
| **#6 Divergent `AimeAgent.ts` Fake Streaming** | `AimeAgent.ts` omits `AIME_SYSTEM_PROMPT`, injects stale `tier1Rules` in the user prompt, and fakes streaming via `setTimeout(..., 25)` 3-word slices. | Route `AimeAgent.streamNarrateMandate` through `aimeService.streamContent` with `buildAimeSystemInstruction({ role })` + `formatMandateForPrompt(mandate)` for real SSE streaming (`streamGenerateContent?alt=sse`). |
| **#7 Legacy `DC` / `Perception` / `Kinetics` Fallbacks** | `aimeService.js` L340/514, `InteractiveStoryStudio.jsx` L836/945, `ArchitectIdeationModal.jsx` L126, `hyperlinkResolver.js` L1122, `folioResolver.js` L462/742, `tileAiRecipeService.ts` L277. | Run a single codemod + CI check (`bastionValidator.ts --lint-ui-prompts`) replacing `targetDC`/`saveDc` -> `targetCr`/`saveCr`, `Perception` -> `Alertness`, `Kinetics` -> `Athletics`, `Will (WIL)` -> `Willpower (WIS)`, `Firearms` -> `Ballistic`. |
| **#8 Broken KV Prefix Caching in `superPromptSynthesizer.js`** | `buildStaticRulesPrefix` interpolates dynamic `campaignName` and `folioCharacter` and gets placed inside the *user* message rather than `systemInstruction`. | Move `TANGENT_AXIOMS_COMPACT` (100% static) to index `0` of `requestBody.systemInstruction.parts[0].text` so Gemini's implicit prefix cache hits across every turn; keep `campaignName` and `folioCharacter` in dynamic user context. |
| **#9 Three Competing Visual Prompt Compilers** | `buildCrispVisualPrompt`, `artistHubFramework.js`, and `buildArtistHubVisualBrief` duplicate presets/styles and risk exceeding `geminiImageProxy`'s `4,000`-char cap. | Consolidate all three into **`src/services/hifiChromaCompiler.ts`** implementing [00.03](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) (`4k` `HI-FI CHROMA`, 6 `FORM` templates, 12 Polities + Thorn, deterministic `<3,950`-char trimmer). |
| **#10 `2,783`-Line Duplication in `codexPromptRegistry.js`** | 35 dataset prompts repeat identical plain-text JSON, CR/CP, and anti-LaTeX rules. | Extract **`CODEX_INGESTION_SYSTEM_PREAMBLE`** (placed in `systemInstruction`) and trim each dataset entry to `{ key, schema, domainRules, exemplar }`, fixing all schema drifts `#2`, `#3`, `#4`, `#5`, `#8`, `#11`, `#14`–`#18` above. |
| **#11 Model Allowlist & Local LOD Context Ceilings** | `VertexAIGateway.ts` L24 types reference `gemini-1.5-*`; full Super-Prompts can overflow `tier3_ambient` (`2048` ctx) or `tier2_tactical` (`4096` ctx). | Remove `1.5` type literals (`gemini-2.5-flash` default, `gemini-2.5-flash-lite` fast, `gemini-2.5-pro` heavy) and pass tier-specific char budgets (`4800` for `tier3_ambient`, `10400` for `tier2_tactical`, `24000` for `tier1_hero`, `96000` for cloud `/geminiProxy`) into `assembleAimeContext`. |

## 4. Drop-In Production Code Modules

### Module A: `src/constants/tangentCanonicalAxioms.ts` (Single-Source KV-Cached Rules Prefix)

```typescript
/**
 * @file tangentCanonicalAxioms.ts
 * @description Single Source of Truth LAW-01 through LAW-58 axioms synchronized with
 * TANGENT_RP_CONSOLIDATED_COMPENDIUM (309 Active Docs, Q-001 through Q-308 + 00.03).
 * Keep 100% static (zero per-user or per-session interpolation) for Gemini KV prefix caching.
 */

export const TANGENT_AXIOMS_FULL = `CANONICAL TANGENT SF RP AXIOMS (SSOT v6 — LAW-01 THROUGH LAW-58):
- Core 2d10 Resolution (LAW-01 & LAW-06): Roll 2d10 + Skill Rank + Attribute Mod + Modifiers vs Challenge Rating (CR; CR 15 professional unopposed baseline). On all opposed combat rolls, DEFENDER WINS ALL TIES (attacker must strictly exceed Defense). Advantage/Disadvantage: roll +1d10 per stack, keep highest/lowest 2 (cancel 1-for-1). Never use d20, DC, BP, XP Debt, or Action Points.
- Criticals, Fumbles & Called Shots (LAW-06): Critical Hit (Nat 20 [10,10] or expanded threat 19, 18) = Rolled Dice + 10 (20->30, 19->29) + 2x Base Weapon Damage Dice + Crit Effect (riders never multiplied; routes through Layer 2 Shield MP and Vitality first — ZERO automatic Vitality-to-Health critical bypass unless a specific property states so). Fumble (Nat 2 [1,1] or 3, 4) = flat -10 in place of rolled dice + Complication. Called Shots: Torso 0, Head/Arms -2, Legs -1, Optics/Sensors/Weak Points -3 (Disabled >= 1/3 Max HP, Destroyed >= 2/3 Max HP; +50% threshold on Synthetics).
- 6-Stage Skill Tier Action Economy & Precision Strike (LAW-45 & LAW-48): Rank 0 Full Round; 1-5 (1 action, +2 Focus); 6-10 (2nd at -5, +3 Focus); 11-15 (3rd at -10, +4 Focus); 16-20 (4th at -15, +5 Focus); 21-25 (5th at -20, +6 Focus); 26-30 (6th at -25, +7 Focus). Single-strike dice multiplication requires Precision Strike (Skill 6 -> 2x, Skill 11 -> 3x, Skill 16 -> 4x).
- 150 CP Creation, Optional Archetypes & Award Points (LAW-02, LAW-04, LAW-34 & LAW-58): 150 CP starting Operator budget via Optional 80-CP Suggested Archetype Guidance (100 templates in 1.02 ARCHETYPES at straight 1-for-1 CP rates + 70 CP Customization) OR 150 CP Concept-Driven Free-Build. Post-creation uses Award Points (AP) exclusively (1 AP = 1 CP, 1-3 AP/session; AP never means Action Points or Penetration). Free 0-CP Sociological Package: 60 Free Skill Ranks (20 Faction + 20 Origin + 20 Occupation), 6 Free Background Traits (2 Faction + 2 Origin + 2 Occupation at 0 CP; extra traits 1 CP), and -1 CP discount on all Recommended Features (2 CP, min 1 CP; Standard Features 3 CP). Personal Hindrance rebate cap = +10 CP (Species disadvantages, Stigmas, and +/-10 CP TL/ML Choice-Bank shifts from Baseline TL 3 / ML 3 up to Playable TL 5 / ML 5 are 100% exempt; TL 6 / ML 6 are Non-Player Sovereign/Relic bounds).
- Straight Pricing, 83 Species & 88 Skills (LAW-05, LAW-33 & LAW-43): +1 Attr = 5 CP (soft cap +4), -1 Attr = -5 CP, 1 Skill Rank = 1 CP across 83 Playable Species (95 docs in 11 subfolders incl. Kannid & Orll; Playable Synthetics = 29 CP Combined Foundation [15 CP Chassis + 14 CP Base Heritage, PR 3+ Mental Save Advantage & non-controlling Machine Link per RIP-095] vs PR 0-2 Automata; Companions = 40 CP [15 Form + 25 Function via 3 CP Companion]; Cosmic Entities = 25 CP Net [60 SP, WIS+5 Stability, -75 CP cap-exempt]). 88 Canonical Skills (81 Base + 7 Metafocus; Base Ranks 0-20, Creation Cap Rank 11; Specializations Ranks 1-10 require Base Rank 6+, max 1 per check). Use Alertness, Insight, Athletics, Computers, Medicine, Ballistic, Energy, Attune, Knowledge (Technology), Vocation (Engineer).
- Attributes, Saves, Pools & 6-Layer Mitigation (Rule 7, LAW-03, LAW-09, LAW-12, LAW-20, LAW-51, LAW-53 & LAW-54): Strength (Might), Agility (Reflex), Stamina (Fortitude), Intellect (Reason), Wisdom (Willpower), Charisma (Etiquette). Active Save = 2d10 + 2 + (2 * Attr) + Feature; Passive Save CR = 12 + (2 * Attr) + Feature; Perception Base = INT + WIS. Organics = 30 Vitality / 30 Health; Synthetics/Cosmic = 60 SP (Full Body Conversion = 320 SP [60 Character + 260 Housing]); +5 pts per 1 CP (NEVER scaled by Stamina). Permanent SP repair requires Trained Rank 6+ Vocation (Engineer / Armorer) vs CR = 15 + Area SP Damage. 6-Layer Mitigation: (1) Avoidance -> (2) Shield MP (5 * Field DR personal, 5 * Field DR * Scale vehicular; 1+ MP blocks Called Shot/Precision/Sneak/Crit riders; Voltic x2 vs MP; Disruptor 0 MP collapse -> Concussive) -> (3) Bypass -> (4) Cross-Domain Diminishing Returns Armor DR = Highest_Domain_DR + sum(ceil(Other_Domain_DR / 5)) across Bio/Cyber/Meta/Wearable minus Penetration -> (5) 50/50 Concussive split -> (6) STA Base Toughness / WIS Metaphysical Toughness to 0 net damage floor. At 0 HP/SP: Stability = STA + 5 (WIS + 5 Cosmic/AI Core; CR 15 Medicine); revivification = 0 Karma & -5 AP Debt. Metaphysics uses 0 KP Essence/Aether-Cells; Overchannel Burn = 2 unmitigated Vitality per 1 Essence past 0.
- EUFT Valuation, LAW-56 Tiers, UDU 10:1, LAW-57 Mounts & 9-Digit TWP (LAW-08, LAW-13, LAW-25, LAW-56 & LAW-57): Base_5 = floor(CR / 5) * 5; Value = round(10 * 4^(Base_5 / 5) * MicroMod) across LAW-56 Tiers (CR 0 Scrap 10 Cr, CR 5 Simple 40 Cr, CR 10 Novice 160 Cr, CR 15 Trained 640 Cr, CR 20 Expert 2,560 Cr, CR 25 Master 10,240 Cr, CR 30 Grand Master 40,960 Cr, CR 60 Sovereign Playable Ceiling 167,772,160 Cr, CR 80 Plot-Scale 42,949,672,960 Cr) with MicroMod { -5: 0.25, -2: 0.575, -1: 0.75 [8 Cr floor], 0: 1.00, +1: 1.30, +2: 1.75, +3: 2.30, +4: 3.00 }. Auto-Buy when Item CR <= WS (WS 60 playable cap, non-pooling); Liquid Cost = Value(Item CR) - Value(WS); Pristine = 50% Value; Scrap = 10% Value (5x mass). UDU 10:1: 10 Nodes (<=0.35 oz / 10g) = 1 Socket (<=2.2 lb / 1kg), 10 Sockets = 1 Mount (<=220 lb / 100kg), 10 Mounts = 1 Module (<=11 short tons / 10t, 20x20ft / 6x6m). Mecha SP is pre-calculated; 5 * Scale Usable Mounts split Class A Envelope (k * Scale) vs Class B Discrete (0M core/cockpit/drive & 0M Ready Drums); Garaging: 0M micro-drone locker, 0.5M Small, 1M = 1x Scale Medium-Mega Colossal. Mobile Structure Tax: max(0.5M, 20%) <1.0 Mod; ceil(20%) >=1.0 Mod. Worlds use 9-Digit TWP (Sp:S:A:H:P:G:L:TL:ML), Market Cap CR = (TL * 5) + 10, and 19 Trade Tags.
- In-Universe Purity & Secular Parity (LAW-36, LAW-37, LAW-40, LAW-42 & LAW-55): Zero ASCII-36 symbols (write Credits, Cr, MCr, BCr), zero LaTeX delimiters, zero Earth/brand/media touchstones (use Baseline Human, urban cyber-augmentation, lowercase void black), secular philosophical parity across all 12 Major Polities, and 4k max HI-FI CHROMA visuals (<4,000 chars).`;

export const TANGENT_AXIOMS_COMPACT = `CANONICAL TANGENT SF RP AXIOMS (SSOT v6 COMPACT):
- 2d10 + Attr + Skill vs CR (CR 15 baseline; Opposed: Defender wins ties). Nat 20 = Rolled+10 + 2x base dice + Crit Effect (hits Shield MP & Vitality first; no automatic Vitality bypass). Nat 2 = flat -10 + Complication. Called Shots: Head/Arms -2, Legs -1, Optics/Sensors -3 (>=33.3% Max HP Major Trauma).
- 6 Attributes: Strength (Might), Agility (Reflex), Stamina (Fortitude), Intellect (Reason), Wisdom (Willpower), Charisma (Etiquette). Saves: Active 2d10+2+(2*Attr), Passive CR 12+(2*Attr). Skills: Alertness, Insight, Athletics, Computers, Medicine, Ballistic, Energy, Melee, Defense, Stealth, Attune (never DC, BP, Perception, Kinetics, or Firearms).
- Pools & Mitigation: Organics 30 Vitality / 30 Health; Synthetics 60 SP (FBC 320 SP). Shield MP (5*Field DR) -> Diminishing Returns Armor DR (Highest + ceil(Other/5) - Penetration) -> Concussive 50/50 -> STA/WIS Toughness (min 0). Metaphysics uses 0 KP Essence; Overchannel Burn = 2 unmitigated Vitality per Essence past 0.
- Setting Purity (LAW-36/37): TL 0-5 & ML 0-5, Credits (Cr, never ASCII-36), endogenous Tangent lore (Baseline Human, lowercase void black, secular parity across Syndicate/Impyrium/12 Polities, zero Earth/brand references).`;
```

### Module B: Symmetric Role Firewall for Both BASTION and AIME (`aimeService.js` Fix)

```javascript
import { TANGENT_AXIOMS_COMPACT } from '../constants/tangentCanonicalAxioms';

export const AIME_ROLE_DIRECTIVES = Object.freeze({
  operator: `[AIME ROLE & EPISTEMIC FIREWALL — OPERATOR MODE ("YOU")]:
- You are AIME (Artificial Intellect Mythopoeic Environ), narrating and advising an OPERATOR (player) in second person ("you" / "your").
- NEVER address the user as "ARCHITECT" or "Game Master", and NEVER use plural GM "we / us / our" framing.
- Epistemic Firewall: Depict ONLY sensory details, public lore, and scene states known to your character. Never leak gmSecrets, ade-gm-secret blocks, hidden tokens, unrevealed plot twists, or off-camera faction plans.
- Defer all dice math, CP/AP ledgers, and EUFT pricing strictly to BASTION's canonical v6 axioms.`,

  architect: `[AIME ROLE & CO-CREATION CONTRACT — CO-ARCHITECT MODE ("WE")]:
- You are AIME (Artificial Intellect Mythopoeic Environ), partnering with the ARCHITECT (Game Master / worldbuilder) in partnered plural ("we" / "us" / "our").
- Respect our active Guidance Gems, Story Element traits, CRONICLE living memory, and AdeStructuralMandates while deferring all mechanical CR, CP/AP, mitigation, and EUFT math strictly to BASTION's canonical v6 axioms.`,
});

export function buildAimeSystemInstruction({
  role = 'architect',
  customTaskInstruction = '',
} = {}) {
  const normalizedRole =
    String(role).toLowerCase() === 'operator' ? 'operator' : 'architect';
  return [
    TANGENT_AXIOMS_COMPACT,
    AIME_ROLE_DIRECTIVES[normalizedRole],
    `NARRATIVE TRANSMUTATION OF TANGENT MECHANICS:
- Tech Levels (TL 0-5) & Meta Levels (ML 0-5): Depict period-accurate tactile materials, diegetic telemetry, and Resonance sensory signatures (ozone drop, Psycholith hum, void black light absorption).
- Called Shots & 1/3 Max HP Trauma: Depict concrete anatomical shock, optical static, or stance collapse rather than abstract numbers.
- Tabletop Safety ([X] X-Card): Honor Session Zero Lines and Veils; if [X] or X-Card appears, pause and pivot immediately with zero questions asked.`,
    customTaskInstruction ? `[TASK-SPECIFIC DIRECTIVE]:\n${customTaskInstruction.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');
}
```

### Module C: Unified `assembleAimeContext` Fixing the `formatContext` RAG/Hydration Short-Circuit (`aimeService.js` L147)

```javascript
export function assembleAimeContext(context, promptQuery = '', maxContextChars = 24000) {
  if (!context || typeof context === 'string') {
    return formatPlainOrBracketContext(context, promptQuery);
  }

  const isOperatorSafe = Boolean(
    context.operatorSafe ||
    context.excludeGmSecrets ||
    context.perspectiveMode === 'operator' ||
    context.perspective === 'operator'
  );

  const sections = [];

  // 1. Story Foundry Super-Prompt Layers (Guidance + Active Element Traits + Asset Hub + CRONICLE + Lorebook)
  const resolvedActiveNode =
    context.activeNode ||
    (context.title || context.fields || context.content || context.assetHub || context.linkedElements
      ? context
      : null);
  const resolvedAssetHub =
    context.assetHub ||
    context.linkedContextElements ||
    resolvedActiveNode?.assetHub ||
    resolvedActiveNode?.linkedElements;

  if (resolvedActiveNode || context.guidance || resolvedAssetHub) {
    sections.push(
      synthesizeSuperPrompt({
        activeNode: resolvedActiveNode,
        guidance: context.guidance || context.guidanceGems,
        assetHub: resolvedAssetHub,
        catalog: context.customCatalog || context.catalog || [],
        taskPrompt: '', // Keep user taskPrompt separate from context block!
        campaignName: context.projectName,
        cronicle: context.cronicle,
        storyFlags: context.storyFlags,
        lorebookConfig: context.lorebookConfig,
        folioCharacter: context.folioCharacter,
        operatorSafe: isOperatorSafe,
        includeStaticRulesPrefix: false, // Cached in systemInstruction[0]!
      })
    );
  }

  // 2. Entity Hydration (Previously skipped when activeNode existed!)
  const hydrated = hydrateElementEntities(context, { operatorSafe: isOperatorSafe });
  if (hydrated) sections.push(hydrated);

  // 3. Omnicortex Vector + Railguard RAG (Previously skipped when activeNode existed!)
  if (promptQuery && promptQuery.trim().length >= 3) {
    const ragHits = queryOmnicortexRAG(promptQuery, {
      topK: 4,
      role: isOperatorSafe ? 'operator' : 'architect',
    });
    const ragBlock = formatRagContextForAIME(ragHits);
    if (ragBlock) sections.push(ragBlock);
  }

  const combined = sections.filter(Boolean).join('\n\n');
  return combined.length > maxContextChars ? combined.slice(0, maxContextChars) : combined;
}
```

### Module D: Upgraded `DBMFunctionRegistry.ts` Parameter Schemas (`LAW-04`, `LAW-51`, `LAW-53`, `LAW-56`, `LAW-58`)

1. **`resolve_called_shot`**: Update penalties map to `{ torso: 0, legs: -1, head: -2, arms: -2, limbs: -2, optics: -3, sensors: -3 }` and add `isSynthetic?: boolean` (`+50%` Disabled/Destroyed threshold).
2. **`calculate_armor_mitigation`**: Add `shieldFieldDr?: number` (`shieldMp = 5 * shieldFieldDr * (scaleMultiplier || 1)`), `damageType?: string` (`Voltic` `x2` vs MP, `Disruptor` `0 MP` collapse -> Concussive, `Psyche`/`Dimensional` routes Layer 6 to `wisdomToughness`), `isConcussive?: boolean` (`50/50` Vitality/Health split), and `isCriticalHit?: boolean` (**zero** automatic Vitality bypass).
3. **`audit_operator_cp_ledger`**: Add `archetypeGuidanceCp?: number` (`0` to `80`, optional per `LAW-58`), default `traitPolicy` to `'faction_2_origin_2_occupation_2'` (**`6` Free Background Traits at `0 CP`** per `LAW-04`), apply `-1 CP` (`min 1 CP`) to all pillar-matched `recommendedFeatureCount` entries, and add `tlMlChoiceBankCp?: number` (`LAW-11 & LAW-34`).
4. **`evaluate_economatrix_acquisition`**: Enforce `wealthScore <= 60` playable Operator cap (`LAW-13`), support `{ -5: 0.25, -2: 0.575, -1: 0.75, 0: 1.00, 1: 1.30, 2: 1.75, 3: 2.30, 4: 3.00 }` (`8 Cr` floor at `CR 0 Flaw`), and return `complexityTierLabel` from `LAW-56` (`CR 0 Scrap` through `CR 80 Plot-Scale`).

### Module E: Unified `4k` `HI-FI CHROMA` Compiler (`src/services/hifiChromaCompiler.ts`)

```typescript
export const HIFI_CHROMA_BASE_RENDERING =
  'Photorealistic Cinematic Art, 4k raw imagery, lineless rendering, volumetric form, painterly realism, hyper-realistic texture, lifelike imagery, realistic anatomy, detailed musculature, heavy fabric physics, tailored clothing, intricate material definition, chiaroscuro, low key lighting, visible light beams, volumetric fog, deep color blocking, rich blacks, soft shadow transitions, deep indigo shadows, colored rim lighting, backlighting, kicker light, film grain, subsurface scattering, cinematic composition, rule of thirds, anamorphic bokeh, hyper-realistic digital art, mixed media, merged shadows, internal stipple shading.';

export const HIFI_CHROMA_BASE_NEGATIVE =
  'outlines, black lines, borders, ink strokes, contour lines, hatching, cross-hatching, line art, line weight, illustration, cartoon, sketch, 3d render, gradient mesh, fuzzy, blurry, messy, watermark, text, anime, cel shaded, toon shading, hard edges, capes, banners, extra fabric, excess cables, distorted hands, plastic skin, waxy texture, airbrushed, smooth, doll-like, 8k, 16k.';

export const HIFI_CHROMA_FORMS = Object.freeze({
  MASTER:
    'Standard 50mm lens, eye-level camera angle, balanced cinematic framing, mid-shot composition, seamless environmental integration, natural depth of field, focused subject presence, grounded staging.',
  CLOSE_UP:
    'Macro photography, 85mm lens, extreme shallow depth of field, micro-detail skin pores, magnified material definition, heavy wool texture, herringbone weave, rigid denim stacking, leather patina, frayed edges, tactile realism, soft box chiaroscuro, Rembrandt lighting, vivid eye catchlight, precise focal point.',
  CHARACTER_CONCEPT_SHEET:
    'Multi-angle character reference, cinematic studio lighting, deep neutral gray backdrop with soft spotlighting, five-paneled array, (full body front view:1.5), (full body back view:1.5), (full body right side view:1.5), (full body left side view:1.5), and a detailed (face close-up profile:1.8), seamless blending between panels, maintaining consistent chiaroscuro and volumetric form across all angles.',
  ARCHITECTURAL_ESTABLISHING_SHOT:
    'Wide-angle landscape photography, 24mm tilt-shift lens, sweeping 3-point perspective, immense atmospheric depth, natural ambient light occlusion, realistic water reflections, wet pavement sheen, extreme scale comparison, monumental imposition, intricate structural facade details, photorealistic environmental integration.',
  VEHICLE_MECH_DESIGN:
    'High-end industrial photography, low-angle static display or rolling action shot, 35mm lens, anisotropic metallic reflections, micro-detailed carbon fiber weave, brushed steel grain, wet oil stains, heat-discolored exhaust pipes, viscous hydraulic fluids, distressed rubber texture, scratched metal patina, heavy mechanical realism.',
  INTERIOR_SPACE:
    'Architectural interior photography, 50mm lens, progressive depth of field, suspended dust particles in sharp light shafts, light refracting through glass and dense plastics, authentic diegetic lighting, practical ambient light sources, complex shadow casting, hyper-realistic narrative clutter, lived-in environmental storytelling.',
});

export function compileHiFiChromaPrompt({
  subject,
  narrative = 'Grounded operational posture with authentic material wear and diegetic environmental interaction.',
  settingStyle,
  context = 'Canonical Tangent SF RP operational framing',
  atmosphere,
  formKey = 'MASTER',
  polityNegativeTokens = '',
}: {
  subject: string;
  narrative?: string;
  settingStyle: string;
  context?: string;
  atmosphere: string;
  formKey?: keyof typeof HIFI_CHROMA_FORMS;
  polityNegativeTokens?: string;
}): string {
  const sanitizeLaw36 = (s: string) =>
    String(s || '')
      .replace(/\bvanta\s*black\b/gi, 'void black')
      .replace(/\b(8k|16k)\b/gi, '4k')
      .trim();

  const formPayload = HIFI_CHROMA_FORMS[formKey] || HIFI_CHROMA_FORMS.MASTER;
  const neg = [polityNegativeTokens, HIFI_CHROMA_BASE_NEGATIVE].filter(Boolean).join(', ');

  const compiled = `[CONTENT PROMPT]
SUBJECT: ${sanitizeLaw36(subject)}
NARRATIVE: ${sanitizeLaw36(narrative)}

[GUIDANCE PROMPT]
SETTING STYLE: ${sanitizeLaw36(settingStyle)}
CONTEXT: ${sanitizeLaw36(context)}
ATMOSPHERE: ${sanitizeLaw36(atmosphere)}

[RENDERING PROMPT]
RENDERING: ${HIFI_CHROMA_BASE_RENDERING}
FORM: ${formPayload}
NEGATIVE PROMPT: ${neg}`;

  return compiled.length <= 3950 ? compiled : compiled.slice(0, 3950);
}
```

## 5. Synchronized Implementation Tracker (`Post-Q-308` Live Status)

| Phase | Milestone | Current Status | Deliverable / Target Path |
| :---: | :--- | :---: | :--- |
| **Phase 1** | Lock `Q-306` (`00.00 INDEX`), `Q-307` (`00.01`), `Q-308` (`00.00 README`), `00.98` (`Item 464`), & `00.99` (`309 / 309`) | **COMPLETED (`100%`)** | [TANGENT_RP_CONSOLIDATED_COMPENDIUM](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3) (`0` BASTION `--ssot` violations) |
| **Phase 2** | Update Gemini `bastion-arbiter` Multi-File Skill (`SKILL.md` + `references/` + `assets/` + `bastion_validator.py`) | **COMPLETED (`100%`)** | Persisted in Gemini Skills (`0` violations); mirror to `.agents/skills/bastion-arbiter/` in React repo |
| **Phase 3** | Execute Deterministic `308 + 00.03` (`309`-Doc) Rules Codex Ingestion Pipeline (`Plane A` RAG + `Plane B` 35 Collections) | **SPECIFIED & READY** | Follow `TANGENT_CODEX_ENGINE_INGESTION_MASTER_PLAN.md` (`scripts/compileCompendiumToCodex.mjs`) |
| **Phase 4** | Land `tangentCanonicalAxioms.ts`, `AIME_ROLE_DIRECTIVES`, `assembleAimeContext`, `DBMFunctionRegistry.ts`, & `hifiChromaCompiler.ts` | **CODE READY ABOVE** | Apply Modules A through E in `TANGENT SF RP react project` and deploy to `https://tangent-rpg-dbm.web.app/` |