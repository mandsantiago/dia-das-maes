// Geradores de dados estruturados (JSON-LD). Funções puras: recebem dados, devolvem objetos.

const abs = (site, path) => new URL(path, site).href;

export function websiteLd({ site, nome }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: nome,
    url: abs(site, '/'),
    inLanguage: 'pt-BR',
  };
}

export function organizationLd({ site, nome, logo }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: nome,
    url: abs(site, '/'),
    logo: abs(site, logo),
  };
}

/** itens: [{ nome, path }] — o último é a página atual */
export function breadcrumbLd({ site, itens }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: itens.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.nome,
      item: abs(site, it.path),
    })),
  };
}

export function articleLd({ site, path, titulo, descricao, imagem, autora, publicadoEm, atualizadoEm, nomeSite }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: titulo,
    description: descricao,
    image: imagem ? [abs(site, imagem)] : undefined,
    mainEntityOfPage: abs(site, path),
    inLanguage: 'pt-BR',
    datePublished: publicadoEm,
    dateModified: atualizadoEm ?? publicadoEm,
    author: { '@type': 'Person', name: autora.nome, url: abs(site, autora.url) },
    publisher: { '@type': 'Organization', name: nomeSite, url: abs(site, '/') },
  };
}

/** perguntas: [{ q, a }] — respostas em texto simples */
export function faqLd(perguntas) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: perguntas.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1') },
    })),
  };
}
