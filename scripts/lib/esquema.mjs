// Formato da resposta pedida ao Gemini (JSON Schema). O script valida de novo, porque o modelo pode errar.

export function esquemaResposta(idsProdutos, numPerguntas) {
  return {
    type: 'object',
    properties: {
      title: { type: 'string', description: 'Até 60 caracteres' },
      h1: { type: 'string', description: 'Até 70 caracteres, diferente do title' },
      description: { type: 'string', description: 'Entre 120 e 160 caracteres' },
      intro: { type: 'string' },
      escolhasRapidas: {
        type: 'array',
        minItems: 3,
        maxItems: 3,
        items: {
          type: 'object',
          properties: { id: { type: 'string', enum: idsProdutos }, rotulo: { type: 'string', description: 'Até 4 palavras' } },
          required: ['id', 'rotulo'],
        },
      },
      itens: {
        type: 'array',
        minItems: idsProdutos.length,
        maxItems: idsProdutos.length,
        items: {
          type: 'object',
          properties: {
            id: { type: 'string', enum: idsProdutos },
            porQue: { type: 'string' },
            fiqueDeOlho: { type: 'string' },
          },
          required: ['id', 'porQue', 'fiqueDeOlho'],
        },
      },
      comoEscolher: { type: 'string', description: 'Markdown, sem # nem ##' },
      ideiasSemComprar: { type: 'string', description: 'Lista Markdown' },
      mensagens: { type: 'array', minItems: 3, maxItems: 3, items: { type: 'string' } },
      faq: {
        type: 'array',
        minItems: numPerguntas,
        maxItems: Math.max(numPerguntas, 6),
        items: {
          type: 'object',
          properties: { q: { type: 'string' }, a: { type: 'string' } },
          required: ['q', 'a'],
        },
      },
    },
    required: ['title', 'h1', 'description', 'intro', 'escolhasRapidas', 'itens', 'comoEscolher', 'ideiasSemComprar', 'mensagens', 'faq'],
  };
}
