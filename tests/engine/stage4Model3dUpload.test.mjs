/**
 * @file stage4Model3dUpload.test.mjs
 * @description Unit tests for Stage 4 binary .glb validation, owner-scoped Cloud Storage
 *   upload/delete helpers, and model3d storagePath / byteSize schema & 3D brief alignment.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALLOWED_ADE_MEDIA_CATEGORIES,
  GLB_STORAGE_PATH_PATTERN,
  MAX_MODEL_3D_BYTES,
  validateGlbBinaryHeader,
  uploadAdeModel3dAsset,
  deleteAdeModel3dAsset
} from '../../src/services/adeMediaStorageService.js';
import { normalizeAssetVisuals } from '../../src/services/assetVisualsSchema.js';
import { build3dForgeBrief } from '../../src/services/forge3dBriefService.js';

function makeGlbBytes({ magic = 0x46546c67, version = 2, declaredLength = 24, totalSize = 24 } = {}) {
  const buf = new ArrayBuffer(Math.max(totalSize, 12));
  const view = new DataView(buf);
  view.setUint32(0, magic, true);
  view.setUint32(4, version, true);
  view.setUint32(8, declaredLength, true);
  return new Uint8Array(buf);
}

function makeFakeFile(name, bytes, { type = '', sizeOverride = null } = {}) {
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  return {
    name,
    type,
    size: sizeOverride !== null ? sizeOverride : u8.byteLength,
    slice(start, end) {
      const sliced = u8.slice(start, end);
      return {
        arrayBuffer: async () => sliced.buffer.slice(sliced.byteOffset, sliced.byteOffset + sliced.byteLength)
      };
    },
    arrayBuffer: async () => u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength)
  };
}

test('Stage 4: models_3d category registered and constants set', () => {
  assert.ok(ALLOWED_ADE_MEDIA_CATEGORIES.has('models_3d'));
  assert.equal(MAX_MODEL_3D_BYTES, 25 * 1024 * 1024);
  assert.ok(GLB_STORAGE_PATH_PATTERN.test('users/uid_123/ade/models_3d/op_kestrel_m2a1b.glb'));
  assert.equal(GLB_STORAGE_PATH_PATTERN.test('users/uid_123/ade/models_3d/../evil.glb'), false);
  assert.equal(GLB_STORAGE_PATH_PATTERN.test('users/uid_123/personas/p1/portrait.webp'), false);
});

test('Stage 4: validateGlbBinaryHeader validates glTF 2.0 binary header', () => {
  const valid = makeGlbBytes({ declaredLength: 1024, totalSize: 32 });
  const okRes = validateGlbBinaryHeader(valid);
  assert.equal(okRes.ok, true);
  assert.equal(okRes.version, 2);
  assert.equal(okRes.declaredLength, 1024);

  // ArrayBuffer input also accepted
  const bufRes = validateGlbBinaryHeader(valid.buffer);
  assert.equal(bufRes.ok, true);

  // Too short
  const shortRes = validateGlbBinaryHeader(new Uint8Array(8));
  assert.equal(shortRes.ok, false);

  // Wrong magic ('HTML')
  const htmlMagic = 0x4c4d5448;
  const badMagic = validateGlbBinaryHeader(makeGlbBytes({ magic: htmlMagic }));
  assert.equal(badMagic.ok, false);
  assert.match(badMagic.reason, /magic header/i);

  // Wrong version (1 and 3)
  assert.equal(validateGlbBinaryHeader(makeGlbBytes({ version: 1 })).ok, false);
  assert.equal(validateGlbBinaryHeader(makeGlbBytes({ version: 3 })).ok, false);

  // Declared length out of bounds
  assert.equal(validateGlbBinaryHeader(makeGlbBytes({ declaredLength: 4 })).ok, false);
  assert.equal(validateGlbBinaryHeader(makeGlbBytes({ declaredLength: MAX_MODEL_3D_BYTES + 1 })).ok, false);
});

test('Stage 4: uploadAdeModel3dAsset uploads valid .glb with forced model/gltf-binary contentType', async () => {
  const bytes = makeGlbBytes({ declaredLength: 64, totalSize: 64 });
  const file = makeFakeFile('Hero Character!.glb', bytes, { type: '' });

  let capturedPath = '';
  let capturedMeta = null;
  const res = await uploadAdeModel3dAsset(file, {
    userId: 'user_abc',
    fileName: '../Op Kestrel..v2.glb',
    uploadFn: async (p, _f, meta) => {
      capturedPath = p;
      capturedMeta = meta;
      return `https://firebasestorage.example.com/${encodeURIComponent(p)}`;
    }
  });

  assert.equal(res.offloaded, true);
  assert.equal(res.contentType, 'model/gltf-binary');
  assert.equal(res.byteLength, 64);
  assert.ok(GLB_STORAGE_PATH_PATTERN.test(capturedPath), `Unexpected storage path: ${capturedPath}`);
  assert.ok(capturedPath.startsWith('users/user_abc/ade/models_3d/'));
  assert.equal(capturedPath.includes('..'), false);
  assert.equal(capturedMeta?.contentType, 'model/gltf-binary');
  assert.equal(res.storagePath, capturedPath);
  assert.ok(res.url.startsWith('https://firebasestorage.example.com/'));
});

test('Stage 4: uploadAdeModel3dAsset rejects .gltf, oversized, non-GLB binary, and enforces auth', async () => {
  const glbBytes = makeGlbBytes({ declaredLength: 64, totalSize: 64 });

  // Loose .gltf rejected
  await assert.rejects(
    () => uploadAdeModel3dAsset(makeFakeFile('character.gltf', glbBytes), { userId: 'u1', uploadFn: async () => 'https://x' }),
    /sidecar|binary \.glb/i
  );

  // Non-.glb extension rejected
  await assert.rejects(
    () => uploadAdeModel3dAsset(makeFakeFile('model.fbx', glbBytes), { userId: 'u1', uploadFn: async () => 'https://x' }),
    /Only binary \.glb/i
  );

  // Oversized > 25 MB rejected
  await assert.rejects(
    () => uploadAdeModel3dAsset(
      makeFakeFile('huge.glb', glbBytes, { sizeOverride: MAX_MODEL_3D_BYTES + 1024 }),
      { userId: 'u1', uploadFn: async () => 'https://x' }
    ),
    /exceeds the 25 MB/i
  );

  // Renamed non-GLB binary rejected (invalid magic header)
  const fakeHtml = makeFakeFile('spoof.glb', new TextEncoder().encode('<html>not a glb model</html>'));
  await assert.rejects(
    () => uploadAdeModel3dAsset(fakeHtml, { userId: 'u1', uploadFn: async () => 'https://x' }),
    /magic header/i
  );

  // Unauthenticated (no userId, no uploadFn) returns requiresAuth without base64 fallback
  const unauthRes = await uploadAdeModel3dAsset(makeFakeFile('valid.glb', glbBytes), {
    userId: null,
    uploadFn: null
  });
  assert.equal(unauthRes.offloaded, false);
  assert.equal(unauthRes.requiresAuth, true);
  assert.equal(unauthRes.url, '');
  assert.match(unauthRes.error, /Sign in required/i);
});

test('Stage 4: deleteAdeModel3dAsset deletes only valid models_3d paths', async () => {
  const deleted = [];
  const validPath = 'users/u_42/ade/models_3d/op_kestrel_abc123.glb';
  const ok = await deleteAdeModel3dAsset(validPath, {
    deleteFn: async (p) => {
      deleted.push(p);
    }
  });
  assert.equal(ok.ok, true);
  assert.deepEqual(deleted, [validPath]);

  // object-not-found treated as already deleted
  const missing = await deleteAdeModel3dAsset(validPath, {
    deleteFn: async () => {
      const err = new Error('not found');
      err.code = 'storage/object-not-found';
      throw err;
    }
  });
  assert.equal(missing.ok, true);
  assert.equal(missing.alreadyDeleted, true);

  // Invalid / traversal / non-models_3d paths refused without invoking deleteFn
  let calls = 0;
  for (const badPath of [
    '',
    'users/u_42/personas/p1/portrait.webp',
    'users/u_42/ade/models_3d/../secret.glb',
    'users/u_42/ade/elements/image.png'
  ]) {
    const res = await deleteAdeModel3dAsset(badPath, {
      deleteFn: async () => {
        calls += 1;
      }
    });
    assert.equal(res.ok, false);
    assert.equal(res.reason, 'invalid_path');
  }
  assert.equal(calls, 0);
});

test('Stage 4: normalizeAssetVisuals and build3dForgeBrief preserve model3d storagePath and byteSize', () => {
  const storagePath = 'users/u1/ade/models_3d/op_kestrel_m99.glb';
  const record = {
    'character-doc-id': 'op_kestrel',
    'char-name': 'Kestrel',
    visuals: {
      model3d: {
        pipelineStatus: 'glb_linked',
        assetId: 'op_kestrel',
        glbUrl: 'https://firebasestorage.example.com/kestrel.glb',
        storagePath,
        byteSize: 412345
      }
    }
  };

  const normalized = normalizeAssetVisuals(record.visuals, 'Persona', record);
  assert.equal(normalized.model3d.storagePath, storagePath);
  assert.equal(normalized.model3d.byteSize, 412345);

  const brief = build3dForgeBrief({
    sourceSystem: 'PersonaFolio',
    categoryKey: 'Persona',
    record
  });
  assert.equal(brief.visualSpec.pipelineLink.storagePath, storagePath);
  assert.equal(brief.visualSpec.pipelineLink.byteSize, 412345);
});
