/* Funções do blog usadas pelas páginas e pelo sitemap. */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/* Posts visíveis, do mais novo pro mais antigo. Rascunhos só no `npm run dev`. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', (p) => import.meta.env.DEV || !p.data.draft);
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export const postPath = (post: Post) => `/blog/${post.id}`;

/* Data por extenso, ex. "11 de dezembro de 2026". */
export const formatDate = (d: Date) =>
  d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
