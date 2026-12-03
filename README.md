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

## Publicação (Cloudflare Pages)

Configuração do projeto no Cloudflare:

- Framework: Astro
- Comando de build: `npm run build`
- Pasta de saída: `dist`
- Variável de ambiente: `NODE_VERSION` = `22`

Cada push na branch `main` publica o site. Outras branches geram um endereço de prévia.
