import { getCollection, type CollectionEntry } from 'astro:content';

export type Presente = CollectionEntry<'presentes'>;

/** Em produção, só páginas aprovadas existem. Em `npm run dev`, rascunhos também aparecem. */
export async function presentesVisiveis(): Promise<Presente[]> {
  return getCollection('presentes', ({ data }) => import.meta.env.DEV || data.status === 'aprovado');
}

/** Páginas publicadas (aprovadas), para links internos: nunca linkar rascunho. */
export async function presentesPublicados(): Promise<Presente[]> {
  return getCollection('presentes', ({ data }) => data.status === 'aprovado');
}

export const urlDe = (id: string) => (id === 'inicio' ? '/' : `/${id}/`);
