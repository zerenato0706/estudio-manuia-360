import { expect, test } from 'vitest';
import { loadPage } from './helpers/dist';

test('índice lista os 23 tours publicados no site antigo, agro e indústria primeiro', () => {
  const $ = loadPage('/tours/');
  const links = $('main a[href^="/tours/"]').toArray().map((el) => $(el).attr('href'));
  const unicos = [...new Set(links)];
  expect(unicos.length).toBe(23);
  expect(unicos[0]).toBe('/tours/sarandi-tratores/');
  expect(unicos).toContain('/tours/villa-sucree-acacias/');
  expect(unicos).toContain('/tours/3r-odontologia/');
});

test('índice agrupa os tours por setor, cada grupo com título', () => {
  const $ = loadPage('/tours/');
  const grupos = $('main [data-setor] h2').toArray().map((h) => $(h).text().trim());
  expect(grupos).toEqual(['Agro e indústria', 'Instituições', 'Turismo e eventos', 'Comércio e serviços']);
  expect($('main ul img').length).toBe(23);
});

test('tour com endereço antigo em http://www também usa o endereço padrão https', () => {
  expect(loadPage('/tours/3r-odontologia/')('main iframe').attr('data-src')).toBe(
    'https://tours.estudiomanuia360.com.br/3rodontologia_tour360/index.htm',
  );
});

test('página do tour embute o tour do R2 com acesso em tela cheia', () => {
  const h = loadPage('/tours/hidrodomi/');
  const iframe = h('main iframe');
  expect(iframe.attr('data-src')).toBe('https://tours.estudiomanuia360.com.br/hidrodomi/index.htm');
  expect(iframe.attr('title')).toMatch(/Hidrodomi/);
  expect(iframe.attr('loading')).toBe('lazy');
  expect(iframe.attr('allow')).toContain('fullscreen');
  expect(h('main a[target="_blank"][href="https://tours.estudiomanuia360.com.br/hidrodomi/index.htm"]').text()).toMatch(/tela cheia/i);
});

test('cada tour tem contexto e contato', () => {
  const $ = loadPage('/tours/fcfrp-usp/');
  expect($('main p').text().length).toBeGreaterThan(40);
  expect($('main a[href^="https://wa.me/"]').length).toBeGreaterThan(0);
});

test('descrições confirmadas pelo dono: Arlete Terra e 3R Odontologia', () => {
  expect(loadPage('/tours/arlete-terra/')('main').text()).toMatch(/loja de roupas/);
  expect(loadPage('/tours/3r-odontologia/')('main').text()).toMatch(/consultório odontológico/);
});
