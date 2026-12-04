# nodiadasmaes.com.br

Site de ideias de presente para o Dia das Mães, feito com [Astro](https://astro.build) e publicado no Cloudflare Pages.

- Especificação: `docs/superpowers/specs/2026-12-03-reestruturacao-seo-design.md`
- Plano de implementação: `docs/superpowers/plans/2026-12-03-reestruturacao-seo-plano.md`
- Pendências de conteúdo: `PENDENCIAS.md`

## Comandos

| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências (uma vez, ou quando `package.json` mudar) |
| `npm run dev` | Abre o site em `http://localhost:4321`, **mostrando também os rascunhos** |
| `npm run build` | Gera o site final em `dist/` (só páginas com `status: aprovado`) |
| `npm run preview` | Mostra localmente o site gerado pelo build |
| `npm test` | Roda os testes automáticos |
| `npm run gerar -- <slug>` | Gera o rascunho de uma página de presente com o Gemini (veja abaixo) |
| `npm run gerar -- --fase 1` | Gera todas as páginas da fase 1 do `briefings.csv` |
| `npm run gerar -- --checar-dados --fase 1` | Só confere se cada página tem briefing e produtos suficientes |
| `npm run auditar` | Confere links de loja, preços vencidos e duplicações antes de publicar |

Requer Node.js 22.23 ou mais recente.

## Onde fica cada coisa

| Caminho | Conteúdo |
|---|---|
| `src/config/site.ts` | Nome do site, autora, ID do Google Analytics. Ano e data do Dia das Mães são calculados sozinhos |
| `data/produtos.csv` | Catálogo de produtos: nome, links de afiliado, preço, data da conferência (`03/12/2026`), páginas onde aparece. Pode editar no Excel e salvar como CSV UTF-8 |
| `data/briefings.csv` | Um briefing por página de presente (palavra-chave, ângulo, perfil da leitora, páginas relacionadas) |
| `src/content/presentes/*.md` | Páginas de presente. O nome do arquivo é a URL. `inicio.md` é a home |
| `src/data/mensagens.ts` | Mensagens da página de mensagens, por categoria |
| `src/pages/` | Páginas fixas (mensagens, versículos, sobre, políticas) |
| `public/` | Arquivos servidos como estão (favicon, robots.txt, imagens de compartilhamento) |
| `legacy/index.html` | Versão antiga do site, só para consulta. Não é publicada |

## Como funciona uma página de presente

O arquivo `.md` tem dois pedaços:

1. **Frontmatter** (entre os `---`): título, descrição, introdução, produtos (`itens`, pelo `id` do `produtos.csv`), mensagens e FAQ.
2. **Corpo em Markdown**: as seções "Como escolher" e "Ideias que não se compram".

`{ano}` e `{data}` no frontmatter viram o ano e a data do próximo Dia das Mães.

Regras automáticas:
- `status: rascunho` aparece só no `npm run dev`, com uma faixa amarela. Não entra no site publicado nem no sitemap.
- Um `id` que não existe no `produtos.csv` **faz o build falhar** (erro de digitação).
- Um produto sem nenhum link válido simplesmente não aparece (fica na lista de pendências).
- Todo link de loja sai com `rel="sponsored nofollow"`.

## Gerar páginas com o Gemini

1. Uma vez: copie `.env.example` para `.env` e coloque a sua chave do Gemini.
2. No `data/produtos.csv`, marque na coluna `paginas` o slug da página em cada produto (mínimo de 6 produtos com link por página).
3. No `data/briefings.csv`, confira a linha da página: palavra-chave, ângulo único, perguntas do FAQ e páginas relacionadas.
4. Rode `npm run gerar -- --checar-dados --fase 1` até ficar tudo com ✓.
5. Rode `npm run gerar -- <slug>` (ou `--fase 1`). O script tenta até 3 vezes e só salva se passar nas validações:
   todos os produtos usados uma vez, sem preço ou número inventado, title até 60 e description de 120 a 160 caracteres,
   sem repetir a palavra-chave, sem as frases de `data/frases-proibidas.txt` e sem copiar texto de outra página.
6. Abra `npm run dev`, revise e edite o `.md`. Quando estiver bom, troque `status: rascunho` por `status: aprovado`.
7. Rode `npm run auditar` e faça o commit.

O tom e as regras de escrita ficam em `data/guia-editorial.md`. Edite à vontade: a próxima geração já usa a versão nova.
Uma página aprovada nunca é sobrescrita, a menos que você use `--forcar`.

## Publicação (Cloudflare Workers)

Projeto `dia-das-maes` no Cloudflare: build `npm run build`, deploy `npx wrangler deploy` (configuração em `wrangler.jsonc`), variável `NODE_VERSION` = `22`.

Cada push na branch `main` publica o site em nodiadasmaes.com.br.
