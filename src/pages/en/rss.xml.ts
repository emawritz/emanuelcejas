import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";
import { SITE } from "../../lib/schema";

/** English feed. Spanish (default locale) lives at /rss.xml. */
export async function GET(context: APIContext) {
  const posts = (
    await getCollection("writing", (p) => p.id.startsWith("en/") && !p.data.draft)
  ).sort((a, b) => b.data.published.getTime() - a.data.published.getTime());

  return rss({
    title: "Emanuel Cejas — Technical notes",
    description:
      "Notes on LLM systems in production. Each one comes from a number measured in a product with real users.",
    site: context.site ?? SITE,
    trailingSlash: true,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.published,
      link: `/en/writing/${p.id.replace(/^en\//, "")}/`,
      categories: p.data.tags,
      author: "Emanuel Cejas",
    })),
    customData: "<language>en-US</language>",
  });
}
