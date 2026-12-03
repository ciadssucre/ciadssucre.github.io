import { defineCollection } from 'astro:content';
import { z } from 'astro:schema';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      category: z.string(),
      type: z.enum(['proyecto', 'publicacion', 'campana']).default('proyecto'),
      status: z.enum(['vigente', 'archivo']).default('vigente'),
      year: z.number().optional(),
      location: z.string().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      credit: z.string().optional(),
      gallery: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
          }),
        )
        .default([]),
      featured: z.boolean().default(false),
      order: z.number().default(0),
      externalUrl: z.string().url().optional(),
      externalLabel: z.string().optional(),
    }),
});

export const collections = { projects };
