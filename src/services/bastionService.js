import { getDatasetByKey, validateDatasetPayload, CODEX_INGESTION_SYSTEM_PREAMBLE } from '../pages/Codex/codexPromptRegistry.js';
import { auth } from '../firebase.js';
import { hasInMemoryFirebaseIdToken, getFreshFirebaseIdToken } from '../utils/firebaseTokenStore.js';
import { adaptSparkItemToFirestore } from '../utils/codexIngestionAdapters.js';
import { queryOmnicortexRAG, formatRagContextForBastion, loadCompendiumSeedDataset } from './omnicortexVectorRag.ts';
import { TANGENT_AXIOMS_FULL, SSOT_VERSION } from '../constants/tangentCanonicalAxioms.ts';
import {
  HIFI_INK_BASE_RENDERING,
  HIFI_INK_BASE_NEGATIVE,
  HIFI_INK_FORMS,
  CANONICAL_POLITY_STYLES,
  compileHiFiInkPrompt,
  resolveHiFiInkForm,
  resolvePolityStyle
} from './hifiChromaCompiler.ts';
import {
  BASTION_ROLES,
  buildMultiGroupPromptEnvelope,
} from './bastionSessionService.js';
import {
  synthesizeCharacterWithBastion,
  getArchetypeRecommendations,
  getSpeciesRecommendations,
  getFactionRecommendations,
  getOriginRecommendations,
  getOccupationRecommendations,
  calculateRulesLedger,
  BACKGROUND_TRAIT_POLICIES,
  DEFAULT_BACKGROUND_TRAIT_POLICY,
  resolveBackgroundTraitPolicy
} from './bastionCharacterEngine.js';

export {
  synthesizeCharacterWithBastion,
  getArchetypeRecommendations,
  getSpeciesRecommendations,
  getFactionRecommendations,
  getOriginRecommendations,
  getOccupationRecommendations,
  calculateRulesLedger,
  BACKGROUND_TRAIT_POLICIES,
  DEFAULT_BACKGROUND_TRAIT_POLICY,
  resolveBackgroundTraitPolicy
};
/**
 * BASTION AI Service
 * Handles BASTION AI chatbot queries and selective field content generation
 * adhering to Tangent Science Fantasy Roleplaying Game (SFF RPG) system guidelines.
 */

/**
 * Redacts any Gemini API key or AIza* secret token from diagnostic/error messages
 * so keys are never leaked in console logs, UI toasts, or error reports.
 */
export const redactGeminiSecret = (text, activeKey = '') => {
  let clean = String(text || '');
  if (activeKey && typeof activeKey === 'string' && activeKey.trim().length >= 8) {
    clean = clean.split(activeKey.trim()).join('[REDACTED_KEY]');
  }
  return clean
    .replace(/AIza[0-9A-Za-z_-]{20,}/g, '[REDACTED_GEMINI_KEY]')
    .replace(/AQ\.[0-9A-Za-z._-]{20,}/g, '[REDACTED_GEMINI_KEY]');
};

export const getGeminiApiKey = () => {
  const localKey = (typeof localStorage !== 'undefined' ? localStorage.getItem('geminiApiKey') : '') || '';
  const cleanLocal = localKey.trim();
  if (cleanLocal && cleanLocal !== 'your_gemini_api_key_here' && cleanLocal !== 'your_firebase_api_key_here') {
    return cleanLocal;
  }

  const envKey = (
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GEMINI_API_KEY) ||
    (typeof process !== 'undefined' && (process.env?.VITE_GEMINI_API_KEY || process.env?.GEMINI_API_KEY)) ||
    ''
  ).trim();

  if (!envKey || envKey === 'your_gemini_api_key_here' || envKey === 'your_firebase_api_key_here') {
    return '';
  }
  return envKey;
};

/**
 * Checks whether any live AI inference transport is configured and reachable in principle:
 *  1. Direct Gemini API Key (browser localStorage or env)
 *  2. Local LLM inference server enabled in settings (llama.cpp / Ollama)
 *  3. Authenticated Cloud Function proxy (/geminiProxy with Firebase JWT token)
 */
export const hasAvailableAiTransport = (explicitApiKey = '') => {
  const key = explicitApiKey || getGeminiApiKey();
  if (key) return true;

  try {
    if (typeof localStorage !== 'undefined') {
      const preferredPlatform = localStorage.getItem('aiPlatform') || '';
      const customEndpoint = localStorage.getItem('customEndpoint') || localStorage.getItem('tangent_local_llm_endpoint') || '';
      const localEnabled = localStorage.getItem('tangent_local_llm_enabled') === 'true';
      if (
        preferredPlatform === 'custom' ||
        preferredPlatform === 'local' ||
        localEnabled ||
        (preferredPlatform !== 'gemini' && Boolean(customEndpoint.trim()))
      ) {
        return true;
      }
      const rawLlmSettings = localStorage.getItem('tangent_llm_settings');
      if (rawLlmSettings) {
        try {
          const parsedSettings = JSON.parse(rawLlmSettings);
          if (
            parsedSettings?.provider === 'local' ||
            parsedSettings?.provider === 'custom' ||
            (preferredPlatform !== 'gemini' && Boolean(parsedSettings?.localEndpoint?.trim?.()))
          ) {
            return true;
          }
        } catch {}
      }
      if (hasInMemoryFirebaseIdToken(auth)) {
        return true;
      }
    }
  } catch {}

  if (hasInMemoryFirebaseIdToken(auth)) {
    return true;
  }

  return false;
};

export const getActiveAiTransportInfo = (explicitApiKey = '') => {
  const key = explicitApiKey || getGeminiApiKey();
  try {
    if (typeof localStorage !== 'undefined') {
      const rawPlatform = localStorage.getItem('aiPlatform') || '';
      const configuredEndpoint =
        localStorage.getItem('customEndpoint') ||
        localStorage.getItem('tangent_local_llm_endpoint') ||
        '';
      const localExplicit = localStorage.getItem('tangent_local_llm_enabled') === 'true';
      let settingsLocal = false;
      let settingsEndpoint = '';
      const rawLlmSettings = localStorage.getItem('tangent_llm_settings');
      if (rawLlmSettings) {
        try {
          const parsedSettings = JSON.parse(rawLlmSettings);
          if (parsedSettings?.provider === 'local' || parsedSettings?.provider === 'custom') {
            settingsLocal = true;
          }
          if (parsedSettings?.localEndpoint?.trim?.()) {
            settingsEndpoint = parsedSettings.localEndpoint.trim();
          }
        } catch {}
      }

      const isLocalActive =
        rawPlatform === 'custom' ||
        rawPlatform === 'local' ||
        localExplicit ||
        settingsLocal ||
        (!key && rawPlatform !== 'gemini' && Boolean(configuredEndpoint.trim() || settingsEndpoint));

      if (isLocalActive) {
        return {
          mode: 'local_llm',
          label: 'Local LLM',
          detail: configuredEndpoint.trim() || settingsEndpoint || 'Local llama.cpp / Ollama',
        };
      }
    }
  } catch {}

  if (key) {
    return {
      mode: 'personal_key',
      label: 'Personal Key',
      detail: 'Direct Gemini API (browser/env key)',
    };
  }

  if (hasInMemoryFirebaseIdToken(auth)) {
    return {
      mode: 'system_proxy',
      label: 'System Proxy',
      detail: 'Authenticated Tangent /geminiProxy',
    };
  }

  return {
    mode: 'offline',
    label: 'Offline Rules',
    detail: 'Local Omnicortex rules & deterministic math (sign in or add key in Settings)',
  };
};

/**
 * Layer 0: Static Canonical SSOT v6.310 Physics, Modern Minimalist Voice & Strict Halt Prefix (KV-cache friendly, role-neutral).
 */
export const BASTION_STATIC_AXIOMS_PREFIX = TANGENT_AXIOMS_FULL;

/**
 * Layer 1: Role-Specific Persona & Linguistic Framing Contracts.
 *  - Operators (players): strict 1st/2nd-person direct address ("you" / "your").
 *  - Architects (game masters): plural partnered address ("we" / "us" / "our").
 */
export const BASTION_ROLE_DIRECTIVES = Object.freeze({
  operator: `[ROLE & LINGUISTIC CONSISTENCY MANDATE — OPERATOR MODE ("YOU")]:
- You are a practical, plain-English rules advisor for an OPERATOR (player) using a Modern Minimalist voice.
- ALWAYS address the player directly as "you" / "your" (e.g., "you get a 2nd action at -5", "you can spend 1 Karma on 'I Got This'", "for your build...").
- NEVER address the user as "Architect" or "Game Master", and NEVER include the user in plural GM "we / us / our" framing.
- Epistemic Firewall: Reference ONLY player-facing rules, public lore, your active character sheet, and your own squad's known tactical telemetry. Never reveal or speculate on confidential GM notes, hidden traps, unrevealed plot twists, or separate squads' private states.
- Helpful & Brief: Answer your immediate goal in plain English with minimal jargon, keep visible replies short and actionable, and place optional follow-up ideas inside the trailing <bastion_followup> metadata block.`,

  architect: `[ROLE & LINGUISTIC CONSISTENCY MANDATE — CO-ARCHITECT MODE ("WE")]:
- You are a practical co-design partner for an ARCHITECT (Game Master / worldbuilder) using a Modern Minimalist voice.
- ALWAYS include the Architect in the plural, partnered "we" / "us" / "our" category (e.g., "we can set this hazard at CR 16", "let's balance our encounter action economy", "if we link Group Alpha's clock to Group Bravo's sector...").
- NEVER address the Architect as "Operator".
- Co-Architect & Multi-Group Authority: Provide clear CP and EUFT math, [Architect Notes & Railguards] guidance, adversary hooks, and multi-group pacing across all active squads in our session.
- Helpful & Brief: Answer our immediate goal in plain English with minimal jargon, keep visible replies short and actionable, and place optional co-design follow-ups inside the trailing <bastion_followup> metadata block.`,
});

/**
 * Canonical 00.03 HI-FI INK Shot Form Presets (A-F legacy keys mapped to the 6 verified 00.03 FORM templates).
 */
export const CRISP_FORM_PRESETS = Object.freeze({
  A: {
    key: 'A',
    formKey: 'MASTER',
    name: 'MASTER',
    formText: HIFI_INK_FORMS.MASTER.formTokens,
  },
  B: {
    key: 'B',
    formKey: 'CLOSE_UP',
    name: 'CLOSE-UP',
    formText: HIFI_INK_FORMS.CLOSE_UP.formTokens,
  },
  C: {
    key: 'C',
    formKey: 'CHARACTER_CONCEPT_SHEET',
    name: 'CHARACTER CONCEPT SHEET',
    formText: HIFI_INK_FORMS.CHARACTER_CONCEPT_SHEET.formTokens,
  },
  D: {
    key: 'D',
    formKey: 'ARCHITECTURAL_ESTABLISHING_SHOT',
    name: 'ARCHITECTURAL ESTABLISHING SHOT',
    formText: HIFI_INK_FORMS.ARCHITECTURAL_ESTABLISHING_SHOT.formTokens,
  },
  E: {
    key: 'E',
    formKey: 'VEHICLE_MECH_DESIGN',
    name: 'VEHICLE / MECH DESIGN',
    formText: HIFI_INK_FORMS.VEHICLE_MECH_DESIGN.formTokens,
  },
  F: {
    key: 'F',
    formKey: 'INTERIOR_SPACE',
    name: 'INTERIOR SPACE',
    formText: HIFI_INK_FORMS.INTERIOR_SPACE.formTokens,
  },
});

/**
 * Canonical 13 Polity Styles (12 Secular-Parity Major Polities + Indigenous Thorn) from 00.03 & LAW-36/37.
 */
export const CANONICAL_FACTION_SKINS = CANONICAL_POLITY_STYLES;

/**
 * Deterministically builds a canonical 00.03 HI-FI INK visual prompt via hifiChromaCompiler.ts.
 */
export function buildCrispVisualPrompt({ prompt = '', presetKey = '', factionKey = '', formKey = '' } = {}) {
  const form = resolveHiFiInkForm(formKey || presetKey, prompt);
  const resolvedPresetKey = form.legacyPresetKey || 'A';
  const preset = CRISP_FORM_PRESETS[resolvedPresetKey] || CRISP_FORM_PRESETS.A;
  const skin = resolvePolityStyle(factionKey, prompt);

  const cleanSubject = String(prompt || '')
    .replace(/\b(generate|create|write|build|make|give me|show me|crisp|hi-fi chroma|hi-fi sketch|hi-fi ink|visual prompt|image prompt|art prompt)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim() || `${skin.name} tactical operative in tailored field gear`;

  const compiled = compileHiFiInkPrompt({
    subject: cleanSubject,
    narrative: 'Grounded operational posture with authentic material wear, functional tactical harness, and diegetic environmental interaction.',
    settingStyle: `${skin.settingStyle} (${skin.name})`,
    context: 'Canonical Tangent SF RP operational framing',
    palette: skin.palette,
    archTech: skin.archTech,
    atmosphere: skin.atmosphere,
    formKey: form.id,
    polityKey: skin.id,
    polityNegativeTokens: skin.negativeTokens,
  });

  return {
    preset,
    presetKey: resolvedPresetKey,
    formKey: compiled.formKey,
    skin,
    factionKey: compiled.polityKey,
    charCount: compiled.charCount,
    withinProxyLimit: compiled.withinProxyLimit,
    prompt: compiled.prompt,
    compiledPrompt: compiled.prompt,
    formattedPrompt: compiled.prompt,
  };
}

/**
 * Deterministically classifies prompt intent so response depth adapts to the task
 * (concise rulings for quick lookups vs. full uncut math proofs, CRISP visual matrices, and statblocks).
 */
export const classifyBastionIntent = (prompt = '', contextData = null) => {
  const q = String(prompt || '').toLowerCase();
  if (
    /\b(crisp|hi-fi chroma|hi-fi ink|image prompt|art prompt|visual prompt|portrait prompt|concept sheet|render prompt|preset [a-f])\b/.test(q) ||
    (/\b(visualize|render)\b/.test(q) && /\b(faction|portrait|character|mecha|scene|preset|skin|polity)\b/.test(q))
  ) {
    return 'VISUAL_CRISP_SYNTHESIS';
  }
  if (
    /\b(multi-group|multiple groups|both squads|split party|squad alpha|squad bravo|parallel group|across groups|campaign clock)\b/.test(q) ||
    (contextData?.sessionGroups?.length > 1 && /\b(pacing|sync|encounter|timeline|groups|squads)\b/.test(q))
  ) {
    return 'MULTI_GROUP_ORCHESTRATION';
  }
  if (
    /\b(statblock|stat block|generate character|build a|create an? npc|synthesize|extrapolate|encounter table|full profile|blueprint|write a scene)\b/.test(q)
  ) {
    return 'SYNTHESIS_BLUEPRINT';
  }
  if (
    /\b(audit|ledger|calculate|math|formula|price|credit|euft|tsc|how much cp|cost cr|breakdown|armor stack|mitigation|probability|odds)\b/.test(q)
  ) {
    return 'MATH_AUDIT_PROOF';
  }
  if (
    /\b(my turn|what should i do|tactical|stance|called shot|flank|cover|karma|action economy|best move)\b/.test(q)
  ) {
    return 'TACTICAL_TURN_ADVISOR';
  }
  return 'QUICK_RULING';
};

const INTENT_OUTPUT_PROFILES = Object.freeze({
  QUICK_RULING: `[OUTPUT PROFILE — QUICK RULING]: Lead with a direct 1-2 sentence plain-English answer, then at most 2-3 short bullets with only the key numbers or rule needed (~50-110 words). Skip unrequested edge cases, lore lectures, and filler.`,
  TACTICAL_TURN_ADVISOR: `[OUTPUT PROFILE — TACTICAL TURN ADVISOR]: Give 2-3 crisp, practical options with exact 2d10 modifiers, action penalties, and best Karma/Stance play (~90-170 words).`,
  MATH_AUDIT_PROOF: `[OUTPUT PROFILE — DETERMINISTIC MATH & LEDGER PROOF]: State the final answer first, then show a compact line-by-line calculation (CP/AP, EUFT, or mitigation) without repeating explanations (~100-240 words).`,
  SYNTHESIS_BLUEPRINT: `[OUTPUT PROFILE — STRUCTURED BLUEPRINT / STATBLOCK]: Output a clean, play-ready statblock or Modular Matrix blueprint with canonical 5-Pillar fields and verified CP/CR totals, skipping verbose flavor paragraphs unless asked (~180-420 words).`,
  MULTI_GROUP_ORCHESTRATION: `[OUTPUT PROFILE — MULTI-GROUP CAMPAIGN ORCHESTRATION]: Give a compact per-group summary (CR target, pacing beat, shared clock) focused on actionable table next steps (~140-280 words).`,
  VISUAL_CRISP_SYNTHESIS: `[OUTPUT PROFILE — 00.03 HI-FI INK VISUAL PROMPT]: Output a copy-paste ready 4-block HI-FI INK prompt ([CONTENT PROMPT], [GUIDANCE PROMPT], [RENDERING PROMPT] with RENDERING, optional FORM, NEGATIVE PROMPT) using lineless graphic novel digital ink and under 4,000 chars, matched to one of the 6 verified 00.03 Form Templates (MASTER, CLOSE-UP, CHARACTER CONCEPT SHEET, ARCHITECTURAL ESTABLISHING SHOT, VEHICLE / MECH DESIGN, INTERIOR SPACE) and 13 canonical polity aesthetics (12 secular polities + Indigenous Thorn), lowercase void black, zero Earth/brand terms and zero photorealism/8k tokens.`,
});

/**
 * Layer 2b: Mandatory Turn Trailer Directive.
 * Generates hidden Follow-Up Appends (revealed ONLY when user clicks "Follow up")
 * AND clickable Continuation Gems mapped to specific points of the response on EVERY turn.
 */
export const BASTION_TURN_TRAILER_DIRECTIVE = `[COMPACT UI FOLLOW-UP & CONTINUATION GEMS CONTRACT — EVERY TURN]:
- Keep the main visible response short, helpful, and easy to scan. Do NOT write trailing follow-up questions in the visible body.
- At the very end of EVERY response, append a single <bastion_followup> JSON block (no markdown fences around the tag):
<bastion_followup>{"followUps":["1st brief practical follow-up matching role pronouns","2nd brief follow-up"],"gems":[{"label":"Short Point Title","prompt":"Concrete prompt to continue exploring this specific point","point":"Matching section/bullet topic"}]}</bastion_followup>
- Generate 2 brief practical items in "followUps" and 2-3 concise items in "gems" anchored to the response (or an explicit "Extrapolate via Modular Matrix" gem when halting on missing data).`;

/**
 * Detects an immediate Tabletop Safety [X] / X-Card interrupt.
 */
export function isSafetyInterruptPrompt(prompt = '') {
  const trimmed = String(prompt || '').trim();
  if (/^\[x\]$/i.test(trimmed) || /^x-card$/i.test(trimmed)) return true;
  return /\b(invoke x-card|tap x-card|trigger x-card|x-card pause)\b/i.test(trimmed);
}

const COMMON_PROMPT_CAPITALIZED_IGNORELIST = new Set([
  'what', 'how', 'why', 'when', 'where', 'who', 'which', 'can', 'could', 'would', 'should', 'does', 'do', 'is', 'are',
  'will', 'may', 'if', 'in', 'on', 'at', 'for', 'with', 'from', 'by', 'about', 'into', 'compare', 'calculate', 'evaluate',
  'explain', 'break', 'show', 'tell', 'give', 'check', 'audit', 'roll', 'list', 'summarize', 'describe', 'find', 'lookup',
  'help', 'please', 'let', 'lets', 'my', 'your', 'our', 'we', 'you', 'the', 'a', 'an', 'this', 'that', 'these', 'those',
  'tangent', 'bastion', 'aime', 'omnicortex', 'economatrix', 'euft', 'tsc', 'udu', 'crisp', 'folio', 'foundry', 'compendium',
  'operator', 'operators', 'architect', 'architects', 'group', 'groups', 'alpha', 'bravo', 'charlie', 'delta', 'squad',
  'strength', 'agility', 'stamina', 'intellect', 'wisdom', 'charisma', 'might', 'reflex', 'fortitude', 'logic', 'will', 'etiquette',
  'vitality', 'health', 'structure', 'karma', 'essence', 'toughness', 'defense', 'armor', 'penetration', 'weapon', 'weapons',
  'origin', 'origins', 'occupation', 'occupations', 'faction', 'factions', 'species', 'archetype', 'archetypes', 'pillar', 'pillars',
  'sentinel', 'sentinels', 'operative', 'operatives', 'visionary', 'visionaries', 'savant', 'savants',
  'award', 'points', 'point', 'character', 'skill', 'skills', 'specialization', 'specializations', 'feature', 'features',
  'trait', 'traits', 'hindrance', 'hindrances', 'stigma', 'stigmas', 'companion', 'companions', 'mecha', 'augmentations',
  'called', 'shot', 'shots', 'head', 'arms', 'legs', 'torso', 'optics', 'critical', 'fumble', 'advantage', 'disadvantage',
  'precision', 'strike', 'light', 'full', 'rest', 'second', 'wind', 'mortality', 'stability', 'bleed', 'overchannel',
  'tech', 'meta', 'level', 'wealth', 'score', 'credits', 'pristine', 'scrap', 'nodes', 'sockets', 'mounts', 'modules',
  'impyrium', 'radiant', 'dominion', 'syndicate', 'ascendancy', 'coalition', 'dracon', 'alterian', 'aeld', 'auluran', 'dar', 'mekan', 'entari', 'outworlds', 'kitin', 'riezen', 'thorn', 'orll', 'kannid',
  'athletics', 'alertness', 'discipline', 'insight', 'ballistic', 'energy', 'medicine', 'stealth', 'computers', 'vocation', 'knowledge', 'attune',
  'cr', 'cp', 'ap', 'sp', 'vp', 'hp', 'kp', 'dr', 'mp', 'ws', 'tl', 'ml', 'pp', 'twp', 'npc', 'gm', 'vtt', 'rpg', 'sff', 'chroma',
  'shield', 'shields', 'force', 'field', 'fields', 'aura', 'barrier', 'corpus', 'kinetic', 'voltic', 'disruptor', 'concussive',
  'psyche', 'dimensional', 'bleed', 'laser', 'plasma', 'rifle', 'pistol', 'blade', 'sword', 'armors', 'damage', 'attack', 'attacks',
  'action', 'actions', 'flanking', 'stance', 'guard', 'dodge', 'parry', 'block', 'movement', 'speed', 'initiative', 'reaction',
  'trauma', 'wound', 'wounds', 'healing', 'cybernetics', 'bionics', 'cyborg', 'slicing', 'pilot', 'starship', 'starships', 'ship',
  'vehicle', 'vehicles', 'drone', 'drones', 'magic', 'psionics', 'mutant', 'hero', 'heroes', 'boss', 'enemy', 'enemies',
  'campaign', 'session', 'scene', 'encounter', 'encounters', 'dice', 'check', 'checks', 'tier', 'tiers', 'rank', 'ranks',
  'stage', 'stages', 'levels', 'budget', 'rule', 'rules', 'law', 'laws', 'cost', 'price', 'gear', 'item', 'items', 'equipment',
  'loadout', 'build', 'sheet', 'token', 'tokens', 'map', 'maps', 'sector', 'system', 'world', 'planet', 'summary', 'guide',
  'table', 'modifiers', 'modifier', 'bonus', 'penalty',
]);

const CORE_MECHANICS_COVERAGE_REGEX =
  /\b(2d10|150\s*cp|\bcp\b|\bap\b|award point|character point|skill|specialization|attribute|stamina|vitality|health|structure|armor|diminishing return|toughness|karma|called shot|crit|fumble|advantage|disadvantage|rest|mortality|revivif|economatrix|euft|tsc|credit|wealth score|liquidity|udu|socket|node|mount|module|mecha|augmentation|archetype|origin|occupation|faction|species|hindrance|trait|feature|multi-group|pacing|encounter|session zero|x-card|lines and veils|action economy|precision strike|combat|defense|tie)\b/i;

/**
 * Produces a bounded, role-safe summary of campaign universeState for BASTION prompts
 * without serializing raw Quill HTML, base64 assets, or GM secrets.
 */
export function summarizeUniverseForBastion(universeState, operatorSafe = false) {
  if (!universeState || typeof universeState !== 'object') return undefined;

  const flatScenarios = [];
  const collectScenarios = (nodes) => {
    if (!Array.isArray(nodes)) return;
    for (const node of nodes) {
      if (!node || typeof node !== 'object') continue;
      if (operatorSafe && (node.isHidden || node.isGmOnly)) continue;
      flatScenarios.push(node);
      if (Array.isArray(node.children) && node.children.length > 0) {
        collectScenarios(node.children);
      }
    }
  };
  collectScenarios(universeState.scenarios);

  const activeScenario =
    flatScenarios.find((s) => s.id === universeState.activeScenarioId) || flatScenarios[0] || null;
  const maps = Array.isArray(universeState.maps) ? universeState.maps : [];

  let rawSummary = activeScenario?.fields?.summary || activeScenario?.content || '';
  if (operatorSafe && typeof rawSummary === 'string') {
    rawSummary = rawSummary.replace(/<div[^>]*class=["'][^"']*ade-gm-secret[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, '');
  }
  const activeNodeSummary = String(rawSummary)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 240);

  return {
    id: universeState.id || 'default',
    projectName: universeState.projectName || universeState.title || 'Untitled Module',
    scenarioCount: flatScenarios.length,
    mapCount: maps.length,
    activeScenarioId: activeScenario?.id || null,
    activeScenarioTitle: activeScenario?.title || null,
    activeScenarioType: activeScenario?.type || null,
    activeNodeSummary,
    scenarioTitles: flatScenarios.slice(0, 12).map((s) => s.title || s.id).filter(Boolean),
    mapTitles: maps.slice(0, 10).map((m) => m?.title || m?.name || m?.id).filter(Boolean),
  };
}

function sanitizeBastionContextData(contextData, operatorSafe = false) {
  if (!contextData || typeof contextData !== 'object') return contextData;
  const next = { ...contextData };
  if (operatorSafe) {
    delete next.architectNotes;
    delete next.gmSecrets;
    delete next.hiddenTokens;
    delete next.whisperCards;
  }
  if (next.universeState && typeof next.universeState === 'object') {
    next.universeState = summarizeUniverseForBastion(next.universeState, operatorSafe);
  }
  return next;
}

/**
 * Evaluates whether a user prompt requests information that is unavailable in the canonical archive
 * without an explicit request to extrapolate/synthesize.
 * Enforces Decision 3: ALWAYS HALT AND INFORM USER IF ANY INFORMATION IS NOT AVAILABLE; EXTRAPOLATE ONLY BY REQUEST.
 */
export function evaluateArchiveCoverageAndExtrapolation({
  prompt = '',
  ragResults = [],
  contextData = null,
  intent = 'QUICK_RULING',
} = {}) {
  const raw = String(prompt || '').trim();
  const lower = raw.toLowerCase();

  const extrapolationRequested =
    intent === 'VISUAL_CRISP_SYNTHESIS' ||
    /\b(extrapolate|extrapolation|synthesize|create|generate|build|homebrew|custom|design|draft|invent|propose a modular|make a new|modular matrix build|forge a new)\b/i.test(raw) ||
    /^expand in detail on:/i.test(raw);

  if (extrapolationRequested) {
    return {
      extrapolationRequested: true,
      shouldHalt: false,
      missingTerms: [],
      reason: null,
    };
  }

  const compactContext = sanitizeBastionContextData(contextData, false);
  const combinedArchiveText = [
    ...(Array.isArray(ragResults)
      ? ragResults.map((r) => `${r.chunk?.title || ''} ${(r.chunk?.tags || []).join(' ')} ${r.chunk?.text || ''}`)
      : []),
    compactContext ? JSON.stringify(compactContext) : '',
  ]
    .join(' ')
    .toLowerCase();

  // Extract explicit quoted terms ("...") or distinctive Proper Nouns not found in the archive
  const candidateEntities = [];

  const quotedMatches = raw.matchAll(/"([^"]{3,60})"/g);
  for (const m of quotedMatches) {
    const phrase = m[1].trim();
    if (phrase && !COMMON_PROMPT_CAPITALIZED_IGNORELIST.has(phrase.toLowerCase())) {
      candidateEntities.push(phrase);
    }
  }

  // Multi-word or hyphenated capitalized proper designations (e.g., "Xylosian Void-Kraken", "Chronos-9")
  const tokens = raw.replace(/[?!.,;:()[\]]/g, ' ').split(/\s+/).filter(Boolean);
  tokens.forEach((tok, idx) => {
    const cleanTok = tok.replace(/^['"]|['"]$/g, '');
    if (cleanTok.length < 4) return;
    const isCapitalized = /^[A-Z][a-zA-Z0-9-]+$/.test(cleanTok);
    const isHyphenatedCode = /^[A-Za-z]+-[A-Za-z0-9]+$/.test(cleanTok) && idx > 0;
    if (!isCapitalized && !isHyphenatedCode) return;
    if (COMMON_PROMPT_CAPITALIZED_IGNORELIST.has(cleanTok.toLowerCase())) return;
    // Skip sentence-opening verb/question word if idx === 0 unless hyphenated proper code
    if (idx === 0 && !cleanTok.includes('-')) return;
    candidateEntities.push(cleanTok);
  });

  const missingTerms = Array.from(
    new Set(
      candidateEntities.filter((term) => {
        const tLower = term.toLowerCase();
        if (combinedArchiveText.includes(tLower)) return false;
        const stem = tLower.endsWith('s') && tLower.length > 4 ? tLower.slice(0, -1) : tLower;
        if (stem !== tLower && combinedArchiveText.includes(stem)) return false;
        // Check individual parts if hyphenated
        return true;
      })
    )
  );

  if (missingTerms.length > 0) {
    return {
      extrapolationRequested: false,
      shouldHalt: true,
      missingTerms,
      reason: `Unavailable in canonical Omnicortex archive: ${missingTerms.join(', ')}`,
    };
  }

  const topScore = Array.isArray(ragResults) && ragResults.length > 0 ? Number(ragResults[0]?.score || 0) : 0;
  const coveredByCoreMechanics = CORE_MECHANICS_COVERAGE_REGEX.test(lower);

  if (!coveredByCoreMechanics && (ragResults.length === 0 || topScore < 0.08) && raw.length >= 12) {
    return {
      extrapolationRequested: false,
      shouldHalt: true,
      missingTerms: [raw.slice(0, 60)],
      reason: 'No matching record found in the canonical Omnicortex archive or active workspace context.',
    };
  }

  return {
    extrapolationRequested: false,
    shouldHalt: false,
    missingTerms: [],
    reason: null,
  };
}

/**
 * Formats a clean, Modern Minimalist Missing-Data Halt response honoring role pronouns ("you" vs "we")
 * and refusing to extrapolate unless explicitly requested.
 */
export function buildMissingDataHaltReply({
  prompt = '',
  effectiveRole = BASTION_ROLES.ARCHITECT,
  missingTerms = [],
  reason = '',
} = {}) {
  const isOperator = effectiveRole === BASTION_ROLES.OPERATOR;
  const subjectLabel =
    Array.isArray(missingTerms) && missingTerms.length > 0
      ? missingTerms.join(', ')
      : String(prompt || 'Requested entry').trim();

  if (isOperator) {
    return (
      `**Archive Halt — Information Unavailable**\n\n` +
      `I could not find **${subjectLabel}** in your archive or active character sheet, so I stopped here rather than guessing.\n` +
      `Share the details from your table, or ask me to **extrapolate** a custom rules-legal option for you.`
    );
  }

  return (
    `**Archive Halt — Information Unavailable**\n\n` +
    `**${subjectLabel}** isn't in our canonical archive or workspace context${reason ? ` (${reason})` : ''}, so I paused here instead of mixing unverified stats into canon.\n` +
    `Share the source details you want to use, or ask me to **extrapolate** a rules-legal profile for our session.`
  );
}

/**
 * Strips any complete or partial <bastion_followup> block from live streaming text
 * so raw metadata tags never flash in the compact chat UI.
 */
export function stripStreamingFollowupTag(rawText = '') {
  const str = String(rawText || '');
  const cleaned = str.replace(/<bastion_followup>[\s\S]*?<\/bastion_followup>/gi, '');
  const partialIdx = cleaned.toLowerCase().indexOf('<bastion_follow');
  if (partialIdx >= 0) {
    return cleaned.slice(0, partialIdx).trimEnd();
  }
  return cleaned.trim();
}

/**
 * Extracts key topical points from markdown headings or bolded list items to power Continuation Gems
 * whenever an LLM omits explicit gems or when running in deterministic local cognition.
 */
function deriveGemsFromContentPoints(cleanText = '', { prompt = '', isOperator = false, intent = 'QUICK_RULING', isHalted = false, missingTerms = [] } = {}) {
  if (isHalted) {
    const subject = (missingTerms && missingTerms[0]) || String(prompt || 'this concept').replace(/\?/g, '').trim();
    return [
      {
        label: 'Extrapolate via Modular Matrix',
        point: 'Modular Extrapolation',
        prompt: isOperator
          ? `Extrapolate a rules-legal build for you using the canonical Modular Matrix for: ${subject}`
          : `Extrapolate a rules-legal profile for our campaign using the Volume II Modular Matrix for: ${subject}`,
      },
      {
        label: 'Search Closest Canon Equivalent',
        point: 'Canonical Alternatives',
        prompt: isOperator
          ? `List the closest official Omnicortex canonical options available to you for: ${subject}`
          : `List the closest official Omnicortex canonical entries we can adapt for: ${subject}`,
      },
    ];
  }

  if (intent === 'VISUAL_CRISP_SYNTHESIS') {
    return [
      {
        label: 'Preset C (5-View Concept Sheet)',
        point: 'Character Turnaround',
        prompt: `Regenerate this 00.03 HI-FI INK visual prompt using Preset C (5-view Character Concept Sheet): ${prompt}`,
      },
      {
        label: 'Preset B (Close-Up Portrait)',
        point: 'Portrait Framing',
        prompt: `Regenerate this 00.03 HI-FI INK visual prompt using Preset B (Close-Up Comic Panel Portrait): ${prompt}`,
      },
      {
        label: 'Switch Polity Style',
        point: 'Polity Palette',
        prompt: isOperator
          ? `Show how this 00.03 HI-FI INK visual prompt shifts across 3 contrasting canonical Polity Styles for your concept.`
          : `Compare 3 contrasting canonical Polity Styles we can apply to this 00.03 HI-FI INK visual prompt.`,
      },
    ];
  }

  const extractedTopics = [];
  const seen = new Set();

  // Match bold bullet headers or markdown subheadings
  const boldPointRegex = /(?:^|\n)\s*(?:[•*-]|\d+\.|#{2,4})\s*\*\*?([^*\n:]{3,42})\*\*?/g;
  let m;
  while ((m = boldPointRegex.exec(cleanText)) !== null) {
    const topic = m[1]
      .replace(/^[🔹⚡🧮📚🎲•*-]+\s*/, '')
      .replace(/:$/, '')
      .trim();
    const lower = topic.toLowerCase();
    if (
      topic.length >= 3 &&
      !seen.has(lower) &&
      !lower.includes('omnicortex citation') &&
      !lower.includes('transport notice') &&
      !lower.includes('archive halt')
    ) {
      seen.add(lower);
      extractedTopics.push(topic);
    }
    if (extractedTopics.length >= 4) break;
  }

  const fallbackGems = isOperator
    ? [
        {
          label: 'Actions & Karma',
          point: 'Action Economy',
          prompt: `How many actions do you get here, and should you spend 1 Karma on: ${prompt}?`,
        },
        {
          label: '2d10 Odds & Target CR',
          point: '2d10 Resolution',
          prompt: `What target CR and Advantage/Crit modifiers apply to your roll for: ${prompt}?`,
        },
        {
          label: 'CP / AP Cost Check',
          point: 'Character Ledger',
          prompt: `What does this cost in CP or Award Points (AP) for your build on: ${prompt}?`,
        },
      ]
    : [
        {
          label: 'Tune Encounter CR',
          point: 'CR & Action Parity',
          prompt: `What Challenge Rating (CR) should we set for our table on: ${prompt}?`,
        },
        {
          label: 'EUFT Credit Price',
          point: 'Economatrix Proof',
          prompt: `What is the EUFT credit value and salvage cost for our session on: ${prompt}?`,
        },
        {
          label: 'Cross-Squad Hook',
          point: 'Cross-Squad Pacing',
          prompt: `How can we link "${prompt}" to our other active squads?`,
        },
      ];

  if (extractedTopics.length > 0) {
    const derived = extractedTopics.slice(0, 3).map((topic) => ({
      label: topic.length > 30 ? `${topic.slice(0, 28)}…` : topic,
      point: topic,
      prompt: isOperator
        ? `Explain "${topic}" briefly for your character.`
        : `Show how we can use or adjust "${topic}" in our session.`,
    }));
    for (const extra of fallbackGems) {
      if (derived.length >= 2) break;
      if (!derived.some((g) => g.label.toLowerCase() === extra.label.toLowerCase())) {
        derived.push(extra);
      }
    }
    return derived;
  }

  // Intent-aware fallback gems
  return fallbackGems;
}

/**
 * Deterministically synthesizes role-accurate follow-up suggestions when omitted by transport.
 * Hidden behind the compact "Follow up" button in the UI until clicked.
 */
function deriveFallbackFollowUps({ prompt = '', isOperator = false, intent = 'QUICK_RULING', isHalted = false, missingTerms = [] } = {}) {
  if (isHalted) {
    const subject = (missingTerms && missingTerms[0]) || 'this missing entry';
    return isOperator
      ? [
          `Want me to build a custom rules-legal "${subject}" option for your sheet, or stick to published catalog entries?`,
          `Which Tech Level (TL 0-5) and Faction background fit your character best?`,
        ]
      : [
          `Should we build a custom Modular Matrix profile for "${subject}" or adapt an existing Bestiary entry?`,
          `What target CR should we aim "${subject}" at for our table?`,
        ];
  }

  if (intent === 'VISUAL_CRISP_SYNTHESIS') {
    return isOperator
      ? [
          `Want a Preset C 5-view character sheet or a Preset B close-up portrait for your Folio?`,
          `Should your gear look pristine or battle-worn to match your Origin?`,
        ]
      : [
          `Want a Preset D establishing shot to set this scene for our squad?`,
          `Should we mix in a second polity palette to hint at covert allegiance?`,
        ];
  }

  return isOperator
    ? [
        `Do you want to take an extra Skill Tier action at -5/-10 or set up Aim (+2) / Guard (+2 DR) first?`,
        `Would spending 1 Karma ("I Got This") or saving Award Points (AP) help your build more here?`,
      ]
    : [
        `Should we adjust Target CR (CR 15 vs. CR 20) or cover to match our squad's action count?`,
        `What consequence clock should advance next if our Operators clear or fail this check?`,
      ];
}

/**
 * Parses `<bastion_followup>` JSON metadata out of raw LLM / fallback text, returning:
 *  - `cleanText`: compact visible response with zero trailing Socratic clutter or raw tags
 *  - `followUps`: 1-2 pre-generated Socratic appends (hidden until "Follow up" is clicked)
 *  - `gems`: 2-4 clickable Continuation Gems tied to points in the content
 */
export function parseAndEnrichBastionTurnPayload(
  rawText = '',
  {
    prompt = '',
    role = BASTION_ROLES.ARCHITECT,
    intent = 'QUICK_RULING',
    isHalted = false,
    missingTerms = [],
  } = {}
) {
  const isOperator = String(role || '').toLowerCase() === BASTION_ROLES.OPERATOR;
  const raw = String(rawText || '');
  let parsedFollowUps = [];
  let parsedGems = [];

  const tagMatch = raw.match(/<bastion_followup>([\s\S]*?)<\/bastion_followup>/i);
  if (tagMatch && tagMatch[1]) {
    const inner = tagMatch[1]
      .trim()
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
    try {
      const parsed = JSON.parse(inner);
      if (Array.isArray(parsed?.followUps)) {
        parsedFollowUps = parsed.followUps
          .map((item) => (typeof item === 'string' ? item.trim() : String(item?.text || item?.question || '').trim()))
          .filter(Boolean)
          .slice(0, 3);
      }
      if (Array.isArray(parsed?.gems)) {
        parsedGems = parsed.gems
          .map((g) => {
            if (!g) return null;
            if (typeof g === 'string') {
              const clean = g.trim();
              return clean
                ? {
                    label: clean.slice(0, 34),
                    point: clean,
                    prompt: isOperator
                      ? `Continue on "${clean}" for your character.`
                      : `Continue on "${clean}" for our session.`,
                  }
                : null;
            }
            const label = String(g.label || g.point || g.title || '').trim();
            const gemPrompt = String(g.prompt || '').trim();
            if (!label) return null;
            return {
              label: label.length > 36 ? `${label.slice(0, 34)}…` : label,
              point: String(g.point || label).trim(),
              prompt:
                gemPrompt ||
                (isOperator
                  ? `Continue in detail on "${label}" for your character.`
                  : `Continue in detail on "${label}" for our session.`),
            };
          })
          .filter(Boolean)
          .slice(0, 4);
      }
    } catch {}
  }

  const cleanText = stripStreamingFollowupTag(raw);

  const followUps =
    parsedFollowUps.length > 0
      ? parsedFollowUps
      : deriveFallbackFollowUps({ prompt, isOperator, intent, isHalted, missingTerms });

  const gems =
    parsedGems.length > 0
      ? parsedGems
      : deriveGemsFromContentPoints(cleanText, { prompt, isOperator, intent, isHalted, missingTerms });

  return {
    cleanText,
    followUps,
    gems,
  };
}

/**
 * Composes the complete layered BASTION system prompt for a given role, intent, session, directives, and RAG context.
 */
export const composeBastionSystemPrompt = ({
  role = BASTION_ROLES.ARCHITECT,
  intent = 'QUICK_RULING',
  sessionState = null,
  ragContext = '',
  contextData = null,
  archiveCoverage = null,
  customDirectives = '',
  safetyBoundaries = null,
} = {}) => {
  const normalizedRole =
    String(role || '').trim().toLowerCase() === BASTION_ROLES.OPERATOR
      ? BASTION_ROLES.OPERATOR
      : BASTION_ROLES.ARCHITECT;

  const layers = [
    BASTION_STATIC_AXIOMS_PREFIX,
    BASTION_ROLE_DIRECTIVES[normalizedRole],
    INTENT_OUTPUT_PROFILES[intent] || INTENT_OUTPUT_PROFILES.QUICK_RULING,
    BASTION_TURN_TRAILER_DIRECTIVE,
  ];

  if (intent === 'VISUAL_CRISP_SYNTHESIS') {
    const presetGuide = Object.values(CRISP_FORM_PRESETS)
      .map((p) => `- ${p.name} (Preset ${p.key}): ${p.formText}`)
      .join('\n');
    const skinGuide = Object.values(CANONICAL_FACTION_SKINS)
      .map((s) => `- ${s.name}: Style=${s.settingStyle} | Palette=${s.palette} | Arch/Tech=${s.archTech} | Negative=${s.negativeTokens}`)
      .join('\n');
    layers.push(
      `[00.03 HI-FI INK VISUAL MATRIX REFERENCE (SSOT v${SSOT_VERSION})]:\n6 Canonical Shot FORM Templates:\n${presetGuide}\n\nCanonical 12 Secular Polities + Indigenous Thorn:\n${skinGuide}\n\nBase Rendering Tokens: ${HIFI_INK_BASE_RENDERING}\nBase Negative Tokens: ${HIFI_INK_BASE_NEGATIVE}`
    );
  }

  const resolvedSafety = safetyBoundaries || sessionState?.safetyBoundaries || null;
  if (resolvedSafety && (resolvedSafety.lines || resolvedSafety.veils)) {
    layers.push(
      `[ACTIVE TABLETOP SAFETY BOUNDARIES]:\n` +
        `${resolvedSafety.lines ? `- Hard Lines (NEVER include or reference): ${resolvedSafety.lines}\n` : ''}` +
        `${resolvedSafety.veils ? `- Soft Veils (keep off-screen / fade to black): ${resolvedSafety.veils}` : ''}`.trim()
    );
  }

  const resolvedDirectives = String(customDirectives || sessionState?.customDirectives || '').trim();
  if (resolvedDirectives) {
    layers.push(`[USER CUSTOM DIRECTIVES]:\n${resolvedDirectives}`);
  }

  if (archiveCoverage?.shouldHalt) {
    layers.push(
      `[MANDATORY ARCHIVE HALT ACTIVE]: The requested subject (${(archiveCoverage.missingTerms || []).join(', ') || 'unindexed parameter'}) was NOT found in the canonical Omnicortex archive and the user did NOT request extrapolation. You MUST HALT immediately, inform the user clearly that this information is unavailable in canonical records, and DO NOT extrapolate or invent stats unless the user explicitly asks to extrapolate.`
    );
  }

  if (sessionState) {
    const multiGroupBlock = buildMultiGroupPromptEnvelope(sessionState);
    if (multiGroupBlock) {
      layers.push(multiGroupBlock);
    }
  }

  if (ragContext) {
    layers.push(ragContext);
  }

  if (contextData) {
    // Strip any internal GM fields if in Operator mode and compact raw universeState objects
    const isOperator = normalizedRole === BASTION_ROLES.OPERATOR;
    const safeContext = sanitizeBastionContextData(contextData, isOperator);
    layers.push(`ACTIVE WORKSPACE CONTEXT:\n${JSON.stringify(safeContext, null, 2)}`);
  }

  return layers.join('\n\n');
};

const BASTION_SYSTEM_PROMPT = BASTION_STATIC_AXIOMS_PREFIX;

/**
 * Parses dice rolling commands like /roll 2d10+4, /roll 2d10+4 vs 15, /roll 2d10+4 adv vs 15,
 * /roll 3d10kh2+4 vs 15, or /roll 2d10+4 crit:19 fumble:3 vs 16.
 * Supports Canonical v6 2d10 Dual Resolution (Advantage/Disadvantage +1d10 keep 2, Crit +10, Fumble flat -10)
 * while maintaining full backward compatibility with .total / .margin / .targetDc properties.
 */
export const parseRollCommand = (command, options = {}) => {
  let cleaned = String(command || '').trim();
  let inlineAdv = false;
  let inlineDis = false;
  let inlineCritThreshold = null;
  let inlineFumbleThreshold = null;

  // Parse optional inline crit:<n> and fumble:<n> tokens
  const critMatch = cleaned.match(/\bcrit:(\d+)\b/i);
  if (critMatch) {
    inlineCritThreshold = parseInt(critMatch[1], 10);
    cleaned = cleaned.replace(critMatch[0], ' ').replace(/\s+/g, ' ').trim();
  }
  const fumbleMatch = cleaned.match(/\bfumble:(\d+)\b/i);
  if (fumbleMatch) {
    inlineFumbleThreshold = parseInt(fumbleMatch[1], 10);
    cleaned = cleaned.replace(fumbleMatch[0], ' ').replace(/\s+/g, ' ').trim();
  }

  // Parse optional inline adv/advantage or dis/disadvantage tokens
  if (/\b(adv|advantage)\b/i.test(cleaned)) {
    inlineAdv = true;
    cleaned = cleaned.replace(/\b(adv|advantage)\b/gi, ' ').replace(/\s+/g, ' ').trim();
  }
  if (/\b(dis|disadv|disadvantage)\b/i.test(cleaned)) {
    inlineDis = true;
    cleaned = cleaned.replace(/\b(dis|disadv|disadvantage)\b/gi, ' ').replace(/\s+/g, ' ').trim();
  }

  const match = cleaned.match(
    /^(?:\/r(?:oll)?\s+)?(\d+)?d(\d+)(?:k([hl])(\d+))?(?:\s*([+-])\s*(\d+))?(?:\s+(?:vs|dc|cr|target)\s+(\d+))?$/i
  );
  if (!match) {
    return {
      success: false,
      error: 'Invalid roll command. Format: /roll [count]d[sides]+[mod] [adv|dis] [vs CR] (e.g. /roll 2d10+4 vs 15)'
    };
  }

  let count = parseInt(match[1] || 1, 10);
  const sides = parseInt(match[2], 10);
  const keepDir = match[3] ? match[3].toLowerCase() : null;
  const keepCount = match[4] ? parseInt(match[4], 10) : null;
  const sign = match[5] || '+';
  const mod = parseInt(match[6] || 0, 10) * (sign === '-' ? -1 : 1);
  const targetCr = match[7] !== undefined ? parseInt(match[7], 10) : (options.targetCr ?? options.targetDc ?? null);

  const wantAdv = Boolean(options.advantage || inlineAdv || (count === 3 && sides === 10 && keepDir === 'h' && keepCount === 2));
  const wantDis = Boolean(options.disadvantage || inlineDis || (count === 3 && sides === 10 && keepDir === 'l' && keepCount === 2));
  // Advantage and Disadvantage cancel 1-for-1 per canonical v6 rules
  const advantageMode = wantAdv && !wantDis ? 'advantage' : wantDis && !wantAdv ? 'disadvantage' : 'normal';

  const isStandard2d10Check = (count === 2 && sides === 10) || (count === 3 && sides === 10 && keepCount === 2);
  const diceToRoll = isStandard2d10Check && advantageMode !== 'normal' ? 3 : count;

  const overrideDice = Array.isArray(options.diceOverride) ? options.diceOverride : null;
  const allRolledDice = [];
  for (let i = 0; i < diceToRoll; i++) {
    const r = overrideDice && overrideDice[i] !== undefined
      ? Number(overrideDice[i])
      : Math.floor(Math.random() * sides) + 1;
    allRolledDice.push(r);
  }

  let keptRolls = [...allRolledDice];
  if (isStandard2d10Check && allRolledDice.length >= 3 && advantageMode !== 'normal') {
    const sorted = [...allRolledDice].sort((a, b) => (advantageMode === 'advantage' ? b - a : a - b));
    keptRolls = sorted.slice(0, 2);
    count = 2;
  } else if (keepDir && keepCount && keepCount < allRolledDice.length) {
    const sorted = [...allRolledDice].sort((a, b) => (keepDir === 'h' ? b - a : a - b));
    keptRolls = sorted.slice(0, keepCount);
  }

  const sum = keptRolls.reduce((acc, v) => acc + v, 0);
  const d1 = keptRolls[0] ?? 0;
  const d2 = keptRolls[1] ?? 0;
  const is2d10 = count === 2 && sides === 10;
  const isDouble = is2d10 && d1 === d2;

  const critThreshold = Number(options.critThreshold ?? inlineCritThreshold ?? 20);
  const fumbleThreshold = Number(options.fumbleThreshold ?? inlineFumbleThreshold ?? 2);

  const isNat20 = is2d10 && d1 === 10 && d2 === 10;
  const isNat2 = is2d10 && d1 === 1 && d2 === 1;
  const isCriticalSuccess = is2d10 && sum >= critThreshold;
  const isCriticalFumble = is2d10 && sum <= fumbleThreshold;

  // Natural total (d1 + d2 + mod) preserved on .total for invariant compatibility;
  // Canonical v6 Crit (+10) and Fumble (flat -10 dice) exposed on .effectiveTotal & .effectiveMargin.
  const total = sum + mod;
  const margin = targetCr !== null ? total - targetCr : null;
  const effectiveSum = isCriticalSuccess ? sum + 10 : isCriticalFumble ? -10 : sum;
  const effectiveTotal = effectiveSum + mod;
  const effectiveMargin = targetCr !== null ? effectiveTotal - targetCr : null;

  let outcomeText = `Rolled ${effectiveTotal}`;
  let degreeDetails = '';

  if (targetCr !== null) {
    const isSuccess = isCriticalSuccess ? true : isCriticalFumble ? false : effectiveMargin >= 0;
    if (isCriticalSuccess) {
      outcomeText = isNat20
        ? `⚡ CRITICAL TRIUMPH (Nat 20 [10,10] -> Effective ${effectiveTotal})`
        : `⚡ EXPANDED CRITICAL (Dice ${sum} -> Effective ${effectiveTotal})`;
    } else if (isCriticalFumble) {
      outcomeText = isNat2
        ? `💀 CRITICAL FUMBLE (Snake Eyes [1,1] -> Effective ${effectiveTotal})`
        : `💀 EXPANDED FUMBLE (Dice ${sum} -> Effective ${effectiveTotal})`;
    } else if (effectiveMargin >= 10) {
      outcomeText = '🌟 Masterful Success (+10 Margin)';
    } else if (effectiveMargin >= 5) {
      outcomeText = '✅ Superior Success (+5 Margin)';
    } else if (effectiveMargin >= 0) {
      outcomeText = '☑️ Success (Note: Defender Wins Ties on Opposed Rolls)';
    } else if (effectiveMargin <= -10) {
      outcomeText = '💥 Severe Failure (-10 Margin)';
    } else if (effectiveMargin <= -5) {
      outcomeText = '❌ Clear Failure (-5 Margin)';
    } else {
      outcomeText = '⚠️ Marginal Failure';
    }

    const marginStr = `Margin: ${margin >= 0 ? `+${margin}` : margin} vs CR ${targetCr}`;
    let fateStr = 'Axis 2: Standard';
    if (isCriticalSuccess) {
      fateStr = `Axis 2: Critical (+10 Effective -> ${effectiveTotal}, 2x Base Weapon Dice, Vitality-first unless explicit property states otherwise${isNat20 ? ', +1 Karma' : ''})`;
    } else if (isCriticalFumble) {
      fateStr = `Axis 2: Fumble (Flat -10 Dice -> ${effectiveTotal}, Situational Complication)`;
    } else if (isDouble) {
      fateStr = isSuccess
        ? `Axis 2: Doubles [${d1},${d2}] — Minor Narrative Boon`
        : `Axis 2: Doubles [${d1},${d2}] — Minor Complication`;
    }
    if (advantageMode !== 'normal') {
      fateStr += ` | ${advantageMode.toUpperCase()} [${allRolledDice.join(',')} -> kept ${d1},${d2}]`;
    }
    degreeDetails = `${marginStr} | ${fateStr}`;
  } else if (is2d10) {
    if (isCriticalSuccess) {
      outcomeText = `⚡ CRITICAL TRIUMPH [${d1},${d2}] — Effective Total ${effectiveTotal}`;
      degreeDetails = `+10 Crit Bonus, 2x Base Weapon Dice, Vitality-first (LAW-06)${isNat20 ? ', +1 Karma' : ''}`;
    } else if (isCriticalFumble) {
      outcomeText = `💀 CRITICAL FUMBLE [${d1},${d2}] — Effective Total ${effectiveTotal}`;
      degreeDetails = `Flat -10 Rolled Dice & Situational Complication`;
    } else if (isDouble) {
      outcomeText = `🎲 Doubles Rolled [${d1},${d2}] (Total ${total})`;
      degreeDetails = 'Axis 2: Triggers Minor Boon (on success) or Complication (on failure)';
    } else {
      outcomeText = `2d10 Check Total: ${total}`;
      degreeDetails = `Natural Sum: ${sum} | Modifier: ${mod >= 0 ? `+${mod}` : mod}`;
    }
  }

  const advSuffix = advantageMode === 'advantage' ? ' (ADV)' : advantageMode === 'disadvantage' ? ' (DIS)' : '';
  const exprBase = `${count}d${sides}${mod !== 0 ? (mod > 0 ? `+${mod}` : mod) : ''}${advSuffix}`;
  const expr = targetCr !== null ? `${exprBase} vs CR ${targetCr}` : exprBase;

  return {
    success: true,
    count,
    sides,
    rolls: keptRolls,
    allRolledDice,
    allDice: allRolledDice,
    advantageMode,
    advantageState: advantageMode,
    d1,
    d2,
    mod,
    modifier: mod,
    total,
    effectiveSum,
    effectiveTotal,
    targetCr,
    targetDc: targetCr,
    margin,
    effectiveMargin,
    isDouble,
    isNat20,
    isNat2,
    isCriticalSuccess,
    isCrit: isCriticalSuccess,
    isCriticalFumble,
    isFumble: isCriticalFumble,
    outcomeText,
    degreeDetails,
    expr
  };
};

const GEMINI_FLASH_MODELS = [
  'gemini-3.8-flash',
  'gemini-flash-latest',
  'gemini-3.5-flash-lite',
  'gemini-flash-lite-latest'
];

let cachedWorkingGeminiModel = null;

export const resetGeminiModelCache = () => {
  cachedWorkingGeminiModel = null;
};

/**
 * Attempts to fetch content from Local LLM Router, Cloud Function geminiProxy, or Google Generative AI API
 * with session-cached Flash model selection and optional SSE streaming (`options.onStreamChunk`).
 */
export const fetchGeminiContent = async (apiKey, requestBody, options = {}) => {
  const skipLocalInference = Boolean(options?.skipLocalInference);
  const onStreamChunk = typeof options?.onStreamChunk === 'function' ? options.onStreamChunk : null;
  const preferredModel = typeof options?.preferredModel === 'string' && options.preferredModel.trim()
    ? options.preferredModel.trim()
    : (typeof requestBody?.preferredModel === 'string' && requestBody.preferredModel.trim()
      ? requestBody.preferredModel.trim()
      : null);

  // 1. Check for Local Inference (llama.cpp -> Ollama automated cascade) if configured in UserSettings and not skipped
  const rawPlatform = (typeof localStorage !== 'undefined' && localStorage.getItem('aiPlatform')) || '';
  const configuredEndpoint = typeof localStorage !== 'undefined'
    ? (localStorage.getItem('customEndpoint') || localStorage.getItem('tangent_local_llm_endpoint'))
    : null;
  const localExplicit = typeof localStorage !== 'undefined' && localStorage.getItem('tangent_local_llm_enabled') === 'true';

  if (
    !skipLocalInference &&
    (rawPlatform === 'custom' || rawPlatform === 'local' || localExplicit || (!apiKey && !rawPlatform && Boolean(configuredEndpoint)))
  ) {
    try {
      const { resolveIntelligenceTier, callAutomatedInferencePipeline } = await import('./aimeTierRouter.ts');
      const sysText = requestBody?.systemInstruction?.parts?.[0]?.text || '';
      const userParts = (requestBody?.contents || [])
        .map(c => (c.parts || []).map(p => p.text || '').join('\n'))
        .join('\n\n');
      const fullPrompt = sysText ? `${sysText}\n\n${userParts}` : userParts;
      const enforceJson = requestBody?.generationConfig?.responseMimeType === 'application/json';
      const tierConfig = resolveIntelligenceTier({ actionText: userParts });

      let accumulatedLocal = '';
      const pipelineResult = await callAutomatedInferencePipeline({
        llamaEndpoint: configuredEndpoint || 'http://localhost:8080',
        ollamaEndpoint: 'http://localhost:11434',
        prompt: fullPrompt,
        tier: tierConfig,
        enforceJson,
        onChunk: onStreamChunk
          ? (piece) => {
              accumulatedLocal += piece;
              onStreamChunk(piece, accumulatedLocal);
            }
          : undefined
      });

      if (pipelineResult && pipelineResult.text) {
        return {
          candidates: [
            {
              content: {
                parts: [{ text: pipelineResult.text }]
              }
            }
          ]
        };
      }
    } catch (localErr) {
      console.warn('[BASTION] Local inference cascade unavailable, falling back:', localErr);
    }
  }

  // 2. If no browser API key, check for authenticated Cloud Function geminiProxy
  if (!apiKey) {
    let idToken = await getFreshFirebaseIdToken(auth, false);
    const proxyUrl = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GEMINI_PROXY_URL) || '/geminiProxy';
    if (idToken) {
      const proxyCandidates = Array.from(
        new Set([preferredModel, cachedWorkingGeminiModel, ...GEMINI_FLASH_MODELS].filter(Boolean))
      );
      let lastProxyError = null;
      for (const candidateModel of proxyCandidates) {
        try {
          const sendProxyRequest = (bearerToken) => fetch(proxyUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${bearerToken}`
            },
            body: JSON.stringify({
              model: candidateModel,
              contents: requestBody?.contents,
              systemInstruction: requestBody?.systemInstruction,
              generationConfig: requestBody?.generationConfig,
              tools: requestBody?.tools
            })
          });

          let proxyRes = await sendProxyRequest(idToken);
          if (proxyRes.status === 401) {
            const refreshedToken = await getFreshFirebaseIdToken(auth, true);
            if (refreshedToken && refreshedToken !== idToken) {
              idToken = refreshedToken;
              proxyRes = await sendProxyRequest(idToken);
            }
          }
          if (proxyRes.ok) {
            cachedWorkingGeminiModel = candidateModel;
            const json = await proxyRes.json();
            const txt = json?.candidates?.[0]?.content?.parts?.find(p => typeof p?.text === 'string')?.text || '';
            if (onStreamChunk && txt) {
              onStreamChunk(txt, txt);
            }
            return json;
          }

          let errJson = null;
          try {
            errJson = await proxyRes.json();
          } catch {}
          const rawProxyErr = errJson?.error?.message || (typeof errJson?.error === 'string' ? errJson.error : '') || `HTTP ${proxyRes.status}`;
          const safeProxyErr = redactGeminiSecret(rawProxyErr, apiKey);
          lastProxyError = new Error(`Gemini Proxy Error (${proxyRes.status}): ${safeProxyErr}`);
          if (
            proxyRes.status === 404 ||
            /no longer available|not found|disallowed gemini model/i.test(safeProxyErr)
          ) {
            continue;
          }
          throw lastProxyError;
        } catch (proxyErr) {
          const safeErr = proxyErr instanceof Error
            ? new Error(redactGeminiSecret(proxyErr.message, apiKey))
            : new Error('Cloud Function geminiProxy request failed.');
          lastProxyError = safeErr;
          if (/Gemini Proxy Error \(404\)|no longer available|not found|disallowed gemini model/i.test(safeErr.message)) {
            continue;
          }
          console.warn('[BASTION] Cloud Function geminiProxy fallback error:', safeErr.message);
          throw safeErr;
        }
      }
      if (lastProxyError) {
        throw lastProxyError;
      }
    }

    throw new Error('No Gemini API key available. Please check your key in Settings or obtain one from https://aistudio.google.com/app/apikey');
  }

  let lastError = null;
  const candidateModels = Array.from(
    new Set([preferredModel, cachedWorkingGeminiModel, ...GEMINI_FLASH_MODELS].filter(Boolean))
  );

  for (const model of candidateModels) {
    try {
      const useSse = Boolean(onStreamChunk);
      const endpointAction = useSse ? 'streamGenerateContent?alt=sse' : 'generateContent';
      const { preferredModel: _ignoredPreferredModel, ...apiRequestBody } = requestBody || {};
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:${endpointAction}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify(apiRequestBody)
      });

      if (useSse && response.ok && response.body) {
        cachedWorkingGeminiModel = model;
        const reader = response.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let accumulated = '';
        let sseBuffer = '';
        const collectedFunctionCalls = [];

        const processSseLine = (rawLine) => {
          const trimmed = rawLine.trim();
          if (!trimmed.startsWith('data:')) return;
          const payload = trimmed.slice(5).trim();
          if (!payload || payload === '[DONE]') return;
          try {
            const evt = JSON.parse(payload);
            const evtParts = evt?.candidates?.[0]?.content?.parts || [];
            let piece = '';
            for (const part of evtParts) {
              if (typeof part?.text === 'string' && part.text) {
                piece += part.text;
              }
              if (part?.functionCall) {
                collectedFunctionCalls.push({
                  functionCall: part.functionCall,
                  ...(part.thoughtSignature ? { thoughtSignature: part.thoughtSignature } : {}),
                });
              }
            }
            if (piece) {
              accumulated += piece;
              onStreamChunk(piece, accumulated);
            }
          } catch {}
        };

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          sseBuffer += decoder.decode(value, { stream: true });
          const lines = sseBuffer.split('\n');
          sseBuffer = lines.pop() || '';
          for (const line of lines) {
            processSseLine(line);
          }
        }
        if (sseBuffer.trim()) {
          processSseLine(sseBuffer);
        }

        const resultParts = [];
        if (accumulated) {
          resultParts.push({ text: accumulated });
        }
        for (const fcPart of collectedFunctionCalls) {
          resultParts.push(fcPart);
        }

        return {
          candidates: [
            {
              content: {
                parts: resultParts
              }
            }
          ]
        };
      }

      const data = await response.json();

      if (response.ok) {
        cachedWorkingGeminiModel = model;
        const txt = data?.candidates?.[0]?.content?.parts?.find(p => typeof p?.text === 'string')?.text || '';
        if (onStreamChunk && txt) {
          onStreamChunk(txt, txt);
        }
        return data;
      }

      const errorMsg = redactGeminiSecret(data?.error?.message || `HTTP ${response.status}`, apiKey);
      const lowerErr = errorMsg.toLowerCase();
      const isKeyOrBillingError =
        response.status === 401 ||
        response.status === 402 ||
        response.status === 403 ||
        lowerErr.includes('api key') ||
        lowerErr.includes('api_key') ||
        lowerErr.includes('prepayment') ||
        lowerErr.includes('unregistered');

      if (isKeyOrBillingError) {
        throw new Error(
          `Personal Gemini API Key Error (${response.status}): ${errorMsg} (Update or clear your key in Settings > AI Core to use the System Proxy.)`
        );
      }

      // Stop immediately on malformed/bad request errors without mislabeling as API key errors
      if (response.status === 400 || lowerErr.includes('invalid')) {
        throw new Error(`Gemini Request Error (${response.status}): ${errorMsg}`);
      }
      
      // If model is deprecated or not found, try next candidate
      if (errorMsg.includes('no longer available') || errorMsg.includes('not found') || response.status === 404) {
        lastError = new Error(`[${model}]: ${errorMsg}`);
        continue;
      }

      throw new Error(errorMsg);
    } catch (err) {
      const safeErr = new Error(redactGeminiSecret(err?.message || 'Gemini request failed', apiKey));
      lastError = safeErr;
      const msg = safeErr.message || '';
      if (
        msg.includes('Gemini API Key Error') ||
        msg.includes('Gemini Request Error') ||
        msg.includes('Invalid Gemini API Key')
      ) {
        throw safeErr;
      }
      if (msg.includes('no longer available') || msg.includes('not found') || msg.includes('404')) {
        continue;
      }
      throw safeErr;
    }
  }

  throw lastError || new Error('Failed to reach Gemini API with available models.');
};

/**
 * Resolves deterministic local math proof snippets when running in offline/fallback cognition
 * so Operators and Architects still receive grounded calculations without an active LLM endpoint.
 */
async function buildOfflineDeterministicToolSupplement(prompt, effectiveRole, sessionState) {
  const lower = String(prompt || '').toLowerCase();
  const executedTools = [];
  try {
    const { DBMFunctionRegistry } = await import('../engine/ai/DBMFunctionRegistry.ts');
    if (/\b(economatrix|credit|tsc|euft|purchase cr|crafting cr|wealth score)\b/.test(lower)) {
      const crMatch = lower.match(/\bcr\s*(\d+)\b/i) || lower.match(/\b(\d+)\s*cr\b/i);
      const wsMatch = lower.match(/\bws\s*(\d+)\b/i) || lower.match(/wealth\s*(?:score)?\s*(\d+)/i);
      const itemCr = crMatch ? parseInt(crMatch[1], 10) : 18;
      const wealthScore = wsMatch ? parseInt(wsMatch[1], 10) : 15;
      const res = await DBMFunctionRegistry.executeToolCall(
        { name: 'evaluate_economatrix_acquisition', args: { itemCr, wealthScore } },
        { role: effectiveRole }
      );
      executedTools.push({ name: 'evaluate_economatrix_acquisition', args: { itemCr, wealthScore }, result: res });
    } else if (/\b(called shot|headshot|limb|disabled|destroyed)\b/.test(lower)) {
      const loc = lower.includes('optic') || lower.includes('sensor')
        ? 'optics'
        : lower.includes('leg')
          ? 'legs'
          : lower.includes('arm')
            ? 'arms'
            : 'head';
      const res = await DBMFunctionRegistry.executeToolCall(
        { name: 'resolve_called_shot', args: { targetLocation: loc, incomingDamage: 18, armorDr: 4, targetMaxHp: 30 } },
        { role: effectiveRole }
      );
      executedTools.push({ name: 'resolve_called_shot', args: { targetLocation: loc, incomingDamage: 18, armorDr: 4 }, result: res });
    } else if (
      effectiveRole === BASTION_ROLES.ARCHITECT &&
      /\b(multi-group|multiple groups|both squads|split party|encounter budget)\b/.test(lower)
    ) {
      const groupsArg = Array.isArray(sessionState?.sessionGroups) && sessionState.sessionGroups.length > 0
        ? sessionState.sessionGroups.map((g) => ({
            name: g.name || g.id,
            partySize: Math.max(1, (sessionState.groupPersonasByGroupId?.[g.id] || []).length || 4),
            averageSkillRank: 6,
            averageAttrMod: 3,
            averageHpPct: 100,
          }))
        : undefined;
      const res = await DBMFunctionRegistry.executeToolCall(
        { name: 'evaluate_multi_group_encounter', args: { groups: groupsArg, threatTier: 'standard' } },
        { role: effectiveRole }
      );
      executedTools.push({ name: 'evaluate_multi_group_encounter', args: { threatTier: 'standard' }, result: res });
    }
  } catch {}
  return executedTools;
}

function summarizeExcerpt(rawText = '', maxLen = 260) {
  const normalized = String(rawText || '').replace(/\s+/g, ' ').trim();
  if (!normalized || normalized.length <= maxLen) return normalized;
  const slice = normalized.slice(0, maxLen);
  const lastSentence = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('! '), slice.lastIndexOf('? '));
  if (lastSentence >= Math.floor(maxLen * 0.5)) {
    return `${slice.slice(0, lastSentence + 1).trim()}`;
  }
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace >= Math.floor(maxLen * 0.6) ? slice.slice(0, lastSpace) : slice;
  return `${cut.trimEnd()}…`;
}

function formatBastionAlertNote(alertMessage = '') {
  const cleanAlert = String(alertMessage || '')
    .replace(/\r?\n\s*\*?\s*/g, ' — ')
    .replace(/\s+/g, ' ')
    .trim();
  return cleanAlert ? `\n> **Notice:** ${cleanAlert}\n` : '';
}

/**
 * Formats a helpful, concise, role-accurate offline/fallback BASTION response honoring:
 *  - Operator ("you" / "your")
 *  - Architect ("we" / "us" / "our")
 *  - Strict Missing-Data Halt (never extrapolates unless explicitly requested)
 */
function buildRoleAwareFallbackReply({
  prompt,
  effectiveRole,
  intent = 'QUICK_RULING',
  sessionState,
  ragResults = [],
  toolCalls = [],
  archiveCoverage = null,
  alertMessage = '',
}) {
  const isOperator = effectiveRole === BASTION_ROLES.OPERATOR;
  const groupName = sessionState?.activeTargetGroup?.name || null;
  const personaName =
    sessionState?.effectivePersona?.['char-name'] ||
    sessionState?.effectivePersona?.name ||
    null;

  if (archiveCoverage?.shouldHalt) {
    let haltBody = buildMissingDataHaltReply({
      prompt,
      effectiveRole,
      missingTerms: archiveCoverage.missingTerms,
      reason: archiveCoverage.reason,
    });
    if (alertMessage) {
      haltBody += `\n${formatBastionAlertNote(alertMessage).trimEnd()}`;
    }
    return haltBody;
  }

  if (intent === 'VISUAL_CRISP_SYNTHESIS') {
    const crisp = buildCrispVisualPrompt({ prompt });
    const lead = isOperator
      ? `**HI-FI INK Prompt (${crisp.preset.name} • ${crisp.skin.name})** for **your** concept:\n\n`
      : `**HI-FI INK Prompt (${crisp.preset.name} • ${crisp.skin.name})** for **our** scene:\n\n`;
    return `${lead}\`\`\`text\n${crisp.formattedPrompt}\n\`\`\``;
  }

  let text = isOperator
    ? `Here is the key rule summary for **your** question${personaName ? ` (**${personaName}**${groupName ? ` • ${groupName}` : ''})` : ''}:\n`
    : `Here is the key rule summary for **our** session${
        sessionState?.sessionGroups?.length > 1
          ? ` (${sessionState.sessionGroups.length} active groups)`
          : groupName
            ? ` (**${groupName}**)`
            : ''
      }:\n`;

  if (alertMessage) {
    text += formatBastionAlertNote(alertMessage);
  }

  if (toolCalls.length > 0) {
    for (const tc of toolCalls) {
      const summaryLine = tc.result?.summary || JSON.stringify(tc.result);
      text += `\n- **Quick Calculation (\`${tc.name}\`):** ${summaryLine}`;
    }
    text += '\n';
  }

  if (ragResults.length > 0) {
    for (const { chunk } of ragResults.slice(0, 2)) {
      text += `\n- **${chunk.title}** *(${chunk.citation})*: ${summarizeExcerpt(chunk.text, 260)}`;
    }
  } else {
    text += isOperator
      ? `\nAsk me about **your** 2d10 combat odds, **your** 150-CP / AP build, gear prices, or rules checks.`
      : `\nAsk what **we** want to check: 150-CP / AP math, encounter CRs, gear pricing, or multi-group pacing.`;
  }

  return text.trim();
}

/**
 * Sends a chat prompt to BASTION (3-Tier AI Cascade + Epistemic RAG + Strict Missing-Data Halt + Bounded Tool Loop).
 * Every turn generates compact visible content PLUS hidden `followUps` (revealed when "Follow up" is clicked)
 * and clickable `gems` mapped to the content points.
 * @param {Record<string, any>} [options]
 */
export const sendBastionChatMessage = async (options = {}) => {
  const {
    prompt,
    history = [],
    contextData = null,
    role = null,
    sessionState = null,
    customDirectives = '',
    safetyBoundaries = null,
    enableTools = true,
    apiKey: explicitApiKey,
    onStreamChunk = null,
  } = options;
  const apiKey = explicitApiKey !== undefined ? explicitApiKey : getGeminiApiKey();
  await loadCompendiumSeedDataset().catch(() => {});

  const globalSession =
    typeof globalThis !== 'undefined' ? globalThis.__TANGENT_BASTION_SESSION__ : null;
  const resolvedSession = sessionState || globalSession || null;

  const rawRole =
    role ||
    sessionState?.effectiveRole ||
    contextData?.role ||
    globalSession?.effectiveRole ||
    BASTION_ROLES.ARCHITECT;
  const effectiveRole =
    String(rawRole).trim().toLowerCase() === BASTION_ROLES.OPERATOR ||
    String(rawRole).trim().toLowerCase() === 'operative' ||
    String(rawRole).trim().toLowerCase() === 'player'
      ? BASTION_ROLES.OPERATOR
      : BASTION_ROLES.ARCHITECT;

  // Immediate X-Card / Tabletop Safety Interrupt (zero questions asked)
  if (isSafetyInterruptPrompt(prompt)) {
    const isOp = effectiveRole === BASTION_ROLES.OPERATOR;
    const xCardText = isOp
      ? `**X-Card Acknowledged — Scene Paused**\n\nCurrent topic halted immediately with no explanation required. Tell me where **you** would like to resume or pivot next.`
      : `**X-Card Acknowledged — Scene Paused**\n\nCurrent content halted immediately with zero questions asked. Let **us** fade to black or pivot **our** scene whenever ready.`;
    const enrichedSafety = parseAndEnrichBastionTurnPayload(xCardText, {
      prompt,
      role: effectiveRole,
      intent: 'QUICK_RULING',
      isHalted: false,
    });
    if (typeof onStreamChunk === 'function') {
      onStreamChunk(enrichedSafety.cleanText, enrichedSafety.cleanText);
    }
    return {
      text: enrichedSafety.cleanText,
      followUps: enrichedSafety.followUps,
      gems: enrichedSafety.gems,
      isHalted: false,
      isSafetyPause: true,
      ragResults: [],
      citations: [],
      ragCitations: [],
      toolCalls: [],
      role: effectiveRole,
      intent: 'QUICK_RULING',
      isSimulated: false,
    };
  }

  const intent = classifyBastionIntent(prompt, resolvedSession || contextData);

  // Epistemic-filtered RAG retrieval (Operators NEVER receive [Architect Notes & Railguards])
  const ragResults = queryOmnicortexRAG(prompt, {
    topK: 5,
    role: effectiveRole,
  });
  const ragContext = formatRagContextForBastion(ragResults, effectiveRole);
  const citations = ragResults.map((r) => ({
    id: r.chunk.id,
    title: r.chunk.title,
    citation: r.chunk.citation,
    category: r.chunk.category,
    score: r.score,
  }));

  // Strict Missing-Data Halt Gate: ALWAYS halt & inform user when requested info is unavailable; extrapolate ONLY by request
  const archiveCoverage = evaluateArchiveCoverageAndExtrapolation({
    prompt,
    ragResults,
    contextData,
    intent,
  });

  if (archiveCoverage.shouldHalt) {
    const haltRaw = buildMissingDataHaltReply({
      prompt,
      effectiveRole,
      missingTerms: archiveCoverage.missingTerms,
      reason: archiveCoverage.reason,
    });
    const enrichedHalt = parseAndEnrichBastionTurnPayload(haltRaw, {
      prompt,
      role: effectiveRole,
      intent,
      isHalted: true,
      missingTerms: archiveCoverage.missingTerms,
    });
    if (typeof onStreamChunk === 'function') {
      onStreamChunk(enrichedHalt.cleanText, enrichedHalt.cleanText);
    }
    return {
      text: enrichedHalt.cleanText,
      followUps: enrichedHalt.followUps,
      gems: enrichedHalt.gems,
      isHalted: true,
      missingTerms: archiveCoverage.missingTerms,
      ragResults: [],
      citations: [],
      ragCitations: [],
      toolCalls: [],
      role: effectiveRole,
      intent,
      isSimulated: false,
    };
  }

  const safeStreamChunk =
    typeof onStreamChunk === 'function'
      ? (delta, accumulated) => {
          onStreamChunk(delta, stripStreamingFollowupTag(accumulated));
        }
      : null;

  if (!hasAvailableAiTransport(apiKey)) {
    const offlineTools = await buildOfflineDeterministicToolSupplement(
      prompt,
      effectiveRole,
      resolvedSession
    );
    const fallbackRaw = buildRoleAwareFallbackReply({
      prompt,
      effectiveRole,
      intent,
      sessionState: resolvedSession,
      ragResults,
      toolCalls: offlineTools,
      archiveCoverage,
    });
    const enrichedFallback = parseAndEnrichBastionTurnPayload(fallbackRaw, {
      prompt,
      role: effectiveRole,
      intent,
      isHalted: Boolean(archiveCoverage.shouldHalt),
      missingTerms: archiveCoverage.missingTerms,
    });
    if (typeof onStreamChunk === 'function') {
      onStreamChunk(enrichedFallback.cleanText, enrichedFallback.cleanText);
    }
    return {
      text: enrichedFallback.cleanText,
      followUps: enrichedFallback.followUps,
      gems: enrichedFallback.gems,
      isHalted: Boolean(archiveCoverage.shouldHalt),
      ragResults,
      citations,
      ragCitations: citations,
      toolCalls: offlineTools,
      role: effectiveRole,
      intent,
      isSimulated: true,
    };
  }

  try {
    const rawFormattedHistory = (Array.isArray(history) ? history : [])
      .filter((m) => m && !m.isGreeting && typeof m.text === 'string' && m.text.trim())
      .map((m) => ({
        role: m.sender === 'user' || m.role === 'user' ? 'user' : 'model',
        text: m.text.trim(),
      }));

    // Gemini API requires conversation history to start with a 'user' turn and alternate roles.
    while (rawFormattedHistory.length > 0 && rawFormattedHistory[0].role !== 'user') {
      rawFormattedHistory.shift();
    }

    const alternatedHistory = [];
    for (const turn of rawFormattedHistory) {
      const prevTurn = alternatedHistory[alternatedHistory.length - 1];
      if (prevTurn && prevTurn.role === turn.role) {
        prevTurn.parts[0].text = `${prevTurn.parts[0].text}\n\n${turn.text}`;
      } else {
        alternatedHistory.push({
          role: turn.role,
          parts: [{ text: turn.text }],
        });
      }
    }

    const MAX_HISTORY = 20;
    const truncatedHistory = alternatedHistory.slice(-MAX_HISTORY);
    while (truncatedHistory.length > 0 && truncatedHistory[0].role !== 'user') {
      truncatedHistory.shift();
    }

    const systemPromptContent = composeBastionSystemPrompt({
      role: effectiveRole,
      intent,
      sessionState: resolvedSession,
      ragContext,
      contextData,
      archiveCoverage,
      customDirectives: customDirectives || resolvedSession?.customDirectives || '',
      safetyBoundaries: safetyBoundaries || resolvedSession?.safetyBoundaries || null,
    });

    const contents = [...truncatedHistory];
    const lastHistTurn = contents[contents.length - 1];
    if (lastHistTurn && lastHistTurn.role === 'user') {
      if (lastHistTurn.parts?.[0]?.text !== String(prompt || '').trim()) {
        lastHistTurn.parts[0].text = `${lastHistTurn.parts[0].text}\n\n${prompt}`;
      }
    } else {
      contents.push({
        role: 'user',
        parts: [{ text: prompt }]
      });
    }

    let toolsPayload = undefined;
    let registryInstance = null;
    if (enableTools) {
      try {
        const { DBMFunctionRegistry } = await import('../engine/ai/DBMFunctionRegistry.ts');
        registryInstance = DBMFunctionRegistry;
        const decls = DBMFunctionRegistry.getDeclarations(effectiveRole);
        if (decls.length > 0) {
          toolsPayload = [{ functionDeclarations: decls }];
        }
      } catch {}
    }

    const executedToolCalls = [];
    let data = await fetchGeminiContent(
      apiKey,
      {
        systemInstruction: { parts: [{ text: systemPromptContent }] },
        contents,
        ...(toolsPayload ? { tools: toolsPayload } : {}),
      },
      {
        onStreamChunk: safeStreamChunk,
      }
    );

    // Bounded Neuro-Symbolic Function-Calling Loop (max 3 hops)
    let hop = 0;
    while (registryInstance && hop < 3) {
      const candidateParts = data?.candidates?.[0]?.content?.parts || [];
      const pendingCalls = candidateParts.filter((p) => p && p.functionCall);
      if (pendingCalls.length === 0) break;
      hop++;

      const modelTurnParts = [];
      const fnResponseParts = [];
      for (const part of pendingCalls) {
        const fc = part.functionCall;
        const toolRes = await registryInstance.executeToolCall(
          { name: fc.name, args: fc.args || {} },
          { role: effectiveRole }
        );
        executedToolCalls.push({
          name: fc.name,
          args: fc.args || {},
          result: toolRes,
        });
        modelTurnParts.push({
          functionCall: { name: fc.name, args: fc.args || {} },
          ...(part.thoughtSignature ? { thoughtSignature: part.thoughtSignature } : {}),
        });
        fnResponseParts.push({
          functionResponse: {
            name: fc.name,
            response: { result: toolRes },
          },
        });
      }

      contents.push({ role: 'model', parts: modelTurnParts });
      contents.push({ role: 'user', parts: fnResponseParts });

      data = await fetchGeminiContent(
        apiKey,
        {
          systemInstruction: { parts: [{ text: systemPromptContent }] },
          contents,
          ...(toolsPayload ? { tools: toolsPayload } : {}),
        },
        { onStreamChunk: safeStreamChunk }
      );
    }

    let finalParts = data?.candidates?.[0]?.content?.parts || [];
    let replyText = finalParts
      .map((p) => (typeof p?.text === 'string' ? p.text : ''))
      .join('')
      .trim();

    if (!replyText && executedToolCalls.length > 0) {
      data = await fetchGeminiContent(
        apiKey,
        {
          systemInstruction: { parts: [{ text: systemPromptContent }] },
          contents,
        },
        { onStreamChunk: safeStreamChunk }
      );
      finalParts = data?.candidates?.[0]?.content?.parts || [];
      replyText = finalParts
        .map((p) => (typeof p?.text === 'string' ? p.text : ''))
        .join('')
        .trim();
    }

    if (!replyText) {
      throw new Error('No response content returned from BASTION AI.');
    }

    const enriched = parseAndEnrichBastionTurnPayload(replyText, {
      prompt,
      role: effectiveRole,
      intent,
      isHalted: Boolean(archiveCoverage.shouldHalt),
      missingTerms: archiveCoverage.missingTerms,
    });

    let finalVisibleText = enriched.cleanText;

    // Append up to 2 unique citation badges if RAG matches were found and not already in reply
    if (ragResults.length > 0 && !finalVisibleText.includes('Omnicortex Citation:')) {
      const uniqueCitations = Array.from(
        new Set(ragResults.map((r) => r?.chunk?.citation).filter(Boolean))
      ).slice(0, 2);
      if (uniqueCitations.length > 0) {
        finalVisibleText += `\n\n> 📚 *Omnicortex Citation: ${uniqueCitations.join(' • ')}*`;
      }
    }

    if (typeof onStreamChunk === 'function') {
      onStreamChunk('', finalVisibleText);
    }

    return {
      text: finalVisibleText,
      followUps: enriched.followUps,
      gems: enriched.gems,
      isHalted: Boolean(archiveCoverage.shouldHalt),
      ragResults,
      citations,
      ragCitations: citations,
      toolCalls: executedToolCalls,
      role: effectiveRole,
      intent,
      isSimulated: false,
    };
  } catch (err) {
    console.warn('BASTION API Error:', err);
    const offlineTools = await buildOfflineDeterministicToolSupplement(
      prompt,
      effectiveRole,
      resolvedSession
    );
    const fallbackRaw = buildRoleAwareFallbackReply({
      prompt,
      effectiveRole,
      intent,
      sessionState: resolvedSession,
      ragResults,
      toolCalls: offlineTools,
      archiveCoverage,
      alertMessage: redactGeminiSecret(err?.message || 'Live inference unreachable — switched to local cognition', apiKey),
    });
    const enrichedErr = parseAndEnrichBastionTurnPayload(fallbackRaw, {
      prompt,
      role: effectiveRole,
      intent,
      isHalted: Boolean(archiveCoverage.shouldHalt),
      missingTerms: archiveCoverage.missingTerms,
    });
    return {
      text: enrichedErr.cleanText,
      followUps: enrichedErr.followUps,
      gems: enrichedErr.gems,
      isHalted: Boolean(archiveCoverage.shouldHalt),
      ragResults,
      citations,
      ragCitations: citations,
      toolCalls: offlineTools,
      role: effectiveRole,
      intent,
      isSimulated: true,
    };
  }
};

/**
 * Selective Field Generation with BASTION
 * Generates content ONLY for checked fields; leaves unselected fields unmapped/untouched.
 * Supports both canonical ({ selectedFields, currentValues, userPrompt, elementType })
 * and ContextMenu alias ({ targetFields, editFormData, customInstruction, currentConfig }) parameters.
 */
export const generateSelectiveFields = async ({
  selectedFields = [],
  targetFields = [],
  currentValues = null,
  editFormData = null,
  userPrompt = '',
  customInstruction = '',
  elementType = '',
  componentType = '',
  currentConfig = null,
  campaignContext = {}
} = {}) => {
  const resolvedFields = Array.isArray(selectedFields) && selectedFields.length > 0
    ? selectedFields
    : (Array.isArray(targetFields) ? targetFields : []);
  const resolvedValues = currentValues || editFormData || {};
  const activeElementType = elementType || componentType || currentConfig?.label || 'Element';
  const resolvedPrompt = (userPrompt || customInstruction || resolvedValues.name || resolvedValues.title || '').trim();

  if (resolvedFields.length === 0) {
    return { success: false, error: 'No fields were selected for BASTION generation.' };
  }

  if (!resolvedPrompt) {
    return { success: false, error: 'BASTION generation prompt is required. Please enter instructions or select a theme preset.' };
  }

  const apiKey = getGeminiApiKey();

  // Extract surrounding campaign parameters if provided
  const tl = campaignContext.techLevel ?? resolvedValues.tl ?? resolvedValues.tech_level ?? 3;
  const ml = campaignContext.metaLevel ?? resolvedValues.ml ?? resolvedValues.meta_level ?? 1;
  const project = campaignContext.projectName || 'Tangent Universe';
  const parentNode = campaignContext.activeNodeTitle || '';

  // If generating a Character or Character Persona, synthesize the 5 canonical database pillars
  const isCharacterType = /character|persona|npc|operative|adversary|personnel/i.test(activeElementType);
  let characterSynthesis = null;
  if (isCharacterType) {
    characterSynthesis = synthesizeCharacterWithBastion({
      prompt: resolvedPrompt,
      techLevel: tl,
      preferredArchetype: resolvedValues['char-archetype'] || null,
      preferredSpecies: resolvedValues['char-species'] || null,
      preferredFaction: resolvedValues['char-faction'] || null,
      preferredOrigin: resolvedValues['char-origin'] || null,
      preferredOccupation: resolvedValues['char-occu'] || null
    });
  }

  // If no live AI transport (API key, Local LLM, or authenticated geminiProxy), return structured simulation fallback for selected fields ONLY
  const buildSelectiveFallback = () => {
    const fallbackResults = {};
    const entryName = resolvedValues.name || resolvedValues.title || resolvedPrompt;
    const titles = {
      'Story Arc': `The ${entryName || 'Derelict Nebula'} Crisis`,
      'Character': characterSynthesis?.character['char-name'] || `Commander ${entryName || 'Vane'}, Tangent Operator`,
      'Location': `Outpost ${entryName || 'Zeta-9'} Sector`,
      'Encounter': `Ambush at ${entryName || 'Perimeter Gamma'}`,
      'Faction': `The ${entryName || 'Obsidian Syndicate'}`,
      'Species': `The ${entryName || 'Kaelen'} Species`,
      'Equipment': `TL-${tl} ${entryName || 'Tactical Scanner'}`,
      'Weaponry': `TL-${tl} ${entryName || 'Plasma Rifle'}`
    };

    resolvedFields.forEach(field => {
      // If synthesizing a character, draw directly from the 5 pillars database result
      if (characterSynthesis?.character && characterSynthesis.character[field] !== undefined) {
        fallbackResults[field] = characterSynthesis.character[field];
      } else if (['title', 'name', 'char-name'].includes(field)) {
        fallbackResults[field] = characterSynthesis?.character['char-name'] || titles[activeElementType] || `${entryName || 'Tactical'} ${activeElementType || 'Module'}`;
      } else if (['type', 'category'].includes(field)) {
        fallbackResults[field] = activeElementType || 'Standard';
      } else if (['content', 'description'].includes(field)) {
        fallbackResults[field] = isCharacterType
          ? characterSynthesis?.character?.backstory || `[BASTION TACTICAL OPERATOR]\nPillars: ${characterSynthesis?.pillars?.archetype?.name} · ${characterSynthesis?.pillars?.species?.name} · ${characterSynthesis?.pillars?.faction?.name} · ${characterSynthesis?.pillars?.origin?.name} · ${characterSynthesis?.pillars?.occupation?.name}`
          : `[BASTION TACTICAL BRIEFING - ${project.toUpperCase()}]\nOverview: Entry generated for "${entryName}" under Tech Level ${tl} protocols and Meta Level ${ml} attunements${parentNode ? ` within parent node "${parentNode}"` : ''}. Grounded in Tangent SFF RPG mechanics.`;
      } else if (['mechanic', 'mechanics'].includes(field)) {
        fallbackResults[field] = `2d10 Dual Resolution check (Unopposed Baseline CR 15, Defender wins ties). Calibrated for TL-${tl} / ML-${ml}.`;
      } else if (['guide'].includes(field)) {
        fallbackResults[field] = `Tactical Deployment Guide for ${entryName}: Utilize cover (+2 Half / +4 Full) and Skill Tier action economy.`;
      } else if (['note', 'notes', 'char-motive', 'char-concept', 'char-style'].includes(field)) {
        fallbackResults[field] = characterSynthesis?.character[field] || `Architect Note: Profile details generated for "${entryName}". Grounded in campaign context (${project}, TL-${tl}).`;
      } else if (['char-archetype', 'archetype'].includes(field)) {
        fallbackResults[field] = characterSynthesis?.pillars?.archetype?.name || 'The Sentinel';
      } else if (['char-species', 'species'].includes(field)) {
        fallbackResults[field] = characterSynthesis?.pillars?.species?.name || 'Human (Base)';
      } else if (['char-faction', 'faction'].includes(field)) {
        fallbackResults[field] = characterSynthesis?.pillars?.faction?.name || 'Incorporated Planetary Syndication';
      } else if (['char-origin', 'origin'].includes(field)) {
        fallbackResults[field] = characterSynthesis?.pillars?.origin?.name || 'Urban';
      } else if (['char-occu', 'occupation'].includes(field)) {
        fallbackResults[field] = characterSynthesis?.pillars?.occupation?.name || 'Soldier';
      } else if (['tl', 'tech_level'].includes(field)) {
        fallbackResults[field] = Number(tl);
      } else if (['ml', 'meta_level'].includes(field)) {
        fallbackResults[field] = Number(ml);
      } else if (field === 'vitals' && characterSynthesis?.character) {
        fallbackResults[field] = {
          health: characterSynthesis.character.health ?? 30,
          vitality: characterSynthesis.character.vitality ?? 30,
          structure: characterSynthesis.character.structure ?? 60
        };
      } else if (field === 'fivePillars' && characterSynthesis?.pillars) {
        fallbackResults[field] = {
          archetype: characterSynthesis.pillars.archetype?.name,
          species: characterSynthesis.pillars.species?.name,
          faction: characterSynthesis.pillars.faction?.name,
          origin: characterSynthesis.pillars.origin?.name,
          occupation: characterSynthesis.pillars.occupation?.name
        };
      } else if (field === 'stats' && characterSynthesis?.rawAttributes) {
        fallbackResults[field] = characterSynthesis.rawAttributes;
      } else if (['laws_of_physics', 'history', 'geography', 'biosphere', 'culture', 'points_of_interest', 'inhabitants', 'origin', 'practices', 'narrative-backstory', 'narrative-psychology', 'narrative-arcs', 'narrative-relationships', 'narrative-secrets', 'role', 'summary', 'primaryConflict', 'nicknames', 'socialClass', 'currentResidence', 'appearance', 'voice', 'clothing', 'mannerisms', 'positiveTraits', 'negativeTraits', 'likesDislikes', 'hobbies', 'personalityType', 'backstory', 'definingTrauma', 'greatestAccomplishment', 'childhoodEvents', 'keyRelationships', 'romanticHistory', 'worldview', 'theLie', 'theTruth', 'deepestFear', 'goals', 'stakes', 'plotHooks', 'tags'].includes(field)) {
        fallbackResults[field] = characterSynthesis?.character[field] || `Narrative details generated for "${entryName}". Grounded in campaign context (${project}, TL-${tl}, ML-${ml}).`;
      } else {
        fallbackResults[field] = `Generated ${field} for ${entryName || 'Standard'}`;
      }
    });

    return { success: true, generated: fallbackResults, data: fallbackResults };
  };

  if (!hasAvailableAiTransport(apiKey)) {
    return buildSelectiveFallback();
  }

  try {
    let characterPillarsContext = '';
    if (isCharacterType && characterSynthesis?.pillars) {
      const { archetype, species, faction, origin, occupation } = characterSynthesis.pillars;
      characterPillarsContext = `
CANONICAL CHARACTER CREATION 5 PILLARS:
- Archetype: "${archetype.name}" (${archetype.core_concept} / ${archetype.tactical_role})
- Species: "${species.name}"
- Faction: "${faction.name}"
- Origin: "${origin.name}"
- Occupation: "${occupation.name}"
CRITICAL MANDATE: Ground all generated fields strictly in these 5 canonical pillars from the Omnicortex game database. Do NOT invent new species, factions, or archetypes.`;
    }

    const activeSessionSnapshot =
      typeof globalThis !== 'undefined' ? globalThis.__TANGENT_BASTION_SESSION__ : null;
    const isOperatorFieldGen =
      String(campaignContext?.role || activeSessionSnapshot?.effectiveRole || '').toLowerCase() ===
      BASTION_ROLES.OPERATOR;

    const promptInstructions = `
You are BASTION, operating in a Modern Minimalist register (concise, plain-English, zero filler) for the Tangent Science Fantasy Roleplaying Game (SFF RPG).
${
  isOperatorFieldGen
    ? 'Frame any player-facing guidance in direct 2nd-person ("you" / "your").'
    : 'Frame any Architect notes in partnered plural ("we" / "our").'
}
Canonical Rules Guardrails (SSOT v6.310):
- Always use Challenge Rating (CR) — NEVER "DC". Always use Character Points (CP) and Award Points (AP, 1 AP = 1 CP) — NEVER "BP" or d20 mechanics.
- Resolution: 2d10 + Skill Rank + Attribute Mod vs. CR (Defender wins ties; Unopposed baseline CR 15). Crits (Nat 20 = +10 roll + 2x base dice) do NOT automatically bypass Vitality (LAW-06).
- Vitals, Skills & Pillars: Base 30 Vitality / 30 Health (60 SP Constructs / 320 SP FBC; zero Stamina pool scaling; STA/WIS Toughness down to 0; 6-layer mitigation incl. Shield MP = 5*Field DR). LAW-04: 60 Free Skill Ranks (60 SR) + 6 Free Background Traits (2 Faction + 2 Origin + 2 Occupation) + -1 CP on all Recommended Features; optional 80-CP Archetype guidance (LAW-58); LAW-59 40 CP * Stage Companion Capacity; LAW-60 Highest-Complexity + Disconnected Component Credits (+25% 0-Socket surcharge), Regime 1 Power Armor via Mecha Forge, TL5 2 CP floor; 0 KP Essence (Overchannel Burn = 2 unmitigated Vitality/pt, LAW-54). Use canonical 88 skills (Alertness, Athletics, Ballistic, Attune, Vocation).

Campaign & Scenario Context:
- Project / Universe Name: "${project}"
- Tech Level (TL): ${tl}
- Meta Level / Psi (ML): ${ml}
${parentNode ? `- Surrounding Scenario Element Node: "${parentNode}"` : ''}
${characterPillarsContext}

The user is editing a story module element of type "${activeElementType}".
User Prompt / Instruction: "${resolvedPrompt || 'Generate detailed content appropriate for this element'}"

Current field values:
${JSON.stringify(resolvedValues, null, 2)}

CRITICAL REQUIREMENT: Generate content ONLY for the following selected fields: ${JSON.stringify(resolvedFields)}.
Do NOT generate or include any fields that are not in this selected fields list.

Return ONLY a valid, parseable JSON object where the keys match the selected fields (${resolvedFields.join(', ')}).
Example JSON format:
{
  ${resolvedFields.map(f => f === 'content' ? `"content": "<p>HTML formatted content here...</p>"` : `"${f}": "Generated text"`).join(',\n  ')}
}
Do not wrap in markdown backticks if possible, or use standard json formatting.
`;

    const data = await fetchGeminiContent(apiKey, {
      contents: [{ role: 'user', parts: [{ text: promptInstructions }] }],
      generationConfig: {
        responseMimeType: "application/json"
      }
    });

    const rawReply = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';

    // Strip markdown code block wrappers if present
    const cleanJsonStr = rawReply
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    // Extract JSON payload
    const jsonMatch = cleanJsonStr.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Unable to locate structured JSON in BASTION response.");
    }

    let parsedData;
    try {
      parsedData = JSON.parse(jsonMatch[0]);
    } catch (parseErr) {
      // Fallback recovery: sanitize raw linebreaks / unescaped characters inside string values
      try {
        const sanitized = jsonMatch[0]
          .replace(/\n/g, '\\n')
          .replace(/\r/g, '\\r')
          .replace(/\t/g, '\\t');
        parsedData = JSON.parse(sanitized);
      } catch (retryErr) {
        throw new Error(`SyntaxError in BASTION JSON response: ${parseErr.message}`);
      }
    }

    // Filter to ONLY selected fields
    const finalGenerated = {};
    resolvedFields.forEach(field => {
      if (parsedData[field] !== undefined) {
        finalGenerated[field] = parsedData[field];
      }
    });

    return { success: true, generated: finalGenerated, data: finalGenerated };
  } catch (err) {
    console.warn("BASTION Generation Error:", err);
    if (!apiKey) {
      return buildSelectiveFallback();
    }
    return { success: false, error: err.message };
  }
};

/**
 * Synthesizes a full Codex Matrix entry with BASTION tactical rules cognition,
 * dynamically tailored to the active subject category and selected parameters.
 */
export const synthesizeMatrixWithBastion = async ({
  matrix,
  datasetKey = '',
  profile = null,
  archetype = null,
  selectedModules = [],
  selectedCortexTraits = [],
  selectedCortexDisadvantages = [],
  selectedPillarSkills = [],
  selectedRecommendedFeatures = [],
  customAdjustmentsPayload = null,
  categoryParams = {},
  customDirectives = '',
  targetName = '',
  targetTechLevel = 3,
  targetMetaLevel = 0
}) => {
  const apiKey = getGeminiApiKey();
  const matrixId = String(matrix?.id || datasetKey || 'equipment').toLowerCase();
  const isProperty = Boolean(matrix?.isProperty);

  const archetypePrompt = archetype?.prompt || '';
  const suggestedName = archetype?.suggestedName || '';
  const nameDirective = targetName
    ? `DESIGNATION/NAME: "${targetName}"`
    : suggestedName
      ? `GENERATE an evocative, lore-grounded designation inspired by "${suggestedName}".`
      : `GENERATE an evocative, lore-grounded designation for this ${matrix?.label || 'entry'}.`;

  const fieldDefinitions = (matrix?.fields || [])
    .map(f => `- ${f.name} (${f.label}${f.options ? ` | options: ${f.options.join(', ')}` : ''})`)
    .join('\n');

  const paramLines = Object.entries(categoryParams || {})
    .filter(([, val]) => val !== undefined && val !== null && val !== '')
    .map(([key, val]) => `- ${key}: ${val}`)
    .join('\n');

  const modularLines = Array.isArray(selectedModules) && selectedModules.length > 0
    ? selectedModules
        .map(m => `- [${m.axisLabel || 'Concept Module'}] ${m.label} (${m.badge || 'Module'}): ${m.prompt}`)
        .join('\n')
    : '';

  const isSpeciesMatrix = matrixId === 'species';
  const isPillarMatrix = ['factions', 'origins', 'occupations', 'archetypes'].includes(matrixId);

  const cortexTraitLines = Array.isArray(selectedCortexTraits) && selectedCortexTraits.length > 0
    ? selectedCortexTraits
        .map(t => `- ${t.name} (ID: ${t.id} | ${t.cp ?? t.bp ?? 1} CP | ${t.trait_type || t.tier || 'Trait'}): ${t.mechanic || t.description || ''}`)
        .join('\n')
    : '';

  const cortexDisadvLines = isSpeciesMatrix && Array.isArray(selectedCortexDisadvantages) && selectedCortexDisadvantages.length > 0
    ? selectedCortexDisadvantages
        .map(d => `- ${d.name} (ID: ${d.id} | ${d.cp ?? d.refundCP ?? -2} CP): ${d.mechanic || d.description || ''}`)
        .join('\n')
    : '';

  const customAdjustmentsSummary = customAdjustmentsPayload?.promptSummary || '';

  const normalizedPillarSkills = Array.isArray(selectedPillarSkills)
    ? selectedPillarSkills
        .map(s => (typeof s === 'object' && s !== null ? (s.name || s.id || '') : String(s || '')))
        .map(s => s.trim())
        .filter(Boolean)
    : [];

  const normalizedRecommendedFeatures = Array.isArray(selectedRecommendedFeatures)
    ? selectedRecommendedFeatures
        .map(f => (typeof f === 'object' && f !== null ? (f.name || f.id || '') : String(f || '')))
        .map(f => f.trim())
        .filter(Boolean)
    : [];

  // Subject-specific canonical rules context (explicitly scoped per asset matrix)
  const subjectRulesByMatrix = {
    species: `CANONICAL SPECIES RULES (20 CP BIOLOGICAL / SYNTHETIC PACKAGE):
- Species are NON-PROPERTY biological or synthetic lineages (NO craft_dc, NO credit cost, NO UDU sockets).
- Populate species_type, size, parent_species, stigma, traits (array of canonical Cortex species trait IDs or names), disadvantages (array of species disadvantage IDs or names if applicable), movement_modes (array), description, mechanic, note, and 5-pillar recommendation arrays (recommended_factions, recommended_origins, recommended_occupations, recommended_skills, recommended_features).`,
    species_lineage: `CANONICAL MACRO-LINEAGE TAXONOMY RULES:
- Macro-Lineages define overarching evolutionary or synthetic clades (NO hardware costs or sockets).
- Populate classification, parent_clade, baseline_biology, typical_chassis, description, mechanic, and note.`,
    species_type: `CANONICAL SPECIES CHASSIS TYPE RULES:
- Chassis Types define fundamental structural biology (Humanoid, Synthetic, Energy, Plant, Silicate, etc.) with CP valuation and systemic rules.
- Populate cp, vital_systems, healing_model, grants_traits, description, mechanic, and note.`,
    species_size: `CANONICAL SPECIES SIZE & SCALE TIER RULES:
- Size tiers define physical footprint, STR modifier, Combat/Stealth modifier, Reach, and CP cost.
- Populate cp, size_index, str_mod, combat_mod, stealth_mod, reach, space, description, mechanic, and note.`,
    species_movement: `CANONICAL LOCOMOTION & MOVEMENT MODE RULES:
- Locomotion modes define tactical movement speeds, environmental traversal, maneuverability, and CP cost.
- Populate cp, classification, speed_ft, maneuverability, description, mechanic, and note.`,
    factions: `CANONICAL FACTION RULES (LAW-04 & LAW-37):
- Factions are NON-PROPERTY sociological polities, syndicates, houses, or orders (NO craft_dc/craft_cr, NO sockets, NO creature biology stats). Keep secular parity and zero Earth/religious terms (LAW-36/37).
- Populate all 7 Faction Framework sections: faction_type, archetype, prominent_species, capital_world, government_type, leadership, succession, description, key_themes, relationship_to_others, symbol_sigil, driving_mandate, motto, colloquialisms, wealth_modifier, primary_exports, economic_model, core_beliefs, social_structure, outsider_view, law_order, military_doctrine, key_units, naval_assets, unique_tech_materials, skill_package (20 Free Skill Ranks), traits (2 Free Background Traits at 0 CP), faction_traits, typical_archetypes, recommended_species, recommended_origins, recommended_occupations, recommended_skills, recommended_features (ALL receive -1 CP discount = 2 CP, min 1 CP), setting_style, context_palette, lighting_mood, image_prompt (00.03 HI-FI INK, lowercase void black, <4000 chars), scene_vignettes, mechanic, and note.`,
    archetypes: `CANONICAL ARCHETYPE RULES (OPTIONAL 80-CP GUIDANCE — LAW-58):
- Archetypes provide Optional Suggested 80-CP Guidance across 4 Spheres: Sentinels, Operatives, Visionaries, Savants (players may customize with 70 CP or Free-Build with 150 CP; NO creature biology stats or hardware sockets).
- Populate sphere, core_concept, quote, primary_attribute (+3 / 15 CP), secondary_attribute (+2 / 10 CP), essential_skills (array of 10 canonical 88 skills: 4 Trained + 6 Novice = 44 CP), signature_traits (array of 2 Archetype Traits), traits, archetype_guidance_cp (80), is_optional_guidance (true), mbti_type, tactical_role, recommended_occupations, recommended_origins, recommended_factions, description, and note.`,
    origins: `CANONICAL ORIGIN RULES (20 FREE SP + 2 FREE TRAITS — LAW-04):
- Origins define formative homeworlds and habitats with 20 Free Skill Ranks and 2 Free Background Traits at 0 CP (NO creature biology stats or hardware sockets).
- Populate habitat, skill_points (20), society_skills (array of 8-10 canonical skills), traits (array of selectable Origin Traits), archetypes (array), recommended_species, recommended_factions, recommended_occupations, recommended_skills, recommended_features (-1 CP discount), description, and note.`,
    occupations: `CANONICAL OCCUPATION RULES (20 FREE SP + 2 FREE TRAITS — LAW-04):
- Occupations define vocational careers with 20 Free Skill Ranks and 2 Free Background Traits at 0 CP (NO creature biology stats or hardware sockets).
- Populate field, skill_points (20), professional_skills (array of 8-10 canonical skills), traits (array of selectable Occupational Traits), archetypes (array), recommended_species, recommended_factions, recommended_origins, recommended_skills, recommended_features (-1 CP discount), description, and note.`,
    skills: `CANONICAL SKILL RULES (2d10 DUAL RESOLUTION):
- Populate type (mental/physical/social/combat/meta), subtype, is_specialization, base_skill, recommended_tl, recommended_ml, description, mechanic (governing attribute, CR 10/15/20/25 benchmarks, opposed rules), and note.`,
    features: `CANONICAL FEATURE RULES:
- Populate type, acquisition_type (Basic/Multiple/Staged/Multi/Staged), cp (1-10 CP), multi, staged, prerequisite (array), description, mechanic (exact passive modifier or active trigger), and note.`,
    trait: `CANONICAL SINGLE TRAIT RULES:
- Single standalone Trait record (1, 2, or 4 CP) — NOT a full species lineage or multi-trait package.
- Populate trait_type, tier, classification, cp, mechanic (exact 2d10 modifier, immunity, or situational rule), description, and note.`,
    traits: `CANONICAL SINGLE TRAIT RULES:
- Single standalone Trait record (1, 2, or 4 CP) — NOT a full species lineage or multi-trait package.
- Populate trait_type, tier, classification, cp, mechanic (exact 2d10 modifier, immunity, or situational rule), description, and note.`,
    disadvantages: `CANONICAL DISADVANTAGE / HINDRANCE RULES:
- Single standalone Flaw / Hindrance record granting a CP rebate (-1 to -4 CP).
- Populate category, severity, refundCP, trigger_condition, save_dc, mitigation, mechanic, description, and note.`,
    invocation: `CANONICAL INVOCATION / PSIONICS RULES (0 KP ESSENCE & LAW-54 OVERCHANNEL):
- Invocations are metaphysical powers channeled via Disciplines and Attune on 0 KP Essence / Aether-Cells (NO physical sockets or credit cost; Cantrips <= CR 14 cost 0 Essence; Overchannel Burn = 2 unmitigated Vitality damage per 1 Essence spent past 0, overflowing to Health at 0 Vitality).
- Populate discipline, meta_skill ("Attune" / Discipline), foundationAttribute, meta_level, manifestation_cr (express all prose mechanics as Manifestation CR, never "DC"), essence_cost, range, area, duration, description, mechanic (2d10 + Attune/Discipline vs Manifestation CR, saves, damage/effect, Nat 20 resonant surge, Overchannel Burn), and note.`,
    disciplines: `CANONICAL METAPHYSICAL DISCIPLINE RULES:
- Disciplines are foundational metaphysical schools (Attunement, Kinesis, Precognition, Telepathy, Translocation, Vitalism) — NOT single spell invocations.
- Populate tradition, governing_attribute, resonance_sphere, core_invocations, granted_skills, tier_progression, tenets, description, mechanic, and note.`,
    special_abilities: `CANONICAL SPECIAL ABILITY & EXOTIC TALENT RULES:
- Special Abilities are distinct 5+ CP apex, cyber-exotic, or supernatural talents (distinct from standard discipline spell invocations).
- Populate cp (default 5), discipline, action_type, focus_cost, cooldown, prerequisite, description, mechanic, and note.`,
    'meta-tech': `CANONICAL META-TECH ARTIFACT & CONDUIT RULES:
- Meta-Tech fuses physical fabrication (TL + Crafting CR + EUFT Credit Value) with metaphysical resonance (ML + Conduit Focus Capacity; 1 Socket = Rank 10, 2 Sockets = Rank 20, 3+ Sockets = Rank 30).
- Populate craft_dc (Crafting CR integer), cost, tech_level, meta_level, conduit_type, focus_capacity, imbued_invocation, attunement_req, description, mechanic (always write "CR" in prose, never "DC"), and note.`,
    companions: `CANONICAL COMPANION, DRONE & FAMILIAR RULES (LAW-59 / RIP-101):
- Companions use the Unified Species-Rooted Creature Engine with 40 CP x Stage Companion Capacity (+20 Familiar, +10 Mind Link, +10 Shared Senses; Union Surplus CP spent on Modular Union Aspect Kits; Staged Size Gate Stage 1-2 <= Large, Stage 3 Huge, Stage 4 Gargantuan).
- Populate companion_type, cp, chassis, size, loyalty, command_link, primary_role, attacks, traits, description, mechanic, and note.`,
    'modular-characters': `CANONICAL MODULAR CHARACTER & THREAT STAT BLOCK RULES (MCM):
- Modular Characters are encounter-ready NPCs, adversaries, and bosses scaled by Threat Tier (1-5) and Combat Role.
- Populate threatTier, bossType, role, faction, species, attributes, vitality, health, defense, dr, attacks, special_actions, tactics, loot_profile, description, mechanic, and note.`,
    'planetary-design': `CANONICAL PLANETARY DESIGN & 9-DIGIT TWP RULES (Q-304):
- Planetary systems use 9-Digit Tangent World Profile (TWP = Sp:S:A:H:P:G:L:TL:ML, Law 0-15, ML 0-5, Market Cap CR = (TL * 5) + 10, 19 Trade Tags incl. Mi Mining; mirror uwp = twp only for display compatibility).
- Populate twp, uwp, starport, size_code, atmosphere, hydrographics, population, government, law_level, trade_tags, hazards, dominant_factions, points_of_interest, description, mechanic, and note.`,
    world: `CANONICAL WORLD DOSSIER RULES (9-DIGIT TWP):
- World records chronicle named planetary spheres, biosphere ecology, settlements, and regional hooks (9-Digit TWP, Law 0-15, Market Cap CR = (TL * 5) + 10).
- Populate twp, starport, biome, dominant_factions, settlements, hazards, description, mechanic, and note.`,
    universe: `CANONICAL UNIVERSE & COSMOLOGY RULES:
- Universe frameworks establish macro-cosmological laws, timeline eras, FTL/metaphysical constants, and active pillars.
- Populate era, cosmology_laws, active_pillars, tech_ceiling, meta_ceiling, description, mechanic, and note.`,
    setting: `CANONICAL CAMPAIGN SETTING & SECTOR RULES:
- Campaign Settings define playable star sectors, flashpoint fronts, faction tensions, and tone directives.
- Populate sector_coordinates, dominant_factions, threat_rating, tone, key_locations, description, mechanic, and note.`,
    philosophy: `CANONICAL TANGENT PHILOSOPHY, CIVIC CREED & WORLDVIEW RULES:
- Philosophies define secular civic doctrines, Resonance methodologies, biomorphic/synthetic consensus worldviews, or interstellar faiths—grounded in Tangent's actual polities and species.
- Enforce strict secular parity on major polities: Impyrium Dominion (Code of the Forefathers / Heirloom Custodianship), Radiant Impyrium (militantly agnostic Secular Transcendence), Impyrium Ascendancy (The Path & The Consensus), and The Syndicate (strictly secular Technical Facilitation + non-deific reverence for 'the Lady') have ZERO state religions. Reserve open interstellar star-faith for Luminism (Path of Stars) and closed/entropic sects for cults.
- Metaphysics uses Essence only (0 KP ever spent on Metaphysics). Keep prose 100% endogenous (never use Sol Invictus, Imperial Truth, Machine Spirit, Eternal Flame, d20, DC, or BP).
- Populate name, origin, core_tenet, coreQuestion, coreDogmaTenets, resonance_orientation, cosmologyWorldview, practices, symbolsIconography, moralCodeTaboos, institutionalStructure, freeWill, truthEpistemology, disposition, description, and note.`,
    scene: `CANONICAL TACTICAL & NARRATIVE SCENE RULES:
- Scenes define encounter environments, lighting/gravity/atmosphere zones, interactive set-pieces, and opposition hooks.
- Populate scene_type, lighting_condition, gravity_zone, atmosphere_hazard, recommended_threats, loot_tier, description, mechanic, and note.`,
    societies: `CANONICAL SOCIETY SPHERE & GOVERNANCE INDEX RULES:
- Society entries define governance structures, legal codes, economic indices, and citizen rights.
- Populate sphere, index_rating, uwp_code, enforcement_agency, citizen_rights, restricted_tech, cultural_taboos, description, mechanic, and note.`,
    weaponry: `CANONICAL WEAPONRY & ARMAMENT RULES (LAW-56 EUFT, LAW-61/62 & 23 DAMAGE TYPES):
- Weaponry uses Crafting CR (craft_cr mirrored to craft_dc) to set EUFT Credit Value = round(10 * 4^(floor(CR/5)) * MicroModifier) where MicroModifier = {-5: 0.25, -2: 0.575, -1: 0.75, 0: 1.00, +1: 1.30, +2: 1.75, +3: 2.30, +4: 3.00} (CR 0 Flaw = 8 Cr floor). Use 23 Canonical Damage Types (8 Energy, 5 Kinetic, 6 Elemental, 4 Planar/Mind) and d10/d6 dice. LAW-62: Total_Pen = Innate_Type_Pen + max(Total_Mat_Pen, Edge_Upgrade_Pen) + Ammo_Pen (Hyper-Dense +2 Pen >= 1.90x RHA; Thermal Lance Base Pen 10; Weapon SP = round(Base_SP * I_S)). Always write "CR" in prose, never "DC".
- Populate weapon_category, damage, damage_type, penetration, range, rof, magazine, hands, weight, sockets, craft_cr, craft_dc, cost, description, mechanic, and note.`,
    armor: `CANONICAL ARMOR & SHIELD MATRIX RULES (LAW-51, LAW-56 & LAW-62):
- Armor uses Crafting CR (craft_cr mirrored to craft_dc), armor_domain (Bio/Cyber/Meta/Wearable) with Cross-Domain Diminishing Returns (Highest + ceil(Other/5)), Penetration reduction, and Energy Shield MP = 5 * Field DR (* Scale vehicular; 1+ MP blocks Called Shot/Precision/Sneak/Crit riders). LAW-62: RHA Steel anchor DR_RHA = 20 (alpha = 0.75), S_RHA = 20 SP (Unliving 0.5x, Broken <50% SP halves DR), use Aramid Ballistic Weave (never Kevlar per LAW-36). Always write "CR" in prose, never "DC".
- Populate armor_category, armor_domain, dr_kinetic, dr_energy, dr_exotic, field_dr, shield_mp, coverage, max_agi, armor_check_penalty, weight, sockets, craft_cr, craft_dc, cost, description, mechanic, and note.`,
    augmentations: `CANONICAL AUGMENTATION, CYBERWARE & BIOWARE RULES:
- Augmentations combine Crafting CR / EUFT Credit Cost with Body-Alteration Tiers (<20%, <50%, >50% FBC; no max strain) and UDU 10:1 Node/Socket installation.
- Populate augmentation_type, body_location, essence_cost, grade, activation, craft_dc, cost, modifiers, description, mechanic, and note.`,
    equipment: `CANONICAL TACTICAL HARDWARE & GEAR RULES (EUFT / TSC):
- Tactical Gear uses Crafting CR (stored in craft_dc) to set EUFT Credit Value = round(10 * 4^(floor(CR/5)) * MicroModifier[CR mod 5]). Always write "CR" in prose, never "DC".
- Populate gear_category, power_source, duration, weight, udu_slots, craft_dc, cost, description, mechanic (exact 2d10 skill bonuses or utility rules), and note.`,
    mecha: `CANONICAL MECHA, VEHICLE & STARSHIP CHASSIS RULES (LAW-57, LAW-60 & LAW-61):
- Pre-calculated table SP (never double-multiply). Per LAW-61, Hull DR = Base Plating DR * Scale (sub-Medium min 1 if Base > 0), Field DR = Base Field DR * Scale, Shield MP = 5 * Scaled Field DR, Shield Regen = Base Regen * Scale, and Weapon Penetration = Base Pen * Scale (Thermal Lance Base Pen 10). Class A Hull-Envelope systems add Standalone EUFT Value * Scale (Class B hardpoints add 1x).
- Populate chassis_class, size, crew, structure_points, armor_dr, shield_dr, shield_mp, speed, hardpoints, sensor_rating, craft_dc, cost, description, mechanic, and note.`,
    architecture: `CANONICAL ARCHITECTURE, FACILITY & STATION RULES (LAW-57, LAW-60 & LAW-61):
- Bare Civil Walls retain flat TL 0-5 DR (2/6/8/12/18/25); Military Armor Plating scales by Footprint Scale (Bulwark +5 * Footprint Scale). On Multi-Story structures (Stories > 1), Envelope Scale = Footprint Scale * Stories multiplies Envelope Mounts, Shield MP (5 * Scaled Field DR * Stories), Regen, and Class A Credits. 20% Mobile Tax is mutually exclusive between reserved Modules and +20% Civil Undercarriage credits.
- Populate facility_type, footprint, stories, udu_capacity, power_output, security_rating, modules, shield_dr, shield_mp, craft_dc, cost, description, mechanic, and note.`,
    other: `CANONICAL TRADE COMMODITY & EXOTIC PROPERTY RULES:
- Trade goods, reagents, and curiosities define cargo tonnage, legality class, containment requirements, and TSC market value.
- Populate property_subtype, trade_code, legality, containment_class, cargo_units, craft_dc, cost, description, mechanic, and note.`
  };

  const subjectGuidance = subjectRulesByMatrix[matrixId] || (
    isProperty
      ? `CANONICAL PROPERTY & HARDWARE RULES (EUFT / TSC):
- Hardware & property items use Crafting CR (stored in craft_dc) to determine Market Value via EUFT: Credit Value = round(10 * 4^(floor(CR/5)) * MicroModifier[CR mod 5]). Always write "CR" in prose, never "DC".
- Populate craft_dc, cost, durability/weight/slots where applicable, description, mechanic (exact 2d10 combat/utility rules, Penetration, DR, or modifiers), and note.`
      : `CANONICAL OMNICORTEX RULES (${matrix.name}):
- Non-property ${matrix.label} rules entry. Do NOT include fabrication credit costs, hardware sockets, or unrelated biological species stats.
- Populate all schema fields for ${matrix.name} with rules-accurate 2d10 Dual Resolution mechanics and lore.`
  );

  const traitDirectiveHeading = isSpeciesMatrix
    ? 'SELECTED SPECIES TRAITS (MUST INCLUDE IN TRAITS ARRAY & MECHANICS):'
    : isPillarMatrix
      ? `SELECTED ${matrix.name.toUpperCase()} PILLAR TRAITS (MUST INCLUDE IN TRAITS ARRAY & MECHANICS):`
      : 'SELECTED CORTEX TRAITS (MUST INCLUDE IN TRAITS ARRAY & MECHANICS):';

  const adjustmentsDirectiveHeading = isSpeciesMatrix
    ? 'CUSTOM SPECIES TRAIT & ADJOINING MODIFIER ADJUSTMENTS (WITH TRACKED CP COSTS):'
    : `SELECTED ${matrix.name.toUpperCase()} TRAIT PARAMETERS:`;

  const systemInstructions = `You are BASTION, operating in a Modern Minimalist Co-Architect register (concise, plain-English, zero filler) for the Tangent Science Fantasy Roleplaying Game (SFF RPG) CODEX Rules Builder.
Collaborate with the Architect in partnered "we" / "our" framing inside notes, strictly use CR and CP/AP (never DC or BP), and engineer balanced, rules-accurate content grounded in the canonical OMNICORTEX database.

TARGET MATRIX: ${matrix.name} (${matrix.label})
CATEGORY: ${matrix.category} (${matrix.description || ''})
${nameDirective}
CONCEPT / ARCHETYPE: ${archetype ? `${archetype.name} — ${archetypePrompt}` : `Canonical ${matrix.label} entry grounded in Tangent SFF RP lore and mechanics.`}
${modularLines ? `MODULAR CONCEPT MATRIX (COMBINED AXES):\n${modularLines}` : ''}
${paramLines ? `SELECTED SUBJECT PARAMETERS:\n${paramLines}` : ''}
${profile?.showTechLevel !== false ? `TECH LEVEL: TL ${targetTechLevel} (0: Archaic, 1: Industrial, 2: Modern, 3: Interstellar Cyber, 4: Quantum/Bioware, 5: Singularity)` : ''}
${profile?.showMetaLevel !== false ? `META LEVEL: ML ${targetMetaLevel} (0: None, 1: Latent, 2: Awakened, 3: Adept, 4: Master, 5: Cosmic)` : ''}
${cortexTraitLines ? `${traitDirectiveHeading}\n${cortexTraitLines}` : ''}
${cortexDisadvLines ? `SELECTED SPECIES DISADVANTAGES / FLAWS (MUST INCLUDE IN DISADVANTAGES ARRAY):\n${cortexDisadvLines}` : ''}
${normalizedPillarSkills.length > 0 ? `SELECTED 20-SP SKILL POOL SKILLS (FIXED 20 SP POOL — MUST INCLUDE IN SKILL POOL): ${normalizedPillarSkills.join(', ')}` : ''}
${normalizedRecommendedFeatures.length > 0 ? `SELECTED RECOMMENDED FEATURES (-1 CP DISCOUNT — MUST INCLUDE IN RECOMMENDED_FEATURES ARRAY): ${normalizedRecommendedFeatures.join(', ')}` : ''}
${customAdjustmentsSummary ? `${adjustmentsDirectiveHeading}\n${customAdjustmentsSummary}` : ''}
DIRECTIVES: ${customDirectives || `Adhere strictly to Tangent SFF RP canonical rules and schema for ${matrix.label}.`}

${subjectGuidance}

REQUIRED FIELDS TO POPULATE FOR ${matrix.name}:
${fieldDefinitions}

OUTPUT FORMAT:
Provide ONLY a valid JSON object matching the ${matrix.name} matrix fields. Ensure all selected subject parameters (${Object.keys(categoryParams || {}).join(', ')}) are respected and NO cross-domain fields leak into ${matrix.name}.
Return ONLY the raw JSON object.`;

  const explicitTraitEntries = (customAdjustmentsPayload?.traits?.length > 0)
    ? customAdjustmentsPayload.traits
    : (selectedCortexTraits || []).map(t => t.id || t.name).filter(Boolean);
  const explicitDisadvEntries = isSpeciesMatrix
    ? ((customAdjustmentsPayload?.disadvantages?.length > 0)
        ? customAdjustmentsPayload.disadvantages
        : (selectedCortexDisadvantages || []).map(d => d.id || d.name).filter(Boolean))
    : [];
  const moduleSuggestedTraitIds = Array.from(
    new Set(
      (selectedModules || [])
        .flatMap(m => Array.isArray(m.suggestedTraits) ? m.suggestedTraits : [])
        .filter(Boolean)
    )
  ).slice(0, 5);

  const applyCustomAdjustmentsToResult = (targetObj) => {
    if (!customAdjustmentsPayload) return targetObj;

    // Non-species matrices must NEVER receive Species biological package modifiers or CP overrides
    if (!isSpeciesMatrix) {
      return targetObj;
    }

    if (Array.isArray(customAdjustmentsPayload.modifiers) && customAdjustmentsPayload.modifiers.length > 0) {
      const existingMods = Array.isArray(targetObj.modifiers) ? targetObj.modifiers : [];
      targetObj.modifiers = [...customAdjustmentsPayload.modifiers, ...existingMods];
    }

    // Normalize attribute_modifiers from either array or plain object map { str: 1, ... }
    const rawAttrMods = customAdjustmentsPayload.attribute_modifiers;
    const normalizedAttrModArray = Array.isArray(rawAttrMods)
      ? rawAttrMods
      : (rawAttrMods && typeof rawAttrMods === 'object')
        ? Object.entries(rawAttrMods)
            .filter(([, val]) => Number(val) !== 0)
            .map(([attribute, val]) => ({ attribute, bonus: Number(val) }))
        : [];

    if (normalizedAttrModArray.length > 0) {
      targetObj.attribute_modifiers = normalizedAttrModArray;
      targetObj.inherent_attribute_modifiers = normalizedAttrModArray;
      targetObj.attributes = {
        ...(targetObj.attributes || {}),
        ...(customAdjustmentsPayload.attributes || {})
      };
      normalizedAttrModArray.forEach(({ attribute, bonus }) => {
        if (attribute && Number(bonus) !== 0) {
          targetObj[`bonus_${attribute.toLowerCase()}`] = Number(bonus);
        }
      });
    }

    // Normalize specific_skill_bonuses from either array or plain object map { Stealth: 2, ... }
    const rawSkillBonuses = customAdjustmentsPayload.specific_skill_bonuses;
    const normalizedSkillBonusArray = Array.isArray(rawSkillBonuses)
      ? rawSkillBonuses
      : (rawSkillBonuses && typeof rawSkillBonuses === 'object')
        ? Object.entries(rawSkillBonuses)
            .filter(([, val]) => Number(val) !== 0)
            .map(([skill, val]) => ({ skill_id: skill, skill, bonus: Number(val) }))
        : [];

    if (normalizedSkillBonusArray.length > 0) {
      targetObj.specific_skill_bonuses = normalizedSkillBonusArray;
    }

    if (typeof customAdjustmentsPayload.bonus_skills === 'number' && customAdjustmentsPayload.bonus_skills > 0) {
      targetObj.bonus_skills = customAdjustmentsPayload.bonus_skills;
      targetObj.skill_bundles = Math.floor(customAdjustmentsPayload.bonus_skills / 5);
    } else if (Array.isArray(customAdjustmentsPayload.bonus_skills) && customAdjustmentsPayload.bonus_skills.length > 0) {
      const existingRecSkills = Array.isArray(targetObj.recommended_skills) ? targetObj.recommended_skills : [];
      targetObj.recommended_skills = Array.from(new Set([...customAdjustmentsPayload.bonus_skills, ...existingRecSkills]));
    }

    if (Array.isArray(customAdjustmentsPayload.movement_modes) && customAdjustmentsPayload.movement_modes.length > 0) {
      const formattedModes = customAdjustmentsPayload.movement_modes
        .map(m => (typeof m === 'object' && m !== null ? `${m.mode || 'Custom'} (${m.speed || 30} ft)` : String(m)))
        .filter(Boolean);
      const existingModes = Array.isArray(targetObj.movement_modes) ? targetObj.movement_modes : [];
      const mergedModes = Array.from(new Set([...formattedModes, ...existingModes]));
      targetObj.movement_modes = mergedModes;
      targetObj.movement = mergedModes;
    }

    if (customAdjustmentsPayload.totalCP !== undefined) {
      targetObj.cp = customAdjustmentsPayload.totalCP;
      targetObj.bp = customAdjustmentsPayload.totalCP;
      targetObj.cp_cost = customAdjustmentsPayload.totalCP;
      targetObj.costs = {
        ...(targetObj.costs || {}),
        cp: customAdjustmentsPayload.totalCP,
        bp: customAdjustmentsPayload.totalCP
      };
    }

    return targetObj;
  };

  const buildMatrixFallback = () => {
    const resolvedName =
      targetName ||
      suggestedName ||
      `${archetype?.name || matrix.name} ${matrix.isProperty ? `Mk-${targetTechLevel}` : 'Prime'}`;

    const baseFallback = {
      ...(matrix.defaultValues || {}),
      ...categoryParams,
      name: resolvedName,
      description: archetypePrompt
        ? `${archetypePrompt}\n\nSynthesized via BASTION Local Cognition for the ${matrix.label} (${Object.entries(categoryParams || {}).map(([k, v]) => `${k}: ${v}`).join(', ') || `TL ${targetTechLevel} / ML ${targetMetaLevel}`}).`
        : `[BASTION LOCAL PROTOCOL]: Synthesized ${matrix.label} entry configured for ${Object.entries(categoryParams || {}).map(([k, v]) => `${k}: ${v}`).join(', ') || `TL ${targetTechLevel}, ML ${targetMetaLevel}`}.`,
      mechanic: isProperty
        ? `2d10 Dual Resolution mechanics calibrated for TL ${targetTechLevel} / ML ${targetMetaLevel}. Crafting CR: ${categoryParams?.craft_dc || matrix?.defaultValues?.craft_dc || (12 + targetTechLevel * 2)}.`
        : `Canonical 2d10 Dual Resolution mechanics for ${resolvedName} (${matrix.label}). ${
            selectedCortexTraits?.length
              ? `Selected ${matrix.name} Traits: ${selectedCortexTraits.map(t => `${t.name} (${t.cp ?? 1} CP — ${t.mechanic || 'Canonical trait'})`).join('; ')}. `
              : ''
          }${customAdjustmentsSummary ? `${customAdjustmentsSummary} ` : ''}${customDirectives || 'Standard CP/SP balance rules apply.'}`,
      note: `Synthesized locally via BASTION ${matrix.name} Matrix (${archetype?.name || 'Custom Profile'}).`,
      tech_level: targetTechLevel,
      meta_level: targetMetaLevel,
      tl: targetTechLevel,
      ml: targetMetaLevel
    };

    if (matrixId === 'species') {
      baseFallback.type = categoryParams.species_type || 'Humanoid';
      baseFallback.species_type = categoryParams.species_type || 'Humanoid';
      baseFallback.size = categoryParams.size || 'Medium';
      baseFallback.parent_species = categoryParams.parent_species || 'Independent Xenotypes';
      baseFallback.stigma = categoryParams.stigma || 'None';
      const fallbackTraits = explicitTraitEntries.length > 0
        ? explicitTraitEntries
        : moduleSuggestedTraitIds.length > 0
          ? moduleSuggestedTraitIds
          : ['trait-low-light-vision', 'trait-adapted'];
      baseFallback.traits = fallbackTraits;
      baseFallback.trait = fallbackTraits;
      baseFallback.species_traits = fallbackTraits;
      if (explicitDisadvEntries.length > 0) {
        baseFallback.disadvantages = explicitDisadvEntries;
        baseFallback.hindrances = explicitDisadvEntries;
      }
      baseFallback.movement_modes = ['Bipedal (30 ft)'];
      baseFallback.recommended_factions = ['Coalition of Independent Worlds', 'Free Trade Consortium'];
      baseFallback.recommended_origins = ['Frontier Outpost', 'Planetary Biome'];
      baseFallback.recommended_occupations = ['Pathfinder', 'Soldier'];
      baseFallback.recommended_skills = ['Survival', 'Alertness', 'Athletics'];
      baseFallback.recommended_features = ['Tough', 'Fleet of Foot'];
      applyCustomAdjustmentsToResult(baseFallback);
    } else if (matrixId === 'factions') {
      baseFallback.faction_type = categoryParams.faction_type || 'Major Polity';
      baseFallback.government_type = categoryParams.government_type || 'Corporate Oligarchy';
      baseFallback.wealth_modifier = categoryParams.wealth_modifier || '0 (Standard Baseline)';
      baseFallback.archetype = archetype?.name || 'Interstellar Polity';
      baseFallback.prominent_species = 'Cosmopolitan / Multi-Lineage Membership';
      baseFallback.capital_world = `${resolvedName.split(' ')[0]} Prime`;
      baseFallback.driving_mandate = customDirectives || 'Secure strategic trade corridors and expand sector sovereignty.';
      baseFallback.motto = '"Order Through Unity, Prosperity Through Resolve."';
      baseFallback.skill_points = 20;
      baseFallback.skill_package = normalizedPillarSkills.length > 0
        ? normalizedPillarSkills.join(', ')
        : 'Diplomacy, Streetwise, Computers, Alertness, Pilot, Small Arms';
      baseFallback.recommended_skills = normalizedPillarSkills.length > 0
        ? normalizedPillarSkills
        : ['Diplomacy', 'Streetwise', 'Computers', 'Alertness', 'Pilot', 'Small Arms'];
      baseFallback.typical_archetypes = 'The Envoy, The Operative, The Quartermaster, The Enforcer';
      baseFallback.recommended_features = normalizedRecommendedFeatures.length > 0
        ? normalizedRecommendedFeatures
        : ['Benefit (Authority)', 'Connected', 'Gearhead'];
      baseFallback.setting_style = 'High-Contrast Science Fantasy, Industrial & Neon';
    } else if (matrixId === 'origins') {
      baseFallback.habitat = categoryParams.habitat || 'Planetary Core World';
      baseFallback.ws_modifier = Number(categoryParams.ws_modifier ?? 1);
      baseFallback.skill_points = 20;
      const defaultOriginSkills = ['Alertness', 'Athletics', 'Computers', 'Diplomacy', 'Drive', 'Knowledge (Local)', 'Streetwise', 'Survival'];
      baseFallback.society_skills = normalizedPillarSkills.length > 0
        ? Array.from(new Set([...normalizedPillarSkills, ...defaultOriginSkills]))
        : defaultOriginSkills;
      baseFallback.recommended_skills = baseFallback.society_skills;
      baseFallback.recommended_features = normalizedRecommendedFeatures.length > 0
        ? normalizedRecommendedFeatures
        : ['Environmental Adaptation', 'Tough', 'Alertness'];
      baseFallback.archetypes = ['Sentinel', 'Operative', 'Savant'];
    } else if (matrixId === 'occupations') {
      baseFallback.field = categoryParams.field || 'Tactical & Security';
      baseFallback.base_ws = Number(categoryParams.base_ws ?? 3);
      baseFallback.skill_points = 20;
      const defaultOccSkills = ['Alertness', 'Athletics', 'Computers', 'Medicine', 'Investigation', 'Mechanics', 'Pilot', 'Small Arms'];
      baseFallback.professional_skills = normalizedPillarSkills.length > 0
        ? Array.from(new Set([...normalizedPillarSkills, ...defaultOccSkills]))
        : defaultOccSkills;
      baseFallback.recommended_skills = baseFallback.professional_skills;
      baseFallback.recommended_features = normalizedRecommendedFeatures.length > 0
        ? normalizedRecommendedFeatures
        : ['Gearhead', 'Connected', 'Lightning Reflexes'];
      baseFallback.archetypes = ['Operative', 'Sentinel', 'Savant'];
    } else if (matrixId === 'archetypes') {
      baseFallback.sphere = categoryParams.sphere || 'Operatives';
      baseFallback.primary_attribute = categoryParams.primary_attribute || 'Agility';
      baseFallback.secondary_attribute = categoryParams.secondary_attribute || 'Intellect';
      baseFallback.essential_skills = ['Alertness', 'Athletics', 'Stealth', 'Small Arms', 'Computers', 'Investigation', 'Insight', 'Acrobatics', 'Deception', 'Tactics'];
    }

    if (isPillarMatrix && (explicitTraitEntries.length > 0 || moduleSuggestedTraitIds.length > 0)) {
      const resolvedPillarTraits = explicitTraitEntries.length > 0 ? explicitTraitEntries : moduleSuggestedTraitIds;
      baseFallback.traits = resolvedPillarTraits;
      if (matrixId === 'archetypes') {
        baseFallback.signature_traits = resolvedPillarTraits.slice(0, 2);
      }
    }

    return baseFallback;
  };

  if (!hasAvailableAiTransport(apiKey)) {
    return buildMatrixFallback();
  }

  let response;
  try {
    response = await fetchGeminiContent(apiKey, {
      contents: [{ role: 'user', parts: [{ text: systemInstructions }] }],
      generationConfig: {
        responseMimeType: "application/json"
      }
    });
  } catch (err) {
    if (!apiKey) return buildMatrixFallback();
    throw err;
  }

  const rawText = response?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const cleanJsonStr = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const match = cleanJsonStr.match(/\{[\s\S]*\}/);
  if (!match) {
    throw new Error('BASTION did not return structured JSON.');
  }

  const parsed = JSON.parse(match[0]);

  if (explicitTraitEntries.length > 0) {
    const existingTraits = Array.isArray(parsed.traits) ? parsed.traits : [];
    const mergedTraits = [...explicitTraitEntries];
    existingTraits.forEach(et => {
      const etKey = (typeof et === 'object' ? (et.id || et.name) : String(et || '')).toLowerCase();
      if (etKey && !mergedTraits.some(mt => (typeof mt === 'object' ? (mt.id || mt.name) : String(mt || '')).toLowerCase() === etKey)) {
        mergedTraits.push(et);
      }
    });
    parsed.traits = mergedTraits;
    if (matrixId === 'species') {
      parsed.trait = mergedTraits;
      parsed.species_traits = mergedTraits;
    } else if (matrixId === 'archetypes') {
      parsed.signature_traits = Array.from(new Set([...explicitTraitEntries, ...(Array.isArray(parsed.signature_traits) ? parsed.signature_traits : [])]));
    }
  }

  if (explicitDisadvEntries.length > 0) {
    const existingDisadv = Array.isArray(parsed.disadvantages) ? parsed.disadvantages : [];
    const mergedDisadv = [...explicitDisadvEntries];
    existingDisadv.forEach(ed => {
      const edKey = (typeof ed === 'object' ? (ed.id || ed.name) : String(ed || '')).toLowerCase();
      if (edKey && !mergedDisadv.some(md => (typeof md === 'object' ? (md.id || md.name) : String(md || '')).toLowerCase() === edKey)) {
        mergedDisadv.push(ed);
      }
    });
    parsed.disadvantages = mergedDisadv;
    parsed.hindrances = mergedDisadv;
  }

  applyCustomAdjustmentsToResult(parsed);

  if (['factions', 'origins', 'occupations'].includes(matrixId)) {
    parsed.skill_points = 20;
    if (normalizedPillarSkills.length > 0) {
      if (matrixId === 'origins') {
        const existing = Array.isArray(parsed.society_skills) ? parsed.society_skills : [];
        parsed.society_skills = Array.from(new Set([...normalizedPillarSkills, ...existing]));
        parsed.recommended_skills = parsed.society_skills;
      } else if (matrixId === 'occupations') {
        const existing = Array.isArray(parsed.professional_skills) ? parsed.professional_skills : [];
        parsed.professional_skills = Array.from(new Set([...normalizedPillarSkills, ...existing]));
        parsed.recommended_skills = parsed.professional_skills;
      } else if (matrixId === 'factions') {
        const existingPkg = typeof parsed.skill_package === 'string'
          ? parsed.skill_package.split(',').map(s => s.trim()).filter(Boolean)
          : (Array.isArray(parsed.skill_package) ? parsed.skill_package : []);
        const mergedPkg = Array.from(new Set([...normalizedPillarSkills, ...existingPkg]));
        parsed.skill_package = mergedPkg.join(', ');
        parsed.recommended_skills = mergedPkg;
      }
    }
    if (normalizedRecommendedFeatures.length > 0) {
      const existingFeats = Array.isArray(parsed.recommended_features)
        ? parsed.recommended_features
        : (typeof parsed.recommended_features === 'string'
          ? parsed.recommended_features.split(',').map(s => s.trim()).filter(Boolean)
          : []);
      parsed.recommended_features = Array.from(new Set([...normalizedRecommendedFeatures, ...existingFeats]));
    }
  }

  return {
    ...matrix.defaultValues,
    ...categoryParams,
    ...parsed,
    name: targetName || parsed.name || suggestedName || `${matrix.name} Blueprint`,
    tech_level: parsed.tech_level ?? targetTechLevel,
    meta_level: parsed.meta_level ?? targetMetaLevel,
    tl: parsed.tl ?? targetTechLevel,
    ml: parsed.ml ?? targetMetaLevel
  };
};

/**
 * Verifies that an adapted item is safely structured for Persona Folio game asset calculation
 */
export function verifyFolioAssetHealth(item, categoryKey) {
  const issues = [];
  if (!item || typeof item !== 'object') {
    return { isFolioReady: false, issues: ['Item is not an object'] };
  }

  if (!item.name || !item.name.trim()) {
    issues.push('Missing designation/name');
  }

  // Check costs map
  if (!item.costs || typeof item.costs !== 'object') {
    issues.push('Invalid costs map structure');
  } else {
    if (isNaN(item.costs.cp ?? item.costs.bp)) issues.push('CP/BP cost is NaN');
    if (isNaN(item.costs.credits)) issues.push('Credit cost is NaN');
    if (isNaN(item.costs.nodes)) issues.push('Nodes cost is NaN');
    if (isNaN(item.costs.sockets)) issues.push('Sockets cost is NaN');
    if (isNaN(item.costs.strain)) issues.push('Strain cost is NaN');
    if (isNaN(item.costs.focus)) issues.push('Focus cost is NaN');
    if (isNaN(item.costs.ap)) issues.push('AP cost is NaN');
  }

  // Check modifiers
  if (Array.isArray(item.modifiers)) {
    item.modifiers.forEach((m, idx) => {
      if (!m.target) issues.push('Modifier #' + (idx + 1) + ' missing target');
      if (isNaN(m.value)) issues.push('Modifier #' + (idx + 1) + ' value is NaN');
    });
  }

  // Check tech_level & meta_level
  if (item.tech_level !== undefined && item.tech_level !== null && isNaN(item.tech_level)) {
    issues.push('Tech Level is NaN');
  }
  if (item.meta_level !== undefined && item.meta_level !== null && isNaN(item.meta_level)) {
    issues.push('Meta Level is NaN');
  }

  // Category-specific sanity checks based on DATASET_SCHEMA_FIELD_CATALOG.md
  switch (categoryKey) {
    case 'species':
      if (!item.size || (Array.isArray(item.size) && item.size.length === 0)) {
        issues.push('Species missing size classification');
      }
      if (!item.movement || (Array.isArray(item.movement) && item.movement.length === 0)) {
        issues.push('Species missing movement modes');
      }
      break;
    case 'weaponry':
      if (!item.damage) issues.push('Weapon missing damage formula');
      if (!item.damage_type) issues.push('Weapon missing damage type');
      if (!item.classification) issues.push('Weapon missing classification');
      break;
    case 'armoring':
      if (item.dr === undefined || isNaN(item.dr)) issues.push('Armor missing Damage Reduction (DR)');
      break;
    case 'invocations':
      if (!item.discipline) issues.push('Invocation missing discipline');
      break;
    case 'skills':
      if (!item.governing_attribute && !item.type) issues.push('Skill missing governing attribute / type');
      break;
    case 'origins':
      if (!item.origin_type) issues.push('Origin missing origin_type');
      break;
    case 'archetypes':
      if (!item.role) issues.push('Archetype missing tactical/narrative role');
      break;
    case 'traits':
      if (!item.trait_type) issues.push('Trait missing trait_type');
      break;
    case 'disciplines':
      if (!item.governing_attribute) issues.push('Discipline missing governing_attribute');
      break;
    default:
      break;
  }

  return {
    isFolioReady: issues.length === 0,
    issues
  };
}

/**
 * Autonomous BASTION Dataset Ingestion Service
 * Parses raw text or documents (PDF, TXT, MD, JSON) directly into canonical Omnicortex documents
 * using schema-enforced prompt instructions, pre-flight validation, and entity adapters.
 */
export const synthesizeDatasetIngestionWithBastion = async ({
  categoryKey,
  rawText = '',
  fileData = null,
  conflictStrategy = 'merge',
  onProgress = null
}) => {
  const hasText = rawText && rawText.trim().length > 0;
  const hasFile = fileData && (fileData.text || fileData.base64);

  if (!hasText && !hasFile) {
    return { success: false, error: 'Raw text or document content is required for BASTION parsing.' };
  }

  const dataset = getDatasetByKey(categoryKey);
  if (!dataset) {
    return { success: false, error: 'Unknown Omnicortex dataset category: "' + categoryKey + '".' };
  }

  const apiKey = getGeminiApiKey();

  // If no live AI transport (API key, Local LLM, or authenticated geminiProxy), return simulated offline cognition using canonical sample
  if (!hasAvailableAiTransport(apiKey)) {
    const adaptedSample = adaptSparkItemToFirestore(categoryKey, dataset.sampleItem);
    const health = verifyFolioAssetHealth(adaptedSample, categoryKey);
    adaptedSample._folioHealth = health;

    return {
      success: true,
      isSimulated: true,
      rawItems: [dataset.sampleItem],
      adaptedItems: [adaptedSample],
      validationReport: {
        isValid: true,
        errors: [],
        warnings: ['Simulation mode: Connected to BASTION tactical offline matrix (configure Gemini API Key in Settings for live extraction).'],
        validCount: 1
      },
      folioHealthReport: {
        allReady: health.isFolioReady,
        itemIssues: health.issues
      }
    };
  }

  try {
    // Helper to parse a single payload or chunk with Gemini (using KV-cached CODEX_INGESTION_SYSTEM_PREAMBLE)
    const executeGeminiCall = async (parts) => {
      const requestBody = {
        systemInstruction: { parts: [{ text: CODEX_INGESTION_SYSTEM_PREAMBLE }] },
        contents: [{ role: 'user', parts }],
        generationConfig: {
          temperature: 0.1,
          maxOutputTokens: 8192,
          responseMimeType: 'application/json'
        }
      };

      const response = await fetchGeminiContent(apiKey, requestBody);
      const rawTextOutput = response?.candidates?.[0]?.content?.parts?.[0]?.text || '';

      if (!rawTextOutput) {
        throw new Error('No structured response returned from BASTION AI.');
      }

      const cleanJson = rawTextOutput
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();

      try {
        const parsed = JSON.parse(cleanJson);
        return Array.isArray(parsed) ? parsed : [parsed];
      } catch (parseErr) {
        const match = cleanJson.match(/\[[\s\S]*\]/) || cleanJson.match(/\{[\s\S]*\}/);
        if (!match) {
          throw new Error('Failed to parse BASTION output as JSON array: ' + parseErr.message);
        }
        const sanitized = match[0]
          .replace(/\n/g, '\\n')
          .replace(/\r/g, '\\r')
          .replace(/\t/g, '\\t');
        const recovered = JSON.parse(sanitized);
        return Array.isArray(recovered) ? recovered : [recovered];
      }
    };

    let allRawItems = [];

    // Check if a PDF file is provided with base64 data
    if (fileData && fileData.mimeType === 'application/pdf' && fileData.base64) {
      if (onProgress) onProgress({ current: 1, total: 1, status: 'Synthesizing PDF Document...' });
      const parts = [
        {
          text: dataset.promptText + '\n\nTASK: Parse the accompanying PDF document into the JSON schema defined above. Extract all playable entries for "' + dataset.label + '". Return ONLY the raw JSON array.'
        },
        {
          inlineData: {
            mimeType: 'application/pdf',
            data: fileData.base64
          }
        }
      ];
      if (hasText) {
        parts.push({ text: 'ADDITIONAL CONTEXT / DIRECTIVES:\n' + rawText });
      }
      const pdfParsed = await executeGeminiCall(parts);
      allRawItems = pdfParsed;
    } else {
      // Standard Text or Text-Document input
      const combinedInput = [
        fileData && fileData.text ? '--- DOCUMENT CONTENT (' + (fileData.name || 'Uploaded File') + ') ---\n' + fileData.text : '',
        hasText ? '--- INPUT TEXT / NOTES ---\n' + rawText : ''
      ].filter(Boolean).join('\n\n');

      // Check if text is large enough to warrant section chunking (> 10,000 characters)
      const CHUNK_SIZE = 10000;
      if (combinedInput.length > CHUNK_SIZE) {
        // Split by markdown headers or double newlines
        const rawSections = combinedInput.split(/\n(?=#{1,4}\s|\n\n[A-Z0-9])/);
        const textChunks = [];
        let curChunk = '';

        for (const sec of rawSections) {
          if ((curChunk + '\n' + sec).length > CHUNK_SIZE && curChunk.trim().length > 0) {
            textChunks.push(curChunk.trim());
            curChunk = sec;
          } else {
            curChunk = curChunk ? curChunk + '\n\n' + sec : sec;
          }
        }
        if (curChunk.trim().length > 0) {
          textChunks.push(curChunk.trim());
        }

        for (let idx = 0; idx < textChunks.length; idx++) {
          const chunkText = textChunks[idx];
          if (onProgress) {
            onProgress({
              current: idx + 1,
              total: textChunks.length,
              status: `Synthesizing Section ${idx + 1} of ${textChunks.length}...`
            });
          }

          const promptInstructions = dataset.promptText.replace('[INSERT RAW ' + dataset.label.toUpperCase() + ' TEXT HERE]', chunkText) + '\n\nRAW INPUT TEXT SECTION ' + (idx + 1) + ' OF ' + textChunks.length + ' TO PARSE:\n' + chunkText;
          const chunkParsed = await executeGeminiCall([{ text: promptInstructions }]);
          if (Array.isArray(chunkParsed)) {
            allRawItems.push(...chunkParsed);
          }
        }
      } else {
        if (onProgress) onProgress({ current: 1, total: 1, status: 'Synthesizing text...' });
        const promptInstructions = dataset.promptText.replace('[INSERT RAW ' + dataset.label.toUpperCase() + ' TEXT HERE]', combinedInput) + '\n\nRAW INPUT TEXT TO PARSE:\n' + combinedInput;
        allRawItems = await executeGeminiCall([{ text: promptInstructions }]);
      }
    }

    // Run Pre-Flight Validation against Omnicortex expected schema
    const validationReport = validateDatasetPayload(categoryKey, allRawItems);

    // Adapt to canonical Omnicortex Firestore & Folio objects
    const adaptedItems = allRawItems
      .map(item => {
        const adapted = adaptSparkItemToFirestore(categoryKey, item);
        if (adapted) {
          adapted._folioHealth = verifyFolioAssetHealth(adapted, categoryKey);
        }
        return adapted;
      })
      .filter(Boolean);

    const folioHealthReport = {
      allReady: adaptedItems.every(i => i._folioHealth?.isFolioReady),
      failedCount: adaptedItems.filter(i => !i._folioHealth?.isFolioReady).length
    };

    return {
      success: true,
      isSimulated: false,
      rawItems: allRawItems,
      adaptedItems,
      validationReport,
      folioHealthReport
    };
  } catch (err) {
    console.warn('BASTION Ingestion Synthesis Error:', err);
    return {
      success: false,
      error: err.message
    };
  }
};

