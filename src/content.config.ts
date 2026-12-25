import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const plate = z.object({
  src: z.string().optional(),
  alt: z.string(),
  caption: z.string().optional(),
});

const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    sector: z.string(),
    summary: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    year: z.string().optional(),
    kind: z.enum(['wordpress', 'custom']).default('wordpress'),
    stack: z.array(z.string()).default([]),
    services: z.array(z.string()).default([]),
    url: z.string().url().optional(),
    cover: plate.optional(),
    gallery: z.array(plate).default([]),
    problem: z.string().optional(),
    approach: z.string().optional(),
    outcome: z.string().optional(),
    testimonial: z
      .object({
        quote: z.string(),
        author: z.string(),
        role: z.string().optional(),
      })
      .optional(),
  }),
});

const lab = defineCollection({
  loader: glob({ base: './src/content/lab', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    kicker: z.string(),
    summary: z.string(),
    order: z.number(),
    status: z.enum(['built', 'progress', 'live']),
    statusNote: z.string().optional(),
    placeholder: z.boolean().default(false),
    stack: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    draft: z.boolean().default(false),
    cover: plate.optional(),
    gallery: z.array(plate).default([]),
  }),
});

export const collections = { work, lab };
