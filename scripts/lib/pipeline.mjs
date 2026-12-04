// Gera uma página: junta briefing + produtos, chama o gerador, valida e devolve o arquivo pronto para gravar.
import { montarPrompt } from './prompt.mjs';
import { esquemaResposta } from './esquema.mjs';
import { validarTudo } from './validar.mjs';

export const MIN_PRODUTOS = 6;
export const TENTATIVAS = 3;

/** Produtos publicáveis (com link) marcados para a página, na ordem do CSV. */
export function produtosDaPagina(slug, produtos) {
  const marcados = produtos.filter((p) => p.paginas.includes(slug));
  return { comLink: marcados.filter((p) => p.lojas.length > 0), semLink: marcados.filter((p) => p.lojas.length === 0) };
}

export function montarArquivo({ briefing, gerado, existente, hoje }) {
  const dados = {
    title: gerado.title.trim(),
    description: gerado.description.trim(),
    h1: gerado.h1.trim(),
    nomeCurto: briefing.nome_curto,
    palavraChave: briefing.palavra_chave,
    grupo: briefing.grupo,
    status: 'rascunho',
    publicadoEm: existente?.publicadoEm ?? hoje,
    ...(existente ? { atualizadoEm: hoje } : {}),
    intro: gerado.intro.trim(),
    escolhasRapidas: gerado.escolhasRapidas,
    itens: gerado.itens.map(({ id, porQue, fiqueDeOlho }) => ({ id, porQue: porQue.trim(), fiqueDeOlho: fiqueDeOlho.trim() })),
    mensagens: gerado.mensagens.map((m) => m.trim()),
    faq: gerado.faq.map(({ q, a }) => ({ q: q.trim(), a: a.trim() })),
    relacionadas: briefing.relacionadas,
  };
  const corpo = `## Como escolher\n\n${gerado.comoEscolher.trim()}\n\n## Ideias que não se compram\n\n${gerado.ideiasSemComprar.trim()}`;
  return { dados, corpo };
}

/**
 * @param {object} p
 * @param {(prompt: string, esquema: object) => Promise<any>} p.gerador
 * @returns {Promise<{ok: true, dados, corpo, tentativas} | {ok: false, erros: string[]}>}
 */
export async function gerarPagina({ briefing, produtos, paginas, guia, frasesProibidas, gerador, hoje, log = () => {} }) {
  const outras = paginas.filter((p) => p.id !== briefing.slug);
  const existente = paginas.find((p) => p.id === briefing.slug);
  const ids = produtos.map((p) => p.id);
  const textoDosDados = [briefing.palavra_chave, briefing.variacoes, briefing.perfil_leitora, briefing.angulo_unico, ...briefing.perguntas,
    ...produtos.flatMap((p) => [p.nome, p.minhaOpiniao ?? ''])].join('\n');
  const esquema = esquemaResposta(ids, Math.max(briefing.perguntas.length, 4));

  let falhas = [];
  for (let t = 1; t <= TENTATIVAS; t++) {
    log(`  tentativa ${t}/${TENTATIVAS}...`);
    const prompt = montarPrompt({ guia, briefing, produtos, outrasPaginas: outras, falhasAnteriores: falhas });
    let gerado;
    try {
      gerado = await gerador(prompt, esquema);
    } catch (erro) {
      return { ok: false, erros: [`erro do Gemini: ${erro.message ?? erro}`] };
    }
    falhas = validarTudo(gerado, { idsEsperados: ids, textoDosDados, outras, palavraChave: briefing.palavra_chave, frasesProibidas });
    if (falhas.length === 0) return { ok: true, tentativas: t, ...montarArquivo({ briefing, gerado, existente, hoje }) };
    for (const f of falhas) log(`    reprovado: ${f}`);
  }
  return { ok: false, erros: falhas };
}
