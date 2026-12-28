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
    year: z.string().optional(),
    scale: z.string().optional(),
    ownership: z.string().optional(),
    mockup: z
      .enum(['browser', 'desktop', 'terminal', 'hardware', 'mat'])
      .default('browser'),
    address: z.string().optional(),
    cover: z.string().optional(),
    video: z
      .object({
        src: z.string(),
        poster: z.string(),
        caption: z.string(),
      })
      .optional(),
    repo: z.string().optional(),
    highlights: z.array(z.string()).default([]),
    flow: z.array(z.string()).optional(),
    media: z
      .array(
        z.object({
          file: z.string(),
          alt: z.string(),
          label: z.string().optional(),
        }),
      )
      .default([]),
  }),
});

export const collections = { work };
