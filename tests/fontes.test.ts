import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

// A Cormorant (e a Cormorant Garamond) do @fontsource desenham o "ê" com o circunflexo deslocado
// ("Tietê", "você"). Os títulos usam a EB Garamond, que acentua corretamente o português.
test('títulos usam EB Garamond, não a Cormorant com defeito no "ê"', () => {
  const css = readFileSync('src/styles/global.css', 'utf8');
  const layout = readFileSync('src/layouts/BaseLayout.astro', 'utf8');
  expect(css).toMatch(/--font-title:\s*'EB Garamond'/);
  expect(layout).toContain('@fontsource/eb-garamond/500.css');
  expect(layout + css).not.toMatch(/cormorant/i);
});
