import { expect, test } from 'vitest';
import { checkImage } from '../src/lib/images';

test('aceita foto exportada para web', () => {
  expect(checkImage({ path: 'a.jpg', bytes: 1_800_000, width: 2400, height: 1600 })).toEqual([]);
});

test('recusa original pesado com mensagem que ensina a corrigir', () => {
  const p = checkImage({ path: 'soja.jpg', bytes: 22_000_000, width: 8256, height: 5504 }).join(' ');
  expect(p).toMatch(/soja\.jpg/);
  expect(p).toMatch(/3 MB/);
  expect(p).toMatch(/2600/);
  expect(p).toMatch(/Lightroom/);
});

test('recusa foto vertical alta demais', () => {
  expect(checkImage({ path: 'v.jpg', bytes: 900_000, width: 1800, height: 2700 })).not.toEqual([]);
});
