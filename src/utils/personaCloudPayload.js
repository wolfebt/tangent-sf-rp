import { sanitizeFirestoreData } from './firestoreUtils';

export const FORBIDDEN_PERSONA_CLOUD_KEYS = [
  'role',
  'isAdmin',
  'admin',
  'geminiApiKey',
  'otherAiApiKey'
];

const isPlainObject = (val) => Boolean(val && typeof val === 'object' && !Array.isArray(val) && !(val instanceof Date));

const isFirestoreTimestampLike = (val) => Boolean(val && typeof val === 'object' && typeof val.toDate === 'function');

/**
 * Normalizes an optional date field to match firestore.rules `isValidOptionalDateField`.
 * Valid values: null, Firestore Timestamp, or string <= 100 chars.
 */
function normalizeOptionalDate(val, fallbackIso = null) {
  if (val === undefined) return fallbackIso;
  if (val === null) return null;
  if (isFirestoreTimestampLike(val)) return val;
  if (val instanceof Date) return val.toISOString();
  if (typeof val === 'string') {
    const trimmed = val.trim();
    return trimmed.length <= 100 ? trimmed : trimmed.slice(0, 100);
  }
  return fallbackIso;
}

/**
 * Packs a Persona Folio object for Firestore storage under `users/{userId}/personas/{personaId}`
 * so it strictly satisfies `isValidPersona(data)` and security constraints in `firestore.rules`:
 * - Moves narrative `role` (when present) to `roleInStory` and removes forbidden top-level keys.
 * - Packs top-level flat `skill-*` keys into a single nested `_flatSkills` map so total top-level
 *   key count remains well under the 150-key Firestore rule limit.
 * - Normalizes `id`, `character-doc-id`, `ownerUid`, `ownerId`, `userId`, `name`, `char-name`,
 *   `campaignId`, `groupId`, boolean flags, and date fields.
 *
 * @param {object} rawPersona
 * @param {{ docId?: string, ownerUid?: string }} [options]
 * @returns {object}
 */
export function packPersonaForCloud(rawPersona, { docId, ownerUid } = {}) {
  if (!rawPersona || typeof rawPersona !== 'object') return {};

  const clone = { ...rawPersona };

  // Preserve narrative role in `roleInStory` before stripping top-level `role`
  if (typeof clone.role === 'string' && clone.role.trim()) {
    if (!(typeof clone.roleInStory === 'string' && clone.roleInStory.trim())) {
      clone.roleInStory = clone.role.trim();
    }
  }

  for (const key of FORBIDDEN_PERSONA_CLOUD_KEYS) {
    delete clone[key];
  }

  // Pack all top-level `skill-*` keys into `_flatSkills`
  const packedSkills = isPlainObject(clone._flatSkills) ? { ...clone._flatSkills } : {};
  for (const key of Object.keys(clone)) {
    if (/^skill-.+$/.test(key)) {
      if (clone[key] !== undefined) {
        packedSkills[key] = clone[key];
      }
      delete clone[key];
    }
  }
  if (Object.keys(packedSkills).length > 0) {
    clone._flatSkills = packedSkills;
  } else {
    delete clone._flatSkills;
  }

  // Normalize IDs (`isValidOptionalString(data, ..., 1, 128)`)
  const resolvedDocId = String(docId || clone['character-doc-id'] || clone.id || '').trim().slice(0, 128);
  if (resolvedDocId) {
    clone['character-doc-id'] = resolvedDocId;
    clone.id = resolvedDocId;
  } else {
    delete clone['character-doc-id'];
    delete clone.id;
  }

  // Normalize ownerUid (`isValidOptionalString(data, 'ownerUid', 1, 128)` and `== userId`)
  const resolvedOwnerUid = String(ownerUid || clone.ownerUid || '').trim().slice(0, 128);
  if (resolvedOwnerUid && resolvedOwnerUid !== 'local') {
    clone.ownerUid = resolvedOwnerUid;
  } else {
    delete clone.ownerUid;
  }

  // Normalize optional ownerId / userId (`1..128` chars, never `'local'`)
  for (const ownerKey of ['ownerId', 'userId']) {
    if (clone[ownerKey] !== undefined) {
      const val = typeof clone[ownerKey] === 'string' ? clone[ownerKey].trim().slice(0, 128) : '';
      if (val && val !== 'local') {
        clone[ownerKey] = val;
      } else {
        delete clone[ownerKey];
      }
    }
  }

  // Normalize optional nullable strings (`name`, `char-name` <= 200; `campaignId`, `groupId` <= 128)
  for (const [field, maxLen] of [['name', 200], ['char-name', 200], ['campaignId', 128], ['groupId', 128]]) {
    if (clone[field] !== undefined && clone[field] !== null) {
      if (typeof clone[field] === 'string') {
        clone[field] = clone[field].slice(0, maxLen);
      } else {
        delete clone[field];
      }
    }
  }

  // Normalize boolean flags
  for (const boolField of ['isPublic', 'is_locked', 'is_ready_for_vtt']) {
    if (clone[boolField] !== undefined) {
      clone[boolField] = Boolean(clone[boolField]);
    }
  }

  // Normalize date fields
  clone.updatedAt = normalizeOptionalDate(clone.updatedAt, new Date().toISOString());
  if (clone.createdAt !== undefined) {
    const normCreated = normalizeOptionalDate(clone.createdAt, null);
    if (normCreated === null && clone.createdAt !== null) {
      delete clone.createdAt;
    } else {
      clone.createdAt = normCreated;
    }
  }

  return sanitizeFirestoreData(clone);
}

/**
 * Unpacks a Firestore persona document back into the client Folio representation,
 * restoring `_flatSkills` entries to top-level `skill-*` keys and syncing `roleInStory`.
 *
 * @param {object} rawPersona
 * @returns {object}
 */
export function unpackPersonaFromCloud(rawPersona) {
  if (!rawPersona || typeof rawPersona !== 'object') return rawPersona;

  const clone = { ...rawPersona };

  if (isPlainObject(clone._flatSkills)) {
    for (const [key, val] of Object.entries(clone._flatSkills)) {
      if (key.startsWith('skill-') && clone[key] === undefined) {
        clone[key] = val;
      }
    }
    delete clone._flatSkills;
  }

  if (typeof clone.role === 'string' && clone.role.trim() && !clone.roleInStory) {
    clone.roleInStory = clone.role;
  }

  return clone;
}
