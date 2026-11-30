# Estúdio Manuia 360 — site

Site do Estúdio Manuia 360 (Ribeirão Preto/SP): fotografia, vídeo e tour 360° para o agronegócio e a indústria.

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
