// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { colors } from './tokens';

const css = readFileSync(fileURLToPath(new URL('./theme.css', import.meta.url)), 'utf8');

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

describe('theme.css mirrors tokens.ts', () => {
  it.each(Object.entries(colors))('--color-%s', (name, value) => {
    const re = new RegExp(`--color-${kebab(name)}:\\s*(#[0-9A-Fa-f]{6})`);
    const match = re.exec(css);
    expect(match, `missing --color-${kebab(name)} in theme.css`).not.toBeNull();
    expect(match?.[1]?.toUpperCase()).toBe(value.toUpperCase());
  });
});
