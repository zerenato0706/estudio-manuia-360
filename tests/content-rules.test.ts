import { expect, test } from 'vitest';
import { validarCultura, validarProjeto } from '../src/lib/regras';

test('projeto em produção (café) não aceita fotos', () => {
  expect(validarProjeto({ status: 'em-producao', fotos: [{}] })).toContain(
    'Projeto em produção não pode ter fotos',
  );
});

test('projeto em produção não aceita capa', () => {
  expect(validarProjeto({ status: 'em-producao', fotos: [], capa: {} })).not.toEqual([]);
});

test('projeto publicado com fotos é aceito', () => {
  expect(validarProjeto({ status: 'publicado', fotos: [{}, {}] })).toEqual([]);
});

test('cultura publicada precisa de 8 ou mais fotos', () => {
  expect(validarCultura({ publicado: true, fotos: new Array(3) })).not.toEqual([]);
  expect(validarCultura({ publicado: true, fotos: new Array(8) })).toEqual([]);
  expect(validarCultura({ publicado: false, fotos: [] })).toEqual([]);
});
