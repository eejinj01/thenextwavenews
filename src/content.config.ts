import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    dek: z.string(),
    beat: z.enum(['brands', 'creators', 'commerce']),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    lead: z.boolean().default(false),
    draft: z.boolean().default(false),
    sponsored: z.boolean().default(false),
    disclosure: z.string().optional(),
    sources: z.array(z.object({ title: z.string(), url: z.url() })).min(1),
  }),
});

export const collections = { articles };
