# Pendências de conteúdo (Fase 0)

Itens que dependem da Amanda. Apague cada linha quando resolver.

## Links de afiliado a substituir

Estes produtos usavam Lomadee ou o link antigo da Natura (sovsls), que não estão entre os programas ativos. Estão no `data/produtos.csv` **sem link**, por isso não aparecem no site. Preencha `link_ml`, `link_amazon`, `link_awin` (+ `loja_awin`) ou `link_shopee`:

- [ ] `kit-skincare` — Kit skincare (antes: lmdee.link/SOLSZ-FUVdXc)
- [ ] `bolsa-feminina` — Bolsa feminina (antes: lmdee.link/XAvmW2Fhf0-6)
- [ ] `hidratante-natura` — Hidratante Natura (antes: sovsls.com) → usar Awin ou Mercado Livre
- [ ] `joias` — Joias (antes: lmdee.link/TJ2I-yhJ1rlj)
- [ ] `kit-autocuidado` — Kit spa em casa (antes: lmdee.link/SOLSZ-FUVdXc)

Removidos de vez (eram links `#`): Curso Online de Culinária, Spa Day Experience, Assinatura de Clube de Vinhos.

## Conferir no catálogo

- [ ] Abrir cada link do `produtos.csv` e conferir se o nome do produto bate com o que a loja mostra (os nomes vieram do site antigo).
- [ ] Preencher `preco_min`, `preco_max` e `conferido_em` (formato `2027-02-10`) dos 12 produtos da home.
- [ ] `colar-nomes-filhos`: o site antigo dizia "ouro 18k". Confirmar o material antes de mencionar.
- [ ] Preencher `minha_opiniao` sempre que tiver uma impressão própria do produto.
- [ ] `perfumes-belezanaweb`, `orquidea-giuliana`, `cesta-cafe-manha` e `arranjo-flores` apontam para categorias, não para um produto. Trocar por um produto específico quando possível.

## Revisar textos

- [ ] Home (`src/content/presentes/inicio.md`): ler os textos dos 12 cards e ajustar ao seu jeito.
- [ ] Página Sobre (`src/pages/sobre/index.astro`): confirmar a bio e, se quiser, acrescentar foto e cidade.
- [ ] Versículos: o texto segue a Almeida Revista e Corrigida (ARC), conferir com a sua Bíblia.
- [ ] Política de privacidade: o e-mail `contato@nodiadasmaes.com.br` precisa existir (Cloudflare Email Routing é grátis) ou ser trocado.

## Briefings (antes da Fase 1)

- [ ] `data/briefings.csv`: revisar os ângulos e preencher `perguntas_faq` de cada página com perguntas reais do "As pessoas também perguntam" do Google.
