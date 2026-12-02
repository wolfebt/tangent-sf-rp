import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { extractAllCanonicalMechaFromDocs } from '../../scripts/lib/parseMechaV6Doc.mjs';
import { evaluateAssetBuildCost } from '../../src/pages/Codex/codexBuildCostValidator.js';
import { calculateCreditValue } from '../../src/engines/tangentEconEngine.js';
import { DEFAULT_WEAPONRY } from '../../src/data/weaponryData.js';
import { DEFAULT_ARMORING } from '../../src/data/armoringData.js';
import { DEFAULT_GEAR } from '../../src/data/gearData.js';
import { DEFAULT_AUGMENTATIONS } from '../../src/data/augmentationsData.js';
import { DEFAULT_OTHER_PROPERTY } from '../../src/data/otherPropertyData.js';
import { DEFAULT_MECHA } from '../../src/data/mechaData.js';
import { DEFAULT_ARCHITECTURE } from '../../src/data/architectureData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..', '..');

const LEGACY_LEAK_RE =
  /\b(Difficulty Class|Build Points|vanta-black|Vanta-Black|docs\.google\.com|Action Points?|Q-\d{3})\b|\bDC\s*\d+|\b\d+\s*BP\b/i;

test('Batch C — Mecha SSOT v6.309 parser extracts all 90 platforms with 1-to-1 mechaData.js parity', () => {
  const parsedMecha = extractAllCanonicalMechaFromDocs([], DEFAULT_MECHA);
  assert.equal(parsedMecha.length, 90);
  assert.equal(DEFAULT_MECHA.length, 90);

  const localById = new Map(DEFAULT_MECHA.map((m) => [m.id, m]));
  for (const canonical of parsedMecha) {
    const local = localById.get(canonical.id);
    assert.ok(local, `Missing local mecha record for SSOT ID: ${canonical.id}`);
    assert.equal(local.craft_cr, canonical.craft_cr, `${canonical.id} craft_cr mismatch`);
    assert.equal(local.cost, canonical.cost, `${canonical.id} EUFT credit cost mismatch`);
    assert.equal(local.size, canonical.size, `${canonical.id} canonical size mismatch`);
    assert.equal(local.sp, canonical.sp, `${canonical.id} Rule-12 SP mismatch`);
    assert.equal(local.mounts, canonical.mounts, `${canonical.id} internal mounts mismatch`);
    assert.ok((local.description || '').length >= 40, `${canonical.id} description truncated`);
  }
});

test('Batch B & C — evaluateAssetBuildCost passes 0 warnings/errors across all 547 items and still checks custom Forge Mecha', () => {
  const datasets = [
    ['weaponry', DEFAULT_WEAPONRY, 106],
    ['armoring', DEFAULT_ARMORING, 52],
    ['gear', DEFAULT_GEAR, 56],
    ['augmentations', DEFAULT_AUGMENTATIONS, 208],
    ['other', DEFAULT_OTHER_PROPERTY, 16],
    ['mecha', DEFAULT_MECHA, 90],
    ['architecture', DEFAULT_ARCHITECTURE, 19],
  ];

  let totalChecked = 0;
  for (const [cat, items, expectedCount] of datasets) {
    assert.equal(items.length, expectedCount, `${cat} count mismatch`);
    for (const item of items) {
      totalChecked++;
      const res = evaluateAssetBuildCost(item, cat);
      assert.equal(res.status, 'valid', `${cat}/${item.id} failed validator: ${res.statusLabel}`);
      assert.equal(
        res.unaccountedItems.length,
        0,
        `${cat}/${item.id} had unaccounted items: ${JSON.stringify(res.unaccountedItems)}`
      );

      const textBlob = [item.description, item.mechanic, item.body].filter(Boolean).join('\n');
      assert.ok(
        !LEGACY_LEAK_RE.test(textBlob),
        `${cat}/${item.id} contains legacy text leak in prose/body`
      );
    }
  }
  assert.equal(totalChecked, 547);

  // Custom Forge Mecha must still trigger formula DC discrepancy check when modified from Forge defaults
  const customForgeRes = evaluateAssetBuildCost(
    {
      name: 'Custom Forge Walker',
      size: 'Huge',
      frame: 'Humanoid',
      tech_level: 3,
      craft_cr: 25,
      cost: calculateCreditValue(25),
      is_custom_forge: true,
    },
    'mecha'
  );
  assert.equal(customForgeRes.status, 'warning');
  assert.match(customForgeRes.statusLabel, /FORMULA DC DISCREPANCY/i);
});

test('Batch B & C — Repaired SSOT v6.309 spot-check values and staged Plane B parity', async () => {
  const byId = (arr, id) => {
    const found = arr.find((x) => x.id === id);
    assert.ok(found, `Missing entity id: ${id}`);
    return found;
  };

  // Mecha spot checks
  const gravTank = byId(DEFAULT_MECHA, 'advanced-grav-tank');
  assert.equal(gravTank.craft_cr, 35);
  assert.equal(gravTank.cost, 163840);
  assert.equal(gravTank.size, 'Huge');
  assert.equal(gravTank.sp, 250);

  const skateboard = byId(DEFAULT_MECHA, 'standard-skateboard-longboard');
  assert.equal(skateboard.craft_cr, 1);
  assert.equal(skateboard.cost, 13);
  assert.equal(skateboard.size, 'Tiny');
  assert.equal(skateboard.sp, 30);

  const warship = byId(DEFAULT_MECHA, 'capital-class-warship');
  assert.equal(warship.craft_cr, 60);
  assert.equal(warship.cost, 167772160);
  assert.equal(warship.size, 'Mega Colossal');
  assert.equal(warship.sp, 20000);

  const neuralWalker = byId(DEFAULT_MECHA, 'cybernetic-life-support-walker');
  assert.equal(neuralWalker.name, 'Neural-Linked Close-Assault Walker');
  assert.equal(neuralWalker.craft_cr, 40);
  assert.equal(neuralWalker.cost, 655360);
  assert.equal(neuralWalker.size, 'Huge');
  assert.equal(neuralWalker.sp, 250);

  const rotorDrone = byId(DEFAULT_MECHA, 'security-rotor-drone');
  assert.equal(rotorDrone.craft_cr, 18);
  assert.equal(rotorDrone.cost, 1472);
  assert.equal(rotorDrone.size, 'Medium');
  assert.equal(rotorDrone.sp, 50);

  const sportscar = byId(DEFAULT_MECHA, 'retro-styled-sportscar');
  assert.equal(sportscar.craft_cr, 25);
  assert.equal(sportscar.cost, 10240);
  assert.equal(sportscar.size, 'Large');

  const oreCrawler = byId(DEFAULT_MECHA, 'ore-processing-crawler');
  assert.equal(oreCrawler.craft_cr, 45);
  assert.equal(oreCrawler.cost, 2621440);
  assert.equal(oreCrawler.size, 'Enormous');
  assert.equal(oreCrawler.sp, 2500);

  // Batch B & Architecture spot checks
  assert.equal(byId(DEFAULT_WEAPONRY, 'axe').craft_cr, 5);
  assert.equal(byId(DEFAULT_WEAPONRY, 'short-sword').craft_cr, 10);
  assert.equal(byId(DEFAULT_WEAPONRY, 'claws').damage_type, 'damage-kinetic-slashing');
  assert.equal(byId(DEFAULT_ARMORING, 'jewelry-fine').craft_cr, 5);
  assert.equal(byId(DEFAULT_ARMORING, 'exoskeleton-battlesuit').dr, 40);
  assert.equal(byId(DEFAULT_ARMORING, 'exoskeleton-battlesuit').sp, 100);
  assert.equal(byId(DEFAULT_GEAR, 'advanced-processor').base_dc, 5);
  assert.equal(byId(DEFAULT_GEAR, 'upgraded-processor').base_dc, 5);
  assert.equal(byId(DEFAULT_GEAR, 'utility-harness').workspace_scale, 'None');
  assert.equal(byId(DEFAULT_AUGMENTATIONS, 'skill-plexus').craft_cr, 25);
  assert.ok(!/Action Point/i.test(byId(DEFAULT_AUGMENTATIONS, 'synaptic-accelerator').description));
  assert.equal(byId(DEFAULT_ARCHITECTURE, 'arcology-hab-block').craft_cr, 60);
  assert.equal(byId(DEFAULT_ARCHITECTURE, 'med-bay-module').craft_cr, 22);
  assert.equal(byId(DEFAULT_ARCHITECTURE, 'workshop-module').craft_cr, 21);

  // Staged Plane B JSON parity
  const stagedCounts = {
    weaponry: 106,
    armoring: 52,
    gear: 56,
    augmentations: 208,
    other: 16,
    mecha: 90,
    architecture: 19,
  };
  for (const [key, count] of Object.entries(stagedCounts)) {
    const raw = await fs.readFile(
      path.join(PROJECT_ROOT, 'build', 'codex_staging', 'plane_b_datasets', `${key}.json`),
      'utf8'
    );
    const parsed = JSON.parse(raw);
    assert.equal(parsed.length, count, `Staged plane_b_datasets/${key}.json count mismatch`);
  }
});
