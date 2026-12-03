// Catálogo curado de produtos (data/produtos.csv). Fonte única de nomes, links e preços.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'csv-parse/sync';

export const LOJAS = {
  link_ml: 'Mercado Livre',
  link_amazon: 'Amazon',
  link_awin: null, // nome vem da coluna loja_awin (ex.: Giuliana Flores, Beleza na Web)
  link_shopee: 'Shopee',
};

const valido = (url) => typeof url === 'string' && /^https:\/\//.test(url.trim());

/** Converte uma linha do CSV no formato usado pelas páginas. */
export function normalizar(linha) {
  const lojas = Object.entries(LOJAS)
    .filter(([col]) => valido(linha[col]))
    .map(([col, nome]) => ({ loja: nome ?? (linha.loja_awin?.trim() || 'Loja parceira'), url: linha[col].trim() }));
  const num = (v) => (v && !Number.isNaN(Number(v)) ? Number(v) : null);
  return {
    id: linha.id.trim(),
    nome: linha.nome.trim(),
    emoji: linha.emoji?.trim() || '🎁',
    lojas,
    precoMin: num(linha.preco_min),
    precoMax: num(linha.preco_max),
    conferidoEm: linha.conferido_em?.trim() || null,
    imagem: linha.imagem?.trim() || null,
    imagemAlt: linha.imagem_alt?.trim() || '',
    paginas: (linha.paginas ?? '').split(';').map((s) => s.trim()).filter(Boolean),
    minhaOpiniao: linha.minha_opiniao?.trim() || null,
  };
}

export function lerCsv(caminho) {
  return parse(readFileSync(caminho, 'utf8'), { columns: true, skip_empty_lines: true, trim: true, bom: true });
}

let cache;
/** Todos os produtos, indexados por id. */
export function catalogo(caminho = join(process.cwd(), 'data', 'produtos.csv')) {
  if (!cache) cache = new Map(lerCsv(caminho).map((l) => { const p = normalizar(l); return [p.id, p]; }));
  return cache;
}

/** Produto pronto para exibir: existe e tem ao menos um link válido. */
export function produtoPublicavel(id) {
  const p = catalogo().get(id);
  return p && p.lojas.length > 0 ? p : null;
}

/** "R$ 60 a R$ 90 (conferido em fev/2027)" ou null */
export function faixaDePreco(p) {
  if (p.precoMin == null) return null;
  const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  const faixa = p.precoMax && p.precoMax !== p.precoMin ? `${brl(p.precoMin)} a ${brl(p.precoMax)}` : `a partir de ${brl(p.precoMin)}`;
  if (!p.conferidoEm) return faixa;
  const [ano, mes] = p.conferidoEm.split('-');
  const meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  return `${faixa} · conferido em ${meses[Number(mes) - 1]}/${ano}`;
}
