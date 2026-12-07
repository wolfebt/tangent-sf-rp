/**
 * @file personaCloudPayload.test.js
 * @description Verifies packPersonaForCloud and unpackPersonaFromCloud satisfy Firestore
 * security rules (no forbidden top-level keys, <= 150 top-level keys, valid ID/owner fields)
 * while preserving all flat skill bindings and narrative roleInStory round-trip fidelity.
 */

import { describe, it, expect } from 'vitest';
import {
  FORBIDDEN_PERSONA_CLOUD_KEYS,
  packPersonaForCloud,
  unpackPersonaFromCloud,
} from '../personaCloudPayload';

describe('personaCloudPayload', () => {
  it('strips forbidden top-level keys and preserves role into roleInStory without touching nested companions', () => {
    const raw = {
      'character-doc-id': 'char_123',
      'char-name': 'Kaelen Voss',
      role: 'Recon Scout',
      isAdmin: true,
      admin: true,
      geminiApiKey: 'secret-1',
      otherAiApiKey: 'secret-2',
      companions: [{ id: 'comp-1', name: 'Drone', role: 'Scout' }],
      updatedAt: '2026-12-07T12:00:00.000Z',
    };

    const packed = packPersonaForCloud(raw, { docId: 'char_123', ownerUid: 'user_abc' });

    for (const forbidden of FORBIDDEN_PERSONA_CLOUD_KEYS) {
      expect(Object.prototype.hasOwnProperty.call(packed, forbidden)).toBe(false);
    }
    expect(packed.roleInStory).toBe('Recon Scout');
    expect(packed.companions[0].role).toBe('Scout');
    expect(packed.ownerUid).toBe('user_abc');
    expect(packed.id).toBe('char_123');
    expect(packed['character-doc-id']).toBe('char_123');
  });

  it('packs 25+ flat skills (150+ flat keys) into _flatSkills so top-level key count stays <= 150 and unpacks cleanly', () => {
    const raw = {
      'character-doc-id': 'char_many_skills',
      'char-name': 'Polymath',
      'char-species': 'Human',
      'char-archetype': 'Operative',
      traits: [],
      features: [],
    };

    for (let i = 0; i < 30; i += 1) {
      const slug = `skill-test-skill-${i}`;
      raw[`${slug}-rank`] = (i % 5) + 1;
      raw[`${slug}-base`] = 'attr-intellect';
      raw[`${slug}-mod`] = 0;
      raw[`${slug}-name`] = `Skill ${i}`;
      raw[`${slug}-group`] = 'mental';
      raw[`${slug}-subcategory`] = 'Knowledge';
    }

    expect(Object.keys(raw).length).toBeGreaterThan(150);

    const packed = packPersonaForCloud(raw, { docId: 'char_many_skills', ownerUid: 'user_abc' });
    expect(Object.keys(packed).length).toBeLessThanOrEqual(150);
    expect(Object.keys(packed).some((k) => k.startsWith('skill-'))).toBe(false);
    expect(packed._flatSkills).toBeDefined();
    expect(Object.keys(packed._flatSkills).length).toBe(180);

    const unpacked = unpackPersonaFromCloud(packed);
    expect(unpacked._flatSkills).toBeUndefined();
    expect(unpacked['skill-test-skill-0-rank']).toBe(1);
    expect(unpacked['skill-test-skill-29-name']).toBe('Skill 29');
    expect(unpacked['skill-test-skill-14-base']).toBe('attr-intellect');
  });

  it('normalizes empty id/ownerId/userId and preserves valid non-empty owner fields', () => {
    const raw = {
      id: '',
      'character-doc-id': '',
      ownerId: 'local',
      userId: '',
      ownerUid: 'local',
      'char-name': 'Draft Operator',
      isPublic: 0,
      is_locked: 1,
      is_ready_for_vtt: undefined,
    };

    const packed = packPersonaForCloud(raw, { docId: 'char_new_1', ownerUid: 'uid_real_99' });
    expect(packed['character-doc-id']).toBe('char_new_1');
    expect(packed.id).toBe('char_new_1');
    expect(packed.ownerUid).toBe('uid_real_99');
    expect(packed.ownerId).toBeUndefined();
    expect(packed.userId).toBeUndefined();
    expect(packed.isPublic).toBe(false);
    expect(packed.is_locked).toBe(true);
    expect(packed.is_ready_for_vtt).toBeUndefined();
  });
});
