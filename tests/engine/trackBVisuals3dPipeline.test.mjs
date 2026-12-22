/**
 * @file trackBVisuals3dPipeline.test.mjs
 * @description Track B unit tests covering 5-view character turnarounds, legacy `side` migration,
 * close-up detail lists, Tri-Modal HI-FI presets, 3D pipeline linker metadata, readiness computation,
 * and Persona Folio `forge3dBriefService` extraction (tech-level, meta-level, char-height).
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHARACTER_VISUAL_SLOT_IDS,
  PIPELINE_3D_STATUS_OPTIONS,
  getVisualSlotsForAsset,
  normalizeAssetVisuals,
  buildAssetVisualPrompt,
  buildSlotConceptPrompt,
  buildCloseupConceptPrompt,
  computeConceptReadiness,
  resolve3dAssetForAnyEntity
} from '../../src/services/assetVisualsSchema.js';
import {
  build3dForgeBrief,
  parseHeightToMeters,
  resolve3dAssetForPersona
} from '../../src/services/forge3dBriefService.js';

const FORBIDDEN = [/\b1?d20\b/i, /\bDexterity\b/i, /\bConstitution\b/i, /\bDC\s+\d+/i];

function assertClean(value) {
  const text = typeof value === 'string' ? value : JSON.stringify(value);
  for (const rx of FORBIDDEN) {
    assert.equal(rx.test(text), false, `Forbidden legacy pattern ${rx} found in: ${text.slice(0, 220)}`);
  }
}

test('character_species has 5 orthographic turnaround slots and migrates legacy side -> side_left', () => {
  const profile = getVisualSlotsForAsset('Persona');
  assert.deepEqual(profile.slots.map((s) => s.id), [...CHARACTER_VISUAL_SLOT_IDS]);

  const normalized = normalizeAssetVisuals(
    {
      conceptImages: {
        front: 'https://cdn.example.com/front.webp',
        side: { url: 'https://cdn.example.com/legacy_side.webp', byteSize: 42000 }
      }
    },
    'Persona'
  );

  assert.equal(normalized.stylePreset, 'hifi_ink');
  assert.equal(normalized.conceptImages.front.url, 'https://cdn.example.com/front.webp');
  assert.equal(normalized.conceptImages.side_left.url, 'https://cdn.example.com/legacy_side.webp');
  assert.equal(normalized.conceptImages.side_left.byteSize, 42000);
  assert.equal(normalized.conceptImages.side_right.url, '');
});

test('normalizeAssetVisuals preserves all 3 Tri-Modal HI-FI presets, closeups, and 3D pipeline fields', () => {
  for (const preset of ['hifi_ink', 'hifi_sketch', 'hifi_chroma']) {
    const out = normalizeAssetVisuals({ stylePreset: preset }, 'Persona');
    assert.equal(out.stylePreset, preset);
  }

  const out = normalizeAssetVisuals(
    {
      stylePreset: 'unknown_style',
      closeups: [
        { id: 'cu_face', label: 'Face & Optics', url: 'https://cdn.example.com/face.webp', prompt: 'Dexterity DC 14 optic', byteSize: 18500 },
        null
      ],
      model3d: {
        pipelineStatus: 'in_modeling',
        assetId: 'op_kestrel',
        glbUrl: '',
        sourceBlendPath: 'assets/3d/characters/op_kestrel.blend',
        unityFbxPath: 'Assets/_Tangent/Art/Characters/op_kestrel.fbx',
        unityPrefabPath: 'Assets/_Tangent/Prefabs/Characters/op_kestrel.prefab',
        rigProfile: 'Synthetic',
        scaleMeters: 1.88,
        lod0Triangles: 22400,
        pipelineNotes: 'Needs Constitution DC 12 visor shader pass'
      }
    },
    'Persona'
  );

  assert.equal(out.stylePreset, 'hifi_ink');
  assert.equal(out.closeups.length, 1);
  assert.equal(out.closeups[0].id, 'cu_face');
  assert.equal(out.closeups[0].byteSize, 18500);
  assertClean(out.closeups[0].prompt);

  assert.ok(PIPELINE_3D_STATUS_OPTIONS.some((o) => o.id === 'in_modeling'));
  assert.equal(out.model3d.pipelineStatus, 'in_modeling');
  assert.equal(out.model3d.sourceBlendPath, 'assets/3d/characters/op_kestrel.blend');
  assert.equal(out.model3d.unityPrefabPath, 'Assets/_Tangent/Prefabs/Characters/op_kestrel.prefab');
  assert.equal(out.model3d.rigProfile, 'Synthetic');
  assert.equal(out.model3d.scaleMeters, 1.88);
  assertClean(out.model3d.pipelineNotes);
});

test('buildCloseupConceptPrompt sanitizes LAW-62 terminology', () => {
  const prompt = buildCloseupConceptPrompt({
    basePrompt: 'Orbital breacher with 1d20 Constitution check',
    closeupLabel: 'Left Cybernetic Arm (DC 16)',
    categoryKey: 'Persona',
    styleId: 'hifi_ink'
  });
  assert.ok(prompt.includes('Macro Close-Up'));
  assert.ok(prompt.includes('Left Cybernetic Arm'));
  assertClean(prompt);
});

test('computeConceptReadiness tracks turnaround completion, close-ups, and pipeline paths', () => {
  const readiness = computeConceptReadiness(
    {
      conceptImages: {
        front: { url: 'https://cdn.example.com/f.webp' },
        back: { url: 'https://cdn.example.com/b.webp' },
        side_left: { url: 'https://cdn.example.com/l.webp' }
      },
      closeups: [
        { id: 'c1', label: 'Face', url: 'https://cdn.example.com/c1.webp' },
        { id: 'c2', label: 'Empty', url: '' }
      ],
      model3d: {
        sourceBlendPath: 'assets/3d/op_test.blend'
      }
    },
    'Persona'
  );

  assert.equal(readiness.filledTurnaroundCount, 3);
  assert.equal(readiness.totalTurnaroundCount, 5);
  assert.equal(readiness.closeupCount, 1);
  assert.equal(readiness.percent, 60);
  assert.equal(readiness.hasGlb, false);
  assert.equal(readiness.hasPipelinePaths, true);
  assert.deepEqual(readiness.missingLabels, ['SIDE R', 'FACE']);
});

test('resolve3dAssetForPersona resolves media.visuals.model3d.glbUrl and assetId', () => {
  const explicit = resolve3dAssetForPersona(
    { media: { visuals: { model3d: { glbUrl: 'https://cdn.example.com/kestrel.glb' } } } },
    { entries: [] }
  );
  assert.equal(explicit.matched, true);
  assert.equal(explicit.matchType, 'explicit');
  assert.equal(explicit.glbUrl, 'https://cdn.example.com/kestrel.glb');

  const manifest = {
    entries: [
      { assetId: 'op_kestrel_v2', canonicalId: 'folio:kestrel', webGlbUrl: '/models-3d/op_kestrel_v2.glb' }
    ]
  };
  const byAssetId = resolve3dAssetForAnyEntity(
    {
      sourceSystem: 'PersonaFolio',
      categoryKey: 'Persona',
      record: { 'character-doc-id': 'other_doc', media: { visuals: { model3d: { assetId: 'op_kestrel_v2' } } } },
      manifest
    }
  );
  assert.equal(byAssetId.matched, true);
  assert.equal(byAssetId.matchType, 'exact');
  assert.equal(byAssetId.glbUrl, '/models-3d/op_kestrel_v2.glb');
});

test('parseHeightToMeters and build3dForgeBrief read Persona Folio hyphenated fields & closeups', () => {
  assert.equal(parseHeightToMeters(`6'2"`), 1.88);
  assert.equal(parseHeightToMeters('185 cm'), 1.85);
  assert.equal(parseHeightToMeters('1.92 m'), 1.92);
  assert.equal(parseHeightToMeters(''), null);

  const brief = build3dForgeBrief({
    sourceSystem: 'PersonaFolio',
    categoryKey: 'Persona',
    record: {
      'character-doc-id': 'doc_kestrel',
      'char-name': 'Kestrel',
      'char-species': 'Human',
      'char-height': `6'2"`,
      'tech-level': 6,
      'meta-level': 3,
      media: {
        visuals: {
          stylePreset: 'hifi_ink',
          conceptImages: {
            front: { url: 'https://cdn.example.com/front.webp' },
            side_left: { url: 'https://cdn.example.com/left.webp' },
            side_right: { url: 'https://cdn.example.com/right.webp' }
          },
          closeups: [
            { id: 'cu_1', label: 'Cybernetic Eye', url: 'https://cdn.example.com/eye.webp' }
          ],
          model3d: {
            pipelineStatus: 'rigged',
            sourceBlendPath: 'assets/3d/op_kestrel.blend',
            unityPrefabPath: 'Assets/_Tangent/Prefabs/op_kestrel.prefab'
          }
        }
      }
    }
  });

  assert.equal(brief.techLevel, 6);
  assert.equal(brief.metaLevel, 3);
  assert.equal(brief.dimensionsMeters.height, 1.88);
  assert.equal(brief.visualSpec.stylePreset, 'hifi_ink');
  assert.ok(brief.visualSpec.turnaroundPromptHiFiInk.length > 30);
  assert.equal(brief.visualSpec.conceptSlots.side_left.url, 'https://cdn.example.com/left.webp');
  assert.equal(brief.visualSpec.conceptSlots.side_right.url, 'https://cdn.example.com/right.webp');
  assert.equal(brief.visualSpec.closeups.length, 1);
  assert.equal(brief.visualSpec.closeups[0].label, 'Cybernetic Eye');
  assert.equal(brief.visualSpec.pipelineLink.pipelineStatus, 'rigged');
  assert.equal(brief.visualSpec.pipelineLink.sourceBlendPath, 'assets/3d/op_kestrel.blend');
  assertClean(brief);
});

test('character turnaround prompt grounds baseline humans and strips LLM meta-guidance', () => {
  const qaRecord = {
    'char-name': 'QA Test Operator',
    'char-species': 'Humans (Base)',
    'tech-level': 3,
    'meta-level': 3
  };
  const basePrompt = buildAssetVisualPrompt({
    sourceSystem: 'PersonaFolio',
    categoryKey: 'Persona',
    record: qaRecord,
    styleId: 'hifi_ink'
  });
  const backPrompt = buildSlotConceptPrompt({
    basePrompt,
    slotId: 'back',
    categoryKey: 'Persona',
    record: qaRecord,
    styleId: 'hifi_ink'
  });

  // Positive grounding
  assert.match(backPrompt, /anatomically baseline human/i);
  assert.match(backPrompt, /two arms, two legs/i);
  assert.match(backPrompt, /normal human face/i);
  assert.match(backPrompt, /even neutral studio lighting/i);
  assert.match(backPrompt, /clean flat light-neutral turnaround backdrop/i);

  // Forbidden hallucinations & LLM meta-instruction leaks
  for (const banned of [
    'Character / Species Turnaround',
    'lowercase void black',
    'zero Earth/brand',
    'showing spine',
    'volumetric fog',
    'TL 3 | ML 3',
    'pure black merged shadows'
  ]) {
    assert.equal(
      backPrompt.toLowerCase().includes(banned.toLowerCase()),
      false,
      `Prompt should not contain "${banned}": ${backPrompt}`
    );
  }

  // Negative/avoid guardrails
  assert.match(backPrompt, /Avoid:/i);
  assert.match(backPrompt, /alien features/i);
  assert.match(backPrompt, /extra arms/i);
  assert.match(backPrompt, /tail/i);
  assert.match(backPrompt, /respirator mask/i);
  assert.match(backPrompt, /unrequested cybernetics/i);
  assertClean(backPrompt);
});

test('character prompt incorporates appearance, attire, equipped gear (skipping stowed), and augmentations', () => {
  const richRecord = {
    'char-name': 'Kestrel',
    'char-species': 'Humans (Base)',
    'char-gender': 'Female',
    'char-age': '29',
    'char-occu': 'Recon Specialist',
    appearance: 'Short dark cropped hair, angular jaw, light scar over left brow',
    clothing: 'Weathered olive utility jacket over charcoal knit shirt and cargo trousers',
    armors: [
      { name: 'Light Ballistic Vest', stowed: false },
      { name: 'Heavy Space Suit', stowed: true }
    ],
    weapons: [
      { name: 'Compact Sidearm', stowed: false },
      { name: 'Stored Sniper Rifle', stowed: true }
    ],
    augmentations: [{ name: 'Subdermal Comm Link' }],
    'tech-level': 3
  };
  const prompt = buildAssetVisualPrompt({
    sourceSystem: 'PersonaFolio',
    categoryKey: 'Persona',
    record: richRecord,
    styleId: 'hifi_ink'
  });
  const backPrompt = buildSlotConceptPrompt({
    basePrompt: prompt,
    slotId: 'back',
    categoryKey: 'Persona',
    record: richRecord,
    styleId: 'hifi_ink'
  });

  assert.match(prompt, /Female/);
  assert.match(prompt, /age 29/);
  assert.match(prompt, /Recon Specialist/);
  assert.match(prompt, /Short dark cropped hair/);
  assert.match(prompt, /Weathered olive utility jacket/);
  assert.match(prompt, /Light Ballistic Vest/);
  assert.equal(prompt.includes('Heavy Space Suit'), false);
  assert.match(prompt, /Compact Sidearm/);
  assert.equal(prompt.includes('Stored Sniper Rifle'), false);
  assert.match(prompt, /Subdermal Comm Link/);
  // Since augs + armor are present, should NOT block cybernetics or helmets
  assert.equal(backPrompt.includes('unrequested cybernetics'), false);
  assert.equal(backPrompt.includes('respirator mask'), false);
  assertClean(backPrompt);
});
