import { expect, test } from 'vitest';
import { allPages, loadPage } from './helpers/dist';

const POST = '/diario/2026-11-bastidores-do-livro-da-cana/';

test('post publicado vira página; rascunho não', () => {
  expect(allPages()).toContain(POST);
  expect(allPages().some((p) => p.includes('exemplo-rascunho'))).toBe(false);
  expect(loadPage('/diario/')('main').text()).not.toMatch(/Exemplo de rascunho/);
});

test('lista em ordem do mais novo para o mais antigo', () => {
  const $ = loadPage('/diario/');
  const datas = $('main li time').toArray().map((el) => $(el).attr('datetime')!);
  expect(datas.length).toBeGreaterThanOrEqual(1);
  expect([...datas].sort().reverse()).toEqual(datas);
});

test('post tem data, galeria e contato', () => {
  const $ = loadPage(POST);
  expect($('main time').attr('datetime')).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect($('main [data-gallery] img').length).toBeGreaterThanOrEqual(6);
  expect($('main a[href^="https://wa.me/"]').length).toBeGreaterThan(0);
});
