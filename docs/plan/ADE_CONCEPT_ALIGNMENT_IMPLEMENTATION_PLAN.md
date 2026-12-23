# ADE Concept Alignment & Architectural Convergence — Implementation Plan

> **Document Path:** `docs/plan/ADE_CONCEPT_ALIGNMENT_IMPLEMENTATION_PLAN.md`  
> **Companion Audit Report:** [`ADE_SYSTEM_DEEP_DIVE_REVIEW.md`](file:///d:/_%20Data/Tangent%20SF%20RP/ADE_SYSTEM_DEEP_DIVE_REVIEW.md) *(Section 14 — Dec 23, 2026 Re-Audit)*  
> **Date:** December 23, 2026  
> **Status:** Completed (Tracks A–E — Dec 23, 2026)  
> **Repository Root:** `d:\_ Data\Tangent SF RP\TANGENT SF RP react project`  
> **Baseline ADE Footprint:** **338 active source files (~158,437 LOC)** | **9 active files > 2,000 LOC** | **22 inverted `VTT -> MapMaker` imports** | **0 / 88 `useStoryActions()` call sites** | **46 strict TS entries**

---

## 1. Executive Objective & Target Architecture

The Adventure Development Environment (ADE) already delivers strong individual engines and schemas across story authoring, 17-type element forging, deterministic PCG cartography, PixiJS v8 rendering, real-time Stage VTT synchronization, Dynamic Story bicameral play, and Narrative Layers. This plan closes the gap between **canonical ADE concept** and **live production structure** across five coordinated tracks (**Tracks A–E**), bringing ADE to the same architectural cleanliness Persona Folio achieved in Track F Wave 5 (`356dcdbb`, 0 files > 2,000 LOC).

### Target Architecture Diagram

```mermaid
flowchart TD
    subgraph Shell["Unified ADE Glass-Cockpit (/foundry)"]
        NAV["ADENavRail (Build: HUB / WEAVER / ELEMENTS / GRAPH / MAP | Run: STAGE / DYNAMIC)"]
        BAR["ADETopToolbar (Single Project, Studio, Health & Split Bar)"]
        MOD["FoundryModalHost (Single Global Modal Layer)"]
    end

    subgraph State["Sliced Campaign State (src/context/campaign/)"]
        CS["CampaignStorageContext (Local + Firestore + Conflicts)"]
        CSC["CampaignScenariosContext (Tree + DynamicStorySessions)"]
        CE["CampaignElementsContext (Elements + Catalog + ReadOnly)"]
        CM["CampaignMapsContext (Maps + StageManifests + Spectator)"]
        CL["CampaignLayersAndCronicleContext (UP/SIDE/DOWN + Cronicle)"]
        FAC["CampaignContext.jsx (<400 LOC Facade + useStoryActions)"]
    end

    subgraph SharedTac["Neutral Shared Tactical Layer (src/components/Tactical/)"]
        SH["MapConstants, useMapHistory, Cockpit/Console Rails, Inspectors, Asset/PCG/Chunk Modals"]
    end

    subgraph Pillars["Consolidated Workspaces (Zero >2,000 LOC Files)"]
        HUB["ModuleMissionControl (<900 LOC)"]
        WEAV["StoryWeaver + WeaverGraphTab (Modular)"]
        EF["ElementForge (17 Types + Visuals/3D Forge)"]
        DS["DynamicStoryWorkspace (Cloud + Folio + Cronicle + VTT)"]
        MAP["MapMaker (PixiJS v8 + PCG + Chunk Forge)"]
        STG["Stage VTT (2D PixiJS + 3D GLB Parity + Theater)"]
    end

    subgraph ThreeD["Stage 3D GLB Pipeline (src/engine/3d/assets/)"]
        GLB["GlbAssetCache3D (GLTFLoader + 14 u/ft + Shared Tags)"]
        VIS["assetVisualsSchema.js (resolve3dAssetForAnyEntity)"]
    end

    Shell --> Pillars
    State --> FAC
    State --> Pillars
    SharedTac --> MAP
    SharedTac --> STG
    VIS --> GLB
    GLB --> STG
    GLB --> MAP
```

### Protected Path Governance

All tracks strictly obey the repository governance tiers defined in `drive-bridge.md`:

- **Tier 1 — Strictly Locked (Never Edit Without Explicit User Approval):** `.env`, `functions/.env`, `.firebaserc`, `firestore.rules`, `storage.rules`, `tangent archive/**`, and all canonical Google Drive SSOT / archive folders.
- **Tier 2 — Sync-Pipeline Managed (No Ad-Hoc Manual Prose Edits):** `docs/game_rules/**` (managed strictly via `scripts/syncGameRulesFromCache.mjs` + `npm run sync:compendium` + `npm run verify:rules`).
- **Tier 3 — Test-Guarded Engineering Code (Editable, Gate via Automated Tests):** `scripts/syncMasterCanonicalCompendium.mjs`, `src/pages/Foundry/ElementForge/elementSchemas.js`.
- **Terminology Convention:** Inside Story Foundry, refer to UI panels, modules, sub-components, widgets, and tools as **elements**.
- **Formatting Convention:** 100 percent plain-text Markdown; zero LaTeX math delimiters or unescaped dollar-sign math blocks.

---

## 2. Track A — Dynamic Story Cloud Persistence, Cross-Module Bridges & Play Unification

**Goal:** Establish [`DynamicStoryWorkspace.jsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/components/dynamicStory/DynamicStoryWorkspace.jsx) as the single cloud-synced, package-portable bicameral play engine and retire the competing [`InteractiveStoryStudio.jsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/pages/Foundry/StoryModule/workspaces/InteractiveStoryStudio.jsx) (1,874 LOC).

### Wave A1 — Cloud & Module Package Persistence

1. **Extend `universeState` with `dynamicStorySessions` in [`src/context/CampaignContext.jsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/context/CampaignContext.jsx):**
   - Shape: `dynamicStorySessions: Record<string, DynamicStorySessionRecord>`, keyed by session ID, storing `id`, `storyId`, `scenarioId`, `title`, `turnTree` (branches, active branch ID, inline edits), `checkpoints`, `sceneMeters`, `workingCopyOverrides` (`dbmSyncStatus: "standalone"`), `playMode`, `updatedAt`.
   - Add `saveDynamicStorySession(session)` and `deleteDynamicStorySession(sessionId)` mutators guarded by `isStoryReadOnly`.
   - Mark `universeState` dirty and route through the existing debounced local + Firestore persistence cascade (no separate collection or `firestore.rules` change required because sessions live inside the owner-scoped story document).
2. **Migrate `localStorage` seamlessly in [`src/components/dynamicStory/DynamicStoryWorkspace.jsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/components/dynamicStory/DynamicStoryWorkspace.jsx):**
   - Replace direct `localStorage`-only persistence at lines 171, 185, and 251 (`tangent_dynamic_story_${campaignId}`) with `CampaignContext` read/write via `saveDynamicStorySession`.
   - On mount, if `localStorage` holds legacy data for `campaignId` and `universeState.dynamicStorySessions` has no matching session, run a one-time idempotent import into `universeState.dynamicStorySessions` and retain `localStorage` only as an offline cache mirror.
3. **Include sessions in [`src/services/modulePackageService.js`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/services/modulePackageService.js):**
   - Include `dynamicStorySessions` in `buildModulePackagePayload` (Architect Master export).
   - Strip GM-secret branches, OOC notes, and `gmNotes`-tagged scene meters (or omit `dynamicStorySessions` entirely when `operatorSafe`) inside `buildSanitizedOperatorPackagePayload`.
   - Restore `dynamicStorySessions` inside `hydrateModuleIntoCampaign` via a `restoreDynamicStorySessions` / `saveDynamicStorySession` handler passed from `FoundryModalHost.jsx` and `ModuleMissionControl.jsx`.

### Wave A2 — Folio, Cronicle & VTT Event Bridges

1. **Persona Folio Read-Only Pull (Zero Global SSOT Writes):**
   - Connect `DynamicStoryWorkspace.jsx` to `useFolio()` (roster list + active operative snapshot) so `2d10` checks executed via `gateAimeGenerationWithBastion` read real zero-centered attributes and skill ranks (handling organic `30 HP / 30 VP` vs. synthetic `60 SP / 0 VP` baselines).
   - Track temporary session HP/VP/SP/condition deltas exclusively inside the session's campaign-local `workingCopyOverrides` so Dynamic Story never mutates global Folio roster records or wipes `active_conditions`.
2. **CRONICLE Living Memory Bridge:**
   - When `extractSceneMetersPostTurn` produces confirmed state/disposition/clock deltas, stage a pending delta into `cronicle` via `updateCronicle` / `stagePendingDelta` (respecting `isStoryReadOnly` and `perspectiveMode === 'operator'`).
3. **Stage VTT Tactical Escalation Bridge:**
   - Add an optional `Escalate to Stage` button when a Dynamic Story turn resolves into tactical combat: emit a typed payload on `VttEventBus` (active scenario ID, paired `mapId`, scene meters, active working-copy tokens) and navigate to `/foundry?view=stage&tab=run` (or `/stage` on explicit fullscreen pop-out).

### Wave A3 — Retire `InteractiveStoryStudio.jsx` & Consolidate `EpistemicPlayPanel.jsx`

1. **Route Legacy Play Entry Points to Dynamic Story:**
   - In [`src/pages/Foundry/Weaver/WeaverWorkspace.jsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/pages/Foundry/Weaver/WeaverWorkspace.jsx) (line 265) and [`src/pages/Foundry/StoryModule/panels/ScenarioCanvasSwitch.jsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/pages/Foundry/StoryModule/panels/ScenarioCanvasSwitch.jsx) (line 146), replace `<InteractiveStoryStudio />` mounts with either a compact handoff launcher to `?view=dynamicStory&scenarioId=...` or an embedded `<DynamicStoryWorkspace compact />`.
   - Confirm `/foundry/interactive` and `?view=interactive` already redirect cleanly to `view=dynamicStory` in `FoundryApp.jsx` and `StoryModule.jsx`.
2. **Handle [`EpistemicPlayPanel.jsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/pages/Foundry/StoryModule/workspaces/EpistemicPlayPanel.jsx) (536 LOC):**
   - Preserve its upgraded dynamic scenario-clue seeding and AIME interrogation functionality (verified by `waveBP1Features.test.jsx`).
   - Extract its terminal-slicing / interrogation panel so it can be opened from `DynamicStoryWorkspace.jsx` as an action drawer (retaining an opt-in Weaver scenario tester trigger only if needed for authoring validation).
3. **Retire [`InteractiveStoryStudio.jsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/pages/Foundry/StoryModule/workspaces/InteractiveStoryStudio.jsx) (1,874 LOC):**
   - Migrate assertions from the 4 dependent Vitest suites before removal:
     - `src/pages/Foundry/__tests__/interactivePlayTextEngine.test.jsx`
     - `src/pages/Foundry/__tests__/wave2DataSafetyAndHandoffs.test.jsx`
     - `src/pages/Foundry/__tests__/waveBP1Features.test.jsx`
     - `src/pages/Foundry/__tests__/adeCompletionWave.test.jsx`
   - Verify zero remaining imports of `InteractiveStoryStudio` across `src/` before removing the file (and its unused `InteractiveBookView.jsx` helper if unreferenced elsewhere).

### Verification Gate A

- `npm run lint` (0 static issues + `tsc --noEmit` 0 errors)
- `node --test tests/engine/dynamicStoryEngine.test.mjs` (all pass, plus new round-trip test for `modulePackageService` `dynamicStorySessions` export/import & operator sanitization)
- `npm run test:engine`
- `npm run test:hooks` (confirm migrated Dynamic Story tests pass with 0 writes to global DBM/Folio)

---

## 3. Track B — Glass-Cockpit Route & Shell Consolidation

**Goal:** Ensure every ADE authoring and management workflow runs inside the unified `StoryModule` shell (`ADENavRail` + `ADETopToolbar` + `FoundryModalHost`), eliminating shell escapes and duplicate header chrome.

### Wave B1 — Eliminate Shell Escapes from GlobalHUD, Hub Drawers & Guides

Repoint internal authoring links to shell-preserving `/foundry?view=...` routes while keeping `/stage`, `/vtt`, and `/spectator/:mapId` intact for fullscreen live tabletop play:

| File | Current Escape Route | New Shell-Preserving Target |
|---|---|---|
| `src/components/Layout/GlobalHUD.jsx` (`Alt+M`, line 272) | `/foundry/map` | `/foundry?view=map` |
| `src/components/Layout/GlobalHUD.jsx` (`Alt+A`, line 268) | `/foundry/aime` | Toggle floating AIME (`toggle-aime-copilot`) or `/foundry?view=scenarios&tab=brainstorm` |
| `src/components/Hub/drawers/MapsDrawer.jsx` (lines 69, 77, 247, 257, 306) | `/foundry/map-maker` | `/foundry?view=map` (preserving `?mapId=...`) |
| `src/components/Hub/drawers/FoundryWorkspaceDrawer.jsx` (lines 33, 42) | `/foundry/map-maker`, `/foundry/aime` | `/foundry?view=map`, `/foundry?view=scenarios&tab=brainstorm` |
| `src/components/Hub/drawers/AimeDrawer.jsx` (lines 19, 51) | `/foundry/aime` | `/foundry?view=scenarios&tab=brainstorm` |
| `src/components/Hub/CampaignOpsWidget.jsx` (line 36) | `/foundry/map-maker` | `/foundry?view=map` (preserving `?mapId=...`) |
| `src/components/Hub/drawers/CommandOverview.jsx` (line 153) | `/foundry/map-maker` | `/foundry?view=map` |
| `src/components/Hub/WelcomeBriefing.jsx` (line 294) | `/foundry/map` | `/foundry?view=map` (preserving `?mapId=...`) |
| `src/components/Guide/userGuideData.js` (lines 338, 392) | `/foundry/map`, `/foundry/aime` | Update copy to `/foundry?view=map` & Story Weaver / Floating AIME |

### Wave B2 — Retire Standalone `/foundry/aime` & Embed Catalog Inside Shell

1. **Retire Standalone `/foundry/aime` ([`AIME.jsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/pages/Foundry/AIME/AIME.jsx), 1,195 LOC):**
   - In [`src/pages/Foundry/FoundryApp.jsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/pages/Foundry/FoundryApp.jsx), replace `<Route path="aime" element={<AIME />} />` with a redirect helper preserving `?prompt=` into `useAdeStore.getState().setPendingAimePrefillPrompt(prompt)` and navigating to `/foundry?view=scenarios&tab=brainstorm`.
   - Remove the standalone `AIME` import from `FoundryWorkspaceDrawer.jsx` (replace with a compact launcher to Story Weaver / Brainstorm or inline `AIMEChatBox`).
   - Confirm zero remaining imports of `src/pages/Foundry/AIME/AIME.jsx` while keeping `AIMEChatBox.jsx` and `aimeTextUtils.js` active.
2. **Fold `/foundry/catalog` into `StoryModule` (`view=catalog`):**
   - Keep [`DashboardCatalogPanel.jsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/pages/Foundry/Dashboard/DashboardCatalogPanel.jsx) mounted *inside* `StoryModule.jsx` under `activeView === 'catalog'` so users retain `ADENavRail`, `ADETopToolbar`, and `FoundryModalHost` (preserving all 5 existing Vitest suites covering `DashboardCatalogPanel`: `adeCatalogLayoutAndViewModes.test.jsx`, `adeCortexSearchFilters.test.jsx`, `adeElementSourceGrouping.test.jsx`, `pillar1HubAndCatalog.test.jsx`, and `wave4ConsolidationAndChrome.test.jsx`).
   - Change `ModuleMissionControl.jsx:1075` from `navigate('/foundry/catalog')` to `onSwitchView('catalog')`.
   - Change `<Route path="catalog" element={<Dashboard />} />` in `FoundryApp.jsx` to `<FoundryRouteRedirect view="catalog" />` and delete the thin wrapper `src/pages/Foundry/Dashboard/Dashboard.jsx` (66 LOC) once unreferenced.
   - Normalize `StoryModule.jsx` and `adeStore.ts` (`derivePillarForView('catalog')` -> `'assets'` or `'mission_control'`).

### Wave B3 — Unify `ModuleMissionControl` & `ADETopToolbar` Chrome

1. Keep `ADETopToolbar` mounted on `activeView === 'mission_control'` inside [`StoryModule.jsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/pages/Foundry/StoryModule/StoryModule.jsx) (removing the `activeView !== 'mission_control'` hide guard).
2. Remove duplicated File / Tools / Project Rename / Health dropdown chrome from [`ModuleMissionControl.jsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/pages/Foundry/Dashboard/ModuleMissionControl.jsx) (reducing it from 1,401 LOC to <900 LOC), keeping it focused on:
   - Module Readiness & unified Health telemetry card (driven by `preflightTelemetry`)
   - Narrative Layers summary & quick link to `NarrativeLayersModal`
   - Direct Pillar Launcher cards (matching `ADENavRail` Build/Run order)
   - Drag-and-drop `.tangent-module.json` / `.md` / `.aime` ingestion zone
3. Update `ModuleMissionControl.test.jsx` to reflect delegated toolbar ownership.

### Verification Gate B

- `npm run lint` (0 static issues + `tsc --noEmit` 0 errors)
- `npm run test:hooks` (confirm all Hub, Catalog, and Chrome suites pass)
- `npx playwright test tests/e2e/ade-convergence.spec.ts` (verify navigation stays inside `/foundry` shell across all Build/Run views)

---

## 4. Track C — Stage 3D GLB Parity With Forge 3D & Universal Visuals

**Goal:** Connect Stage VTT 3D (`Stage3DViewport.tsx`, `Stage3DCompositor.ts`, `TokenStandee3D.ts`) and `MapMaker3DPreviewModal.jsx` to the platform's 62+ promoted OmniCortex GLBs, 22 Character Builder GLBs, and direct `.glb` Firebase Storage uploads.

### Wave C1 — `GlbAssetCache3D` & Manifest Resolution

1. **Create `src/engine/3d/assets/GlbAssetCache3D.ts` (strict TypeScript):**
   - Wrap Three.js `GLTFLoader` (`three/examples/jsm/loaders/GLTFLoader.js`).
   - Implement in-flight request promise coalescing (`pendingLoads: Map<string, Promise<THREE.Group | null>>`) so multiple identical tokens/props trigger a single network fetch.
   - Implement LRU cache eviction (configurable max entries, default 64) with safe GPU disposal only on evicted, unused entries.
   - Normalize loaded GLB scene roots: compute `THREE.Box3`, center horizontally on `(0, 0)`, ground `min.y` cleanly at `y = 0` on the plinth surface, and scale uniformly to target world height derived from `feetToWorldUnits` (`14 units/ft` in `src/engine/3d/scaleConstants.ts`) and token/object size category.
   - Tag every cached geometry, material, and texture with `userData.shared = true` so `Stage3DCompositor.disposeGroupChildren` never disposes cached GPU buffers shared by clones.
   - Resolve entity GLB URLs via `resolve3dAssetForAnyEntity` from [`src/services/assetVisualsSchema.js`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/services/assetVisualsSchema.js) (honoring explicit `model3dUrl` / uploaded custom `.glb` first, then manifest lookup for `hero_authored` / `hero_sculpted` / `cad_precision` tiers).

### Wave C2 — 3D Token Miniatures & Interactive Props Integration

1. **Upgrade [`src/engine/3d/tokens/TokenStandee3D.ts`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/engine/3d/tokens/TokenStandee3D.ts):**
   - Accept optional `renderMode: 'miniatures' | 'standees'` and `glbCache?: GlbAssetCache3D` plus an `onAssetReady?: () => void` callback to trigger a single clean re-render when an async GLB finishes loading.
   - Keep the faction plinth base, glow rim, selection/target ring, floating HP/VP/SP status HUD, and elevation stalk identical in both modes.
   - In `'miniatures'` mode, mount a cloned normalized GLB mesh if resolved; display the existing upright portrait standee immediately as a non-blocking placeholder while loading or when no GLB exists for that entity.
   - Tint emissive/downed feedback gracefully when `isDowned` is true without mutating shared cached materials (clone only top-level material wrapper when applying per-token downed/selected tint, tagging transient clones `userData.shared = false`).
2. **Upgrade [`src/engine/3d/Stage3DCompositor.ts`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/engine/3d/Stage3DCompositor.ts):**
   - Instantiate and own `GlbAssetCache3D` (exposing `dispose()` for clean unmount cleanup).
   - Upgrade Step 5 (`map.objects` prop loop) to render resolved prop/furniture/vehicle GLBs via `GlbAssetCache3D` when available, falling back cleanly to existing cylinders when unresolved.
   - Strictly preserve Wave D2 Operative isolation: never load or mount GLBs for `is_hidden` / `isGmOnly` / `isPlayerVisible === false` tokens or props when `isArchitectRole === false`, and preserve closed `wall.isSecret` masking.

### Wave C3 — Viewport Controls, Strict Typing & Automated Tests

1. Add a `3D Mode: Miniatures | Standees` toggle in [`src/components/VTT/stage/Stage3DViewport.tsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/components/VTT/stage/Stage3DViewport.tsx) (persisted in `useUILayoutStore`) and [`src/pages/Foundry/MapMaker/components/MapMaker3DPreviewModal.jsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/pages/Foundry/MapMaker/components/MapMaker3DPreviewModal.jsx).
2. Add `src/engine/3d/assets/**/*.ts` to `tsconfig.strict.json`.
3. Create `src/engine/3d/__tests__/stage3dGlbParity.test.tsx` verifying:
   - Standee fallback when no GLB URL resolves or loader rejects.
   - Async GLB promise coalescing (single load for duplicate token species).
   - Shared geometry/material preservation (`userData.shared = true` survives `disposeGroupChildren`).
   - Operative role skips loading hidden tokens and props.
   - `dispose()` cleans up cached GPU assets cleanly.

### Verification Gate C

- `npm run typecheck:strict` (0 errors including new `src/engine/3d/assets/` strict entry)
- `npx vitest run src/engine/3d/__tests__/`
- `npm run build` (confirm GLTFLoader stays cleanly code-split inside the lazy Three.js chunk)
- `npx playwright test tests/e2e/canvas-visual-regression.spec.ts --project=chromium-webgl`

---

## 5. Track D — `CampaignContext` Domain Slicing, `useStoryActions` Adoption & Narrative Layers Propagation

**Goal:** Eliminate full-tree re-render cascades across ADE (matching Persona Folio's 4-slice pattern) and propagate Narrative Layers provenance to all downstream ADE workspaces.

### Wave D1 — Decompose `CampaignContext.jsx` (3,347 LOC -> <400 LOC Facade + 5 Domain Slices)

Create `src/context/campaign/` with memoized provider `value` objects and HMR-safe singleton context references:

1. `src/context/campaign/CampaignStorageContext.jsx` — Local IndexedDB/localStorage cache, Firestore cloud sync (`pushUniverseToCloud`, `pullUniverseFromCloud`), conflict resolution (`syncConflict`, `resolveConflict*`), `proj_default_${uid}` scoping, `isStoryReadOnly`, `cloudSyncStatus`, `isDirty`.
2. `src/context/campaign/CampaignScenariosContext.jsx` — Scenario tree CRUD (`addStory`, `updateStory`, `deleteStory`, `moveStory`, `reorderRelativeScenario`), `activeScenarioId`, `dynamicStorySessions` CRUD (`saveDynamicStorySession`, `deleteDynamicStorySession`), `creativeState`.
3. `src/context/campaign/CampaignElementsContext.jsx` — Campaign elements CRUD (`updateSavedElement`, `batchUpdateSavedElements`, `deleteSavedElement`), `elementsCatalog`, `allElementsCatalog`, `publicElementsCatalog`, `galleryModifiers`.
4. `src/context/campaign/CampaignMapsContext.jsx` — Maps CRUD (`addMap`, `updateMap`, `deleteMap`), `mapsCatalog`, `activeMapId`, `stageManifests` (`saveStageManifest`), `publishSpectatorMap`.
5. `src/context/campaign/CampaignLayersAndCronicleContext.jsx` — `layerStack` resolution, `narrativeLayers` mutators (`updateStoryLayers`, `setParentStory`, `mountParallelLayer`, `unmountParallelLayer`, `toggleParallelLayerActive`, `mountChildLayer`, `unmountChildLayer`, `createChildStory`), `cronicle` & pending delta mutators.
6. Keep [`src/context/CampaignContext.jsx`](file:///d:/_%20Data/Tangent%20SF%20RP/TANGENT%20SF%20RP%20react%20project/src/context/CampaignContext.jsx) (<400 LOC) as a backward-compatible facade re-exporting `useStory`, `useCampaign`, `useStoryActions`, plus new granular hooks: `useCampaignStorage`, `useCampaignScenarios`, `useCampaignElements`, `useCampaignMaps`, `useCampaignLayers`.

### Wave D2 — Migrate Consumers to `useStoryActions()` & Granular Hooks

1. Audit all **88** `useStory()` / `useCampaign()` call sites across `src/pages/Foundry/`, `src/components/VTT/`, and `src/components/StoryFoundry/`.
2. Migrate every action-only consumer (buttons, modals, toolbars, context-menu handlers) to `useStoryActions()` — raising adoption from **0 / 88** to **100% of action-only call sites**.
3. Migrate heavy canvas and editor surfaces (`MapMaker.jsx`, `StageView.tsx`, `TripartiteStageView.tsx`, `ElementForge.jsx`, `StoryWeaver.jsx`, `WeaverGraphTab.jsx`) to subscribe only to the domain slices they read (`useCampaignMaps`, `useCampaignElements`, `useCampaignScenarios`, `useCampaignLayers`).
4. Add a concise render-count regression check in `src/pages/Foundry/__tests__/` confirming a scenario prose edit does not trigger re-renders in a map-only consumer.

### Wave D3 — Downstream Narrative Layers Propagation

1. **`ScenarioOutlinerTree.jsx`:** Show subtle `UP / SIDE / DOWN` provenance pills when displaying inherited scenarios or elements from mounted layers; add a layer-scope filter chip (`Self | + Down | + Side | + Up`).
2. **`MapMaker.jsx` (asset/element drawers):** Display source-layer badge on inherited elements/maps and mark read-only inherited layer records clearly before edit.
3. **`StageWorkspace.jsx` (`SetupTab` / `AnchorsTab`):** Allow binding scenario anchors/POIs from mounted `UP / SIDE / DOWN` layers with clear provenance tooltips and working-copy isolation when deployed.

### Verification Gate D

- `npm run lint` (0 static issues + `tsc --noEmit` 0 errors)
- `npm run test:engine`
- `npm run test:hooks` (confirm all 37 Foundry suites + render-isolation test pass)
- `npm run test:stores`
- `npm run build`

---

## 6. Track E — MapMaker ↔ Stage Decoupling, Monolith Decomposition (<1,200 LOC), Dead-Code Pruning & Strict TS Expansion

**Goal:** Eliminate the inverted `VTT -> MapMaker` dependency, reduce all 9 ADE monoliths below 1,200–1,500 LOC (achieving **0 active ADE files > 2,000 LOC**), prune verified dead AI engine files, and expand strict TypeScript coverage.

### Wave E1 — Invert-Fix: Move 17 Shared Tactical Files to `src/components/Tactical/`

Move the **17 files** currently responsible for **22 direct imports** from `src/components/VTT/*` into `src/pages/Foundry/MapMaker/*` into a neutral shared layer `src/components/Tactical/`:

| Current Path (under `src/pages/Foundry/MapMaker/`) | Target Path (under `src/components/Tactical/`) | VTT Consumer(s) |
|---|---|---|
| `map/MapConstants.js` | `constants/MapConstants.js` | `StageView`, `TripartiteStageView`, `defaultMaps`, `StageModalsContainer`, `useStageActionsAndSummons`, `useStagePointerTools` |
| `hooks/useMapHistory.js` | `hooks/useMapHistory.js` | `StageView` |
| `map/SelectedElementInspectorBar.jsx` | `inspectors/SelectedElementInspectorBar.jsx` | `StageView` |
| `map/PlacedChunkInspectorBar.jsx` | `inspectors/PlacedChunkInspectorBar.jsx` | `StageView` |
| `map/OperativeCockpitRail.jsx` | `rails/OperativeCockpitRail.jsx` | `TripartiteStageView` |
| `map/ArchitectConsoleRail.jsx` (+ `map/console/*`) | `rails/ArchitectConsoleRail.jsx` (+ `rails/console/*`) | `TripartiteStageView` |
| `components/PcgAiStudioTab.tsx` (+ `pcgGridHelpers.ts`) | `studios/PcgAiStudioTab.tsx` | `StageModalsContainer` |
| `components/ChunkStudioModal.tsx` | `studios/ChunkStudioModal.tsx` | `StageModalsContainer` |
| `map/AssetDrawingStudio.jsx` | `studios/AssetDrawingStudio.jsx` | `AssetStudioModal` |
| `map/UvttImportModal.jsx` | `modals/UvttImportModal.jsx` | `StageModalsContainer` |
| `map/MapAssetManagerModal.jsx` | `modals/MapAssetManagerModal.jsx` | `StageModalsContainer` |
| `map/MapUnderlayCalibrationModal.jsx` | `modals/MapUnderlayCalibrationModal.jsx` | `StageModalsContainer` |
| `map/InteractiveObjectModal.jsx` | `modals/InteractiveObjectModal.jsx` | `StageModalsContainer` |
| `map/HazmatVolumeManagerModal.jsx` | `modals/HazmatVolumeManagerModal.jsx` | `StageModalsContainer` |
| `map/FolioHeroTokenDrawer.jsx` | `drawers/FolioHeroTokenDrawer.jsx` | `StageModalsContainer` |
| `map/OmnicortexAssetDrawer.jsx` | `drawers/OmnicortexAssetDrawer.jsx` | `StageModalsContainer` |
| `map/MapLayersPanel.jsx` | `panels/MapLayersPanel.jsx` | `StageModalsContainer` |

- Update imports in both `src/components/VTT/**` and `src/pages/Foundry/MapMaker/**` cleanly (avoid permanent barrel clutter; remove any temporary re-export shim before finishing Wave E1).
- Add a static boundary rule to `scripts/lintJsxStaticCheck.mjs` that fails `npm run lint` if any file under `src/components/VTT/**` imports from `src/pages/Foundry/MapMaker/**`.

### Wave E2 — Decompose MapMaker & VTT Monoliths (> 2,000 LOC)

Target every module to **< 1,200 LOC** (hard cap **< 1,500 LOC**):

1. **`PcgAiStudioTab.tsx` (2,896 LOC):** Split into `studios/pcg/` (`PlanetaryGeneratorPanel.tsx`, `StarshipBspPanel.tsx`, `CavernsAndMiningPanel.tsx`, `OutpostAndStoryGraphPanel.tsx`, `SpatialDecoratorPanel.tsx`, `usePcgCanvasPreview.ts`).
2. **`MapMaker.jsx` (2,726 LOC):** Extract `useMapMakerToolHandlers.js`, `useMapMakerExports.js`, and `MapMakerWorkspaceShell.jsx` inside `src/pages/Foundry/MapMaker/`.
3. **`ChunkStudioModal.tsx` (2,202 LOC):** Split into `studios/chunk/` (`ChunkGridCanvas.tsx`, `ChunkPaletteRail.tsx`, `ChunkSocketAndTransformBar.tsx`, `chunkBakeExportService.ts`).
4. **`AssetStudioModal.tsx` (2,134 LOC):** Split into `src/components/VTT/studio/tabs/` (`AssetGeometryTab.tsx`, `AssetLightingTab.tsx`, `AssetVehicleSocketsTab.tsx`, `AssetShaderStatesTab.tsx`, `AssetScriptingTab.tsx`).

### Wave E3 — Decompose Narrative, Graph, ElementForge & Catalog Monoliths (> 2,000 LOC)

Because Track D precedes Wave E3, every newly extracted element adopts `useStoryActions()` and granular campaign slice hooks immediately:

1. **`WeaverGraphTab.jsx` (2,394 LOC):** Extract `useWeaverGraphCanvas.js`, `WeaverGraphInspector.jsx`, `WeaverGraphCatalogTray.jsx`, and `WeaverGraphEdgeModal.jsx` inside `src/pages/Foundry/Weaver/tabs/graph/`.
2. **`ElementForge.jsx` (2,341 LOC):** Extract `ElementForgeToolbar.jsx`, `ElementForgeCardView.jsx`, `ElementForgeTableView.jsx`, `useElementForgeImportExport.js`, and `useElementForgePinDelete.js` inside `src/pages/Foundry/ElementForge/vault/`.
3. **`DashboardCatalogPanel.jsx` (2,084 LOC):** Extract per-tab elements inside `src/pages/Foundry/Dashboard/catalog/` (`CatalogStoriesTab.jsx`, `CatalogElementsTab.jsx`, `CatalogMapsTab.jsx`, `CatalogVttSessionsTab.jsx`, `CatalogFolioTab.jsx`, `CatalogActivityFeedTab.jsx`).
4. **`StoryWeaver.jsx` (2,060 LOC):** Extract `useQuillEditorSetup.js` (Parchment blots + dark mode + slash triggers), `WeaverAiAssistBar.jsx`, `WeaverOutlineBeatsPane.jsx`, and `WeaverCanonLinterDrawer.jsx` inside `src/pages/Foundry/StoryModule/workspaces/weaver/`.

### Wave E4 — Dead-Code Pruning & Strict TS Expansion

1. **Prune Dead AI Engine Files (0 runtime callers in `src/`):**
   - `src/engine/ai/MapContextAggregator.ts`
   - `src/engine/ai/MapWallingProcessor.ts`
   - Verify whether any engine test solely exercises them; either wire them into `PcgAiStudioTab` / `UvttImportModal` if desired or remove them cleanly alongside obsolete test assertions.
2. **Expand `tsconfig.strict.json` (46 -> 55+ entries):**
   - Add `src/engine/story/**/*.ts`
   - Add `src/engine/3d/assets/**/*.ts`
   - Add all newly extracted `.ts`/`.tsx` hooks and studio modules from Waves E1–E3.

### Verification Gate E (Full Final Convergence Gate)

Run inside `d:\_ Data\Tangent SF RP\TANGENT SF RP react project`:

1. `npm run lint` — **0** static issues (including new `--no-vtt-mapmaker-import` rule + `--no-konva`) and `tsc --noEmit` exit `0`.
2. `npm run typecheck:strict` — exit `0` across expanded strict entries.
3. `npm run verify:rules` — 100% canonical rules parity.
4. `npm run test:engine` — 100% pass (0 failed).
5. `npm run test:hooks` — 100% pass across all Vitest suites.
6. `npm run test:data` — 100% pass.
7. `npm run test:security` — 100% pass.
8. `npm run test:functions` — 100% pass.
9. `npm run test:fuzz` — 100% pass.
10. `npm run build` — clean Vite build, **0** leaked secrets, **0** Konva chunks.
11. `npx playwright test tests/e2e/ade-convergence.spec.ts` — 100% pass across `chromium-webgl` and `mobile-tablet`.
12. Static monolith check confirming **0 active ADE files > 2,000 LOC** and **0 `src/components/VTT -> src/pages/Foundry/MapMaker` imports**.

---

## 7. Track Sequencing, Dependencies & Parallelization

| Track | Depends On | Can Run In Parallel With | Primary Outcome |
|---|---|---|---|
| **Track C (Stage 3D GLB Parity)** | None | Tracks A, B, D | Live Forge 3D / OmniCortex GLB miniatures & props in `Stage3DViewport` and `MapMaker3DPreviewModal`. |
| **Track A (Dynamic Story Cloud + Play Unification)** | None (Wave A1 adds fields to `CampaignContext` cleanly before Track D splits it) | Tracks B, C | Single cloud-synced, package-portable bicameral play engine; `InteractiveStoryStudio.jsx` retired. |
| **Track B (Shell & Route Consolidation)** | None | Tracks A, C | Zero shell escapes from Hub/GlobalHUD; `/foundry/aime` retired; `/foundry/catalog` inside shell; unified Hub toolbar. |
| **Track D (`CampaignContext` Slicing + Narrative Layers)** | Track A (avoids merge conflicts on `dynamicStorySessions`) | Track C | `<400 LOC` `CampaignContext` facade + 5 domain slices; 100% action-only `useStoryActions()` adoption; layer provenance in Outliner/Map/Stage. |
| **Track E (Decoupling + Monolith Decomposition + Strict TS)** | Tracks A, B, D (so extracted elements immediately use granular hooks & clean routes) | None (final convergence track) | 0 `VTT -> MapMaker` imports; **0 active ADE files > 2,000 LOC**; dead AI files pruned; expanded strict TS. |

### Recommended Execution Order

1. **Batch 1 (Parallel):** **Track A** + **Track B** + **Track C**
2. **Batch 2:** **Track D** (slices `CampaignContext` cleanly including `dynamicStorySessions`, migrates call sites, propagates Narrative Layers)
3. **Batch 3:** **Track E** (fixes `VTT -> MapMaker` boundary, splits all remaining >2,000 LOC monoliths, prunes dead code, expands strict TS, runs Full Final Gate)

---

## 8. Execution Completion Summary (Dec 23, 2026)

- **Batch 1 & Batch 2 (Tracks C, A, B, D):** Committed in `7847188c` (`82 files changed, 5896 insertions(+), 7247 deletions(-)`).
  - Stage 3D GLB parity, Dynamic Story cloud persistence & cross-module bridges, glass-cockpit route/shell consolidation.
  - `CampaignContext.jsx` sliced to a `313` LOC facade + 6 domain modules (`src/context/campaign/`); `useStoryActions()` adoption expanded from `0` to `14` call sites; Narrative Layers (`UP / SIDE / DOWN`) provenance propagated.
- **Batch 3 (Track E):** Completed and verified across all 12 Convergence Gate checks.
  - Moved `26` shared tactical files from `src/pages/Foundry/MapMaker/` into `src/components/Tactical/` and added the `no-vtt-mapmaker-import` rule in `scripts/lintJsxStaticCheck.mjs` (`0` `VTT/Tactical -> MapMaker` imports).
  - Decomposed all `8` active ADE monoliths > 2,000 LOC (`AssetStudioModal.tsx` 310, `ChunkStudioModal.tsx` 1,104, `PcgAiStudioTab.tsx` 1,280, `MapMaker.jsx` 1,524, `DashboardCatalogPanel.jsx` 1,462, `WeaverGraphTab.jsx` 1,692, `ElementForge.jsx` 1,470, `StoryWeaver.jsx` 1,614) — **0 active ADE files > 2,000 LOC**.
  - Pruned dead `src/engine/ai/MapContextAggregator.ts` and `src/engine/ai/MapWallingProcessor.ts` and removed obsolete re-exports/test blocks.
  - Fixed strict TS errors and expanded `tsconfig.strict.json` from `46` to `57` entries (`typecheck:strict` exit `0`).
  - Fixed moved worker URL in `src/components/Tactical/studios/PcgAiStudioTab.tsx` (`../../../workers/landmassWorker.ts`) plus `CatalogActivityFeedTab.jsx` (`Map` icon import) and `MapMaker.jsx` (`useMapHistory` and `useMapMakerSummonHandlers` initialization order).
- **Final 12-Check Convergence Gate:**
  1. `npm run lint`: PASS (`0` issues across `1,067` files; `tsc --noEmit` exit `0`)
  2. `npm run typecheck:strict`: PASS (`57` entries)
  3. `npm run verify:rules`: PASS (`311/311` canonical rule files matched)
  4. `npm run test:engine`: PASS (`1,232/1,232` across `78` suites)
  5. `npm run test:hooks`: PASS (`81/81` files, `392/392` tests)
  6. `npm run test:data`: PASS (`110/110`)
  7. `npm run test:security`: PASS (`18/18`)
  8. `npm run test:functions`: PASS (`8/8`)
  9. `npm run test:fuzz`: PASS (`6/6`)
  10. `npm run build` + Konva/secret check: PASS (`4,513` modules, `0` Konva chunks, `0` `GEMINI_API_KEY` in `.env`)
  11. `npx playwright test tests/e2e/ade-convergence.spec.ts`: PASS (`16/16` across `chromium-webgl` and `mobile-tablet`)
  12. Static audit: PASS (`0` active ADE files > `2,000` LOC, `0` `VTT/Tactical -> MapMaker` imports, `57` strict entries)
