/**
 * Generate static assets:
 * 1. OG banner (1200x630) → public/og/default.png
 * 2. AVIF + WebP variants of portrait (400/800/1200) → public/portrait-*.{avif,webp}
 *
 * Run: node scripts/generate-assets.mjs
 */

import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const PUBLIC = join(ROOT, "public");

await mkdir(join(PUBLIC, "og"), { recursive: true });

// ───────────────────────────────────────────────────────────
// 1. OG banner — 1200×630, navy gradient + portrait + text
// ───────────────────────────────────────────────────────────

const ogSvg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a0a0c"/>
      <stop offset="60%" stop-color="#0e1422"/>
      <stop offset="100%" stop-color="#1a2438"/>
    </linearGradient>
    <radialGradient id="glow" cx="80%" cy="50%" r="50%">
      <stop offset="0%" stop-color="rgba(111,147,184,0.18)"/>
      <stop offset="100%" stop-color="rgba(111,147,184,0)"/>
    </radialGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <!-- Top hairline -->
  <line x1="60" y1="60" x2="160" y2="60" stroke="#6f93b8" stroke-width="2"/>

  <!-- Eyebrow -->
  <text x="60" y="100" fill="#6f93b8" font-family="ui-monospace, Menlo, monospace" font-size="14" font-weight="500" letter-spacing="3" text-anchor="start">
    SENIOR PRODUCT ENGINEER · LATAM
  </text>

  <!-- Name -->
  <text x="60" y="240" fill="white" font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif" font-size="96" font-weight="700" letter-spacing="-3">
    Emanuel Cejas
  </text>

  <!-- Statement -->
  <text x="60" y="320" fill="white" font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif" font-size="38" font-weight="400" letter-spacing="-0.5">
    Construyo productos end-to-end.
  </text>
  <text x="60" y="372" fill="rgba(255,255,255,0.55)" font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif" font-size="38" font-weight="400" letter-spacing="-0.5">
    De idea a clientes pagando.
  </text>

  <!-- Bottom strip -->
  <line x1="60" y1="510" x2="1140" y2="510" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>

  <text x="60" y="555" fill="rgba(255,255,255,0.55)" font-family="ui-monospace, Menlo, monospace" font-size="15" font-weight="500" letter-spacing="2">
    TYPESCRIPT · NESTJS · SVELTE · CLAUDE · RUST + TAURI
  </text>

  <text x="60" y="585" fill="#ffd60a" font-family="ui-monospace, Menlo, monospace" font-size="14" font-weight="600" letter-spacing="2">
    ★ TOP 200 / 3000 BUILDERS — KASZEK × ANTHROPIC 2026
  </text>

  <!-- Right side: monogram with green dot -->
  <g transform="translate(1010, 510)">
    <circle cx="0" cy="0" r="4" fill="#30d158"/>
    <text x="14" y="5" fill="rgba(255,255,255,0.65)" font-family="ui-monospace, Menlo, monospace" font-size="14" letter-spacing="2">
      DISPONIBLE
    </text>
  </g>
  <text x="1010" y="585" fill="rgba(255,255,255,0.4)" font-family="ui-monospace, Menlo, monospace" font-size="13" letter-spacing="2">
    EMANUELCEJAS.VERCEL.APP
  </text>
</svg>
`;

// Compose: SVG background + portrait on the right
const portrait400 = await sharp(join(PUBLIC, "portrait-800.jpg"))
  .resize(380, 480, { fit: "cover", position: "top" })
  .toBuffer();

await sharp(Buffer.from(ogSvg))
  .composite([
    {
      input: portrait400,
      top: 80,
      left: 760,
    },
  ])
  .png({ quality: 92 })
  .toFile(join(PUBLIC, "og", "default.png"));

console.log("✓ public/og/default.png (1200×630)");

// ───────────────────────────────────────────────────────────
// 2. Portrait variants — AVIF + WebP for 400/800/1200
// ───────────────────────────────────────────────────────────

const sizes = [160, 400, 800, 1200];

for (const size of sizes) {
  const src = join(PUBLIC, `portrait-${size}.jpg`);

  await sharp(src).webp({ quality: 85, effort: 6 }).toFile(
    join(PUBLIC, `portrait-${size}.webp`)
  );
  console.log(`✓ public/portrait-${size}.webp`);

  await sharp(src)
    .avif({ quality: 70, effort: 6 })
    .toFile(join(PUBLIC, `portrait-${size}.avif`));
  console.log(`✓ public/portrait-${size}.avif`);
}

console.log("\nDone.");
