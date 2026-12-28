import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    field: z.string(),
    role: z.string(),
    stack: z.string(),
    summary: z.string(),
    flow: z.array(z.string()).optional(),
    media: z.array(z.object({ file: z.string(), alt: z.string() })).default([]),
  }),
});
export const collections = { work };
