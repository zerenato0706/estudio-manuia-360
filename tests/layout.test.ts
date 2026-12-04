import { describe, expect, test } from 'vitest';
import { allPages, loadPage } from './helpers/dist';

const pages = allPages();

describe.each(pages)('página %s', (p) => {
  test('tem SEO básico e textos proibidos ausentes', () => {
    const $ = loadPage(p);
    expect($('html').attr('lang')).toBe('pt-BR');
    expect($('h1')).toHaveLength(1);
    expect($('meta[name="description"]').attr('content')?.length ?? 0).toBeGreaterThan(50);
    expect($('link[rel="canonical"]').attr('href')).toMatch(/^https:\/\/estudiomanuia360\.com\.br\/(.*\/)?$/);
    expect($('meta[property="og:image"]').attr('content')).toMatch(/^https:\/\//);
    const text = $('body').text();
    expect(text).not.toMatch(/todo o Brasil|San't Erasmo|MANUIASTUDIO360/i);
    expect($('footer').text()).toContain('Estúdio Manuia 360');
  });
});

test('títulos são únicos', () => {
  const titles = pages.map((p) => loadPage(p)('title').text());
  expect(new Set(titles).size).toBe(titles.length);
});

test('menu acessível no celular', () => {
  const $ = loadPage('/');
  expect($('header button.menu-toggle[aria-controls][aria-expanded="false"]')).toHaveLength(1);
  expect($('header nav a[href="/contato/"]').length).toBeGreaterThan(0);
});

test('no celular, o submenu do Portfólio começa fechado e abre por um botão próprio', () => {
  const $ = loadPage('/');
  const botao = $('header nav button.nav__sub-toggle');
  expect(botao).toHaveLength(1);
  expect(botao.attr('aria-expanded')).toBe('false');
  expect(botao.attr('aria-label')).toBe('Mostrar as culturas do Portfólio');
  const sub = $(`#${botao.attr('aria-controls')}`);
  expect(sub.is('ul.nav__sub')).toBe(true);
  // O link do Portfólio continua levando à página do portfólio.
  expect(botao.closest('li').children('a.nav__link').attr('href')).toBe('/portfolio/');
});
