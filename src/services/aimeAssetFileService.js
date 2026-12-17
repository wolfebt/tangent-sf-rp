/**
 * @file aimeAssetFileService.js
 * @description Dedicated Portable Asset File Service for AIME ("The Art of AI Crafting").
 * Governs export, import, serialization, and batch ingestion of self-contained portable
 * asset files across the 7 Core Element Modules:
 *   - .world      (World Anvil)
 *   - .persona    (Persona Maker)
 *   - .setting    (Setting Architect)
 *   - .species    (Species Creator)
 *   - .tech       (Technology Forge)
 *   - .philosophy (Philosophy Scribe)
 *   - .scene      (Scene Builder)
 * As well as .aime bundles and backward-compatible .tangent-element / .json / .md files.
 */

import { getElementFileExtension, normalizeElementType, AIME_CORE_ELEMENT_TYPES } from '../pages/Foundry/ElementForge/elementSchemas.js';
import { parseElementMarkdown } from './elementIngestionService.js';
import { normalizeLorebookFields } from '../utils/lorebookNormalization.js';
import { sanitizeElementDocId } from '../utils/adeElementPersistence.js';
import { extractZipEntries, isZipFile } from '../utils/zipArchiveReader.js';

export const AIME_SCHEMA_URL = 'https://tangent-rpg.com/schemas/aime-asset-v1.json';
export const AIME_VERSION = '1.0';

/**
 * Extension to Element Type mapping
 */
export const EXTENSION_TO_TYPE_MAP = {
  '.world': 'World',
  '.persona': 'Persona',
  '.setting': 'Setting',
  '.species': 'Species',
  '.property': 'Property',
  '.tech': 'Technology',
  '.philosophy': 'Philosophy',
  '.metaphysics': 'Metaphysics',
  '.scene': 'Scene',
  '.faction': 'Faction',
  '.storyarc': 'Story Arc',
  '.adventure': 'Adventure',
  '.encounter': 'Encounter',
  '.clue': 'Clue',
  '.handout': 'Handout',
  '.map': 'Map',
  '.item': 'Item',
  '.universe': 'Universe',
  '.custom': 'Custom'
};

/**
 * Serializes an element into canonical AIME portable asset JSON.
 * @param {Object} element - The Tangent element or scenario object.
 * @returns {Object} Canonical AIME Portable Asset Object
 */
export function serializeAimeAsset(element) {
  if (!element || !element.type) {
    throw new Error('Invalid element provided for AIME asset serialization.');
  }

  const rawType = element.type;
  const assetType = rawType === 'Technology' ? 'Technology' : normalizeElementType(rawType);
  const subcat = element.propertySubcategory || element.fields?.propertySubcategory;
  const metaphysicsSubcategory = element.metaphysicsSubcategory || element.fields?.metaphysicsSubcategory;
  const personaSubcategory = element.personaSubcategory || element.fields?.personaSubcategory;
  const sourceCollection = String(element.sourceCollection || element.fields?.sourceCollection || '').trim();
  const fileExtension = getElementFileExtension(assetType, subcat);
  const now = new Date().toISOString();

  // Extract guidance from element.guidance or element.fields.guidance
  const guidance = element.guidance || element.fields?.guidance || {
    genre: '',
    tone: '',
    pacing: '',
    pov: '',
    literaryDevices: [],
    structure: ''
  };

  // Extract traits (Layer 2 core reality)
  const traits = { ...(element.fields || {}) };
  // Clean up any internal metadata from traits
  delete traits.guidance;
  delete traits.assetHub;
  delete traits.rpgExtensions;
  delete traits.cortexRaw;
  delete traits.searchHaystack;

  // Extract Asset Hub links (Layer 3)
  const rawHub = element.assetHub || element.linkedElements || [];
  const assetHub = Array.isArray(rawHub)
    ? rawHub.map(item => {
        if (typeof item === 'string') {
          return {
            assetId: item,
            importance: 'typical',
            annotation: ''
          };
        }
        return {
          assetId: item.assetId || item.id,
          assetType: item.assetType || item.type || '',
          assetTitle: item.assetTitle || item.title || '',
          importance: item.importance || 'typical',
          annotation: item.annotation || ''
        };
      })
    : [];

  // Extract RPG extension tray mechanics (MCM, DBM, VTT)
  const rpgExtensions = element.rpgExtensions || {
    mcmTier: element.mcmTier || element.fields?.mcmTier || null,
    tacticalRole: element.tacticalRole || element.fields?.tacticalRole || null,
    dbmRef: element.dbmRef || element.fields?.dbmRef || null,
    dbmSyncStatus: element.dbmSyncStatus || null,
    mapId: element.mapId || null
  };

  return {
    $schema: AIME_SCHEMA_URL,
    aimeVersion: AIME_VERSION,
    assetType,
    id: element.id || `elem_${Date.now()}`,
    title: element.title || element.name || `Untitled ${assetType}`,
    ...(subcat ? { propertySubcategory: subcat } : {}),
    ...(metaphysicsSubcategory ? { metaphysicsSubcategory } : {}),
    ...(personaSubcategory ? { personaSubcategory } : {}),
    ...(sourceCollection ? { sourceCollection } : {}),
    ...(element.imageUrl ? { imageUrl: element.imageUrl } : {}),
    fileExtension,
    guidance,
    traits,
    customFields: element.customFields || [],
    assetHub,
    rpgExtensions,
    content: element.content || '',
    tags: element.tags || [],
    createdAt: element.createdAt || now,
    updatedAt: now
  };
}

function sanitizeImportedElementDraft(rawElement, fallbackType = 'Persona') {
  const rawType = rawElement?.type || fallbackType;
  const resolvedType = rawType === 'Technology' ? 'Technology' : normalizeElementType(rawType);
  const cleanFields = normalizeLorebookFields(rawElement?.fields || {});
  delete cleanFields.dbmRef;
  delete cleanFields.dbmId;
  delete cleanFields.dbmCategory;

  const copy = {
    ...rawElement,
    type: resolvedType,
    fields: cleanFields,
    dbmSyncStatus: 'standalone'
  };
  delete copy.isCortexAsset;
  delete copy.isFolioPersona;
  delete copy.isPinnedToModule;
  delete copy.folioDocId;
  delete copy.dbmId;
  delete copy.dbmCategory;
  delete copy.dbmRef;
  delete copy.cortexRaw;
  delete copy.personaData;
  return copy;
}

function isElementLikeObject(item) {
  return Boolean(
    item &&
    typeof item === 'object' &&
    !Array.isArray(item) &&
    (item.assetType || item.type || item.traits || item.fields)
  );
}

export function deriveSourceCollectionFromFilename(fileName = '') {
  const base = String(fileName || '')
    .split(/[\\/]/)
    .pop()
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!base || /^(elements|assets|bundle|export|import|pack|aime|data)$/i.test(base)) {
    return '';
  }
  return base;
}

/**
 * Extracts multi-element arrays from AIME bundles (.aime, v12 campaign suites, or JSON arrays).
 * Excludes full Story Foundry module packages (which contain scenarios/maps/meta.format='tangent-module').
 * @param {any} parsedData
 * @returns {{ isBundle: boolean, items: Array<Object>, title: string, explicitTitle: string }}
 */
export function extractBundleElements(parsedData) {
  if (!parsedData || typeof parsedData !== 'object') {
    return { isBundle: false, items: [], title: '', explicitTitle: '' };
  }

  if (Array.isArray(parsedData)) {
    if (parsedData.length > 0 && parsedData.every((item) => item && typeof item === 'object' && (item.assetType || item.type))) {
      return { isBundle: true, items: parsedData, title: 'AIME Asset Array', explicitTitle: '' };
    }
    return { isBundle: false, items: [], title: '', explicitTitle: '' };
  }

  if (Array.isArray(parsedData.assets)) {
    const looksLikeAimeBundle =
      parsedData.bundleType === 'AimeAssetBundle' ||
      Boolean(parsedData.$schema?.includes('aime-bundle')) ||
      Boolean(parsedData.aimeVersion) ||
      parsedData.assets.some(isElementLikeObject);
    if (looksLikeAimeBundle) {
      const explicitTitle = String(parsedData.campaignTitle || parsedData.bundleTitle || '').trim();
      return {
        isBundle: true,
        items: parsedData.assets,
        title: explicitTitle || 'AIME Asset Bundle',
        explicitTitle
      };
    }
  }

  const isModulePackage =
    parsedData?.meta?.format === 'tangent-module' ||
    (Array.isArray(parsedData.scenarios) && Array.isArray(parsedData.maps));

  if (!isModulePackage && Array.isArray(parsedData.elements)) {
    const hasBundleMarkers =
      Boolean(parsedData.$schema?.includes('aime-bundle')) ||
      Boolean(parsedData.aimeVersion) ||
      Boolean(parsedData.bundleVersion) ||
      Boolean(parsedData.campaignTitle) ||
      parsedData.elements.some(isElementLikeObject);
    if (hasBundleMarkers) {
      const explicitTitle = String(parsedData.campaignTitle || parsedData.bundleTitle || '').trim();
      return {
        isBundle: true,
        items: parsedData.elements,
        title: explicitTitle || 'AIME Campaign Suite',
        explicitTitle
      };
    }
  }

  return { isBundle: false, items: [], title: '', explicitTitle: '' };
}

/**
 * Normalizes a parsed AIME JSON object into a standalone Tangent Element draft.
 * @param {Object} data
 * @param {string} [fileName='']
 * @param {Object} [options={}]
 * @returns {Object}
 */
export function parseAimeAssetObject(data, fileName = '', options = {}) {
  if (!data || typeof data !== 'object') {
    throw new Error('Parsed asset payload must be a JSON object.');
  }
  const lowerName = fileName.toLowerCase();
  const defaultCollection = String(options.defaultSourceCollection || '').trim();

  // Check if it's an AIME portable asset format
  if (data.aimeVersion || data.$schema?.includes('aime-asset') || data.assetType || data.traits || data.assetHub) {
    const rawAssetType = data.assetType || data.type || detectTypeFromExtension(lowerName) || 'Persona';
    const assetType = rawAssetType === 'Technology' ? 'Technology' : normalizeElementType(rawAssetType);
    const traits = data.traits || data.fields || {};
    const rpgExt = data.rpgExtensions || {};
    const assetHub = Array.isArray(data.assetHub)
      ? data.assetHub
      : Array.isArray(data.linkedElements)
      ? data.linkedElements
      : [];
    const propertySubcategory =
      data.propertySubcategory || traits.propertySubcategory || rpgExt.propertySubcategory || traits.itemCategory;
    const metaphysicsSubcategory =
      data.metaphysicsSubcategory || traits.metaphysicsSubcategory || rpgExt.metaphysicsSubcategory;
    const personaSubcategory =
      data.personaSubcategory || traits.personaSubcategory || rpgExt.personaSubcategory;
    const sourceCollection = String(
      data.sourceCollection ||
        data.source_collection ||
        data.collection ||
        data.sourcePack ||
        traits.sourceCollection ||
        traits.collection ||
        defaultCollection ||
        ''
    ).trim();

    const mergedFields = {
      ...traits,
      ...rpgExt,
      ...(propertySubcategory ? { propertySubcategory } : {}),
      ...(metaphysicsSubcategory ? { metaphysicsSubcategory } : {}),
      ...(personaSubcategory ? { personaSubcategory } : {}),
      ...(sourceCollection ? { sourceCollection } : {})
    };

    const resolvedId = data.id
      ? sanitizeElementDocId(data.id)
      : `elem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

    return sanitizeImportedElementDraft({
      id: resolvedId,
      title: data.title || data.name || traits.name || 'Untitled Element',
      name: data.title || data.name || traits.name || 'Untitled Element',
      type: assetType,
      ...(propertySubcategory ? { propertySubcategory } : {}),
      ...(metaphysicsSubcategory ? { metaphysicsSubcategory } : {}),
      ...(personaSubcategory ? { personaSubcategory } : {}),
      ...(sourceCollection ? { sourceCollection } : {}),
      ...(data.imageUrl ? { imageUrl: data.imageUrl } : {}),
      guidance: data.guidance || {},
      fields: mergedFields,
      customFields: data.customFields || traits.customFields || [],
      assetHub,
      linkedElements: assetHub.map(h => (typeof h === 'string' ? h : h.assetId)).filter(Boolean),
      rpgExtensions: rpgExt,
      content: data.content || '',
      tags: data.tags || [],
      createdAt: data.createdAt,
      updatedAt: data.updatedAt
    }, assetType);
  }

  // Check if standard Tangent JSON export
  if (data.type === 'TangentStoryElement' && data.element) {
    const inner = data.element;
    const sourceCollection = String(
      inner.sourceCollection ||
        inner.fields?.sourceCollection ||
        data.sourceCollection ||
        defaultCollection ||
        ''
    ).trim();
    return sanitizeImportedElementDraft({
      ...inner,
      id: inner.id ? sanitizeElementDocId(inner.id) : `elem_${Date.now()}`,
      title: inner.title || inner.name || 'Imported Element',
      name: inner.title || inner.name || 'Imported Element',
      ...(sourceCollection ? { sourceCollection, fields: { ...(inner.fields || {}), sourceCollection } } : {})
    });
  }

  // Fallback generic JSON element
  const fallbackFields = { ...(data.fields || data.traits || {}) };
  const fallbackCollection = String(
    data.sourceCollection ||
      data.source_collection ||
      data.collection ||
      data.sourcePack ||
      fallbackFields.sourceCollection ||
      fallbackFields.collection ||
      defaultCollection ||
      ''
  ).trim();
  if (fallbackCollection) {
    fallbackFields.sourceCollection = fallbackCollection;
  }
  return sanitizeImportedElementDraft({
    id: data.id ? sanitizeElementDocId(data.id) : `elem_${Date.now()}`,
    title: data.title || data.name || 'Imported Asset',
    name: data.title || data.name || 'Imported Asset',
    type: data.type || detectTypeFromExtension(lowerName) || 'Persona',
    ...(fallbackCollection ? { sourceCollection: fallbackCollection } : {}),
    ...(data.imageUrl ? { imageUrl: data.imageUrl } : {}),
    fields: fallbackFields,
    guidance: data.guidance || {},
    assetHub: Array.isArray(data.assetHub) ? data.assetHub : [],
    customFields: Array.isArray(data.customFields) ? data.customFields : [],
    content: data.content || '',
    tags: data.tags || []
  });
}

/**
 * Parses an imported file (portable JSON or Markdown) into a standard Tangent Element.
 * Imported assets are always sanitized as Campaign-local standalone drafts.
 * @param {string} fileContent - Raw content of the file.
 * @param {string} fileName - File name with extension.
 * @returns {Object} Normalized Tangent Element object.
 */
export function parseAimeAssetFile(fileContent, fileName = '') {
  if (!fileContent || typeof fileContent !== 'string') {
    throw new Error('File content must be a non-empty string.');
  }

  const trimmed = fileContent.trim();

  // 1. Try parsing as JSON (AIME portable asset or standard Tangent JSON)
  if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
    let data = null;
    try {
      data = JSON.parse(trimmed);
    } catch (_) {
      data = null;
    }
    if (data && typeof data === 'object') {
      return parseAimeAssetObject(data, fileName);
    }
  }

  // 2. Parse as Markdown adhering to ELEMENTS.md
  try {
    const mdElement = parseElementMarkdown(fileContent, fileName);
    return sanitizeImportedElementDraft({
      ...mdElement,
      title: mdElement.name || mdElement.title || 'Imported Element',
      name: mdElement.name || mdElement.title || 'Imported Element'
    });
  } catch (err) {
    throw new Error(`Failed to parse file "${fileName}": ${err.message}`);
  }
}

/**
 * Detect element type from canonical file extension
 */
function detectTypeFromExtension(fileName) {
  for (const [ext, type] of Object.entries(EXTENSION_TO_TYPE_MAP)) {
    if (fileName.endsWith(ext)) return type;
  }
  return null;
}

/**
 * Downloads an individual element as a portable AIME file (.persona, .setting, .tech, etc.).
 * @param {Object} element - The element to export.
 */
export function downloadAimeAssetFile(element) {
  if (typeof window === 'undefined' || !element) return;

  const serialized = serializeAimeAsset(element);
  const dataStr = JSON.stringify(serialized, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const ext = serialized.fileExtension || '.aime';
  const safeName = (element.title || element.name || 'asset')
    .toLowerCase()
    .replace(/[^a-z0-9_-]/gi, '_')
    .replace(/_+/g, '_');

  const filename = `${safeName}${ext}`;
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Downloads multiple elements as a multi-asset AIME bundle (.aime).
 * @param {Array<Object>} elements - List of elements to bundle.
 * @param {string} bundleTitle - Title of the bundle.
 */
export function downloadAimeAssetBundle(elements, bundleTitle = 'project_lore_bundle') {
  if (typeof window === 'undefined' || !Array.isArray(elements) || elements.length === 0) return;

  const serializedAssets = elements.map(el => serializeAimeAsset(el));
  const bundlePayload = {
    $schema: 'https://tangent-rpg.com/schemas/aime-bundle-v1.json',
    aimeVersion: AIME_VERSION,
    bundleType: 'AimeAssetBundle',
    bundleTitle,
    assetCount: serializedAssets.length,
    exportedAt: new Date().toISOString(),
    assets: serializedAssets
  };

  const dataStr = JSON.stringify(bundlePayload, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const safeName = bundleTitle.toLowerCase().replace(/[^a-z0-9_-]/gi, '_').replace(/_+/g, '_');
  const filename = `${safeName}.aime`;

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function isNonElementZipDoc(entryPath) {
  return /(?:^|\/)(?:readme|changelog|license|elements|.*master[_-]?index.*|00_.*index.*)\.(?:md|markdown|txt)$/i.test(entryPath);
}

function getZipEntryPriority(entryName) {
  const lower = entryName.toLowerCase();
  if (lower.endsWith('.aime')) return 0;
  if (lower.endsWith('.json')) return 1;
  if (detectTypeFromExtension(lower) || lower.endsWith('.element')) return 2;
  if (lower.endsWith('.md') || lower.endsWith('.markdown')) return 3;
  return -1;
}

function pushUniqueBundleItems(items, sourceLabel, results, seenIds, defaultSourceCollection = '') {
  for (const rawItem of items) {
    if (!rawItem || typeof rawItem !== 'object') continue;
    try {
      const extHint = rawItem.fileExtension || '.json';
      const element = parseAimeAssetObject(
        rawItem,
        `${rawItem.title || 'asset'}${extHint}`,
        { defaultSourceCollection }
      );
      if (seenIds && seenIds.has(element.id)) continue;
      if (seenIds) seenIds.add(element.id);
      results.push({
        success: true,
        fileName: `${sourceLabel} -> ${element.title}`,
        element,
        fromBundle: true
      });
    } catch (err) {
      results.push({
        success: false,
        fileName: `${sourceLabel} -> ${rawItem.title || rawItem.id || 'asset'}`,
        error: err.message
      });
    }
  }
}

/**
 * Batch ingests multiple files (drag & drop or file picker).
 * Supports .persona, .setting, .world, .species, .tech, .philosophy, .scene, .aime, .json, .zip, .md.
 * @param {Array<File>|FileList} fileList - List of files to process.
 * @returns {Promise<Array<{ success: boolean, fileName: string, element?: Object, error?: string, fromBundle?: boolean }>>}
 */
export async function batchIngestAimeFiles(fileList) {
  const results = [];
  const files = Array.from(fileList);

  for (const file of files) {
    try {
      // Case A: ZIP archive ingestion pack (e.g. VOID_CRASH_ELEMENTS_INGESTION_PACK_v12.zip)
      if (isZipFile(file)) {
        const zipDefaultCollection = deriveSourceCollectionFromFilename(file.name);
        const buffer = await file.arrayBuffer();
        const entries = await extractZipEntries(buffer);
        const candidates = entries
          .filter(entry => !isNonElementZipDoc(entry.path))
          .map(entry => ({ entry, priority: getZipEntryPriority(entry.name) }))
          .filter(item => item.priority >= 0)
          .sort((a, b) => a.priority - b.priority);

        const seenIds = new Set();
        for (const { entry, priority } of candidates) {
          try {
            const text = entry.text();
            const trimmed = text.trim();
            if ((priority === 0 || priority === 1) && (trimmed.startsWith('{') || trimmed.startsWith('['))) {
              const parsed = JSON.parse(trimmed);
              const bundle = extractBundleElements(parsed);
              if (bundle.isBundle) {
                pushUniqueBundleItems(
                  bundle.items,
                  `${file.name}/${entry.path}`,
                  results,
                  seenIds,
                  bundle.explicitTitle || zipDefaultCollection
                );
                continue;
              }
            }
            const parsedElem = parseAimeAssetFile(text, entry.name);
            const resolvedCol = String(
              parsedElem.sourceCollection || parsedElem.fields?.sourceCollection || zipDefaultCollection || ''
            ).trim();
            const element = resolvedCol
              ? {
                  ...parsedElem,
                  sourceCollection: resolvedCol,
                  fields: { ...(parsedElem.fields || {}), sourceCollection: resolvedCol }
                }
              : parsedElem;
            if (seenIds.has(element.id)) continue;
            seenIds.add(element.id);
            results.push({
              success: true,
              fileName: `${file.name}/${entry.path}`,
              element,
              fromBundle: true
            });
          } catch (entryErr) {
            results.push({
              success: false,
              fileName: `${file.name}/${entry.path}`,
              error: entryErr.message
            });
          }
        }
        continue;
      }

      const content = await file.text();
      const trimmed = content.trim();

      // Case B: Multi-element .aime or .json bundle (supports both bundle.assets and bundle.elements)
      if ((trimmed.startsWith('{') && trimmed.endsWith('}')) || (trimmed.startsWith('[') && trimmed.endsWith(']'))) {
        try {
          const parsed = JSON.parse(trimmed);
          const bundle = extractBundleElements(parsed);
          if (bundle.isBundle) {
            const seenIds = new Set();
            pushUniqueBundleItems(bundle.items, file.name, results, seenIds, bundle.explicitTitle);
            continue;
          }
        } catch (_) {
          // If JSON parsing fails, fall through to single-file / Markdown parsing
        }
      }

      // Case C: Single portable file, single JSON asset, or Markdown dossier
      const element = parseAimeAssetFile(content, file.name);
      results.push({
        success: true,
        fileName: file.name,
        element
      });
    } catch (err) {
      results.push({
        success: false,
        fileName: file.name,
        error: err.message
      });
    }
  }

  return results;
}
