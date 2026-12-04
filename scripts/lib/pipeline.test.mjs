import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gerarPagina, produtosDaPagina } from './pipeline.mjs';

const produtos = ['a', 'b', 'c'].map((id) => ({ id, nome: `Produto ${id}`, paginas: ['pag'], lojas: [{ loja: 'Amazon', url: 'https://x' }], minhaOpiniao: null }));
const briefing = {
  slug: 'pag', nome_curto: 'Para a sogra', palavra_chave: 'presente para sogra', grupo: 'para-quem', variacoes: '',
  perfil_leitora: 'Genros e noras', angulo_unico: 'Equilíbrio entre carinho e respeito', perguntas: ['Vale dar presente para a sogra?'], relacionadas: ['outra'],
};
const resposta = (extra = {}) => ({
  title: 'Presente para sogra no Dia das Mães {ano}: ideias certeiras',
  h1: 'Presentes para a sogra que agradam sem exagero',
  description: 'Ideias de presente para a sogra no Dia das Mães que equilibram carinho e respeito, com dicas do que evitar e como entregar junto com seu par.',
  intro: 'Acertar no presente da sogra é questão de equilíbrio.',
  escolhasRapidas: [{ id: 'a', rotulo: 'Clássico' }, { id: 'b', rotulo: 'Para relaxar' }, { id: 'c', rotulo: 'Para emocionar' }],
  itens: produtos.map((p) => ({ id: p.id, porQue: `Combina com a rotina dela (${p.id}).`, fiqueDeOlho: 'Confira o prazo de entrega.' })),
  comoEscolher: 'Observe o que ela já usa.',
  ideiasSemComprar: '- **Almoço:** cozinhe para ela.',
  mensagens: ['Obrigado(a) por tudo.', 'Feliz Dia das Mães!', 'Com carinho.'],
  faq: [{ q: 'Vale dar presente para a sogra?', a: 'Sim, é um gesto de carinho.' }],
  ...extra,
});

test('separa produtos com e sem link', () => {
  const r = produtosDaPagina('pag', [...produtos, { id: 'z', paginas: ['pag'], lojas: [] }]);
  assert.equal(r.comLink.length, 3);
  assert.deepEqual(r.semLink.map((p) => p.id), ['z']);
});

test('reprova, manda o motivo na nova tentativa e aprova na segunda', async () => {
  const prompts = [];
  let chamada = 0;
  const gerador = async (prompt) => {
    prompts.push(prompt);
    chamada++;
    return chamada === 1 ? resposta({ intro: 'Em suma, ela merece.' }) : resposta();
  };
  const r = await gerarPagina({ briefing, produtos, paginas: [], guia: 'guia', frasesProibidas: ['em suma'], gerador, hoje: '2026-12-04' });
  assert.equal(r.ok, true);
  assert.equal(r.tentativas, 2);
  assert.match(prompts[1], /frase proibida: "em suma"/);
  assert.equal(r.dados.status, 'rascunho');
  assert.equal(r.dados.publicadoEm, '2026-12-04');
  assert.deepEqual(r.dados.relacionadas, ['outra']);
  assert.match(r.corpo, /^## Como escolher\n\nObserve/);
});

test('desiste após 3 tentativas e devolve os erros', async () => {
  const gerador = async () => resposta({ itens: [] });
  const r = await gerarPagina({ briefing, produtos, paginas: [], guia: '', frasesProibidas: [], gerador, hoje: '2026-12-04' });
  assert.equal(r.ok, false);
  assert.ok(r.erros.length > 0);
});

test('regenerar página existente mantém a data de publicação e marca atualização', async () => {
  const paginas = [{ id: 'pag', publicadoEm: '2026-12-01', status: 'aprovado' }];
  const r = await gerarPagina({ briefing, produtos, paginas, guia: '', frasesProibidas: [], gerador: async () => resposta(), hoje: '2026-12-04' });
  assert.equal(r.dados.publicadoEm, '2026-12-01');
  assert.equal(r.dados.atualizadoEm, '2026-12-04');
});
