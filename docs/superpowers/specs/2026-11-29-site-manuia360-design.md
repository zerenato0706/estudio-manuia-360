# Site Estúdio Manuia 360 — Documento de design

Data: 2026-11-29 · Status: pronto para aprovação

## 1. Intenção e o porquê

O Estúdio Manuia 360 (Ribeirão Preto/SP) é de José Renato Slompo, fotógrafo profissional desde 2012 e colaborador de Getty/iStock, Shutterstock e Adobe Stock. O site atual (WordPress + Elementor, estudiomanuia360.com.br) recebeu nota 4,5/10: foto de abertura sem relação com o negócio (uma guitarra), gradiente rosa/roxo de template, página Agro sem fotos, links sociais quebrados, sem SEO básico.

O site novo tem **dois objetivos**:

1. **Ferramenta de prospecção.** Hoje não existe nenhum cliente do agro, e o único trabalho do setor veio de uma autora que o encontrou num banco de imagens. O site precisa convencer, em poucos segundos, um gerente de marketing de usina, cooperativa, fabricante ou revenda de máquinas, ou de indústria, que nunca ouviu falar do estúdio. O canal principal é ser **encontrado no Google**. O contato direto (LinkedIn, e-mail, visita) é complementar.
2. **Portfólio de desenvolvimento.** O dono é bancário (7h–13h15) e estuda Claude Code pensando em transição de carreira. O site, programado do zero, deve servir também como amostra do que ele sabe construir.

**Restrição de tempo:** ele só tem as tardes e algumas folgas. O site precisa vender sozinho, com contato assíncrono, e ser fácil de manter.

## 2. Posicionamento e mensagem

- **Frase principal:** "Fotografia, vídeo e tour 360° para o agronegócio e a indústria."
- **Linha de apoio:** "Foto · Vídeo · Drone · Tour 360° — Ribeirão Preto e região." Não usar "todo o Brasil".
- **O nome continua "Estúdio Manuia 360".** O "360" é ressignificado como *visão 360° do negócio* (foto, vídeo, drone e tour), sem trocar domínio nem marca.
- **Setores:** agro em primeiro lugar. Indústria e logística em segundo, com página própria (cases: Hidrodomi, indústria de cloro, com tour 360; captação de vídeo para empresa de logística).
- **Vídeo:** oferecer **captação de imagens** (aéreas e em solo), não "produção completa". A edição, quando necessária, é feita pelo próprio fotógrafo (não há editor parceiro).
- **Provas de credibilidade, em ordem:**
  1. fotógrafo do livro bilíngue *Brasil – O Poder da Cana‑de‑Açúcar*;
  2. imagens vendidas no mundo inteiro pelos bancos de imagens;
  3. o portfólio;
  4. drone homologado na ANAC e no DECEA;
  5. depoimentos (a coletar).

## 3. Objetivos, não‑objetivos e anti‑objetivos

**Objetivos**
- Ser encontrado no Google por buscas como "fotógrafo agro Ribeirão Preto", "fotografia aérea usina", "tour virtual 360 fazenda".
- Transmitir credibilidade muito alta já na primeira tela.
- Gerar contato por WhatsApp ou formulário.
- Permitir publicar o "Diário de campo" e novos projetos com facilidade, com ajuda do Claude Code.
- Manter funcionando os links antigos dos tours 360 (clientes podem tê-los divulgados).
- Servir como peça de portfólio de desenvolvimento: código limpo, versionado, rápido.

**Não‑objetivos (fora desta versão)**
- Fotografia fine art. Vai virar uma marca e um site separados, com o nome do fotógrafo, num projeto futuro.
- Versão em inglês. A estrutura deve permitir adicioná-la depois, mas ela não será construída agora.
- Loja, venda de impressões, área do cliente, login.
- Reformulação do LinkedIn e criação do Perfil da Empresa no Google: são tarefas fora do site, recomendadas à parte.

**Anti‑objetivos (seria fracasso mesmo funcionando)**
- Parecer template genérico ou "fotógrafo que faz de tudo" (casamento, eventos, varejo).
- Publicar qualquer foto do livro do café antes do lançamento.
- Nomear usinas ou empresas que não foram clientes, ou mostrar fotos internas de usinas sem autorização.
- Quebrar os links atuais dos tours.
- Ficar lento por causa das fotos.
- Exigir manutenção que ele não consegue fazer no tempo livre.

## 4. Abordagens consideradas

| Abordagem | Prós | Contras |
|---|---|---|
| **A. Site programado do zero com Claude Code (escolhida)** | Rápido, excelente para o Google, hospedagem barata ou grátis, vale como portfólio de dev, publicar vira prática | Publicar exige editar arquivos (com ajuda do Claude), curva de aprendizado |
| B. WordPress refeito, leve, sem Elementor | Painel familiar, publicar é fácil | Não vale como portfólio de dev; manutenção de plugins e segurança |
| C. Construtor pronto (Squarespace, Format) | Mais rápido de montar | Mensalidade em dólar, SEO limitado, nada a mostrar como dev |

**Escolha do usuário:** A.

## 5. Direção visual (decidida pelo usuário)

Baseada nas referências: isaacmillerphotography.com, jonesphoto.ca, elliemorris.com.au, rpestudio.com e ptfoto.com.

- **Layout "Editorial Terra" sobre fundo escuro quente:**
  - fundo carvão amarronzado, aproximadamente `#15130f`;
  - texto creme, aproximadamente `#efe8dc`;
  - destaque terracota, aproximadamente `#c0673a` (claro: `#d98a5c`).
- **Tipografia:** serifa elegante nos títulos (Cormorant Garamond ou similar) e sem serifa limpa no texto (Inter ou similar).
- **Home**, de cima para baixo:
  1. menu;
  2. foto aérea grande com título, linha de apoio e botão "Fale comigo";
  3. destaque do livro (capa grande + texto);
  4. faixa de fotos;
  5. demais seções.
- **Sem faixa de números na home.** Os números (desde 2012, 39 fotos no livro, 12+ tours, drone ANAC) aparecem em outro lugar, como Sobre ou Serviços.
- **Fotos grandes e sem enfeite.** Nada de gradientes coloridos.
- Mockup de referência aprovado: `.superpowers/brainstorm/*/content/direcao-visual-v3.html`, variação "sem faixa de números".

## 6. Mapa do site

```
/                         Home
/servicos/                Visão geral dos serviços
  /servicos/fotografia-agro/
  /servicos/video-e-drone/
  /servicos/tour-virtual-360/
  /servicos/industria/    Indústria e logística (Hidrodomi etc.)
/portfolio/               Índice por cultura/setor
  /portfolio/cana-de-acucar/
  /portfolio/soja/
  /portfolio/amendoim/    (cresce conforme o acervo; cada uma é porta de entrada no Google)
/tours/                   Galeria dos tours 360 (cada tour com página própria de contexto)
/projetos/                Projetos editoriais
  /projetos/brasil-o-poder-da-cana-de-acucar/
  /projetos/cafe/         "Em produção", SEM fotos
/diario/                  Diário de campo (lista + posts)
/sobre/
/contato/
```

**Conteúdo de cada página-chave**
- **Página de cultura:** 15–30 fotos, texto de 200–400 palavras (para o Google), legenda e descrição em cada foto, e chamada para contato.
- **Página do livro:**
  - capa e ficha bibliográfica completa (ver `conteudo/projetos/cana-de-acucar/ficha-bibliografica.txt`);
  - texto do projeto;
  - galeria de 20–30 fotos dele no livro;
  - crédito: "Fotografia: Mailson Pignata e José Renato Slompo";
  - menção à série de livros sobre as culturas do agro, citando só o café como próximo volume (ver seção 9).
- **Google Street View:** entra como parte do serviço de tour 360° (/servicos/tour-virtual-360/): publicação de fotos 360° no Google Maps para fazendas, revendas, indústrias e pousadas. Ele já oferece isso hoje (perfil do Google, Instagram).
- **Tour 360:** cada tour ganha uma página com nome, setor, texto curto e o tour embutido em tela grande, com botão "abrir em tela cheia".
- **Sobre:** foto dele em campo (bastidor com drone), história, números de credibilidade, bancos de imagens, ANAC e DECEA.
- **Serviços:** foto de bastidor e o que está incluso. Deixar claro que é captação de vídeo e que deslocamento para fora da região é orçado à parte.
- **Contato:**
  - WhatsApp em destaque, número (16) 98219‑1971;
  - formulário simples;
  - e-mail contato@estudiomanuia360.com.br;
  - promessa de "resposta em até 24h".
- **Diário de campo:** uma publicação a cada 1–2 meses, com 6–10 fotos, 200–400 palavras e, quando houver, 1–2 fotos de bastidor. Pode vir de saída a campo ou do acervo.

## 7. Requisitos técnicos

**Decisões de construção** (minhas, sem objeção do usuário):
- **Gerador de site estático:** Astro. O conteúdo (posts, culturas, tours, projetos) fica em arquivos Markdown/MDX com metadados, organizados em coleções.
- **Imagens:**
  - otimização automática (WebP/AVIF, tamanhos responsivos, carregamento preguiçoso);
  - os originais ficam fora do repositório se forem pesados demais;
  - todas as imagens com `alt` descritivo em português.
- **SEO:**
  - título e descrição únicos por página;
  - dados estruturados (LocalBusiness/ProfessionalService e Person; Book na página do livro);
  - sitemap e robots;
  - URLs em português e sem acento;
  - Open Graph com foto para compartilhamento no WhatsApp e LinkedIn.
- **Desempenho:** meta de 90+ no Lighthouse em celular. Vídeos do YouTube embutidos com "fachada", carregando só ao clicar.
- **Acessibilidade:** contraste adequado no fundo escuro, navegação por teclado, menu funcional no celular.
- **Formulário de contato:** serviço externo gratuito (ex.: Web3Forms ou Formspree), porque o site é estático. Escolha final fica com quem for construir.
- **Analytics:** ferramenta sem cookies (ex.: Cloudflare Web Analytics), para dispensar banner de cookies (LGPD). Integrar com o Google Search Console.
- **Código:** versionado em Git e hospedado no GitHub, servindo como portfólio. O README explica o projeto e como publicar um post.
- **Hospedagem:**
  - hoje o site está na Hostinger, e o usuário quer reduzir custo;
  - proposta: hospedagem estática gratuita (Cloudflare Pages ou Netlify) com o domínio atual;
  - o plano da Hostinger **só é cancelado depois** que site, tours e e-mail estiverem migrados e testados;
  - **datas confirmadas (2026-11-30):**
    - **Hostinger:** plano WordPress Starter, renovação automática em **24/02/2027**, R$ 467,88;
    - **domínio** estudiomanuia360.com.br: registrado no **Registro.br**, vence em **04/02/2027**. Os servidores de nome (DNS) apontam hoje para a Hostinger (`ns1/ns2.dns-parking.com`);
  - **prazo:** a migração deve estar concluída e testada até o fim de janeiro de 2027;
  - **o domínio precisa ser renovado no Registro.br até 04/02/2027**, independentemente da migração;
  - desligar a renovação automática da Hostinger só depois da migração verificada, e antes de 24/02/2027.
  - Ver seção 8 sobre os tours.
- **E-mail** (contato@estudiomanuia360.com.br):
  - **decisão do usuário:** encaminhar as mensagens recebidas para o Gmail dele; a caixa da Hostinger quase não é usada;
  - usar o encaminhamento gratuito do provedor de DNS (ex.: Cloudflare Email Routing);
  - opcional: configurar o Gmail para também **responder** como contato@ — se não for configurado, as respostas saem do endereço do Gmail;
  - antes de trocar o DNS, registrar os registros MX/SPF atuais e conferir se há algo na caixa da Hostinger que valha guardar.
- **Dados estruturados e Google:**
  - ele **não tem endereço fixo**;
  - os dados estruturados usam só `areaServed` (Ribeirão Preto e região), telefone e WhatsApp, sem endereço;
  - **o Perfil da Empresa no Google já existe:** categoria "Fotógrafo", **nota 5,0 com 9 avaliações**, descrição citando tour 360, Google Street View, foto, vídeo e drone;
  - o site mostra a nota "5,0 no Google · 9 avaliações", com link para o perfil, e pode citar trechos de avaliações (nome e frase curta);
  - fora do site, recomendado: revisar categoria e descrição do perfil para o novo posicionamento, conferir que o endereço está oculto e que o perfil aponta para o site novo.
- **Problemas atuais que o site novo resolve:**
  - o Google mostra, para a página Sobre atual, um **endereço falso de template** ("101 San't Erasmo street…"), resto do tema do WordPress; o site novo não pode ter nenhum endereço;
  - o rodapé atual mostra "2022 MANUIASTUDIO360"; usar o nome correto.
- **Fluxo de fotos:**
  - os originais (18–24 MB cada) não vão para o site;
  - ele exporta do Lightroom com lado maior de 2400 px, JPEG qualidade ~80, perfil sRGB, com nome descritivo do arquivo;
  - o Astro gera os tamanhos menores automaticamente.

**Links antigos** (redirecionamento 301 obrigatório):
- `/tour360/` → `/tours/`
- `/agro/` → `/servicos/fotografia-agro/`
- `/sobre` → `/sobre/`
- `/#contato` → `/contato/`
- os 12+ tours em `/<nome-do-tour>/index.htm`: ver seção 8.

## 8. Tours 3DVista

Os tours são pastas HTML exportadas pelo 3DVista, hoje servidas em `estudiomanuia360.com.br/<nome>/index.htm`. Exemplos: `hidrodomi`, `fcfrpusp`, `saranditratores`, `museumariofava`, `tour360_sedesocial`, `essenciadoser`, `villasucree_wladimirmeirelles`, `hyperesidence`, `uniaocorrentes`, `aguadaspedras`, `pousadadoxerife` e `villasucree_mosteiro`.

**Requisito:** todos esses endereços continuam funcionando depois da troca.

**Proposta:**
- os tours vão para um subdomínio, `tours.estudiomanuia360.com.br`, na hospedagem atual ou em armazenamento próprio para arquivos grandes;
- o site novo redireciona os caminhos antigos para lá;
- as páginas de contexto do site novo embutem o tour.

Como a Hostinger deve ser cancelada, o subdomínio dos tours **não** fica nela. As opções são:
- hospedar os tours junto com o site, se o tamanho das pastas couber nos limites da hospedagem estática;
- usar um armazenamento de arquivos com camada gratuita, como o Cloudflare R2.

**Antes de decidir:** o usuário entra no painel da Hostinger (ele mesmo faz o login, no navegador). Pelo gerenciador de arquivos, levantamos a lista de **todos** os tours do servidor e o tamanho de cada pasta, e baixamos uma cópia de segurança completa do site antigo.

**Inventário (2026-11-30):**
- **23 tours publicados** no site antigo (12 na home e mais 11 no "Mostrar mais"). Todos já estão no site novo, com página própria.
- **Tours de teste não publicados:** existem outras pastas na Hostinger, criadas para apresentações a clientes.
  - **Decisão do usuário:** mantê-los acessíveis **por algum tempo**, porque os links foram enviados a clientes.
  - Na migração, eles vão para o mesmo lugar dos tours publicados, **com o mesmo endereço** (`/<pasta>/index.htm`).
  - Não aparecem na galeria, no menu nem no sitemap, e recebem `noindex` para não aparecer no Google.
  - O usuário define depois até quando ficam no ar.

## 9. Regras de conteúdo e direitos

- **Café:** nenhuma foto até o lançamento do livro, por pedido da autora. A página mostra só "em produção".
- **Livro da cana:**
  - a capa tem autorização da autora;
  - **as fotos da pasta são de autoria dele e estão liberadas para publicação** (confirmado pelo usuário);
  - a página do livro mostra a **ficha bibliográfica completa**: título bilíngue, autora, tradução, "Fotografia: Mailson Pignata e José Renato Slompo", editora, cidade, ano, páginas e os dois ISBNs;
  - a galeria mostra só as fotos dele, com o texto "39 fotografias de José Renato Slompo";
  - **série de livros:** pode dizer "Primeiro volume de uma série sobre as culturas do agro brasileiro" e citar **o café como o próximo**; **não** citar as outras culturas nem o número de volumes.
- **Usinas:**
  - fotos aéreas à distância podem ser usadas **sem nomear** a usina, com legenda genérica como "Usina de cana‑de‑açúcar, interior de SP";
  - fotos internas só com autorização.
  - Pedir autorização às usinas é recomendado também como primeiro contato comercial.
- **Depoimentos:** além das 9 avaliações do Google, pedir depoimentos a Larizi (autora), Hidrodomi, Sarandi Tratores e FCFRP‑USP. O layout deve funcionar com qualquer quantidade.
- **Bastidores**, como fotos dele com drone feitas pelo Fernando: usar no Sobre, em Serviços e no Diário. Não usar no portfólio principal.

## 10. Conteúdo disponível hoje

- `conteudo/projetos/cana-de-acucar/`: capa (`capa-livro-aberta.jpeg`), ficha CIP, `ficha-bibliografica.txt` e 11 fotos em `fotos/`.
- `conteudo/projetos/cafe/`: só o aviso de embargo.
- `conteudo/agro/`: vazio. O usuário vai enviar soja, amendoim e outras culturas.
- Site atual: textos do Sobre e 12 tours.

**A produzir:** foto dele em campo, depoimentos, textos das páginas de serviço e de cultura (Claude redige, ele revisa) e as fotos da indústria (Hidrodomi, logística).

## 11. Decisões tomadas por mim após a revisão (o usuário pode contestar)

- **Repositório público no GitHub, sem originais.** Só entram versões web das fotos (lado maior de no máximo ~2400 px). Elas já seriam públicas no próprio site, então o repositório não expõe nada novo. Os originais em alta resolução ficam fora do repositório.
- **Lançamento em etapas.** O site novo substitui o antigo quando estiverem prontos: Home, Serviços, página do livro, Portfólio › Cana‑de‑açúcar, Tours (com todos os redirecionamentos funcionando), Sobre e Contato. Culturas e setores sem fotos suficientes **não aparecem** no menu nem no sitemap até terem conteúdo. Não haverá páginas "em breve" vazias. A única exceção é o café, de propósito.
- **Fotos do livro no portfólio de cana.** Podem aparecer tanto na página do livro quanto em /portfolio/cana-de-acucar/, desde que a seção 9 esteja liberada.

## 12. Deixado para quem for construir

- Escolha exata de fontes, tons e espaçamentos dentro da direção visual da seção 5.
- Serviço de formulário e de analytics, respeitando os critérios: gratuito e sem cookies.
- Estrutura de pastas do projeto e dos componentes.
- Comportamento do menu no celular e da galeria (lightbox, grade).
- Ordem de construção, começando pelo que dá mais retorno: Home, livro, uma cultura e contato.
