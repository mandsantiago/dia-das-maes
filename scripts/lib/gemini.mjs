// Cliente do Gemini com resposta em JSON e novas tentativas em caso de limite de uso.
import { GoogleGenAI } from '@google/genai';

export const MODELO_PADRAO = 'gemini-3.8-flash';

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Cria a função que gera conteúdo. Separada assim para os testes poderem trocar o Gemini por uma simulação.
 * @returns {(prompt: string, esquema: object) => Promise<unknown>}
 */
export function criarGerador({ apiKey = process.env.GEMINI_API_KEY, modelo = process.env.GEMINI_MODEL || MODELO_PADRAO } = {}) {
  if (!apiKey) {
    throw new Error('Falta GEMINI_API_KEY. Crie o arquivo .env na raiz do projeto com a linha: GEMINI_API_KEY=sua-chave');
  }
  const ai = new GoogleGenAI({ apiKey });

  return async function gerar(prompt, esquema) {
    let ultimoErro;
    for (let tentativa = 1; tentativa <= 5; tentativa++) {
      try {
        const resposta = await ai.models.generateContent({
          model: modelo,
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseJsonSchema: esquema,
            temperature: 0.8,
          },
        });
        return JSON.parse(resposta.text);
      } catch (erro) {
        ultimoErro = erro;
        const status = erro?.status ?? erro?.code;
        const temporario = status === 429 || (status >= 500 && status < 600) || erro instanceof SyntaxError;
        if (!temporario || tentativa === 5) break;
        const espera = 2 ** tentativa * 1000;
        console.warn(`  Gemini respondeu ${status ?? 'JSON inválido'}; tentando de novo em ${espera / 1000}s...`);
        await esperar(espera);
      }
    }
    throw ultimoErro;
  };
}
