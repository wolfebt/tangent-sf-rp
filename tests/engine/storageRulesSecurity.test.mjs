/**
 * @file storageRulesSecurity.test.mjs
 * @description Automated Security Rules Audit & Policy Simulator for storage.rules.
 * Verifies character persona image slot ownership, 350 KB payload size guardrails,
 * MIME type enforcement, canonical slot file patterns, and default catch-all denial.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STORAGE_RULES_PATH = path.resolve(__dirname, '../../storage.rules');
const rulesText = fs.readFileSync(STORAGE_RULES_PATH, 'utf-8');

test('Storage Rules: Syntax and Service Declaration', () => {
  assert.ok(rulesText.includes("rules_version = '2';"), 'Must declare rules_version 2');
  assert.ok(rulesText.includes('service firebase.storage'), 'Must target firebase.storage service');
  assert.ok(rulesText.includes('match /b/{bucket}/o'), 'Must match bucket root');
});

test('Storage Rules: Persona Media Path Structure', () => {
  assert.ok(
    rulesText.includes('match /users/{userId}/personas/{personaId}/{slotFile}'),
    'Must define canonical character folio slot path'
  );
});

test('Storage Rules: Authentication & Read Access Policy', () => {
  const personaBlockMatch = rulesText.match(
    /match \/users\/\{userId\}\/personas\/\{personaId\}\/\{slotFile\} \{([\s\S]*?)\n    \}/
  );
  assert.ok(personaBlockMatch, 'Must find persona slot match block');
  const personaBlock = personaBlockMatch[1];

  assert.ok(
    personaBlock.includes('allow get: if request.auth != null;') &&
      personaBlock.includes('allow list: if request.auth != null && request.auth.uid == userId;'),
    'Direct fetch must require authentication while listing is restricted to directory owner'
  );
});

test('Storage Rules: 350 KB Maximum File Size Guardrail', () => {
  assert.ok(
    rulesText.includes('request.resource.size <= 350 * 1024'),
    'Must enforce 350 KB maximum payload size to guarantee client-side WebP compression'
  );
});

test('Storage Rules: Ownership Authorization Constraint', () => {
  assert.ok(
    rulesText.includes('request.auth.uid == userId'),
    'Write operations must be strictly bound to requesting user ID'
  );
});

test('Storage Rules: MIME Type Image Whitelist', () => {
  assert.ok(
    rulesText.includes("request.resource.contentType.matches('image/(webp|png|jpeg)')"),
    'Must restrict uploads exclusively to allowed image MIME types'
  );
});

test('Storage Rules: Slot File Pattern Whitelist', () => {
  const slotPatternMatch = rulesText.match(/slotFile\.matches\('(.*?)'\)/);
  assert.ok(slotPatternMatch, 'Must validate slotFile name against regex pattern');
  const regex = new RegExp(slotPatternMatch[1]);

  // Valid slot files
  assert.ok(regex.test('portrait.webp'), 'portrait.webp must be valid');
  assert.ok(regex.test('token.webp'), 'token.webp must be valid');
  assert.ok(regex.test('standee.webp'), 'standee.webp must be valid');
  assert.ok(regex.test('gallery_0.webp'), 'gallery_0.webp must be valid');
  assert.ok(regex.test('gallery_3.webp'), 'gallery_3.webp must be valid');
  assert.ok(regex.test('token.png'), 'token.png must be valid');

  // Invalid / disallowed file names
  assert.strictEqual(regex.test('malicious.exe'), false, 'executable must be rejected');
  assert.strictEqual(regex.test('script.js'), false, 'javascript file must be rejected');
  assert.strictEqual(regex.test('unauthorized_slot.webp'), false, 'arbitrary slot name must be rejected');
  assert.strictEqual(regex.test('../escape.webp'), false, 'path traversal must be rejected');
});

test('Storage Rules: Catch-All Default Deny', () => {
  assert.ok(
    rulesText.includes('match /{allPaths=**} {\n      allow read, write: if false;\n    }'),
    'Must include explicit catch-all deny rule for any unspecified path'
  );
});

test('Storage Rules: 3D Models (models_3d) Path, Auth, Ownership & Delete Policy', () => {
  const modelsBlockMatch = rulesText.match(
    /match \/users\/\{userId\}\/ade\/models_3d\/\{fileName\} \{([\s\S]*?)\n    \}/
  );
  assert.ok(modelsBlockMatch, 'Must define owner-scoped models_3d match block');
  const modelsBlock = modelsBlockMatch[1];

  assert.ok(
    modelsBlock.includes('allow get: if request.auth != null;'),
    'Direct fetch must require authentication'
  );
  assert.ok(
    modelsBlock.includes('allow list: if request.auth != null && request.auth.uid == userId;'),
    'Listing must be restricted to directory owner'
  );
  assert.ok(
    modelsBlock.includes('allow create, update: if request.auth != null') &&
      modelsBlock.includes('request.auth.uid == userId') &&
      modelsBlock.includes('request.resource != null'),
    'Unified create/update rule must enforce ownership and non-null resource'
  );
  assert.ok(
    modelsBlock.includes('allow delete: if request.auth != null && request.auth.uid == userId;'),
    'Delete must be restricted to directory owner'
  );
});

test('Storage Rules: 3D Models 25 MB Size Cap & MIME Whitelist', () => {
  const modelsBlockMatch = rulesText.match(
    /match \/users\/\{userId\}\/ade\/models_3d\/\{fileName\} \{([\s\S]*?)\n    \}/
  );
  assert.ok(modelsBlockMatch, 'Must find models_3d block');
  const modelsBlock = modelsBlockMatch[1];

  assert.ok(
    modelsBlock.includes('request.resource.size <= 25 * 1024 * 1024'),
    'Must enforce 25 MB max payload size for binary .glb uploads'
  );

  const mimeMatch = modelsBlock.match(/request\.resource\.contentType\.matches\('(.*?)'\)/);
  assert.ok(mimeMatch, 'Must restrict contentType via regex');
  const mimeRegex = new RegExp(`^(?:${mimeMatch[1]})$`);

  assert.ok(mimeRegex.test('model/gltf-binary'), 'model/gltf-binary must be allowed');
  assert.ok(mimeRegex.test('application/octet-stream'), 'application/octet-stream must be allowed');
  assert.strictEqual(mimeRegex.test('text/html'), false, 'text/html must be rejected');
  assert.strictEqual(mimeRegex.test('application/javascript'), false, 'application/javascript must be rejected');
  assert.strictEqual(mimeRegex.test('image/svg+xml'), false, 'image/svg+xml must be rejected');
});

test('Storage Rules: 3D Models .glb Filename Regex & Traversal Rejection', () => {
  const modelsBlockMatch = rulesText.match(
    /match \/users\/\{userId\}\/ade\/models_3d\/\{fileName\} \{([\s\S]*?)\n    \}/
  );
  assert.ok(modelsBlockMatch, 'Must find models_3d block');
  const modelsBlock = modelsBlockMatch[1];

  assert.ok(
    modelsBlock.includes("!fileName.matches('.*\\\\.\\\\..*')"),
    'Must explicitly reject double-dot path traversal'
  );
  const filePatternMatch = modelsBlock.match(/fileName\.matches\('(\^.*?)'\)/);
  assert.ok(filePatternMatch, 'Must validate fileName against strict anchored regex');
  const regex = new RegExp(filePatternMatch[1]);
  const traversalRegex = new RegExp('.*\\.\\..*');
  const isAllowed = (name) => !traversalRegex.test(name) && regex.test(name);

  assert.ok(isAllowed('op_kestrel_m2a1b.glb'), 'op_kestrel_m2a1b.glb must be allowed');
  assert.ok(isAllowed('hero-v2.1.glb'), 'hero-v2.1.glb must be allowed');

  assert.strictEqual(isAllowed('scene.gltf'), false, 'loose .gltf must be rejected');
  assert.strictEqual(isAllowed('payload.exe'), false, 'executable must be rejected');
  assert.strictEqual(isAllowed('script.js'), false, 'javascript must be rejected');
  assert.strictEqual(isAllowed('../escape.glb'), false, 'path traversal must be rejected');
  assert.strictEqual(isAllowed('a..b.glb'), false, 'double dot must be rejected');
  assert.strictEqual(isAllowed('.hidden.glb'), false, 'leading dot must be rejected');
  assert.strictEqual(isAllowed(`${'a'.repeat(122)}.glb`), false, 'overly long filename (>125 chars) must be rejected');
});
