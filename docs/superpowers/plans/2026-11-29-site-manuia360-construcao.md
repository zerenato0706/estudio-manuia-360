# Site Estúdio Manuia 360 — Plano de construção (Parte 1: o site)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir o site novo do Estúdio Manuia 360 como site estático em Astro, completo e testado, publicado num endereço de prévia (`*.pages.dev`), sem mexer ainda no domínio, nos tours nem no e-mail.

**Architecture:** Astro gera HTML estático. Todo o conteúdo (culturas, projetos, tours e posts do Diário) fica em coleções de Markdown com esquema validado, e cada regra de direitos é imposta pelo esquema. Os testes rodam sobre o HTML gerado em `dist/` (Vitest + Cheerio), o que garante título, alt, cópia e redirecionamentos de verdade, página por página.

**Tech Stack:** Astro (última versão estável), TypeScript strict, `astro:assets` (WebP/AVIF responsivo), `@astrojs/sitemap`, `@fontsource` (Cormorant Garamond e Inter, auto-hospedadas), Vitest, Cheerio, `image-size`. Hospedagem: Cloudflare Pages.

**Spec:** `docs/superpowers/specs/2026-11-29-site-manuia360-design.md`

**Fora deste plano (Parte 2, plano separado, depois que esta parte estiver no ar em prévia):**
- inventário da Hostinger e backup;
- mudança dos tours e redirecionamento dos caminhos antigos dos tours;
- DNS no Cloudflare e encaminhamento de e-mail para o Gmail;
- Search Console;
- cancelamento da Hostinger.

Prazo: antes de janeiro de 2027.

## Global Constraints

- Idioma `pt-BR` em todas as páginas; URLs em português, minúsculas, sem acento, com barra final (`trailingSlash: 'always'`).
- `site: 'https://estudiomanuia360.com.br'`.
- Frase principal, exata: **"Fotografia, vídeo e tour 360° para o agronegócio e a indústria"**.
- Linha de apoio, exata: **"Foto · Vídeo · Drone · Tour 360° — Ribeirão Preto e região"**.
- A expressão "todo o Brasil" não aparece em nenhuma página.
- **Nenhum endereço físico** em nenhuma página nem no JSON-LD. Dados estruturados usam só `areaServed`, telefone e e-mail.
- Nome sempre "Estúdio Manuia 360". Nunca "MANUIASTUDIO360".
- Contato:
  - telefone `(16) 98219-1971`;
  - WhatsApp `https://wa.me/5516982191971`;
  - e-mail `contato@estudiomanuia360.com.br`;
  - promessa "Resposta em até 24h".
- Google: "5,0 no Google · 9 avaliações", com link `https://share.google/cmlMVjwqc0UyMdMQI`.
- Cores:
  - fundo `#15130f`;
  - texto `#efe8dc`;
  - texto secundário `#b9b0a3`;
  - destaque `#c0673a`;
  - destaque claro `#d98a5c`;
  - linhas `#34302a`.
- Fontes: títulos em Cormorant Garamond 500; texto em Inter 300/400/500.
- **Home sem faixa de números.** Os números ficam no Sobre:
  - "2012 · Fotografando desde";
  - "39 · Fotos no livro da cana";
  - "12+ · Tours 360° publicados";
  - "ANAC · Drone homologado".
- **Café:** nenhuma foto, nunca. Só o texto "Em produção".
- **Série de livros:** pode dizer "Primeiro volume de uma série sobre as culturas do agro brasileiro" e citar o café como próximo volume. Nenhuma outra cultura é citada como volume futuro, nem o número de volumes.
- **Crédito do livro**, exato: "Fotografia: Mailson Pignata e José Renato Slompo". A galeria mostra só fotos dele, com o texto "39 fotografias de José Renato Slompo".
- **Usinas** aparecem sem nome. Legenda padrão: "Usina de cana-de-açúcar, interior de SP".
- **Imagens no repositório:**
  - lado maior ≤ 2600 px e arquivo ≤ 3 MB;
  - originais nunca entram no repositório;
  - `alt` em português, não vazio, em toda imagem de conteúdo.
- **Sem cookies** e sem banner de cookies. Analytics só Cloudflare Web Analytics, opcional, via token em `src/config/site.ts`.
- **Meta de qualidade:** Lighthouse no celular ≥ 90 em Desempenho, Acessibilidade, Boas práticas e SEO, na Home, na página do livro e numa página de cultura.

## Review Focus

1. **Foto original pesada.** Se ele salvar uma foto original (18–24 MB) em `src/assets/`, o build deve **falhar** com uma mensagem clara, em português, citando o arquivo. Teste na Task 2.
2. **Foto do café por engano.** Se alguém puser fotos no projeto do café (ou em qualquer projeto `em-producao`), o build deve falhar. Teste na Task 3.
3. **Link antigo `/#contato`.** O fragmento não chega ao servidor, então nenhuma regra de redirecionamento resolve isso. A Home deve mandar para `/contato/` via script. Os links `/tour360/`, `/agro/` e `/sobre` têm regra 301 no `_redirects`. Testes na Task 10.
4. **Cultura sem fotos suficientes.** Uma cultura com `publicado: false` não aparece no menu, nas listagens nem no sitemap, e a página dela não é gerada. Testes nas Tasks 7 e 12.
5. **Visitante no celular, vindo do WhatsApp ou do LinkedIn.** O menu deve funcionar com teclado e leitor de tela (botão com `aria-expanded`, links presentes no HTML mesmo sem JS) e a pré-visualização do link deve ter imagem e título. Testes nas Tasks 1 e 12.

---

## Estrutura de arquivos

```
astro.config.mjs            site, trailingSlash, sitemap (com filtro)
package.json                scripts: dev, build, check:images, test
vitest.config.ts
.gitignore                  node_modules, dist, .superpowers, conteudo/originais
README.md                   o que é o projeto + "como publicar um post no Diário"
public/_redirects           301s das páginas antigas
public/robots.txt
public/favicon.svg
scripts/check-images.mjs    guarda de tamanho das imagens (roda antes do build)
src/config/site.ts          fonte única: nome, contatos, cópias fixas, Google, analytics
src/lib/images.ts           checkImage()
src/lib/nav.ts              buildNav()
src/lib/schema.ts           businessJsonLd(), bookJsonLd()
src/styles/global.css       tokens de cor, tipografia, base
src/layouts/BaseLayout.astro
src/components/  Seo, JsonLd, Header, Footer, Gallery, GoogleRating, CredNumbers, ContactCta, TourEmbed
src/content.config.ts       coleções: culturas, projetos, tours, diario
src/content/<colecao>/*.md
src/assets/fotos/<colecao>/<slug>/*.jpg
src/pages/  index, servicos/(index, fotografia-agro, video-e-drone, tour-virtual-360, industria),
            portfolio/(index, [slug]), projetos/(index, [slug]), tours/(index, [slug]),
            diario/(index, [slug]), sobre, contato, 404
tests/helpers/dist.ts       loadPage(), allPages()
tests/*.test.ts
```

**Interface compartilhada de testes** (Task 1), usada por todas as tasks:
- `loadPage(path: string): CheerioAPI` lê `dist/<path>/index.html`. `path` com barra final; `'/'` é a home.
- `allPages(): string[]` lista os caminhos de todas as páginas HTML em `dist/`.
- Comando de verificação de toda task: `npm test`, que equivale a `npm run check:images && astro build && vitest run`. Esperado: todos os testes passam.

---

### Task 1: Projeto base, layout, SEO e configuração

**Files:**
- Create:
  - `package.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `.gitignore`;
  - `src/config/site.ts`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`;
  - `src/components/Seo.astro`, `JsonLd.astro`, `Header.astro`, `Footer.astro`;
  - `src/lib/schema.ts`, `src/lib/nav.ts`, `src/pages/index.astro` (provisória), `src/pages/404.astro`;
  - `public/favicon.svg`, `public/robots.txt`.
- Test: `tests/helpers/dist.ts`, `tests/layout.test.ts`, `tests/schema.test.ts`

**Interfaces:**
- Produces:
  - `site` (export de `src/config/site.ts`) com: `name`, `headline`, `tagline`, `phoneDisplay`, `whatsappUrl`, `email`, `responsePromise`, `areaServed: string[]`, `google: { rating: '5,0', count: 9, url }`, `social: { instagram, facebook }`, `analyticsToken?: string`.
  - `BaseLayout` com props `{ title: string; description: string; image?: ImageMetadata; noindex?: boolean }`.
  - `buildNav(culturas: { slug: string; title: string; publicado: boolean }[]): NavItem[]`, com `NavItem = { label: string; href: string; children?: NavItem[] }`.
  - `businessJsonLd(): object`.

- [ ] **Step 1: Criar o projeto e o repositório**
  - Rodar `npm create astro@latest . -- --template minimal --typescript strict --install --no-git` e depois `git init`.
  - No `.gitignore`: `node_modules/`, `dist/`, `.superpowers/`, `.astro/`, `conteudo/originais/`.
  - Instalar: `@astrojs/sitemap @fontsource/cormorant-garamond @fontsource/inter`, e em dev `vitest cheerio image-size`.
  - Em `astro.config.mjs`: `site`, `trailingSlash: 'always'`, `build.format: 'directory'`.

- [ ] **Step 2: Escrever os testes que falham** (`tests/layout.test.ts`, `tests/schema.test.ts`)

```ts
for (const p of allPages()) {
  test(`${p} tem SEO básico`, () => {
    const $ = loadPage(p);
    expect($('html').attr('lang')).toBe('pt-BR');
    expect($('h1')).toHaveLength(1);
    expect($('meta[name="description"]').attr('content')?.length).toBeGreaterThan(50);
    expect($('link[rel="canonical"]').attr('href')).toMatch(/^https:\/\/estudiomanuia360\.com\.br\/.*\/$|^https:\/\/estudiomanuia360\.com\.br\/$/);
    expect($('meta[property="og:image"]').attr('content')).toMatch(/^https:\/\//);
    const text = $('body').text();
    expect(text).not.toMatch(/todo o Brasil|San't Erasmo|MANUIASTUDIO360/i);
    expect($('footer').text()).toContain('Estúdio Manuia 360');
  });
}
test('títulos são únicos', () => { /* Set de <title> de allPages() tem o mesmo tamanho da lista */ });
test('menu acessível no celular', () => {
  const $ = loadPage('/');
  expect($('header button[aria-controls][aria-expanded="false"]')).toHaveLength(1);
  expect($('header nav a[href="/contato/"]').length).toBeGreaterThan(0);
});
test('JSON-LD da empresa sem endereço', () => {
  const ld = JSON.parse(loadPage('/')('script[type="application/ld+json"]').first().text());
  expect(ld['@type']).toBe('ProfessionalService');
  expect(ld.address).toBeUndefined();
  expect(ld.areaServed).toContain('Ribeirão Preto');
  expect(ld.telephone).toBe('+55-16-98219-1971');
  expect(ld.aggregateRating).toBeUndefined(); // nota do Google não vai no schema (regra do Google para avaliações próprias)
});
```

- [ ] **Step 3: Rodar `npm test`.** Esperado: FALHA (falta layout/JSON-LD).

- [ ] **Step 4: Implementar**
  - `site.ts` com os valores das Global Constraints. `areaServed`: `['Ribeirão Preto', 'Região de Ribeirão Preto, SP']`.
  - `global.css` com as cores como variáveis CSS (`--bg`, `--text`, `--muted`, `--accent`, `--accent-light`, `--line`) e as fontes `@fontsource` importadas no layout.
  - `Header`: logo em texto (Cormorant) e menu (Serviços, Portfólio, Projetos, Tours, Diário de campo, Sobre, Contato). No celular, o botão abre e fecha a `nav`, alternando `aria-expanded`.
  - `Footer`: nome, contatos, Instagram e Facebook, e "© 2022–<ano> Estúdio Manuia 360".
  - `Seo`: title no formato `"<título> | Estúdio Manuia 360"`, canonical, Open Graph e Twitter card. A imagem padrão de OG é a aérea da colheita.
  - Home e 404 provisórias com um `h1` cada.

- [ ] **Step 5: Rodar `npm test`.** Esperado: PASSA.

- [ ] **Step 6: Commit** — `git add -A && git commit -m "feat: projeto Astro, layout base, SEO e JSON-LD da empresa"`

---

### Task 2: Guarda de imagens e fotos da cana

**Files:**
- Create: `src/lib/images.ts`, `scripts/check-images.mjs`, `src/assets/fotos/culturas/cana-de-acucar/*.jpg`, `src/assets/fotos/projetos/brasil-o-poder-da-cana-de-acucar/capa.jpg`
- Test: `tests/images.test.ts`

**Interfaces:**
- Produces: `checkImage(file: { path: string; bytes: number; width: number; height: number }): string[]`. Devolve a lista de problemas em português; lista vazia significa OK. O script `check:images` percorre `src/assets/**/*.{jpg,jpeg,png,webp}`, imprime os problemas e sai com código 1 se houver algum.

- [ ] **Step 1: Teste que falha**

```ts
test('aceita foto web', () => expect(checkImage({ path: 'a.jpg', bytes: 1_800_000, width: 2400, height: 1600 })).toEqual([]));
test('recusa original pesado', () => {
  const p = checkImage({ path: 'soja.jpg', bytes: 22_000_000, width: 8256, height: 5504 });
  expect(p.join(' ')).toMatch(/soja\.jpg/);
  expect(p.join(' ')).toMatch(/3 MB/);
  expect(p.join(' ')).toMatch(/2600/);
});
```

- [ ] **Step 2: Rodar `npx vitest run tests/images.test.ts`.** Esperado: FALHA.

- [ ] **Step 3: Implementar** `checkImage` com os limites de 3 MB e 2600 px, e o script usando `image-size`. A mensagem ensina a correção: "Exporte do Lightroom com lado maior 2400 px, JPEG qualidade 80, sRGB".

- [ ] **Step 4: Copiar as fotos**
  - As 11 fotos de `conteudo/projetos/cana-de-acucar/fotos/` vão para `src/assets/fotos/culturas/cana-de-acucar/`.
  - `capa-livro-aberta.jpeg` vai como `capa.jpg` para a pasta do projeto.
  - Manter os nomes descritivos e rodar `npm run check:images`. Esperado: OK.

- [ ] **Step 5: Rodar `npm test`.** Esperado: PASSA. **Commit:** `feat: guarda de tamanho de imagens e fotos da cana`

---

### Task 3: Coleções de conteúdo com regras de direitos

**Files:**
- Create:
  - `src/content.config.ts`;
  - `src/content/projetos/brasil-o-poder-da-cana-de-acucar.md`;
  - `src/content/projetos/cafe.md`;
  - `src/content/culturas/cana-de-acucar.md`.
- Test: `tests/content-rules.test.ts`

**Interfaces:**
- Produces: coleções (loader `glob`, esquemas `zod`):
  - **`photo`** (sub-esquema): `{ src: image(), alt: string().min(10), legenda?: string }`.
  - **`culturas`:**
    - `{ title, description, ordem: number, publicado: boolean, capa: image(), fotos: photo[] }`;
    - o corpo em Markdown é o texto de 200–400 palavras;
    - regra: `publicado: true` exige `fotos.length >= 8`.
  - **`projetos`:**
    - `{ title, titleEn?, status: 'publicado' | 'em-producao', resumo, capa?: image(), ficha?: { autora, traducao, fotografia, editora, cidade, ano, paginas, isbnPapel, isbnEbook }, fotos: photo[] }`;
    - regra: `status: 'em-producao'` exige `fotos.length === 0` e `capa` ausente.
  - **`tours`:** `{ title, setor: 'agro' | 'industria' | 'comercio' | 'turismo' | 'instituicao', descricao, tourPath: string, capa: image(), ordem: number }`.
  - **`diario`:** `{ title, description, data: date(), capa: image(), fotos: photo[], rascunho: boolean }`.
  - Exportar as funções de regra puras `validarCultura(data)` e `validarProjeto(data)`, usadas no `superRefine` e nos testes.

- [ ] **Step 1: Testes que falham** (sobre as funções puras de regra)

```ts
test('café não aceita fotos', () => {
  expect(validarProjeto({ status: 'em-producao', fotos: [{}] })).toContain('Projeto em produção não pode ter fotos');
});
test('cultura publicada precisa de 8+ fotos', () => {
  expect(validarCultura({ publicado: true, fotos: new Array(3) })).not.toEqual([]);
  expect(validarCultura({ publicado: false, fotos: [] })).toEqual([]);
});
```

- [ ] **Step 2: Rodar.** Esperado: FALHA.

- [ ] **Step 3: Implementar** os esquemas e as regras, e criar os 3 arquivos de conteúdo.
  - O livro leva a ficha exata de `conteudo/projetos/cana-de-acucar/ficha-bibliografica.txt`: NS Consultoria, Ribeirão Preto, 2026, 180 páginas, ISBN papel 978-65-979406-2-2, ISBN e-book 978-65-979406-1-5, `fotografia: 'Mailson Pignata e José Renato Slompo'`.
  - O livro leva **as 11 fotos**, com `alt` e legenda escritos olhando cada imagem.
  - O café fica com `status: em-producao` e `fotos: []`.
  - A cana fica com `publicado: true` e as mesmas 11 fotos.
  - **Escrever o texto da cana** (200–400 palavras), sobre o setor sucroenergético na região de Ribeirão Preto, colheita mecanizada e imagens aéreas. Marcar no PR que **o José Renato precisa revisar o texto**.

- [ ] **Step 4: Rodar `npm test`.** Esperado: PASSA. **Commit:** `feat: coleções de conteúdo com regras de direitos (café sem fotos)`

---

### Task 4: Galeria com ampliação

**Files:**
- Create: `src/components/Gallery.astro`
- Test: `tests/gallery.test.ts` (sobre `/portfolio/cana-de-acucar/`, depois da Task 7; até lá, uma página de teste em `src/pages/_teste-galeria.astro` que é **removida** no fim da Task 7)

**Interfaces:**
- Produces: `<Gallery photos={photo[]} layout?: 'grid' | 'mosaic' />`.
  - Usa `<Picture>` do `astro:assets` com `formats={['avif','webp']}` e `widths` 480/960/1600/2400.
  - A primeira imagem tem `loading="eager"`, as demais `lazy`.
  - Clique ou Enter abre um `<dialog>` com a foto grande, a legenda e as setas ←/→. Esc fecha. O foco volta à miniatura.

- [ ] **Step 1: Teste que falha**

```ts
const $ = loadPage(GALERIA);
$('main img').each((_, el) => {
  expect($(el).attr('alt')?.trim().length).toBeGreaterThan(0);
  expect($(el).attr('width')).toBeTruthy();
  expect($(el).attr('height')).toBeTruthy();
});
expect($('main img').first().attr('loading')).toBe('eager');
expect($('main img').eq(1).attr('loading')).toBe('lazy');
expect($('dialog')).toHaveLength(1);
expect($('main [data-gallery-item]').first().is('button')).toBe(true);
```

- [ ] **Step 2: Rodar.** FALHA. **Step 3: Implementar.** **Step 4: Rodar.** PASSA.
- [ ] **Step 5: Verificação manual** com `npm run dev` no navegador: abrir, navegar com as setas, Esc e Tab. **Commit:** `feat: galeria acessível com ampliação`

---

### Task 5: Home

**Files:**
- Modify: `src/pages/index.astro`
- Create: `src/components/GoogleRating.astro`, `src/components/ContactCta.astro`
- Test: `tests/home.test.ts`

**Interfaces:**
- Consumes: `site`, `Gallery`, as coleções `projetos` e `culturas`.
- Produces:
  - `<GoogleRating />`: "5,0 no Google · 9 avaliações", com link e estrelas em SVG (`aria-hidden`).
  - `<ContactCta title? />`: bloco com o botão de WhatsApp e o link para `/contato/`.
  - `site.depoimentos: { nome: string; texto: string; empresa?: string; fonte: 'google' | 'direto' }[]` em `site.ts`, começando vazio (`[]`).
  - O `GoogleRating` mostra até 3 depoimentos quando houver. Com a lista vazia, mostra só a nota, sem seção vazia. Os depoimentos são adicionados depois, à mão, com trechos curtos das avaliações do Google ou depoimentos recebidos diretamente.

Ordem da Home, conforme o mockup aprovado `direcao-visual-v3.html` na variação "sem faixa de números":
1. Hero com a foto `02-cana-vista-aerea-tratores-transbordos` em `loading="eager"` e `fetchpriority="high"`, o `h1` = frase principal, a linha de apoio e o botão "Fale comigo" → `/contato/`.
2. Destaque do livro: capa, kicker "Projeto editorial", título e o texto "Livro bilíngue com 39 fotografias de José Renato Slompo. Primeiro volume de uma série sobre as culturas do agro brasileiro — o próximo é sobre o café." Link para a página do livro.
3. Faixa com 3 fotos.
4. Serviços em 4 cartões com links: Fotografia para o agro, Vídeo e drone, Tour 360° e Street View, Indústria e logística.
5. `GoogleRating`.
6. `ContactCta`.

- [ ] **Step 1: Teste que falha**

```ts
const $ = loadPage('/');
expect($('h1').text().trim()).toBe('Fotografia, vídeo e tour 360° para o agronegócio e a indústria');
expect($('body').text()).toContain('Foto · Vídeo · Drone · Tour 360° — Ribeirão Preto e região');
expect($('a[href="/projetos/brasil-o-poder-da-cana-de-acucar/"]').length).toBeGreaterThan(0);
expect($('body').text()).toContain('5,0 no Google');
expect($('[data-cred-numbers]')).toHaveLength(0); // sem faixa de números na home
expect($('a[href^="https://wa.me/5516982191971"]').length).toBeGreaterThan(0);
expect($('body').text()).not.toMatch(/algodão|soja.*volume|10 livros|dez livros/i);
expect($('[data-depoimentos]')).toHaveLength(0); // lista vazia = sem seção vazia
```

- [ ] **Step 2: FALHA → Step 3: Implementar → Step 4: PASSA.**
- [ ] **Step 5: Verificação visual** no navegador, em 1440 px e em 375 px, comparando com o mockup. **Commit:** `feat: home editorial no escuro`

---

### Task 6: Projetos (livro e café)

**Files:**
- Create: `src/pages/projetos/index.astro`, `src/pages/projetos/[slug].astro`
- Modify: `src/lib/schema.ts` (adicionar `bookJsonLd`)
- Test: `tests/projetos.test.ts`

**Interfaces:**
- Produces: `bookJsonLd(p: CollectionEntry<'projetos'>): object`, com `@type: 'Book'`, `isbn` (papel), `author`, `contributor` (os dois fotógrafos), `inLanguage: ['pt-BR','en']`, `datePublished: '2026'` e `publisher`.

- [ ] **Step 1: Teste que falha**

```ts
const livro = loadPage('/projetos/brasil-o-poder-da-cana-de-acucar/');
const t = livro('main').text();
for (const s of ['978-65-979406-2-2','978-65-979406-1-5','NS Consultoria','180','Fotografia: Mailson Pignata e José Renato Slompo','39 fotografias de José Renato Slompo','café'])
  expect(t).toContain(s);
expect(livro('script[type="application/ld+json"]').text()).toContain('"Book"');
const cafe = loadPage('/projetos/cafe/');
expect(cafe('main img')).toHaveLength(0);
expect(cafe('main').text()).toContain('Em produção');
```

- [ ] **Step 2: FALHA → Step 3: Implementar.**
  - A página do livro tem: capa grande, título PT e EN, resumo, a ficha numa tabela `<dl>`, a galeria e a frase da série citando o café.
  - A página `em-producao` mostra só o título, "Em produção" e uma frase curta.
- [ ] **Step 4: PASSA. Commit:** `feat: páginas de projetos editoriais`

---

### Task 7: Portfólio por cultura

**Files:**
- Create: `src/pages/portfolio/index.astro`, `src/pages/portfolio/[slug].astro`
- Modify: `src/components/Header.astro` (o submenu do Portfólio vem de `buildNav`)
- Delete: `src/pages/_teste-galeria.astro`; o teste da Task 4 passa a apontar para `/portfolio/cana-de-acucar/`
- Test: `tests/portfolio.test.ts`

- [ ] **Step 1: Teste que falha.** Criar `src/content/culturas/soja.md` com `publicado: false`, `fotos: []` e capa reaproveitando uma foto da cana. Essa capa é trocada quando chegarem as fotos de soja.

```ts
expect(allPages()).toContain('/portfolio/cana-de-acucar/');
expect(allPages()).not.toContain('/portfolio/soja/');
expect(loadPage('/')('header').text()).not.toContain('Soja');
const c = loadPage('/portfolio/cana-de-acucar/');
expect(c('main').text().split(/\s+/).length).toBeGreaterThan(200);
expect(c('main img').length).toBeGreaterThanOrEqual(8);
expect(c('a[href^="https://wa.me/"]').length).toBeGreaterThan(0);
```

- [ ] **Step 2: FALHA → Step 3: Implementar.** `getStaticPaths` filtra `publicado`. `buildNav` recebe só as publicadas, na ordem de `ordem`.
- [ ] **Step 4: PASSA. Commit:** `feat: portfólio por cultura (só publicadas)`

---

### Task 8: Serviços

**Files:**
- Create: `src/pages/servicos/index.astro`, `fotografia-agro.astro`, `video-e-drone.astro`, `tour-virtual-360.astro`, `industria.astro`
- Test: `tests/servicos.test.ts`

Cada página tem 300–500 palavras (texto escrito pelo Claude e revisado pelo José Renato), uma lista "O que está incluso", fotos e `ContactCta`. Pontos obrigatórios:
- **video-e-drone:** usa a palavra "captação"; diz "edição com parceiro, quando necessária"; cita "ANAC" e "DECEA". Não promete "produção completa".
- **tour-virtual-360:** tem uma seção "Google Street View" (fazendas, revendas, indústrias, pousadas) e link para `/tours/`.
- **industria:** cita a Hidrodomi (tour) e a captação para logística, sem nomear a empresa de logística.
- **Todas:** "Deslocamento para fora de Ribeirão Preto e região é orçado à parte".
- Fotos de bastidor: o arquivo ainda não existe. Usar o slot `bastidor` com uma foto da cana até o José Renato enviar a dele, e registrar no README como pendência.

- [ ] **Step 1: Teste que falha**

```ts
const v = loadPage('/servicos/video-e-drone/')('main').text();
expect(v).toMatch(/captação/i); expect(v).toMatch(/ANAC/); expect(v).toMatch(/DECEA/);
expect(v).not.toMatch(/produção completa/i);
expect(loadPage('/servicos/tour-virtual-360/')('main').text()).toMatch(/Google Street View/);
for (const s of ['fotografia-agro','video-e-drone','tour-virtual-360','industria'])
  expect(loadPage(`/servicos/${s}/`)('main').text()).toMatch(/orçado à parte/);
```

- [ ] **Step 2: FALHA → Step 3: Implementar → Step 4: PASSA. Commit:** `feat: páginas de serviços`

---

### Task 9: Tours 360

**Files:**
- Create:
  - `src/content/tours/*.md` (12 tours);
  - `src/pages/tours/index.astro`, `src/pages/tours/[slug].astro`;
  - `src/components/TourEmbed.astro`;
  - `src/assets/fotos/tours/*.jpg`.
- Modify: `src/config/site.ts` (adicionar `toursBaseUrl: 'https://estudiomanuia360.com.br'`; a Parte 2 troca esse valor pelo endereço definitivo)
- Test: `tests/tours.test.ts`

Os 12 tours, como `slug → tourPath`:
- `acib-bariri-sede-social` → `tour360_sedesocial`
- `hidrodomi` → `hidrodomi`
- `farmacia-essencia-do-ser` → `essenciadoser`
- `fcfrp-usp` → `fcfrpusp`
- `villa-sucree-wladimir-meirelles` → `villasucree_wladimirmeirelles`
- `museu-mario-fava` → `museumariofava`
- `claudia-passoni` → `hyperesidence`
- `sarandi-tratores` → `saranditratores`
- `uniao-correntes` → `uniaocorrentes`
- `agua-das-pedras` → `aguadaspedras`
- `pousada-do-xerife` → `pousadadoxerife`
- `villa-sucree-mosteiro` → `villasucree_mosteiro`

Ordem: agro e indústria primeiro (Sarandi, Hidrodomi, União Correntes, FCFRP‑USP), depois os demais.

**Capas:** baixar as miniaturas que hoje estão no próprio site dele (`wp-content/uploads`) **depois de pedir o OK do José Renato**, e passar pela guarda de imagens.

- [ ] **Step 1: Teste que falha**

```ts
const idx = loadPage('/tours/');
expect(idx('main a[href^="/tours/"]').length).toBeGreaterThanOrEqual(12);
const h = loadPage('/tours/hidrodomi/');
expect(h('iframe').attr('src')).toBe('https://estudiomanuia360.com.br/hidrodomi/index.htm');
expect(h('iframe').attr('title')).toBeTruthy();
expect(h('iframe').attr('loading')).toBe('lazy');
expect(h('a[target="_blank"][href$="/hidrodomi/index.htm"]').text()).toMatch(/tela cheia/i);
```

- [ ] **Step 2: FALHA → Step 3: Implementar.** O `TourEmbed` usa `allow="fullscreen; xr-spatial-tracking; gyroscope; accelerometer"`. Em telas pequenas, mostra a capa com um botão "Abrir tour" em vez do iframe.
- [ ] **Step 4: PASSA. Commit:** `feat: galeria e páginas de tours 360`

---

### Task 10: Sobre, Contato e links antigos

**Files:**
- Create:
  - `src/pages/sobre.astro`, `src/pages/contato.astro`;
  - `src/components/CredNumbers.astro`;
  - `public/_redirects`.
- Modify: `src/pages/index.astro` (script do `#contato`), `src/config/site.ts` (adicionar `formAccessKey: string`)
- Test: `tests/sobre-contato.test.ts`, `tests/redirects.test.ts`

**Sobre:**
- a história;
- o significado de "manuia" (do texto atual);
- fotógrafo desde 2012;
- os bancos de imagens (Getty/iStock, Shutterstock, Adobe Stock);
- ANAC e DECEA;
- `CredNumbers` (com `data-cred-numbers`) com os quatro números das Global Constraints;
- `GoogleRating`;
- foto dele: usar o retrato da página Sobre atual (baixar com o OK dele) até chegar a foto de campo.

**Contato:**
- botão grande de WhatsApp com mensagem pré-preenchida ("Olá! Vim pelo site e gostaria de um orçamento.");
- telefone, e-mail e "Resposta em até 24h";
- formulário Web3Forms (`action="https://api.web3forms.com/submit"`) com os campos nome, e-mail, empresa (opcional) e mensagem, mais um honeypot `botcheck` e o redirecionamento para `/contato/obrigado/`.
- A chave do Web3Forms é **criada pelo José Renato** no site deles com o e-mail dele. Ela é pública por natureza, porque fica no HTML. Até lá, usar `formAccessKey: ''`: com a chave vazia, o formulário é substituído por um aviso para usar WhatsApp ou e-mail.

**`_redirects`** (formato Cloudflare Pages):
```
/tour360/  /tours/  301
/tour360   /tours/  301
/agro/     /servicos/fotografia-agro/  301
/agro      /servicos/fotografia-agro/  301
/sobre     /sobre/  301
```

**Home:** script inline, mínimo: `if (location.hash === '#contato') location.replace('/contato/')`.

- [ ] **Step 1: Testes que falham**

```ts
const s = loadPage('/sobre/');
expect(s('[data-cred-numbers]').text()).toMatch(/2012[\s\S]*39[\s\S]*12\+[\s\S]*ANAC/);
expect(s('main').text()).toMatch(/Getty/);
const c = loadPage('/contato/');
expect(c('a[href^="https://wa.me/5516982191971?text="]').length).toBeGreaterThan(0);
expect(c('main').text()).toContain('Resposta em até 24h');
expect(c('main').text()).toContain('contato@estudiomanuia360.com.br');
const r = readFileSync('dist/_redirects', 'utf8');
for (const [from, to] of [['/tour360/','/tours/'],['/agro/','/servicos/fotografia-agro/'],['/sobre','/sobre/']])
  expect(r).toMatch(new RegExp(`^${from}\\s+${to}\\s+301$`, 'm'));
expect(loadPage('/')('script').text()).toContain("'#contato'");
```

- [ ] **Step 2: FALHA → Step 3: Implementar → Step 4: PASSA. Commit:** `feat: sobre, contato e redirecionamentos das páginas antigas`

---

### Task 11: Diário de campo

**Files:**
- Create:
  - `src/pages/diario/index.astro`, `src/pages/diario/[slug].astro`;
  - `src/content/diario/2026-12-bastidores-do-livro-da-cana.md` (primeiro post, a partir das fotos e da história do livro; o José Renato revisa);
  - `src/content/diario/_exemplo-rascunho.md` (`rascunho: true`).
- Modify: `README.md` (seção "Como publicar no Diário de campo", passo a passo para fazer com o Claude Code)
- Test: `tests/diario.test.ts`

- [ ] **Step 1: Teste que falha**

```ts
expect(allPages()).toContain('/diario/2026-12-bastidores-do-livro-da-cana/');
expect(allPages().some(p => p.includes('exemplo-rascunho'))).toBe(false);
const d = loadPage('/diario/');
// posts em ordem decrescente de data: comparar os atributos datetime dos <time> na lista
```

- [ ] **Step 2: FALHA → Step 3: Implementar** (rascunhos filtrados; ordem por `data` decrescente; cada post com `<time datetime>`, galeria e `ContactCta`).
- [ ] **Step 4: PASSA. Commit:** `feat: diário de campo`

---

### Task 12: Sitemap, robots, compartilhamento e analytics

**Files:**
- Modify: `astro.config.mjs` (filtro do sitemap), `public/robots.txt`, `src/components/Seo.astro`, `src/layouts/BaseLayout.astro` (snippet do Cloudflare Web Analytics, só se `site.analyticsToken` existir)
- Test: `tests/seo-final.test.ts`

- [ ] **Step 1: Teste que falha**

```ts
const sm = readFileSync('dist/sitemap-0.xml', 'utf8');
expect(sm).toContain('/projetos/cafe/');            // exceção deliberada
expect(sm).not.toContain('/portfolio/soja/');
expect(sm).not.toContain('/404');
expect(readFileSync('dist/robots.txt','utf8')).toMatch(/Sitemap: https:\/\/estudiomanuia360\.com\.br\/sitemap-index\.xml/);
const $ = loadPage('/projetos/brasil-o-poder-da-cana-de-acucar/');
expect($('meta[property="og:image"]').attr('content')).toMatch(/\.(jpg|webp)$/);
expect($('meta[property="og:title"]').attr('content')).toMatch(/Poder da Cana/);
expect(loadPage('/')('script[src*="cloudflareinsights"]')).toHaveLength(0); // sem token = sem script
```

- [ ] **Step 2: FALHA → Step 3: Implementar.** A imagem OG de cada página é a capa dela, exportada em 1200×630 com `getImage`.
- [ ] **Step 4: PASSA. Commit:** `feat: sitemap, robots e imagens de compartilhamento`

---

### Task 13: Verificação de qualidade e publicação em prévia

**Files:**
- Modify: `README.md` (visão geral do projeto para o portfólio de dev: decisões, estrutura, como rodar, pendências de conteúdo)

- [ ] **Step 1: Lighthouse no celular.** Rodar `npm run build && npx astro preview` e `npx lighthouse http://localhost:4321/ --form-factor=mobile --only-categories=performance,accessibility,best-practices,seo --output=json --quiet`, repetindo para `/projetos/brasil-o-poder-da-cana-de-acucar/` e `/portfolio/cana-de-acucar/`.
  - Esperado: as quatro notas ≥ 90 nas três páginas.
  - Se alguma ficar abaixo, corrigir e repetir.
- [ ] **Step 2: Conferência manual** no navegador, em 375 px e 1440 px, de todas as páginas do menu. Verificar o contraste do texto `#b9b0a3` sobre `#15130f`.
- [ ] **Step 3: Repositório no GitHub.**
  - **O José Renato** cria a conta (se ainda não tiver) e um repositório público `estudio-manuia-360`.
  - Com o OK dele, `git remote add origin …` e `git push -u origin main`.
- [ ] **Step 4: Cloudflare Pages.**
  - **O José Renato** cria a conta Cloudflare e conecta o repositório, com o comando de build `npm run build`, a pasta de saída `dist` e a variável `NODE_VERSION` igual à versão do Node local.
  - Esperado: o site abre em `https://<projeto>.pages.dev` e os redirecionamentos de `/agro/` e `/tour360/` funcionam lá.
  - O domínio **não** é tocado nesta parte.
- [ ] **Step 5: Lista de pendências para o José Renato**, no README e na mensagem final:
  - revisar todos os textos;
  - fotos de soja, amendoim e outras culturas;
  - foto dele em campo;
  - fotos da indústria;
  - chave do Web3Forms;
  - pedir depoimentos (Larizi, Hidrodomi, Sarandi, FCFRP‑USP);
  - conferir a data de renovação da Hostinger.
- [ ] **Step 6: Commit** `docs: README do projeto e pendências` e push com o OK dele.
