# Plano de implementação — Reestruturação SEO nodiadasmaes.com.br

**Especificação:** `docs/superpowers/specs/2026-12-03-reestruturacao-seo-design.md`
**Data:** 03/12/2026

Cada tarefa termina com uma verificação objetiva e um commit. Não avançar para a próxima tarefa com a verificação falhando.

Convenções:
- Node 20 LTS ou mais recente; gerenciador `npm`.
- Commits em português, um por tarefa (`feat:`, `fix:`, `content:`, `chore:`).
- Nada de chave de API em arquivo versionado.

---

## Fase 0 — Fundação e migração da home (dez/26, semanas 1–2)

### Tarefa 0.1 — Preservar a versão atual
- Criar branch `astro` a partir de `main`.
- Mover `index.html` para `legacy/index.html` (referência para extrair conteúdo; não é publicado).
- **Verificação:** `git status` limpo após commit; `main` intacta e ainda no ar.

### Tarefa 0.2 — Projeto Astro
- `npm create astro@latest .` (template mínimo, TypeScript "strict").
- Integrações: `@astrojs/sitemap`, `@astrojs/tailwind` (ou Tailwind via plugin Vite, conforme a versão do Astro), `astro-icon` com o conjunto `mdi`.
- `astro.config.mjs`: `site: 'https://nodiadasmaes.com.br'`, `trailingSlash: 'always'`, `build.format: 'directory'`.
- `.gitignore`: `node_modules`, `dist`, `.env`, `.astro`.
- **Verificação:** `npm run build` gera `dist/index.html` e `dist/sitemap-index.xml`.

### Tarefa 0.3 — Configuração central
Arquivo `src/config/site.ts`:
- `SITE_NAME`, `SITE_URL`, `AUTORA` (nome, URL da página Sobre), `GA_ID = 'G-Y9CYE29NPX'`.
- Função `diaDasMaes(ano)` → 2º domingo de maio; `ANO_ALVO` = próximo Dia das Mães a partir da data do build.
- **Verificação:** teste simples (`node --test`) confirma `diaDasMaes(2027)` = 09/05/2027 e `diaDasMaes(2028)` = 14/05/2028.

### Tarefa 0.4 — Design system em Tailwind
- Portar as cores `rose`, `lavender`, `blush` e as fontes do `tailwind.config` atual.
- Fontes Playfair Display e Inter hospedadas localmente (`@fontsource/playfair-display`, `@fontsource/inter`), só os pesos usados.
- **Verificação:** página de teste mostra as cores e as fontes sem nenhuma requisição a `fonts.googleapis.com` (aba Rede do navegador).

### Tarefa 0.5 — Layout base e componentes de SEO
- `src/layouts/Base.astro`: `<html lang="pt-BR">`, `<title>`, description, canonical, Open Graph/Twitter, favicon (arquivo `.png` em `public/`, não base64), GA4, slot.
- `src/components/seo/JsonLd.astro` (recebe objeto e imprime `<script type="application/ld+json">`).
- Helpers: `breadcrumbLd()`, `articleLd()`, `faqLd()`, `websiteLd()`, `organizationLd()`.
- Componentes visuais: `Header` (menu mobile em JS mínimo), `Footer` (links institucionais + aviso de afiliado), `Breadcrumb`, `AutoriaData`.
- **Verificação:** HTML de `dist/index.html` contém canonical, `og:title`, `og:image` e JSON-LD válido (colar no validador do schema.org sem erros).

### Tarefa 0.6 — Componentes de presente
- `ProdutoCard.astro`: imagem (componente `Image` do Astro, `alt` obrigatório), nome, faixa de preço + "conferido em", "Por que combina", "Fique de olho", botões por loja com `rel="sponsored nofollow" target="_blank"`.
- `EscolhasRapidas.astro`, `ComoEscolher.astro`, `IdeiasSemComprar.astro`, `MensagensCartao.astro`, `Faq.astro` (HTML nativo `<details>`, sem JS), `Relacionadas.astro`.
- **Verificação:** página de exemplo com 2 produtos fictícios renderiza tudo; nenhum `<a>` de loja sem `rel="sponsored nofollow"`.

### Tarefa 0.7 — Coleções de conteúdo e dados
- `src/content.config.ts` (ou `src/content/config.ts`, conforme a versão): coleção `presentes` com esquema Zod: `slug`, `title` (≤ 60), `description` (120–160), `h1`, `palavraChave`, `status: 'rascunho' | 'aprovado'`, `publicadoEm`, `atualizadoEm`, `grupo`, `intro`, `escolhasRapidas[]`, `itens[{id, porQue, fiqueDeOlho}]`, `comoEscolher`, `ideiasSemComprar`, `mensagens[]`, `faq[{q, a}]`, `relacionadas[]`.
- `data/produtos.csv` e `data/briefings.csv` com os cabeçalhos da especificação (§5.2); leitor `src/lib/produtos.ts` (biblioteca `csv-parse`).
- Rota `src/pages/[slug]/index.astro` que monta a página juntando o `.md` com os produtos do CSV; em produção só gera páginas `aprovado`; em `dev` mostra rascunhos com faixa "RASCUNHO".
- **Verificação:** um `.md` de teste com `status: rascunho` aparece no `npm run dev` e **não** aparece em `dist/` nem no sitemap após `npm run build`.

### Tarefa 0.8 — Migrar e corrigir a home
- Reescrever a home (`src/pages/index.astro`) no modelo da especificação (§4.1), com o conteúdo do `legacy/index.html` corrigido (§6 da especificação):
  - grafia (Fraçancias, Arranço, Girassois, jóia/Jóias, trecho de 1918, "lábio que você beijou")
  - emojis 🌫 e 🧻
  - remover links `#` (Curso de Culinária, Spa Day, Clube de Vinhos) ou trocar por produtos com link
  - trocar os 5 links Lomadee e o link Natura/sovsls por links dos programas ativos
  - "obrigado" → formas que sirvam a filhos e filhas
  - remover `meta keywords`
- Novo `<title>`/H1 focado em "presente dia das mães"; contador como pequena ilha de JS; FAQ geral em HTML.
- Seção "Encontre o presente certo" lendo a lista de páginas aprovadas (cards por grupo).
- **Verificação:** `npm run build` ok; `grep -r "lmdee.link\|sovsls\|href=\"#\"" dist/` vazio; Lighthouse mobile local ≥ 90 em Performance e SEO.

### Tarefa 0.9 — Mensagens, versículos e institucionais
- `/mensagens-dia-das-maes/`: as 20 mensagens atuais revisadas + novas categorias (curtas, emocionantes, WhatsApp, evangélicas, para mãe falecida, para sogra, para esposa, para clientes). Botão de copiar com JS mínimo; texto no HTML.
- `/versiculos-dia-das-maes/`: os 10 atuais + ampliação, com a tradução indicada.
- `/sobre/`, `/politica-de-privacidade/`, `/aviso-de-afiliados/`.
- **Verificação:** desativar JavaScript no navegador → mensagens e versículos continuam visíveis.

### Tarefa 0.10 — Cloudflare Pages e domínio
1. Cloudflare → Workers & Pages → criar projeto Pages conectado a `mandsantiago/dia-das-maes`, branch de produção `main`, build `npm run build`, saída `dist`, variável `NODE_VERSION=20`.
2. Fazer merge de `astro` em `main` **só depois** de validar o preview da branch `astro` no endereço `.pages.dev`.
3. Checar no `.pages.dev`: todas as rotas, `robots.txt`, sitemap, canonical apontando para `nodiadasmaes.com.br`.
4. Adicionar o domínio no Cloudflare e seguir as instruções (no Registro.br, trocar os servidores DNS para os do Cloudflare, ou usar CNAME, conforme o Cloudflare indicar).
5. Após propagação (testar com `nslookup nodiadasmaes.com.br`), remover o domínio do projeto na Vercel e arquivar o projeto lá.
- **Verificação:** `https://nodiadasmaes.com.br/` responde pelo Cloudflare (cabeçalho `server: cloudflare`), com HTTPS válido; `www` redireciona para a versão sem `www` (ou o contrário, mas só uma versão).

### Tarefa 0.11 — Search Console
- Adicionar propriedade de **domínio** (registro TXT no DNS do Cloudflare).
- Enviar `https://nodiadasmaes.com.br/sitemap-index.xml`.
- Inspecionar a home e pedir indexação.
- **Verificação:** sitemap com status "Sucesso"; home "URL está no Google" em até alguns dias.

---

## Fase 1 — Pipeline de conteúdo (dez/26 – jan/27)

### Tarefa 1.1 — Guia editorial e lista proibida
- `data/guia-editorial.md`: público, tom (português do Brasil, caloroso e direto), gênero neutro ou duplo, proibição de inventar produto/preço/loja/estatística, como escrever "Por que combina" e "Fique de olho", limites de tamanho por seção.
- `data/frases-proibidas.txt`: clichês de IA ("no mundo de hoje", "é importante ressaltar", "em suma", "mergulhar", "jornada", "nesse sentido"...), um por linha.
- **Verificação:** revisão da Amanda.

### Tarefa 1.2 — Cliente Gemini
- `scripts/lib/gemini.mjs`: SDK oficial `@google/genai`, chave lida de `process.env.GEMINI_API_KEY` (via `dotenv`), modelo configurável por variável `GEMINI_MODEL`.
- Saída estruturada: `responseMimeType: 'application/json'` + `responseSchema` espelhando o esquema da coleção `presentes` (sem campos de controle como `status`).
- Repetição com espera exponencial em erro 429/5xx (até 5 tentativas).
- **Verificação:** `node scripts/lib/gemini.mjs --teste` devolve um JSON mínimo válido.

### Tarefa 1.3 — Validações
`scripts/lib/validar.mjs`, cada regra como função pura com teste em `scripts/lib/validar.test.mjs`:
- esquema (Zod reaproveitado da coleção)
- IDs: todos citados existem; todos os produtos da página aparecem uma vez
- números: nenhum `R$`, porcentagem ou número com mais de 2 dígitos fora dos dados
- `title` ≤ 60, `description` 120–160, ambos únicos entre os `.md` existentes
- palavra-chave exata ≤ 1 ocorrência a cada ~150 palavras
- frases proibidas
- similaridade: Jaccard de trigramas de palavras < 0,25 contra cada página existente
- **Verificação:** `node --test scripts/lib/` passa, com um caso que deve reprovar para cada regra.

### Tarefa 1.4 — Script `gerar`
- `scripts/gerar.mjs <slug...> [--forcar]` + atalho `npm run gerar -- <slug>`.
- Fluxo da especificação §5.3: carrega briefing e produtos (falha com < 6 produtos) → prompt → Gemini → valida → até 2 novas tentativas com os motivos da falha → grava `.md` com `status: rascunho`.
- Nunca sobrescreve `status: aprovado` sem `--forcar`.
- Log em `logs/gerar-AAAA-MM-DD.log` (no `.gitignore`).
- **Verificação:** gerar uma página de teste ponta a ponta e abrir no `npm run dev`.

### Tarefa 1.5 — Script `auditar`
- `scripts/auditar.mjs` + `npm run auditar`, checagens da especificação §5.5 (requisição `HEAD`/`GET` nos links de afiliado com limite de concorrência).
- Saída: tabela de alertas; código de saída 1 se houver erro.
- **Verificação:** com um link `#` proposital, o script acusa e sai com código 1.

---

## Fase 1 — Primeira leva de conteúdo (dez/26 – jan/27)

### Tarefa 1.6 — Briefings e produtos da Fase 1
- Preencher `briefings.csv` para os 9 slugs de long tail da Fase 1: barato, criativo, personalizado, kit, corporativo, sogra, mãe de primeira viagem, boticário, kit granado.
- Preencher `produtos.csv` com 8–15 produtos por página (links dos programas ativos; preço conferido; `minha_opiniao` sempre que possível).
- **Verificação:** `npm run gerar -- --checar-dados` (modo sem chamada à API) confirma ≥ 6 produtos por slug e nenhum link vazio.

### Tarefa 1.7 — Gerar, revisar, aprovar
- Para cada slug: `npm run gerar -- <slug>` → revisão no `npm run dev` → editar → `status: aprovado`.
- Ao aprovar, preencher `relacionadas` e conferir os links internos.
- **Verificação:** `npm run auditar` sem alertas; `npm run build` ok.

### Tarefa 1.8 — Publicar a Fase 1
- Merge em `main` → deploy automático no Cloudflare.
- Search Console: reenviar o sitemap; inspecionar e pedir indexação das páginas novas.
- Teste de pesquisa aprimorada em uma página de presente; PageSpeed mobile na home e em uma página de presente.
- **Verificação:** PageSpeed mobile ≥ 90; dados estruturados sem erros.

---

## Fase 2 — Segunda leva (jan – fev/27)

### Tarefa 2.1 — Validar as páginas "a medir"
- No Planejador de palavras-chave do Google Ads: "presente para mãe que gosta de cozinhar", "...que gosta de viajar", "...que mora longe", "presente para mãe fitness" e "presente para mãe atleta".
- Volume desprezível → mover a página para a 2ª leva (registrar a decisão na especificação).

### Tarefa 2.2 — Briefings, produtos, geração e aprovação
- Repetir as tarefas 1.6 e 1.7 para as páginas restantes.
- **Meta:** todas aprovadas e publicadas até **20/02/2027**.

### Tarefa 2.3 — Indexação completa
- Search Console: relatório de páginas; pedir indexação das que faltarem.
- **Verificação:** 100% das páginas aprovadas indexadas até o início de março.

---

## Fase 3 — Maturação (mar – mai/27)

- **Quinzenal:** `npm run auditar`; atualizar preços com mais de 60 dias; trocar produtos esgotados.
- **Março:** no Search Console, páginas com muitas impressões e CTR baixo → testar novo `title`/description.
- **Divulgação:** pins no Pinterest para cada página (imagem vertical 1000×1500); conferir a pré-visualização do Open Graph no WhatsApp.
- **Semana de 03/05/27:** conferência final de preços e estoque.
- **Após 09/05/27:** relatório de resultados e plano da 2ª leva ("presente para mãe aniversário" e subpáginas de mensagens).

---

## Checklist final de aceite

- [ ] Build sem erros; `npm run auditar` sem alertas
- [ ] Nenhum link Lomadee/sovsls/`#`; todos os links de afiliado com `rel="sponsored nofollow"`
- [ ] Teste de pesquisa aprimorada sem erros
- [ ] PageSpeed mobile ≥ 90 (home + 1 página de presente)
- [ ] Site servido pelo Cloudflare Pages; projeto da Vercel desativado
- [ ] Search Console com sitemap aceito e 100% das páginas aprovadas indexadas no início de março
