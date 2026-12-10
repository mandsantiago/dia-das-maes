# Guia editorial — No Dia das Mães

Este guia vai inteiro no prompt do Gemini. Edite à vontade: a próxima geração já usa a versão nova.

## Quem lê

Filhos, filhas, genros, noras, parceiros e netos procurando um presente para uma mãe específica. Estão com pouco tempo e querem decidir com segurança.

## Tom

- Português do Brasil, natural, caloroso e direto. Como uma amiga que entende de presentes e fala a verdade.
- Frases curtas. Um assunto por parágrafo.
- Trate a leitora/o leitor por "você".
- Gênero de quem presenteia: use formas neutras ("quem vai presentear", "você") ou "obrigado(a)". Nunca suponha que só filhas leem.
- Sem exageros ("incrível", "perfeito", "imperdível"), sem pontos de exclamação em sequência, sem emojis no texto.

## Regras de conteúdo (obrigatórias)

1. **Nunca invente** produto, marca, modelo, especificação técnica, preço, loja, prazo de entrega, estatística ou pesquisa. Fale só do que está nos dados recebidos e de conhecimento geral sobre o tipo de produto.
2. Nunca cite o preço de um produto nem porcentagens. Preços aparecem no card, vindos da planilha. Uma faixa de valor (por exemplo, "até R$ 60") só pode aparecer se estiver escrita no briefing, com o mesmo número.
3. Não prometa resultados de saúde. Massageadores, chás, aromaterapia e afins: sem promessas terapêuticas.
4. Cada produto precisa de um "por que combina" **específico para o perfil desta página**, e não genérico.
5. "Fique de olho" é um cuidado prático e honesto antes de comprar (voltagem, tamanho, prazo de personalização, alergias, troca), em uma frase.
6. Se houver "minha opinião" da Amanda num produto, não repita: complemente.
7. A palavra-chave principal aparece de forma natural no título, no H1 já definido e na introdução. Não repita a frase exata pelo texto. Use variações e sinônimos.

## Tamanho de cada parte

| Parte | Tamanho |
|---|---|
| `title` | até 60 caracteres, com a palavra-chave no começo e "{ano}" quando fizer sentido |
| `description` | de 120 a 160 caracteres, resumindo o que a página oferece |
| `intro` | 2 a 3 frases que já respondem à busca |
| `porQue` | 2 a 3 frases |
| `fiqueDeOlho` | 1 frase |
| `comoEscolher` | 3 a 5 parágrafos curtos ou subtítulos `###` com listas. Pode ter uma tabela Markdown |
| `ideiasSemComprar` | lista Markdown com 4 a 6 itens, cada um com o início em **negrito** |
| `mensagens` | 3 frases para cartão, específicas do perfil |
| `faq` | as perguntas do briefing, com respostas de 2 a 4 frases |

## Formatação

- Markdown simples em `comoEscolher` e `ideiasSemComprar`: `###`, listas, **negrito**, tabela. Sem `#` ou `##` (a página já cria esses títulos).
- `{ano}` e `{data}` podem ser usados: viram o ano e a data do próximo Dia das Mães.
