/**
 * Redacts any Gemini API key or AIza* / AQ.* secret token from diagnostic/error messages
 * so keys are never leaked in console logs, UI toasts, or error reports.
 * Extracted from bastionService.js so UI drawers stay decoupled from heavy AI/data bundles.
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
