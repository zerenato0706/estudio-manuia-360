import { expect, test } from 'vitest';
import { allPages, loadPage } from './helpers/dist';

const PUBLICADAS = [
  ['cana-de-acucar', 'Cana-de-açúcar'],
  ['soja', 'Soja'],
  ['amendoim', 'Amendoim'],
  ['laranja', 'Laranja'],
  ['sorgo', 'Sorgo'],
  ['girassol', 'Girassol'],
  ['pecuaria', 'Pecuária'],
  ['hidrovia-tiete', 'Hidrovia Tietê'],
] as const;

test.each(PUBLICADAS)('%s: página com texto, 8+ fotos e contato', (slug) => {
  const c = loadPage(`/portfolio/${slug}/`);
  expect(c('main .prose').text().split(/\s+/).filter(Boolean).length).toBeGreaterThan(200);
  expect(c('main [data-gallery] img').length).toBeGreaterThanOrEqual(8);
  expect(c('main a[href^="https://wa.me/"]').length).toBeGreaterThan(0);
});

test('todas as publicadas aparecem no menu e no índice, na ordem', () => {
  const header = loadPage('/')('header');
  const indice = loadPage('/portfolio/');
  for (const [slug, nome] of PUBLICADAS) {
    expect(header.find(`a[href="/portfolio/${slug}/"]`).text()).toBe(nome);
    expect(indice(`main a[href="/portfolio/${slug}/"]`).length).toBeGreaterThan(0);
  }
  const ordem = indice('main a[href^="/portfolio/"]')
    .toArray()
    .map((a) => indice(a).attr('href'));
  expect(ordem).toEqual(PUBLICADAS.map(([slug]) => `/portfolio/${slug}/`));
});

test('cultura não publicada (modelo) não vira página, nem entra no menu ou no índice', () => {
  expect(allPages()).not.toContain('/portfolio/modelo-nova-cultura/');
  expect(loadPage('/')('header').text()).not.toContain('Modelo');
  expect(loadPage('/portfolio/')('main').text()).not.toContain('Modelo');
});

test('hidrovia aparece na página de indústria e logística', () => {
  expect(loadPage('/servicos/industria/')('main a[href="/portfolio/hidrovia-tiete/"]').length).toBeGreaterThan(0);
});

test('página temporária de teste da galeria foi removida', () => {
  expect(allPages()).not.toContain('/teste-galeria/');
});
