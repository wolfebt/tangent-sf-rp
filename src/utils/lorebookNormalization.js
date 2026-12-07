/**
 * @file lorebookNormalization.js
 * @description Pure normalization helpers for ADE Lorebook trigger regexes and enums.
 */

const VALID_JS_REGEX_FLAGS = new Set(['i', 'm', 's', 'u']);

/**
 * Escapes unescaped forward slashes in a regex body without lookbehind.
 * @param {string} body
 * @returns {string}
 */
function escapeUnescapedSlashes(body) {
  let out = '';
  let escaped = false;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (escaped) {
      out += ch;
      escaped = false;
      continue;
    }
    if (ch === '\\') {
      out += ch;
      escaped = true;
      continue;
    }
    if (ch === '/') {
      out += '\\/';
      continue;
    }
    out += ch;
  }
  return out;
}

/**
 * Normalizes PCRE/Python inline flag regexes (e.g. `(?i)\b(sm-a01)\b`) into
 * JavaScript RegExp literal strings (`/\b(sm-a01)\b/i`).
 * Preserves existing `/pattern/flags` literals and valid raw JS patterns.
 * @param {string} rawPattern
 * @returns {string}
 */
export function normalizeTriggerRegex(rawPattern) {
  if (!rawPattern || typeof rawPattern !== 'string') return '';
  let trimmed = rawPattern.trim();
  if (!trimmed) return '';

  const inlineFlagMatch = trimmed.match(/^(?:\(\?([a-z]+)\))+/i);
  if (inlineFlagMatch && !trimmed.startsWith('/')) {
    const flagChars = [];
    const seen = new Set();
    let rest = trimmed;
    let groupMatch;
    while ((groupMatch = rest.match(/^\(\?([a-z]+)\)/i)) !== null) {
      for (const ch of groupMatch[1].toLowerCase()) {
        if (VALID_JS_REGEX_FLAGS.has(ch) && !seen.has(ch)) {
          seen.add(ch);
          flagChars.push(ch);
        }
      }
      rest = rest.slice(groupMatch[0].length);
    }
    const flags = flagChars.length > 0 ? flagChars.join('') : 'i';
    const escapedBody = escapeUnescapedSlashes(rest);
    return `/${escapedBody}/${flags}`;
  }

  return trimmed;
}

/**
 * Normalizes triggerLogic aliases into canonical LoreTriggerLogic enums.
 * @param {string|undefined|null} rawLogic
 * @returns {'OR'|'AND_ANY'|'AND_ALL'|'NOT_ANY'|'NOT_ALL'|undefined}
 */
export function normalizeTriggerLogic(rawLogic) {
  if (rawLogic === undefined || rawLogic === null) return undefined;
  const upper = String(rawLogic).trim().toUpperCase();
  if (!upper) return undefined;

  switch (upper) {
    case 'OR':
    case 'ANY':
    case 'ANY_PRIMARY':
    case 'ANY_PRIMARY_OR_REGEX':
      return 'OR';
    case 'AND_ANY':
    case 'ALL_PRIMARY_OR_ANY_SECONDARY':
      return 'AND_ANY';
    case 'AND_ALL':
    case 'ALL':
      return 'AND_ALL';
    case 'NOT_ANY':
      return 'NOT_ANY';
    case 'NOT_ALL':
      return 'NOT_ALL';
    default:
      return 'OR';
  }
}

/**
 * Normalizes speakerFilter aliases into canonical speaker filter enums.
 * @param {string|undefined|null} rawFilter
 * @returns {'any'|'user_only'|'npc_only'|undefined}
 */
export function normalizeSpeakerFilter(rawFilter) {
  if (rawFilter === undefined || rawFilter === null) return undefined;
  const lower = String(rawFilter).trim().toLowerCase();
  if (!lower) return undefined;

  switch (lower) {
    case 'any':
    case 'all':
      return 'any';
    case 'user_only':
    case 'user':
    case 'player':
    case 'player_only':
      return 'user_only';
    case 'npc_only':
    case 'npc':
    case 'char':
    case 'char_only':
    case 'assistant':
      return 'npc_only';
    default:
      return 'any';
  }
}

/**
 * Shallow-copies an element fields object and normalizes present, non-empty
 * lorebook trigger fields without adding missing keys.
 * @param {Record<string, any>} fields
 * @returns {Record<string, any>}
 */
export function normalizeLorebookFields(fields) {
  if (!fields || typeof fields !== 'object') return {};
  const copy = { ...fields };

  if (typeof copy.triggerRegex === 'string' && copy.triggerRegex.trim() !== '') {
    copy.triggerRegex = normalizeTriggerRegex(copy.triggerRegex);
  }

  if (copy.triggerLogic !== undefined && copy.triggerLogic !== null && String(copy.triggerLogic).trim() !== '') {
    const normalizedLogic = normalizeTriggerLogic(copy.triggerLogic);
    if (normalizedLogic !== undefined) {
      copy.triggerLogic = normalizedLogic;
    }
  }

  if (copy.speakerFilter !== undefined && copy.speakerFilter !== null && String(copy.speakerFilter).trim() !== '') {
    const normalizedFilter = normalizeSpeakerFilter(copy.speakerFilter);
    if (normalizedFilter !== undefined) {
      copy.speakerFilter = normalizedFilter;
    }
  }

  return copy;
}
