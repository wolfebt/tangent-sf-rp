/**
 * @file elementIdUtils.js
 * @description Pure lightweight ID sanitizer shared by CampaignContext slices and
 *   ADE element persistence without pulling in cortexAdeAssetBridge or data chunks.
 */

/**
 * Sanitizes an ADE element document ID so untrusted imported IDs cannot inject
 * Firestore collection/document path separators or parent segments.
 */
export function sanitizeElementDocId(rawId) {
  const cleaned = String(rawId || '')
    .trim()
    .replace(/\.\.+/g, '_')
    .replace(/[/\\]+/g, '_')
    .replace(/\s+/g, '_');
  if (!cleaned || cleaned === '.' || cleaned === '..') {
    return `elem_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  }
  return cleaned;
}
