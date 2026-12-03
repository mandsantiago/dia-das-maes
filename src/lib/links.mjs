// Links no estilo Markdown dentro de textos curtos do frontmatter: [texto](url)
// Todo o resto do texto é escapado, então nenhum outro HTML passa.

const escapar = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const CLASSE = 'font-medium text-rose-600 underline decoration-rose-200 underline-offset-2 hover:decoration-rose-500';

/** Converte [texto](url) em <a>. Links internos começam com "/"; externos abrem em nova aba. */
export function comLinks(texto = '') {
  return escapar(texto).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, rotulo, url) => {
    const interno = url.startsWith('/') || url.startsWith('#');
    const externoSeguro = /^https:\/\//.test(url);
    if (!interno && !externoSeguro) return rotulo; // ignora javascript:, http: etc.
    const extra = interno ? '' : ' target="_blank" rel="noopener"';
    return `<a href="${url}" class="${CLASSE}"${extra}>${rotulo}</a>`;
  });
}
