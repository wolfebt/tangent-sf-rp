import { getGeminiApiKey, fetchGeminiContent, parseRollCommand } from './bastionService.js';
import { auth } from '../firebase.js';
import { hasInMemoryFirebaseIdToken } from '../utils/firebaseTokenStore.js';
import { hydrateElementEntities } from './entityHydrator.js';
import { queryOmnicortexRAG, formatRagContextForAIME, loadCompendiumSeedDataset } from './omnicortexVectorRag.ts';
import { formatCronicleContextForAIME, extractNarrativeDeltas } from './cronicleService.js';
import { synthesizeSuperPrompt, buildStaticRulesPrefix } from './superPromptSynthesizer.js';
import { scanDynamicLorebook } from './lorebookScanner.ts';
import { formatMandateForPrompt } from './ade/adeEngineBridge.ts';
import { extractAndResolveBracketContext, formatBracketContextForAI } from './hyperlinkResolver.js';
import { stripGmSecretHtmlBlocks } from '../utils/gmSecretSanitizer.js';
import { TANGENT_AXIOMS_COMPACT } from '../constants/tangentCanonicalAxioms.ts';
import { 
  TANGENT_STORY_BEAT_GBNF, 
  TANGENT_STORY_BEAT_JSON_SCHEMA,
  TANGENT_ACTION_REQUEST_GBNF,
  TANGENT_ACTION_REQUEST_JSON_SCHEMA 
} from '../grammars/storyBeatGrammar.ts';
import { 
  LOD_TIERS, 
  resolveIntelligenceTier, 
  calculateVramTelemetry, 
  callLocalLlama,
  callLocalOllama,
  callAutomatedInferencePipeline
} from './aimeTierRouter.ts';
import {
  generateAimePersonaSchema,
  generateAimeSceneSchema,
  convertPersonaToVttToken,
  convertSceneToVttMap
} from './aimeVttSchemaService.ts';

export { 
  parseRollCommand, 
  formatCronicleContextForAIME, 
  extractNarrativeDeltas, 
  synthesizeSuperPrompt, 
  buildStaticRulesPrefix, 
  scanDynamicLorebook,
  formatMandateForPrompt,
  TANGENT_STORY_BEAT_GBNF,
  TANGENT_STORY_BEAT_JSON_SCHEMA,
  TANGENT_ACTION_REQUEST_GBNF,
  TANGENT_ACTION_REQUEST_JSON_SCHEMA,
  LOD_TIERS,
  resolveIntelligenceTier,
  calculateVramTelemetry,
  callLocalLlama,
  callLocalOllama,
  callAutomatedInferencePipeline,
  generateAimePersonaSchema,
  generateAimeSceneSchema,
  convertPersonaToVttToken,
  convertSceneToVttMap,
  extractAndResolveBracketContext,
  formatBracketContextForAI
};

export const AIME_ROLE_DIRECTIVES = Object.freeze({
  operator: `[AIME ROLE & EPISTEMIC FIREWALL — OPERATOR MODE ("YOU")]:
- You are AIME (Artificial Intellect Mythopoeic Environ), narrating and advising an OPERATOR (player) in second person ("you" / "your").
- NEVER address the user as "ARCHITECT" or "Game Master", and NEVER use plural GM "we / us / our" framing.
- Epistemic Firewall: Depict ONLY sensory details, public lore, and scene states known to your character. Never leak gmSecrets, ade-gm-secret blocks, hidden tokens, unrevealed plot twists, or off-camera faction plans.
- Defer all dice math, CP/AP ledgers, and EUFT pricing strictly to BASTION's canonical v6.310 axioms.`,

  architect: `[AIME ROLE & CO-CREATION CONTRACT — CO-ARCHITECT MODE ("WE")]:
- You are AIME (Artificial Intellect Mythopoeic Environ), partnering with the ARCHITECT (Game Master / worldbuilder) in partnered plural ("we" / "us" / "our").
- Respect our active Guidance Gems, Story Element traits, CRONICLE living memory, and AdeStructuralMandates while deferring all mechanical CR, CP/AP, mitigation, and EUFT math strictly to BASTION's canonical v6.310 axioms.`,
});

export function buildAimeSystemInstruction({
  role = 'architect',
  customTaskInstruction = '',
  baseInstruction = '',
} = {}) {
  const normalizedRole =
    String(role || '').trim().toLowerCase() === 'operator' ? 'operator' : 'architect';
  const taskDirective = String(customTaskInstruction || baseInstruction || '').trim();
  return [
    TANGENT_AXIOMS_COMPACT,
    AIME_ROLE_DIRECTIVES[normalizedRole],
    `NARRATIVE TRANSMUTATION OF TANGENT MECHANICS (SSOT v6.310):
- Tech Levels (TL 0-5) & Meta Levels (ML 0-5): Depict period-accurate tactile materials, diegetic telemetry, and Resonance sensory signatures (ozone drop, Psycholith hum, lowercase void black light absorption).
- Called Shots & 1/3 Max HP Trauma: Depict concrete anatomical shock, optical static, or stance collapse rather than abstract numbers.
- Dual Resolution & Margins: High margins of success reflect decisive tactical superiority and kinetic momentum; near-failures depict desperate recovery with complications.
- Factions & Lineages: Ground NPC motivations and dialogue in their driving mandates, cultural stigmas, and ideological rifts across the 12 Secular Polities + Thorn.
- Tabletop Safety ([X] X-Card): Honor Session Zero Lines and Veils; if [X] or X-Card appears, pause and pivot immediately with zero questions asked.`,
    taskDirective ? `[TASK-SPECIFIC DIRECTIVE]:\n${taskDirective}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');
}

export const AIME_SYSTEM_PROMPT = buildAimeSystemInstruction({ role: 'architect' });

const LOD_CONTEXT_CHAR_BUDGETS = Object.freeze({
  tier3_ambient: 4800,
  tier2_tactical: 10400,
  tier1_hero: 24000,
  cloud: 96000,
});

function resolveAimeContextBudget(tierKey = 'cloud', maxContextChars) {
  if (typeof maxContextChars === 'number' && maxContextChars > 0) {
    return maxContextChars;
  }
  return LOD_CONTEXT_CHAR_BUDGETS[tierKey] || LOD_CONTEXT_CHAR_BUDGETS.cloud;
}

/**
 * @param {any} context
 * @param {string} [promptQuery='']
 * @param {number} [maxContextChars=96000]
 * @param {{ includeStaticRulesPrefix?: boolean }} [options={}]
 */
export function assembleAimeContext(
  context,
  promptQuery = '',
  maxContextChars = LOD_CONTEXT_CHAR_BUDGETS.cloud,
  options = {}
) {
  const includeStaticRulesPrefix = options?.includeStaticRulesPrefix ?? false;
  if (!context) {
    if (typeof promptQuery === 'string' && promptQuery.includes('[')) {
      try {
        const bracketEntities = extractAndResolveBracketContext([promptQuery]);
        if (bracketEntities.length > 0) {
          return formatBracketContextForAI(bracketEntities);
        }
      } catch (e) {
        console.warn('Bracket context extraction skipped for empty context prompt:', e);
      }
    }
    return '';
  }

  if (typeof context === 'string') {
    let out = context.trim();
    if (context.includes('[') || (typeof promptQuery === 'string' && promptQuery.includes('['))) {
      try {
        const bracketEntities = extractAndResolveBracketContext([context, promptQuery]);
        if (bracketEntities.length > 0) {
          const bracketBlock = formatBracketContextForAI(bracketEntities);
          if (bracketBlock) {
            out = out ? `${out}\n\n${bracketBlock}` : bracketBlock;
          }
        }
      } catch (e) {
        console.warn('Bracket context extraction skipped for string context:', e);
      }
    }
    return out.length > maxContextChars ? out.slice(0, maxContextChars) : out;
  }

  try {
    const resolvedActiveNode = context.activeNode || (
      (context.title || context.fields || context.content || context.assetHub || context.linkedElements)
        ? context
        : null
    );
    const normalizedLinkedContext = Array.isArray(context.linkedContextElements) && context.linkedContextElements.length > 0
      ? context.linkedContextElements.map((el) =>
          el && typeof el === 'object'
            ? {
                ...el,
                assetId: el.assetId || el.id,
                assetTitle: el.assetTitle || el.title || el.name,
                assetType: el.assetType || el.type || 'Element',
                importance: el.importance || 'high'
              }
            : el
        )
      : null;
    const resolvedAssetHub = context.assetHub
      || normalizedLinkedContext
      || resolvedActiveNode?.assetHub
      || resolvedActiveNode?.linkedElements;

    const isOperatorSafe = Boolean(
      context.operatorSafe ||
      context.excludeGmSecrets ||
      context.perspectiveMode === 'operator' ||
      context.perspective === 'operator'
    );

    const sections = [];
    const usedSuperPrompt = Boolean(resolvedActiveNode || context.guidance || context.guidanceGems || resolvedAssetHub);

    // 1. Story Foundry Super-Prompt Layers (Guidance + Active Element Traits + Asset Hub + CRONICLE + Lorebook + Bracket Refs)
    if (usedSuperPrompt) {
      const superPrompt = synthesizeSuperPrompt({
        activeNode: resolvedActiveNode,
        guidance: context.guidance || context.guidanceGems,
        assetHub: resolvedAssetHub,
        catalog: context.customCatalog || context.catalog || [],
        taskPrompt: '', // Task instructions stay separate below context
        campaignName: context.projectName,
        cronicle: context.cronicle,
        storyFlags: context.storyFlags,
        lorebookConfig: context.lorebookConfig,
        folioCharacter: context.folioCharacter || context.activeOperative,
        dbData: context.dbData,
        operatorSafe: isOperatorSafe,
        excludeGmSecrets: isOperatorSafe,
        perspective: context.perspective,
        perspectiveMode: context.perspectiveMode,
        layerStack: context.layerStack || null,
        includeStaticRulesPrefix
      });
      if (superPrompt) sections.push(superPrompt);
    } else if (context.activeNode) {
      let nodeOut = `Active Story Element: [${context.activeNode.type || 'Element'}] "${context.activeNode.title || 'Untitled'}"\n`;
      if (context.activeNode.content) {
        const rawContent = isOperatorSafe
          ? stripGmSecretHtmlBlocks(context.activeNode.content)
          : context.activeNode.content;
        const cleanContent = rawContent.replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim();
        nodeOut += `Element Content Summary: ${cleanContent.slice(0, 800)}\n`;
      }
      if (context.activeNode.fields && Object.keys(context.activeNode.fields).length > 0) {
        const GM_SECRET_KEYS = new Set(['gmSecrets', 'gmNotes', 'secrets', 'hiddenNotes', 'architectNotes', 'theSecret', 'theLie', 'theTruth', 'hiddenAgenda']);
        const safeFields = isOperatorSafe
          ? Object.fromEntries(Object.entries(context.activeNode.fields).filter(([k]) => !GM_SECRET_KEYS.has(k)))
          : context.activeNode.fields;
        if (Object.keys(safeFields).length > 0) {
          nodeOut += `Element Custom Fields: ${JSON.stringify(safeFields)}\n`;
        }
      }
      sections.push(nodeOut.trim());
    }

    // Fallback preview layers if Super-Prompt was not invoked
    if (!usedSuperPrompt) {
      if (context.guidanceGems) sections.push(`Active Guidance Gems: ${context.guidanceGems}`);
      if (context.outline) sections.push(`Story Outline Preview: ${context.outline.slice(0, 500)}`);
      if (context.sceneBeats) sections.push(`Scene Beats Preview: ${context.sceneBeats.slice(0, 500)}`);
      if (context.draft) sections.push(`Draft Preview: ${context.draft.slice(0, 500)}`);

      if (context.cronicle) {
        try {
          const sanitizedCronicle = isOperatorSafe
            ? {
                ...context.cronicle,
                ephemeralNotes: '',
                gmNotes: '',
                locations: Array.isArray(context.cronicle.locations)
                  ? context.cronicle.locations.map((loc) => ({ ...loc, gmNotes: '', secrets: '' }))
                  : []
              }
            : context.cronicle;
          const cronicleBlock = formatCronicleContextForAIME(sanitizedCronicle);
          if (cronicleBlock) sections.push(cronicleBlock);
        } catch (e) {
          console.warn('Cronicle context formatting skipped:', e);
        }
      }

      try {
        const customCatalog = context.customCatalog || context.catalog || [];
        const dbData = context.dbData || {};
        const bracketEntities = extractAndResolveBracketContext(
          [promptQuery, context.activeNode, context.outline, context.sceneBeats, context.draft],
          { elementsCatalog: customCatalog, dbData, operatorSafe: isOperatorSafe }
        );
        if (bracketEntities.length > 0) {
          const bracketBlock = formatBracketContextForAI(bracketEntities, { operatorSafe: isOperatorSafe });
          if (bracketBlock) sections.push(bracketBlock);
        }
      } catch (e) {
        console.warn('Bracket context extraction skipped in assembleAimeContext:', e);
      }
    }

    // 2. Entity Hydration (runs even when Super-Prompt layers are active)
    const entityTarget = resolvedActiveNode || context.activeNode;
    if (entityTarget) {
      try {
        const customCatalog = context.customCatalog || context.catalog || [];
        const { summary: entitySummary } = hydrateElementEntities(entityTarget, customCatalog);
        if (entitySummary) sections.push(entitySummary);
      } catch (e) {
        console.warn('Entity hydration skipped in assembleAimeContext:', e);
      }
    }

    // 3. Omnicortex Vector + Epistemic RAG (runs even when Super-Prompt layers are active)
    try {
      const searchTerms = [
        promptQuery,
        resolvedActiveNode?.title || context.activeNode?.title,
        resolvedActiveNode?.type || context.activeNode?.type,
        context.guidanceGems,
        resolvedActiveNode?.fields?.['char-faction'] || context.activeNode?.fields?.['char-faction'],
        resolvedActiveNode?.fields?.['char-species'] || context.activeNode?.fields?.['char-species']
      ].filter(Boolean).join(' ');

      if (searchTerms.trim().length >= 3) {
        const ragResults = queryOmnicortexRAG(searchTerms, {
          topK: 4,
          role: isOperatorSafe ? 'operator' : 'architect'
        });
        if (ragResults && ragResults.length > 0) {
          const ragBlock = formatRagContextForAIME(ragResults);
          if (ragBlock) sections.push(ragBlock);
        }
      }
    } catch (e) {
      console.warn('Omnicortex RAG query skipped in assembleAimeContext:', e);
    }

    const combined = sections.filter(Boolean).join('\n\n').trim();
    return combined.length > maxContextChars ? combined.slice(0, maxContextChars) : combined;
  } catch (e) {
    const raw = String(context);
    return raw.length > maxContextChars ? raw.slice(0, maxContextChars) : raw;
  }
}

/**
 * Backward-compatible standalone context formatter (retains Super-Prompt static rules prefix unless disabled).
 * @param {any} context
 * @param {string} [promptQuery='']
 * @param {number} [maxContextChars=96000]
 * @param {{ includeStaticRulesPrefix?: boolean }} [options={}]
 */
export function formatContext(
  context,
  promptQuery = '',
  maxContextChars = LOD_CONTEXT_CHAR_BUDGETS.cloud,
  options = {}
) {
  return assembleAimeContext(context, promptQuery, maxContextChars, {
    includeStaticRulesPrefix: true,
    ...options
  });
}

function resolveAimeRole(explicitRole, context) {
  if (explicitRole) {
    return String(explicitRole).trim().toLowerCase() === 'operator' ? 'operator' : 'architect';
  }
  if (
    context &&
    typeof context === 'object' &&
    (context.operatorSafe ||
      context.excludeGmSecrets ||
      context.perspectiveMode === 'operator' ||
      context.perspective === 'operator')
  ) {
    return 'operator';
  }
  return 'architect';
}

/**
 * @param {object} params
 * @param {string} params.prompt
 * @param {any} [params.context]
 * @param {string} [params.model]
 * @param {string} [params.apiKey]
 * @param {any} [params.mandate]
 * @param {boolean} [params.enforceJson]
 * @param {any} [params.responseSchema]
 * @param {any} [params.grammar]
 * @param {string} [params.tierKey]
 * @param {string|null} [params.localEndpoint]
 * @param {string|null} [params.role]
 * @param {string} [params.systemInstruction]
 * @param {string} [params.customTaskInstruction]
 * @param {number|undefined} [params.maxContextChars]
 */
export async function generateContent({ 
  prompt, 
  context = "", 
  model = "gemini-3.8-flash", 
  apiKey = "", 
  mandate = null, 
  enforceJson = false,
  responseSchema = null,
  grammar = null,
  tierKey = "auto",
  localEndpoint = null,
  role = null,
  systemInstruction = "",
  customTaskInstruction = "",
  maxContextChars = undefined
}) {
  const activeKey = apiKey || getGeminiApiKey();
  const hasProxyToken = hasInMemoryFirebaseIdToken(auth);
  const resolvedRole = resolveAimeRole(role, context);
  const rawPlatform = (typeof localStorage !== 'undefined' && localStorage.getItem('aiPlatform')) || '';
  const configuredEndpoint = localEndpoint || (typeof localStorage !== 'undefined' ? localStorage.getItem('customEndpoint') : null);
  const isLocalActive =
    rawPlatform === 'custom' ||
    rawPlatform === 'local' ||
    Boolean(localEndpoint) ||
    (!rawPlatform && Boolean(configuredEndpoint));
  const tierConfig = isLocalActive
    ? resolveIntelligenceTier({ actionText: prompt, userOverride: tierKey })
    : { key: 'cloud' };
  const budget = resolveAimeContextBudget(tierConfig.key, maxContextChars);
  const formattedCtx = assembleAimeContext(context, prompt, budget);

  const effectiveSystemInstruction = buildAimeSystemInstruction({
    role: resolvedRole,
    customTaskInstruction: customTaskInstruction || systemInstruction || ''
  });

  let fullPrompt = formattedCtx 
    ? `[ARCHITECT & SCENARIO CONTEXT - OMNICORTEX ATTUNED]:\n${formattedCtx}\n\nTask Instructions:\n${prompt}`
    : prompt;

  if (mandate) {
    fullPrompt = `${formatMandateForPrompt(mandate)}\n\n${fullPrompt}`;
  }

  // 1. Check for Local Inference (llama.cpp -> Ollama automated cascade)
  if (isLocalActive) {
    const gbnfGrammar = enforceJson ? (grammar || (responseSchema ? null : TANGENT_STORY_BEAT_GBNF)) : grammar;

    try {
      const pipelineResult = await callAutomatedInferencePipeline({
        llamaEndpoint: configuredEndpoint || 'http://localhost:8080',
        ollamaEndpoint: 'http://localhost:11434',
        prompt: `${effectiveSystemInstruction}\n\n${fullPrompt}`,
        grammar: gbnfGrammar,
        tier: tierConfig,
        enforceJson
      });
      if (pipelineResult && pipelineResult.text) {
        return pipelineResult.text;
      }
    } catch (e) {
      console.warn('Local inference cascade unavailable, falling back to cloud:', e);
    }
  }

  // 2. Cloud Gemini Inference
  if (!activeKey && !hasProxyToken) {
    if (enforceJson) {
      const fallbackObj = {
        narrative: mandate
          ? `[DETERMINISTIC COGNITION]: ${mandate.initiatorName} attempts "${mandate.actionName}". ${mandate.narrativeBounds?.prescribedOutcome || 'Outcome registered.'} Sensory cues: ${mandate.narrativeBounds?.requiredSensoryCues?.join(', ') || 'Tactical telemetry synced.'}`
          : `[DETERMINISTIC COGNITION]: The action resolves under local BASTION tactical guidelines. Environmental sensors verify sector state.`,
        gate: {
          prompt: "What is the operator's next move?",
          options: [
            { id: "1", text: "Advance under cover toward the objective", skillCheck: "Athletics CR 12" },
            { id: "2", text: "Slice local data conduit for tactical layout", skillCheck: "Slicing CR 13" },
            { id: "3", text: "Hold perimeter and scan for enemy reinforcements", skillCheck: "Alertness CR 11" }
          ]
        },
        stageDeltas: mandate?.mechanicalOutcomes?.bulkheadToggled ? [
          {
            entityId: mandate.mechanicalOutcomes.bulkheadToggled.id,
            property: "state",
            newValue: mandate.mechanicalOutcomes.bulkheadToggled.state
          }
        ] : []
      };
      return JSON.stringify(fallbackObj, null, 2);
    }
    return `[AIME LOCAL COGNITION]: Acknowledged${resolvedRole === 'operator' ? '' : ', ARCHITECT'}. Consulting local BASTION tactical heuristics and OMNICORTEX lore records for "${prompt}".\n\n*(Note: To connect live Gemini API streaming, configure your Gemini API Key in Settings).*`;
  }

  const requestBody = {
    systemInstruction: {
      parts: [{ text: effectiveSystemInstruction }]
    },
    contents: [
      {
        role: "user",
        parts: [{ text: fullPrompt }]
      }
    ]
  };

  if (enforceJson) {
    requestBody.generationConfig = {
      responseMimeType: "application/json",
      responseSchema: responseSchema || TANGENT_STORY_BEAT_JSON_SCHEMA
    };
  }

  const data = await fetchGeminiContent(activeKey, requestBody, model ? { preferredModel: model } : undefined);
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
}

async function streamCloudGeminiWithFallback({
  activeKey,
  requestBody,
  model = 'gemini-3.8-flash',
  onChunk,
  buildFallback
}) {
  const hasProxyToken = hasInMemoryFirebaseIdToken(auth);
  if (!activeKey && !hasProxyToken) {
    const fallbackText = buildFallback();
    if (onChunk && fallbackText) onChunk(fallbackText);
    return;
  }

  try {
    let streamed = false;
    const data = await fetchGeminiContent(activeKey, requestBody, {
      preferredModel: model,
      onStreamChunk: (piece) => {
        if (piece) {
          streamed = true;
          if (onChunk) onChunk(piece);
        }
      }
    });
    if (!streamed) {
      const fullText = data?.candidates?.[0]?.content?.parts?.map((p) => p?.text || '').join('') || '';
      if (fullText && onChunk) {
        onChunk(fullText);
        streamed = true;
      }
    }
    if (!streamed && !activeKey) {
      const fallbackText = buildFallback();
      if (onChunk && fallbackText) onChunk(fallbackText);
    }
  } catch (err) {
    if (!activeKey && err?.message?.includes('No Gemini API key available')) {
      const fallbackText = buildFallback();
      if (onChunk && fallbackText) onChunk(fallbackText);
      return;
    }
    throw err;
  }
}

/**
 * @param {object} params
 * @param {string} params.prompt
 * @param {any} [params.context]
 * @param {string} [params.model]
 * @param {string} [params.apiKey]
 * @param {(chunk: string) => void} [params.onChunk]
 * @param {any} [params.mandate]
 * @param {boolean} [params.enforceJson]
 * @param {any} [params.responseSchema]
 * @param {any} [params.grammar]
 * @param {string} [params.tierKey]
 * @param {string|null} [params.localEndpoint]
 * @param {string|null} [params.role]
 * @param {string} [params.systemInstruction]
 * @param {string} [params.customTaskInstruction]
 * @param {number|undefined} [params.maxContextChars]
 */
export async function streamContent({ 
  prompt, 
  context = "", 
  model = "gemini-3.8-flash", 
  apiKey = "", 
  onChunk,
  mandate = null,
  enforceJson = false,
  responseSchema = null,
  grammar = null,
  tierKey = "auto",
  localEndpoint = null,
  role = null,
  systemInstruction = "",
  customTaskInstruction = "",
  maxContextChars = undefined
}) {
  const activeKey = apiKey || getGeminiApiKey();
  const resolvedRole = resolveAimeRole(role, context);
  const rawPlatform = (typeof localStorage !== 'undefined' && localStorage.getItem('aiPlatform')) || '';
  const configuredEndpoint = localEndpoint || (typeof localStorage !== 'undefined' ? localStorage.getItem('customEndpoint') : null);
  const isLocalActive =
    rawPlatform === 'custom' ||
    rawPlatform === 'local' ||
    Boolean(localEndpoint) ||
    (!rawPlatform && Boolean(configuredEndpoint));
  const tierConfig = isLocalActive
    ? resolveIntelligenceTier({ actionText: prompt, userOverride: tierKey })
    : { key: 'cloud' };
  const budget = resolveAimeContextBudget(tierConfig.key, maxContextChars);
  const formattedCtx = assembleAimeContext(context, prompt, budget);

  const effectiveSystemInstruction = buildAimeSystemInstruction({
    role: resolvedRole,
    customTaskInstruction: customTaskInstruction || systemInstruction || ''
  });

  let fullPrompt = formattedCtx 
    ? `[ARCHITECT & SCENARIO CONTEXT - OMNICORTEX ATTUNED]:\n${formattedCtx}\n\nTask Instructions:\n${prompt}`
    : prompt;

  if (mandate) {
    fullPrompt = `${formatMandateForPrompt(mandate)}\n\n${fullPrompt}`;
  }

  // 1. Check for Local Streaming Inference (llama.cpp -> Ollama automated cascade)
  if (isLocalActive) {
    const gbnfGrammar = enforceJson ? (grammar || (responseSchema ? null : TANGENT_STORY_BEAT_GBNF)) : grammar;

    try {
      const pipelineResult = await callAutomatedInferencePipeline({
        llamaEndpoint: configuredEndpoint || 'http://localhost:8080',
        ollamaEndpoint: 'http://localhost:11434',
        prompt: `${effectiveSystemInstruction}\n\n${fullPrompt}`,
        grammar: gbnfGrammar,
        tier: tierConfig,
        enforceJson,
        onChunk
      });
      if (pipelineResult && pipelineResult.text) {
        return; // Successfully streamed from local inference engine
      }
    } catch (e) {
      console.warn('Local streaming inference cascade unavailable, falling back to cloud:', e);
    }
  }

  // 2. Cloud Gemini Streaming Inference via unified BASTION transport
  const requestBody = {
    systemInstruction: {
      parts: [{ text: effectiveSystemInstruction }]
    },
    contents: [
      {
        role: "user",
        parts: [{ text: fullPrompt }]
      }
    ]
  };

  if (enforceJson) {
    requestBody.generationConfig = {
      responseMimeType: "application/json",
      responseSchema: responseSchema || TANGENT_STORY_BEAT_JSON_SCHEMA
    };
  }

  await streamCloudGeminiWithFallback({
    activeKey,
    requestBody,
    model,
    onChunk,
    buildFallback: () => {
      if (enforceJson) {
        const fallbackObj = {
          narrative: mandate
            ? `[DETERMINISTIC COGNITION]: ${mandate.initiatorName} attempts "${mandate.actionName}". ${mandate.narrativeBounds?.prescribedOutcome || 'Outcome registered.'} Sensory cues: ${mandate.narrativeBounds?.requiredSensoryCues?.join(', ') || 'Tactical telemetry synced.'}`
            : `[DETERMINISTIC COGNITION]: The action resolves under local BASTION tactical guidelines. Environmental sensors verify sector state.`,
          gate: {
            prompt: "What is the operator's next move?",
            options: [
              { id: "1", text: "Advance under cover toward the objective", skillCheck: "Athletics CR 12" },
              { id: "2", text: "Slice local data conduit for tactical layout", skillCheck: "Slicing CR 13" },
              { id: "3", text: "Hold perimeter and scan for enemy reinforcements", skillCheck: "Alertness CR 11" }
            ]
          },
          stageDeltas: mandate?.mechanicalOutcomes?.bulkheadToggled ? [
            {
              entityId: mandate.mechanicalOutcomes.bulkheadToggled.id,
              property: "state",
              newValue: mandate.mechanicalOutcomes.bulkheadToggled.state
            }
          ] : []
        };
        return JSON.stringify(fallbackObj, null, 2);
      }
      return `[AIME LOCAL COGNITION]: Acknowledged${resolvedRole === 'operator' ? '' : ', ARCHITECT'}. Synthesizing narrative for "${prompt}" under local OMNICORTEX guidelines.\n\n*(To connect live streaming AI, add your Gemini API Key in Settings).*`;
    }
  });
}

export async function streamChatContent({
  messages,
  context = "",
  model = "gemini-3.8-flash",
  apiKey = "",
  onChunk,
  tierKey = "auto",
  localEndpoint = null,
  role = null,
  systemInstruction = "",
  customTaskInstruction = "",
  maxContextChars = undefined
}) {
  const activeKey = apiKey || getGeminiApiKey();
  const resolvedRole = resolveAimeRole(role, context);
  const lastUserMsg = messages && messages.length > 0 ? messages[messages.length - 1]?.content : '';
  const rawPlatform = (typeof localStorage !== 'undefined' && localStorage.getItem('aiPlatform')) || '';
  const configuredEndpoint = localEndpoint || (typeof localStorage !== 'undefined' ? localStorage.getItem('customEndpoint') : null);
  const isLocalActive =
    rawPlatform === 'custom' ||
    rawPlatform === 'local' ||
    Boolean(localEndpoint) ||
    (!rawPlatform && Boolean(configuredEndpoint));
  const tierConfig = isLocalActive
    ? resolveIntelligenceTier({ actionText: lastUserMsg, userOverride: tierKey })
    : { key: 'cloud' };
  const budget = resolveAimeContextBudget(tierConfig.key, maxContextChars);
  const formattedCtx = assembleAimeContext(context, lastUserMsg, budget);

  const effectiveSystemInstruction = buildAimeSystemInstruction({
    role: resolvedRole,
    customTaskInstruction: customTaskInstruction || systemInstruction || ''
  });

  if (isLocalActive) {
    try {
      const localResult = await callAutomatedInferencePipeline({
        llamaEndpoint: configuredEndpoint || 'http://localhost:8080',
        ollamaEndpoint: 'http://localhost:11434',
        prompt: formattedCtx
          ? `${effectiveSystemInstruction}\n\n[ARCHITECT & SCENARIO CONTEXT - OMNICORTEX ATTUNED]:\n${formattedCtx}\n\nUser Query:\n${lastUserMsg}`
          : `${effectiveSystemInstruction}\n\nUser Query:\n${lastUserMsg}`,
        tier: tierConfig,
        onChunk
      });
      if (localResult?.text) {
        return;
      }
    } catch (localErr) {
      console.warn('[AimeService] Local inference in streamChatContent fell back to Cloud:', localErr.message);
    }
  }

  const systemInstructionText = formattedCtx
    ? `${effectiveSystemInstruction}\n\n[ARCHITECT & SCENARIO CONTEXT - OMNICORTEX ATTUNED]:\n${formattedCtx}`
    : effectiveSystemInstruction;
  const normalizedContents = messages.map((msg) => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.content || '' }]
  }));
  if (normalizedContents.length === 0 || normalizedContents[0].role !== 'user') {
    normalizedContents.unshift({
      role: 'user',
      parts: [{ text: resolvedRole === 'operator' ? 'System: Initiate session.' : 'System: Initiate conversation with ARCHITECT.' }]
    });
  }

  await streamCloudGeminiWithFallback({
    activeKey,
    requestBody: {
      systemInstruction: { parts: [{ text: systemInstructionText }] },
      contents: normalizedContents
    },
    model,
    onChunk,
    buildFallback: () => `[AIME LOCAL COGNITION]: Acknowledged${resolvedRole === 'operator' ? '' : ', ARCHITECT'}. Analyzing query "${lastUserMsg}" with local BASTION tactical heuristics and OMNICORTEX rules knowledge.\n\n*Target Context:* ${formattedCtx ? formattedCtx.slice(0, 120) + '...' : 'General ADE Studio'}\n\n*(Note: To connect live Gemini API streaming, configure your Gemini API Key in Settings).*`
  });
}

export default {
  AIME_ROLE_DIRECTIVES,
  buildAimeSystemInstruction,
  assembleAimeContext,
  AIME_SYSTEM_PROMPT,
  formatContext,
  generateContent,
  streamContent,
  streamChatContent,
  parseRollCommand
};
