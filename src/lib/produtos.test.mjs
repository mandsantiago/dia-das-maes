import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizar, faixaDePreco, decodificar, lerTextoCsv, normalizarData } from './produtos.mjs';

const base = { id: 'x', nome: 'Produto X', link_ml: '', link_amazon: '', link_awin: '', link_shopee: '', loja_awin: '', paginas: 'a; b' };

test('ignora links vazios, "#" e não-https', () => {
  const p = normalizar({ ...base, link_ml: '#', link_amazon: 'http://x', link_shopee: 'https://s.shopee.com.br/abc' });
  assert.deepEqual(p.lojas, [{ loja: 'Shopee', url: 'https://s.shopee.com.br/abc' }]);
});

test('nome da loja Awin vem da coluna loja_awin', () => {
  const p = normalizar({ ...base, link_awin: 'https://www.awin1.com/x', loja_awin: 'Giuliana Flores' });
  assert.equal(p.lojas[0].loja, 'Giuliana Flores');
});

test('separa páginas por ponto e vírgula', () => {
  assert.deepEqual(normalizar(base).paginas, ['a', 'b']);
});

test('faixa de preço', () => {
  assert.equal(faixaDePreco(normalizar(base)), null);
  const p = normalizar({ ...base, preco_min: '60', preco_max: '90', conferido_em: '2027-02-10' });
  assert.match(faixaDePreco(p), /R\$\s?60 a R\$\s?90 · conferido em fev\/2027/);
});

test('decodifica UTF-8 misturado com Windows-1252', () => {
  const buf = Buffer.concat([Buffer.from('📸 Câmera; ', 'utf8'), Buffer.from([0x4d, 0xe3, 0x65, 0x73])]); // "Mães" em cp1252
  assert.equal(decodificar(buf), '📸 Câmera; Mães');
});

test('detecta ponto e vírgula como separador', () => {
  const [l] = lerTextoCsv('id;nome\r\nx;Produto, com vírgula\r\n');
  assert.equal(l.nome, 'Produto, com vírgula');
});

test('datas ISO e no formato brasileiro', () => {
  assert.equal(normalizarData('2027-02-10'), '2027-02-10');
  assert.equal(normalizarData('3/12/2026'), '2026-12-03');
  assert.equal(normalizarData(''), null);
});

test('páginas separadas por vírgula também funcionam', () => {
  assert.deepEqual(normalizar({ ...base, paginas: 'presente-dia-das-maes-barato, presente-dia-das-maes-para-sogra' }).paginas,
    ['presente-dia-das-maes-barato', 'presente-dia-das-maes-para-sogra']);
});
