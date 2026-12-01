import { expect, test } from 'vitest';
import { loadPage } from './helpers/dist';

const $ = loadPage('/');

test('hero com frase principal, linha de apoio e botão de contato', () => {
  expect($('h1').text().trim()).toBe('Fotografia, vídeo e tour 360° para o agronegócio e a indústria');
  expect($('body').text()).toContain('Foto · Vídeo · Drone · Tour 360° — Ribeirão Preto e região');
  expect($('.hero a[href="/contato/"]').text()).toMatch(/Fale comigo/);
  const heroImg = $('.hero img').first();
  expect(heroImg.attr('loading')).toBe('eager');
  expect(heroImg.attr('fetchpriority')).toBe('high');
});

test('destaque do livro com a série citando só o café', () => {
  expect($('a[href="/projetos/brasil-o-poder-da-cana-de-acucar/"]').length).toBeGreaterThan(0);
  // O livro é da autora; o fotógrafo é um dos participantes (39 das imagens são dele).
  const destaque = $('.livro').text();
  expect(destaque).toContain('Larizí Srobíra');
  expect(destaque).toMatch(/um dos fotógrafos/);
  expect(destaque).toMatch(/39 imagens/);
  expect(destaque).not.toMatch(/Livro bilíngue com 39 fotografias/);
  expect($('main').text()).toMatch(/próximo é sobre o café/);
  // Só o café pode ser citado como próximo volume da série.
  const livro = $('.livro').text();
  expect(livro).not.toMatch(/algodão|soja|milho|laranja|10 livros|dez livros/i);
});

test('serviços, avaliação do Google e contato', () => {
  for (const href of ['/servicos/fotografia-agro/', '/servicos/video-e-drone/', '/servicos/tour-virtual-360/', '/servicos/industria/'])
    expect($(`main a[href="${href}"]`).length).toBeGreaterThan(0);
  expect($('main').text()).toContain('5,0 no Google');
  expect($('main a[href="https://share.google/cmlMVjwqc0UyMdMQI"]').length).toBeGreaterThan(0);
  expect($('main a[href^="https://wa.me/5516982191971"]').length).toBeGreaterThan(0);
});

test('sem faixa de números e sem seção de depoimentos vazia', () => {
  expect($('[data-cred-numbers]')).toHaveLength(0);
  expect($('[data-depoimentos]')).toHaveLength(0);
});
