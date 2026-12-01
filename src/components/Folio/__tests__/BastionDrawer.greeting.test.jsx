/**
 * @file BastionDrawer.greeting.test.jsx
 * @description Verifies that BASTION's default UI introductions are concise,
 * helpful-oriented, role-accurate, and free of unparsed markdown asterisks.
 */

import { describe, it, expect } from 'vitest';
import { buildDefaultBastionGreeting } from '../BastionDrawer.jsx';

describe('BastionDrawer — Helpful & Concise Introductions', () => {
  it('builds a concise, helpful Operator greeting with direct "you" framing and canonical starter gems', () => {
    const [greeting] = buildDefaultBastionGreeting({
      isArchitect: false,
      isOperatorPreview: false,
      sessionGroups: [],
    });

    expect(greeting.sender).toBe('bastion');
    expect(greeting.isGreeting).toBe(true);
    expect(greeting.text.length).toBeLessThan(220);
    expect(greeting.text).not.toContain('**');
    expect(greeting.text).toMatch(/\byour\b/i);
    expect(greeting.gems.some((g) => /HI-FI CHROMA/i.test(g.label))).toBe(true);
    expect(greeting.gems.some((g) => /6 free Background Traits/i.test(g.prompt))).toBe(true);
  });

  it('builds a concise, partnered Architect greeting with "we" framing and group count note', () => {
    const [greeting] = buildDefaultBastionGreeting({
      isArchitect: true,
      sessionGroups: [{ id: 'g1' }, { id: 'g2' }],
    });

    expect(greeting.sender).toBe('bastion');
    expect(greeting.isGreeting).toBe(true);
    expect(greeting.text.length).toBeLessThan(240);
    expect(greeting.text).not.toContain('**');
    expect(greeting.text).toMatch(/\bwe\b/i);
    expect(greeting.text).toContain('2 active groups');
    expect(greeting.gems.some((g) => /HI-FI CHROMA/i.test(g.label))).toBe(true);
  });
});
