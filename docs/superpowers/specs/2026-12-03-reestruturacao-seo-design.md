# Reestruturação SEO — nodiadasmaes.com.br

**Data:** 03/12/2026 · **Autora do projeto:** Amanda Santiago · **Status:** aguardando revisão

## 1. Objetivo

Transformar o site de página única em um site de conteúdo de compra que ranqueie para **"presente dia das mães"** (74.000 buscas/mês, SD 12) e para long tails de presente, monetizado por afiliados (Mercado Livre, Amazon, Awin, Shopee).

Restrições:
- Domínio novo (autoridade 2, 1 backlink, sem tráfego orgânico em 03/12/2026). O termo principal é meta de médio prazo; as long tails de dificuldade baixa trazem o tráfego do 1º ciclo.
- Data-alvo: Dia das Mães **9 de maio de 2027**. Todas as páginas publicadas e indexadas até **fim de fevereiro de 2027**.
- Produção de texto automatizada com Gemini, mas sem violar a política do Google contra abuso de conteúdo em escala: fatos (produtos, preços, lojas) vêm de dados curados pela Amanda; a IA só redige; nada é publicado sem aprovação humana.

## 2. Decisões tomadas

| Tema | Decisão |
|---|---|
| Papel da home | Guia principal de "presente dia das mães"; mensagens e versículos em páginas próprias |
| Escopo | Leva grande: 28 páginas de conteúdo + páginas institucionais |
| Stack | Astro (HTML estático), Tailwind compilado no build |
| Hospedagem | Cloudflare Pages conectado ao GitHub (`mandsantiago/dia-das-maes`); sai da Vercel Hobby, que proíbe uso comercial |
| Geração de texto | Script local com API do Gemini, saída em JSON estruturado, validações automáticas, aprovação manual |
| Afiliados ativos | Mercado Livre, Amazon, Awin (Giuliana Flores, Beleza na Web, Natura), Shopee. Natura também via Mercado Livre; Granado via Mercado Livre e Amazon |
| Autoria | Páginas assinadas por Amanda Santiago, com página Sobre |

## 3. Arquitetura e URLs

- URLs planas, minúsculas, com hífen e barra final: `nodiadasmaes.com.br/<slug>/`.
- A única URL existente (`/`) é mantida; não há redirecionamentos a fazer.
- Breadcrumb visível + BreadcrumbList em todas as páginas internas.
- Sitemap gerado automaticamente; `robots.txt` liberando tudo e apontando o sitemap.
- Canonical autorreferente em todas as páginas.

### 3.1 Mapa de páginas

Volumes do Ubersuggest (Brasil, média mensal; picos em abril e maio). SD = dificuldade de SEO.

| # | Grupo | Slug | Palavra-chave principal (volume · SD) | Variações absorvidas | Fase |
|---|---|---|---|---|---|
| 1 | Base | `/` | presente dia das mães (74k · 12) | ideias/dicas/sugestões/o que dar de presente dia das mães, ideias de presente para mãe | 1 |
| 2 | Base | `/mensagens-dia-das-maes/` | mensagem dia das mães (74k · 27) | emocionante (27,1k), WhatsApp (6,6k), curta (2,4k), para imprimir (2,4k), evangélica, para esposa, para clientes | 1 |
| 3 | Base | `/versiculos-dia-das-maes/` | versículos dia das mães (3,6k · 24) | mensagem dia das mães bíblia, evangélica bíblica | 1 |
| 4 | Preço | `/presente-dia-das-maes-barato/` | presente dia das mães barato (1k · 23) | criativo e barato (880), simples, sugestão barato | 1 |
| 5 | Preço | `/presente-dia-das-maes-ate-50-reais/` | presente dia das mães até 50 reais (70 · 28) | presente para mãe até 50 reais, com 50 reais (480) | 2 |
| 6 | Preço | `/presente-dia-das-maes-ate-100-reais/` | presente para mãe até 100 reais (20) | | 2 |
| 7 | Estilo | `/presente-dia-das-maes-criativo/` | presente dia das mães criativo (2,9k · 22) | diferentes, original | 1 |
| 8 | Estilo | `/presente-dia-das-maes-personalizado/` | presente dia das mães personalizado (1,9k · 12) | caneca personalizada, com fotos, colar com nomes | 1 |
| 9 | Estilo | `/presente-dia-das-maes-feito-a-mao/` | presente dia das mães feito à mão (170 · 30) | caseiro, de papel, artesanal, DIY, para fazer em casa | 2 |
| 10 | Estilo | `/kit-presente-dia-das-maes/` | kit presente dia das mães (720 · 21) | kits (590), cestas (480), cesta (390), caixa | 1 |
| 11 | Estilo | `/presente-dia-das-maes-para-imprimir/` | vale presente dia das mães (260 · 27) | para imprimir, cartão presente, vale para editar | 2 |
| 12 | Ocasião | `/presente-dia-das-maes-corporativo/` | presente dia das mães corporativo (390 · 10) | empresa (320 · 11), funcionárias, clientes | 1 |
| 13 | Ocasião | `/presente-dia-das-maes-escola/` | presente dia das mães para escola (320 · 30) | escola (170), educação infantil (140), para professora | 2 |
| 14 | Para quem | `/presente-dia-das-maes-para-sogra/` | presente dia das mães sogra (170 · 21) | para sogra (140) | 1 |
| 15 | Para quem | `/presente-dia-das-maes-para-esposa/` | presente dia das mães para esposa (170 · 21) | | 2 |
| 16 | Para quem | `/presente-dia-das-maes-para-avo/` | presente dia das mães para avó (70) | vovó, avós | 2 |
| 17 | Para quem | `/presente-dia-das-maes-para-gravida/` | presente para mãe grávida (590+480) | dia das mães grávida (210), gestante | 2 |
| 18 | Para quem | `/presente-para-mae-de-primeira-viagem/` | presente para mãe de primeira viagem (880 · 24) | recém-nascido (260), maternidade (140) | 1 |
| 19 | Para quem | `/presente-dia-das-maes-mae-de-pet/` | presente para mãe de pet (140 · 11) | mãe de cachorro, de gato | 2 |
| 20 | Para quem | `/presente-para-mae-idosa/` | presente para mãe idosa (210 · 29) | 60, 70, 80 anos; dia das mães idosas | 2 |
| 21 | Perfil | `/presente-para-mae-que-tem-tudo/` | o que dar de presente para mãe que tem tudo (480 · 35) | que não gosta de nada | 2 |
| 22 | Perfil | `/presente-para-mae-que-gosta-de-cozinhar/` | presente para mãe que gosta de cozinhar (a medir) | eletrodomésticos (140) | 2 |
| 23 | Perfil | `/presente-para-mae-que-gosta-de-viajar/` | presente para mãe que gosta de viajar (a medir) | | 2 |
| 24 | Perfil | `/presente-para-mae-que-mora-longe/` | presente para mãe que mora longe (a medir) | dia das mães a distância | 2 |
| 25 | Perfil | `/presente-para-mae-fitness/` | presente para mãe fitness/atleta (a medir; teste) | | 2 |
| 26 | Marca | `/presente-dia-das-maes-boticario/` | presente dia das mães boticário (480+320+140 · ~20) | o boticário, Eudora (50) | 1 |
| 27 | Marca | `/presente-dia-das-maes-natura/` | presente dia das mães natura (390 · 21) | | 2 |
| 28 | Marca | `/kit-granado-presente/` | kit granado presente (2,4k · 16) | lata (170), feminino (110) | 1 |

Institucionais (fora da contagem): `/sobre/`, `/politica-de-privacidade/`, `/aviso-de-afiliados/`.

"A medir" = checar no Planejador de palavras-chave do Google Ads antes de redigir o briefing; se o volume for desprezível, a página é rebaixada para a 2ª leva.

### 3.2 Regras contra canibalização

- Cada palavra-chave pertence a uma única página (coluna "Variações absorvidas").
- *Criativo* = ideias para comprar; *Feito à mão* = ideias para fazer.
- *Barato* concentra "criativo e barato"; as páginas de até 50 e até 100 reais tratam de faixa de preço específica e linkam para *Barato*.

### 3.3 Links internos

- Home: seção "Encontre o presente certo" com cards para todas as páginas, agrupados por grupo.
- Cada página interna: link para a home, para 3–5 páginas do mesmo grupo (campo `relacionadas` do briefing) e para Mensagens/Versículos no bloco de cartão.
- Texto âncora descritivo (ex.: "presentes para a sogra"), nunca "clique aqui".
- A auditoria acusa qualquer página aprovada sem link interno apontando para ela.

## 4. Modelo de página

### 4.1 Páginas de presente (#4 a #28 e a home)

1. **Topo:** breadcrumb; H1 coerente com o `<title>`; introdução de 2–3 frases que responde à busca; linha "Atualizado em [data] · por Amanda Santiago".
2. **Escolhas rápidas:** 3 destaques (melhor no geral, mais em conta, mais especial).
3. **Lista curada (8–15 itens).** Cada card tem:
   - nome, imagem e faixa de preço com mês da conferência
   - "Por que combina com [perfil]" (2–3 frases, únicas na página)
   - "Fique de olho" (ponto de atenção honesto)
   - um botão por loja, com `rel="sponsored nofollow"` e `target="_blank"`
4. **Como escolher:** guia curto e específico do perfil.
5. **Ideias que não se compram:** experiências e gestos.
6. **Mensagem para o cartão:** 3 frases para o perfil + link para Mensagens.
7. **FAQ:** 4–6 perguntas reais (do "As pessoas também perguntam").
8. **Páginas relacionadas** + aviso curto de afiliado.

Na home, os blocos 3–5 tratam o tema de forma ampla, e entram também: contador, resumo de mensagens e versículos com link, seção "Encontre o presente certo" e o FAQ geral (corrigido).

### 4.2 Mensagens e versículos

- Cards com botão de copiar, agrupados por categoria (curtas, emocionantes, para mãe falecida, para sogra, evangélicas).
- O conteúdo sai no HTML; o JavaScript só faz a cópia.
- Mensagens revisadas para servir a filhos e filhas ("obrigado/obrigada" ou formas neutras).
- Versículos com a tradução identificada.

### 4.3 SEO técnico em todas as páginas

- `<title>` único, de até ~60 caracteres; meta description única.
- Canonical, Open Graph e Twitter Card (com imagem 1200×630 por página ou por grupo).
- Dados estruturados: BreadcrumbList e Article (autora `Person`, `datePublished`, `dateModified`) em todas as páginas; WebSite e Organization na home; FAQPage onde houver FAQ, sem expectativa de resultado especial.
- Sem `meta keywords`.
- Imagens: arquivos de imagem de produto só quando o programa de afiliado permite o uso (feeds da Awin, ferramentas oficiais do Mercado Livre e da Amazon); hero e cards com ilustrações próprias; `alt` descritivo; WebP/AVIF via componente de imagem do Astro; carregamento sob demanda abaixo da dobra.
- Performance: Tailwind compilado; ícones em SVG inline; fontes Playfair Display e Inter hospedadas no próprio site; JavaScript só no contador, no botão de copiar e no menu mobile.
- GA4 `G-Y9CYE29NPX` mantido.

## 5. Pipeline de conteúdo

### 5.1 Estrutura do projeto

```
data/
  briefings.csv       # 1 linha por página
  produtos.csv        # catálogo curado
  guia-editorial.md   # regras de estilo enviadas no prompt
  frases-proibidas.txt
scripts/
  gerar.mjs           # gera rascunho de uma ou mais páginas
  auditar.mjs         # checagens do site inteiro
  lib/                # gemini, validações, similaridade
src/
  config/site.ts      # ano, data do Dia das Mães, autora, GA
  content/presentes/<slug>.md
  content/paginas/    # mensagens, versículos, institucionais
  layouts/ components/ pages/
.env                  # GEMINI_API_KEY (no .gitignore)
```

### 5.2 Planilhas

**briefings.csv**: `slug, titulo_h1, palavra_chave, variacoes, intencao, perfil_leitora, angulo_unico, perguntas_faq, relacionadas, fase`.

**produtos.csv**: `id, nome, link_ml, link_amazon, link_awin, link_shopee, preco_min, preco_max, conferido_em, imagem, imagem_alt, paginas (tags separadas por ;), minha_opiniao`.

O campo `minha_opiniao` é opcional, mas recomendado: é a experiência própria que a IA não tem, e entra no texto do card.

### 5.3 Fluxo de `npm run gerar -- <slug> [--forcar]`

1. Lê o briefing do slug e os produtos que têm a tag do slug (falha se houver menos de 6 produtos).
2. Monta o prompt: guia editorial + briefing + produtos (com os IDs) + modelo de seções.
3. Chama a API do Gemini pedindo JSON de esquema fixo: `title`, `description`, `intro`, `escolhas_rapidas[id]`, `itens[{id, por_que, fique_de_olho}]`, `como_escolher`, `ideias_sem_comprar`, `mensagens[3]`, `faq[{q,a}]`.
4. Valida:
   - JSON válido no esquema
   - todo `id` citado existe nos produtos da página, e todo produto da página aparece uma vez
   - nenhum preço, loja ou número que não esteja nos dados
   - `title` ≤ 60 caracteres; `description` de 120 a 160 caracteres; ambos únicos no site
   - palavra-chave exata no máximo 1 vez a cada ~150 palavras
   - nenhuma frase de `frases-proibidas.txt`
   - similaridade de texto com qualquer outra página abaixo do limite (trigramas de palavras, Jaccard < 0,25)
5. Se falhar, gera de novo até 2 vezes, enviando o motivo da falha no prompt; se continuar falhando, registra o erro e segue para a próxima página.
6. Grava `src/content/presentes/<slug>.md` com `status: rascunho`. Nunca sobrescreve um arquivo com `status: aprovado` sem `--forcar`.

Limite de uso do Gemini: espera exponencial e nova tentativa.

### 5.4 Revisão e publicação

- `npm run dev` mostra rascunhos com uma faixa "RASCUNHO".
- A Amanda edita o `.md` e muda para `status: aprovado`.
- O build de produção inclui apenas páginas aprovadas (as demais ficam fora do sitemap e das rotas).

### 5.5 `npm run auditar`

Acusa:
- links de afiliado vazios, com `#` ou respondendo com erro
- imagens sem `alt`
- `conferido_em` com mais de 60 dias
- página aprovada sem link interno apontando para ela
- `title` ou description duplicados

Rodar antes de cada publicação.

### 5.6 Virada de ano

O ano e a data são calculados a partir de `src/config/site.ts` (2º domingo de maio). Títulos e textos usam a variável. Trocar de 2027 para 2028 = mudar uma linha e revisar o conteúdo.

## 6. Correções no conteúdo atual (migração da home)

- Erros de texto: "Fraçancias", "Arranço", "Girassois", "jóia/Jóias", trecho histórico de 1918, "obrigado" sempre no masculino, "por cada lábio que você beijou".
- Emojis trocados: 🌫 (chocolates) e 🧻 (cestas).
- Links que apontam para `#`: Curso Online de Culinária, Spa Day Experience, Assinatura de Clube de Vinhos (trocar por produto com link ou remover).
- Links fora dos programas ativos: 5 links Lomadee (`lmdee.link`) e 1 Natura via `sovsls.com`, a substituir por Mercado Livre, Amazon, Awin ou Shopee.
- Todos os links de afiliado: `rel="sponsored nofollow"`.
- Remover `meta keywords`.
- Presentes por idade: os produtos são reaproveitados nas páginas *Mãe idosa* e na home; as abas por idade saem da home.

## 7. Migração de hospedagem

1. Criar o projeto no Cloudflare Pages ligado ao repositório (build `npm run build`, saída `dist`).
2. Validar no endereço `.pages.dev`: todas as páginas, sitemap, robots, canonical apontando para `nodiadasmaes.com.br`.
3. Apontar o domínio no Registro.br para o Cloudflare.
4. Após a propagação do DNS, desativar o projeto na Vercel.
5. Search Console: propriedade de domínio verificada por DNS; enviar `sitemap-index.xml`.

## 8. Cronograma

| Período | Entrega |
|---|---|
| Dez/26, semanas 1–2 | Fase 0: projeto Astro, home migrada e corrigida, troca de links, Cloudflare Pages, DNS, Search Console |
| Dez/26 – jan/27 | Pipeline pronto; planilhas preenchidas; Fase 1 publicada (12 páginas da coluna "Fase 1") |
| Jan – fev/27 | Fase 2 publicada (16 páginas); tudo indexado até 28/02 |
| Mar – abr/27 | Auditoria de preços e links; ajuste de títulos por CTR no Search Console; divulgação no Pinterest e WhatsApp |
| Semana de 03/05/27 | Última conferência de preços e estoque |
| Após 09/05/27 | Análise de resultados; planejar 2ª leva (prioridades: "presente para mãe aniversário", 4,4k/mês, procura o ano todo; e páginas próprias de mensagens se a página única de mensagens ranquear — "mensagem dia das mães emocionante" tem 27,1k/mês) |

## 9. Critérios de sucesso

- Build sem erros; `npm run auditar` sem alertas.
- Teste de pesquisa aprimorada sem erros nos dados estruturados.
- PageSpeed Insights mobile ≥ 90 na home e em uma página de presente.
- 100% das páginas aprovadas indexadas no Search Console até o início de março de 2027.
- Abril/2027: impressões e cliques crescentes nas long tails. Posição no termo principal é meta de médio prazo, sem prazo garantido.

## 10. Fora do escopo

- Páginas por marca sem programa de afiliado ativo (Cacau Show, Hinode).
- Páginas por idade exata (50, 60, 70 anos separadas): entram em *Mãe idosa*.
- AdSense: o layout deixa espaço para anúncios, mas a ativação é decisão posterior.
- Migração dos outros sites da Amanda que estão na Vercel Hobby.
