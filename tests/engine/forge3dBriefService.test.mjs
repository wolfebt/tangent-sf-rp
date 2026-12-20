/**
 * @file forge3dBriefService.test.mjs
 * @description Unit tests for `tangent-3d-bridge-v1` brief compilation and LAW-62 sanitization.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FORGE_3D_SCHEMA_VERSION,
  FORGE_3D_COMPENDIUM_VERSION,
  sanitizeForUnityLaw62,
  slugifyAssetId,
  resolveUnityRouting,
  build3dForgeBrief,
  resolve3dAssetForPersona
} from '../../src/services/forge3dBriefService.js';

const FORBIDDEN_PATTERNS = [
  /\b1?d20\b/i,
  /\bDexterity\b/i,
  /\bConstitution\b/i,
  /\bDC\s+\d+/i
];

function assertNoLegacyTerms(obj) {
  const json = JSON.stringify(obj);
  for (const rx of FORBIDDEN_PATTERNS) {
    assert.equal(rx.test(json), false, `Expected zero legacy term match for ${rx}, got: ${json.slice(0, 260)}`);
  }
}

test('sanitizeForUnityLaw62 normalizes legacy DC, d20, Dexterity, Constitution terms', () => {
  const raw = 'Make a 1d20 Dexterity check vs Craft DC 14 or Constitution roll (d20, design dc 12).';
  const clean = sanitizeForUnityLaw62(raw);
  assert.equal(clean.includes('CR 14'), true);
  assert.equal(clean.includes('CR 12'), true);
  assert.equal(clean.includes('2d10'), true);
  assert.equal(clean.includes('Agility'), true);
  assert.equal(clean.includes('Stamina'), true);
  assertNoLegacyTerms(clean);
});

test('slugifyAssetId produces deterministic lowercase unity stems with prefix', () => {
  assert.equal(slugifyAssetId('grav-pulse-rifle', 'wpn'), 'wpn_grav_pulse_rifle');
  assert.equal(slugifyAssetId('wpn_pulse_rifle_LOD0', 'wpn'), 'wpn_pulse_rifle');
  assert.equal(slugifyAssetId('Captain Vance!', 'op'), 'op_captain_vance');
});

test('build3dForgeBrief compiles OmniCortex weapon with FreeCAD->Blender routing & zero legacy terms', () => {
  const weapon = {
    id: 'grav-pulse-rifle',
    name: 'Grav-Pulse Rifle',
    category: 'weaponry',
    weapon_type: 'Rifle',
    wielding: 'Two-Handed',
    damage: '3d6',
    range: '60m',
    tech_level: 5,
    craft_dc: 18,
    design_dc: 16,
    description: 'Kinetic rifle; Craft DC 18 check with Dexterity boost on 1d20.',
    costs: { credits: 1200 }
  };

  const brief = build3dForgeBrief({
    sourceSystem: 'OmniCortex',
    categoryKey: 'weaponry',
    record: weapon
  });

  assert.equal(brief.schemaVersion, FORGE_3D_SCHEMA_VERSION);
  assert.equal(brief.compendiumVersion, FORGE_3D_COMPENDIUM_VERSION);
  assert.equal(brief.canonicalId, 'omnicortex:weaponry:grav-pulse-rifle');
  assert.equal(brief.assetId, 'wpn_grav_pulse_rifle');
  assert.equal(brief.unityCategory, 'Weapons');
  assert.equal(brief.unityArtFolder, 'Assets/_Tangent/Art/Props/Weapons');
  assert.equal(brief.recommendedPipeline, 'FreeCAD -> Blender');
  assert.equal(brief.dimensionsMeters.depth, 0.85);
  assert.equal('craft_dc' in brief.mechanicalRef, false);
  assert.equal('design_dc' in brief.mechanicalRef, false);
  assert.ok(brief.visualSpec.turnaroundPromptHiFiChroma.length > 40);
  assert.ok(brief.visualSpec.turnaroundPromptHiFiSketch.length > 40);
  assertNoLegacyTerms(brief);
});

test('build3dForgeBrief compiles OmniCortex mecha with Scale >= 2.0 and Props/FreeCAD routing', () => {
  const mecha = {
    id: 'bipedal-recon-walker',
    name: 'Bipedal Recon Walker',
    category: 'mecha',
    size: 'Large',
    frame: 'Recon Strider',
    sp: 180,
    dr: 24,
    craft_dc: 25,
    description: 'Agile scout walker built for orbital salvage operations.'
  };

  const brief = build3dForgeBrief({
    sourceSystem: 'OmniCortex',
    categoryKey: 'mecha',
    record: mecha
  });

  assert.equal(brief.assetId, 'mecha_bipedal_recon_walker');
  assert.equal(brief.unityCategory, 'Props');
  assert.equal(brief.recommendedPipeline, 'FreeCAD -> Blender');
  assert.equal(brief.scaleMultiplier, 2.0);
  assert.ok(brief.dimensionsMeters.height >= 4.0);
  assertNoLegacyTerms(brief);
});

test('build3dForgeBrief compiles Persona Folio character with Characters routing & Firestore ref', () => {
  const folioChar = {
    'character-doc-id': 'doc_vance_01',
    'char-name': 'Commander Vance',
    'char-species': 'Human',
    'char-concept': 'Orbital Breacher',
    appearance: 'Scarred veteran with matte carbon cybernetic arm.',
    clothing: 'Aramid Ballistic Weave trench coat.',
    'attr-strength': 2,
    'attr-dexterity': 3,
    'attr-constitution': 1,
    attacks: [{ name: 'Grav-Pulse Rifle' }],
    armoring: [{ name: 'Armored Jacket (Heavy)' }]
  };

  const brief = build3dForgeBrief({
    sourceSystem: 'PersonaFolio',
    record: folioChar
  });

  assert.equal(brief.sourceSystem, 'PersonaFolio');
  assert.equal(brief.canonicalId, 'folio:doc_vance_01');
  assert.equal(brief.assetId, 'op_doc_vance_01');
  assert.equal(brief.unityCategory, 'Characters');
  assert.equal(brief.recommendedPipeline, 'Blender Direct');
  assert.deepEqual(brief.firestoreRef, { collection: 'personas', docId: 'doc_vance_01' });
  assert.equal(brief.mechanicalRef.attributes.AGI, 3);
  assert.equal(brief.mechanicalRef.attributes.STA, 1);
  assertNoLegacyTerms(brief);
});

test('build3dForgeBrief compiles ADE Location element to Environment/SKETCH routing', () => {
  const adeLoc = {
    id: 'loc_airlock_07',
    title: 'Amara Casino Airlock 07',
    type: 'Location',
    description: 'Reinforced docking airlock with RHA steel bulkheads.',
    fields: { faction: 'faction-impyrium' }
  };

  const brief = build3dForgeBrief({
    sourceSystem: 'ADE',
    categoryKey: 'Location',
    record: adeLoc
  });

  assert.equal(brief.sourceSystem, 'ADE');
  assert.equal(brief.canonicalId, 'ade:location:loc_airlock_07');
  assert.equal(brief.unityCategory, 'Environment');
  assert.equal(brief.hifiStyle, 'SKETCH');
  assert.deepEqual(brief.firestoreRef, { collection: 'story_elements', docId: 'loc_airlock_07' });
  assertNoLegacyTerms(brief);
});

test('resolveUnityRouting maps organic Kitin/Void species to Tripo -> Blender', () => {
  const route = resolveUnityRouting('species', { id: 'species-kitin-rakne', name: 'Rakne' });
  assert.equal(route.unityCategory, 'Characters');
  assert.equal(route.recommendedPipeline, 'Tripo -> Blender');
});

test('resolve3dAssetForPersona matches explicit URL, exact folio doc, species fallback, or none', () => {
  const manifest = {
    entries: [
      {
        canonicalId: 'folio:doc_vance_01',
        assetId: 'op_doc_vance_01',
        displayName: 'Commander Vance',
        webGlbUrl: '/models-3d/op_doc_vance_01.glb'
      },
      {
        canonicalId: 'omnicortex:species:species-synthetic-android',
        assetId: 'sp_species_synthetic_android',
        displayName: 'Synthetic Android',
        webGlbUrl: '/models-3d/sp_species_synthetic_android.glb'
      }
    ]
  };

  const explicitRes = resolve3dAssetForPersona(
    { media: { model3dUrl: 'https://cdn.example.com/custom.glb' } },
    manifest
  );
  assert.equal(explicitRes.matched, true);
  assert.equal(explicitRes.matchType, 'explicit');
  assert.equal(explicitRes.glbUrl, 'https://cdn.example.com/custom.glb');

  const exactRes = resolve3dAssetForPersona({ 'character-doc-id': 'doc_vance_01' }, manifest);
  assert.equal(exactRes.matched, true);
  assert.equal(exactRes.matchType, 'exact');
  assert.equal(exactRes.glbUrl, '/models-3d/op_doc_vance_01.glb');

  const speciesRes = resolve3dAssetForPersona(
    { 'character-doc-id': 'new_bot_99', 'char-species': 'Synthetic Android' },
    manifest
  );
  assert.equal(speciesRes.matched, true);
  assert.equal(speciesRes.matchType, 'species');
  assert.equal(speciesRes.glbUrl, '/models-3d/sp_species_synthetic_android.glb');

  const noneRes = resolve3dAssetForPersona(
    { 'character-doc-id': 'unlinked_01', 'char-species': 'Unknown Alien' },
    manifest
  );
  assert.equal(noneRes.matched, false);
  assert.equal(noneRes.matchType, 'none');
});
