import { expect, test } from 'vitest';
import { loadPage } from './helpers/dist';

// A página da cana usa a galeria com as fotos.
const GALERIA = '/portfolio/cana-de-acucar/';

test('imagens da galeria têm alt, dimensões e carregamento certo', () => {
  const $ = loadPage(GALERIA);
  const imgs = $('main [data-gallery] img');
  expect(imgs.length).toBeGreaterThanOrEqual(8);
  imgs.each((_, el) => {
    expect($(el).attr('alt')?.trim().length ?? 0).toBeGreaterThan(0);
    expect($(el).attr('width')).toBeTruthy();
    expect($(el).attr('height')).toBeTruthy();
  });
  expect(imgs.first().attr('loading')).toBe('eager');
  expect(imgs.eq(1).attr('loading')).toBe('lazy');
});

test('galeria tem ampliação acessível', () => {
  const $ = loadPage(GALERIA);
  expect($('dialog[data-lightbox]')).toHaveLength(1);
  expect($('main [data-gallery-item]').first().is('button')).toBe(true);
  expect($('main [data-gallery-item]').first().attr('aria-label')).toMatch(/Ampliar/);
});
