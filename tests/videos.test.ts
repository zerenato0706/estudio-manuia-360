import { expect, test } from 'vitest';
import { loadPage } from './helpers/dist';

const AMENDOIM = 'GbWhRhuIcgw';
const COMBOIO = 'iiYDHxo4BgI';
const HIDROVIA = '6znT9DJfk-E';
const CANA = 'TLgEbwNYGCQ';
const CANA_ANTIGO = 'jPw-hqYNonk';
const CAFE_CAMINHO = 'RY7ghzVgIiQ';
const CAFE_COLHEITA = '1Oa7QDcnSEg';
const CAFE_TRATOR = 'fgReEvqUKlU';

test('página de vídeo mostra os 5 vídeos, o de cana primeiro e o da hidrovia por último', () => {
  const $ = loadPage('/servicos/video-e-drone/');
  expect($('main').text()).toContain('Trechos de captação');
  const ids = $('main [data-video]').toArray().map((el) => $(el).attr('data-video'));
  expect(ids).toEqual([CANA, CAFE_CAMINHO, AMENDOIM, COMBOIO, HIDROVIA]);
});

test('vídeo começa como capa com botão de play, sem carregar o YouTube', () => {
  const $ = loadPage('/servicos/video-e-drone/');
  expect($('main iframe')).toHaveLength(0);
  const v = $(`main [data-video="${HIDROVIA}"]`);
  expect(v.find('button').attr('aria-label')).toMatch(/^Assistir ao vídeo: /);
  expect(v.find('img').attr('alt')?.length ?? 0).toBeGreaterThan(10);
  // Sem JavaScript, o link leva direto ao YouTube.
  expect(v.find(`a[href="https://www.youtube.com/watch?v=${HIDROVIA}"]`).length).toBe(1);
  expect($('script').text()).toContain('youtube-nocookie.com/embed/');
});

test('cada vídeo aparece também na página do seu tema', () => {
  expect(loadPage('/portfolio/cana-de-acucar/')(`main [data-video="${CANA}"]`)).toHaveLength(1);
  expect(loadPage('/portfolio/hidrovia-tiete/')(`main [data-video="${HIDROVIA}"]`)).toHaveLength(1);
  expect(loadPage('/portfolio/hidrovia-tiete/')(`main [data-video="${COMBOIO}"]`)).toHaveLength(1);
  expect(loadPage('/servicos/industria/')(`main [data-video="${COMBOIO}"]`)).toHaveLength(1);
  expect(loadPage('/portfolio/amendoim/')(`main [data-video="${AMENDOIM}"]`)).toHaveLength(1);
  expect(loadPage('/servicos/industria/')(`main [data-video="${HIDROVIA}"]`)).toHaveLength(1);
});

test('vídeo do café fica só na página de vídeos, fora da página do projeto do livro', () => {
  const $ = loadPage('/servicos/video-e-drone/');
  expect($('main').text()).toContain('Batatais (SP)');
  expect($('main').text()).not.toContain('sem edição');
  expect($('main').text()).not.toContain('trechos brutos');
  expect(loadPage('/projetos/cafe/')('main [data-video]')).toHaveLength(0);
});

test('título da seção de vídeos sempre no plural', () => {
  const titulos = (url: string) => {
    const $ = loadPage(url);
    return $('main h2').toArray().map((h) => $(h).text().trim());
  };
  for (const url of ['/portfolio/hidrovia-tiete/', '/portfolio/amendoim/', '/portfolio/cana-de-acucar/']) {
    expect(titulos(url)).toContain('Vídeos');
    expect(titulos(url)).not.toContain('Vídeo');
  }
  expect(titulos('/servicos/industria/')).toContain('Vídeos: logística na hidrovia Tietê');
});

test('o comboio corrigido diz três chatas e não aparece a versão antiga', () => {
  const $ = loadPage('/servicos/video-e-drone/');
  expect($('main').text()).toContain('três chatas');
  expect($('main').text()).not.toContain('quatro chatas');
  expect($('main [data-video="A3obAHk4mGE"]')).toHaveLength(0);
});

test('os dois trechos antigos de café saíram do site', () => {
  const $ = loadPage('/servicos/video-e-drone/');
  for (const id of [CAFE_COLHEITA, CAFE_TRATOR]) expect($.html()).not.toContain(id);
});

test('o vídeo novo da cana tomou o lugar do antigo, sem citar o município', () => {
  for (const url of ['/servicos/video-e-drone/', '/portfolio/cana-de-acucar/']) {
    const $ = loadPage(url);
    expect($.html()).not.toContain(CANA_ANTIGO);
    expect($(`main [data-video="${CANA}"]`).text()).not.toContain('Bariri');
  }
});
