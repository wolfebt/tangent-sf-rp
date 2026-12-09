import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  buildCrossLinkIndex,
  sanitizeStagedProse,
  hydrateCrossLinksInText,
  resolveEntityReferenceList,
} from '../../scripts/stage3_validateAndLink.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '../..');

test('Phase 3 SSOT v6.309 Cross-Link Hydration & Strict Q-305 Staging Audit Suite', async (t) => {
  await t.test('1. buildCrossLinkIndex & hydrateCrossLinksInText rewrite active links, repair typo IDs, and classify ledgers/archives', () => {
    const manifestDocs = [
      {
        queue_id: 'Q-001',
        gdoc_id: '1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM',
        name: '00.02 BASTION CORE FORMULAS & ERRATA ENGINE',
        canonical_path: '00.02 BASTION CORE FORMULAS & ERRATA ENGINE',
        volume: 'root',
        plane_a_visibility: 'public',
      },
      {
        queue_id: 'Q-104',
        gdoc_id: '11sD2GQuVq9YRbZ-M776h516Fq55-CjzrbgEcGEngB7Q',
        name: '1.03.Kannid.Lupan',
        canonical_path: 'operator/species/kannid/1.03.Kannid.Lupan',
        volume: 'operator',
        plane_a_visibility: 'public',
      },
      {
        queue_id: 'Q-160',
        gdoc_id: '1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGwY',
        name: '1.05 ORIGINS',
        canonical_path: 'operator/1.05 ORIGINS',
        volume: 'operator',
        plane_a_visibility: 'public',
      },
    ];

    const planeBDatasets = {
      species: [
        {
          id: 'species_1_03_kannid_lupan',
          name: 'LUPAN (LUPINE PACK FOLK)',
          source_gdoc_id: '11sD2GQuVq9YRbZ-M776h516Fq55-CjzrbgEcGEngB7Q',
          queue_id: 'Q-104',
        },
      ],
      features: [
        {
          id: 'feat_precision_strike',
          name: 'Precision Strike',
          queue_id: 'Q-210',
        },
      ],
      skills: [
        {
          id: 'skill_alertness',
          name: 'Alertness',
          queue_id: 'Q-195',
        },
      ],
    };

    const linkIndex = buildCrossLinkIndex(manifestDocs, planeBDatasets);
    assert.equal(linkIndex.duplicateIds.length, 0);
    assert.equal(linkIndex.totalDocsIndexed, 3);

    const sampleMarkdown = [
      'See [Lupan](https://docs.google.com/document/d/11sD2GQuVq9YRbZ-M776h516Fq55-CjzrbgEcGEngB7Q/edit)',
      'and [00.02 Core](https://docs.google.com/document/d/1rySPGqzoX-sKNzDlXOXPdEvBDFxwM1xDzXYxw8NKaoM/edit)',
      'plus truncated [1.05 ORIGINS](https://docs.google.com/document/d/1CxQeyI45PA0vQwKumNbuXvg8U1TM-sL7W8xQCcMwGw/edit)',
      'audited in [00.98](https://docs.google.com/document/d/1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk/edit)',
      'from Source B [1.04 FACTION - DYNASTY](https://docs.google.com/document/d/1IsPWkJUfp9wFVNxUnwgZayBwJ-43bI9WFohc_f_By5U/edit).',
    ].join('\n');

    const { hydratedText, crossLinks, stats } = hydrateCrossLinksInText(sampleMarkdown, linkIndex, 'test-chunk');
    assert.ok(hydratedText.includes('[Lupan](/codex/species/species_1_03_kannid_lupan)'));
    assert.ok(hydratedText.includes('[00.02 Core](/compendium/q-001)'));
    assert.ok(hydratedText.includes('[1.05 ORIGINS](/compendium/q-160)'));
    assert.ok(hydratedText.includes('[00.98](/compendium/00.98)'));
    assert.equal(stats.resolvedByGdocId, 2);
    assert.equal(stats.resolvedByLabelFallback, 1);
    assert.equal(stats.governanceLedgerLinks, 1);
    assert.equal(stats.externalArchiveLinks, 1);
    assert.equal(stats.brokenActiveLinks.length, 0);
    assert.ok(crossLinks.length >= 4);

    const refList = resolveEntityReferenceList(['Precision Strike', 'Alertness'], linkIndex);
    assert.equal(refList.length, 2);
    assert.equal(refList[0].codex_route, '/codex/features/feat_precision_strike');
  });

  await t.test('2. sanitizeStagedProse enforces HI-FI INK and preserves negative prompt exclusions', () => {
    const raw = [
      'Visual Matrix: CRISP Token Matrix — Photorealistic Cinematic Art, 8k raw imagery, chiaroscuro, +$2 Equipment Bonus.',
      'RENDERING: 8k resolution, volumetric form. NEGATIVE PROMPT: cartoon, waxy texture, doll-like, 8k, 16k.',
    ].join('\n');

    const { text, normalizations } = sanitizeStagedProse(raw);
    assert.ok(normalizations >= 3);
    assert.ok(text.includes('HI-FI INK Token Matrix'));
    assert.ok(text.includes('High-definition digital ink, lineless graphic novel aesthetic'));
    assert.ok(text.includes('HI-FI INK graphic novel art'));
    assert.ok(text.includes('high-definition digital ink'));
    assert.ok(text.includes('+2 Equipment Bonus'));
    assert.ok(!text.includes('CRISP'));
    assert.ok(text.includes('doll-like, 8k, 16k.'), 'Negative prompt exclusions must stay preserved');
  });

  await t.test('3. Staged build/codex_staging passes strict Q-305 validator with 0 violations and 0 broken active links (if present)', () => {
    const stagingDir = path.join(projectRoot, 'build', 'codex_staging');
    const reportPath = path.join(stagingDir, 'stage3_audit_report.json');
    if (!fs.existsSync(reportPath)) {
      return;
    }

    const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
    assert.equal(report.brokenActiveLinksCount, 0);
    assert.equal(report.duplicateIdsCount, 0);
    assert.ok(report.resolvedByGdocId > 20000);

    const validatorPath = path.join(projectRoot, 'scripts', 'bastion_validator.py');
    const pyCmd = process.platform === 'win32' ? 'python' : 'python3';
    const out = execFileSync(pyCmd, [validatorPath, '--strict', stagingDir], {
      encoding: 'utf8',
      windowsHide: true,
    });
    assert.ok(out.includes('0 violations found'), `Expected 0 violations, got: ${out}`);
  });
});
