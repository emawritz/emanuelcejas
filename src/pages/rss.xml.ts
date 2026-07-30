import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";
import { SITE } from "../lib/schema";

/** Spanish feed (default locale). English lives at /en/rss.xml. */
export async function GET(context: APIContext) {
  const posts = (
    await getCollection("writing", (p) => p.id.startsWith("es/") && !p.data.draft)
  ).sort((a, b) => b.data.published.getTime() - a.data.published.getTime());

  return rss({
    title: "Emanuel Cejas — Notas técnicas",
    description:
      "Notas sobre sistemas con LLM en producción. Cada una sale de un número medido en un producto con usuarios reales.",
    site: context.site ?? SITE,
    trailingSlash: true,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.published,
      link: `/escribiendo/${p.id.replace(/^es\//, "")}/`,
      categories: p.data.tags,
      author: "Emanuel Cejas",
    })),
    customData: "<language>es-AR</language>",
  });
}
