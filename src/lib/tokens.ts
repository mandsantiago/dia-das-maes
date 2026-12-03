import { ANO, DATA_LONGA } from '../config/site';

/**
 * Troca {ano} e {data} pelos valores do próximo Dia das Mães em todos os textos do frontmatter.
 * Assim a virada de ano é automática (spec §5.6).
 */
export function comTokens<T>(valor: T): T {
  if (typeof valor === 'string') return valor.replaceAll('{ano}', String(ANO)).replaceAll('{data}', DATA_LONGA) as T;
  if (Array.isArray(valor)) return valor.map(comTokens) as T;
  if (valor && typeof valor === 'object' && !(valor instanceof Date)) {
    return Object.fromEntries(Object.entries(valor).map(([k, v]) => [k, comTokens(v)])) as T;
  }
  return valor;
}
