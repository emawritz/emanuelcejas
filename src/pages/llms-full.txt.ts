import summary from "../../public/llms.txt?raw";
import { getCollection } from "astro:content";
import { getDict } from "../i18n/dictionary";
import { SITE } from "../lib/schema";

/** llms.txt + every project's detail + every published note, in one file:
 *  what an agent fetches when it wants the whole site without crawling. */
export async function GET() {
  const { projects } = getDict("en");

  const projectText = projects.items
    .map((p) =>
      [
        `### ${p.name} (${p.year})`,
        `${SITE}/en/projects/#${p.slug}`,
        p.tagline,
        p.highlight && `Highlights: ${p.highlight}`,
        p.stack?.length && `Stack: ${p.stack.join(", ")}`,
        p.why && `Why: ${p.why}`,
        ...(p.decisions ?? []).map((d) => `- Decision — ${d.heading}: ${d.body}`),
        ...(p.lessons ?? []).map((l) => `- Lesson: ${l}`),
      ]
        .filter(Boolean)
        .join("\n"),
    )
    .join("\n\n");

  const notes = (await getCollection("writing", (n) => n.id.startsWith("en/") && !n.data.draft))
    .sort((a, b) => b.data.published.getTime() - a.data.published.getTime())
    .map((n) => `### ${n.data.title}\n${SITE}/en/writing/${n.id.replace(/^en\//, "")}/\n\n${n.body ?? ""}`)
    .join("\n\n---\n\n");

  const body = `${summary.trim()}\n\n# Project details\n\n${projectText}\n\n# Technical notes (full text)\n\n${notes}\n`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
