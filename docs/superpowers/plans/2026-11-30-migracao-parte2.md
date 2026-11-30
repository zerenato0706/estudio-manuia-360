# Parte 2 — Migração para o Cloudflare — Plano de execução

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
> **Neste plano:** a maioria das tarefas depende de ações do dono, que faz logins e pagamentos, e de autorizações no navegador. Por isso ele é executado **nesta sessão**, com o dono acompanhando.

**Goal:** Colocar o site novo em `estudiomanuia360.com.br`, levar os 29 tours e o `wp-content/uploads` para o Cloudflare R2 em `tours.estudiomanuia360.com.br`, encaminhar o e-mail do domínio para o Gmail, e então desligar a Hostinger sem quebrar nenhum link.

**Architecture:** O DNS passa da Hostinger para o Cloudflare. O site continua no Cloudflare Pages. Os tours (arquivos estáticos do 3DVista) ficam num bucket R2 público com domínio próprio, e os caminhos antigos `/<pasta>/*` redirecionam com 301 via `public/_redirects`. O e-mail fica no Cloudflare Email Routing, com catch-all para o Gmail.

**Tech Stack:** Cloudflare (DNS, Pages, R2, Transform Rules, Email Routing), Registro.br, rclone, Astro (site existente), Vitest, Node 24.

**Spec:** `docs/superpowers/specs/2026-11-30-migracao-parte2-design.md`

## Global Constraints

- **Domínios:**
  - site em `https://estudiomanuia360.com.br/`;
  - `www.estudiomanuia360.com.br` faz 301 para o domínio sem `www`;
  - tours em `https://tours.estudiomanuia360.com.br/<pasta>/...`.
- **Bucket R2:** `manuia-tours`. Os nomes das pastas dos tours **não mudam**.
- **As 29 pastas de tour** (os 23 publicados estão em `src/content/tours/*.md`, campo `tourPath`):
  - **testes:** `cafebazilli`, `edificioaquarela`, `gamtransportes`, `hidrodomi360`, `rdrtransportes`, `tour360_spinagro`.
- **Redirecionamentos:**
  - `/<pasta>/* https://tours.estudiomanuia360.com.br/<pasta>/:splat 301`;
  - `/<pasta> https://tours.estudiomanuia360.com.br/<pasta>/index.htm 301`;
  - `/wp-content/uploads/* https://tours.estudiomanuia360.com.br/wp-content/uploads/:splat 301`;
  - total ≤ 100 regras dinâmicas.
- **Fora do Google:** todo o subdomínio `tours.` responde com `X-Robots-Tag: noindex`.
- **E-mail:** catch-all de `@estudiomanuia360.com.br` para o Gmail do dono.
- **Nenhuma senha, chave, token ou dado de cartão passa pelo Claude.** O dono digita tudo isso.
- **Toda alteração de configuração** no Cloudflare ou no Registro.br pede o OK do dono **antes do clique**.
- **Datas:** domínio renovado no Registro.br até **04/02/2027**. Renovação da Hostinger desligada só depois da Task 9, e antes de **24/02/2027**.
- **Hostinger:** só é cancelada depois que o backup estiver conferido em dois lugares.

## Review Focus

1. **Link antigo de tour com parâmetros ou subcaminhos.** Exemplo: `/hidrodomi/index.htm?v=123` ou `/hidrodomi/media/...`. Deve chegar ao mesmo arquivo no subdomínio, mantendo o caminho e a query. Teste na Task 5 (regra com `:splat`) e verificação na Task 7.
2. **Pasta digitada sem barra final** (`/hidrodomi`). Deve abrir o tour, e não dar 404. Teste na Task 5.
3. **Tipo de arquivo errado no R2.** `.htm` servido como `application/octet-stream` faz o navegador baixar o arquivo em vez de abrir o tour. O script de verificação confere o `content-type: text/html` (Task 7) e o upload define o tipo pela extensão (Task 4).
4. **Tour de teste sumido.** As 6 pastas de teste precisam estar no bucket e ter redirecionamento. Teste na Task 5 (lista completa = 29) e verificação na Task 7.
5. **E-mail na janela da troca do MX.** Uma mensagem enviada durante a troca deve chegar no Gmail ou na Hostinger, nunca se perder. Verificação na Task 8, com um envio de teste depois da propagação. O webmail da Hostinger continua acessível até o cancelamento.

---

## Estrutura de arquivos (código)

```
src/config/tours-teste.json      lista das 6 pastas de teste (fonte única)
src/lib/redirects.ts             regrasRedirectTours(pastas, base) → linhas do _redirects
scripts/gerar-redirects.mjs      reescreve public/_redirects (páginas antigas + tours + uploads)
scripts/verificar-migracao.mjs   checa site, tours, cabeçalhos e DNS no ar (fase "tours" ou "completa")
public/_redirects                gerado; versionado
src/config/site.ts               toursBaseUrl → https://tours.estudiomanuia360.com.br
tests/redirects.test.ts          ampliado
tests/tours.test.ts              data-src no subdomínio
```

---

### Task 1: Backup e inventário final (dono + Claude)

**Feito quando:** o backup da Hostinger está baixado e guardado em dois lugares, e a zona DNS da Hostinger está anotada.

- [ ] **Step 1: Backup.** O dono abre hPanel → *Arquivos* → *Backups*, gera e baixa o backup de **arquivos** e, se houver, o do **banco de dados**. Guarda em `D:\Backups\Hostinger-2026-12\` e numa segunda cópia (HD externo ou nuvem).
- [ ] **Step 2: Conferir o backup.** O Claude lista o conteúdo do arquivo baixado (sem extrair tudo) e confirma que contém as 29 pastas de tour e o `wp-content/uploads`.
  - Esperado: 29 pastas encontradas, e tamanhos compatíveis com o inventário do spec (±5%).
- [ ] **Step 3: Espaço restante e extras.** O Claude, no hPanel pelo Chrome e só lendo, anota:
  - o que ocupa os ~1,4 GB fora dos tours e do WordPress;
  - se existem subdomínios ou domínios extras;
  - **todos os registros da Zona DNS**, salvos em `docs/superpowers/plans/anexos/dns-hostinger-2026-12.md`. Esse arquivo é versionado, porque não contém segredos.
- [ ] **Step 4: Caixa de e-mail.** O dono confere o webmail da Hostinger e salva o que quiser guardar.
- [ ] **Step 5: Commit** do anexo de DNS: `docs: zona DNS da Hostinger antes da migração`.

### Task 2: Zona no Cloudflare e troca dos servidores de nome

**Pré-requisito:** o acesso do dono ao Registro.br já foi reabilitado.

- [ ] **Step 1: Adicionar a zona.** Com o OK do dono, o Claude adiciona `estudiomanuia360.com.br` ao Cloudflare, no plano **Free**.
- [ ] **Step 2: Comparar os registros.** Comparar os registros importados com o anexo da Task 1 e criar os que faltarem.
  - Esperado: o registro A ou CNAME do domínio e o `www` continuam apontando para a Hostinger, e os MX e o SPF continuam os da Hostinger.
- [ ] **Step 3: Trocar os servidores de nome.** O dono troca, no Registro.br, os servidores de nome pelos dois que o Cloudflare indicar. O Claude orienta pelo Chrome, sem digitar credenciais.
- [ ] **Step 4: Confirmar a propagação.** Run: `curl -s https://rdap.registro.br/domain/estudiomanuia360.com.br` e consulta NS via DoH.
  - Esperado: os servidores de nome são os do Cloudflare, e o painel do Cloudflare mostra a zona **Active**.
  - O site antigo continua abrindo no domínio.

### Task 3: R2, domínio dos tours e regra de noindex

- [ ] **Step 1: Ativar o R2.** O dono ativa o R2 (*Storage & databases → R2 Object Storage*), com o plano gratuito e o cartão cadastrado por ele.
- [ ] **Step 2: Criar o bucket.** Com o OK do dono, o Claude cria o bucket `manuia-tours` e conecta o domínio personalizado `tours.estudiomanuia360.com.br`.
- [ ] **Step 3: Regra de noindex.** Com o OK do dono, o Claude cria uma *Transform Rule* de resposta: quando o host for `tours.estudiomanuia360.com.br`, definir o cabeçalho `X-Robots-Tag: noindex`.
- [ ] **Step 4: Arquivo de teste.** Enviar um arquivo de teste `teste.txt` pelo painel.
  - Run: `curl -sI https://tours.estudiomanuia360.com.br/teste.txt`
  - Esperado: `200`, com `x-robots-tag: noindex`. Depois, apagar o `teste.txt`.

### Task 4: Upload dos tours e do `wp-content/uploads`

- [ ] **Step 1: Instalar o rclone.** Com o OK do dono para o download, rodar `winget install Rclone.Rclone`, que é o pacote oficial.
  - Run: `rclone version`
  - Esperado: a versão aparece.
- [ ] **Step 2: Chave e configuração.** O dono cria no Cloudflare um token de API do R2 (*Object Read & Write*, só no bucket `manuia-tours`). Depois roda `rclone config` **ele mesmo**, criando o remoto `r2`: tipo S3, provedor Cloudflare, com o endpoint da conta.
  - Run: `rclone lsd r2:manuia-tours`
  - Esperado: o comando não dá erro.
- [ ] **Step 3: Extrair.** Extrair do backup, para `D:\Backups\Hostinger-2026-12\extraido\`, as 29 pastas de tour e o `wp-content/uploads`.
- [ ] **Step 4: Enviar.** Para cada pasta, rodar em segundo plano:
  - `rclone copy "<extraido>/<pasta>" r2:manuia-tours/<pasta> --transfers 16 --checkers 32 --progress`
  - e `rclone copy "<extraido>/wp-content/uploads" r2:manuia-tours/wp-content/uploads ...`
  - O rclone define o `Content-Type` pela extensão.
- [ ] **Step 5: Conferir.** Run: `rclone check "<extraido>/<pasta>" r2:manuia-tours/<pasta> --one-way` para cada pasta.
  - Esperado: `0 differences found` nas 30 origens.

### Task 5: Redirecionamentos e endereço dos tours no site (código, TDD)

**Files:**
- Create: `src/config/tours-teste.json`, `src/lib/redirects.ts`, `scripts/gerar-redirects.mjs`
- Modify: `public/_redirects` (gerado), `src/config/site.ts`, `package.json` (script `redirects`), `tests/redirects.test.ts`, `tests/tours.test.ts`

**Interfaces:**
- Produces:
  - `regrasRedirectTours(pastas: string[], base: string): string[]`. Para cada pasta, devolve duas linhas: `/<pasta>/* <base>/<pasta>/:splat 301` e `/<pasta> <base>/<pasta>/index.htm 301`, na ordem das pastas.
  - `src/config/tours-teste.json` = `["cafebazilli","edificioaquarela","gamtransportes","hidrodomi360","rdrtransportes","tour360_spinagro"]`.

- [ ] **Step 1: Testes que falham**

```ts
// tests/redirects.test.ts (acrescentar)
import { regrasRedirectTours } from '../src/lib/redirects';
import teste from '../src/config/tours-teste.json';
const BASE = 'https://tours.estudiomanuia360.com.br';

test('gera duas regras por pasta, com splat e sem barra final', () => {
  expect(regrasRedirectTours(['hidrodomi'], BASE)).toEqual([
    `/hidrodomi/* ${BASE}/hidrodomi/:splat 301`,
    `/hidrodomi ${BASE}/hidrodomi/index.htm 301`,
  ]);
});

test('_redirects cobre as 29 pastas (23 publicadas + 6 testes) e o wp-content/uploads', () => {
  const r = readDist('_redirects');
  const publicadas = /* tourPath de src/content/tours/*.md */;
  expect(publicadas.length + teste.length).toBe(29);
  for (const p of [...publicadas, ...teste]) {
    expect(r).toContain(`/${p}/* ${BASE}/${p}/:splat 301`);
    expect(r).toContain(`/${p} ${BASE}/${p}/index.htm 301`);
  }
  expect(r).toContain(`/wp-content/uploads/* ${BASE}/wp-content/uploads/:splat 301`);
  expect(r.split('\n').filter((l) => l.includes('*')).length).toBeLessThanOrEqual(100);
});

test('regras antigas das páginas continuam no arquivo', () => { /* /tour360/, /agro/, /sobre */ });
```

```ts
// tests/tours.test.ts: trocar o domínio esperado em data-src e no botão de tela cheia
expect(iframe.attr('data-src')).toBe('https://tours.estudiomanuia360.com.br/hidrodomi/index.htm');
```

- [ ] **Step 2: Rodar.** `npm test`. Esperado: FALHA.
- [ ] **Step 3: Implementar.**
  - `regrasRedirectTours`.
  - `gerar-redirects.mjs`: lê os `tourPath` dos `.md` e o JSON de testes; escreve o `public/_redirects` com o bloco das páginas antigas, o bloco dos tours e o do uploads, com cabeçalhos de comentário.
  - Script `"redirects": "node scripts/gerar-redirects.mjs"`.
  - `site.toursBaseUrl = 'https://tours.estudiomanuia360.com.br'`.
  - Rodar `npm run redirects`.
- [ ] **Step 4: Rodar.** `npm test`. Esperado: PASSA.
- [ ] **Step 5: Commit, sem publicar ainda.** `feat: tours no subdomínio do R2 e redirecionamento dos caminhos antigos`. O push só acontece na Task 6, depois de os tours estarem verificados no R2.

### Task 6: Verificação dos tours no R2 e publicação do código

**Files:** Create: `scripts/verificar-migracao.mjs`.

**Interfaces:**
- `node scripts/verificar-migracao.mjs tours` faz, para cada uma das 29 pastas, um GET em `https://tours.estudiomanuia360.com.br/<pasta>/index.htm`.
  - Esperado: `200`, `content-type` começando com `text/html` e `x-robots-tag: noindex`.
  - Também faz um GET de um arquivo de `wp-content/uploads` conhecido (por exemplo, a capa da Hidrodomi usada antes).
- `node scripts/verificar-migracao.mjs completa` faz tudo isso e mais (ver a Task 7). Sai com código 1 e lista o que falhou.

- [ ] **Step 1:** Escrever o script.
  - Run: `node scripts/verificar-migracao.mjs tours`
  - Esperado: `29/29 tours OK`, `uploads OK`.
- [ ] **Step 2:** O dono abre 3 tours no celular e no computador pelo endereço novo (FCFRP, Hidrodomi e um de teste) e confere visualmente.
- [ ] **Step 3: Villa Sucreê, antes.** O Claude procura no site da Villa Sucreê as páginas que usam os tours e anota os endereços em `docs/superpowers/plans/anexos/villa-sucree.md`.
- [ ] **Step 4: Publicar.** `git push`. A prévia passa a usar os tours do R2.
  - Run: `curl -s https://estudio-manuia-360.pages.dev/tours/hidrodomi/ | grep -o 'tours.estudiomanuia360.com.br/hidrodomi/index.htm'`
  - Esperado: uma ocorrência.
- [ ] **Step 5: Commit** do script e do anexo.

### Task 7: Troca do site para o domínio oficial

- [ ] **Step 1: Domínios do projeto.** Com o OK do dono, o Claude adiciona `estudiomanuia360.com.br` e `www.estudiomanuia360.com.br` como domínios personalizados do projeto Pages `estudio-manuia-360`. O Cloudflare substitui os registros que apontavam para a Hostinger.
- [ ] **Step 2: Redirecionar o `www`.** Criar uma *Redirect Rule*: host `www.estudiomanuia360.com.br` → `https://estudiomanuia360.com.br` + caminho, com 301 e preservando a query.
- [ ] **Step 3: Verificação completa.** Estender o script da Task 6 com a fase `completa`:
  - `/`, `/portfolio/`, `/contato/` respondem 200;
  - o `www` faz 301 para o domínio sem `www`;
  - `/agro`, `/tour360`, `/sobre` fazem 301 para os destinos certos;
  - para as 29 pastas, `/<pasta>/index.htm?v=1` faz 301 para `https://tours.../<pasta>/index.htm?v=1`, e o destino responde 200 `text/html`;
  - `/<pasta>` faz 301;
  - `/wp-content/uploads/<arquivo conhecido>` faz 301 e o destino responde 200.
  - Run: `node scripts/verificar-migracao.mjs completa`
  - Esperado: tudo OK. Se algo falhar, os registros DNS podem voltar para a Hostinger em minutos.
- [ ] **Step 4: Villa Sucreê, depois.** Abrir as páginas anotadas na Task 6 e conferir que os tours carregam. Se não carregarem, o dono avisa a Villa Sucreê com os endereços novos.
- [ ] **Step 5: Prévias no WhatsApp.** O dono compartilha o link do site e confere se a prévia aparece com a foto, porque a imagem de compartilhamento agora está no domínio oficial.
- [ ] **Step 6: Commit.**

### Task 8: E-mail

- [ ] **Step 1: Webmail.** O dono confirma que já guardou o que queria do webmail da Hostinger (Task 1, Step 4).
- [ ] **Step 2: Ativar o Email Routing.** Com o OK do dono, o Claude ativa o *Email Routing*, adiciona o Gmail do dono como destino (o dono clica no link de confirmação que chega no Gmail) e cria a regra **catch-all** para esse destino. O Cloudflare troca os MX e o SPF.
- [ ] **Step 3: Conferir o DNS.** Consultar MX e TXT via DoH.
  - Esperado: os MX do Cloudflare (`route1/2/3.mx.cloudflare.net`) e o SPF com `include:_spf.mx.cloudflare.net`.
- [ ] **Step 4: Teste de envio.** O dono envia um e-mail de outra conta para `contato@` e outro para `qualquercoisa@`.
  - Esperado: os dois chegam no Gmail. Olhar também o Spam e criar um filtro, se for preciso.
- [ ] **Step 5:** Acrescentar a checagem de MX e SPF à fase `completa` do script e fazer o commit.

### Task 9: Google, documentação e encerramento

- [ ] **Step 1: Search Console.** O dono entra no Google Search Console e adiciona a propriedade de **domínio**. O Claude cria o registro TXT de verificação no Cloudflare, com o OK do dono. Depois, enviar `https://estudiomanuia360.com.br/sitemap-index.xml`.
- [ ] **Step 2: README.** Atualizar com a nova arquitetura, o que fazer para publicar um tour novo (enviar a pasta ao R2 com o rclone e criar o `.md`) e a remoção do aviso "Antes de mexer no domínio". Fazer o commit e o push.
- [ ] **Step 3: Observação.** Depois de duas semanas, rodar de novo `node scripts/verificar-migracao.mjs completa`. Esperado: tudo OK.
- [ ] **Step 4: Renovação do domínio.** O dono renova o domínio no Registro.br (prazo: **04/02/2027**).
- [ ] **Step 5: Hostinger.** O dono desliga a renovação automática da Hostinger (prazo: **24/02/2027**), depois de confirmar que o backup está nos dois lugares.
