import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Páginas de presente. O frontmatter guarda os blocos estruturados;
 * o corpo em Markdown guarda "Como escolher" e "Ideias que não se compram".
 * O id da entrada (nome do arquivo) é o slug da URL; "inicio" é a home.
 */
const presentes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/presentes' }),
  schema: z.object({
    title: z.string().max(65),
    description: z.string().min(110).max(165),
    h1: z.string(),
    nomeCurto: z.string(),
    palavraChave: z.string(),
    grupo: z.enum(['base', 'preco', 'estilo', 'ocasiao', 'para-quem', 'perfil', 'marca']),
    status: z.enum(['rascunho', 'aprovado']),
    publicadoEm: z.coerce.date(),
    atualizadoEm: z.coerce.date().optional(),
    ogImage: z.string().optional(),
    intro: z.string(),
    escolhasRapidas: z.array(z.object({ id: z.string(), rotulo: z.string() })).max(3).default([]),
    itens: z.array(z.object({ id: z.string(), porQue: z.string(), fiqueDeOlho: z.string().optional() })),
    mensagens: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    relacionadas: z.array(z.string()).default([]),
  }),
});

export const collections = { presentes };
