import { expect, test } from 'vitest';
import { loadPage } from './helpers/dist';

const SERVICOS = ['fotografia-agro', 'video-e-drone', 'tour-virtual-360', 'industria'];

test('vídeo: captação, drone homologado, sem prometer produção completa', () => {
  const v = loadPage('/servicos/video-e-drone/')('main').text();
  expect(v).toMatch(/captação/i);
  expect(v).toMatch(/ANAC/);
  expect(v).toMatch(/DECEA/);
  // A edição é feita pelo próprio fotógrafo; não existe editor parceiro.
  expect(v).not.toMatch(/editor parceiro/i);
  expect(v).toMatch(/edição também é feita por mim/i);
  expect(v).not.toMatch(/produção completa/i);
});

test('tour 360 inclui Google Street View e leva aos tours', () => {
  const $ = loadPage('/servicos/tour-virtual-360/');
  expect($('main').text()).toMatch(/Google Street View/);
  expect($('main a[href="/tours/"]').length).toBeGreaterThan(0);
});

test('indústria cita a Hidrodomi', () => {
  expect(loadPage('/servicos/industria/')('main').text()).toMatch(/Hidrodomi/);
});

test.each(SERVICOS)('serviço %s: deslocamento orçado à parte, lista do que inclui e contato', (s) => {
  const $ = loadPage(`/servicos/${s}/`);
  expect($('main').text()).toMatch(/orçado à parte/);
  expect($('main [data-inclui] li').length).toBeGreaterThanOrEqual(3);
  expect($('main a[href^="https://wa.me/"]').length).toBeGreaterThan(0);
  expect($('main .prose').text().split(/\s+/).filter(Boolean).length).toBeGreaterThan(150);
});

test('índice de serviços leva às quatro páginas', () => {
  const $ = loadPage('/servicos/');
  for (const s of SERVICOS) expect($(`main a[href="/servicos/${s}/"]`).length).toBeGreaterThan(0);
});

test('tour 360 cita o número atual de tours e a rede Villa Sucreê', () => {
  const t = loadPage('/servicos/tour-virtual-360/')('main').text();
  expect(t).toMatch(/mais de 20 tours/);
  expect(t).toMatch(/10 lojas da rede Villa Sucreê/);
});
