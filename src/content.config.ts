import { defineCollection, z } from "astro:content";
import { glob, file } from "astro/loaders";
import { CATEGORIES } from "./data/categories";
import { TAGS } from "./data/tags";

const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/data/blog" }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    image: z.string(),
    intro: z.string(),
    date: z.coerce.date(),
    category: z.enum(CATEGORIES),
    tags: z.array(z.enum(TAGS)),
  }),
});

export const collections = { blog };
