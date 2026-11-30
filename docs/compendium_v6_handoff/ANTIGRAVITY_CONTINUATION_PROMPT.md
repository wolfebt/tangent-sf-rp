# Antigravity Continuation Kickoff — Tangent SF RP Engine & 309-Doc Codex Sync (`SSOT v6.309`)

**Workspace Root:** `d:\_ Data\Tangent SF RP\TANGENT SF RP react project` (`main` @ `f5e65297`+, deployed to [https://tangent-rpg-dbm.web.app/](https://tangent-rpg-dbm.web.app/))
**Canonical Google Drive SSOT:** [TANGENT_RP_CONSOLIDATED_COMPENDIUM](https://drive.google.com/drive/folders/1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3) (`308` Queued Modules `Q-001`–`Q-308` + Standalone [00.03 AESTHETICS — HI-FI CHROMA IMAGE PROMPT ENGINE](https://docs.google.com/document/d/1ZuRsdYdxH0oFXR5A2gQ4IYqWJoHAvczmoVt4gmItVUo/edit) = `309` Active Clean-Edition Google Docs, locked through [00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit) `Item 464` and [00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER](https://docs.google.com/document/d/15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM/edit))

## 1. Unzip Layout (Zero-Clobber Drop-In for the React Repo)

Extracting `TANGENT_ANTIGRAVITY_CONTINUATION_KIT.zip` directly into `d:\_ Data\Tangent SF RP\TANGENT SF RP react project` populates two clean, non-destructive folders:

| Relative Repo Path | Purpose in Antigravity |
| :--- | :--- |
| `.agent/skills/bastion-arbiter/SKILL.md` | Portable local Antigravity skill enforcing `LAW-01`–`LAW-58`, Co-Architect (`"we"`) vs Operator (`"you"`) epistemic firewalls, and strict Missing-Data Halt rules. |
| `.agent/skills/bastion-arbiter/scripts/bastion_validator.py` | Zero-dependency deterministic Python linter, Draft 2020-12 JSON Schema validator, EUFT (`Base_5_CR`) calculator, and Cross-Domain Diminishing Returns Armor calculator (`Q-305`). |
| `.agent/skills/bastion-arbiter/assets/schemas.json` | Canonical JSON validation schemas (`Q-300`–`Q-304`: `OperatorCharacter`, `EquipmentAndWeaponry`, `MechaAndAutomata`, `ArchitectureAndBase`, `PlanetarySystem`). |
| `.agent/skills/bastion-arbiter/assets/canonical_exemplars.json` | Verified v6 statblock exemplars (`0` validator errors) for unit tests and parser fixtures. |
| `.agent/skills/bastion-arbiter/references/core-formulas.md` | Condensed `00.02` (`Q-001`) mathematical reference (`LAW-01`–`LAW-58`). |
| `.agent/skills/bastion-arbiter/references/drive-routing-and-crisp.md` | Complete Google Drive folder/Doc ID routing map + `00.03` `4k` `HI-FI CHROMA` engine templates (`6` Shot `FORM`s & `12` Secular Polities + Thorn). |
| `docs/compendium_v6_handoff/BASTION_AIME_ENGINE_INTEGRATION_BLUEPRINT.md` | Complete bicameral prompt, tool-gating, RAG boost, and UI errata specification (`20` codebase drift fixes across `bastionPromptArchitecture.js`, `aimePromptArchitecture.js`, `bastionService.js`, `omnicortexVectorRag.ts`, and `codexPromptRegistry.js`). |
| `docs/compendium_v6_handoff/TANGENT_CODEX_ENGINE_INGESTION_MASTER_PLAN.md` | Complete `309`-Doc -> Plane A (`omnicortexVectorRag.ts`) + Plane B (`35` `OMNICORTEX_DATASETS`) deterministic AST compiler & Firestore migration plan. |
| `docs/compendium_v6_handoff/TANGENT_COMPENDIUM_FUTURE_REVISION_HANDOFF.md` | Bidirectional upstream/lateral/downstream ripple matrix & revision playbooks whenever any rule or Google Doc changes later. |
| `docs/compendium_v6_handoff/TANGENT_COMPENDIUM_100PCT_COMPLETION_CERTIFICATE.md` | Official `309 / 309` Compendium sign-off ledger and pinned `LAW-01`–`LAW-58` summary. |

## 2. Ready-to-Paste Antigravity Kickoff Prompt

Copy and paste the prompt block below into your new Antigravity session inside `d:\_ Data\Tangent SF RP\TANGENT SF RP react project`:

```markdown
Load our local skill at `.agent/skills/bastion-arbiter/SKILL.md` and read these three specifications in `docs/compendium_v6_handoff/` before proposing or editing any code:
1. `docs/compendium_v6_handoff/BASTION_AIME_ENGINE_INTEGRATION_BLUEPRINT.md`
2. `docs/compendium_v6_handoff/TANGENT_CODEX_ENGINE_INGESTION_MASTER_PLAN.md`
3. `docs/compendium_v6_handoff/TANGENT_COMPENDIUM_FUTURE_REVISION_HANDOFF.md`

Context:
- We have locked 100% of `TANGENT_RP_CONSOLIDATED_COMPENDIUM` (`308` queued modules `Q-001`–`Q-308` + standalone `00.03` = `309` Active Clean-Edition Google Docs, synced through `00.98` `Item 464` and `00.99`).
- Communicate with us in partnered Co-Architect voice (`"we"`, `"us"`, `"our"`), enforce `LAW-01` through `LAW-58` (`2d10 vs CR`, Defender wins opposed ties, `150 CP` via Optional `80-CP` Archetype Guidance + `70 CP` customization or `150 CP` Free-Build, `Award Points [AP]`, `6` Free Background Traits & `-1 CP` Recommended Feature discount, `STR/AGI/STA/INT/WIS/CHA`, `30 Vit / 30 HP` or `60 SP` [`320 SP` FBC] unscaled by `STA`, `6`-Layer Mitigation with Shield `MP = 5 x Field DR` and Cross-Domain Diminishing Returns Armor DR, `Base_5_CR` EUFT `CR 0–80`, `LAW-57` Class A/B Mounts, `9`-Digit `TWP`, and `4k` `HI-FI CHROMA` visual synthesis), and never regress to legacy `1d20`, `DC`, `BP`, `Dexterity`, `Constitution`, `Karma Points`, `Action Points`, `UWP`, or `8k`/`CRISP`.

Execution Plan — Let's begin with Phase 1 (Registry, Prompt & RAG Guardrail Modernization):
1. Inspect the live versions of:
   - `src/services/omnicortexVectorRag.ts`
   - `src/services/bastionPromptArchitecture.js`
   - `src/services/aimePromptArchitecture.js`
   - `src/services/bastionService.js`
   - `src/pages/Codex/codexPromptRegistry.js`
   - `src/pages/Codex/codexSynthesizerConfig.js`
2. Present a concise file-by-file diff plan for Phase 1 covering:
   - Explicit `chunk.visibility` precedence in `isArchitectRestrictedChunk()` so player-legal Volume II forge/companion/species/gazetteer chunks (`visibility: 'public'`) resolve cleanly while GM adversary/secret chunks (`visibility: 'architect'`) stay sealed.
   - Symmetric Co-Architect (`"we"`) vs Operator (`"you"`) epistemic & tool-gating rules + `LAW-01`–`LAW-58` physics across `bastionPromptArchitecture.js` and `aimePromptArchitecture.js`, plus wiring `00.03` (`4k raw imagery`, `<4,000` chars, lowercase `void black`, `12` secular polities) into the image prompt builder.
   - Updating all `35` `OMNICORTEX_DATASETS` in `codexPromptRegistry.js` and `45` profiles in `codexSynthesizerConfig.js` to canonical v6 keys (`cp`, `cr`, `craft_cr`, `penetration`, `max_agi`, `shield_mp`, `twp`) paired with `src/utils/compendiumAdapter.js` dual-key backward-compatible aliases (`costs.bp`, `craft_dc`, weapon `ap`, `max_dex`, `uwp`) so existing Persona Folios do not break.
3. Verify `npm run build` and run `python .agent/skills/bastion-arbiter/scripts/bastion_validator.py .agent/skills/bastion-arbiter/assets/canonical_exemplars.json` (`0` violations) before we proceed to Phase 2 (`scripts/compileCompendiumToCodex.mjs` 309-doc AST compiler).
```

## 3. Quick CLI Sanity Commands Inside Antigravity

Once unzipped into the React project root, Antigravity can verify the deterministic math and schema engine immediately from PowerShell or Bash:

```powershell
# 1. Verify all 8 canonical v6 statblock exemplars pass Draft 2020-12 & math validation (0 violations)
python .agent/skills/bastion-arbiter/scripts/bastion_validator.py .agent/skills/bastion-arbiter/assets/canonical_exemplars.json

# 2. Spot-check Base_5_CR EUFT valuation & Wealth Score Auto-Buy math (LAW-56)
python .agent/skills/bastion-arbiter/scripts/bastion_validator.py --calc-euft 22 --ws 15

# 3. Spot-check Cross-Domain Diminishing Returns Armor DR & STA Toughness (LAW-53)
python .agent/skills/bastion-arbiter/scripts/bastion_validator.py --calc-armor 18,8,4 --pen 5 --sta 3 --raw 30
```
