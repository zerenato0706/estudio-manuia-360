# Parte 2 — Migração da Hostinger para o Cloudflare (design)

Data: 2026-11-30 · Status: pronto para aprovação
Documento anterior (site): `docs/superpowers/specs/2026-11-29-site-manuia360-design.md`

## 1. Intenção e o porquê

O site novo já está no ar na prévia `estudio-manuia-360.pages.dev`, que o Cloudflare Pages publica a partir do GitHub. O domínio, os tours 360 e o e-mail ainda dependem da Hostinger.

Objetivo: **tirar tudo da Hostinger** sem quebrar nada, para:
- colocar o site novo no endereço oficial `estudiomanuia360.com.br`;
- **deixar de pagar R$ 467,88/ano** à Hostinger.

Quem usa: clientes e prospects que visitam o site; clientes que **guardaram links antigos de tours**, inclusive de tours de teste enviados em apresentações; e o dono, que recebe os contatos por e-mail.

## 2. Situação atual (levantada em 2026-11-30)

| Item | Onde está | Detalhe |
|---|---|---|
| Domínio `estudiomanuia360.com.br` | **Registro.br** | Vence em **04/02/2027**. DNSSEC desligado. Servidores de nome: `ns1/ns2.dns-parking.com` (Hostinger). |
| Hospedagem | **Hostinger**, plano WordPress Starter | Renovação automática em **24/02/2027**, R$ 467,88. A conta tem 10 GB e 230 mil arquivos. |
| Site antigo | WordPress em `public_html` | `wp-content` com 1,7 GB. Vai só para o backup. |
| Tours 360 (3DVista) | Pastas em `public_html/<pasta>/index.htm` | **29 pastas, ~6,9 GB, dezenas de milhares de arquivos** (cada panorama é dividido em "tiles"). |
| E-mail `contato@` | Hostinger | Registros MX `mx1/mx2.hostinger.com`; SPF `include:_spf.mail.hostinger.com`. Segundo o dono, não há mensagens importantes na caixa. |
| Formulário do site | Web3Forms → Gmail do dono | Não depende do domínio nem da Hostinger. |

**Tours publicados (23), por pasta:**
`3rodontologia_tour360`, `aguadaspedras`, `arleteterra`, `emporiosupermercados`, `essenciadoser`, `fcfrpusp` (2,3 GB), `hidrodomi`, `hyperesidence`, `museumariofava`, `pousadadoxerife`, `saranditratores`, `tour360_sedesocial`, `uniaocorrentes`, `villasucree_acacias`, `villasucree_jardimbotanico`, `villasucree_jardimpaulista`, `villasucree_mosteiro`, `villasucree_parqueraya`, `villasucree_plinio`, `villasucree_portugal`, `villasucree_presidentevargas`, `villasucree_vergueiro`, `villasucree_wladimirmeirelles`.

**Tours de teste (6), enviados a clientes e mantidos por enquanto:**
`cafebazilli`, `edificioaquarela`, `gamtransportes`, `hidrodomi360`, `rdrtransportes`, `tour360_spinagro`.

## 3. Objetivos, não‑objetivos e anti‑objetivos

**Objetivos**
- `estudiomanuia360.com.br` e `www.estudiomanuia360.com.br` passam a mostrar o site novo, com HTTPS.
- **Todo link antigo de tour continua abrindo**, para as 29 pastas, inclusive os de teste.
- `contato@estudiomanuia360.com.br` passa a ser **encaminhado para o Gmail** do dono.
- Existe **um backup completo** do site antigo guardado com o dono.
- O Google Search Console fica configurado, com o sitemap enviado.
- A renovação da Hostinger é desligada antes de 24/02/2027, depois que tudo estiver verificado.

**Não‑objetivos**
- Enviar e-mails *como* contato@ pelo Gmail. Só encaminhamento; o envio pode ser estudado depois.
- Recuperar o WordPress ou o conteúdo antigo. Ele vai só para o backup.
- Mostrar os tours de teste na galeria.
- Mudar a estrutura interna dos tours (são arquivos exportados do 3DVista e permanecem como estão).

**Anti‑objetivos**
- Site, tours ou e-mail fora do ar por mais do que alguns minutos durante a troca.
- Qualquer link de tour que um cliente tenha recebido passar a dar erro.
- E-mails perdidos na troca do MX.
- Deixar o domínio vencer em 04/02/2027.
- Cancelar a Hostinger antes de o backup estar conferido e guardado.

## 4. Abordagens consideradas (para os tours)

| Abordagem | Prós | Contras |
|---|---|---|
| **A. Cloudflare R2** com o subdomínio `tours.estudiomanuia360.com.br` (**escolhida**) | Feita para muitos arquivos. ~6,9 GB cabem nos 10 GB gratuitos. Não cobra por visitas. Um endereço só para todos os tours. | Upload inicial trabalhoso: baixar ~7 GB e enviar com um programa de transferência. Exige uma chave de acesso do R2, criada pelo dono. |
| B. Um projeto do Cloudflare Pages por tour | Gratuito, sem chave de acesso. | 29 projetos para manter. O tour da FCFRP (2,3 GB) provavelmente passa do limite de 20 mil arquivos por publicação. |
| C. Manter os tours numa hospedagem paga | Nada muda. | Contraria o objetivo de economizar. |

**Escolha do dono:** A.

## 5. Design

### 5.1 Endereços

- **Site:** `https://estudiomanuia360.com.br/`. O `www` redireciona (301) para o domínio sem `www`.
- **Tours:** `https://tours.estudiomanuia360.com.br/<pasta>/index.htm`, servidos pelo bucket R2 `manuia-tours`, com os nomes de pasta iguais aos atuais.
- **Links antigos de tour:** `https://estudiomanuia360.com.br/<pasta>/...` redireciona (301) para `https://tours.estudiomanuia360.com.br/<pasta>/...`, preservando o restante do caminho.
  - São 29 regras no `public/_redirects` do site, no formato `/<pasta>/* https://tours.estudiomanuia360.com.br/<pasta>/:splat 301`.
  - Também entra a regra sem a barra final: `/<pasta> → .../<pasta>/index.htm`.
  - Isso fica dentro do limite do Cloudflare Pages (100 regras dinâmicas).
- **Páginas de tour do site:** `site.toursBaseUrl` passa a ser `https://tours.estudiomanuia360.com.br`. Os iframes e os botões de "tela cheia" passam a apontar para lá.
- **Tours fora do Google:** o subdomínio de tours inteiro recebe o cabeçalho `X-Robots-Tag: noindex`, por uma regra de *Transform Rules* do Cloudflare (plano gratuito).
  - Quem deve aparecer no Google são as páginas de tour do site, não os arquivos crus.
  - Com isso, os 6 tours de teste também ficam fora do Google, sem precisar editar arquivos.

### 5.2 E-mail

- **Cloudflare Email Routing:** encaminhar `contato@estudiomanuia360.com.br` para o Gmail do dono. O dono confirma o endereço de destino clicando no link que o Cloudflare envia.
- Ao ativar, o Cloudflare troca os registros MX e SPF pelos dele. A partir desse momento, o e-mail **deixa de chegar na caixa da Hostinger**.
- **Antes de ativar:** o dono confere a caixa da Hostinger pelo webmail e guarda o que valer a pena.
- O filtro do Gmail para o Web3Forms já existe e não muda.

### 5.3 Ordem da migração (sem tempo fora do ar)

1. **Backup completo.** O dono baixa pelo hPanel o backup de arquivos (e o do banco de dados do WordPress, se o hPanel oferecer) e guarda em dois lugares: o computador e um HD externo ou nuvem.
2. **Zona no Cloudflare.** Adicionar o domínio à conta do Cloudflare, no plano Free.
   - O Cloudflare importa os registros DNS atuais. Comparar com a zona DNS do hPanel e acrescentar o que faltar.
   - **Nesse passo, tudo continua apontando para a Hostinger.**
3. **Servidores de nome.** O dono troca, no Registro.br, os servidores de nome pelos dois indicados pelo Cloudflare.
   - A propagação leva de minutos a algumas horas.
   - Nada muda para o visitante, porque o DNS ainda aponta para a Hostinger.
4. **R2.** Ativar o R2 na conta, criar o bucket `manuia-tours`, conectar o domínio personalizado `tours.estudiomanuia360.com.br` e criar a regra de `noindex`.
5. **Upload dos tours.** Extrair as 29 pastas do backup e enviar ao bucket com o **rclone** (programa de transferência compatível com o R2).
   - A chave de acesso do R2 é criada **pelo dono** no painel e colada **por ele** na configuração do rclone.
   - Conferir a quantidade de arquivos e o tamanho de cada pasta enviada contra o backup.
6. **Teste dos tours no novo endereço.** Abrir cada um dos 29 tours em `tours.estudiomanuia360.com.br`, ainda antes da troca do site.
7. **Atualizar o site** (código, com testes): `toursBaseUrl` novo, as 29 regras de redirecionamento e a lista das pastas de teste. Publicar.
8. **Troca do site.** No Cloudflare Pages, adicionar `estudiomanuia360.com.br` e `www` como domínios do projeto.
   - O Cloudflare substitui os registros que apontavam para a Hostinger.
   - Conferir: site novo no ar, HTTPS válido, redirecionamentos dos 29 tours, `/agro`, `/tour360`, `/sobre`.
9. **E-mail.** Ativar o Email Routing (5.2). Mandar um e-mail de teste de outra conta para contato@ e conferir no Gmail.
10. **Google.** Verificar o domínio no Search Console (registro TXT no Cloudflare) e enviar o `sitemap-index.xml`. Conferir que o Perfil da Empresa no Google aponta para o domínio. O endereço não muda, então nada deve precisar ser alterado.
11. **Observação.** Duas semanas de uso normal.
12. **Encerramento.**
    - O dono **renova o domínio no Registro.br até 04/02/2027**.
    - Depois da verificação final, desliga a renovação automática da Hostinger **antes de 24/02/2027**.
    - O backup fica guardado.

**Ponto sem volta:** só o cancelamento da Hostinger. Até lá, qualquer passo pode ser desfeito: os servidores de nome voltam no Registro.br, e os registros DNS e o Email Routing voltam no Cloudflare.

### 5.4 Quem faz o quê

| Ação | Quem |
|---|---|
| Baixar o backup da Hostinger | O dono, com o Claude orientando |
| Login no Cloudflare, no Registro.br e no webmail | O dono |
| Ativar o R2 (o Cloudflare pede uma forma de pagamento cadastrada, mesmo na camada gratuita; ver seção 8) | O dono |
| Criar a chave do R2 e colar no rclone | O dono |
| Adicionar a zona, criar o bucket, a regra de `noindex`, o domínio do Pages e o Email Routing | O Claude, pelo navegador, com autorização do dono a cada passo que altera configuração |
| Código do site (redirecionamentos, `toursBaseUrl`, testes) | O Claude |
| Testes dos 29 tours e do site | O Claude (automatizado) e o dono (conferência visual) |
| Renovar o domínio e desligar a renovação da Hostinger | O dono |

## 6. Restrições

- Prazo: tudo verificado até o fim de janeiro de 2027.
- Custo recorrente esperado: R$ 0, dentro do plano gratuito do Cloudflare e da camada gratuita do R2 (10 GB, 1 milhão de gravações e 10 milhões de leituras por mês). Mais o domínio no Registro.br.
- Nenhuma senha, chave ou código de verificação passa pelo Claude.
- Os nomes de pasta dos tours não mudam, porque links de clientes dependem deles.

## 7. Decisões tomadas pelo Claude após a revisão (o dono pode contestar)

- **Seguro para as imagens do WordPress antigo.** A pasta `wp-content/uploads` (fotos e PDFs do site antigo) também vai para o bucket R2, em `tours.estudiomanuia360.com.br/wp-content/uploads/...`. Entra mais uma regra de redirecionamento, `/wp-content/uploads/*`, para que imagens ou PDFs antigos que alguém tenha compartilhado continuem abrindo. O custo é zero, porque o total continua abaixo de 10 GB. O resto do WordPress (temas, plugins, banco) vai só para o backup.
- **E-mail "pega-tudo" (catch-all).** Além de `contato@`, qualquer outro endereço `@estudiomanuia360.com.br` também é encaminhado para o Gmail. Assim, nenhum e-mail para um endereço esquecido se perde.
- **Conferência do espaço que sobra.** A conta usa 10 GB, mas tours e `wp-content` somam ~8,6 GB. No passo 1, conferir no hPanel o que ocupa o restante (e-mail, backups automáticos, lixeira, outras pastas fora de `public_html`) e se existem subdomínios ou domínios extras no plano.
- **Orçamento de redirecionamentos:** cerca de 64 regras dinâmicas, dentro do limite de 100 do Pages.

## 8. Respostas do dono (2026-11-30)

1. **Forma de pagamento:** o dono aceita cadastrar um cartão no Cloudflare para ativar o R2. O cadastro é feito por ele mesmo.
2. **E-mail:**
   - `contato@` não é login nem e-mail de recuperação de nenhuma conta, e não é usado há meses;
   - o dono não envia e-mails como `contato@`;
   - o encaminhamento com catch-all basta.
3. **Senha:** nenhum tour tem senha ou acesso restrito.
4. **Incorporação em outros sites:** a rede **Villa Sucreê** provavelmente usa os links dos tours no próprio site; o dono não sabe de outros.
   - Na etapa 6, verificar no site da Villa Sucreê se os tours aparecem e se continuam funcionando depois da troca. O redirecionamento 301 deve bastar.
   - Se algum quadro (iframe) ficar em branco, avisar a Villa Sucreê, com o novo endereço do tour em mãos.

**Ponto de atenção (fora do Cloudflare):** o dono está recuperando o acesso ao Registro.br (pedido de reabilitação do ID, com documento assinado pelo gov.br). **O acesso ao Registro.br é pré-requisito do passo 3** (troca dos servidores de nome) **e da renovação do domínio até 04/02/2027.**

## 9. Deixado para quem for construir

- Parâmetros do rclone (paralelismo, verificação por checksum) e o roteiro passo a passo para o dono.
- Formato exato das regras de redirecionamento, incluindo como lidar com `?v=...` e com a raiz da pasta sem `index.htm`.
- Testes automatizados que conferem as 29 regras e o `toursBaseUrl`.
- Um script de verificação que, depois da troca, acessa os 29 links antigos e confirma o redirecionamento e o carregamento do `index.htm`.
- Atualizar o README com a nova arquitetura (site no Pages, tours no R2, e-mail no Email Routing).
