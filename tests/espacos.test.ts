import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

/** O Astro junta a linha anterior com o link quando a quebra de linha some: "serviço de<a>". */
test('nenhum link fica grudado na palavra anterior ou seguinte', () => {
  const paginas = readdirSync('dist', { recursive: true })
    .map(String)
    .filter((f) => f.endsWith('.html'));
  const erros: string[] = [];
  for (const f of paginas) {
    const html = readFileSync(join('dist', f), 'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g, '');
    for (const m of html.matchAll(/[\p{L}\d,;:]<a [^>]*>[^<]{0,40}|[^>]{0,20}<\/a>[\p{L}\d]+/gu)) erros.push(`${f}: ${m[0]}`);
  }
  expect(erros).toEqual([]);
});
