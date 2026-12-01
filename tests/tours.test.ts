import { readdirSync } from 'node:fs';
import { expect, test } from 'vitest';
import { loadPage } from './helpers/dist';

/** Tours publicados = arquivos .md em src/content/tours (23 vieram do site antigo; novos só somam). */
const PUBLICADOS = readdirSync('src/content/tours').filter((f) => f.endsWith('.md')).length;

test('índice lista todos os tours publicados (no mínimo os 23 do site antigo), agro e indústria primeiro', () => {
  const $ = loadPage('/tours/');
  const links = $('main a[href^="/tours/"]').toArray().map((el) => $(el).attr('href'));
  const unicos = [...new Set(links)];
  expect(PUBLICADOS).toBeGreaterThanOrEqual(23);
  expect(unicos.length).toBe(PUBLICADOS);
  expect(unicos[0]).toBe('/tours/sarandi-tratores/');
  expect(unicos).toContain('/tours/villa-sucree-acacias/');
  expect(unicos).toContain('/tours/3r-odontologia/');
});

test('índice agrupa os tours por setor, cada grupo com título', () => {
  const $ = loadPage('/tours/');
  const grupos = $('main [data-setor] h2').toArray().map((h) => $(h).text().trim());
  expect(grupos).toEqual(['Agro e indústria', 'Instituições', 'Turismo e eventos', 'Comércio e serviços']);
  expect($('main ul img').length).toBe(PUBLICADOS);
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
