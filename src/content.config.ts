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
    // Fotos extras, exibidas como galeria ao lado do texto.
    galeria: z.array(z.object({ imagem: z.string(), legenda: z.string().optional() })).default([]),
    // Link de um vídeo do YouTube (opcional), exibido acima do texto.
    video: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Textos das páginas institucionais (um arquivo por página em src/content/paginas/).
// Os campos variam por página; o painel /admin define o formulário de cada uma.
const paginas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paginas' }),
  schema: z.object({ title: z.string() }).passthrough(),
});

export const collections = { noticias, paginas };
