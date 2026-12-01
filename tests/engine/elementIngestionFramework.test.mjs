import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  ELEMENT_TYPES,
  ELEMENT_SCHEMAS
} from '../../src/pages/Foundry/ElementForge/elementSchemas.js';
import {
  getAllElementFrameworks,
  getElementFramework,
  generateElementMarkdownTemplate,
  generateElementAimeJsonTemplate,
  generateCompleteFrameworkMarkdown
} from '../../src/services/elementIngestionFramework.js';
import {
  parseElementMarkdown,
  exportElementToMarkdown,
  validateElementAgainstSchema
} from '../../src/services/elementIngestionService.js';
import { parseAimeAssetFile } from '../../src/services/aimeAssetFileService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..', '..');
const workspaceRoot = path.resolve(repoRoot, '..');

describe('ADE Element Ingestion Framework (All 17 Canonical Types)', () => {
  test('covers all 17 canonical ELEMENT_TYPES with full purpose, boundaries, and schema parity', () => {
    const frameworks = getAllElementFrameworks();
    assert.equal(frameworks.length, ELEMENT_TYPES.length);
    assert.equal(frameworks.length, 17);

    for (const type of ELEMENT_TYPES) {
      const fw = getElementFramework(type);
      assert.equal(fw.type, type);
      assert.ok(fw.purpose && fw.purpose.length > 20, `${type} missing purpose`);
      assert.ok(fw.whenToUse && fw.whenToUse.length > 10, `${type} missing whenToUse`);
      assert.ok(fw.whenNotToUse && fw.whenNotToUse.length > 10, `${type} missing whenNotToUse`);
      assert.ok(fw.fileExtension.startsWith('.'), `${type} missing fileExtension`);
      assert.ok(Array.isArray(fw.integrations) && fw.integrations.length > 0, `${type} missing integrations`);

      const schema = ELEMENT_SCHEMAS[type];
      assert.equal(fw.fields.length, schema.length, `${type} field count mismatch`);
      for (const f of fw.fields) {
        assert.ok(f.formatRule && f.formatRule.length > 0, `${type}.${f.key} missing formatRule`);
        assert.ok(f.purpose && f.purpose.length > 0, `${type}.${f.key} missing purpose`);
      }
    }
  });

  test('every one of the 17 canonical types round-trips losslessly through Markdown ingestion and export', () => {
    for (const type of ELEMENT_TYPES) {
      const md = generateElementMarkdownTemplate(type, {
        includeSampleValues: true,
        includeSharedLorebook: true,
        includeGuidanceJson: true
      });

      const parsed = parseElementMarkdown(md, `${type.toLowerCase().replace(/\s+/g, '-')}.md`);
      assert.equal(parsed.type, type, `Expected parsed.type to equal ${type}`);
      assert.ok(parsed.name && !parsed.name.startsWith('Untitled'), `${type} failed to extract name`);
      assert.ok(parsed.content && parsed.content.length > 10, `${type} failed to extract narrative prose`);

      const validation = validateElementAgainstSchema(parsed);
      assert.equal(validation.valid, true, `${type} validation failed: ${validation.missingRequired.join(', ')}`);
      assert.equal(
        validation.completenessScore,
        100,
        `${type} completenessScore was ${validation.completenessScore}% (${validation.fieldCount}/${validation.totalSchemaFields})`
      );

      // Verify every schema field key is populated
      for (const schemaField of ELEMENT_SCHEMAS[type]) {
        const val = parsed.fields[schemaField.key];
        assert.ok(
          val !== undefined && val !== null && String(val).trim() !== '',
          `${type} missing parsed field "${schemaField.key}" (label "${schemaField.label}")`
        );
      }

      // Re-export and re-parse
      const reExported = exportElementToMarkdown(parsed);
      const reParsed = parseElementMarkdown(reExported, `${type.toLowerCase().replace(/\s+/g, '-')}.roundtrip.md`);
      assert.equal(reParsed.type, type, `${type} round-trip type mismatch`);
      assert.equal(reParsed.name, parsed.name, `${type} round-trip name mismatch`);
      for (const schemaField of ELEMENT_SCHEMAS[type]) {
        assert.equal(
          reParsed.fields[schemaField.key],
          parsed.fields[schemaField.key],
          `${type} round-trip mismatch on field "${schemaField.key}"`
        );
      }
    }
  });

  test('detects exact canonical type for all 17 types even when YAML frontmatter is stripped', () => {
    for (const type of ELEMENT_TYPES) {
      const fullMd = generateElementMarkdownTemplate(type, { includeSampleValues: true });
      const bodyWithoutFrontmatter = fullMd.replace(/^---\n[\s\S]*?\n---\n*/, '');
      const parsed = parseElementMarkdown(bodyWithoutFrontmatter, 'anonymous-element.md');
      assert.equal(
        parsed.type,
        type,
        `Headerless/frontmatter-free detection misclassified ${type} as ${parsed.type}`
      );
    }
  });

  test('every one of the 17 canonical types parses cleanly through Portable AIME JSON ingestion', () => {
    for (const type of ELEMENT_TYPES) {
      const jsonObj = generateElementAimeJsonTemplate(type, { includeSampleValues: true });
      const parsed = parseAimeAssetFile(JSON.stringify(jsonObj), `test${jsonObj.fileExtension}`);
      assert.equal(parsed.type, type, `JSON parse type mismatch for ${type}`);
      assert.equal(parsed.dbmSyncStatus, 'standalone');
      for (const schemaField of ELEMENT_SCHEMAS[type]) {
        assert.ok(
          parsed.fields[schemaField.key] !== undefined && parsed.fields[schemaField.key] !== '',
          `JSON parse missing trait "${schemaField.key}" on ${type}`
        );
      }
    }
  });

  test('preserves multi-line bullet field values without truncation', () => {
    const md = `# **Scene Development Fields**

## INT. AIRLOCK 7 - NIGHT

### **Tactical & Beats**

* **Tactical Scene Beats:** 1. Breach outer hatch
2. Neutralize patrol drones
3. Extract telemetry core
* **Architect Read-Aloud Narration:** Cold vapor floods the deck as red warning strobes pulse.
`;
    const parsed = parseElementMarkdown(md, 'scene-airlock.md');
    assert.equal(parsed.type, 'Scene');
    assert.equal(
      parsed.fields.sceneBeats,
      '1. Breach outer hatch\n2. Neutralize patrol drones\n3. Extract telemetry core'
    );
    assert.equal(
      parsed.fields.readAloud,
      'Cold vapor floods the deck as red warning strobes pulse.'
    );
  });

  test('generated docs/ADE_ELEMENT_INGESTION_FRAMEWORK.md and root ELEMENTS.md are synchronized and plain-text', () => {
    const generated = generateCompleteFrameworkMarkdown();
    assert.equal(generated.includes('$$'), false);

    const repoDocPath = path.join(repoRoot, 'docs', 'ADE_ELEMENT_INGESTION_FRAMEWORK.md');
    const rootDocPath = path.join(workspaceRoot, 'ELEMENTS.md');

    assert.equal(fs.existsSync(repoDocPath), true, 'Missing docs/ADE_ELEMENT_INGESTION_FRAMEWORK.md');
    assert.equal(fs.existsSync(rootDocPath), true, 'Missing root ELEMENTS.md');

    const repoDoc = fs.readFileSync(repoDocPath, 'utf8');
    const rootDoc = fs.readFileSync(rootDocPath, 'utf8');

    assert.equal(repoDoc, generated);
    assert.equal(rootDoc, generated);

    for (const type of ELEMENT_TYPES) {
      assert.ok(repoDoc.includes(type), `Framework doc missing type ${type}`);
    }
  });
});
