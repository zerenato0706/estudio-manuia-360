# Estúdio Manuia 360 — instruções para o Claude

Site de fotografia, vídeo e drone para o agronegócio, a indústria e a logística (Ribeirão Preto e região).
No ar em https://estudiomanuia360.com.br. Dono: José Renato Slompo, fotógrafo, que está aprendendo Claude Code.
Detalhes técnicos do Astro e do servidor de desenvolvimento: @AGENTS.md

## Como falar com o dono

- Sempre em português, simples e passo a passo, sem jargão. Quando um termo técnico for inevitável, explique em uma frase.
- Ele costuma aceitar as recomendações: dê uma recomendação clara em vez de listar opções sem opinião.

## Regras que nunca podem ser quebradas

- **Café:** nenhuma foto do projeto do café pode ser publicada antes do lançamento do livro (o build trava; ver `src/lib/regras.ts`).
- **Livro "Brasil – O Poder da Cana-de-Açúcar":** o livro é da autora Larizí Srobíra. José Renato é **um dos fotógrafos**, com 39 imagens. Nunca escrever como se o livro fosse dele ou só tivesse fotos dele.
- **Larizí:** não citar onde ela mora.
- **Segredos:** senhas, chaves, tokens, códigos de verificação e dados de cartão são sempre digitados pelo dono. Nunca pedir, ler, copiar ou guardar. Se um print mostrar um segredo, avisar e recomendar trocar.
- **Peça OK antes de** mudar DNS, Cloudflare, Registro.br, LinkedIn, Gmail ou qualquer conta, de publicar algo público e de enviar e-mails. Rascunho pode; enviar, só com OK.
- **Fotos de terceiros/empresas** (usinas, indústrias): só entram no site com autorização da empresa.

## Onde está cada coisa

- **Site:** Astro, publicado no Cloudflare Pages a cada push no `main` (repositório público no GitHub). `npm test` gera o site e roda os testes; tudo precisa passar antes do push.
- **Tours 360:** Cloudflare R2, bucket `manuia-tours`, em `https://tours.estudiomanuia360.com.br/<pasta>/index.htm`. Como publicar um tour novo: README.
- **Redirecionamentos dos links antigos:** `public/_redirects`, gerado por `npm run redirects` (não editar à mão).
- **E-mail:** o contato@ recebe pelo Cloudflare Email Routing (vai para o Gmail principal do dono) e envia pelo Gmail ("Enviar e-mail como").
- **Visitas:** Cloudflare Web Analytics (automático, sem cookies). Não colocar `analyticsToken` no site. Busca no Google: Search Console.
- **Verificar tudo no ar:** `node scripts/verificar-migracao.mjs completa`.
- **Fotos:** originais ficam fora do repositório (`D:\01_Estudio Manuia 360\...`). Fotos novas para avaliar vão em `conteudo/` (ignorada pelo git). Fotos do site: lado maior até 2600 px e até 3 MB.
- **Documentação:** `README.md` (operação do dia a dia), `docs/superpowers/` (design e planos).

## Datas que o dono precisa cumprir

- Renovar o domínio no Registro.br até **04/02/2027**.
- Hostinger: renovação automática desligada em 15/12/2026; o plano expira em **10/03/2027**. Depois disso, apagar do DNS os registros que ainda apontam para a Hostinger. Backup em `D:\Backups\Hostinger-2026-12`, no HD externo e no Google Drive.
