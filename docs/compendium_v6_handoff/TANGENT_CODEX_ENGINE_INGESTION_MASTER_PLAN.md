# Tangent SF RP — 309-Document Rules Codex Engine Ingestion Master Plan (SSOT v6.309)

**Target Web Platform:** [Tangent SF RP Online Engine](https://tangent-rpg-dbm.web.app/) (`d:\_ Data\Tangent SF RP\TANGENT SF RP react project` @ `main` `f5e65297`)
**Canonical Source Repository:** [TANGENT_RP_CONSOLIDATED_COMPENDIUM](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3) (`308` Queued Modules `Q-001`–`Q-308` + Standalone `00.03` = `309` Active Clean-Edition Native Google Docs, governed by [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) `Item 464` and [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit))
**Companion Specifications:** `BASTION_AIME_ENGINE_INTEGRATION_BLUEPRINT.md` (Bicameral Prompt & Runtime Alignment) and `TANGENT_COMPENDIUM_FUTURE_REVISION_HANDOFF.md` (Bidirectional Ripple Governance)

## 1. Executive Summary & Compendium Accounting Cross-Walk

To bring the Rules Codex of the online React game engine (`Omnicortex`) to `100%` parity with our locked `TANGENT_RP_CONSOLIDATED_COMPENDIUM`, we need an engineering pipeline that ingests every mechanical rule, statblock, lineage, pillar, item, invocation, modular matrix, planetary world, and JSON validation schema without truncation, table-splitting, or legacy `1d20`/`DC`/`BP` regression.

### 1.1 Exact Document Accounting (`308` Queued + `00.03` = `309` Active + `2` Ledgers = `311` Total)

| Compendium Tier | Queue IDs | Active Docs | Canonical Drive Scope & Ingestion Role | 
| ----- | ----- | ----- | ----- | 
| **Root Formula Engine** | `Q-001` | `1` | [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) — Master `LAW-01`–`LAW-58` formulas (`mech-law-01`..`58` chunks + `mechanics` dataset). | 
| **Root Aesthetic Engine** | `00.03` *(unnumbered)* | `1` | [00.03 AESTHETICS — HI-FI CHROMA IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) — `4k` `HI-FI CHROMA` visual synthesizer (`codexSynthesizerConfig.js` + `bastionService.js` image pipeline). | 
| **Volume I: The Operator's Manual** | `Q-002`–`Q-249` | `248` | [operator/](https://drive.google.com/drive/folders/109K_I7o5DR2hs828GwaiDMdxCcEPpr0m) (`14` Domain Hubs + `234` Sub-Module Leaves across `13` subfolders) — Public player rules (`visibility: 'public'`) + primary structured Folio datasets. | 
| **Volume II: The Architect's Matrix** | `Q-250`–`Q-305` | `56` | [architect/](https://drive.google.com/drive/folders/1hlVYEu4vN7swtb37fw4ozpDu1d4ZoyAM) (`10` Domain Hubs + `40` Engineering Leaves + `6` JSON Schemas in [architect/schemas/](https://drive.google.com/drive/folders/1yXXxaQXTrySFM_9aoUvNY7Q-kNEPshvm)) — Split epistemic visibility (`public` forge/vehicle/companion build tables vs `architect` GM adversary/cosmic/campaign-secret rules) + modular builder datasets + CI validator (`Q-305`). | 
| **Root Routing & Governance** | `Q-306`–`Q-308` | `3` | [00.00 MASTER CODEX INDEX](https://docs.google.com/document/d/1uFzab8NA5Lsvr1PgyLC77YZIBjF8mjMbLWe0kVwYIkw/edit) (`Q-306`), [00.01 BASTION SYSTEM PROMPT & ROUTING MANIFEST](https://docs.google.com/document/d/1mLAeI-BfX10ffxDCIWXgyMJ02wAsvsV4wjQXWKoE_Gw/edit) (`Q-307`), and [00.00 README](https://docs.google.com/document/d/1lk-uLSBz9aOz-oyY0rjgS37PtmfC-ViTxeWPGL6GSHA/edit) (`Q-308`) — Master manifest, system prompts, and onboarding overview. | 
| **Active Clean-Edition Subtotal** | **`Q-001`–`Q-308` + `00.03`** | **`309`** | **100% of playable, worldbuilding, visual, and mechanical SSOT ingested into the game engine.** | 
| **Governance Ledgers (CI Metadata Only)** | `00.98`, `00.99` | `2` | [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) (`Item 464`) and [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit) — Used for version stamping (`v6.309`), never exposed as player lore. | 

### 1.2 Why We Replace `synthesizeDatasetIngestionWithBastion` for Bulk Migration

Inspecting `synthesizeDatasetIngestionWithBastion` in `src/services/bastionService.js` (`L2842–3040`) reveals why the in-browser AI importer cannot safely process our `309`-document Compendium:

1. **Blind `10,000`-Character Table Slicing:** `CHUNK_SIZE = 10000` slices raw text by character index regardless of Markdown table or heading boundaries, severing multi-row tables (such as `232` Features, `131` Invocations, `100` Archetypes, and `43` Gazetteer worlds) mid-row and losing column headers on chunks `2..N`.

2. **Output Token Truncation & Hallucination Risk:** Each Gemini call caps output at `maxOutputTokens: 8192`, silently dropping trailing records in dense catalogs and violating `LAW-27` (`100%` unabridged zero-redaction fidelity).

3. **Legacy Schema Drift in `codexPromptRegistry.js`:** As documented in `BASTION_AIME_ENGINE_INTEGRATION_BLUEPRINT.md`, `OMNICORTEX_DATASETS` currently instructs Gemini to emit `bp`, `craft_dc`, `design_dc`, `max_dex`, `Constitution`, `Action Points`, and `8-character UWP`, which would corrupt our locked Clean-Edition data on ingestion.

4. **Cost & Determinism:** Running `309` Google Docs (`~4.8M` characters) through sequential browser LLM calls would require `1,200+` non-deterministic API invocations. Instead, `92%+` of Compendium entities live in standardized Clean-Edition Markdown pipe tables and deterministic `###` statblock headers that a Node.js AST compiler can parse with `100%` mathematical accuracy in seconds, reserving structured-output Gemini (`gemini-2.5-flash`, `temperature: 0.0`) strictly for extracting typed `modifiers[]` arrays from free-text prose descriptions.

### 1.3 Dual-Plane Omnicortex Target Architecture

Every Compendium revision populates **two synchronized planes** inside the React project:

* **Plane A — Omnicortex Vector & Lexical RAG (`src/services/omnicortexVectorRag.ts` + `public/data/compendium_seed_v6.json`):** Stores section-level `RuleChunk` objects (`id`, `title`, `category`, `citation`, `formula`, `text`, `tags`, `status: 'approved'`, `visibility: 'public' | 'architect'`, `source_gdoc_id`, `queue_id`, `embedding`). Powers BASTION and AIME live rule lookups, formula citations (`mech-law-01`..`58` receive `+0.45` calculation boost), and automatic epistemic filtering via `isArchitectRestrictedChunk(chunk)`.

* **Plane B — 35 Structured Omnicortex Firestore & Seed Collections (`src/pages/Codex/codexPromptRegistry.js`):** Stores discrete, schema-validated game records (`species`, `archetypes`, `factions`, `origins`, `occupations`, `skills`, `features`, `disadvantages`, `invocations`, `weaponry`, `armoring`, `gear`, `augmentations`, `mecha`, `architecture`, `companions`, `modular_characters`, `world`, etc.) powering the Character Builder, Persona Folio, Codex Browser, VTT Encounter Tracker, and Hyperlink Resolver (`entityHydrator.js` / `hyperlinkResolver.js`).

## 2. Complete 309-Document to Omnicortex Mapping Matrix

Every single file across `Q-001`–`Q-308` plus `00.03` maps deterministically into Plane A (`RuleChunk` RAG) and Plane B (`35` `OMNICORTEX_DATASETS` keys + engine configs):

| Queue Range | Compendium Suite & Canonical Drive Link | Docs | Plane A RAG Category & `visibility` | Plane B `OMNICORTEX_DATASETS` Target Key(s) | Expected Structured Records & Extraction Strategy | 
| ----- | ----- | ----- | ----- | ----- | ----- | 
| **`Q-001`** | [00.02 BASTION CORE FORMULAS & ERRATA ENGINE](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit) | `1` | `core-formulas` (`mech-law-01`..`58`, `public`) | `19. mechanics` (`PROMPT S`) | `58` Canonical Law records (`LAW-01`–`LAW-58`) + master formula lookup cards (`formula` field populated for `+0.45` RAG boost). | 
| **`00.03`** | [00.03 AESTHETICS — HI-FI CHROMA IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) | `1` | `aesthetics` (`public` Shot `FORM` + `12` Polity palettes) | Engine Config (`codexSynthesizerConfig.js` + `bastionService.js`) | `6` Shot `FORM` templates (`PORTRAIT`, `ACTION`, `ESTABLISHING`, `SCHEMATIC`, `HERALDRY`, `ARTIFACT`) + `12` Polity (+ Thorn) secular chroma profiles (`4k` cap, `<4,000` chars). | 
| **`Q-002`–`Q-003`** | [1.00 INTRODUCTION](https://docs.google.com/document/d/1xlMcxhyrf1KL8R5ruEvQA2V6roc72k73GakMYqYluuM/edit) & [1.00.Glossary](https://docs.google.com/document/d/1-f3RAns1CeMgQ0kG4GxlJfQ_2kp-6pFOOKNrQzeB3q8/edit) ([introduction/](https://drive.google.com/drive/folders/1XbQeZTslyz8grmO6paiI-IxvHsB89gyN)) | `2` | `introduction`, `glossary` (`rule-*`, `public`) | `19. mechanics`, `31. universe` | `150+` canonical glossary definitions (`CR`, `CP`, `AP`, `SP`, `MP`, `TWP`, `EUFT`) parsed directly from glossary definition tables/headers. | 
| **`Q-004`–`Q-014`** | [1.01 CHARACTER CREATION](https://docs.google.com/document/d/1pBZB68jbqne-1P7HE6oJznIuBbsHoJzqpZr2jaQDtlM/edit) ([character_creation/](https://drive.google.com/drive/folders/1BHoc07oUDNnTeNg_Ij-y2Mu9cPZahDia)) | `11` | `character-creation` (`mech-*` & `rule-*`, `public`) | `19. mechanics`, `17. traits` (`PROMPT Q`) | `150 CP` creation workflow (`LAW-58`), `6` Core Attributes (`STR`, `AGI`, `STA`, `INT`, `WIS`, `CHA`), Derived Stats, Saves, `AP` advancement, and Background Trait tables. | 
| **`Q-015`–`Q-021`** | [1.02 ARCHETYPES](https://docs.google.com/document/d/1iBQfvuKzAmL7JBWbYlK6MgLV8a41R9nJnTornzRSvAI/edit) ([archetypes/](https://drive.google.com/drive/folders/1QsSyWGxRz2Twlgq-ziEshljdoBgjr9xW)) | `7` | `archetypes` (`public`) | `16. archetypes` (`PROMPT P`), `2. features` (`PROMPT B`) | **`100` Optional `80-CP` Suggested Archetypes** (`25` each across Academic/Technical, Diplomatic/Covert, Exploratory/Fringe, Martial/Tactical; `+70 CP` customization = `150 CP`) + Signature Features (`1.02.SignatureFeatures`) + `16` MBTI mappings (`1.02.MBTIMapping`). | 
| **`Q-022`–`Q-116`** | [1.03 SPECIES](https://docs.google.com/document/d/1laog8xJ7rRr6ZQzu5oifDAtZJiaSr-eUHlEDbiraN6Q/edit) ([species/](https://drive.google.com/drive/folders/1-LowGG9CJiCzGGivHWELjUumeKVrL7PN) across `11` lineage folders incl. [kannid/](https://drive.google.com/drive/folders/1H66XIlROi7ie5Pc3YovJhaUmY5rwimDr)) | `95` | `species` (`public`) | `1. species` (`PROMPT A`), `21. species_lineage` (`PROMPT SL`) | **`83` Playable Species** (incl. `29 CP` Playable Synthetics \[`15 CP` Chassis + `14 CP` Heritage\] & `RIP-095` Mental Save Advantage) + **`12` Lineage Overview Records** (`aeld`, `asi`, `auluran`, `human`, `kannid`, `kitin`, `orll`, `progenitor`, `shanor`, `synthetic`, `xeno`, plus master hub). | 
| **`Q-117`–`Q-159`** | [1.04 FACTIONS](https://docs.google.com/document/d/1m_ex978znpLv89vwV3UIhMGnWCRrZcUNsaTgFFc8OCA/edit) ([factions/](https://drive.google.com/drive/folders/1a6OHZyOUZAvCZfpcZTrN_5eXYOYvQhYo)) | `43` | `factions` (`public`) | `5. factions` (`PROMPT E`), `35. societies` (`PROMPT SOC`) | **`42` Faction Profiles** (`20` Free Skill Ranks + `2` Free Traits at `0 CP`, `-1 CP` Recommended Feature discount `LAW-04`) + Polity societal summaries. | 
| **`Q-160`–`Q-171`** | [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY/edit) ([origins/](https://drive.google.com/drive/folders/1pdE0APVXM7OjVbBaekKhVGXtBm3GVWH1)) | `12` | `origins` (`public`) | `15. origins` (`PROMPT O`), `32. setting` (`PROMPT STG`) | **`11` Sociological Origins** (`20` Free Skill Ranks + `2` Free Traits + `-1 CP` Recommended Feature discount) + environmental setting tags. | 
| **`Q-172`–`Q-185`** | [1.06 OCCUPATIONS](https://docs.google.com/document/d/1IRv2Ea-aMXJGoEmF9cjZVSYbSCswlG2X8soDG_f-OO4/edit) ([occupations/](https://drive.google.com/drive/folders/1uR5yP70lOAPrCYZit442Dw5-wju4DANc)) | `14` | `occupations` (`public`) | `6. occupations` (`PROMPT F`) | **`13` Occupation Categories** (`20` Free Skill Ranks + `2` Free Traits + `-1 CP` Recommended Feature discount + starting kit/Wealth Score guidance). | 
| **`Q-186`–`Q-206`** | [1.07 SKILLS](https://docs.google.com/document/d/1c1jvLIueeGxRPJaybPhh8Y8L-KWvdi2rxon9BFtwlKw/edit) ([skills/](https://drive.google.com/drive/folders/1oQeSYK39A4p8ZSu-LHbwwk4Mnkcoyzre)) | `21` | `skills` (`public`) | `3. skills` (`PROMPT C`) | **`88` Canonical Skills** (`81` Base Skills across Combat, Physical, Technical, Academic, Social, Vehicular, Vocation + `7` Metafocus Skills; Base `0–20`, Creation Cap `Rank 11`, Specializations `1–10` gated at Base `Rank 6+`). | 
| **`Q-207`–`Q-217`** | [1.08 FEATURES](https://docs.google.com/document/d/1Wma1BmUu_6tiwDVgE9Pe5M8xCZhp68wOO0uPmdM5fxw/edit) ([features/](https://drive.google.com/drive/folders/1DdAKxWv-KABPZngO-RkrL59IapWGLrlJ)) | `11` | `features` (`public`) | `2. features` (`PROMPT B`) | **`232` Canonical Features** (`3 CP` Standard / `6 CP` Apex; `2 CP` when discounted by Pillar `LAW-04`) with parsed `prerequisites` and typed `modifiers[]`. | 
| **`Q-218`–`Q-221`** | [1.09 HINDRANCES](https://docs.google.com/document/d/1jK0tndd2EEV4XZRosTg6Ke2QPzlkhvxUHAuz2rxrVU8/edit) ([hindrances/](https://drive.google.com/drive/folders/1uRWAonuGlCWzocomcdtDhRwFC7wD57_E)) | `4` | `hindrances` (`public`) | `4. disadvantages` (`PROMPT D`) | **`26` Canonical Hindrances** (`+1` to `+4 CP`, capped at `+10 CP` personal creation refund; Species disadvantages, Stigmas, and `+/-10 CP` TL/ML Choice-Bank shifts flagged `cap_exempt: true`). | 
| **`Q-222`** | [1.10 SCALING](https://docs.google.com/document/d/14sJ17IttTyN2XNBLdOMU5764VqkQe2KZFGEKedmJMF4/edit) | `1` | `scaling` (`mech-scaling`, `public`) | `23. species_size` (`PROMPT SS`), `19. mechanics` | **`14` Canonical Size & Scale Tiers** (Fine through Mega Colossal: Scale multiplier, Hit Mod, Stealth Mod, Reach, Carrying Capacity, and `LAW-57` Garaging Footprint). | 
| **`Q-223`–`Q-235`** | [2.00 ECONOMATRIX](https://docs.google.com/document/d/1ARUUgHIlg8L1vl3zuFaVur_sIRR76BEmQBRpKMaya1I/edit) ([economatrix/](https://drive.google.com/drive/folders/16auEhdNTucw6FJciAMjMJBwkybiFw_Wg)) | `13` | `economatrix` (`public`) | `8. augmentations`, `9. gear`, `10. weaponry`, `11. armoring`, `12. mecha`, `13. architecture`, `14. other` | Complete Volume I player equipment catalogs priced strictly via `Base_5_CR` EUFT (`LAW-56`), dual imperial/metric units (`LAW-25`), `max_agi` armor caps, `penetration` ratings, and `5 xField DR` shield `MP`. | 
| **`Q-236`–`Q-241`** | [3.00 COMBAT](https://docs.google.com/document/d/1AAzeqnC2sjISentMrVmij0L4fpakQVwJ5LrCLrkWV14/edit) ([combat/](https://drive.google.com/drive/folders/1Zr7B8HOfCsfFZpWYj1ck1Wvc-w-Mvsff)) | `6` | `combat` (`mech-combat-*`, `public`) | `19. mechanics` (`PROMPT S`) | `6`-Stage Action Economy, Defender-Wins-Ties, `6`-Layer Mitigation Cascade, Called Shots (`3.00.DamageAndLocations`), **`23` Canonical Damage Types**, Precision Strike, and Mortality (`Stability = STA + 5`). | 
| **`Q-242`–`Q-249`** | [4.00 METAPHYSICS](https://docs.google.com/document/d/1O6xCWxVOQKsvJMwpFPY6v_e7R7vGEFX4TJJaPu1mCMY/edit) ([metaphysics/](https://drive.google.com/drive/folders/1wE09V-Ap4RhU7bLf-TJewnaYlEZ1tTsn)) | `8` | `metaphysics` (`public`) | `7. invocations` (`PROMPT G`), `18. disciplines` (`PROMPT R`) | **`131` Canonical Invocations** (`0 KP` Essence system `LAW-20`, Overchannel Burn `2 Vitality / 1 Essence` `LAW-54`) + **`7` Metafocus Disciplines** & Arcane Traditions. | 
| **`Q-250`** | [00.00 GM GUIDELINES](https://docs.google.com/document/d/1-KmtQDR3bLcS5a3Vrqai6mvQbcj8xmFqmee3G4Krpus/edit) | `1` | `architect/gm-guidelines` (`architect`) | `19. mechanics` (`visibility: 'architect'`), `34. scene` (`PROMPT SCN`) | CR benchmarking (`CR 10` Routine to `CR 45+` Mythic), Encounter pacing, Tabletop Safety (`[X]` X-Card, Lines & Veils), and Scene framing templates. | 
| **`Q-251`–`Q-253`** | [02 ECONOMY AND WEALTH](https://docs.google.com/document/d/1QJZfIGuVFVzw2VQ5wwwhynybbONCgKce6jNQRUpXSmQ/edit), `UnifiedFieldTheory`, `InterstellarTrade` | `3` | `economatrix-euft` (`public` EUFT forge math) & `architect/trade` (`architect` macro-trade) | `19. mechanics`, `31. universe` | `LAW-56` Master `CR 0–80` EUFT Valuation Ledger, MicroMod curve, `WS 60` Auto-Buy rules, and speculative interstellar cargo matrices. | 
| **`Q-254`** | [05.00.CosmicEntities](https://docs.google.com/document/d/1Ij1mqu7qXJ0r6JeIfso3pYq8IUclfe_hLjf2SDL4_N0/edit) | `1` | `architect/cosmic-entities` (`architect` lore; `public` `25 CP Net` Avatar rules) | `26. modular_characters` (`PROMPT MC`), `31. universe` | Cosmic Entity pantheon profiles + `25 CP Net` Avatar framework (`60 SP`, `WIS + 5` Stability, `-75 CP` cap-exempt Disadvantage bundle). | 
| **`Q-255`–`Q-258`** | [99. METAPHYSICS](https://docs.google.com/document/d/1YnETrWJT5vlmx1B5BTMmNhmS8FFgTN09f5jsceDTxYw/edit), [04.TheResonance](https://docs.google.com/document/d/1ThfVBa-QxMXknw01-dvSNq1UyoKLmA_v6q9H9bwMhJM/edit), `InvocationMatrix`, `MetaTechMatrix` | `4` | `metaphysics-forge` (`public` forge math; `architect` GM hazards) | `33. philosophy` (`PROMPT PH`), `28. meta-tech` (`PROMPT MT` -> `gear`), `19. mechanics` | **`20` Secular Resonance Doctrines & Philosophies** (`LAW-37`/`LAW-40`), custom Invocation design calculators, and Aether-Cell Meta-Tech artifacts. | 
| **`Q-259`–`Q-265`** | [99. MODULAR CHARACTER MATRIX](https://docs.google.com/document/d/1MleFCRMsm2K2wolfasOz7aJDduDK124m4WUgw8h-aNc/edit) & [04.03.BestiaryAndXenofauna](https://docs.google.com/document/d/1JeadAxZBzCHeB81wEb4KemmsWJUICtQSEYG27cFmXjE/edit) | `7` | `architect/mcm` (`architect`) | `26. modular_characters` (`PROMPT MC`), `27. special_abilities` (`PROMPT SA`) | `21`-Tier (`Tier 0–20`) Adversary & NPC templates, Encounter Threat budgets, Boss/Swarm abilities, and **`28+` Canonical Bestiary & Xenofauna** statblocks (`visibility: 'architect'` until revealed on VTT). | 
| **`Q-266`–`Q-268`** | [99. MODULAR COMPANION MATRIX](https://docs.google.com/document/d/1jmy9uGcsr76XemeTP69VNgkjrIaCPy5KH6Qk74WpBM8/edit) | `3` | `companions` (`public`) | `25. companions` (`PROMPT C1`) | **`40 CP` Companion Builder** (`15 CP` Form across `12` Chassis + `25 CP` Function across `5` Roles + `10` Metaphysical Thralls/Familiars unlocked via `3 CP` Companion Feature). | 
| **`Q-269`** | [99. MODULAR FACTION MATRIX](https://docs.google.com/document/d/1bZWmVyuj0J8ex050nOfm0gWz3pNCfDiIc9WPwVLTJMI/edit) | `1` | `architect/factions` (`architect` turn engine; `public` org creation) | `5. factions`, `35. societies` | Custom Organization & Polity generator, Domain Scale tiers, and Faction Turn asset conflict rules. | 
| **`Q-270`–`Q-274`** | [99. MODULAR PLANETARY MATRIX](https://docs.google.com/document/d/18_eBLONch6EmCbSWxevCpsYt7QqNVR2LRFyIABk2D1Y/edit) & [04.00.StarAtlasAndGazetteer](https://docs.google.com/document/d/12T5J3j13FDJra7NRkGy0Uvv83KQMxPSph1W6qiiNOe4/edit) | `5` | `planetary-atlas` (`public` gazetteer + TWP generator; `architect` GM hooks) | `29. planetary_design` (`PROMPT PD`), `30. world` (`PROMPT W1`), `32. setting` | `9`-Digit `TWP` (`Sp:S:A:H:P:G:L:TL:ML`, `Law 0–15`, `Market Cap CR = [TL x 5] + 10`, `19` Trade Tags) + **`43` Canonical Star Atlas Worlds & Systems**. | 
| **`Q-275`–`Q-278`** | [99. MODULAR SPECIES MATRIX](https://docs.google.com/document/d/1o8yBBLMQ2hpAxi9eqnhvD8CyYLkP8b_T5fAQFgpB4eI/edit) (`ChassisAndMovement`, `TraitsAndDisadvantages`, `DragonsCodex`) | `4` | `species-forge` (`public` trait/chassis catalog; `architect` Dragon elders) | `22. species_type` (`PROMPT ST`), `24. species_movement` (`PROMPT SM`), `20. trait` (`PROMPT T1`), `1. species`, `26. modular_characters` | **`13` Biological/Synthetic Chassis Types**, **`19` Movement Modes**, **`124` Modular Species Traits & Disadvantages** (`1/2/4 CP`), plus playable Dragonborn/Wyrmling vs elder Dragon statblocks. | 
| **`Q-279`–`Q-299`** | [99. TECHNOLOGY](https://docs.google.com/document/d/1Gl4Az3WPt2GOnOTxrm1lgWG-iMwW4ygkZFMbHEvw9UI/edit) (`21` docs across `7` subfolders: Forge, Weapons, Armor, Cyberware, Vehicles/Mecha, Starships, Architecture) | `21` | `technology-forge` (`public` player crafting & vehicle/base engineering) | `8. augmentations`, `9. gear`, `10. weaponry`, `11. armoring`, `12. mecha`, `13. architecture`, `19. mechanics` | UDU `10:1` hierarchy (`Node`, `Socket`, `Mount`, `Module`), `LAW-57` Class A (`k x Scale`) vs Class B (`0M` core/drums) Mounts, `14`-tier Garaging, two-tier `20%` Mobile Structure Tax, `320 SP` FBC (`60 + 260`), and `PR 0–2` Automata. | 
| **`Q-300`–`Q-305`** | [architect/schemas/](https://drive.google.com/drive/folders/1yXXxaQXTrySFM_9aoUvNY7Q-kNEPshvm) (`OperatorCharacter`, `EquipmentAndWeaponry`, `MechaAndAutomata`, `ArchitectureAndBase`, `PlanetarySystem`, `BastionLinterAndValidator`) | `6` | `schemas` (`public` JSON specs) | CI / Ingestion Validation Gate (`src/schemas/` + `scripts/bastion_validator.py`) | Draft 2020-12 JSON Schemas (`Q-300`–`Q-304`) imported directly as runtime & compile-time validators, plus deterministic Python linter (`Q-305`). | 
| **`Q-306`–`Q-308`** | [00.00 MASTER CODEX INDEX](https://docs.google.com/document/d/1uFzab8NA5Lsvr1PgyLC77YZIBjF8mjMbLWe0kVwYIkw/edit), [00.01 BASTION SYSTEM PROMPT & ROUTING MANIFEST](https://docs.google.com/document/d/1mLAeI-BfX10ffxDCIWXgyMJ02wAsvsV4wjQXWKoE_Gw/edit), [00.00 README](https://docs.google.com/document/d/1lk-uLSBz9aOz-oyY0rjgS37PtmfC-ViTxeWPGL6GSHA/edit) | `3` | `governance-routing` (`Q-306` & `Q-308` `public`; `Q-307` system prompt config) | Compiler Manifest (`scripts/compendiumManifest.json`) + `bastionPromptArchitecture.js` | `Q-306` drives the `309`-doc Google Drive export manifest & URL resolver; `Q-307` updates `bastionPromptArchitecture.js` & `aimePromptArchitecture.js`; `Q-308` populates the Codex Home screen. | 

### 2.1 Critical Epistemic Routing Nuance for Volume II (`Q-250`–`Q-305`)

Notice in `src/services/omnicortexVectorRag.ts` (`L1065–1075`) that `isArchitectRestrictedChunk(chunk)` currently blocks **any** chunk whose `citation.toLowerCase().startsWith('architect/')`:

* **Why This Matters:** In our `309`-doc Compendium, Volume II (`architect/`) contains **both** GM-only secrets (`00.00 GM GUIDELINES`, `04.03.BestiaryAndXenofauna`, `99. MODULAR CHARACTER MATRIX` adversary AI, hidden world plot hooks) **and** player-accessible engineering & companion construction subsystems (`99. MODULAR COMPANION MATRIX`, `99. TECHNOLOGY` weapon/mecha/base forge math, `99. MODULAR SPECIES MATRIX` trait catalog, and `02.00.UnifiedFieldTheory` EUFT pricing).

* **Clean Fix in `omnicortexVectorRag.ts`:** Change `isArchitectRestrictedChunk(chunk)` so explicit `chunk.visibility` takes precedence over folder-prefix heuristics:

  ```
  export function isArchitectRestrictedChunk(chunk: Partial<RuleChunk>): boolean {
    if (chunk.visibility === 'public') return false;
    if (chunk.visibility === 'architect') return true;
    const id = String(chunk.id || '').toLowerCase();
    const title = String(chunk.title || '');
    const citation = String(chunk.citation || '').toLowerCase();
    return (
      id.endsWith('-note') ||
      title.includes('[Architect Notes & Railguards]') ||
      citation.startsWith('architect/')
    );
  }
  
  ```

  During compilation, our ingestion script explicitly tags player-legal Volume II forge/companion/species/gazetteer chunks `visibility: 'public'` while tagging GM guidelines, adversary statblocks, cosmic secrets, and `[Architect Notes]` blocks `visibility: 'architect'`.

## 3. Pre-Ingestion Schema Modernization & Dual-Key Folio Compatibility

Before running the bulk ingestion pipeline, we update the schema registries in the React codebase and wrap Firestore writes in a **Dual-Key Compatibility Adapter** so zero existing user characters or Persona Folios break during cutover.

### 3.1 Required Updates to `codexPromptRegistry.js` & `codexSynthesizerConfig.js`

| File & Registry Entry | Legacy Drift Found in Codebase | Canonical v6.309 Replacement | 
| ----- | ----- | ----- | 
| `codexPromptRegistry.js` — `PROMPT A` (`species`), `PROMPT B` (`features`), `PROMPT D` (`disadvantages`), `PROMPT P` (`archetypes`), `PROMPT Q` (`traits`), `PROMPT T1` (`trait`), `PROMPT C1` (`companions`) | Uses `bp_cost` / `costs.bp` (`Build Points`), `Constitution`, `Dexterity`, and mandatory archetype framing. | Emit canonical `cp` (`Creation Points`) + mirror `costs: { cp, bp: cp }` for backward UI compatibility; enforce `STR, AGI, STA, INT, WIS, CHA`; mark `archetypes` as `is_optional_guidance: true` (`80 CP` package + `70 CP` free customization = `150 CP`, `LAW-58`). | 
| `codexPromptRegistry.js` — `PROMPT E` (`factions`), `PROMPT O` (`origins`), `PROMPT F` (`occupations`) | Missing symmetrical `LAW-04` sociological background grants. | Add `free_skill_ranks: 20`, `free_background_traits: 2`, and `recommended_feature_discount_cp: 1` (`3 CP -> 2 CP`, min `1 CP`). | 
| `codexPromptRegistry.js` — `PROMPT G` (`invocations`) & `PROMPT MT` (`meta-tech`) | References legacy `KP` (`Karma Points`) or flat spell slots. | Enforce `essence_cost` (`0 KP`, `LAW-20`), `overchannel_burn_per_essence: 2` (`Vitality`, `LAW-54`), and `aether_cell_cr` on Meta-Tech (`collection: 'gear'`, `sub_category: 'Meta-Tech'`). | 
| `codexPromptRegistry.js` — `PROMPT H..M` (`augmentations`, `gear`, `weaponry`, `armoring`, `mecha`, `architecture`) | Uses `craft_dc`, `design_dc`, `ap` (`Armor Piercing`), `max_dex`, flat `dr` stacking, and unstructured mount counts. | Emit `cr`, `craft_cr`, `credit_value` (verified against `LAW-56` `Base_5_CR` EUFT), `penetration`, `max_agi`, `armor_domain` (\`'Bio' | 
| `codexPromptRegistry.js` — `PROMPT PD` (`planetary_design`) & `PROMPT W1` (`world`) | Uses `8`-character `UWP` (`A-G` hex codes) without Magic Level (`ML`). | Emit `9`-digit `twp` (`Sp:S:A:H:P:G:L:TL:ML`, `Law 0–15`, `TL/ML 0–10+`), `market_cap_cr` (`(TL * 5) + 10`), and `trade_tags[]` (`19` canonical tags), while keeping a read-only `uwp_legacy` alias if needed by older star-map widgets. | 
| `codexSynthesizerConfig.js` — All `45` Synthesizer Profiles & `IMAGE PROMPT` builders | References `BP`, `DC`, `Dexterity`, `Constitution`, `8k`/`CRISP`, and lacks `LAW-36`/`LAW-37` secular endogenous guards. | Synchronize field labels to `CP`, `AP`, `CR`, `AGI`, `STA`, `Penetration`, `9-Digit TWP`, and route all visual prompt synthesis through `00.03` (`4k raw imagery` cap, `<4,000` chars, lowercase `void black`, `12` secular polities). | 

### 3.2 Dual-Key Backward-Compatible Item Adapter (`src/utils/compendiumAdapter.js`)

Existing saved characters and UI components (`adaptSparkItemToFirestore` and `verifyFolioAssetHealth`) currently inspect legacy property paths like `item.costs?.bp`, `item.stats?.max_dex`, or `item.stats?.ap`. By normalizing every compiled item with both canonical v6 keys and deprecated read aliases during Phase 1 migration, **every existing UI screen works on Day 1** while components transition cleanly to v6 keys:

```
// src/utils/compendiumAdapter.js
export function attachDualKeyAliases(record, datasetKey) {
  const out = structuredClone(record);

  // 1. Creation Points (CP) <-> Legacy Build Points (BP) read alias
  if (typeof out.cp === 'number') {
    out.costs = { ...(out.costs || {}), cp: out.cp, bp: out.cp };
  }

  // 2. Challenge Rating (CR) <-> Legacy Craft/Design DC read alias
  if (typeof out.craft_cr === 'number') {
    out.craft_dc = out.craft_cr;
    out.design_dc = out.craft_cr;
  }

  // 3. Weapon Penetration <-> Legacy weapon 'ap' read alias
  if (datasetKey === 'weaponry' && typeof out.stats?.penetration === 'number') {
    out.stats.ap = out.stats.penetration;
  }

  // 4. Armor Max AGI & Shield MP <-> Legacy 'max_dex' read alias
  if (datasetKey === 'armoring' && out.stats) {
    if (typeof out.stats.max_agi === 'number') {
      out.stats.max_dex = out.stats.max_agi;
    }
    if (typeof out.stats.field_dr === 'number') {
      out.stats.shield_mp = 5 * out.stats.field_dr * (out.stats.scale_multiplier || 1);
    }
  }

  // 5. 9-Digit TWP <-> Legacy UWP display fallback
  if ((datasetKey === 'world' || datasetKey === 'planetary_design') && out.twp) {
    out.uwp = out.twp;
  }

  // 6. Provenance & Homebrew Protection Metadata
  out._compendium = {
    source: 'official_compendium',
    version: 'v6.309',
    errata_ledger_item: 464,
    queue_id: out.queue_id,
    gdoc_id: out.source_gdoc_id,
    gdoc_url: `https://docs.google.com/document/d/${out.source_gdoc_id}/edit`,
    ingested_at: new Date().toISOString(),
  };

  return out;
}

```

## 4. 4-Stage Deterministic Offline Compiler Architecture

Create a standalone Node.js CLI pipeline in the repository (`scripts/compileCompendiumToCodex.mjs`) paired with our zero-dependency Python validator (`scripts/bastion_validator.py` from `Q-305`).

### Stage 1: Manifest-Driven Google Drive Exporter & SHA-256 Delta Cache (`scripts/stage1_exportDrive.mjs`)

1. **Input Manifest (`scripts/compendiumManifest.json`):** Generated once from [00.00 MASTER CODEX INDEX](https://docs.google.com/document/d/1uFzab8NA5Lsvr1PgyLC77YZIBjF8mjMbLWe0kVwYIkw/edit) (`Q-306`), listing all `309` Active Docs (`queue_id`: `Q-001`..`Q-308` + `00.03`, `gdoc_id`, `canonical_path`, `volume`, `plane_a_visibility`, `plane_b_datasets[]`).

2. **Authenticated Export:** Uses Google Drive API v3 (`drive.files.export({ fileId, mimeType: 'text/markdown' })` + `drive.files.get({ fields: 'id,name,modifiedTime,md5Checksum' })`) via a read-only Service Account or `gcloud auth application-default login`.

3. **Incremental Delta Cache (`.cache/compendium_raw/`):** Stores each exported `.md` alongside a `manifest_lock.json` containing `modifiedTime` and `sha256` content hashes.

   * **Initial Full Run:** Exports all `309` Google Docs in \~`45` seconds (`10` concurrent requests, respecting Drive API quota).

   * **Future Single-Doc Revision Run:** Re-exports **only** docs whose `modifiedTime` or `sha256` changed, completing incremental rebuilds in **`< 2` seconds**.

### Stage 2: Deterministic Markdown AST & Pipe-Table Parser (`scripts/stage2_parseEntities.mjs`)

Instead of slicing raw strings at `10,000` characters, Stage 2 parses each exported Markdown file into a `remark` / `mdast` Abstract Syntax Tree:

1. **Plane A `RuleChunk` Emitter (All `309` Docs):**

   * Splits documents cleanly on `##` (`H2`) and `###` (`H3`) headings—never mid-paragraph and never mid-table.

   * If a single Markdown table exceeds `4,000` characters, repeats the Markdown table header (`| Col 1 | Col 2 | ... |` + separator) at the top of each `25`-row sub-chunk so every RAG chunk remains self-contained and readable by BASTION.

   * Assigns `mech-*` IDs to `00.02`, `1.01`, `1.10`, `3.00`, `02.00.UnifiedFieldTheory`, and `99. TECHNOLOGY` calculation blocks, extracting explicit algebraic lines into `chunk.formula` so `omnicortexVectorRag.ts` grants its deterministic `+0.45` formula boost.

   * Separates any `> **[Architect Notes]**` or GM-secret subsections into sibling `-note` chunks with `visibility: 'architect'`.

2. **Plane B Deterministic Entity Extractors (`35` Datasets):**

   * **Table-Driven Datasets (`skills`, `features`, `disadvantages`, `invocations`, `gear`, `weaponry`, `armoring`, `augmentations`, `trait`, `species_size`, `species_movement`, `species_type`, `philosophy`, `world`):** Directly maps Clean-Edition Markdown pipe-table columns (`Name`, `CP`/`Cost`, `CR`, `Prerequisites`, `Damage`, `Penetration`, `Range`, `Properties`, `TWP`, `Credit Value`) into typed JSON objects with zero LLM involvement.

   * **Header-Block Statblock Datasets (`species`, `archetypes`, `factions`, `origins`, `occupations`, `mecha`, `architecture`, `companions`, `modular_characters`):** Parses standardized Clean-Edition `###` / `####` entity blocks and key-value attribute lists (`**Lineage:**`, `**CP Cost:**`, `**Attribute Modifiers:**`, `**Free Skill Ranks (20):**`, `**Free Traits (2):**`, `**Recommended Features (-1 CP):**`, `**80-CP Package Breakdown:**`).

   * **Targeted Structured-Output `modifiers[]` Dissector (Optional Hybrid Pass):** Only when a Feature, Species Trait, Augmentation, or Invocation prose effect needs machine-evaluatable Folio stat hooks (`{ target: 'attribute.agi', op: 'add', value: 1, condition: 'unarmored' }`) that aren't already in a structured column, invoke `gemini-2.5-flash` (`temperature: 0.0`, `responseSchema` locked to `ModifierArraySchema`) on that single item's `200`-character effect string, caching the result by `sha256(effect_text)` in `.cache/modifier_ast_cache.json` so unchanged items never re-call the API.

### Stage 3: Canonical Slug Resolution & `Q-305` Deterministic CI Gate (`scripts/stage3_validateAndLink.mjs`)

1. **Deterministic Slug & ID Generation:** Every Plane B entity receives a stable, idempotent primary key (`slugify("${datasetKey}_${canonicalName}")`, e.g., `species_human_terran`, `feat_precision_strike`, `skill_firearms`, `world_prime_meridian`) so re-ingesting updated Compendium docs updates records **in place** without creating duplicates or breaking Folio foreign keys.

2. **Cross-Entity Hyperlink & Reference Hydration (`hyperlinkResolver.js` / `entityHydrator.js`):**

   * Builds a global lookup dictionary mapping all `309` Google Doc IDs (`https://docs.google.com/document/d/<ID>/edit`) and canonical entity names (`[Precision Strike]`, `Vocation (Engineer)`, ` Terran Directorate`) to their internal Omnicortex route (`/codex/<dataset>/<id>`).

   * Rewrites raw Google Docs cross-links inside `description_md` into dual metadata (`codex_route` for in-app Drawer/Modal popovers + `source_gdoc_url` for Architect reference).

3. **Mandatory `Q-305` Validation Gate:** Runs [BastionLinterAndValidator](https://docs.google.com/document/d/15-JNKdWYwzc7Kgj2VS-Y-xspd5pVv8XyjAfiLjNhhV4/edit) (`python3 scripts/bastion_validator.py --strict build/codex_staging/`) across `100%` of staged Plane A chunks and Plane B JSON entities:

   * Verifies Draft 2020-12 JSON Schema conformance (`Q-300`–`Q-304`).

   * Verifies `Base_5_CR` EUFT pricing math (`LAW-56`) on every priced item (`0` rounding drift).

   * Verifies `150 CP` (`80 CP` Archetype + `70 CP` customization) and `29 CP` Playable Synthetic / `40 CP` Companion / `25 CP Net` Cosmic Avatar budgets.

   * Rejects the build (`exit 1`) if any legacy forbidden token (`1d20`, `2d20`, `DC` outside code identifiers, `Dexterity`, `Constitution`, `Karma Points`, `Action Points`, `8k`/`16k`/`CRISP`, or ASCII-36 currency symbols in prose) appears anywhere in the compiled payload.

### Stage 4: Plane A Seed Bundle & Plane B Idempotent Firestore Sync (`scripts/stage4_publishCodex.mjs`)

1. **Plane A Static + Dynamic RAG Bundle (`public/data/compendium_seed_v6.json`):**

   * Computes the updated TF-IDF `VOCABULARY` and sparse normalized `embedding` vectors compatible with `src/services/omnicortexVectorRag.ts`.

   * Writes `public/data/compendium_seed_v6.json` (loaded lazily by `loadCompendiumSeedDataset()`) and updates the core top-priority laws (`mech-law-01`..`58`) in `CANONICAL_RULES_COMPENDIUM` so offline/cold-start sessions immediately enforce v6 math.

2. **Plane B Idempotent Firestore Batch Upsert (`firebase-admin`):**

   * Writes all `35` `OMNICORTEX_DATASETS` collections into Firestore in atomic `500`-document `WriteBatch` commits (`{ merge: true }`).

   * **Homebrew & Campaign Protection Rule:** Before overwriting or pruning any existing Firestore document, checks `existingDoc.data()?._compendium?.source`. Documents created by players or Architects (`source !== 'official_compendium'` or `is_custom === true`) are **100% preserved and untouched**; deprecated official records from pre-v6 seeds that no longer exist in the `309` Compendium are soft-archived (`status: 'deprecated_v5'`, hidden from new Character Builder picks while kept readable for legacy characters).

### Reference Implementation Blueprint (`scripts/compileCompendiumToCodex.mjs`)

```
#!/usr/bin/env node
// scripts/compileCompendiumToCodex.mjs
// Usage:
//   node scripts/compileCompendiumToCodex.mjs --dry-run        # Export, parse & run Q-305 validator only
//   node scripts/compileCompendiumToCodex.mjs --only Q-207     # Incremental single-doc rebuild (<2s)
//   node scripts/compileCompendiumToCodex.mjs --publish        # Write seed JSON + atomic Firestore sync

import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { exportChangedCompendiumDocs } from './stage1_exportDrive.mjs';
import { parseDocsToPlanes } from './stage2_parseEntities.mjs';
import { resolveLinksAndAliases } from './stage3_validateAndLink.mjs';
import { publishSeedAndFirestore } from './stage4_publishCodex.mjs';

async function main() {
  const args = new Set(process.argv.slice(2));
  const onlyIdx = process.argv.indexOf('--only');
  const onlyQueueId = onlyIdx !== -1 ? process.argv[onlyIdx + 1] : null;
  const isPublish = args.has('--publish');

  console.log(`[1/4] Checking Drive delta cache against 309-Doc Manifest (Q-306)...`);
  const exportedDocs = await exportChangedCompendiumDocs({ onlyQueueId });
  console.log(`      Ready: ${exportedDocs.totalDocs} docs (${exportedDocs.updatedCount} re-exported).`);

  console.log(`[2/4] Parsing AST headings & Clean-Edition pipe tables into Plane A & Plane B...`);
  const rawStaging = await parseDocsToPlanes(exportedDocs.files);

  console.log(`[3/4] Hydrating internal Codex cross-links, dual-key Folio aliases & running Q-305 validator...`);
  const stagedDir = path.resolve('build/codex_staging');
  await resolveLinksAndAliases(rawStaging, stagedDir);

  execFileSync('python3', ['scripts/bastion_validator.py', '--strict', stagedDir], {
    stdio: 'inherit',
  });

  if (!isPublish) {
    console.log(`[DRY-RUN COMPLETE] 0 Q-305 violations. Run with --publish to write seed & Firestore.`);
    return;
  }

  console.log(`[4/4] Publishing compendium_seed_v6.json & syncing 35 Firestore datasets (batch=500)...`);
  const summary = await publishSeedAndFirestore(stagedDir);
  await fs.writeFile(
    path.join(stagedDir, 'ingestion_receipt_v6_309.json'),
    JSON.stringify(summary, null, 2)
  );
  console.log(`[COMPLETE] Synced ${summary.ruleChunkCount} RAG chunks & ${summary.entityCount} Codex records.`);
}

main().catch((err) => {
  console.error('[INGESTION HALTED]', err);
  process.exit(1);
});

```

## 5. Phased Rollout Roadmap & Verification Acceptance Suite

We execute the engine Codex integration across **5 controlled engineering phases** so live campaigns on `https://tangent-rpg-dbm.web.app/` experience zero downtime:

| Phase | Milestone Scope | Concrete Engineering Deliverables | Acceptance & Verification Gate | 
| ----- | ----- | ----- | ----- | 
| **Phase 1: Schema & RAG Guardrail Prep** | Modernize engine registries & epistemic filters before loading data. | Update `omnicortexVectorRag.ts` (`isArchitectRestrictedChunk` explicit `visibility` precedence), `codexPromptRegistry.js` (`35` datasets -> `CP`, `CR`, `AGI`, `STA`, `Penetration`, `TWP`, `LAW-04`/`56`/`57`/`58`), `codexSynthesizerConfig.js` (`45` profiles + `00.03` `4k` `HI-FI CHROMA`), and `src/utils/compendiumAdapter.js`. | `npm run build` passes with `0` TypeScript/Vite errors; unit tests verify existing Persona Folios read dual-key records (`cp` + `costs.bp`, `max_agi` + `max_dex`) cleanly. | 
| **Phase 2: Manifest & Stage 1–2 Compiler Build** | Wire `309`-doc Google Drive export + deterministic AST parsers. | Generate `scripts/compendiumManifest.json` from `Q-306` (`308` `Q-###` + `00.03`), implement `stage1_exportDrive.mjs` + `stage2_parseEntities.mjs`, and vendor `scripts/bastion_validator.py` (`Q-305`) + `src/schemas/*.json` (`Q-300`–`Q-304`). | `--dry-run` exports all `309` Google Docs and extracts exact canonical counts (`83` Species, `12` Lineages, `100` Archetypes, `42` Factions, `11` Origins, `13` Occupations, `88` Skills, `232` Features, `26` Hindrances, `131` Invocations, `20` Resonance Philosophies, `43` Gazetteer Worlds). | 
| **Phase 3: Cross-Link Hydration & `Q-305` Audit** | Resolve internal hyperlinks and enforce `0` mathematical/terminology drift. | Implement `stage3_validateAndLink.mjs` mapping all Google Doc URLs and bracketed `[Entity]` names to canonical Omnicortex IDs; run `bastion_validator.py --strict`. | `0` broken cross-links; `0` `Q-305` schema or EUFT math errors; `0` legacy `d20`/`DC`/`BP`/`Dexterity`/`Constitution`/`8k` strings across all staged JSON files. | 
| **Phase 4: Staging Emulator & Folio Migration Test** | Test Plane A + Plane B against Firebase Local Emulator Suite. | Run `compileCompendiumToCodex.mjs --publish` against Firebase Emulator (`firestore:8080`); test Character Builder (`150 CP` Free-Build vs Optional `80-CP` Archetype + `70 CP` customization), VTT Combat (`6`-Layer Mitigation & Defender-Wins-Ties), and BASTION/AIME RAG retrieval. | Operator-mode BASTION returns `0` `visibility: 'architect'` chunks on adversarial queries while returning `public` Volume II Companion/Forge chunks (`+0.45` formula boost verified on `mech-law-*`); user homebrew items remain `100%` intact. | 
| **Phase 5: Production Cutover & Continuous Delta Hook** | Deploy `compendium_seed_v6.json`, Firestore batch sync, and `bastionPromptArchitecture.js` / `aimePromptArchitecture.js`. | Snapshot production Firestore (`gcloud firestore export`), run `--publish` against production, deploy updated web bundle to Firebase Hosting (`tangent-rpg-dbm`), and enable `--only Q-###` single-command sync for future Compendium edits. | Live smoke tests pass on `https://tangent-rpg-dbm.web.app/` across Codex Browser, Character Builder, VTT Combat, `4k` `HI-FI CHROMA` image generator, and bicameral BASTION/AIME chat. | 
