import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    /** Shown above the title in place of a date: the app the case study is about. */
    project: z.string(),
    title: z.string(),
    description: z.string(),
    /** Position in the list, lowest first. */
    order: z.number(),
    /** Keep the page out of search results. Also exclude it from the sitemap in astro.config.mjs. */
    noindex: z.boolean().default(false),
  }),
});

export const collections = { posts };
