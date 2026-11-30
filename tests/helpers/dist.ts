import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { load, type CheerioAPI } from 'cheerio';

export const DIST = join(process.cwd(), 'dist');

/** Carrega dist/<path>/index.html. `path` com barra final; '/' é a home. */
export function loadPage(path: string): CheerioAPI {
  const file = join(DIST, path, 'index.html');
  if (!existsSync(file)) throw new Error(`Página não gerada: ${path}`);
  return load(readFileSync(file, 'utf8'));
}

/** Caminhos de todas as páginas index.html em dist/ (ex.: '/', '/sobre/'). 404 fica de fora. */
export function allPages(): string[] {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name === 'index.html') {
        const rel = relative(DIST, dir).split(sep).join('/');
        out.push(rel ? `/${rel}/` : '/');
      }
    }
  };
  walk(DIST);
  return out.sort();
}

export function readDist(file: string): string {
  return readFileSync(join(DIST, file), 'utf8');
}
