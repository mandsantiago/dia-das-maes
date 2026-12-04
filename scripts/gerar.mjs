#!/usr/bin/env node
// Gera rascunhos de páginas de presente com o Gemini.
//
// Uso:
//   npm run gerar -- presente-dia-das-maes-para-sogra     uma página
//   npm run gerar -- --fase 1                             todas as páginas da fase 1 do briefings.csv
//   npm run gerar -- --checar-dados --fase 1              só confere briefings e produtos, sem chamar o Gemini
//   npm run gerar -- <slug> --forcar                      regenera mesmo uma página já aprovada
import { existsSync, mkdirSync, appendFileSync } from 'node:fs';
import { join } from 'node:path';
import { lerBriefings, lerProdutos, lerPaginas, lerGuia, lerFrasesProibidas, escreverPagina, RAIZ } from './lib/conteudo.mjs';
import { produtosDaPagina, gerarPagina, MIN_PRODUTOS } from './lib/pipeline.mjs';
import { criarGerador } from './lib/gemini.mjs';

const args = process.argv.slice(2);
const forcar = args.includes('--forcar');
const checar = args.includes('--checar-dados');
const iFase = args.indexOf('--fase');
const fase = iFase >= 0 ? Number(args[iFase + 1]) : null;
const slugsPedidos = args.filter((a, i) => !a.startsWith('--') && !(iFase >= 0 && i === iFase + 1));

const briefings = lerBriefings();
const produtos = lerProdutos();
const alvos = fase ? briefings.filter((b) => b.fase === fase) : briefings.filter((b) => slugsPedidos.includes(b.slug));

for (const s of slugsPedidos) if (!briefings.some((b) => b.slug === s)) console.error(`✗ "${s}" não está no data/briefings.csv`);
if (alvos.length === 0) {
  console.error('Nenhuma página para gerar. Informe um slug do briefings.csv ou --fase N.');
  process.exit(1);
}

// 1. Conferência dos dados (sempre roda; com --checar-dados para aqui).
let dadosOk = true;
console.log(`\nConferindo dados de ${alvos.length} página(s):\n`);
for (const b of alvos) {
  const { comLink, semLink } = produtosDaPagina(b.slug, produtos);
  const ok = comLink.length >= MIN_PRODUTOS;
  if (!ok) dadosOk = false;
  const avisos = [
    !ok && `precisa de pelo menos ${MIN_PRODUTOS} produtos com link (tem ${comLink.length})`,
    semLink.length && `sem link: ${semLink.map((p) => p.id).join(', ')}`,
    !b.angulo_unico && 'falta angulo_unico',
    b.perguntas.length === 0 && 'sem perguntas_faq (o Gemini vai sugerir)',
  ].filter(Boolean);
  console.log(`${ok ? '✓' : '✗'} ${b.slug} — ${comLink.length} produtos${avisos.length ? ` · ${avisos.join(' · ')}` : ''}`);
}
if (checar) process.exit(dadosOk ? 0 : 1);

// 2. Geração.
try { process.loadEnvFile(join(RAIZ, '.env')); } catch { /* sem .env: criarGerador avisa */ }
const gerador = criarGerador();
const guia = lerGuia();
const frasesProibidas = lerFrasesProibidas();
const hoje = new Date().toISOString().slice(0, 10);
mkdirSync(join(RAIZ, 'logs'), { recursive: true });
const arquivoLog = join(RAIZ, 'logs', `gerar-${hoje}.log`);
const log = (msg) => { console.log(msg); appendFileSync(arquivoLog, msg + '\n'); };

const resumo = { gerados: [], pulados: [], falharam: [] };
for (const b of alvos) {
  const paginas = lerPaginas(); // relê a cada página: a anterior entra na checagem de similaridade
  const existente = paginas.find((p) => p.id === b.slug);
  if (existente?.status === 'aprovado' && !forcar) {
    log(`\n⏭  ${b.slug}: já aprovada (use --forcar para gerar de novo)`);
    resumo.pulados.push(b.slug);
    continue;
  }
  const { comLink } = produtosDaPagina(b.slug, produtos);
  if (comLink.length < MIN_PRODUTOS) {
    log(`\n✗ ${b.slug}: só ${comLink.length} produtos com link`);
    resumo.falharam.push(b.slug);
    continue;
  }
  log(`\n→ ${b.slug}`);
  const r = await gerarPagina({ briefing: b, produtos: comLink, paginas, guia, frasesProibidas, gerador, hoje, log });
  if (r.ok) {
    escreverPagina(b.slug, r.dados, r.corpo);
    log(`  ✓ rascunho salvo em src/content/presentes/${b.slug}.md`);
    resumo.gerados.push(b.slug);
  } else {
    for (const e of r.erros) log(`  ✗ ${e}`);
    resumo.falharam.push(b.slug);
  }
}

log(`\nResumo: ${resumo.gerados.length} gerada(s), ${resumo.pulados.length} pulada(s), ${resumo.falharam.length} com falha.`);
if (resumo.gerados.length) log('Revise com "npm run dev" e mude status para "aprovado" quando estiver pronta.');
if (existsSync(arquivoLog)) console.log(`Log: logs/gerar-${hoje}.log`);
process.exit(resumo.falharam.length ? 1 : 0);
