import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const services = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/services',
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    order: z.number().int().positive(),
    image: z.string(),
    imageAlt: z.string(),
    imageBrief: z.string(),
    excerpt: z.string(),
    group: z.string(),
  }),
});

export const collections = { services };
