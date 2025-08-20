import { defineCollection, z } from "astro:content";
import { glob, file } from "astro/loaders";
import { CATEGORIES } from "./data/categories";
import { TAGS } from "./data/tags";

const blog = defineCollection({
  loader: glob({ pattern: "*.mdx", base: "./src/data/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      slug: z.string(),
      image: image().optional(),
      intro: z.string(),
      date: z.coerce.date(),
      category: z.enum(CATEGORIES),
      tags: z.array(z.enum(TAGS)),
    }),
});

export const collections = { blog };
