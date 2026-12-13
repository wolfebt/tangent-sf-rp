/**
 * @file lorebookAndZipUtils.test.mjs
 * @description Unit tests for ADE pure utility modules introduced in commit 74bac5cf:
 *   - src/utils/lorebookNormalization.js (PCRE inline regex normalization, triggerLogic & speakerFilter enums)
 *   - src/utils/zipArchiveReader.js (ZIP signature detection, Stored & Deflate extraction, zip-slip/limit guards)
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import zlib from 'node:zlib';

import {
  normalizeTriggerRegex,
  normalizeTriggerLogic,
  normalizeSpeakerFilter,
  normalizeLorebookFields
} from '../../src/utils/lorebookNormalization.js';
import { isZipFile, extractZipEntries } from '../../src/utils/zipArchiveReader.js';

/**
 * Helper to construct a valid in-memory ZIP archive buffer with Stored (0) or Deflate (8) entries.
 */
function buildTestZip(items) {
  const localChunks = [];
  const centralChunks = [];
  let offset = 0;

  for (const item of items) {
    const nameBytes = Buffer.from(item.name, 'utf8');
    const rawBytes = Buffer.isBuffer(item.data) ? item.data : Buffer.from(item.data ?? '', 'utf8');
    const method = item.method ?? 0;
    const payload = method === 8 ? zlib.deflateRawSync(rawBytes) : rawBytes;

    // Local file header (30 bytes + filename)
    const localHdr = Buffer.alloc(30);
    localHdr.writeUInt32LE(0x04034b50, 0);
    localHdr.writeUInt16LE(20, 4);
    localHdr.writeUInt16LE(0, 6);
    localHdr.writeUInt16LE(method, 8);
    localHdr.writeUInt16LE(0, 10);
    localHdr.writeUInt16LE(0, 12);
    localHdr.writeUInt32LE(0, 14);
    localHdr.writeUInt32LE(payload.length, 18);
    localHdr.writeUInt32LE(rawBytes.length, 22);
    localHdr.writeUInt16LE(nameBytes.length, 26);
    localHdr.writeUInt16LE(0, 28);

    // Central directory header (46 bytes + filename)
    const centralHdr = Buffer.alloc(46);
    centralHdr.writeUInt32LE(0x02014b50, 0);
    centralHdr.writeUInt16LE(20, 4);
    centralHdr.writeUInt16LE(20, 6);
    centralHdr.writeUInt16LE(0, 8);
    centralHdr.writeUInt16LE(method, 10);
    centralHdr.writeUInt16LE(0, 12);
    centralHdr.writeUInt16LE(0, 14);
    centralHdr.writeUInt32LE(0, 16);
    centralHdr.writeUInt32LE(payload.length, 20);
    centralHdr.writeUInt32LE(rawBytes.length, 24);
    centralHdr.writeUInt16LE(nameBytes.length, 28);
    centralHdr.writeUInt16LE(0, 30);
    centralHdr.writeUInt16LE(0, 32);
    centralHdr.writeUInt16LE(0, 34);
    centralHdr.writeUInt16LE(0, 36);
    centralHdr.writeUInt32LE(0, 38);
    centralHdr.writeUInt32LE(offset, 42);

    localChunks.push(localHdr, nameBytes, payload);
    centralChunks.push(centralHdr, nameBytes);
    offset += localHdr.length + nameBytes.length + payload.length;
  }

  const centralBuffer = Buffer.concat(centralChunks);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(items.length, 8);
  eocd.writeUInt16LE(items.length, 10);
  eocd.writeUInt32LE(centralBuffer.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localChunks, centralBuffer, eocd]);
}

test('lorebookNormalization: converts PCRE inline flags and normalizes forward slashes safely', () => {
  assert.equal(normalizeTriggerRegex('(?i)\\b(sm-a01)\\b'), '/\\b(sm-a01)\\b/i');
  assert.equal(normalizeTriggerRegex('(?im)sector/9\\/alpha'), '/sector\\/9\\/alpha/im');
  // Non-JS flags (e.g. x) are dropped; defaults to 'i' if only non-JS flags present
  assert.equal(normalizeTriggerRegex('(?x)beacon'), '/beacon/i');
  assert.equal(normalizeTriggerRegex('/already-valid/gi'), '/already-valid/gi');
  assert.equal(normalizeTriggerRegex('plain-keyword'), 'plain-keyword');
  assert.equal(normalizeTriggerRegex('   '), '');
  assert.equal(normalizeTriggerRegex(null), '');
});

test('lorebookNormalization: maps triggerLogic & speakerFilter aliases cleanly and avoids mutating or adding missing keys', () => {
  assert.equal(normalizeTriggerLogic('ANY_PRIMARY_OR_REGEX'), 'OR');
  assert.equal(normalizeTriggerLogic('any'), 'OR');
  assert.equal(normalizeTriggerLogic('all_primary_or_any_secondary'), 'AND_ANY');
  assert.equal(normalizeTriggerLogic('all'), 'AND_ALL');
  assert.equal(normalizeTriggerLogic('not_any'), 'NOT_ANY');
  assert.equal(normalizeTriggerLogic('not_all'), 'NOT_ALL');
  assert.equal(normalizeTriggerLogic('UNKNOWN_MODE'), 'OR');
  assert.equal(normalizeTriggerLogic(''), undefined);
  assert.equal(normalizeTriggerLogic(null), undefined);

  assert.equal(normalizeSpeakerFilter('player'), 'user_only');
  assert.equal(normalizeSpeakerFilter('USER_ONLY'), 'user_only');
  assert.equal(normalizeSpeakerFilter('assistant'), 'npc_only');
  assert.equal(normalizeSpeakerFilter('npc'), 'npc_only');
  assert.equal(normalizeSpeakerFilter('ALL'), 'any');
  assert.equal(normalizeSpeakerFilter('unrecognized'), 'any');
  assert.equal(normalizeSpeakerFilter(undefined), undefined);

  const original = {
    triggerRegex: '(?i)kestrel',
    triggerLogic: 'ANY_PRIMARY',
    speakerFilter: 'player',
    title: 'Kestrel Entry'
  };
  const normalized = normalizeLorebookFields(original);
  assert.notEqual(normalized, original);
  assert.equal(original.triggerRegex, '(?i)kestrel');
  assert.equal(normalized.triggerRegex, '/kestrel/i');
  assert.equal(normalized.triggerLogic, 'OR');
  assert.equal(normalized.speakerFilter, 'user_only');
  assert.equal(normalized.title, 'Kestrel Entry');

  const partial = normalizeLorebookFields({ title: 'No triggers' });
  assert.deepEqual(partial, { title: 'No triggers' });
  assert.equal('triggerRegex' in partial, false);
});

test('zipArchiveReader: detects ZIP filenames, MIME types, and PK magic signatures accurately', () => {
  assert.equal(isZipFile('module-bundle.ZIP'), true);
  assert.equal(isZipFile({ name: 'bundle.bin', type: 'application/zip' }), true);
  assert.equal(isZipFile('unknown.bin', new Uint8Array([0x50, 0x4b, 0x03, 0x04])), true);
  assert.equal(isZipFile('empty.bin', new Uint8Array([0x50, 0x4b, 0x05, 0x06])), true);
  assert.equal(isZipFile({ name: 'notes.md', type: 'text/markdown' }, new Uint8Array([0x23, 0x20])), false);
});

test('zipArchiveReader: extracts Stored & Deflate entries, skips OS/traversal paths, and enforces limits & error guards', async () => {
  const zipBuf = buildTestZip([
    { name: 'elements/beacon.md', data: '# Orbital Beacon\nStored payload', method: 0 },
    { name: 'scenarios\\intro.json', data: '{"title":"Opening Scene 🚀"}', method: 8 },
    { name: '__MACOSX/._beacon.md', data: 'junk', method: 0 },
    { name: 'elements/.DS_Store', data: 'junk', method: 0 },
    { name: 'Thumbs.db', data: 'junk', method: 0 },
    { name: 'empty-dir/', data: '', method: 0 },
    { name: '../escape.txt', data: 'malicious', method: 0 }
  ]);

  const entries = await extractZipEntries(zipBuf);
  assert.equal(entries.length, 2);
  assert.equal(entries[0].path, 'elements/beacon.md');
  assert.equal(entries[0].name, 'beacon.md');
  assert.equal(entries[0].text(), '# Orbital Beacon\nStored payload');

  assert.equal(entries[1].path, 'scenarios/intro.json');
  assert.equal(entries[1].name, 'intro.json');
  assert.equal(entries[1].text(), '{"title":"Opening Scene 🚀"}');

  await assert.rejects(
    async () => extractZipEntries(zipBuf, { maxEntries: 3 }),
    /exceeds maximum entry limit/i
  );
  await assert.rejects(
    async () => extractZipEntries(zipBuf, { maxTotalUncompressedBytes: 10 }),
    /exceeds uncompressed size limit/i
  );
  await assert.rejects(async () => extractZipEntries('not-bytes'), /ArrayBuffer or Uint8Array/i);
  await assert.rejects(async () => extractZipEntries(new Uint8Array(10)), /too small/i);
  await assert.rejects(async () => extractZipEntries(new Uint8Array(32)), /End of Central Directory/i);
});
