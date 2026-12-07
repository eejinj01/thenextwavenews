import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Publish times must carry a time and a UTC offset, quoted, e.g. "2026-12-06T23:09:00+09:00".
// A bare date would silently become midnight UTC and show the wrong time.
const stamp = z
  .string({ error: 'Write the time in quotes with an offset, e.g. "2026-12-06T23:09:00+09:00"' })
  .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2})$/, 'Use "YYYY-MM-DDTHH:MM:SS+09:00" (time and offset required)')
  .transform((s) => new Date(s));

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    dek: z.string(),
    beat: z.enum(['brands', 'creators', 'commerce']),
    date: stamp,
    updated: stamp.optional(),
    lead: z.boolean().default(false),
    draft: z.boolean().default(false),
    sponsored: z.boolean().default(false),
    disclosure: z.string().optional(),
    /** Thumbnail / hero image. Required for new articles (see CLAUDE.md "사진·영상 규칙"). */
    image: z
      .object({
        src: z.string(), // local file under /images/news/<slug>/ (preferred) or an https URL
        alt: z.string(),
        credit: z.string(), // e.g. "Photo: CJ Olive Young (press release)"
        creditUrl: z.url().optional(), // the page the image came from
      })
      .optional(),
    sources: z.array(z.object({ title: z.string(), url: z.url() })).min(1),
  }),
});

export const collections = { articles };
