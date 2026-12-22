/**
 * @file adeMediaStorageService.js
 * @description Offloads heavy MapMaker & ADE binary images (backgrounds, custom stamps,
 *   PCG exports, tokens, handouts) into user-scoped Firebase Storage paths allowed by
 *   `storage.rules` (`users/{userId}/ade/{assetCategory}/{fileName}`), preventing
 *   Firestore 1 MiB document overflows while supporting graceful offline fallbacks.
 */

import { ref as storageRef, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage as defaultStorage, auth as defaultAuth } from '../firebase.js';
import {
  sanitizeAndOptimizeImageForUpload,
  isSvgInput,
  containsDangerousSvgConstructs
} from '../utils/safeImageUpload.js';

export const ALLOWED_ADE_MEDIA_CATEGORIES = new Set([
  'story_media',
  'maps',
  'elements',
  'tokens',
  'handouts',
  'audio',
  'video_maps',
  'models_3d'
]);

export const MAX_MODEL_3D_BYTES = 25 * 1024 * 1024;
export const GLB_STORAGE_PATH_PATTERN = /^users\/[A-Za-z0-9_-]+\/ade\/models_3d\/[A-Za-z0-9][A-Za-z0-9._-]{0,120}\.glb$/;

const AUDIO_MIME_EXT = {
  'audio/mpeg': 'mp3',
  'audio/mp3': 'mp3',
  'audio/ogg': 'ogg',
  'audio/wav': 'wav',
  'audio/x-wav': 'wav',
  'audio/webm': 'webm'
};

const VIDEO_MIME_EXT = {
  'video/webm': 'webm',
  'video/mp4': 'mp4'
};

export const FIRESTORE_SAFE_INLINE_IMAGE_BYTES = 180 * 1024; // Offload embedded data URLs > 180 KB when online

/**
 * Sanitizes filename and builds a compliant path under storage.rules:
 * users/{userId}/ade/{assetCategory}/{fileName}
 *
 * @param {Object} [options]
 * @param {string | null} [options.userId]
 * @param {string} [options.assetCategory]
 * @param {string} [options.fileName]
 * @param {string} [options.contentType]
 * @returns {string}
 */
export function buildAdeStoragePath({
  userId = undefined,
  assetCategory = 'maps',
  fileName = 'asset.webp',
  contentType = 'image/webp'
} = {}) {
  const cleanUid = String(userId || '').trim().replace(/[^A-Za-z0-9_-]/g, '');
  if (!cleanUid) {
    throw new Error('Authenticated userId is required for Firebase Storage upload path.');
  }
  const safeCat = ALLOWED_ADE_MEDIA_CATEGORIES.has(assetCategory) ? assetCategory : 'maps';

  const cleanMime = String(contentType || '').toLowerCase();
  const extFromMime = AUDIO_MIME_EXT[cleanMime]
    || VIDEO_MIME_EXT[cleanMime]
    || (cleanMime === 'image/png'
      ? 'png'
      : (cleanMime === 'image/jpeg' || cleanMime === 'image/jpg' ? 'jpg' : 'webp'));

  const rawBase = String(fileName || 'asset')
    .replace(/\.[^.]+$/, '')
    .replace(/\.\.+/g, '_')
    .replace(/[^A-Za-z0-9_-]+/g, '_')
    .replace(/^[^A-Za-z0-9]+/, '');

  const stem = rawBase || `ade_${Date.now()}`;
  const stamped = `${stem.slice(0, 48)}_${Date.now().toString(36)}.${extFromMime}`;
  return `users/${cleanUid}/ade/${safeCat}/${stamped}`;
}

/**
 * Converts a base64 image data URI into a Blob (works in both browser and Node 18+).
 */
export function dataUrlToBlob(dataUrl) {
  if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
    throw new Error('Expected image data URI.');
  }
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx === -1) {
    throw new Error('Malformed data URI missing payload separator.');
  }
  const header = dataUrl.slice(5, commaIdx);
  const mime = header.split(';')[0] || 'image/png';
  const payload = dataUrl.slice(commaIdx + 1);
  const isBase64 = /;base64/i.test(header);

  if (isBase64) {
    let binaryStr;
    if (typeof atob === 'function') {
      binaryStr = atob(payload);
    } else if (typeof globalThis !== 'undefined' && globalThis.Buffer) {
      return new Blob([globalThis.Buffer.from(payload, 'base64')], { type: mime });
    } else {
      throw new Error('Base64 decoder unavailable.');
    }
    const bytes = new Uint8Array(binaryStr.length);
    for (let i = 0; i < binaryStr.length; i++) {
      bytes[i] = binaryStr.charCodeAt(i);
    }
    return new Blob([bytes], { type: mime });
  }

  return new Blob([decodeURIComponent(payload)], { type: mime });
}

export async function blobToDataUrl(blob) {
  if (!blob) return '';
  if (typeof FileReader !== 'undefined') {
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Failed to encode image Blob as data URL.'));
      reader.readAsDataURL(blob);
    });
  }
  const buf = await blob.arrayBuffer();
  const base64 = globalThis.Buffer
    ? globalThis.Buffer.from(buf).toString('base64')
    : '';
  return `data:${blob.type || 'image/webp'};base64,${base64}`;
}

/**
 * Sanitizes, optimizes, and uploads an ADE/MapMaker image asset to Firebase Storage
 * when authenticated & online; cleanly falls back to an optimized data URL when offline.
 *
 * @param {File | Blob | string} fileOrBlobOrDataUrl
 * @param {Object} [options]
 * @param {string | null} [options.userId]
 * @param {string} [options.assetCategory]
 * @param {string} [options.fileName]
 * @param {number} [options.maxDimension]
 * @param {number} [options.quality]
 * @param {number} [options.maxBytes]
 * @param {any} [options.storage]
 * @param {((path: string, blob: Blob, meta?: { contentType?: string }) => Promise<string>) | null} [options.uploadFn]
 * @returns {Promise<{ url: string, storagePath: string | null, contentType: string | null, width?: number, height?: number, byteLength: number, offloaded: boolean, warning?: string | null }>}
 */
export async function uploadAdeImageAsset(
  fileOrBlobOrDataUrl,
  {
    userId = undefined,
    assetCategory = 'maps',
    fileName = undefined,
    maxDimension = 2048,
    quality = 0.88,
    maxBytes = 5 * 1024 * 1024,
    storage = defaultStorage,
    uploadFn = null
  } = {}
) {
  let inputBlob = fileOrBlobOrDataUrl;
  let inferredName = fileName;

  if (typeof fileOrBlobOrDataUrl === 'string') {
    if (/^https?:\/\//i.test(fileOrBlobOrDataUrl.trim())) {
      return {
        url: fileOrBlobOrDataUrl.trim(),
        storagePath: null,
        contentType: null,
        byteLength: 0,
        offloaded: true
      };
    }
    if (isSvgInput(fileOrBlobOrDataUrl) && containsDangerousSvgConstructs(decodeURIComponent(fileOrBlobOrDataUrl))) {
      throw new Error('Blocked unsafe SVG data URI containing scripts or executable handlers.');
    }
    inputBlob = dataUrlToBlob(fileOrBlobOrDataUrl);
    inferredName = inferredName || 'uploaded_map_asset';
  } else {
    inferredName = inferredName || fileOrBlobOrDataUrl?.name || 'uploaded_map_asset';
  }

  const optimized = await sanitizeAndOptimizeImageForUpload(inputBlob, {
    maxBytes,
    maxDimension,
    preferMimeType: 'image/webp',
    quality,
    allowSvgRasterization: true
  });

  const resolvedUid = userId || defaultAuth?.currentUser?.uid || null;
  const resolvedName = optimized.fileName || `${inferredName}.webp`;

  if (resolvedUid && (typeof uploadFn === 'function' || storage)) {
    const path = buildAdeStoragePath({
      userId: resolvedUid,
      assetCategory,
      fileName: resolvedName,
      contentType: optimized.contentType
    });

    try {
      let url;
      if (typeof uploadFn === 'function') {
        url = await uploadFn(path, optimized.blob, { contentType: optimized.contentType });
      } else {
        const refObj = storageRef(storage, path);
        const snap = await uploadBytes(refObj, optimized.blob, {
          contentType: optimized.contentType,
          cacheControl: 'public, max-age=31536000'
        });
        url = await getDownloadURL(snap.ref);
      }

      if (url) {
        return {
          url,
          storagePath: path,
          contentType: optimized.contentType,
          width: optimized.width,
          height: optimized.height,
          byteLength: optimized.blob.size,
          offloaded: true
        };
      }
    } catch (uploadErr) {
      console.warn('[adeMediaStorageService] Cloud upload failed; falling back to inline optimized asset:', uploadErr?.message || uploadErr);
    }
  }

  const dataUrl = await blobToDataUrl(optimized.blob);
  return {
    url: dataUrl,
    storagePath: null,
    contentType: optimized.contentType,
    width: optimized.width,
    height: optimized.height,
    byteLength: optimized.blob.size,
    offloaded: false,
    warning:
      optimized.blob.size > FIRESTORE_SAFE_INLINE_IMAGE_BYTES
        ? 'Offline image exceeds 180 KB; sign in to offload binaries to Cloud Storage and keep Firestore maps compact.'
        : null
  };
}

/**
 * Offloads large embedded data:image/* binaries across a map payload (backgroundUrl,
 * backgroundImage, underlayUrl, terrains, objects, tokens) before Firestore persistence.
 *
 * @param {any} mapData
 * @param {Object} [options]
 * @param {string | null} [options.userId]
 * @param {any} [options.storage]
 * @param {((path: string, blob: Blob, meta?: { contentType?: string }) => Promise<string>) | null} [options.uploadFn]
 * @param {number} [options.inlineThresholdBytes]
 * @returns {Promise<any>}
 */
export async function offloadMapBinaryFields(
  mapData,
  {
    userId = undefined,
    storage = defaultStorage,
    uploadFn = null,
    inlineThresholdBytes = FIRESTORE_SAFE_INLINE_IMAGE_BYTES
  } = {}
) {
  if (!mapData || typeof mapData !== 'object') return mapData;
  const resolvedUid = userId || defaultAuth?.currentUser?.uid || null;
  if (!resolvedUid || (!storage && typeof uploadFn !== 'function')) {
    return mapData;
  }

  const uploadedCache = new Map();
  const maybeOffloadUrl = async (val, assetCategory = 'maps', hintName = 'map_asset') => {
    if (typeof val !== 'string' || !val.startsWith('data:image/')) return val;
    if (val.length < inlineThresholdBytes) return val;
    if (uploadedCache.has(val)) return uploadedCache.get(val);
    const pendingUpload = (async () => {
      try {
        const res = await uploadAdeImageAsset(val, {
          userId: resolvedUid,
          assetCategory,
          fileName: hintName,
          storage,
          uploadFn
        });
        if (res?.offloaded && res.url) {
          return res.url;
        }
      } catch (err) {
        console.warn(`[adeMediaStorageService] Skipped offloading ${hintName}:`, err?.message || err);
      }
      return val;
    })();
    uploadedCache.set(val, pendingUpload);
    return pendingUpload;
  };

  const nextMap = { ...mapData };
  if (nextMap.backgroundUrl) {
    nextMap.backgroundUrl = await maybeOffloadUrl(nextMap.backgroundUrl, 'maps', `${nextMap.id || 'map'}_bg`);
  }
  if (nextMap.backgroundImage) {
    nextMap.backgroundImage = await maybeOffloadUrl(nextMap.backgroundImage, 'maps', `${nextMap.id || 'map'}_bgimg`);
  }
  if (nextMap.underlayUrl) {
    nextMap.underlayUrl = await maybeOffloadUrl(nextMap.underlayUrl, 'maps', `${nextMap.id || 'map'}_underlay`);
  }

  if (Array.isArray(nextMap.terrains)) {
    nextMap.terrains = await Promise.all(
      nextMap.terrains.map(async (t, idx) => {
        if (!t || (!t.imageUrl && !t.textureUrl)) return t;
        const copy = { ...t };
        if (copy.imageUrl) copy.imageUrl = await maybeOffloadUrl(copy.imageUrl, 'maps', `terrain_${t.id || idx}`);
        if (copy.textureUrl) copy.textureUrl = await maybeOffloadUrl(copy.textureUrl, 'maps', `tex_${t.id || idx}`);
        return copy;
      })
    );
  }

  if (Array.isArray(nextMap.objects)) {
    nextMap.objects = await Promise.all(
      nextMap.objects.map(async (o, idx) => {
        if (!o || !o.imageUrl) return o;
        return {
          ...o,
          imageUrl: await maybeOffloadUrl(o.imageUrl, 'elements', `obj_${o.id || idx}`)
        };
      })
    );
  }

  if (Array.isArray(nextMap.tokens)) {
    nextMap.tokens = await Promise.all(
      nextMap.tokens.map(async (tok, idx) => {
        if (!tok || (!tok.imageUrl && !tok.avatarUrl)) return tok;
        const copy = { ...tok };
        if (copy.imageUrl) copy.imageUrl = await maybeOffloadUrl(copy.imageUrl, 'tokens', `tok_${tok.id || idx}`);
        if (copy.avatarUrl) copy.avatarUrl = await maybeOffloadUrl(copy.avatarUrl, 'tokens', `avatar_${tok.id || idx}`);
        return copy;
      })
    );
  }

  return nextMap;
}

/**
 * Offloads large embedded data:image/* binaries on a Story Element (and its fields)
 * before Firestore persistence so `story_elements.imageUrl` stays within the 2048-char limit.
 */
export async function offloadElementBinaryFields(
  elementNode,
  {
    userId = undefined,
    storage = defaultStorage,
    uploadFn = null,
    inlineThresholdBytes = 1800
  } = {}
) {
  if (!elementNode || typeof elementNode !== 'object') return elementNode;
  const resolvedUid = userId || defaultAuth?.currentUser?.uid || null;
  if (!resolvedUid || (!storage && typeof uploadFn !== 'function')) {
    return elementNode;
  }

  const maybeOffload = async (val, category, hint) => {
    if (typeof val !== 'string' || !val.startsWith('data:image/')) return val;
    if (val.length <= inlineThresholdBytes) return val;
    try {
      const res = await uploadAdeImageAsset(val, {
        userId: resolvedUid,
        assetCategory: category,
        fileName: hint,
        storage,
        uploadFn
      });
      if (res?.offloaded && res.url) return res.url;
    } catch (err) {
      console.warn(`[adeMediaStorageService] Skipped element offload ${hint}:`, err?.message || err);
    }
    return val;
  };

  const nextElem = { ...elementNode };
  if (nextElem.imageUrl) {
    nextElem.imageUrl = await maybeOffload(nextElem.imageUrl, 'elements', `${nextElem.id || 'elem'}_img`);
  }
  if (nextElem.portraitUrl) {
    nextElem.portraitUrl = await maybeOffload(nextElem.portraitUrl, 'elements', `${nextElem.id || 'elem'}_portrait`);
  }
  if (nextElem.avatarUrl) {
    nextElem.avatarUrl = await maybeOffload(nextElem.avatarUrl, 'elements', `${nextElem.id || 'elem'}_avatar`);
  }
  if (nextElem.tokenUrl) {
    nextElem.tokenUrl = await maybeOffload(nextElem.tokenUrl, 'tokens', `${nextElem.id || 'elem'}_token`);
  }
  if (nextElem.fields && typeof nextElem.fields === 'object') {
    const nextFields = { ...nextElem.fields };
    if (nextFields.imageUrl) nextFields.imageUrl = await maybeOffload(nextFields.imageUrl, 'elements', `${nextElem.id || 'elem'}_fimg`);
    if (nextFields.portraitUrl) nextFields.portraitUrl = await maybeOffload(nextFields.portraitUrl, 'elements', `${nextElem.id || 'elem'}_fportrait`);
    if (nextFields.portrait) nextFields.portrait = await maybeOffload(nextFields.portrait, 'elements', `${nextElem.id || 'elem'}_fportrait2`);
    if (nextFields.avatarUrl) nextFields.avatarUrl = await maybeOffload(nextFields.avatarUrl, 'elements', `${nextElem.id || 'elem'}_favatar`);
    if (nextFields.tokenUrl) nextFields.tokenUrl = await maybeOffload(nextFields.tokenUrl, 'tokens', `${nextElem.id || 'elem'}_ftoken`);
    if (nextFields.token) nextFields.token = await maybeOffload(nextFields.token, 'tokens', `${nextElem.id || 'elem'}_ftoken2`);
    nextElem.fields = nextFields;
  }
  if (typeof nextElem.content === 'string' && nextElem.content.includes('data:image/')) {
    const matches = Array.from(nextElem.content.matchAll(/src=["'](data:image\/[^"']+)["']/gi));
    if (matches.length > 0) {
      let updatedHtml = nextElem.content;
      for (let idx = 0; idx < matches.length; idx++) {
        const rawUri = matches[idx][1];
        const uploadedUrl = await maybeOffload(rawUri, 'elements', `${nextElem.id || 'elem'}_inline_${idx}`);
        if (uploadedUrl && uploadedUrl !== rawUri) {
          updatedHtml = updatedHtml.split(rawUri).join(uploadedUrl);
        }
      }
      nextElem.content = updatedHtml;
    }
  }
  return nextElem;
}

const trackedMediaBlobUrls = new Set();

export function revokeTrackedMediaObjectUrl(url) {
  if (!url || typeof URL === 'undefined' || typeof URL.revokeObjectURL !== 'function') return;
  if (trackedMediaBlobUrls.has(url)) {
    try {
      URL.revokeObjectURL(url);
    } catch {}
    trackedMediaBlobUrls.delete(url);
  }
}

export function revokeAllTrackedMediaObjectUrls() {
  if (typeof URL === 'undefined' || typeof URL.revokeObjectURL !== 'function') return;
  for (const url of trackedMediaBlobUrls) {
    try {
      URL.revokeObjectURL(url);
    } catch {}
  }
  trackedMediaBlobUrls.clear();
}

/**
 * Validates and uploads audio soundboard tracks (<= 15 MB) or animated video map backdrops (<= 25 MB)
 * under owner-scoped Firebase Storage paths, with offline ObjectURL fallback.
 *
 * @param {File | Blob | string} fileOrUrl
 * @param {Object} [options]
 * @param {string | null} [options.userId]
 * @param {'audio' | 'video_maps'} [options.category]
 * @param {string} [options.fileName]
 * @param {any} [options.storage]
 * @param {((path: string, blob: Blob, meta?: { contentType?: string }) => Promise<string>) | null} [options.uploadFn]
 */
export async function uploadAdeMediaAsset(
  fileOrUrl,
  {
    userId = undefined,
    category = 'audio',
    fileName = undefined,
    storage = defaultStorage,
    uploadFn = null
  } = {}
) {
  if (typeof fileOrUrl === 'string') {
    const trimmed = fileOrUrl.trim();
    if (!/^https?:\/\//i.test(trimmed)) {
      throw new Error('Only HTTP(S) external URLs or binary File/Blob media uploads are permitted.');
    }
    return {
      url: trimmed,
      storagePath: null,
      contentType: null,
      byteLength: 0,
      offloaded: true
    };
  }

  if (!fileOrUrl || typeof fileOrUrl.size !== 'number') {
    throw new Error('Expected File or Blob for media upload.');
  }

  const safeCategory = category === 'video_maps' ? 'video_maps' : 'audio';
  const maxBytes = safeCategory === 'video_maps' ? 25 * 1024 * 1024 : 15 * 1024 * 1024;
  if (fileOrUrl.size > maxBytes) {
    throw new Error(`Media payload exceeds ${Math.round(maxBytes / (1024 * 1024))} MB limit.`);
  }

  const rawType = String(fileOrUrl.type || '').toLowerCase().split(';')[0].trim();
  const normalizedMime = rawType === 'audio/mp3'
    ? 'audio/mpeg'
    : rawType === 'audio/x-wav'
      ? 'audio/wav'
      : rawType;
  const mimeTable = safeCategory === 'video_maps' ? VIDEO_MIME_EXT : AUDIO_MIME_EXT;
  const resolvedExt = mimeTable[normalizedMime] || mimeTable[rawType];
  if (!resolvedExt) {
    throw new Error(
      safeCategory === 'video_maps'
        ? 'Unsupported video format. Allowed: video/webm, video/mp4.'
        : 'Unsupported audio format. Allowed: audio/mpeg, audio/ogg, audio/wav, audio/webm.'
    );
  }

  const rawBase = String(fileName || fileOrUrl.name || `ade_${safeCategory}`)
    .replace(/\.[^.]+$/, '')
    .replace(/\.\.+/g, '_')
    .replace(/[^A-Za-z0-9_-]+/g, '_')
    .replace(/^[^A-Za-z0-9]+/, '');
  const safeStem = rawBase || `ade_${safeCategory}_${Date.now()}`;
  const finalName = `${safeStem.slice(0, 48)}_${Date.now().toString(36)}.${resolvedExt}`;

  const resolvedUid = userId || defaultAuth?.currentUser?.uid || null;
  if (resolvedUid && (typeof uploadFn === 'function' || storage)) {
    const path = `users/${resolvedUid.replace(/[^A-Za-z0-9_-]/g, '')}/ade/${safeCategory}/${finalName}`;
    try {
      let url;
      if (typeof uploadFn === 'function') {
        url = await uploadFn(path, fileOrUrl, { contentType: normalizedMime });
      } else {
        const refObj = storageRef(storage, path);
        const snap = await uploadBytes(refObj, fileOrUrl, {
          contentType: normalizedMime,
          cacheControl: 'public, max-age=31536000'
        });
        url = await getDownloadURL(snap.ref);
      }
      if (url) {
        return {
          url,
          storagePath: path,
          contentType: normalizedMime,
          byteLength: fileOrUrl.size,
          offloaded: true
        };
      }
    } catch (err) {
      console.warn('[adeMediaStorageService] Media cloud upload failed, using local fallback:', err?.message || err);
    }
  }

  const fallbackUrl = typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function'
    ? URL.createObjectURL(fileOrUrl)
    : '';
  if (fallbackUrl) {
    trackedMediaBlobUrls.add(fallbackUrl);
  }
  return {
    url: fallbackUrl,
    storagePath: null,
    contentType: normalizedMime,
    byteLength: fileOrUrl.size,
    offloaded: false,
    ephemeralBlob: Boolean(fallbackUrl)
  };
}

/**
 * Validates the 12-byte glTF 2.0 binary (.glb) header:
 * - Bytes 0..3: ASCII 'glTF' (0x46546C67 little-endian)
 * - Bytes 4..7: version === 2 (little-endian uint32)
 * - Bytes 8..11: declared total length >= 12 and <= MAX_MODEL_3D_BYTES
 *
 * @param {ArrayBuffer | ArrayBufferView} input
 * @returns {{ ok: true, version: number, declaredLength: number } | { ok: false, reason: string }}
 */
export function validateGlbBinaryHeader(input) {
  let bytes;
  if (input instanceof ArrayBuffer) {
    bytes = new Uint8Array(input);
  } else if (ArrayBuffer.isView(input)) {
    bytes = new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
  } else {
    return { ok: false, reason: 'Invalid binary buffer for .glb header check.' };
  }

  if (bytes.byteLength < 12) {
    return { ok: false, reason: 'File is too small to be a valid binary .glb (minimum 12-byte header).' };
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const magic = view.getUint32(0, true);
  if (magic !== 0x46546c67) {
    return { ok: false, reason: 'Invalid .glb magic header (expected binary glTF signature).' };
  }

  const version = view.getUint32(4, true);
  if (version !== 2) {
    return { ok: false, reason: `Unsupported glTF binary version ${version} (expected version 2).` };
  }

  const declaredLength = view.getUint32(8, true);
  if (declaredLength < 12 || declaredLength > MAX_MODEL_3D_BYTES) {
    return {
      ok: false,
      reason: `Declared .glb byte length (${declaredLength}) is outside valid range (12 to ${MAX_MODEL_3D_BYTES}).`
    };
  }

  return { ok: true, version, declaredLength };
}

/**
 * Validates and uploads a binary glTF 2.0 (`.glb`) 3D model to owner-scoped
 * Firebase Storage path `users/{userId}/ade/models_3d/{safeStem}_{ts}.glb`.
 * Never falls back to inlining binary data URLs into Firestore.
 *
 * @param {File | Blob} file
 * @param {Object} [options]
 * @param {string | null} [options.userId]
 * @param {string} [options.fileName]
 * @param {any} [options.storage]
 * @param {Function | null} [options.uploadFn]
 */
export async function uploadAdeModel3dAsset(
  file,
  {
    userId = undefined,
    fileName = undefined,
    storage = defaultStorage,
    uploadFn = null
  } = {}
) {
  if (!file || typeof file.size !== 'number' || typeof file.arrayBuffer !== 'function') {
    throw new Error('Expected a binary File or Blob for .glb 3D model upload.');
  }

  const rawName = String(fileName || file.name || '').trim();
  if (/\.gltf$/i.test(rawName)) {
    throw new Error(
      'Loose .gltf files rely on external .bin/texture sidecars and cannot be cloud-hosted as a single file. Export as self-contained binary .glb for cloud upload, or use Test Local .glb for offline preview.'
    );
  }
  const sourceFileName = String(file.name || '').trim();
  if (/\.gltf$/i.test(sourceFileName)) {
    throw new Error(
      'Loose .gltf files rely on external .bin/texture sidecars and cannot be cloud-hosted as a single file. Export as self-contained binary .glb for cloud upload, or use Test Local .glb for offline preview.'
    );
  }
  if (!/\.glb$/i.test(sourceFileName || rawName)) {
    throw new Error('Only binary .glb (glTF 2.0) files can be uploaded to Cloud Storage.');
  }

  if (file.size <= 0) {
    throw new Error('Selected .glb file is empty.');
  }
  if (file.size > MAX_MODEL_3D_BYTES) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
    const maxMb = Math.round(MAX_MODEL_3D_BYTES / (1024 * 1024));
    throw new Error(`3D model (${sizeMb} MB) exceeds the ${maxMb} MB Cloud Storage limit.`);
  }

  const headerBuf = typeof file.slice === 'function'
    ? await file.slice(0, 12).arrayBuffer()
    : await file.arrayBuffer();
  const headerCheck = validateGlbBinaryHeader(headerBuf);
  if (!headerCheck.ok) {
    throw new Error(headerCheck.reason);
  }

  const resolvedUid = userId || defaultAuth?.currentUser?.uid || null;
  if (!resolvedUid && typeof uploadFn !== 'function') {
    return {
      url: '',
      storagePath: null,
      contentType: 'model/gltf-binary',
      byteLength: file.size,
      offloaded: false,
      requiresAuth: true,
      error: 'Sign in required to host .glb 3D models in Cloud Storage. You can still use Test Local .glb for offline preview.'
    };
  }

  const cleanUid = String(resolvedUid || 'test_user').trim().replace(/[^A-Za-z0-9_-]/g, '') || 'test_user';
  const rawBase = String(fileName || file.name || 'model_3d')
    .replace(/\.[^.]+$/, '')
    .replace(/\.\.+/g, '_')
    .replace(/[^A-Za-z0-9_-]+/g, '_')
    .replace(/^[^A-Za-z0-9]+/, '');
  const safeStem = (rawBase || 'model_3d').slice(0, 48);
  const finalName = `${safeStem}_${Date.now().toString(36)}.glb`;
  const path = `users/${cleanUid}/ade/models_3d/${finalName}`;
  const metadata = {
    contentType: 'model/gltf-binary',
    cacheControl: 'public, max-age=31536000'
  };

  let url;
  if (typeof uploadFn === 'function') {
    url = await uploadFn(path, file, metadata);
  } else {
    const refObj = storageRef(storage, path);
    const snap = await uploadBytes(refObj, file, metadata);
    url = await getDownloadURL(snap.ref);
  }

  if (!url) {
    throw new Error('3D model upload completed without returning a download URL.');
  }

  return {
    url,
    storagePath: path,
    contentType: 'model/gltf-binary',
    byteLength: file.size,
    offloaded: true
  };
}

/**
 * Deletes an owner-scoped cloud-hosted `.glb` model strictly under `users/{uid}/ade/models_3d/*.glb`.
 *
 * @param {string} storagePath
 * @param {Object} [options]
 * @param {any} [options.storage]
 * @param {Function | null} [options.deleteFn]
 */
export async function deleteAdeModel3dAsset(
  storagePath,
  {
    storage = defaultStorage,
    deleteFn = null
  } = {}
) {
  const cleanPath = String(storagePath || '').trim();
  if (!cleanPath || !GLB_STORAGE_PATH_PATTERN.test(cleanPath)) {
    return { ok: false, reason: 'invalid_path' };
  }

  try {
    if (typeof deleteFn === 'function') {
      await deleteFn(cleanPath);
    } else {
      await deleteObject(storageRef(storage, cleanPath));
    }
    return { ok: true };
  } catch (err) {
    if (err?.code === 'storage/object-not-found') {
      return { ok: true, alreadyDeleted: true };
    }
    return { ok: false, reason: err?.message || 'delete_failed' };
  }
}
