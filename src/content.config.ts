/* Coleções de conteúdo (https://docs.astro.build/en/guides/content-collections/).
   blog: cada arquivo .md em src/content/blog vira um post em /blog/<nome-do-arquivo>.
   O frontmatter (o bloco --- no topo do .md) é conferido por este schema: se
   faltar um campo obrigatório, o build avisa qual e em que arquivo. */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /* vira a meta description e o texto do card no WhatsApp/LinkedIn: ~150 caracteres */
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      /* rascunho: aparece no `npm run dev`, mas não vai pro site publicado */
      draft: z.boolean().default(false),
      /* imagem de capa (opcional): topo do post e compartilhamento */
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

export const collections = { blog };
