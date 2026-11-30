import { expect, test } from 'vitest';
import { allPages, loadPage } from './helpers/dist';

test('só culturas publicadas viram página', () => {
  expect(allPages()).toContain('/portfolio/cana-de-acucar/');
  expect(allPages()).not.toContain('/portfolio/soja/');
});

test('cultura não publicada não aparece no menu nem no índice', () => {
  expect(loadPage('/')('header').text()).not.toContain('Soja');
  expect(loadPage('/')('header a[href="/portfolio/cana-de-acucar/"]').length).toBeGreaterThan(0);
  expect(loadPage('/portfolio/')('main').text()).not.toContain('Soja');
  expect(loadPage('/portfolio/')('main a[href="/portfolio/cana-de-acucar/"]').length).toBeGreaterThan(0);
});

test('página de cultura tem texto, fotos e chamada para contato', () => {
  const c = loadPage('/portfolio/cana-de-acucar/');
  expect(c('main .prose').text().split(/\s+/).filter(Boolean).length).toBeGreaterThan(200);
  expect(c('main [data-gallery] img').length).toBeGreaterThanOrEqual(8);
  expect(c('main a[href^="https://wa.me/"]').length).toBeGreaterThan(0);
});

test('página temporária de teste da galeria foi removida', () => {
  expect(allPages()).not.toContain('/teste-galeria/');
});
