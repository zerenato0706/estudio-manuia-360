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
- **81 testes** (Vitest + Cheerio) rodando sobre o HTML gerado: SEO de cada página, cópia obrigatória, regras de conteúdo, redirecionamentos e contraste.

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
src/lib/                regras de conteúdo, menu, dados estruturados
tests/                  testes sobre o HTML gerado
docs/superpowers/       documento de design e plano de construção
```

## ⚠️ Antes de mexer no domínio

**Não aponte o domínio estudiomanuia360.com.br para o site novo antes da Parte 2 (migração).** Hoje os 12 tours 360 estão na hospedagem antiga (Hostinger), em endereços como `/hidrodomi/index.htm`, e o site novo os exibe a partir de lá (`toursBaseUrl` em `src/config/site.ts`). Se o domínio mudar antes de os tours serem migrados e redirecionados, todos os tours e os links antigos que os clientes divulgaram param de funcionar. O mesmo vale para o e-mail contato@, que ainda está na Hostinger.

- [ ] Conferir a data de renovação da Hostinger (janeiro ou fevereiro de 2027): a migração precisa terminar antes.

## Pendências de conteúdo

- [ ] Revisar todos os textos (serviços, cana, livro, sobre, diário, descrições dos tours)
- [x] Fotos de soja, amendoim, laranja, sorgo, girassol, pecuária e hidrovia (novas culturas: copiar `src/content/culturas/modelo-nova-cultura.md`)
- [ ] Foto do José Renato em campo (Sobre e Serviços) e fotos de bastidor
- [ ] Fotos da indústria (Hidrodomi) e da logística
- [x] Capas dos tours 360 (miniaturas do site antigo)
- [ ] Chave do Web3Forms em `src/config/site.ts` (`formAccessKey`) para ativar o formulário
- [ ] Depoimentos (Larizi, Hidrodomi, Sarandi, FCFRP-USP) e trechos das avaliações do Google em `site.depoimentos`
- [ ] Token do Cloudflare Web Analytics (opcional)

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
