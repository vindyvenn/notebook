import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.string(),
    date: z.string(),
    dateLabel: z.string(),
    read: z.string(),
    cover: z.string().optional().default(''),
    coverAlt: z.string().optional().default(''),
    caption: z.string().optional().default(''),
    excerpt: z.string(),
    tags: z.array(z.string()),
  }),
});

export const collections = { posts };
