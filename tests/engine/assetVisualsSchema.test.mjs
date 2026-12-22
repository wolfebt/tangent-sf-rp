/**
 * @file assetVisualsSchema.test.mjs
 * @description Unit tests for the Universal Asset Visuals Schema & Prompt Engine.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isVisualizableCategory,
  resolveVisualProfileId,
  getVisualSlotsForAsset,
  normalizeAssetVisuals,
  buildAssetVisualPrompt,
  buildSlotConceptPrompt,
  resolve3dAssetForAnyEntity
} from '../../src/services/assetVisualsSchema.js';

const FORBIDDEN = [/\b1?d20\b/i, /\bDexterity\b/i, /\bConstitution\b/i, /\bDC\s+\d+/i];

function assertClean(text) {
  for (const rx of FORBIDDEN) {
    assert.equal(rx.test(text), false, `Forbidden legacy pattern ${rx} found in: ${text}`);
  }
}

test('resolveVisualProfileId classifies all 4 canonical visual asset profiles', () => {
  assert.equal(resolveVisualProfileId('species'), 'character_species');
  assert.equal(resolveVisualProfileId('Persona'), 'character_species');
  assert.equal(resolveVisualProfileId('weaponry'), 'equipment_gear');
  assert.equal(resolveVisualProfileId('armoring'), 'equipment_gear');
  assert.equal(resolveVisualProfileId('augmentations'), 'equipment_gear');
  assert.equal(resolveVisualProfileId('gear'), 'equipment_gear');
  assert.equal(resolveVisualProfileId('mecha'), 'vehicle_mecha');
  assert.equal(resolveVisualProfileId('vehicles'), 'vehicle_mecha');
  assert.equal(resolveVisualProfileId('architecture'), 'architecture_area');
  assert.equal(resolveVisualProfileId('setting'), 'architecture_area');
  assert.equal(resolveVisualProfileId('scene'), 'architecture_area');
  assert.equal(resolveVisualProfileId('Location'), 'architecture_area');
  assert.equal(resolveVisualProfileId('factions'), 'architecture_area');
  assert.equal(resolveVisualProfileId('Property', { fields: { propertySubcategory: 'mecha' } }), 'vehicle_mecha');
  assert.equal(resolveVisualProfileId('Property', { fields: { propertySubcategory: 'weaponry' } }), 'equipment_gear');
});

test('isVisualizableCategory hides pure abstract mechanics and keeps all asset classes', () => {
  assert.equal(isVisualizableCategory('weaponry'), true);
  assert.equal(isVisualizableCategory('species'), true);
  assert.equal(isVisualizableCategory('architecture'), true);
  assert.equal(isVisualizableCategory('setting'), true);
  assert.equal(isVisualizableCategory('rules'), false);
  assert.equal(isVisualizableCategory('skills'), false);
  assert.equal(isVisualizableCategory('conditions'), false);
});

test('getVisualSlotsForAsset returns tailored turnaround slots per asset class', () => {
  const charSlots = getVisualSlotsForAsset('species').slots;
  assert.deepEqual(charSlots.map((s) => s.id), ['front', 'back', 'side_left', 'side_right', 'detail']);
  assert.match(charSlots[4].label, /Face/i);

  const mechSlots = getVisualSlotsForAsset('mecha').slots;
  assert.match(mechSlots[1].label, /Thrusters/i);
  assert.match(mechSlots[3].label, /Cockpit/i);

  const archSlots = getVisualSlotsForAsset('architecture').slots;
  assert.match(archSlots[0].label, /Establishing/i);
  assert.match(archSlots[3].label, /Interior/i);
});

test('buildAssetVisualPrompt and buildSlotConceptPrompt synthesize sanitized LAW-62 prompts', () => {
  const rec = {
    id: 'heavy-laser-rifle',
    name: 'Heavy Laser Rifle',
    weapon_type: 'Rifle',
    wielding: 'Two-Handed',
    description: 'High-output emitter; Craft DC 18 and Dexterity check on 1d20.',
    tech_level: 5
  };

  const base = buildAssetVisualPrompt({
    sourceSystem: 'OmniCortex',
    categoryKey: 'weaponry',
    record: rec,
    styleId: 'hifi_sketch'
  });
  assert.ok(base.includes('Heavy Laser Rifle'));
  assert.ok(base.includes('CR 18'));
  assertClean(base);

  const sidePrompt = buildSlotConceptPrompt({
    basePrompt: base,
    slotId: 'side',
    categoryKey: 'weaponry',
    record: rec,
    styleId: 'hifi_sketch'
  });
  assert.ok(sidePrompt.includes('Side Orthographic Profile'));
  assertClean(sidePrompt);
});

test('normalizeAssetVisuals hydrates missing slots cleanly', () => {
  const norm = normalizeAssetVisuals(
    { conceptImages: { front: 'https://example.com/front.webp' }, descriptivePrompt: 'Craft DC 12 matte steel' },
    'mecha',
    { id: 'bipedal-recon-walker', name: 'Bipedal Recon Walker' }
  );
  assert.equal(norm.profile, 'vehicle_mecha');
  assert.equal(norm.conceptImages.front.url, 'https://example.com/front.webp');
  assert.equal(norm.conceptImages.back.url, '');
  assert.equal(norm.descriptivePrompt, 'Craft CR 12 matte steel');
});

test('resolve3dAssetForAnyEntity resolves OmniCortex, ADE, explicit GLB, and Persona species', () => {
  const manifest = {
    entries: [
      { canonicalId: 'omnicortex:weaponry:grav-pulse-rifle', assetId: 'wpn_grav_pulse_rifle', webGlbUrl: '/models-3d/wpn_grav_pulse_rifle.glb' },
      { canonicalId: 'omnicortex:mecha:bipedal-recon-walker', assetId: 'mecha_bipedal_recon_walker', webGlbUrl: '/models-3d/mecha_bipedal_recon_walker.glb' },
      { canonicalId: 'omnicortex:species:species-synthetic-android', assetId: 'sp_species_synthetic_android', displayName: 'Synthetic Android', webGlbUrl: '/models-3d/sp_species_synthetic_android.glb' }
    ]
  };

  assert.equal(
    resolve3dAssetForAnyEntity({ sourceSystem: 'OmniCortex', categoryKey: 'weaponry', record: { id: 'grav-pulse-rifle' }, manifest }).glbUrl,
    '/models-3d/wpn_grav_pulse_rifle.glb'
  );
  assert.equal(
    resolve3dAssetForAnyEntity({ sourceSystem: 'OmniCortex', categoryKey: 'mecha', record: { id: 'bipedal-recon-walker' }, manifest }).glbUrl,
    '/models-3d/mecha_bipedal_recon_walker.glb'
  );
  assert.equal(
    resolve3dAssetForAnyEntity({ sourceSystem: 'PersonaFolio', record: { 'character-doc-id': 'bot1', 'char-species': 'Synthetic Android' }, manifest }).matchType,
    'species'
  );
  assert.equal(
    resolve3dAssetForAnyEntity({ sourceSystem: 'ADE', categoryKey: 'Location', record: { id: 'airlock', visuals: { model3d: { glbUrl: '/custom/airlock.glb' } } }, manifest }).matchType,
    'explicit'
  );
});
