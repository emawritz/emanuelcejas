/**
 * Per-page OG images (1200x630) for notes and section pages.
 * Same look as public/og/default.png, text instead of portrait.
 * Run: node scripts/generate-og.mjs
 */
import sharp from "sharp";
import { readdir, readFile, mkdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "public", "og");
await mkdir(OUT, { recursive: true });

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Greedy wrap by character budget — good enough for SF at 60px. */
function wrap(text, max) {
  const lines = [];
  let cur = "";
  for (const w of text.split(/\s+/)) {
    if ((cur + " " + w).trim().length > max) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 4);
}

function svg({ eyebrow, title, sub }) {
  const t = wrap(title, 30).map((l, i) =>
    `<text x="60" y="${210 + i * 72}" fill="white" font-family="-apple-system, 'SF Pro Display', sans-serif" font-size="62" font-weight="700" letter-spacing="-2">${esc(l)}</text>`).join("");
  return `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#0a0a0c"/><stop offset="60%" stop-color="#0e1422"/><stop offset="100%" stop-color="#1a2438"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <line x1="60" y1="60" x2="160" y2="60" stroke="#6f93b8" stroke-width="2"/>
  <text x="60" y="100" fill="#6f93b8" font-family="ui-monospace, Menlo, monospace" font-size="15" letter-spacing="3">${esc(eyebrow.toUpperCase())}</text>
  ${t}
  ${sub ? `<text x="60" y="520" fill="rgba(255,255,255,0.6)" font-family="ui-monospace, Menlo, monospace" font-size="20" letter-spacing="1">${esc(sub)}</text>` : ""}
  <line x1="60" y1="550" x2="1140" y2="550" stroke="rgba(255,255,255,0.08)"/>
  <text x="60" y="590" fill="white" font-family="-apple-system, 'SF Pro Display', sans-serif" font-size="22" font-weight="600">Emanuel Cejas</text>
  <text x="1140" y="590" fill="rgba(255,255,255,0.4)" font-family="ui-monospace, Menlo, monospace" font-size="14" letter-spacing="2" text-anchor="end">EMANUELCEJAS.VERCEL.APP</text>
</svg>`;
}

const render = (name, data) =>
  sharp(Buffer.from(svg(data))).png().toFile(join(OUT, `${name}.png`)).then(() => console.log(`✓ og/${name}.png`));

const field = (src, key) => src.match(new RegExp(`^${key}:\\s*"?(.+?)"?\\s*$`, "m"))?.[1];

for (const lang of ["es", "en"]) {
  const dir = join(ROOT, "src", "content", "writing", lang);
  for (const f of await readdir(dir)) {
    if (!f.endsWith(".md")) continue;
    const src = await readFile(join(dir, f), "utf8");
    const title = field(src, "headline") ?? field(src, "title");
    if (!title) { console.warn(`skip ${lang}/${f}: no title`); continue; }
    await render(`${lang}-${f.replace(/\.md$/, "")}`, {
      eyebrow: lang === "es" ? "Nota técnica · medido en producción" : "Technical note · measured in production",
      title,
      sub: field(src, "proof"),
    });
  }
}

await render("es-proyectos", { eyebrow: "Archivo abierto", title: "Lo que construí, y por qué.", sub: "SaaS vertical · agentes IA · herramientas open source" });
await render("en-projects", { eyebrow: "Open archive", title: "What I built, and why.", sub: "Vertical SaaS · AI agents · open-source tools" });
await render("es-escribiendo", { eyebrow: "Notas técnicas", title: "Agentes IA en producción, con números medidos.", sub: "" });
await render("en-writing", { eyebrow: "Technical notes", title: "AI agents in production, with measured numbers.", sub: "" });
