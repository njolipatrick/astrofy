import { z, defineCollection } from "astro:content";

const blog = defineCollection({
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    publishedAt: z.coerce.date(),
    // Shown first on the home page.
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog };
