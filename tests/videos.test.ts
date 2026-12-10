import { expect, test } from 'vitest';
import { loadPage } from './helpers/dist';

const AMENDOIM = 'GbWhRhuIcgw';
const COMBOIO = 'A3obAHk4mGE';
const HIDROVIA = '6znT9DJfk-E';
const CANA = 'jPw-hqYNonk';
const CAFE_COLHEITA = '1Oa7QDcnSEg';
const CAFE_TRATOR = 'fgReEvqUKlU';

test('página de vídeo mostra os 6 vídeos, amendoim primeiro e trator por último', () => {
  const $ = loadPage('/servicos/video-e-drone/');
  expect($('main').text()).toContain('Trechos de captação');
  const ids = $('main [data-video]').toArray().map((el) => $(el).attr('data-video'));
  expect(ids).toEqual([AMENDOIM, COMBOIO, HIDROVIA, CANA, CAFE_COLHEITA, CAFE_TRATOR]);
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

test('título no plural quando a página tem mais de um vídeo', () => {
  const titulos = (url: string) => {
    const $ = loadPage(url);
    return $('main h2').toArray().map((h) => $(h).text().trim());
  };
  expect(titulos('/portfolio/hidrovia-tiete/')).toContain('Vídeos');
  expect(titulos('/portfolio/amendoim/')).toContain('Vídeo');
});
