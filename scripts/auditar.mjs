#!/usr/bin/env node
// Auditoria do site antes de publicar (spec §5.5).
//   npm run auditar              checagens locais + teste dos links de afiliado
//   npm run auditar -- --rapido  sem testar os links (não acessa a internet)
import { lerPaginas, lerProdutos, lerBriefings } from './lib/conteudo.mjs';

const rapido = process.argv.includes('--rapido');
const DIAS_PRECO = 60;
const erros = [];
const avisos = [];

const paginas = lerPaginas();
const produtos = lerProdutos();
const porId = new Map(produtos.map((p) => [p.id, p]));
const aprovadas = paginas.filter((p) => p.status === 'aprovado');
const idsAprovadas = new Set(aprovadas.map((p) => p.id));
const briefings = new Map(lerBriefings().map((b) => [b.slug, b]));

// Produtos usados em páginas aprovadas
const usados = new Map();
for (const p of aprovadas) {
  for (const { id } of [...(p.itens ?? []), ...(p.escolhasRapidas ?? [])]) {
    if (!porId.has(id)) erros.push(`[${p.id}] produto "${id}" não existe no produtos.csv (o build vai falhar)`);
    else usados.set(id, [...(usados.get(id) ?? []), p.id]);
  }
}

for (const [id, pags] of usados) {
  const p = porId.get(id);
  if (p.lojas.length === 0) erros.push(`produto "${id}" sem link válido, mas usado em: ${[...new Set(pags)].join(', ')} (não aparece no site)`);
  if (p.imagem && !p.imagemAlt) erros.push(`produto "${id}" tem imagem sem imagem_alt`);
  if (!p.conferidoEm) avisos.push(`produto "${id}" sem data de conferência de preço`);
  else {
    const dias = Math.floor((Date.now() - new Date(p.conferidoEm).getTime()) / 864e5);
    if (dias > DIAS_PRECO) avisos.push(`produto "${id}": preço conferido há ${dias} dias (limite ${DIAS_PRECO})`);
  }
}

// Títulos e descrições duplicados entre páginas aprovadas
for (const campo of ['title', 'description']) {
  const vistos = new Map();
  for (const p of aprovadas) {
    const v = String(p[campo] ?? '').trim().toLowerCase();
    if (vistos.has(v)) erros.push(`${campo} repetido nas páginas "${vistos.get(v)}" e "${p.id}"`);
    vistos.set(v, p.id);
  }
}

// Páginas relacionadas que apontam para páginas inexistentes ou rascunho (o link simplesmente não aparece)
for (const p of aprovadas) {
  for (const r of p.relacionadas ?? []) {
    if (!idsAprovadas.has(r)) avisos.push(`[${p.id}] relacionada "${r}" ainda não está publicada (link omitido por enquanto)`);
  }
  if (p.id !== 'inicio' && !briefings.has(p.id)) avisos.push(`[${p.id}] não tem linha no briefings.csv`);
  if (p.id !== 'inicio' && (p.itens ?? []).length < 6) avisos.push(`[${p.id}] só ${(p.itens ?? []).length} produtos`);
}

// Links de afiliado respondendo
async function testarLinks() {
  const urls = [...new Set([...usados.keys()].flatMap((id) => porId.get(id).lojas.map((l) => l.url)))];
  console.log(`Testando ${urls.length} links de loja...`);
  const fila = [...urls];
  const testar = async () => {
    while (fila.length) {
      const url = fila.shift();
      try {
        const r = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'Mozilla/5.0 (auditoria nodiadasmaes)' } });
        if (r.status === 404 || r.status === 410) erros.push(`link quebrado (${r.status}): ${url}`);
        else if (r.status >= 400) avisos.push(`link respondeu ${r.status} (pode ser bloqueio de robô; abra no navegador): ${url}`);
      } catch (e) {
        avisos.push(`não foi possível testar: ${url} (${e.name})`);
      }
    }
  };
  await Promise.all(Array.from({ length: 5 }, testar));
}
if (!rapido) await testarLinks();

console.log(`\nAuditoria: ${aprovadas.length} página(s) aprovada(s), ${usados.size} produto(s) em uso.\n`);
for (const e of erros) console.log(`✗ ${e}`);
for (const a of avisos) console.log(`! ${a}`);
if (!erros.length && !avisos.length) console.log('✓ Nenhum problema encontrado.');
console.log(`\n${erros.length} erro(s), ${avisos.length} aviso(s).`);
process.exit(erros.length ? 1 : 0);
