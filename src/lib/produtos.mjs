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
    conferidoEm: normalizarData(linha.conferido_em),
    imagem: linha.imagem?.trim() || null,
    imagemAlt: linha.imagem_alt?.trim() || '',
    paginas: (linha.paginas ?? '').split(/[;,]/).map((s) => s.trim()).filter(Boolean),
    minhaOpiniao: linha.minha_opiniao?.trim() || null,
  };
}

/**
 * Lê texto em UTF-8, aceitando trechos em Windows-1252 (o "CSV" padrão do Excel).
 * Cada byte que não forma UTF-8 válido é lido como Windows-1252, então acentos não viram "�".
 */
export function decodificar(buffer) {
  const cp1252 = new TextDecoder('windows-1252');
  const utf8 = new TextDecoder('utf-8', { fatal: true });
  let saida = '';
  let i = 0;
  while (i < buffer.length) {
    const b = buffer[i];
    const tam = b < 0x80 ? 1 : b >= 0xf0 && b < 0xf5 ? 4 : b >= 0xe0 ? 3 : b >= 0xc2 && b < 0xe0 ? 2 : 0;
    if (tam > 0) {
      try {
        saida += utf8.decode(buffer.subarray(i, i + tam));
        i += tam;
        continue;
      } catch { /* não é UTF-8 válido: cai no Windows-1252 abaixo */ }
    }
    saida += cp1252.decode(buffer.subarray(i, i + 1));
    i += 1;
  }
  return saida;
}

/** Aceita vírgula ou ponto e vírgula como separador (o Excel em português salva com ";"). */
export function lerTextoCsv(texto) {
  const cabecalho = texto.split(/\r?\n/, 1)[0];
  const delimiter = cabecalho.split(';').length > cabecalho.split(',').length ? ';' : ',';
  return parse(texto, { columns: true, skip_empty_lines: true, trim: true, bom: true, delimiter, relax_column_count: true });
}

export function lerCsv(caminho) {
  return lerTextoCsv(decodificar(readFileSync(caminho)));
}

/** Datas em "2027-02-10" ou no formato brasileiro "10/02/2027" → "2027-02-10". */
export function normalizarData(valor) {
  const v = valor?.trim();
  if (!v) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  const br = v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (br) return `${br[3]}-${br[2].padStart(2, '0')}-${br[1].padStart(2, '0')}`;
  return null;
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
