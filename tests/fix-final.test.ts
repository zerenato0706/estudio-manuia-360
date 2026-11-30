import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { embargoProblems } from '../src/lib/images';
import { validarCorpoProjeto } from '../src/lib/regras';
import { loadPage } from './helpers/dist';

test('o build de produção também roda a guarda de imagens', () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  expect(pkg.scripts.build).toMatch(/check-images|check:images/);
});

test('fotos na pasta de um projeto em produção são recusadas', () => {
  const p = embargoProblems(['src/assets/fotos/projetos/cafe/colheita.jpg', 'src/assets/fotos/culturas/cana-de-acucar/a.jpg'], ['cafe']);
  expect(p).toHaveLength(1);
  expect(p[0]).toMatch(/cafe\/colheita\.jpg/);
});

test('texto de projeto em produção não pode ter imagem', () => {
  expect(validarCorpoProjeto('em-producao', 'Texto ![foto](../../assets/x.jpg)')).not.toEqual([]);
  expect(validarCorpoProjeto('em-producao', 'Texto <img src="x.jpg">')).not.toEqual([]);
  expect(validarCorpoProjeto('em-producao', 'Só texto.')).toEqual([]);
  expect(validarCorpoProjeto('publicado', '![foto](x.jpg)')).toEqual([]);
});

test('no celular o tour não é baixado escondido: iframe sem src até o script decidir', () => {
  const iframe = loadPage('/tours/hidrodomi/')('main iframe');
  expect(iframe.attr('src')).toBeUndefined();
  expect(iframe.attr('data-src')).toBe('https://tours.estudiomanuia360.com.br/hidrodomi/index.htm');
});

test('imagens de compartilhamento ficam abaixo de 200 KB (limite do WhatsApp ~300 KB)', () => {
  for (const page of ['/', '/projetos/brasil-o-poder-da-cana-de-acucar/', '/sobre/']) {
    const og = loadPage(page)('meta[property="og:image"]').attr('content')!;
    expect(statSync(join('dist', new URL(og).pathname)).size).toBeLessThan(200 * 1024);
  }
});
