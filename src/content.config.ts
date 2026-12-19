import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['tech', 'books']),
    summary: z.string(),
    featured: z.boolean().optional()
  })
});

const books = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/books' }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    status: z.enum(['reading', 'finished']),
    finished: z.coerce.date().optional(),
    rating: z.number().min(1).max(5).optional(),
    progress: z.number().min(0).max(100).optional(),
    coverColor: z.string().default('#b5673f'),
    coverText: z.string().default('#fbf3ea'),
    post: z.string().optional()
  })
});

export const collections = { posts, books };
