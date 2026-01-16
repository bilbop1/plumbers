import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string(),
        author: z.string().default('North Shore Plumbing Team'),
        description: z.string(),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        image: z.string().optional(),
        keywords: z.array(z.string()),
        category: z.string().default('Plumbing Tips'),
    }),
});

export const collections = { blog };
