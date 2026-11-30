/**
 * @file artistHubFramework.js
 * @description Canonical Image Prompt Framework for ADE Artist Hub (00.03 HI-FI CHROMA SSOT v6.309).
 * Aligns exclusively with HI-FI CHROMA (4k raw imagery, lowercase void black, <4,000 chars)
 * and the 6 verified 00.03 Shot FORM Templates: MASTER, CLOSE-UP, CHARACTER CONCEPT SHEET,
 * ARCHITECTURAL ESTABLISHING SHOT, VEHICLE / MECH DESIGN, INTERIOR SPACE.
 */

import {
  HIFI_CHROMA_BASE_RENDERING,
  HIFI_CHROMA_BASE_NEGATIVE,
  HIFI_CHROMA_FORMS,
  HIFI_CHROMA_MAX_PROMPT_CHARS,
  sanitizeHiFiChromaText
} from './hifiChromaCompiler.ts';

export const ARTIST_STYLE_OPTIONS = [
  {
    id: 'hifi_chroma',
    name: 'HI-FI CHROMA',
    subtitle: '4k Photorealistic Lineless Rendering (00.03 SSOT)',
    desc: 'Exclusive Tangent SF RP visual engine: 4k raw imagery ceiling, pure lineless rendering, volumetric form, painterly realism, chiaroscuro lighting, and lowercase void black contrast.',
    aiStyleGuidance:
      'Emphasize tactile surface materials, chiaroscuro volumetric contrast, lowercase void black shadows, 4k raw imagery fidelity, and zero Earth/brand touchstones.',
    renderingTokens: HIFI_CHROMA_BASE_RENDERING,
    negativeTokens: HIFI_CHROMA_BASE_NEGATIVE,
    formModifiers: {
      master: '',
      closeup: HIFI_CHROMA_FORMS.CLOSE_UP.formTokens,
      character_concept: HIFI_CHROMA_FORMS.CHARACTER_CONCEPT_SHEET.formTokens,
      architectural: HIFI_CHROMA_FORMS.ARCHITECTURAL_ESTABLISHING_SHOT.formTokens,
      vehicle: HIFI_CHROMA_FORMS.VEHICLE_MECH_DESIGN.formTokens,
      interior: HIFI_CHROMA_FORMS.INTERIOR_SPACE.formTokens
    }
  }
];

export const ARTIST_TEMPLATE_OPTIONS = [
  {
    id: 'master',
    label: 'Master',
    fullTitle: 'MASTER',
    desc: 'Standard character-in-environment scenes and narrative keyframes.',
    defaultAspectRatio: 'native',
    recommendedRatioHint: '16:9',
    aiFramingDirective:
      'Frame a standard character-in-environment scene or narrative keyframe with clear focal subject, grounded action, and cohesive environmental staging.'
  },
  {
    id: 'closeup',
    label: 'Close-Up',
    fullTitle: 'CLOSE-UP',
    desc: 'Macro portrait or detail shot emphasizing facial structure, eyes, and material micro-textures.',
    defaultAspectRatio: 'native',
    recommendedRatioHint: '1:1',
    aiFramingDirective:
      'Frame a tight macro close-up or portrait focusing on facial planes, eyes/optics, expression, collar/armor details, and tactile surface micro-textures.'
  },
  {
    id: 'character_concept',
    label: 'Character Concept',
    fullTitle: 'CHARACTER CONCEPT SHEET',
    desc: 'Multi-view full-body character turnaround sheet on a clean minimal background.',
    defaultAspectRatio: 'native',
    recommendedRatioHint: '3:4',
    aiFramingDirective:
      'Describe full-body character proportions, silhouette, layered attire, gear/weapon loadouts, and distinctive facial traits for a multi-view turnaround sheet on a clean minimal background.'
  },
  {
    id: 'architectural',
    label: 'Architectural',
    fullTitle: 'ARCHITECTURAL ESTABLISHING SHOT',
    desc: 'Wide multi-point perspective establishing vista for settlements, citadels, and megastructures.',
    defaultAspectRatio: 'native',
    recommendedRatioHint: '16:9',
    aiFramingDirective:
      'Focus on monumental exterior architecture, structural geometry, facade materials, scale indicators, and deep atmospheric perspective.'
  },
  {
    id: 'vehicle',
    label: 'Vehicle',
    fullTitle: 'VEHICLE / MECH DESIGN',
    desc: 'Dynamic industrial design showcase for starships, mechs, rovers, and heavy hardware.',
    defaultAspectRatio: 'native',
    recommendedRatioHint: '16:9',
    aiFramingDirective:
      'Focus on industrial hull geometry, structural panels, propulsion thrusters, weapon hardpoints, functional markings, and operational wear.'
  },
  {
    id: 'interior',
    label: 'Interior',
    fullTitle: 'INTERIOR SPACE',
    desc: 'Dramatic enclosed setting with complex spatial framing, light shafts, and lived-in clutter.',
    defaultAspectRatio: 'native',
    recommendedRatioHint: '16:9',
    aiFramingDirective:
      'Focus on interior spatial layout, architectural ribs/bulkheads, diegetic lighting and shadow occlusion, and rich narrative environmental clutter.'
  }
];

export const ASPECT_RATIOS = [
  { id: 'native', label: 'Template Native', promptPhrase: '' },
  { id: '16:9', label: '16:9 (Widescreen)', promptPhrase: '16:9 widescreen aspect ratio' },
  { id: '1:1', label: '1:1 (Square)', promptPhrase: '1:1 square aspect ratio' },
  { id: '3:4', label: '3:4 (Concept / Standee)', promptPhrase: '3:4 vertical portrait aspect ratio' },
  { id: '4:3', label: '4:3 (Standard)', promptPhrase: '4:3 standard aspect ratio' },
  { id: '9:16', label: '9:16 (Tall Portrait)', promptPhrase: '9:16 tall vertical aspect ratio' },
  { id: '21:9', label: '21:9 (Ultrawide)', promptPhrase: '21:9 ultrawide cinematic aspect ratio' }
];

/**
 * Resolves a style configuration by ID or name, defaulting to HIFI CHROMA.
 */
export function getArtistStyleById(styleIdOrName) {
  if (!styleIdOrName) return ARTIST_STYLE_OPTIONS[0];
  const normalized = String(styleIdOrName).trim().toLowerCase().replace(/[-\s]+/g, '_');
  if (normalized === 'hifi_sketch' || normalized === 'hifi_ink') {
    return ARTIST_STYLE_OPTIONS[0];
  }
  return (
    ARTIST_STYLE_OPTIONS.find(
      (s) =>
        s.id.toLowerCase() === normalized ||
        s.name.toLowerCase().replace(/[-\s]+/g, '_') === normalized
    ) || ARTIST_STYLE_OPTIONS[0]
  );
}

/**
 * Resolves a template configuration by ID or label, defaulting to Master.
 */
export function getArtistTemplateById(templateIdOrLabel) {
  if (!templateIdOrLabel) return ARTIST_TEMPLATE_OPTIONS[0];
  const normalized = String(templateIdOrLabel)
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, '_');

  const aliases = {
    close_up: 'closeup',
    portrait: 'closeup',
    character: 'character_concept',
    character_concept_sheet: 'character_concept',
    concept: 'character_concept',
    archtectural: 'architectural',
    architecture: 'architectural',
    architectural_establishing_shot: 'architectural',
    vehicle_mech_design: 'vehicle',
    mech: 'vehicle',
    starship: 'vehicle',
    interior_space: 'interior'
  };

  const resolvedId = aliases[normalized] || normalized;
  return (
    ARTIST_TEMPLATE_OPTIONS.find(
      (t) =>
        t.id === resolvedId ||
        t.label.toLowerCase() === String(templateIdOrLabel).trim().toLowerCase() ||
        t.fullTitle.toLowerCase() === String(templateIdOrLabel).trim().toLowerCase()
    ) || ARTIST_TEMPLATE_OPTIONS[0]
  );
}

/**
 * Infers the best starting template ID from an ADE Element, type string, or text hint.
 */
export function inferTemplateFromContext(elementOrType = null, textHint = '') {
  const type =
    typeof elementOrType === 'string'
      ? elementOrType
      : elementOrType?.type || '';
  const fields =
    typeof elementOrType === 'object' && elementOrType !== null
      ? elementOrType.fields || {}
      : {};
  const title =
    typeof elementOrType === 'object' && elementOrType !== null
      ? elementOrType.title || elementOrType.name || ''
      : '';

  const corpus = [
    type,
    title,
    textHint,
    fields.category,
    fields.classification,
    fields.archetype,
    fields.oneLinePitch,
    fields.summary
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (/\b(starship|frigate|corvette|cruiser|dreadnought|shuttle|mech|mecha|walker|rover|skiff|vehicle|dropship|interceptor)\b/.test(corpus)) {
    return 'vehicle';
  }

  if (/\b(turnaround|concept sheet|character sheet)\b/.test(corpus)) {
    return 'character_concept';
  }

  if (/\b(portrait|headshot|close-up|closeup|macro|face)\b/.test(corpus)) {
    return 'closeup';
  }

  const normalizedType = String(type).trim().toLowerCase();

  if (normalizedType === 'persona' || normalizedType === 'species') {
    return 'character_concept';
  }

  if (normalizedType === 'world') {
    return 'architectural';
  }

  if (normalizedType === 'setting') {
    if (/\b(interior|corridor|bridge|deck|chamber|room|vault|bar|cantina|lab|bay|cockpit|bunker|tunnel|cabin)\b/.test(corpus)) {
      return 'interior';
    }
    return 'architectural';
  }

  if (normalizedType === 'scene') {
    if (/\b(interior|corridor|bridge|deck|chamber|room|vault|bar|cantina|lab|bay|bunker)\b/.test(corpus)) {
      return 'interior';
    }
    return 'master';
  }

  if (normalizedType === 'item' || normalizedType === 'technology') {
    return 'closeup';
  }

  if (/\b(interior|corridor|deckplan|room|chamber|hangar bay|laboratory)\b/.test(corpus)) {
    return 'interior';
  }

  if (/\b(citadel|skyline|arcology|megastructure|spires|outpost|colony|cathedral|spaceport|plaza)\b/.test(corpus)) {
    return 'architectural';
  }

  return 'master';
}

function stripHtml(text = '') {
  if (!text) return '';
  return String(text)
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Deterministically derives the 5 modular prompt slots from a seed prompt and/or ADE element context.
 * Ensures instant assembly and 100% offline reliability without LLM drift.
 */
export function buildDeterministicModularSections({
  seedPrompt = '',
  styleId = 'hifi_chroma',
  templateId = 'master',
  element = null
} = {}) {
  const style = getArtistStyleById(styleId);
  const template = getArtistTemplateById(templateId);
  const fields = element?.fields || {};
  const guidance = element?.guidance || {};
  const cleanSeed = stripHtml(seedPrompt);

  const title = element?.title || element?.name || '';
  const physical =
    fields.physicalDescription ||
    fields.geographyArchitecture ||
    fields.sensoryDetails ||
    fields.symbolsIconography ||
    '';
  const pitch =
    fields.oneLinePitch ||
    fields.corePremise ||
    fields.functionPurpose ||
    fields.summary ||
    '';
  const tl = fields['tech-level'] || fields.techLevel || '';
  const ml = fields['meta-level'] || fields.metaLevel || '';

  // 1. SUBJECT
  let subject = cleanSeed;
  if (!subject && title) {
    subject = physical ? `${title} — ${stripHtml(physical)}` : title;
  } else if (title && physical && !cleanSeed.toLowerCase().includes(stripHtml(physical).slice(0, 24).toLowerCase())) {
    subject = `${cleanSeed}. Physical details: ${stripHtml(physical)}`;
  }
  if (!subject) {
    subject = 'Focal Tangent Science Fantasy subject rendered with crisp material and structural fidelity.';
  }

  // 2. NARRATIVE
  let narrative = '';
  if (template.id === 'character_concept') {
    narrative = pitch
      ? `Neutral, poised character study showcasing functional gear, posture, and lived-in wear reflecting: ${stripHtml(pitch)}`
      : 'Poised orthographic turnaround stances displaying functional equipment loadouts, silhouette readability, and subtle operational wear.';
  } else if (template.id === 'closeup') {
    narrative = pitch
      ? `Intimate focal moment capturing micro-expression, lived-in surface wear, and character presence: ${stripHtml(pitch)}`
      : 'Focused close-range study highlighting expression, surface micro-wear, and tactile material craftsmanship.';
  } else if (template.id === 'vehicle') {
    narrative = pitch
      ? `Operational industrial showcase highlighting propulsion, structural articulation, and field wear: ${stripHtml(pitch)}`
      : 'Dynamic three-quarter industrial design presentation showing functional hardpoints, panel seams, and service weathering.';
  } else if (template.id === 'architectural') {
    narrative = pitch
      ? `Environmental storytelling conveying scale, civic/industrial function, and lived history: ${stripHtml(pitch)}`
      : 'Sweeping establishing view with subtle scale cues, transit activity, and weathered structural storytelling.';
  } else if (template.id === 'interior') {
    narrative = pitch
      ? `Lived-in spatial storytelling through workstations, conduits, and environmental traces: ${stripHtml(pitch)}`
      : 'Atmospheric interior staging with functional consoles, structural ribs, and lived-in narrative clutter.';
  } else {
    narrative = pitch
      ? stripHtml(pitch)
      : stripHtml(element?.content || '').slice(0, 200) ||
        'Grounded narrative moment capturing tension, functional technology, and lived-in environmental storytelling.';
  }

  // 3. SETTING STYLE
  const genreParts = [
    guidance.genre || guidance.Genre || 'Tangent Science Fantasy',
    tl ? `Tech Level ${String(tl).replace(/^TL-?/i, '')}` : 'Used-Future & High Sci-Fi',
    ml && Number(ml) > 0 ? `Meta Level ${ml} Aether/Psionic Accents` : null
  ].filter(Boolean);
  const settingStyle = genreParts.join(', ');

  // 4. CONTEXT
  let context = '';
  if (template.id === 'character_concept') {
    context = 'Deep neutral gray studio backdrop with soft spotlighting isolating each turnaround view with crisp silhouette separation.';
  } else if (fields.geographyArchitecture && template.id !== 'architectural') {
    context = stripHtml(fields.geographyArchitecture);
  } else if (template.id === 'architectural') {
    context = 'Layered sci-fi megastructure facades, weathered alloy and mineral geometry, and deep atmospheric horizon planes.';
  } else if (template.id === 'vehicle') {
    context = 'Industrial hangar or atmospheric slipway framing emphasizing metallic hull silhouettes and functional scale.';
  } else if (template.id === 'interior') {
    context = 'Enclosed sci-fi architectural interior with ribbed bulkheads, exposed conduits, recessed floor grates, and tactile equipment stations.';
  } else {
    context = 'Grounded Tangent SF environment with tactile composite alloys, weathered industrial surfaces, and cohesive worldbuilding detail.';
  }

  // 5. ATMOSPHERE
  const moodHint = [guidance.tone || guidance.Tone, guidance.mood || guidance.Mood]
    .filter(Boolean)
    .join(', ');
  const atmosphere = moodHint
    ? `${moodHint}; dramatic low-key chiaroscuro, intense rim lighting, rich void black shadow recesses, and volumetric fog.`
    : 'Dramatic chiaroscuro lighting, crisp colored rim edges, deep void black shadow recesses, and vibrant atmospheric color blocking.';

  const extraNegative = stripHtml(fields.negative_keywords || '');

  return {
    subject: sanitizeHiFiChromaText(subject),
    narrative: sanitizeHiFiChromaText(narrative),
    settingStyle: sanitizeHiFiChromaText(settingStyle),
    context: sanitizeHiFiChromaText(context),
    atmosphere: sanitizeHiFiChromaText(atmosphere),
    extraNegative: sanitizeHiFiChromaText(extraNegative)
  };
}

/**
 * Builds the meta-prompt sent to AIME to synthesize the [CONTENT PROMPT] and [GUIDANCE PROMPT]
 * slots while keeping the [RENDERING PROMPT] strictly governed by the canonical Style & Template engine.
 */
export function buildArtistHubAimeMetaPrompt({
  seedPrompt,
  styleId = 'hifi_chroma',
  templateId = 'master',
  aspectRatio = 'native',
  element = null
}) {
  const style = getArtistStyleById(styleId);
  const template = getArtistTemplateById(templateId);
  const ratioObj = ASPECT_RATIOS.find((r) => r.id === aspectRatio) || ASPECT_RATIOS[0];

  const elementSummary = element
    ? [
        element.title ? `Element Title: "${element.title}" (${element.type || 'Element'})` : null,
        element.fields?.oneLinePitch ? `Pitch: ${element.fields.oneLinePitch}` : null,
        element.fields?.physicalDescription ? `Physical: ${element.fields.physicalDescription}` : null,
        element.fields?.sensoryDetails ? `Sensory: ${element.fields.sensoryDetails}` : null,
        element.fields?.geographyArchitecture ? `Architecture: ${element.fields.geographyArchitecture}` : null,
        element.fields?.['tech-level'] || element.fields?.techLevel
          ? `Tech Level: ${element.fields['tech-level'] || element.fields.techLevel}`
          : null,
        element.fields?.negative_keywords ? `Lore Negative Railguards: ${element.fields.negative_keywords}` : null
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  return `You are the Lead Art Director for the Tangent Science Fantasy RPG universe.
Synthesize the modular CONTENT and GUIDANCE sections for an image prompt strictly aligned to the "${style.name}" visual framework and the "${template.fullTitle}" shot template.

Input Concept / Seed: "${String(seedPrompt || '').trim()}"
${elementSummary ? `\nCanonical Element Context:\n${elementSummary}\n` : ''}
Target Style Engine: ${style.name} (${style.subtitle})
Style Direction: ${style.aiStyleGuidance}
Target Template: ${template.fullTitle} — ${template.desc}
Template Framing Directive: ${template.aiFramingDirective}
${ratioObj.promptPhrase ? `Target Aspect Ratio: ${ratioObj.promptPhrase}` : ''}

IMPORTANT RULES:
1. Do NOT output camera brand names, photorealistic photography lenses, or 3D engine buzzwords (no "Unreal Engine", "Octane", "85mm RAW photo").
2. Keep descriptions vivid, concrete, and visual (1–3 concise sentences or comma-separated phrases per field).
3. Return ONLY the five tagged sections below using these exact XML-like tags:

<SUBJECT>
[Main physical subject, anatomy/silhouette, attire/hull/structure, and key focal details]
</SUBJECT>
<NARRATIVE>
[Action, pose, functional activity, or environmental storytelling elements]
</NARRATIVE>
<SETTING_STYLE>
[Specific Tangent sci-fi/science-fantasy aesthetic, tech level textures, and design language]
</SETTING_STYLE>
<CONTEXT>
[Surrounding environment, background treatment, materials, and spatial context appropriate for ${template.fullTitle}]
</CONTEXT>
<ATMOSPHERE>
[Mood, palette accents, and lighting conditions tailored to ${style.name}]
</ATMOSPHERE>`;
}

/**
 * Parses AIME's tagged output into structured modular sections, falling back deterministically
 * if AIME is running in offline local-cognition mode or omits tags.
 */
export function parseAimeModularResponse(rawResponse = '', fallbackParams = {}) {
  const fallback = buildDeterministicModularSections(fallbackParams);
  const text = String(rawResponse || '').trim();

  if (!text || text.includes('[AIME LOCAL COGNITION]') || text.includes('[DETERMINISTIC COGNITION]')) {
    return { sections: fallback, usedFallback: true };
  }

  const extractTag = (tagName, labelRegex) => {
    const xmlMatch = text.match(new RegExp(`<${tagName}>([\\s\\S]*?)<\\/${tagName}>`, 'i'));
    if (xmlMatch && xmlMatch[1]?.trim()) {
      return xmlMatch[1].trim();
    }
    if (labelRegex) {
      const lineMatch = text.match(labelRegex);
      if (lineMatch && lineMatch[1]?.trim()) {
        return lineMatch[1].trim();
      }
    }
    return '';
  };

  const subject = extractTag(
    'SUBJECT',
    /(?:\*\*|\[)?SUBJECT(?:\*\*|\])?:\s*([^\n]+(?:\n(?!(?:\*\*|\[)?(?:NARRATIVE|SETTING STYLE|CONTEXT|ATMOSPHERE|RENDERING))[^\n]+)*)/i
  );
  const narrative = extractTag(
    'NARRATIVE',
    /(?:\*\*|\[)?NARRATIVE(?:\*\*|\])?:\s*([^\n]+(?:\n(?!(?:\*\*|\[)?(?:SETTING STYLE|GUIDANCE|CONTEXT|ATMOSPHERE|RENDERING))[^\n]+)*)/i
  );
  const settingStyle = extractTag(
    'SETTING_STYLE',
    /(?:\*\*|\[)?SETTING[_\s]STYLE(?:\*\*|\])?:\s*([^\n]+(?:\n(?!(?:\*\*|\[)?(?:CONTEXT|ATMOSPHERE|RENDERING))[^\n]+)*)/i
  );
  const context = extractTag(
    'CONTEXT',
    /(?:\*\*|\[)?CONTEXT(?:\*\*|\])?:\s*([^\n]+(?:\n(?!(?:\*\*|\[)?(?:ATMOSPHERE|RENDERING))[^\n]+)*)/i
  );
  const atmosphere = extractTag(
    'ATMOSPHERE',
    /(?:\*\*|\[)?ATMOSPHERE(?:\*\*|\])?:\s*([^\n]+(?:\n(?!(?:\*\*|\[)?(?:RENDERING|FORM|NEGATIVE|<\/))[^\n]+)*)/i
  );

  const hasAnyParsed = Boolean(subject || narrative || settingStyle || context || atmosphere);
  if (!hasAnyParsed) {
    return { sections: fallback, usedFallback: true };
  }

  return {
    sections: {
      subject: subject || fallback.subject,
      narrative: narrative || fallback.narrative,
      settingStyle: settingStyle || fallback.settingStyle,
      context: context || fallback.context,
      atmosphere: atmosphere || fallback.atmosphere,
      extraNegative: fallback.extraNegative || ''
    },
    usedFallback: false
  };
}

/**
 * Compiles the final production-ready modular prompt strictly adhering to 00.03 HI-FI CHROMA (4k max, <4,000 chars).
 */
export function compileModularArtistPrompt({
  styleId = 'hifi_chroma',
  templateId = 'master',
  aspectRatio = 'native',
  sections = {},
  maxChars = HIFI_CHROMA_MAX_PROMPT_CHARS
} = {}) {
  const style = getArtistStyleById(styleId);
  const template = getArtistTemplateById(templateId);
  const ratioObj = ASPECT_RATIOS.find((r) => r.id === aspectRatio) || ASPECT_RATIOS[0];

  let subject = sanitizeHiFiChromaText(String(sections.subject || '').trim()) || '[Insert main subject]';
  let narrative = sanitizeHiFiChromaText(String(sections.narrative || '').trim()) || '[Insert action or story elements]';
  let settingStyle = sanitizeHiFiChromaText(String(sections.settingStyle || '').trim()) || '[Insert overall style]';
  let context = sanitizeHiFiChromaText(String(sections.context || '').trim()) || '[Insert environmental context]';
  let atmosphere = sanitizeHiFiChromaText(String(sections.atmosphere || '').trim()) || '[Insert mood and lighting conditions]';
  const extraNegative = sanitizeHiFiChromaText(String(sections.extraNegative || '').trim());

  const templateFormTokens = style.formModifiers?.[template.id] || '';
  const formParts = [
    ratioObj.promptPhrase || '',
    templateFormTokens
  ].filter(Boolean);
  const compiledForm = formParts.join(', ');

  const compiledNegative = extraNegative
    ? `${style.negativeTokens}, ${extraNegative}`
    : style.negativeTokens;

  const buildLines = () => {
    const lines = [
      '[CONTENT PROMPT]',
      `SUBJECT:\n${subject}`,
      '',
      `NARRATIVE:\n${narrative}`,
      '',
      '[GUIDANCE PROMPT]',
      `SETTING STYLE:\n${settingStyle}`,
      '',
      `CONTEXT:\n${context}`,
      '',
      `ATMOSPHERE:\n${atmosphere}`,
      '',
      '[RENDERING PROMPT]',
      `RENDERING TOKENS:\n${style.renderingTokens}`
    ];
    if (compiledForm) {
      lines.push('', `FORM:\n${compiledForm}`);
    }
    lines.push('', `NEGATIVE PROMPT TOKENS:\n${compiledNegative}`);
    return lines.join('\n');
  };

  let fullPrompt = buildLines();
  if (fullPrompt.length > maxChars) {
    const excess = fullPrompt.length - maxChars + 32;
    if (narrative.length > excess + 40) {
      narrative = `${narrative.slice(0, narrative.length - excess).trim()}...`;
      fullPrompt = buildLines();
    }
  }
  if (fullPrompt.length > maxChars) {
    const excess = fullPrompt.length - maxChars + 32;
    if (subject.length > excess + 40) {
      subject = `${subject.slice(0, subject.length - excess).trim()}...`;
      fullPrompt = buildLines();
    }
  }

  return {
    fullPrompt,
    renderingTokens: style.renderingTokens,
    formTokens: compiledForm,
    negativeTokens: compiledNegative,
    style,
    template
  };
}

/**
 * Builds a non-destructive update patch applying an Artist Hub concept payload
 * (image URL, compiled prompt, style, template) onto an ADE element or story node.
 */
export function buildArtistConceptPatch(existing = {}, asset = {}, { fillContent = false } = {}) {
  const img = asset?.url || asset?.imageUrl || '';
  const promptText = String(asset?.prompt || '').trim();
  const prevFields = existing?.fields && typeof existing.fields === 'object' ? existing.fields : {};

  return {
    ...(img ? { imageUrl: img } : {}),
    ...(fillContent && !existing?.content && promptText ? { content: promptText } : {}),
    fields: {
      ...prevFields,
      ...(!prevFields.summary && promptText ? { summary: promptText.slice(0, 160) } : {}),
      ...(promptText
        ? {
            visualConceptPrompt: promptText,
            artistStyle: asset?.style || asset?.styleId || '',
            artistTemplate: asset?.template || asset?.templateId || ''
          }
        : {})
    },
    updatedAt: new Date().toISOString()
  };
}
