import { test } from 'node:test';
import assert from 'node:assert/strict';
import { comLinks } from './links.mjs';

test('link interno', () => {
  assert.match(comLinks('veja [mensagens](/mensagens-dia-das-maes/) aqui'), /<a href="\/mensagens-dia-das-maes\/" class="[^"]+">mensagens<\/a> aqui$/);
});

test('link externo abre em nova aba', () => {
  assert.match(comLinks('[guia](https://exemplo.com/a)'), /target="_blank" rel="noopener">guia<\/a>/);
});

test('escapa HTML e bloqueia protocolos perigosos', () => {
  assert.equal(comLinks('<b>oi</b>'), '&lt;b&gt;oi&lt;/b&gt;');
  assert.equal(comLinks('[x](javascript:alert(1))'), 'x)');
});

test('texto sem link fica igual', () => {
  assert.equal(comLinks('floral, frutado'), 'floral, frutado');
});
