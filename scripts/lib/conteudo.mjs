// Leitura e escrita das páginas em src/content/presentes/*.md e das planilhas de dados.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parse as lerYaml, stringify as escreverYaml } from 'yaml';
import { lerCsv, normalizar } from '../../src/lib/produtos.mjs';

export const RAIZ = process.cwd();
export const PASTA_PAGINAS = join(RAIZ, 'src', 'content', 'presentes');

export function lerPagina(caminho) {
  const bruto = readFileSync(caminho, 'utf8').replace(/\r\n/g, '\n');
  const m = bruto.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`Frontmatter não encontrado em ${caminho}`);
  return { dados: lerYaml(m[1]), corpo: m[2].trim() };
}

/** Todas as páginas existentes, no formato usado pelas validações. */
export function lerPaginas() {
  if (!existsSync(PASTA_PAGINAS)) return [];
  return readdirSync(PASTA_PAGINAS)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { dados, corpo } = lerPagina(join(PASTA_PAGINAS, f));
      return { id: f.replace(/\.md$/, ''), ...dados, corpo };
    });
}

export function escreverPagina(slug, dados, corpo) {
  const yaml = escreverYaml(dados, { lineWidth: 0 });
  writeFileSync(join(PASTA_PAGINAS, `${slug}.md`), `---\n${yaml}---\n\n${corpo.trim()}\n`, 'utf8');
}

export function lerBriefings() {
  return lerCsv(join(RAIZ, 'data', 'briefings.csv')).map((b) => ({
    ...b,
    fase: Number(b.fase) || null,
    perguntas: (b.perguntas_faq ?? '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean),
    relacionadas: (b.relacionadas ?? '').split(';').map((s) => s.trim()).filter(Boolean),
  }));
}

export function lerProdutos() {
  return lerCsv(join(RAIZ, 'data', 'produtos.csv')).map(normalizar);
}

export function lerFrasesProibidas() {
  return readFileSync(join(RAIZ, 'data', 'frases-proibidas.txt'), 'utf8')
    .split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith('#'));
}

export function lerGuia() {
  return readFileSync(join(RAIZ, 'data', 'guia-editorial.md'), 'utf8');
}
