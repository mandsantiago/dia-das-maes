import { getCollection, type CollectionEntry } from 'astro:content';
import { GRUPOS } from '../config/site';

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

/** Páginas de presente publicadas, agrupadas na ordem de GRUPOS (sem a home). Usado no menu, na home e no rodapé. */
export async function presentesPorGrupo() {
  const publicadas = (await presentesPublicados()).filter((p) => p.id !== 'inicio' && p.data.grupo !== 'base');
  return (Object.keys(GRUPOS) as (keyof typeof GRUPOS)[])
    .map((g) => ({ id: g, nome: GRUPOS[g], paginas: publicadas.filter((p) => p.data.grupo === g) }))
    .filter((g) => g.paginas.length > 0);
}
