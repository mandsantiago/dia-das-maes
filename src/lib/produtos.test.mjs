import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizar, faixaDePreco } from './produtos.mjs';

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
