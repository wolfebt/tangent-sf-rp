/**
 * @file sceneMeterExtractor.ts
 * @description Post-turn JSON Scene Meter extractor & manager for ADE Dynamic Story.
 * Tracks 5 to 15 live campaign-local meters (Threat Clock, Disposition, Resources,
 * Location, Active Conditions, etc.) strictly on standalone working state without
 * touching global OmniCortex DBM or Persona Folio SSOT records.
 */

import type { BastionOutcomeSummary, SceneMeter } from './workingContextAssembler.ts';

export type { SceneMeter };

export const DEFAULT_SCENE_METER_MIN = 5;
export const DEFAULT_SCENE_METER_MAX = 15;

export interface SceneMeterDelta {
  id: string;
  delta?: number;
  set?: number;
  valueText?: string;
}

export interface ExtractSceneMetersParams {
  turnText?: string;
  bastionOutcome?: BastionOutcomeSummary | null;
  currentMeters?: SceneMeter[];
  turnIndex?: number;
  extractedJson?: SceneMeterDelta[] | Record<string, number | string> | null;
}

function clampNumericMeter(meter: SceneMeter, nextVal: number): number {
  let clamped = nextVal;
  if (typeof meter.min === 'number' && Number.isFinite(meter.min)) {
    clamped = Math.max(meter.min, clamped);
  }
  if (typeof meter.max === 'number' && Number.isFinite(meter.max)) {
    clamped = Math.min(meter.max, clamped);
  }
  return clamped;
}

/**
 * Initializes the canonical 6 campaign-local JSON Scene Meters (within the 5-15 range).
 */
export function createDefaultSceneMeters(activeScene?: {
  title?: string;
  fields?: Record<string, unknown>;
} | null): SceneMeter[] {
  const sceneName = activeScene?.title || 'Sector Staging Bay';
  return [
    {
      id: 'meter_threat_clock',
      label: 'Threat Clock',
      current: 1,
      min: 0,
      max: 6,
      category: 'threat',
      updatedTurn: 0
    },
    {
      id: 'meter_primary_disposition',
      label: 'NPC Disposition',
      current: 0,
      min: -4,
      max: 4,
      category: 'disposition',
      updatedTurn: 0
    },
    {
      id: 'meter_tactical_resources',
      label: 'Tactical Supplies',
      current: 6,
      min: 0,
      max: 10,
      category: 'resource',
      updatedTurn: 0
    },
    {
      id: 'meter_sector_alert',
      label: 'Sector Alert Level',
      current: 0,
      min: 0,
      max: 4,
      category: 'threat',
      updatedTurn: 0
    },
    {
      id: 'meter_location',
      label: 'Current Location',
      current: 1,
      min: 0,
      max: 1,
      category: 'location',
      valueText: sceneName,
      updatedTurn: 0
    },
    {
      id: 'meter_active_conditions',
      label: 'Active Conditions',
      current: 0,
      min: 0,
      max: 10,
      category: 'condition',
      valueText: 'Nominal',
      updatedTurn: 0
    }
  ];
}

/**
 * Safely parses an optional `[SCENE_METERS_JSON]...[/SCENE_METERS_JSON]` or raw JSON array/object.
 */
export function parseSceneMetersJsonBlock(
  rawText: string = ''
): SceneMeterDelta[] | Record<string, number | string> | null {
  if (!rawText || typeof rawText !== 'string') return null;
  const tagMatch = rawText.match(/\[SCENE_METERS_JSON\]([\s\S]*?)\[\/SCENE_METERS_JSON\]/i);
  const candidate = (tagMatch ? (tagMatch[1] || '') : rawText)
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();
  if (!candidate || (!candidate.startsWith('[') && !candidate.startsWith('{'))) {
    return null;
  }
  try {
    const parsed = JSON.parse(candidate);
    if (Array.isArray(parsed) || (parsed && typeof parsed === 'object')) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Pure post-turn extraction pass updating 5 to 15 campaign-local Scene Meters.
 * Never mutates input arrays or objects.
 */
export function extractSceneMetersPostTurn(params: ExtractSceneMetersParams = {}): SceneMeter[] {
  const {
    turnText = '',
    bastionOutcome = null,
    currentMeters = [],
    turnIndex = 1,
    extractedJson = null
  } = params;

  const baseMeters: SceneMeter[] =
    Array.isArray(currentMeters) && currentMeters.length >= DEFAULT_SCENE_METER_MIN
      ? currentMeters.slice(0, DEFAULT_SCENE_METER_MAX).map((m) => ({ ...m }))
      : createDefaultSceneMeters();

  const applyDeltaToMeter = (meterIdOrSlug: string, deltaVal: number) => {
    const targetLower = meterIdOrSlug.toLowerCase();
    const match = baseMeters.find(
      (m) =>
        m.id.toLowerCase() === targetLower ||
        m.id.toLowerCase().includes(targetLower) ||
        m.label.toLowerCase().replace(/[^a-z0-9]+/g, '_').includes(targetLower)
    );
    if (!match) return;
    match.current = clampNumericMeter(match, match.current + deltaVal);
    match.updatedTurn = turnIndex;
  };

  // 1. Apply structured JSON overrides/deltas if provided
  if (Array.isArray(extractedJson)) {
    for (const item of extractedJson) {
      if (!item || !item.id) continue;
      const target = baseMeters.find((m) => m.id === item.id);
      if (!target) continue;
      if (typeof item.set === 'number' && Number.isFinite(item.set)) {
        target.current = clampNumericMeter(target, item.set);
      } else if (typeof item.delta === 'number' && Number.isFinite(item.delta)) {
        target.current = clampNumericMeter(target, target.current + item.delta);
      }
      if (typeof item.valueText === 'string' && item.valueText.trim()) {
        target.valueText = item.valueText.trim();
      }
      target.updatedTurn = turnIndex;
    }
  } else if (extractedJson && typeof extractedJson === 'object') {
    for (const [k, v] of Object.entries(extractedJson)) {
      const target = baseMeters.find((m) => m.id === k);
      if (!target) continue;
      if (typeof v === 'number' && Number.isFinite(v)) {
        target.current = clampNumericMeter(target, v);
      } else if (typeof v === 'string' && v.trim()) {
        target.valueText = v.trim();
      }
      target.updatedTurn = turnIndex;
    }
  }

  // 2. Apply BASTION locked outcome stateDeltas
  if (bastionOutcome && Array.isArray(bastionOutcome.stateDeltas)) {
    for (const rawDelta of bastionOutcome.stateDeltas) {
      const [key, rawVal] = String(rawDelta || '').split(':');
      if (!key || rawVal === undefined) continue;
      const num = Number(rawVal);

      if (key.startsWith('npc_disposition_') && Number.isFinite(num)) {
        const dispMeter = baseMeters.find(
          (m) => m.id === key || m.category === 'disposition'
        );
        if (dispMeter) {
          dispMeter.current = clampNumericMeter(dispMeter, dispMeter.current + num);
          dispMeter.updatedTurn = turnIndex;
        }
      } else if (key.startsWith('meter_') && Number.isFinite(num)) {
        applyDeltaToMeter(key, num);
      } else if (key === 'condition') {
        const condMeter = baseMeters.find(
          (m) => m.id === 'meter_active_conditions' || m.category === 'condition'
        );
        if (condMeter) {
          const existing =
            condMeter.valueText && condMeter.valueText !== 'Nominal'
              ? condMeter.valueText.split(',').map((s) => s.trim()).filter(Boolean)
              : [];
          if (!existing.includes(rawVal)) existing.push(rawVal);
          condMeter.valueText = existing.join(', ');
          condMeter.current = clampNumericMeter(condMeter, existing.length);
          condMeter.updatedTurn = turnIndex;
        }
      } else if ((key === 'shields' || key === 'hp') && Number.isFinite(num) && num < 0) {
        applyDeltaToMeter('meter_threat_clock', 1);
      }
    }
  }

  // 3. Lightweight deterministic prose cue extraction
  const lower = String(turnText || '').toLowerCase();
  if (/\b(alarm|klaxon|breach|lockdown|ambush|hostile|alert)\b/.test(lower)) {
    applyDeltaToMeter('meter_threat_clock', 1);
    applyDeltaToMeter('meter_sector_alert', 1);
  }
  if (/\b(trust|ally|agreed|truce|cooperate|relieved|handover)\b/.test(lower)) {
    applyDeltaToMeter('meter_primary_disposition', 1);
  }
  if (/\b(betray|hostile|suspicious|snarls|draws weapon|refuses)\b/.test(lower)) {
    applyDeltaToMeter('meter_primary_disposition', -1);
  }
  if (/\b(reload|medkit|stim|battery|cell depleted|ration|expended)\b/.test(lower)) {
    applyDeltaToMeter('meter_tactical_resources', -1);
  }
  if (/\b(salvaged|resupply|restocked|recharged)\b/.test(lower)) {
    applyDeltaToMeter('meter_tactical_resources', 1);
  }

  return baseMeters;
}

/**
 * Optional lightweight async LLM meter extraction with automatic deterministic fallback.
 */
export async function runAsyncSceneMeterExtraction(params: {
  turnText: string;
  bastionOutcome?: BastionOutcomeSummary | null;
  currentMeters: SceneMeter[];
  turnIndex: number;
  generateFn?: ((prompt: string) => Promise<string>) | null;
}): Promise<SceneMeter[]> {
  const { turnText, bastionOutcome = null, currentMeters, turnIndex, generateFn = null } = params;
  if (typeof generateFn === 'function') {
    try {
      const meterSummary = currentMeters
        .map((m) => `${m.id} (${m.label}): ${m.valueText ?? m.current}`)
        .join('; ');
      const prompt = `Return ONLY a JSON array of changed meter objects [{"id": "...", "delta": 1}] or [] based on this turn.\nMeters: ${meterSummary}\nTurn: ${turnText}`;
      const raw = await generateFn(prompt);
      const parsed = parseSceneMetersJsonBlock(raw);
      if (parsed) {
        return extractSceneMetersPostTurn({
          turnText,
          bastionOutcome,
          currentMeters,
          turnIndex,
          extractedJson: parsed
        });
      }
    } catch {
      // Fall back cleanly to deterministic extraction
    }
  }
  return extractSceneMetersPostTurn({
    turnText,
    bastionOutcome,
    currentMeters,
    turnIndex
  });
}
