import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const css = readFileSync('src/styles/global.css', 'utf8');
const cor = (name: string) => css.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, 'i'))![1];

function luminancia(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contraste = (a: string, b: string) => {
  const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

test('texto branco no botão tem contraste AA (4,5:1)', () => {
  expect(contraste('#ffffff', cor('btn-bg'))).toBeGreaterThanOrEqual(4.5);
  expect(contraste('#ffffff', cor('btn-bg-hover'))).toBeGreaterThanOrEqual(4.5);
});

test('texto secundário sobre o fundo tem contraste AA', () => {
  expect(contraste(cor('muted'), cor('bg'))).toBeGreaterThanOrEqual(4.5);
  expect(contraste(cor('accent-light'), cor('bg'))).toBeGreaterThanOrEqual(4.5);
});
