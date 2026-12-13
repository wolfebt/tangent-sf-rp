/**
 * @file superPromptSynthesizer.js
 * @description Super-Prompt Synthesis Engine for AIME ("The Art of AI Crafting" - Phase 3).
 * Synthesizes Layer 1 (Guidance), Layer 2 (Traits), and Layer 3 (Asset Hub) into an execution
 * super-prompt weighted by importance rankings and enriched with directorial annotations.
 */

import { formatAimeGuidanceDirective, formatGemsPrompt } from '../pages/Foundry/StoryModule/guidanceGemsConfig.js';
import { normalizeLinkedAssets } from '../pages/Foundry/ElementForge/components/assetHubUtils.js';
import { scanDynamicLorebook } from './lorebookScanner.ts';
import { extractAndResolveBracketContext, formatBracketContextForAI } from './hyperlinkResolver.js';
import { formatCronicleContextForAIME } from './cronicleService.js';
import { stripGmSecretHtmlBlocks } from '../utils/gmSecretSanitizer.js';
import { SSOT_VERSION } from '../constants/tangentCanonicalAxioms.ts';
import { formatLayerStackSummaryForPrompt } from '../utils/narrativeLayerGraph.js';

/**
 * Builds the canonical rules & campaign persona baseline prefix (SSOT v6.309).
 */
export function buildStaticRulesPrefix({ campaignName = '', folioCharacter = null } = {}) {
  const prefixParts = [
    `=== [BASTION CANONICAL STATIC RULES PREFIX — SSOT v${SSOT_VERSION} OMNICORTEX ATTUNED] ===`,
    'Foundational Mechanics & Universal Constants (Canonical v6.309):',
    '• Dual Resolution (2d10) & 7-Action Line (LAW-06, LAW-45, LAW-47, LAW-48): Checks resolve via 2d10 + Attribute + Skill Rank vs Challenge Rating (CR 15 unopposed baseline; Opposed 2d10 + Attack vs 2d10 + Defense, where DEFENDER WINS TIES). Critical Triumph (Nat 20 [10,10] or expanded threat) adds +10 to the rolled dice value (20 -> 30, 19 -> 29) and rolls 2x base weapon dice (lethal attacks & crits strike Health directly; non-lethal strike Vitality first; ZERO automatic Vitality-to-Health critical bypass per LAW-06); Critical Fumble (Nat 2 [1,1] or expanded fumble) replaces the rolled dice value with a flat -10. 7-Action Line: 1st +0 & ungated 2nd -5 (Rank 0+), 3rd -10 (10+), 4th -15 (15+), 5th -20 (20+), 6th -25 (25+), 7th Max -30 (30); Reactive Strikes +0; Blitz Attack 1 unpenalized move; Precision Strike (2x/3x/4x base dice).',
    '• 6 Attributes, Saves, 150 CP & Pillars (LAW-04, LAW-44, LAW-58 & LAW-59): Strength, Agility, Stamina, Intellect, Wisdom, Charisma (+1 = 5 CP, -1 = -5 CP; Active Save = 2d10 + 2 + 2*Attr; Passive Save CR = 12 + 2*Attr; Perception = WIS + Rank + INT Mod, Meta = pure WIS + Attune). Starting budget 150 CP via Optional 80-CP Archetype Guidance + 70 CP or 150-CP Free-Build; 60 Free Skill Ranks (60 SR) + 6 Free Background Traits (2 Faction + 2 Origin + 2 Occupation at 0 CP) + -1 CP discount on ALL Recommended Features; Companions use LAW-59 40 CP * Stage Capacity on Unified Species Engine (Stage 1-2 <= Large, Diminutive -12 Stability). 88 canonical skills (Alertness, Athletics, Ballistic, Attune, Knowledge [Sabotage], Vocation).',
    '• Base Vitals, 6-Layer Mitigation & Overchannel (LAW-51, LAW-52, LAW-53 & LAW-54): Organics start at 30 VP / 30 HP; Synthetics/Cosmic use 60 SP (320 SP FBC); 1 CP = +5 pool points (never scaled by Stamina). 6-Layer Post-Hit Mitigation (LAW-53): (1) Aura -> (2) Fields (max 1 Tech + 1 Meta, MP = 5 * Field DR [* Scale]; Voltic x2, Disruptor 0-MP collapse -> Concussive; 1+ MP blocks riders) -> (3) Barrier -> (4) Armor Layers (Cross-Domain Diminishing Returns = Highest Layer DR + sum(ceil(Other Layer DR / 5)) - Penetration) -> (5) Corpus -> (6) Stamina/WIS Toughness down to 0 floor. Lethal trauma targets Health directly; non-lethal, fatigue, Overchannel Burn, and 50% of Concussive target Vitality (overflowing to Health at 0 Vitality). Metaphysics runs on 0 KP Essence (1d8/Stage+Rank); Overchannel Burn deals 2 unmitigated Vitality damage per Essence past 0 (overflowing to Health at 0 Vitality).',
    '• Called Shots & 33.3% Trauma: Torso 0, Legs -1, Head/Arms -2, Optics/Sensors/Weak Points -3. Major Trauma Disabled >= 1/3 Max HP, Destroyed >= 2/3 Max HP (+50% threshold on Synthetics).',
    '• Tech & Meta Levels (TL 0-5 / ML 0-5 Playable; TL/ML 6 Non-Player): +/-10 CP TL/ML Choice-Bank shifts are exempt from +10 CP Hindrance cap (LAW-11/34).',
    '• Economatrix EUFT, LAW-60 Cross-Forge & TWP (LAW-56, LAW-57 & LAW-60): Base_5 = floor(CR/5)*5; Value = round(10 * 4^(Base_5/5) * MicroMod) with {-5:0.25, -2:0.575, -1:0.75 [8 Ꞓ floor], 0:1.0, +1:1.3, +2:1.75, +3:2.3, +4:3.0} (CR 55 Ascendant = 41,943,040 Ꞓ); Purchase CR = Crafting CR <= Wealth Score (WS 60 playable cap). LAW-60: Highest-Complexity + Disconnected Component Credits (+25% 0-Socket surcharge), Tier 4 Nanoforge Solo+, Regime 1 Power Armor via Mecha Forge, TL5 2 CP floor, +0 CR Cultural Skins, Automata Bandwidth 1+max(0,INT), mutually exclusive 20% Mobile Tax. Worlds use 9-Digit TWP (Law 0-15, 19 Trade Tags). Visuals use Tri-Modal HI-FI (<4,000 chars, HI-FI INK default, lowercase void black).',
    '• Tactical Stances: Guard (+2 Armor DR), Aim (+2 To-Hit), Overcharge (+6 DMG / +2 Heat/Fatigue).'
  ];

  if (campaignName) {
    prefixParts.push(`Campaign Universe Constants: "${campaignName}"`);
  }

  if (folioCharacter) {
    const attrs = folioCharacter.attributes || {};
    const str = folioCharacter['attr-strength'] ?? attrs.strength ?? attrs.might ?? 0;
    const agi = folioCharacter['attr-agility'] ?? attrs.agility ?? attrs.reflex ?? 0;
    const sta = folioCharacter['attr-stamina'] ?? attrs.stamina ?? attrs.fortitude ?? 0;
    const int = folioCharacter['attr-intellect'] ?? attrs.intellect ?? attrs.logic ?? 0;
    const wis = folioCharacter['attr-wisdom'] ?? attrs.wisdom ?? attrs.will ?? 0;
    const cha = folioCharacter['attr-charisma'] ?? attrs.charisma ?? attrs.etiquette ?? 0;
    const name = folioCharacter['char-name'] || folioCharacter.name || 'Persona';
    const species = folioCharacter['char-species'] || folioCharacter.species || 'Species';
    const archetype = folioCharacter['char-archetype'] || folioCharacter.archetype || 'Archetype';
    prefixParts.push(`Active Persona Folio Baseline: ${name} (${species} ${archetype}) | Attributes: Strength=${str}, Agility=${agi}, Stamina=${sta}, Intellect=${int}, Wisdom=${wis}, Charisma=${cha}`);
  }

  return prefixParts.join('\n');
}

/**
 * Strips HTML tags and normalizes whitespace for clean LLM prompt tokens.
 */
function cleanText(str = '') {
  if (!str) return '';
  return str.replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim();
}

/**
 * Extracts and formats the primary traits of an asset based on its type.
 */
function formatAssetSummary(asset, catalogItem, isOperatorSafe = false) {
  if (!catalogItem) {
    const raw = asset.content || asset.description || '';
    return cleanText(isOperatorSafe ? stripGmSecretHtmlBlocks(raw) : raw);
  }

  const fields = catalogItem.fields || {};
  const parts = [];

  if (fields.oneLinePitch) parts.push(`Pitch: "${fields.oneLinePitch}"`);
  if (fields.archetype) parts.push(`Archetype: ${fields.archetype}`);
  if (fields.functionPurpose) parts.push(`Function: ${fields.functionPurpose}`);
  if (fields.corePremise) parts.push(`Premise: ${fields.corePremise}`);
  if (fields.coreTenets) parts.push(`Core Tenet: ${fields.coreTenets}`);
  if (fields.physicalDescription) parts.push(`Physical: ${fields.physicalDescription}`);
  if (fields.goalsMotivations) parts.push(`Motivations: ${fields.goalsMotivations}`);
  if (fields.strengthsFlaws) parts.push(`Flaws & Virtues: ${fields.strengthsFlaws}`);

  if (parts.length > 0) {
    return parts.join(' | ');
  }

  const rawSource = catalogItem.content || catalogItem.description || '';
  const raw = cleanText(isOperatorSafe ? stripGmSecretHtmlBlocks(rawSource) : rawSource);
  return raw ? raw.slice(0, 300) : 'Contextual reference entity.';
}

/**
 * Master Super-Prompt Synthesis function.
 * 
 * @param {Object} params
 * @param {Object} params.activeNode - The active element or scenario being generated
 * @param {Object|Array} [params.guidance] - Layer 1 Guidance Gems selection
 * @param {Array} [params.assetHub] - Layer 3 linked assets with importance & annotations
 * @param {Array} [params.catalog] - Entire project/universe elements catalog
 * @param {string} [params.taskPrompt] - Specific generation request or instruction
 * @param {string} [params.campaignName] - Current campaign or project title
 * @param {Object} [params.cronicle] - Living memory state if available
 * @returns {string} The fully synthesized AIME Super-Prompt
 */
export function synthesizeSuperPrompt({
  activeNode = null,
  activeScenario = null,
  guidance = null,
  guidanceGems = null,
  assetHub = null,
  catalog = [],
  elementsCatalog = [],
  taskPrompt = '',
  customPrompt = '',
  campaignName = '',
  cronicle = null,
  storyFlags = null,
  lorebookConfig = null,
  folioCharacter = null,
  dbData = null,
  returnPrefixStructure = false,
  includeStaticRulesPrefix = true,
  operatorSafe = false,
  excludeGmSecrets = false,
  perspective = 'architect',
  perspectiveMode = 'architect',
  layerStack = null
} = {}) {
  const resolvedActiveNode = activeNode || activeScenario || null;
  const isOperatorSafe = Boolean(
    operatorSafe ||
    excludeGmSecrets ||
    perspective === 'operator' ||
    perspectiveMode === 'operator'
  );
  const effectiveCatalog = (Array.isArray(catalog) && catalog.length > 0) ? catalog : (elementsCatalog || []);
  const effectiveTaskPrompt = taskPrompt || customPrompt || '';
  const effectiveGuidance = guidance || guidanceGems || resolvedActiveNode?.guidance || {};

  const sections = [];

  sections.push('=== [AIME DIRECTORIAL SUPER-PROMPT — THE ART OF AI CRAFTING] ===');

  if (campaignName) {
    sections.push(`Universe / Campaign: "${campaignName}"`);
  }

  if (layerStack) {
    const layerSummary = formatLayerStackSummaryForPrompt(layerStack);
    if (layerSummary) {
      sections.push('\n[NARRATIVE SCALE & LAYER STACK]');
      sections.push(layerSummary);
    }
  }

  // ── LAYER 1: GUIDANCE (THE 'HOW') ──
  const guidanceDirective = formatAimeGuidanceDirective(effectiveGuidance);
  const fallbackGems = formatGemsPrompt(effectiveGuidance);

  sections.push('\n[LAYER 1: DIRECTORIAL GUIDANCE — THE STYLISTIC LENS]');
  if (guidanceDirective) {
    sections.push('Directorial Parameters:');
    sections.push(guidanceDirective);
    sections.push('Directorial Mandate: Write through this exact stylistic lens. Filter all character interiority, sensory descriptions, pacing, and tone according to these parameters.');
  } else if (fallbackGems && fallbackGems !== 'Standard Tangent Science Fantasy') {
    sections.push(`Active Tone & Guidance Gems: ${fallbackGems}`);
  } else {
    sections.push('Standard Directorial Tone: Evocative, immersive science fantasy with tactical grit and character interiority.');
  }

  // ── LAYER 2: TRAITS (THE 'WHAT' — OBJECTIVE REALITY) ──
  if (resolvedActiveNode) {
    sections.push(`\n[LAYER 2: SUBJECT TRAITS — OBJECTIVE REALITY]`);
    sections.push(`Subject: [${resolvedActiveNode.type || 'Element'}] "${resolvedActiveNode.title || 'Untitled'}"`);

    if (resolvedActiveNode.fields && Object.keys(resolvedActiveNode.fields).length > 0) {
      const GM_SECRET_KEYS = new Set(['gmSecrets', 'gmNotes', 'secrets', 'hiddenNotes', 'architectNotes', 'theSecret', 'theLie', 'theTruth', 'hiddenAgenda']);
      sections.push('Factual Subject Attributes (Single Source of Truth):');
      for (const [key, val] of Object.entries(resolvedActiveNode.fields)) {
        if (!val || typeof val === 'object') continue;
        if (isOperatorSafe && GM_SECRET_KEYS.has(key)) continue;
        const strVal = String(val).trim();
        if (strVal && strVal.length > 0) {
          // Format camelCase key into readable label
          const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
          sections.push(`  • ${label}: ${strVal}`);
        }
      }
    }

    if (resolvedActiveNode.content) {
      const strippedHtml = isOperatorSafe
        ? stripGmSecretHtmlBlocks(resolvedActiveNode.content)
        : resolvedActiveNode.content;
      const cleanContent = cleanText(strippedHtml);
      if (cleanContent) {
        sections.push(`Existing Narrative Grounding: ${cleanContent.slice(0, 600)}`);
      }
    }
  }

  // ── LAYER 3: ASSET HUB (THE 'WHO / WHAT ELSE' — CONTEXTUAL WEB) ──
  const rawHub = assetHub || resolvedActiveNode?.assetHub || resolvedActiveNode?.linkedElements || [];
  const normalizedHub = normalizeLinkedAssets(rawHub, effectiveCatalog).filter((asset) => {
    if (!isOperatorSafe) return true;
    const item = effectiveCatalog.find(e => e.id === asset.assetId);
    return !(item?.isGmOnly || item?.isHidden || item?.fields?.playerVisible === false);
  });

  const highAssets = normalizedHub.filter(a => a.importance === 'high');
  const typicalAssets = normalizedHub.filter(a => a.importance === 'typical');
  const lowAssets = normalizedHub.filter(a => a.importance === 'low');
  // Note: non_informative assets are intentionally excluded from the generative prompt

  if (normalizedHub.length > 0) {
    sections.push('\n[LAYER 3: ASSET HUB — COMPOUNDING CONTEXTUAL WEB]');

    // 1. High Priority (Dominant Directives)
    if (highAssets.length > 0) {
      sections.push('--- PRIMARY FOREGROUND ANCHORS (HIGH PRIORITY) ---');
      sections.push('These assets MUST drive the core narrative conflict, actions, or dialogue:');
      for (const asset of highAssets) {
        const item = effectiveCatalog.find(e => e.id === asset.assetId);
        sections.push(`  ★ [${asset.assetType}] "${asset.assetTitle}"`);
        if (asset.annotation) {
          sections.push(`    Directorial Note (The "Why"): "${asset.annotation}"`);
        }
        sections.push(`    Traits: ${formatAssetSummary(asset, item, isOperatorSafe)}`);
      }
    }

    // 2. Typical Priority (Contextual Grounding)
    if (typicalAssets.length > 0) {
      sections.push('--- CONTEXTUAL BACKGROUND (TYPICAL PRIORITY) ---');
      sections.push('Provide essential situational and setting consistency with these assets:');
      for (const asset of typicalAssets) {
        const item = effectiveCatalog.find(e => e.id === asset.assetId);
        sections.push(`  • [${asset.assetType}] "${asset.assetTitle}"`);
        if (asset.annotation) {
          sections.push(`    Directorial Note: "${asset.annotation}"`);
        }
        sections.push(`    Summary: ${formatAssetSummary(asset, item, isOperatorSafe)}`);
      }
    }

    // 3. Low Priority (Subtle Texture)
    if (lowAssets.length > 0) {
      sections.push('--- SUBTLE TEXTURE & MOTIFS (LOW PRIORITY) ---');
      sections.push('Weave subtle hints, ambient references, or iconography from these assets:');
      for (const asset of lowAssets) {
        sections.push(`  ~ [${asset.assetType}] "${asset.assetTitle}"${asset.annotation ? ` (${asset.annotation})` : ''}`);
      }
    }
  }

  // ── LIVING MEMORY & DELTAS (CRONICLE) ──
  if (cronicle) {
    if (typeof cronicle.formatContext === 'function') {
      const ctxStr = cronicle.formatContext();
      if (ctxStr) sections.push('\n' + ctxStr);
    } else if (cronicle.personas || cronicle.locations || cronicle.workingMemory || cronicle.timeline) {
      const formattedCronicle = formatCronicleContextForAIME(cronicle);
      if (formattedCronicle) {
        sections.push('\n' + formattedCronicle);
      }
    } else if (cronicle.entities && Object.keys(cronicle.entities).length > 0) {
      sections.push('\n[LIVING MEMORY — CRONICLE ENTITY STATES]');
      const activeEntities = Object.entries(cronicle.entities).slice(0, 5);
      for (const [id, entity] of activeEntities) {
        sections.push(`  • ${entity.name || id}: Location=${entity.location || 'Unknown'}, Status=${entity.status || 'Active'}, HP=${entity.hp || '100%'}`);
      }
    }
  }

  // ── DYNAMIC RECURSIVE LOREBOOK SCAN (PHASE 1 ARCHITECTURE) ──
  if (Array.isArray(effectiveCatalog) && effectiveCatalog.length > 0) {
    try {
      const scanResult = scanDynamicLorebook({
        input: effectiveTaskPrompt,
        activeScenario: resolvedActiveNode,
        catalog: effectiveCatalog,
        storyFlags: storyFlags || {},
        excludeGmSecrets: isOperatorSafe,
        config: lorebookConfig || {}
      });

      if (scanResult.formattedPromptContext) {
        sections.push('\n' + scanResult.formattedPromptContext);
      }
    } catch (e) {
      console.warn('[superPromptSynthesizer] Dynamic lorebook scan skipped:', e);
    }
  }

  // ── EXPLICIT BRACKETED REFERENCES & ENTITY HYDRATION (PHASE 2 INGESTION) ──
  try {
    const bracketFields = isOperatorSafe && resolvedActiveNode?.fields
      ? Object.fromEntries(
          Object.entries(resolvedActiveNode.fields).filter(
            ([k]) => !new Set(['gmSecrets', 'gmNotes', 'secrets', 'hiddenNotes', 'architectNotes', 'theSecret', 'theLie', 'theTruth', 'hiddenAgenda']).has(k)
          )
        )
      : resolvedActiveNode?.fields;
    const bracketContent = isOperatorSafe && resolvedActiveNode?.content
      ? stripGmSecretHtmlBlocks(resolvedActiveNode.content)
      : resolvedActiveNode?.content;
    const bracketEntities = extractAndResolveBracketContext(
      [
        effectiveTaskPrompt,
        bracketContent,
        resolvedActiveNode?.description,
        resolvedActiveNode?.title,
        bracketFields,
        folioCharacter?.notes,
        folioCharacter?.backstory
      ],
      { elementsCatalog: effectiveCatalog, dbData: dbData || {}, operatorSafe: isOperatorSafe }
    );

    if (bracketEntities.length > 0) {
      const formattedBracketBlock = formatBracketContextForAI(bracketEntities, { operatorSafe: isOperatorSafe });
      if (formattedBracketBlock) {
        sections.push('\n' + formattedBracketBlock);
      }
    }
  } catch (err) {
    console.warn('[superPromptSynthesizer] Bracket context extraction failed:', err);
  }

  // ── TASK INSTRUCTIONS ──
  if (effectiveTaskPrompt) {
    sections.push('\n[ARCHITECTURAL TASK]');
    sections.push(effectiveTaskPrompt);
  }

  const staticPrefix = includeStaticRulesPrefix
    ? buildStaticRulesPrefix({ campaignName, folioCharacter })
    : '';
  const dynamicSuffix = sections.join('\n');

  if (returnPrefixStructure) {
    return {
      staticPrefix,
      dynamicSuffix,
      fullPrompt: staticPrefix ? `${staticPrefix}\n\n${dynamicSuffix}` : dynamicSuffix
    };
  }

  return staticPrefix ? `${staticPrefix}\n\n${dynamicSuffix}` : dynamicSuffix;
}
