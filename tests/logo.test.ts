import { existsSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { loadPage } from './helpers/dist';

test('menu mostra o símbolo (anel) ao lado do nome', () => {
  const logo = loadPage('/')('header a.logo');
  expect(logo.attr('aria-label')).toContain('Estúdio Manuia 360');
  const img = logo.find('img');
  expect(img.attr('src')).toBe('/simbolo-manuia.svg');
  expect(img.attr('alt')).toBe(''); // decorativo: o nome já está no texto do link
  expect(img.attr('width')).toBeTruthy();
  expect(logo.text()).toContain('Estúdio Manuia 360');
});

test('ícones: favicon em SVG, PNG 32 e ícone da tela inicial do celular', () => {
  const $ = loadPage('/');
  expect($('link[rel="icon"][type="image/svg+xml"]').attr('href')).toBe('/favicon.svg');
  expect($('link[rel="icon"][type="image/png"]').attr('href')).toBe('/favicon-32.png');
  expect($('link[rel="apple-touch-icon"]').attr('href')).toBe('/apple-touch-icon.png');
  for (const f of ['simbolo-manuia.svg', 'favicon.svg', 'favicon-32.png', 'apple-touch-icon.png'])
    expect(existsSync(`dist/${f}`)).toBe(true);
  expect(readFileSync('dist/favicon.svg', 'utf8')).not.toContain('>M<'); // não é mais a letra M provisória
});
