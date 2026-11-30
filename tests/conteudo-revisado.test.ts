import { expect, test } from 'vitest';
import { allPages, loadPage } from './helpers/dist';

test('nenhuma página cita onde a autora mora', () => {
  for (const p of allPages()) expect(loadPage(p)('body').text()).not.toMatch(/Estados Unidos|EUA/);
});

test('panorâmicas identificadas por cidade', () => {
  const t = loadPage('/portfolio/cana-de-acucar/')('main').text();
  expect(t).toMatch(/Sales Oliveira/);
  expect(t).toMatch(/Rio Tietê.*Bariri/);
});

test('todos os tours têm capa', () => {
  expect(loadPage('/tours/')('main ul img').length).toBe(12);
});

test('Sobre mostra o retrato do José Renato', () => {
  expect(loadPage('/sobre/')('main img[alt*="José Renato Slompo"]').length).toBeGreaterThan(0);
});
