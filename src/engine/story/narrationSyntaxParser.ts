/**
 * @file narrationSyntaxParser.ts
 * @description Multimodal Narration & Audio Hook Parser for ADE Dynamic Story.
 * Implements Pillar 6:
 * - Parses speaker prefixes (`Speaker: ...`)
 * - Preserves `[bracketed]` acoustic emotes (e.g., `[whispers]`, `[sighs]`) for TTS vocal prosody
 * - Strips `(parenthetical)` silent stage actions from speech synthesis while rendering them visually
 * - Binds static scene visuals to canonical HI-FI INK / SKETCH / CHROMA anchors
 */

import {
  HIFI_CHROMA_PAINTED_BASE_RENDERING,
  HIFI_INK_BASE_RENDERING,
  HIFI_INK_FORMS,
  HIFI_SKETCH_BASE_RENDERING,
  type HiFiEngineMode
} from '../../services/hifiChromaCompiler.ts';

export type NarrationSegmentKind = 'speech' | 'emote' | 'stage';

export interface NarrationSegment {
  kind: NarrationSegmentKind;
  text: string;
  raw: string;
}

export interface ParsedNarrationLine {
  speaker: string | null;
  segments: NarrationSegment[];
  emotes: string[];
  stageActions: string[];
  plainDisplayText: string;
}

export interface TtsProsodyHints {
  rate: number;
  pitch: number;
  volume: number;
}

export interface TtsSpeechPlan {
  speaker: string | null;
  spokenText: string;
  emotes: string[];
  strippedStageActions: string[];
  prosody: TtsProsodyHints;
}

const EMOTE_PROSODY_MAP: Record<string, Partial<TtsProsodyHints>> = {
  whispers: { rate: 0.85, pitch: 0.88, volume: 0.65 },
  whispering: { rate: 0.85, pitch: 0.88, volume: 0.65 },
  sighs: { rate: 0.88, pitch: 0.86, volume: 0.85 },
  shouts: { rate: 1.12, pitch: 1.12, volume: 1.0 },
  urgent: { rate: 1.15, pitch: 1.06, volume: 0.98 },
  tense: { rate: 1.05, pitch: 0.96, volume: 0.92 },
  calm: { rate: 0.92, pitch: 0.95, volume: 0.9 },
  growls: { rate: 0.88, pitch: 0.78, volume: 0.95 },
  laughs: { rate: 1.06, pitch: 1.1, volume: 0.95 }
};

/**
 * Parses speaker prefix, `[bracketed]` acoustic emotes, and `(parenthetical)` stage actions.
 */
export function parseNarrationSyntax(rawText: string = ''): ParsedNarrationLine {
  const trimmed = String(rawText || '').trim();
  if (!trimmed) {
    return {
      speaker: null,
      segments: [],
      emotes: [],
      stageActions: [],
      plainDisplayText: ''
    };
  }

  let speaker: string | null = null;
  let body = trimmed;

  const speakerMatch = trimmed.match(/^([A-Za-z0-9 _.'-]{2,32}):\s+([\s\S]+)$/);
  if (speakerMatch) {
    speaker = (speakerMatch[1] || '').trim();
    body = (speakerMatch[2] || '').trim();
  }

  const segments: NarrationSegment[] = [];
  const emotes: string[] = [];
  const stageActions: string[] = [];

  const tokenRegex = /(\[[^\]\n]+\]|\([^)\n]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(body)) !== null) {
    if (match.index > lastIndex) {
      const textChunk = body.slice(lastIndex, match.index);
      if (textChunk.trim()) {
        segments.push({ kind: 'speech', text: textChunk.trim(), raw: textChunk });
      }
    }
    const token = match[0];
    if (token.startsWith('[')) {
      const inner = token.slice(1, -1).trim();
      if (inner) {
        emotes.push(inner);
        segments.push({ kind: 'emote', text: inner, raw: token });
      }
    } else if (token.startsWith('(')) {
      const inner = token.slice(1, -1).trim();
      if (inner) {
        stageActions.push(inner);
        segments.push({ kind: 'stage', text: inner, raw: token });
      }
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < body.length) {
    const tail = body.slice(lastIndex);
    if (tail.trim()) {
      segments.push({ kind: 'speech', text: tail.trim(), raw: tail });
    }
  }

  return {
    speaker,
    segments,
    emotes,
    stageActions,
    plainDisplayText: body
  };
}

/**
 * Prepares a Web Speech / TTS speech plan:
 * - Strips `(parenthetical)` stage directions when `muteParentheticalStageActions` is true
 * - Preserves `[bracketed]` acoustic emote cues and computes vocal prosody hints
 */
export function prepareTtsSpeechPlan(
  rawText: string = '',
  options: {
    speakEmotesInBrackets?: boolean;
    muteParentheticalStageActions?: boolean;
  } = {}
): TtsSpeechPlan {
  const { speakEmotesInBrackets = true, muteParentheticalStageActions = true } = options;
  const parsed = parseNarrationSyntax(rawText);

  const spokenParts: string[] = [];
  for (const seg of parsed.segments) {
    if (seg.kind === 'stage' && muteParentheticalStageActions) {
      continue;
    }
    if (seg.kind === 'emote') {
      if (speakEmotesInBrackets) {
        spokenParts.push(`[${seg.text}]`);
      }
      continue;
    }
    spokenParts.push(seg.text);
  }

  const prosody: TtsProsodyHints = { rate: 0.96, pitch: 0.96, volume: 0.92 };
  for (const emote of parsed.emotes) {
    const key = emote.toLowerCase().trim();
    const mapped = EMOTE_PROSODY_MAP[key];
    if (mapped) {
      if (mapped.rate !== undefined) prosody.rate = mapped.rate;
      if (mapped.pitch !== undefined) prosody.pitch = mapped.pitch;
      if (mapped.volume !== undefined) prosody.volume = mapped.volume;
      break;
    }
  }

  const spokenText = spokenParts.join(' ').replace(/\s+/g, ' ').trim();

  return {
    speaker: parsed.speaker,
    spokenText,
    emotes: parsed.emotes,
    strippedStageActions: muteParentheticalStageActions ? parsed.stageActions : [],
    prosody
  };
}

/**
 * Builds a compact static HI-FI visual style anchor bound to INK, SKETCH, or CHROMA.
 */
export function buildHifiSceneAnchor(params: {
  mode?: HiFiEngineMode;
  sceneTitle?: string;
  sceneSummary?: string;
  locationName?: string;
} = {}): {
  mode: HiFiEngineMode;
  label: string;
  anchorPrompt: string;
} {
  const mode: HiFiEngineMode = params.mode || 'HI_FI_INK';
  const sceneTitle = String(params.sceneTitle || 'Sector Encounter').trim();
  const locationName = String(params.locationName || 'Orbital Relay Corridor').trim();
  const sceneSummary = String(params.sceneSummary || 'Taut science-fantasy confrontation').trim();

  let baseRendering = HIFI_INK_BASE_RENDERING;
  let label = 'HI-FI INK (Graphic Novel)';
  if (mode === 'HI_FI_SKETCH') {
    baseRendering = HIFI_SKETCH_BASE_RENDERING;
    label = 'HI-FI SKETCH (Technical Ink)';
  } else if (mode === 'HI_FI_CHROMA') {
    baseRendering = HIFI_CHROMA_PAINTED_BASE_RENDERING;
    label = 'HI-FI CHROMA (Painted Realism)';
  }

  const formSpec = HIFI_INK_FORMS.ARCHITECTURAL_ESTABLISHING_SHOT;
  const anchorPrompt = [
    `[${label}]`,
    `Subject: ${sceneTitle} at ${locationName} — ${sceneSummary}.`,
    `Form (${formSpec.label}): ${formSpec.formTokens}`,
    `Style: ${baseRendering}`
  ]
    .join(' ')
    .replace(/\$/g, '');

  return {
    mode,
    label,
    anchorPrompt
  };
}
