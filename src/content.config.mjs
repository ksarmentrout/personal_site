// Declares the "writing" collection: every Markdown post in src/content/writing/.
// The schema checks each post's frontmatter; a typo fails the build with the
// file name instead of silently breaking a page.
import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

const writing = defineCollection({
  loader: glob({ base: "./src/content/writing", pattern: "*.md" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      draft: z.boolean(),
      path: z.string().startsWith("/writing/"),
      featuredImage: image().optional(),
      tags: z.array(z.string()),
    }),
})

export const collections = { writing }
