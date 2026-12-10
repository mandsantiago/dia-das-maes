import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  validarEstrutura, validarIds, validarNumeros, validarTituloDescricao,
  validarDensidade, validarFrases, validarSimilaridade, validarTudo,
} from './validar.mjs';

const base = () => ({
  title: 'Presente Dia das Mães para sogra: ideias que agradam',
  h1: 'Presentes para a sogra no Dia das Mães',
  description: 'Ideias de presente de Dia das Mães para a sogra que equilibram carinho e respeito, com dicas do que evitar e como entregar junto com seu par.',
  intro: 'Acertar no presente da sogra é questão de equilíbrio.',
  escolhasRapidas: [{ id: 'a', rotulo: 'Clássico' }, { id: 'b', rotulo: 'Para relaxar' }, { id: 'a', rotulo: 'Para emocionar' }],
  itens: [
    { id: 'a', porQue: 'Funciona para quem gosta de plantas.', fiqueDeOlho: 'Confira a entrega.' },
    { id: 'b', porQue: 'Ajuda a descansar no fim do dia.', fiqueDeOlho: 'Veja a voltagem.' },
  ],
  comoEscolher: 'Observe a rotina dela.',
  ideiasSemComprar: '- **Almoço:** cozinhe para ela.',
  mensagens: ['Obrigado(a) por tudo.', 'Feliz dia!', 'Com carinho.'],
  faq: [{ q: 'Vale dar presente para a sogra?', a: 'Sim, é um gesto de carinho.' }],
});

test('página válida passa em tudo', () => {
  const erros = validarTudo(base(), {
    idsEsperados: ['a', 'b'], textoDosDados: '', outras: [], palavraChave: 'presente dia das mães sogra', frasesProibidas: ['em suma'],
  });
  assert.deepEqual(erros, []);
});

test('estrutura: campo faltando', () => {
  const g = base(); delete g.intro;
  assert.match(validarEstrutura(g)[0], /intro/);
});

test('ids: produto de fora, repetido e inventado', () => {
  const g = base();
  g.itens = [g.itens[0], g.itens[0], { id: 'x', porQue: '.', fiqueDeOlho: '.' }];
  const erros = validarIds(g, ['a', 'b']).join(' | ');
  assert.match(erros, /"b" ficou de fora/);
  assert.match(erros, /"a" aparece 2 vezes/);
  assert.match(erros, /inventado.*"x"/);
});

test('números: preço, porcentagem e especificação inventada', () => {
  const g = base();
  g.itens[1].porQue = 'Custa R$ 89 e tem 15 bar de pressão com 1200 W.';
  g.intro = '80% das mães preferem.';
  const erros = validarNumeros(g, 'Cafeteira 1200 W').join(' | ');
  assert.match(erros, /reais/);
  assert.match(erros, /porcentagem/);
  assert.doesNotMatch(erros, /1200/); // 1200 está nos dados
});

test('números: faixa de preço do briefing é permitida', () => {
  const g = base();
  g.intro = 'Separamos ideias de até R$ 60 e algumas abaixo de R$50.';
  assert.deepEqual(validarNumeros(g, 'custam até R$60\nO que dar de presente para mãe de até R$50?'), []);
  g.intro = 'Este custa R$ 89,90.';
  assert.match(validarNumeros(g, 'custam até R$60').join(' | '), /R\$ 89/);
});

test('título e descrição: tamanho e duplicados', () => {
  const g = base(); g.title = 'x'.repeat(61); g.description = 'curta';
  const erros = validarTituloDescricao(g, [{ id: 'outra', title: 'x'.repeat(61), description: 'y' }]).join(' | ');
  assert.match(erros, /61 caracteres/);
  assert.match(erros, /120 a 160/);
  assert.match(erros, /igual ao da página "outra"/);
});

test('densidade: repetição forçada da palavra-chave', () => {
  const g = base(); g.comoEscolher = 'presente para sogra '.repeat(6);
  assert.equal(validarDensidade(g, 'presente para sogra').length, 1);
});

test('frases proibidas', () => {
  const g = base(); g.intro = 'Em suma, ela merece.';
  assert.deepEqual(validarFrases(g, ['em suma']), ['frase proibida: "em suma"']);
});

test('similaridade: página clone é reprovada, página diferente passa', () => {
  const longo = 'Ela merece um dia tranquilo com flores frescas na mesa e um café da manhã caprichado servido na cama. '.repeat(3);
  const g = base(); g.comoEscolher = longo;
  const clone = { id: 'clone', ...base(), comoEscolher: longo };
  const diferente = { id: 'dif', intro: 'Texto sobre tênis de corrida, relógio esportivo e garrafa térmica para treinos ao ar livre.' };
  assert.equal(validarSimilaridade(g, [clone]).length, 1);
  assert.equal(validarSimilaridade(g, [diferente]).length, 0);
});
