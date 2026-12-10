// Regras de qualidade aplicadas a cada página gerada. Cada função devolve uma lista de problemas (vazia = ok).

const ANOS = (texto) => texto.replaceAll('{ano}', '2027').replaceAll('{data}', '9 de maio de 2027');

/** Todo o texto corrido de uma página (gerada ou já existente), para contagens e comparações. */
export function textoDaPagina(p) {
  return [
    p.intro,
    ...(p.itens ?? []).flatMap((i) => [i.porQue, i.fiqueDeOlho]),
    p.comoEscolher,
    p.ideiasSemComprar,
    p.corpo,
    ...(p.mensagens ?? []),
    ...(p.faq ?? []).flatMap((f) => [f.q, f.a]),
  ]
    .filter(Boolean)
    .join('\n');
}

export function validarEstrutura(g) {
  const erros = [];
  const textos = ['title', 'h1', 'description', 'intro', 'comoEscolher', 'ideiasSemComprar'];
  for (const c of textos) if (typeof g?.[c] !== 'string' || !g[c].trim()) erros.push(`campo "${c}" vazio ou ausente`);
  if (!Array.isArray(g?.itens) || g.itens.length === 0) erros.push('nenhum item em "itens"');
  if (!Array.isArray(g?.escolhasRapidas) || g.escolhasRapidas.length !== 3) erros.push('"escolhasRapidas" precisa de 3 itens');
  if (!Array.isArray(g?.mensagens) || g.mensagens.length !== 3) erros.push('"mensagens" precisa de 3 frases');
  if (!Array.isArray(g?.faq) || g.faq.length === 0) erros.push('"faq" vazio');
  for (const it of g?.itens ?? []) if (!it.porQue?.trim() || !it.fiqueDeOlho?.trim()) erros.push(`item "${it.id}" sem porQue ou fiqueDeOlho`);
  return erros;
}

/** Todos os produtos da página aparecem uma vez; nenhum produto de fora. */
export function validarIds(g, idsEsperados) {
  const erros = [];
  const vistos = (g.itens ?? []).map((i) => i.id);
  for (const id of idsEsperados) {
    const n = vistos.filter((v) => v === id).length;
    if (n === 0) erros.push(`produto "${id}" ficou de fora`);
    if (n > 1) erros.push(`produto "${id}" aparece ${n} vezes`);
  }
  for (const id of new Set(vistos)) if (!idsEsperados.includes(id)) erros.push(`produto inventado ou de outra página: "${id}"`);
  for (const e of g.escolhasRapidas ?? []) if (!idsEsperados.includes(e.id)) erros.push(`escolha rápida com produto desconhecido: "${e.id}"`);
  return erros;
}

/** Nada de preço, porcentagem ou número que não esteja nos dados (evita inventar especificações e estatísticas). */
export function validarNumeros(g, textoDosDados) {
  const erros = [];
  const texto = textoDaPagina(g) + '\n' + g.title + '\n' + g.description;
  const permitidos = new Set(ANOS(textoDosDados).match(/\d{2,}/g) ?? []);
  // Valor em reais só passa se estiver no briefing (ex.: a faixa "até R$ 60" da página de presentes baratos).
  const valores = [...texto.matchAll(/R\$\s?(\d[\d.]*)(?:,\d{2})?/g)].map((m) => m[1].replace(/\./g, ''));
  const valoresInventados = [...new Set(valores.filter((v) => !permitidos.has(v)))];
  if (valoresInventados.length) erros.push(`cita valor em reais que não está no briefing: R$ ${valoresInventados.join(', R$ ')} (preço de produto só vem da planilha)`);
  if (/\d\s?%/.test(texto)) erros.push('cita porcentagem');
  const inventados = [...new Set(ANOS(texto).match(/\d{3,}/g) ?? [])].filter((n) => !permitidos.has(n) && !/^20\d\d$/.test(n));
  if (inventados.length) erros.push(`números que não estão nos dados: ${inventados.join(', ')}`);
  return erros;
}

export function validarTituloDescricao(g, outras) {
  const erros = [];
  const titulo = ANOS(g.title);
  if (titulo.length > 60) erros.push(`title com ${titulo.length} caracteres (máximo 60)`);
  const desc = ANOS(g.description);
  if (desc.length < 120 || desc.length > 160) erros.push(`description com ${desc.length} caracteres (precisa de 120 a 160)`);
  for (const o of outras) {
    if (o.title && o.title.trim().toLowerCase() === g.title.trim().toLowerCase()) erros.push(`title igual ao da página "${o.id}"`);
    if (o.description && o.description.trim() === g.description.trim()) erros.push(`description igual à da página "${o.id}"`);
  }
  return erros;
}

/** Palavra-chave exata no máximo ~1 vez a cada 150 palavras (mínimo de 3 ocorrências permitidas). */
export function validarDensidade(g, palavraChave) {
  const texto = textoDaPagina(g).toLowerCase();
  const palavras = texto.split(/\s+/).filter(Boolean).length;
  const ocorrencias = texto.split(palavraChave.toLowerCase()).length - 1;
  const limite = Math.max(3, Math.floor(palavras / 150));
  return ocorrencias > limite ? [`"${palavraChave}" repetida ${ocorrencias} vezes em ${palavras} palavras (limite ${limite})`] : [];
}

export function validarFrases(g, frasesProibidas) {
  const texto = (textoDaPagina(g) + '\n' + g.title + '\n' + g.description).toLowerCase();
  return frasesProibidas.filter((f) => texto.includes(f.toLowerCase())).map((f) => `frase proibida: "${f}"`);
}

const trigramas = (texto) => {
  const p = texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').match(/[a-z0-9]+/g) ?? [];
  const s = new Set();
  for (let i = 0; i + 2 < p.length; i++) s.add(`${p[i]} ${p[i + 1]} ${p[i + 2]}`);
  return s;
};

export function similaridade(a, b) {
  const ta = trigramas(a);
  const tb = trigramas(b);
  if (!ta.size || !tb.size) return 0;
  let comum = 0;
  for (const t of ta) if (tb.has(t)) comum++;
  return comum / (ta.size + tb.size - comum);
}

/** Reprova página "clone" de outra (mesmo texto com o nome trocado). */
export function validarSimilaridade(g, outras, limite = 0.25) {
  const texto = textoDaPagina(g);
  return outras
    .map((o) => ({ id: o.id, s: similaridade(texto, textoDaPagina(o)) }))
    .filter(({ s }) => s >= limite)
    .map(({ id, s }) => `texto ${Math.round(s * 100)}% parecido com a página "${id}" (limite ${limite * 100}%)`);
}

export function validarTudo(g, { idsEsperados, textoDosDados, outras, palavraChave, frasesProibidas }) {
  const estrutura = validarEstrutura(g);
  if (estrutura.length) return estrutura;
  return [
    ...validarIds(g, idsEsperados),
    ...validarNumeros(g, textoDosDados),
    ...validarTituloDescricao(g, outras),
    ...validarDensidade(g, palavraChave),
    ...validarFrases(g, frasesProibidas),
    ...validarSimilaridade(g, outras),
  ];
}
