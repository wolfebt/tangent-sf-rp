import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import zlib from 'node:zlib';
import { 
  serializeAimeAsset,
  parseAimeAssetFile,
  parseAimeAssetObject,
  batchIngestAimeFiles,
  extractBundleElements,
  AIME_SCHEMA_URL,
  AIME_VERSION,
  EXTENSION_TO_TYPE_MAP
} from '../../src/services/aimeAssetFileService.js';
import { getElementFileExtension } from '../../src/pages/Foundry/ElementForge/elementSchemas.js';

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildTestZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const { name, content, compress = true } of entries) {
    const nameBytes = Buffer.from(name, 'utf8');
    const rawBytes = Buffer.from(content, 'utf8');
    const method = compress ? 8 : 0;
    const payload = compress ? zlib.deflateRawSync(rawBytes) : rawBytes;
    const crc = crc32(rawBytes);

    const local = Buffer.alloc(30 + nameBytes.length);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 6);
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(payload.length, 18);
    local.writeUInt32LE(rawBytes.length, 22);
    local.writeUInt16LE(nameBytes.length, 26);
    local.writeUInt16LE(0, 28);
    nameBytes.copy(local, 30);
    localParts.push(local, payload);

    const central = Buffer.alloc(46 + nameBytes.length);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0, 8);
    central.writeUInt16LE(method, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(payload.length, 20);
    central.writeUInt32LE(rawBytes.length, 24);
    central.writeUInt16LE(nameBytes.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    nameBytes.copy(central, 46);
    centralParts.push(central);

    offset += local.length + payload.length;
  }

  const centralDir = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDir, eocd]);
}

describe('AIME Portable Asset File Service (The Art of AI Crafting Parity)', () => {

  const samplePersona = {
    id: 'persona_eva_rostova_01',
    title: 'Captain Eva Rostova',
    name: 'Captain Eva Rostova',
    type: 'Persona',
    guidance: {
      genre: 'Sci-Fi',
      tone: 'Cynical',
      pacing: 'Urgent',
      pov: 'First Person',
      literaryDevices: ['Metaphor', 'Symbolism'],
      structure: 'In Medias Res'
    },
    fields: {
      name: 'Captain Eva Rostova',
      archetype: 'The Disillusioned Veteran',
      oneLinePitch: 'A battle-scarred starship commander haunted by the civilian convoy she was ordered to sacrifice.',
      physicalDescription: 'Tall, wiry frame clad in a weathered naval duster. Cybernetic optic in right eye.',
      personalityMannerisms: 'Terse, dry gallows humor. Constantly rotates a spent kinetic slug between her knuckles.',
      backgroundHistory: 'Served twenty cycles in the Coalition Void Fleet before defecting following the Siege of Theron-9.',
      goalsMotivations: 'External: Keep her renegade crew paid. Internal: Atone for the 4,000 lives lost on Theron-9.',
      strengthsFlaws: 'Strengths: Unshakable tactical calm under fire. Flaws: Crippling insomnia, deep distrust of institutional authority.',
      roleInStory: 'Protagonist and captain of the Venture.',
      relationships: 'Tense partnership with Fixer Thorne; protective mentor to novice engineer Jax.'
    },
    assetHub: [
      {
        assetId: 'setting_venture_bridge',
        assetType: 'Setting',
        assetTitle: 'Starship Venture - Bridge',
        importance: 'high',
        annotation: 'Primary operating domain; claustrophobic and red-alert bathed.'
      },
      {
        assetId: 'tech_chimera_drive',
        assetType: 'Technology',
        assetTitle: 'Project Chimera FTL Drive',
        importance: 'high',
        annotation: 'The experimental drive installed in her ship hold that everyone is hunting.'
      },
      {
        assetId: 'philosophy_void_creed',
        assetType: 'Philosophy',
        assetTitle: 'The Voidfarer Creed',
        importance: 'low',
        annotation: 'Subtle religious superstition recited before sub-light burns.'
      }
    ],
    rpgExtensions: {
      mcmTier: 4,
      tacticalRole: 'Guardian / Commander',
      dbmRef: 'dbm_arch_veteran'
    },
    tags: ['Veteran', 'Commander', 'Renegade']
  };

  test('serializes Persona into canonical AIME portable asset format (.persona)', () => {
    const portableAsset = serializeAimeAsset(samplePersona);

    assert.equal(portableAsset.$schema, AIME_SCHEMA_URL);
    assert.equal(portableAsset.aimeVersion, AIME_VERSION);
    assert.equal(portableAsset.assetType, 'Persona');
    assert.equal(portableAsset.fileExtension, '.persona');
    assert.equal(portableAsset.title, 'Captain Eva Rostova');

    // Layer 1: Guidance verification
    assert.equal(portableAsset.guidance.tone, 'Cynical');
    assert.equal(portableAsset.guidance.pov, 'First Person');
    assert.deepEqual(portableAsset.guidance.literaryDevices, ['Metaphor', 'Symbolism']);

    // Layer 2: Traits verification
    assert.equal(portableAsset.traits.name, 'Captain Eva Rostova');
    assert.equal(portableAsset.traits.archetype, 'The Disillusioned Veteran');

    // Layer 3: Asset Hub verification (importance tiers + directorial annotations)
    assert.equal(portableAsset.assetHub.length, 3);
    assert.equal(portableAsset.assetHub[0].importance, 'high');
    assert.equal(portableAsset.assetHub[0].annotation, 'Primary operating domain; claustrophobic and red-alert bathed.');
    assert.equal(portableAsset.assetHub[2].importance, 'low');

    // RPG Extensions Tray verification
    assert.equal(portableAsset.rpgExtensions.mcmTier, 4);
    assert.equal(portableAsset.rpgExtensions.tacticalRole, 'Guardian / Commander');
  });

  test('round-trips AIME portable asset through JSON serialization and parsing without data loss', () => {
    const serialized = serializeAimeAsset(samplePersona);
    const jsonStr = JSON.stringify(serialized, null, 2);

    const parsed = parseAimeAssetFile(jsonStr, 'captain_eva_rostova.persona');

    assert.equal(parsed.title, 'Captain Eva Rostova');
    assert.equal(parsed.type, 'Persona');
    assert.equal(parsed.guidance.tone, 'Cynical');
    assert.equal(parsed.guidance.pacing, 'Urgent');
    assert.equal(parsed.fields.archetype, 'The Disillusioned Veteran');
    assert.equal(parsed.assetHub.length, 3);
    assert.equal(parsed.assetHub[0].importance, 'high');
    assert.equal(parsed.assetHub[0].annotation, 'Primary operating domain; claustrophobic and red-alert bathed.');
    assert.equal(parsed.rpgExtensions.mcmTier, 4);
  });

  test('correctly maps file extensions for all 7 Core Element Modules', () => {
    assert.equal(getElementFileExtension('World'), '.world');
    assert.equal(getElementFileExtension('Persona'), '.persona');
    assert.equal(getElementFileExtension('Setting'), '.setting');
    assert.equal(getElementFileExtension('Species'), '.species');
    assert.equal(getElementFileExtension('Property'), '.property');
    assert.equal(getElementFileExtension('Property', 'technology'), '.tech');
    assert.equal(getElementFileExtension('Technology'), '.tech');
    assert.equal(getElementFileExtension('Philosophy'), '.philosophy');
    assert.equal(getElementFileExtension('Scene'), '.scene');

    // Also check extension to type map
    assert.equal(EXTENSION_TO_TYPE_MAP['.world'], 'World');
    assert.equal(EXTENSION_TO_TYPE_MAP['.persona'], 'Persona');
    assert.equal(EXTENSION_TO_TYPE_MAP['.setting'], 'Setting');
    assert.equal(EXTENSION_TO_TYPE_MAP['.species'], 'Species');
    assert.equal(EXTENSION_TO_TYPE_MAP['.property'], 'Property');
    assert.equal(EXTENSION_TO_TYPE_MAP['.tech'], 'Technology');
    assert.equal(EXTENSION_TO_TYPE_MAP['.philosophy'], 'Philosophy');
    assert.equal(EXTENSION_TO_TYPE_MAP['.scene'], 'Scene');
  });

  test('serializes and parses other core element modules (.world, .tech, .scene)', () => {
    const sampleWorld = {
      id: 'world_theron_9',
      title: 'Theron-9',
      type: 'World',
      fields: {
        worldName: 'Theron-9',
        highConcept: 'A tidally locked mining world split between permanent freezing night and scorching daylight.',
        factions: 'Coalition Mining Syndicate, Ash-Walker Nomad Clans',
        timeline: 'Cycle 300: First Strike, Cycle 400: Great Flare',
        physics: 'Extreme planetary magnetic field causes intermittent EMP lightning storms.'
      }
    };

    const worldAsset = serializeAimeAsset(sampleWorld);
    assert.equal(worldAsset.fileExtension, '.world');
    assert.equal(worldAsset.traits.worldName, 'Theron-9');

    const parsedWorld = parseAimeAssetFile(JSON.stringify(worldAsset), 'theron_9.world');
    assert.equal(parsedWorld.title, 'Theron-9');
    assert.equal(parsedWorld.type, 'World');
    assert.equal(parsedWorld.fields.worldName, 'Theron-9');

    const sampleTech = {
      id: 'tech_grav_anchor',
      title: 'Phase-Resonant Grav Anchor',
      type: 'Technology',
      fields: {
        technologyName: 'Phase-Resonant Grav Anchor',
        techLevel: 'Precursor Tier 5',
        functionPurpose: 'Nullifies local gravitational gradients to stabilize sub-orbital docking.'
      }
    };

    const techAsset = serializeAimeAsset(sampleTech);
    assert.equal(techAsset.fileExtension, '.tech');

    const parsedTech = parseAimeAssetFile(JSON.stringify(techAsset), 'grav_anchor.tech');
    assert.equal(parsedTech.type, 'Technology');
    assert.equal(parsedTech.fields.technologyName, 'Phase-Resonant Grav Anchor');
  });

  test('batch ingests multiple simulated files including AIME bundle, portable asset, and markdown', async () => {
    const file1 = {
      name: 'eva.persona',
      text: async () => JSON.stringify(serializeAimeAsset(samplePersona))
    };

    const file2 = {
      name: 'lore_bundle.aime',
      text: async () => JSON.stringify({
        $schema: 'https://tangent-rpg.com/schemas/aime-bundle-v1.json',
        aimeVersion: '1.0',
        bundleType: 'AimeAssetBundle',
        bundleTitle: 'Sample Campaign Lore',
        assets: [
          serializeAimeAsset({ id: 'set_1', title: 'Docking Bay 4', type: 'Setting', fields: { settingName: 'Docking Bay 4' } }),
          serializeAimeAsset({ id: 'spec_1', title: 'Kovian Silicates', type: 'Species', fields: { speciesName: 'Kovian Silicates' } })
        ]
      })
    };

    const file3 = {
      name: 'precursor-relic.md',
      text: async () => `
# **Technology Development Fields**

## Precursor Relic

* **Technology Name:** Precursor Resonator
* **Core Function & Readiness:** Emits high-frequency tachyons
`
    };

    const results = await batchIngestAimeFiles([file1, file2, file3]);

    assert.equal(results.length, 4); // 1 from file1, 2 from file2 bundle, 1 from file3 markdown
    assert.ok(results.every(r => r.success));
    assert.equal(results[0].element.title, 'Captain Eva Rostova');
    assert.equal(results[0].element.type, 'Persona');
    assert.equal(results[1].element.title, 'Docking Bay 4');
    assert.equal(results[1].element.type, 'Setting');
    assert.equal(results[2].element.title, 'Kovian Silicates');
    assert.equal(results[2].element.type, 'Species');
    assert.equal(results[3].element.title, 'Precursor Resonator');
    assert.equal(results[3].element.type, 'Technology');
  });

  test('parses legacy Tangent story element JSON formats backwards compatibly', () => {
    const legacyExport = {
      type: "TangentStoryElement",
      version: "2.0",
      element: {
        id: "scenario_legacy_01",
        title: "Act I: Infiltration",
        type: "Scenario",
        content: "<p>The operative silently drops from the duct...</p>",
        fields: {
          mcmTier: 3
        }
      }
    };

    const parsed = parseAimeAssetFile(JSON.stringify(legacyExport), 'act_1.json');
    assert.equal(parsed.title, 'Act I: Infiltration');
    assert.equal(parsed.type, 'Scenario');
    assert.equal(parsed.fields.mcmTier, 3);
  });

  test('ingests v12 suite bundles using elements array, promotes rpgExtensions subcategories, and normalizes regex/enums', async () => {
    const v12Suite = {
      $schema: 'https://tangent-rpg.com/schemas/aime-bundle-v1.json',
      bundleVersion: '12.0',
      aimeVersion: '1.0',
      campaignTitle: 'VOID CRASH — Book 1: Amara',
      elementCount: 3,
      elements: [
        {
          id: 'elem_persona_chr01_damon_engel',
          assetType: 'Persona',
          title: 'Damon Engel',
          fileExtension: '.persona',
          rpgExtensions: { personaSubcategory: 'folio', mcmTier: '5', tacticalRole: 'Bruiser' },
          traits: {
            name: 'Damon Engel',
            triggerRegex: '(?i)\\b(damon\\s+engel)\\b',
            triggerLogic: 'ANY_PRIMARY_OR_REGEX',
            speakerFilter: 'ANY'
          },
          content: 'Hardcore Dissident Arena Frontman.'
        },
        {
          id: 'elem_property_wpn_feedback',
          assetType: 'Property',
          title: 'Feedback Mic-Staff',
          fileExtension: '.property',
          rpgExtensions: { propertySubcategory: 'weaponry' },
          traits: { functionPurpose: 'Sonic melee staff' },
          content: 'Sonic staff.'
        },
        {
          id: 'elem_metaphysics_abil_vox',
          assetType: 'Metaphysics',
          title: 'Vox Overdrive',
          fileExtension: '.metaphysics',
          rpgExtensions: { metaphysicsSubcategory: 'special_abilities' },
          traits: { mechanic: 'Sub-to-hypersonic blast' },
          content: 'Overdrive.'
        }
      ]
    };

    assert.equal(extractBundleElements(v12Suite).isBundle, true);
    assert.equal(
      extractBundleElements({ meta: { format: 'tangent-module' }, scenarios: [], maps: [], elements: v12Suite.elements }).isBundle,
      false
    );

    const aimeFile = { name: 'VOID_CRASH_COMPLETE_SUITE_v12.aime', text: async () => JSON.stringify(v12Suite) };
    const jsonFile = { name: 'VOID_CRASH_COMPLETE_SUITE_v12.json', text: async () => JSON.stringify(v12Suite) };

    for (const file of [aimeFile, jsonFile]) {
      const results = await batchIngestAimeFiles([file]);
      assert.equal(results.length, 3);
      assert.ok(results.every(r => r.success && r.fromBundle));

      const persona = results[0].element;
      assert.equal(persona.id, 'elem_persona_chr01_damon_engel');
      assert.equal(persona.personaSubcategory, 'folio');
      assert.equal(persona.fields.personaSubcategory, 'folio');
      assert.equal(persona.fields.triggerRegex, '/\\b(damon\\s+engel)\\b/i');
      assert.equal(persona.fields.triggerLogic, 'OR');
      assert.equal(persona.fields.speakerFilter, 'any');
      assert.doesNotThrow(() => new RegExp(persona.fields.triggerRegex.slice(1, -2), 'i'));

      assert.equal(results[1].element.propertySubcategory, 'weaponry');
      assert.equal(results[2].element.metaphysicsSubcategory, 'special_abilities');
      assert.equal(persona.sourceCollection, 'VOID CRASH — Book 1: Amara');
      assert.equal(persona.fields.sourceCollection, 'VOID CRASH — Book 1: Amara');
      assert.equal(results[1].element.sourceCollection, 'VOID CRASH — Book 1: Amara');
      assert.equal(results[2].element.sourceCollection, 'VOID CRASH — Book 1: Amara');
    }
  });

  test('round-trips sourceCollection across serializeAimeAsset and parseAimeAssetObject', () => {
    const serialized = serializeAimeAsset({
      id: 'elem_amara_01',
      title: 'Amara Relay Node',
      type: 'Setting',
      sourceCollection: 'Amara Collection',
      fields: { summary: 'High-orbit relay platform.' }
    });
    assert.equal(serialized.sourceCollection, 'Amara Collection');

    const reparsed = parseAimeAssetObject(serialized, 'amara_relay.setting');
    assert.equal(reparsed.sourceCollection, 'Amara Collection');
    assert.equal(reparsed.fields.sourceCollection, 'Amara Collection');
  });

  test('ingests deflated/stored .zip ingestion packs, skips index docs, and deduplicates overlapping formats', async () => {
    const suitePayload = JSON.stringify({
      $schema: 'https://tangent-rpg.com/schemas/aime-bundle-v1.json',
      bundleVersion: '12.0',
      elements: [
        {
          id: 'elem_adv_sm_a01_trench_run',
          assetType: 'Adventure',
          title: 'SM-A01: The Trench Run',
          traits: {
            triggerRegex: '(?i)\\b(sm[-_ ]?a01)\\b',
            triggerLogic: 'ANY_PRIMARY_OR_REGEX',
            speakerFilter: 'ANY'
          },
          content: 'Trench run mission.'
        }
      ]
    });

    const mdDuplicate = `---
id: "elem_adv_sm_a01_trench_run"
name: "SM-A01: The Trench Run"
type: "Adventure"
---
# **Adventure Development Fields**
* **Trigger Regex Pattern:** (?i)\\b(sm[-_ ]?a01)\\b
`;

    const mdUnique = `---
id: "elem_world_01_infernus"
name: "World I: Infernus"
type: "World"
---
# **World Development Fields**
* **World Name:** World I: Infernus
`;

    const zipBuf = buildTestZip([
      { name: '00_VOID_CRASH_ELEMENTS_MASTER_INDEX_v12.md', content: '# Index\nNot an element' },
      { name: '11_Adventures/elem_adv_sm_a01_trench_run.md', content: mdDuplicate },
      { name: '02_Worlds/elem_world_01_infernus.md', content: mdUnique, compress: false },
      { name: 'VOID_CRASH_COMPLETE_SUITE_v12.json', content: suitePayload },
      { name: 'VOID_CRASH_COMPLETE_SUITE_v12.aime', content: suitePayload }
    ]);

    const zipFile = {
      name: 'VOID_CRASH_ELEMENTS_INGESTION_PACK_v12.zip',
      type: 'application/zip',
      arrayBuffer: async () => zipBuf.buffer.slice(zipBuf.byteOffset, zipBuf.byteOffset + zipBuf.byteLength)
    };

    const results = await batchIngestAimeFiles([zipFile]);
    assert.equal(results.length, 2);
    assert.ok(results.every(r => r.success));
    assert.deepEqual(
      results.map(r => r.element.id).sort(),
      ['elem_adv_sm_a01_trench_run', 'elem_world_01_infernus']
    );

    const sm = results.find(r => r.element.id === 'elem_adv_sm_a01_trench_run').element;
    assert.equal(sm.fields.triggerRegex, '/\\b(sm[-_ ]?a01)\\b/i');
    assert.equal(sm.fields.triggerLogic, 'OR');
    assert.equal(sm.fields.speakerFilter, 'any');
    assert.equal(sm.sourceCollection, 'VOID CRASH ELEMENTS INGESTION PACK v12');
    assert.equal(sm.fields.sourceCollection, 'VOID CRASH ELEMENTS INGESTION PACK v12');

    const infernus = results.find(r => r.element.id === 'elem_world_01_infernus').element;
    assert.equal(infernus.sourceCollection, 'VOID CRASH ELEMENTS INGESTION PACK v12');
    assert.equal(infernus.fields.sourceCollection, 'VOID CRASH ELEMENTS INGESTION PACK v12');
  });
});
