# Estúdio Manuia 360 — site

Site do Estúdio Manuia 360 (Ribeirão Preto/SP): fotografia, vídeo e tour 360° para o agronegócio e a indústria.
Projetado e construído do zero com [Astro](https://astro.build) e Claude Code.

## Destaques técnicos

- **Site estático** (Astro 7, TypeScript estrito), publicado no Cloudflare Pages.
- **Lighthouse no celular:** 96–100 em desempenho e 100 em acessibilidade, boas práticas e SEO.
- **Imagens otimizadas automaticamente:** AVIF/WebP em vários tamanhos, carregamento sob demanda, imagem de compartilhamento 1200×630 por página.
- **Conteúdo em Markdown com esquema validado:** culturas, projetos, tours e posts. As regras de direitos de imagem estão no código (`src/lib/regras.ts`): o build falha se, por exemplo, alguém colocar fotos no projeto do café antes do lançamento do livro.
- **SEO local:** dados estruturados `ProfessionalService` (com área de atendimento, sem endereço) e `Book`, sitemap, canonical e Open Graph.
- **Acessível:** menu com teclado e leitor de tela, galeria com ampliação em `<dialog>` (setas, Esc, foco devolvido), contraste AA verificado por teste.
- **Sem cookies:** sem banner de cookies; analytics opcional e sem cookies (Cloudflare Web Analytics).
- **130 testes** (Vitest + Cheerio) rodando sobre o HTML gerado: SEO de cada página, cópia obrigatória, regras de conteúdo, redirecionamentos dos 29 tours e contraste.

## Comandos

| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências |
| `npm run dev` | Site local em http://localhost:4321 |
| `npm test` | Verifica as imagens, gera o site e roda os testes |
| `npm run build` | Gera o site em `dist/` |

## Estrutura

```
src/config/site.ts      dados fixos (contatos, frases, Google, chaves)
src/content/            textos: culturas, projetos, tours, diario
src/assets/fotos/       fotos (versões web, nunca originais)
src/pages/              páginas e rotas
src/components/         galeria, cabeçalho, rodapé, SEO, tour 360…
src/lib/                regras de conteúdo, menu, dados estruturados, redirecionamentos
scripts/                checagem de imagens, gerador do _redirects, verificação da migração
tests/                  testes sobre o HTML gerado
docs/superpowers/       documento de design e plano de construção
```

## Hospedagem (tudo no Cloudflare desde 01/12/2026)

| Parte | Onde fica |
|---|---|
| Domínio | Registro.br, com servidores DNS do Cloudflare (`jamie`/`owen.ns.cloudflare.com`) |
| Site | Cloudflare Pages, projeto `estudio-manuia-360`, publicado a cada push no `main`. O `www` redireciona (301) para o endereço sem `www` |
| Tours 360 | Cloudflare R2, bucket `manuia-tours`, em `https://tours.estudiomanuia360.com.br/<pasta>/index.htm`, fora do Google (`X-Robots-Tag: noindex`) |
| Links antigos | `public/_redirects` leva `/<pasta>`, `/<pasta>/` e `/<pasta>/...` (endereços da Hostinger) para o R2, além de `/wp-content/uploads/...` e das páginas do WordPress |
| E-mail | Recebe: Cloudflare Email Routing (qualquer `@estudiomanuia360.com.br` vai para o Gmail do dono). Envia: Gmail "Enviar e-mail como" contato@ pelo smtp.gmail.com (senha de app). SPF: `include:_spf.mx.cloudflare.net include:_spf.google.com` |
| Google | Search Console, propriedade de domínio (verificada por TXT no DNS), com o sitemap enviado |
| Visitas | Cloudflare Web Analytics (Observability → Web analytics), sem cookies. O Google Analytics antigo (G-52PL59L0RP, outra conta) só recebe dados de 3 tours |

Para conferir tudo no ar: `node scripts/verificar-migracao.mjs completa`. Ele testa o site, o `www`, os 29 tours nos três formatos de link antigo, as imagens antigas e o MX/SPF do e-mail.

### Como publicar um tour 360 novo

1. Envie a pasta exportada do 3DVista para o R2 (o remoto `r2` do rclone já está configurado):
   `rclone copy "<pasta do tour>" r2:manuia-tours/<nome-da-pasta> --transfers 32`
   **Se o tour tiver vídeo** (arquivos `.m3u8` e `.ts` em `media/`), reenvie esses arquivos com o tipo certo. No Windows o rclone os marca errado, e aí o vídeo não toca no iPhone:
   `rclone copy "<pasta do tour>" r2:manuia-tours/<nome-da-pasta> --include "*.m3u8" --ignore-times --header-upload "Content-Type: application/vnd.apple.mpegurl"`
   `rclone copy "<pasta do tour>" r2:manuia-tours/<nome-da-pasta> --include "*.ts" --ignore-times --header-upload "Content-Type: video/mp2t"`
2. Confira: `rclone check "<pasta do tour>" r2:manuia-tours/<nome-da-pasta> --one-way --exclude ".DS_Store" --exclude "Thumbs.db"` (esperado: `0 differences found`).
3. Crie `src/content/tours/<nome>.md` (copie um existente) com `tourPath: <nome-da-pasta>` e a capa em `src/assets/fotos/tours/`.
4. Rode `npm run redirects` e `npm test`, faça o commit e o push.

Tours de teste para clientes (fora da galeria): acrescente a pasta em `src/config/tours-teste.json` em vez de criar o `.md`.

### Datas

- [ ] Renovar o domínio no Registro.br até **04/02/2027**.
- [x] Renovação automática da Hostinger desligada em 15/12/2026; o plano expira em **10/03/2027**. Backup verificado em `D:\Backups\Hostinger-2026-12`, no HD externo e no Google Drive.
- [ ] Depois de 10/03/2027: apagar no Cloudflare os registros que ainda apontam para a Hostinger (`ftp`, `autoconfig`, `autodiscover` e `hostingermail-*._domainkey`).

## Pendências de conteúdo

- [ ] Revisar todos os textos (serviços, cana, livro, sobre, diário, descrições dos tours)
- [x] Fotos de soja, amendoim, laranja, sorgo, girassol, pecuária e hidrovia (novas culturas: copiar `src/content/culturas/modelo-nova-cultura.md`)
- [ ] Foto do José Renato em campo (Sobre e Serviços) e fotos de bastidor
- [ ] Fotos da indústria (Hidrodomi) e da logística
- [x] Capas dos tours 360 (miniaturas do site antigo)
- [x] Chave do Web3Forms em `src/config/site.ts` (`formAccessKey`) para ativar o formulário
- [ ] Depoimentos (Larizi, Hidrodomi, Sarandi, FCFRP-USP) e trechos das avaliações do Google em `site.depoimentos`
- [x] Cloudflare Web Analytics: ligado pelo próprio Cloudflare ("Automatic setup"), sem cookies. Não ponha `analyticsToken` em `src/config/site.ts`, senão as visitas contam em dobro.

## Como publicar no Diário de campo

O jeito mais fácil é abrir este projeto no Claude Code e pedir: *"Quero publicar um post no Diário de campo sobre …"*. Para fazer à mão:

1. **Fotos:** exporte do Lightroom com **lado maior 2400 px, JPEG qualidade 80, sRGB** e um nome descritivo (ex.: `soja-colheita-aerea.jpg`). Coloque em `src/assets/fotos/diario/<nome-do-post>/`.
   Fotos maiores que 3 MB ou 2600 px são recusadas pelo `npm test`, que avisa qual arquivo corrigir.
2. **Texto:** copie `src/content/diario/exemplo-rascunho.md` para `src/content/diario/AAAA-MM-assunto.md` (ex.: `2027-01-colheita-da-soja.md`). O nome do arquivo vira o endereço da página.
3. Preencha `title`, `description` (uma ou duas frases, aparece no Google), `data`, `capa` e a lista `fotos`. Cada foto precisa de um `alt` que descreva a imagem.
4. Escreva o texto (200 a 400 palavras) abaixo da segunda linha `---`.
5. Troque `rascunho: true` para `rascunho: false`.
6. Rode `npm test`. Se tudo passar, faça o commit e o envio (push). O site é publicado automaticamente.

## Regras de conteúdo (o build trava se alguma for quebrada)

- **Café:** nenhuma foto do projeto do café até o lançamento do livro.
- **Culturas:** uma cultura só aparece no site com `publicado: true` e pelo menos 8 fotos.
- **Imagens:** até 3 MB e lado maior até 2600 px. Os originais nunca entram neste repositório.
