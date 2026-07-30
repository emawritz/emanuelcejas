import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/** Technical writing. One file per language under es/ and en/, same basename:
 *  the basename IS the slug shared by both locales, so hreflang pairing is
 *  derivable without a mapping table. */
const writing = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    /** Shown in listings and as the meta description. Keep ≤ 160 chars. */
    description: z.string().max(160),
    /** H1 override when the title is too long for a headline. */
    headline: z.string().optional(),
    /** <title> override. Keep ≤ 60 chars — `title` is usually too long for a SERP. */
    seoTitle: z.string().max(60).optional(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Reading label, e.g. "8 min". */
    readingTime: z.string(),
    /** Topic tags — become schema.org keywords. */
    tags: z.array(z.string()).default([]),
    /** The one measured number this piece is built on. Shown in listings. */
    proof: z.string().optional(),
    /** Drafts never build. Flip to false to publish. */
    draft: z.boolean().default(true),
  }),
});

export const collections = { writing };
