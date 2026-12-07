/**
 * @file zipArchiveReader.js
 * @description Zero-dependency ZIP archive reader using Web DecompressionStream('deflate-raw').
 */

const EOCD_SIGNATURE = 0x06054b50;
const CENTRAL_DIR_SIGNATURE = 0x02014b50;
const LOCAL_FILE_SIGNATURE = 0x04034b50;

/**
 * Detects whether a File/name (or leading bytes) represents a ZIP archive.
 * @param {File|{name?:string,type?:string}|string} fileOrName
 * @param {Uint8Array|null} [bytes=null]
 * @returns {boolean}
 */
export function isZipFile(fileOrName, bytes = null) {
  const name = typeof fileOrName === 'string' ? fileOrName : fileOrName?.name || '';
  const type = typeof fileOrName === 'object' && fileOrName ? String(fileOrName.type || '') : '';

  if (name.toLowerCase().endsWith('.zip')) return true;
  if (type.toLowerCase().includes('zip')) return true;

  if (bytes && bytes.length >= 4) {
    const b0 = bytes[0];
    const b1 = bytes[1];
    const b2 = bytes[2];
    const b3 = bytes[3];
    // PK\x03\x04 or PK\x05\x06
    if (b0 === 0x50 && b1 === 0x4b && ((b2 === 0x03 && b3 === 0x04) || (b2 === 0x05 && b3 === 0x06))) {
      return true;
    }
  }

  return false;
}

/**
 * Decompresses a deflate-raw payload using Web DecompressionStream.
 * @param {Uint8Array} compressedSlice
 * @returns {Promise<Uint8Array>}
 */
async function inflateRawBytes(compressedSlice) {
  if (typeof DecompressionStream === 'undefined') {
    throw new Error('DecompressionStream is not supported in this runtime.');
  }
  const stream = new Blob([compressedSlice]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  const buffer = await new Response(stream).arrayBuffer();
  return new Uint8Array(buffer);
}

/**
 * Checks if a normalized archive entry path should be ignored as directory/traversal/OS junk.
 * @param {string} normalizedPath
 * @returns {boolean}
 */
function shouldSkipEntry(normalizedPath) {
  if (!normalizedPath || normalizedPath.endsWith('/')) return true;
  const segments = normalizedPath.split('/');
  if (segments.some(seg => seg === '..' || seg === '.')) return true;
  if (normalizedPath.startsWith('__MACOSX/') || segments.includes('__MACOSX')) return true;
  const baseName = segments[segments.length - 1];
  if (baseName === '.DS_Store' || baseName === 'Thumbs.db') return true;
  return false;
}

/**
 * Extracts files from a ZIP buffer (Stored method 0 and Deflate method 8).
 * @param {ArrayBuffer|Uint8Array} input
 * @param {{ maxEntries?: number, maxTotalUncompressedBytes?: number }} [options]
 * @returns {Promise<Array<{ path: string, name: string, bytes: Uint8Array, text: () => string }>>}
 */
export async function extractZipEntries(
  input,
  { maxEntries = 5000, maxTotalUncompressedBytes = 100 * 1024 * 1024 } = {}
) {
  let bytes;
  if (input instanceof Uint8Array) {
    bytes = input;
  } else if (input instanceof ArrayBuffer) {
    bytes = new Uint8Array(input);
  } else if (ArrayBuffer.isView(input)) {
    bytes = new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
  } else {
    throw new Error('ZIP input must be an ArrayBuffer or Uint8Array.');
  }

  if (bytes.length < 22) {
    throw new Error('Invalid ZIP archive: file is too small.');
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const minScanOffset = Math.max(0, bytes.length - 65557);
  let eocdOffset = -1;

  for (let i = bytes.length - 22; i >= minScanOffset; i--) {
    if (view.getUint32(i, true) === EOCD_SIGNATURE) {
      eocdOffset = i;
      break;
    }
  }

  if (eocdOffset === -1) {
    throw new Error('Invalid ZIP archive: End of Central Directory signature not found.');
  }

  const totalEntries = view.getUint16(eocdOffset + 10, true);
  const centralDirOffset = view.getUint32(eocdOffset + 16, true);

  if (totalEntries > maxEntries) {
    throw new Error(`ZIP archive exceeds maximum entry limit (${totalEntries} > ${maxEntries}).`);
  }

  if (centralDirOffset >= bytes.length) {
    throw new Error('Invalid ZIP archive: central directory offset out of bounds.');
  }

  const utf8Decoder = new TextDecoder('utf-8');
  const entries = [];
  let totalUncompressed = 0;
  let pos = centralDirOffset;

  for (let i = 0; i < totalEntries; i++) {
    if (pos + 46 > bytes.length || view.getUint32(pos, true) !== CENTRAL_DIR_SIGNATURE) {
      throw new Error(`Invalid ZIP archive: corrupt central directory header at entry ${i}.`);
    }

    const compressionMethod = view.getUint16(pos + 10, true);
    const compressedSize = view.getUint32(pos + 20, true);
    const uncompressedSize = view.getUint32(pos + 24, true);
    const fileNameLen = view.getUint16(pos + 28, true);
    const extraLen = view.getUint16(pos + 30, true);
    const commentLen = view.getUint16(pos + 32, true);
    const localHeaderOffset = view.getUint32(pos + 42, true);

    const rawName = utf8Decoder.decode(bytes.subarray(pos + 46, pos + 46 + fileNameLen));
    const normalizedPath = rawName.replace(/\\/g, '/').replace(/^\/+/, '');
    pos += 46 + fileNameLen + extraLen + commentLen;

    if (shouldSkipEntry(normalizedPath)) continue;

    totalUncompressed += uncompressedSize;
    if (totalUncompressed > maxTotalUncompressedBytes) {
      throw new Error(`ZIP archive exceeds uncompressed size limit (${maxTotalUncompressedBytes} bytes).`);
    }

    if (localHeaderOffset + 30 > bytes.length || view.getUint32(localHeaderOffset, true) !== LOCAL_FILE_SIGNATURE) {
      throw new Error(`Invalid ZIP archive: corrupt local file header for "${normalizedPath}".`);
    }

    const localNameLen = view.getUint16(localHeaderOffset + 26, true);
    const localExtraLen = view.getUint16(localHeaderOffset + 28, true);
    const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
    const dataEnd = dataStart + compressedSize;

    if (dataEnd > bytes.length) {
      throw new Error(`Invalid ZIP archive: truncated payload for "${normalizedPath}".`);
    }

    const compressedSlice = bytes.subarray(dataStart, dataEnd);
    let uncompressedBytes;

    if (compressionMethod === 0) {
      uncompressedBytes = new Uint8Array(compressedSlice);
    } else if (compressionMethod === 8) {
      uncompressedBytes = await inflateRawBytes(compressedSlice);
    } else {
      console.warn(`[ZipArchiveReader] Skipping "${normalizedPath}" with unsupported compression method ${compressionMethod}.`);
      continue;
    }

    const finalBytes = uncompressedBytes;
    const name = normalizedPath.split('/').pop() || normalizedPath;
    entries.push({
      path: normalizedPath,
      name,
      bytes: finalBytes,
      text: () => utf8Decoder.decode(finalBytes)
    });
  }

  return entries;
}
