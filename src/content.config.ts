import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Cada notícia é um arquivo .md em src/content/noticias/.
// O painel /admin cria e edita esses arquivos pelo navegador.
const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    category: z.string().default('Informativo'),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { noticias };
