import { expect, test } from 'vitest';
import { loadPage } from './helpers/dist';

test('índice lista os 12 tours, agro e indústria primeiro', () => {
  const $ = loadPage('/tours/');
  const links = $('main a[href^="/tours/"]').toArray().map((el) => $(el).attr('href'));
  const unicos = [...new Set(links)];
  expect(unicos.length).toBeGreaterThanOrEqual(12);
  expect(unicos[0]).toBe('/tours/sarandi-tratores/');
});

test('página do tour embute o tour antigo com acesso em tela cheia', () => {
  const h = loadPage('/tours/hidrodomi/');
  const iframe = h('main iframe');
  expect(iframe.attr('data-src')).toBe('https://estudiomanuia360.com.br/hidrodomi/index.htm');
  expect(iframe.attr('title')).toMatch(/Hidrodomi/);
  expect(iframe.attr('loading')).toBe('lazy');
  expect(iframe.attr('allow')).toContain('fullscreen');
  expect(h('main a[target="_blank"][href="https://estudiomanuia360.com.br/hidrodomi/index.htm"]').text()).toMatch(/tela cheia/i);
});

test('cada tour tem contexto e contato', () => {
  const $ = loadPage('/tours/fcfrp-usp/');
  expect($('main p').text().length).toBeGreaterThan(40);
  expect($('main a[href^="https://wa.me/"]').length).toBeGreaterThan(0);
});
