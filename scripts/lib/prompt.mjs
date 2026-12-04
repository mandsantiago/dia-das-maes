// Monta o prompt enviado ao Gemini para uma página.

const linhaProduto = (p) =>
  [
    `- id: ${p.id}`,
    `  nome: ${p.nome}`,
    `  lojas: ${p.lojas.map((l) => l.loja).join(', ') || '(sem link)'}`,
    p.minhaOpiniao ? `  opiniao_da_amanda: ${p.minhaOpiniao}` : null,
  ].filter(Boolean).join('\n');

export function montarPrompt({ guia, briefing, produtos, outrasPaginas, falhasAnteriores = [] }) {
  const perguntas = briefing.perguntas.length
    ? briefing.perguntas.map((q) => `- ${q}`).join('\n')
    : '- (o briefing não traz perguntas: crie 4 perguntas que pessoas realmente fazem no Google sobre este tema)';

  return `Você é redatora do site No Dia das Mães (nodiadasmaes.com.br). Escreva o conteúdo de UMA página de presentes seguindo o guia editorial e os dados abaixo. Responda apenas com o JSON pedido.

# Guia editorial
${guia}

# Briefing desta página
- Palavra-chave principal: ${briefing.palavra_chave}
- Variações que esta página também atende: ${briefing.variacoes || '(nenhuma)'}
- Nome curto da página: ${briefing.nome_curto}
- Quem lê: ${briefing.perfil_leitora || '(use o ângulo abaixo para deduzir)'}
- Ângulo único desta página (o que ela resolve e as outras não): ${briefing.angulo_unico}

# Produtos desta página (use TODOS, cada um uma vez, pelo id; não cite nenhum outro produto)
${produtos.map(linhaProduto).join('\n')}

# Perguntas do FAQ (responda todas)
${perguntas}

# Outras páginas do site (NÃO repita o texto delas; esta página precisa ser diferente)
${outrasPaginas.map((o) => `- ${o.h1 ?? o.id}`).join('\n') || '(nenhuma)'}
${falhasAnteriores.length ? `\n# A tentativa anterior foi reprovada. Corrija:\n${falhasAnteriores.map((f) => `- ${f}`).join('\n')}\n` : ''}
# Formato
JSON com: title, h1 (título visível da página, até 70 caracteres, diferente do title), description, intro, escolhasRapidas (3 itens {id, rotulo}), itens (um por produto {id, porQue, fiqueDeOlho}), comoEscolher (Markdown), ideiasSemComprar (lista Markdown), mensagens (3 frases), faq ([{q, a}]).`;
}
