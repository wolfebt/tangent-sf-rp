import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  PHASE2_CANONICAL_TARGETS,
  unescapeGdocMarkdown,
  parsePipeTable,
  chunkLargePipeTable,
  parseMarkdownAst,
  emitPlaneAChunks,
} from '../../scripts/stage2_parseEntities.mjs';
import { classifyCompendiumDoc, extractQueueIdFromMarkdown } from '../../scripts/stage1_exportDrive.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '../..');

test('Phase 2 SSOT v6.309 Manifest, Schemas & Stage 2 Compiler Suite', async (t) => {
  await t.test('1. Vendored Q-300..Q-304 Draft 2020-12 schemas & bastionSchemasV6.json are valid and complete', () => {
    const schemaFiles = [
      'operatorCharacter.schema.json',
      'equipmentAndWeaponry.schema.json',
      'mechaAndAutomata.schema.json',
      'architectureAndBase.schema.json',
      'planetarySystem.schema.json',
    ];
    for (const file of schemaFiles) {
      const fullPath = path.join(projectRoot, 'src', 'schemas', file);
      assert.ok(fs.existsSync(fullPath), `Missing schema file: ${file}`);
      const parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
      assert.equal(parsed.$schema, 'https://json-schema.org/draft/2020-12/schema');
      assert.ok(Array.isArray(parsed.required) && parsed.required.length > 0);
    }

    const bundlePath = path.join(projectRoot, 'src', 'schemas', 'bastionSchemasV6.json');
    assert.ok(fs.existsSync(bundlePath));
    const bundle = JSON.parse(fs.readFileSync(bundlePath, 'utf8'));
    assert.deepEqual(Object.keys(bundle).sort(), [
      'ArchitectureAndBase',
      'EquipmentAndWeaponry',
      'MechaAndAutomata',
      'OperatorCharacter',
      'PlanetarySystem',
    ]);
  });

  await t.test('2. scripts/compendiumManifest.json covers all 309 active docs (Q-001..Q-308 + 00.03) with epistemic routing', () => {
    const manifestPath = path.join(projectRoot, 'scripts', 'compendiumManifest.json');
    assert.ok(fs.existsSync(manifestPath), 'scripts/compendiumManifest.json must exist');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

    assert.equal(manifest.ssot_version, '6.309');
    assert.equal(manifest.total_active_docs, 309);
    assert.equal(manifest.docs.length, 309);

    const expectedQueueIds = new Set(['00.03']);
    for (let i = 1; i <= 308; i++) {
      expectedQueueIds.add(`Q-${String(i).padStart(3, '0')}`);
    }
    const actualQueueIds = new Set(manifest.docs.map((d) => d.queue_id));
    assert.equal(actualQueueIds.size, 309);
    for (const q of expectedQueueIds) {
      assert.ok(actualQueueIds.has(q), `Missing Queue ID ${q} in manifest`);
    }

    const ledgerHit = manifest.docs.find((d) => /00\.98|00\.99/.test(d.name));
    assert.equal(ledgerHit, undefined, 'Governance ledgers 00.98/00.99 must never enter active manifest');

    const mechaForge = classifyCompendiumDoc(
      'architect/technology/mecha/99.Tech.Mecha.ForgeProtocol',
      '99.Tech.Mecha.ForgeProtocol'
    );
    assert.equal(mechaForge.plane_a_visibility, 'public');

    const gmGuidelines = classifyCompendiumDoc('architect/00.00 GM GUIDELINES', '00.00 GM GUIDELINES');
    assert.equal(gmGuidelines.plane_a_visibility, 'architect');
  });

  await t.test('3. Stage 2 Google Docs Markdown unescaping, pipe-table header-repeat chunking & Architect Notes isolation', () => {
    const escaped = '# **Test \\- Header**\n* **Queue ID:** `Q-104` \\| Kizen\\&apos;s Gear \\+10';
    const clean = unescapeGdocMarkdown(escaped);
    assert.ok(clean.includes("Kizen's Gear +10"));
    assert.equal(extractQueueIdFromMarkdown(escaped, 'TestDoc', 'gdoc_1'), 'Q-104');

    // Oversized pipe table (>4,000 chars) chunks into <=25-row chunks repeating header + separator
    const header = '| Name | Description |';
    const sep = '| :--- | :--- |';
    const rows = Array.from({ length: 40 }, (_, i) => `| Row ${i + 1} | ${'X'.repeat(120)} |`);
    const chunks = chunkLargePipeTable(header, sep, rows, 4000, 25);
    assert.ok(chunks.length >= 2);
    for (const c of chunks) {
      assert.ok(c.startsWith(`${header}\n${sep}\n`), 'Every table sub-chunk must repeat Markdown header');
      assert.ok(c.split('\n').length <= 27, 'Header + sep + max 25 data rows');
    }

    // Plane A splits [Architect Notes] into sibling -note chunk with visibility: architect
    const sampleDocMd = [
      '# **99.Tech.Mecha.ForgeProtocol**',
      '',
      '## **Usable Mount Formula**',
      'Effective Mounts = 5 * Scale Multiplier split across Class A and Class B.',
      '',
      '## **[Architect Notes & Railguards]**',
      'Secret GM ambush hook when hull breaches.',
    ].join('\n');

    const docMeta = {
      queue_id: 'Q-295',
      gdoc_id: 'gdoc_test_mecha',
      name: '99.Tech.Mecha.ForgeProtocol',
      canonical_path: 'architect/technology/mecha/99.Tech.Mecha.ForgeProtocol',
      volume: 'architect',
      plane_a_category: 'technology-forge',
      plane_a_visibility: 'public',
      plane_b_datasets: ['mecha'],
    };

    const emitted = emitPlaneAChunks(docMeta, sampleDocMd);
    const pubChunk = emitted.find((c) => c.title.includes('Usable Mount Formula'));
    const secChunk = emitted.find((c) => c.title.includes('Architect Notes'));
    assert.ok(pubChunk && pubChunk.visibility === 'public');
    assert.ok(pubChunk.id.startsWith('mech-'), 'Formula chunk must receive mech-* ID prefix');
    assert.ok(secChunk && secChunk.visibility === 'architect');
    assert.ok(secChunk.id.endsWith('-note'), 'Architect note chunk must carry -note suffix');

    const parsedTbl = parsePipeTable([header, sep, '| Test | Value |']);
    assert.equal(parsedTbl.rows.length, 1);
    assert.equal(parsedTbl.rows[0].record.Name, 'Test');
    const ast = parseMarkdownAst(sampleDocMd);
    assert.ok(ast.sections.length >= 3);
  });

  await t.test('4. Staged build/codex_staging/compile_summary.json meets all 12 Phase 2 canonical counts (if staged)', () => {
    const summaryPath = path.join(projectRoot, 'build', 'codex_staging', 'compile_summary.json');
    if (!fs.existsSync(summaryPath)) {
      return;
    }
    const summary = JSON.parse(fs.readFileSync(summaryPath, 'utf8'));
    assert.equal(summary.totalDocs, 309);
    assert.equal(summary.allTargetsMatched, true);
    for (const [key, expected] of Object.entries(PHASE2_CANONICAL_TARGETS)) {
      assert.equal(
        summary.planeBCounts[key],
        expected,
        `Expected ${key} === ${expected}, got ${summary.planeBCounts[key]}`
      );
    }
  });
});
