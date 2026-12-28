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

test('Diário saiu do menu, deu lugar a Vídeos, e segue acessível pela home, pelo livro e pelo rodapé', () => {
  const $ = loadPage('/');
  const menu = $('#menu-principal .nav__link').toArray().map((a) => $(a).text().trim());
  expect(menu).toEqual(['Serviços', 'Portfólio', 'Vídeos', 'Projetos', 'Tours 360°', 'Sobre', 'Contato']);
  expect($(`main .livro a[href="${POST}"]`)).toHaveLength(1);
  expect(loadPage('/projetos/brasil-o-poder-da-cana-de-acucar/')(`main a[href="${POST}"]`).length).toBeGreaterThan(0);
  expect($('footer a[href="/diario/"]')).toHaveLength(1);
});
