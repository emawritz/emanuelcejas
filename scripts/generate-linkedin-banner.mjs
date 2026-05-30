/**
 * Generate LinkedIn banner: 1584×396
 * → ~/Downloads/linkedin-banner.png
 *
 * Reservs bottom-left area for the avatar overlay (LinkedIn places it there).
 *
 * Run: node scripts/generate-linkedin-banner.mjs
 */

import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { homedir } from "node:os";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const PUBLIC = join(ROOT, "public");
const OUT = join(homedir(), "Downloads", "linkedin-banner.png");

// LinkedIn banner is 1584×396. The avatar is placed at bottom-left
// roughly at (76, 220) → (380, 396). Avoid critical content there.

const bannerSvg = `
<svg width="1584" height="396" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a0a0c"/>
      <stop offset="55%" stop-color="#0e1422"/>
      <stop offset="100%" stop-color="#1a2438"/>
    </linearGradient>

    <radialGradient id="glow" cx="78%" cy="35%" r="50%">
      <stop offset="0%" stop-color="rgba(111,147,184,0.22)"/>
      <stop offset="100%" stop-color="rgba(111,147,184,0)"/>
    </radialGradient>

    <linearGradient id="hairline" x1="0%" x2="100%" y1="0%" y2="0%">
      <stop offset="0%" stop-color="rgba(111,147,184,0)"/>
      <stop offset="50%" stop-color="rgba(111,147,184,1)"/>
      <stop offset="100%" stop-color="rgba(111,147,184,0)"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="1584" height="396" fill="url(#bg)"/>
  <rect width="1584" height="396" fill="url(#glow)"/>

  <!-- Faint grid lines (right side) -->
  <g stroke="rgba(255,255,255,0.03)" stroke-width="1">
    <line x1="1100" y1="0" x2="1100" y2="396"/>
    <line x1="1300" y1="0" x2="1300" y2="396"/>
    <line x1="900" y1="0" x2="900" y2="396"/>
  </g>

  <!-- Top hairline (right side, away from avatar) -->
  <line x1="500" y1="48" x2="660" y2="48" stroke="#6f93b8" stroke-width="2"/>

  <!-- Eyebrow -->
  <text x="500" y="80" fill="#6f93b8" font-family="ui-monospace, Menlo, monospace" font-size="13" font-weight="600" letter-spacing="3">
    SENIOR PRODUCT ENGINEER · LATAM · USD REMOTO
  </text>

  <!-- Main tagline (large, center-right) -->
  <text x="500" y="170" fill="white" font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif" font-size="56" font-weight="600" letter-spacing="-1.5">
    Construyo SaaS verticales
  </text>
  <text x="500" y="232" fill="white" font-family="-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif" font-size="56" font-weight="600" letter-spacing="-1.5">
    y agentes IA, <tspan fill="rgba(255,255,255,0.5)">end-to-end.</tspan>
  </text>

  <!-- Hairline divider -->
  <line x1="500" y1="280" x2="1450" y2="280" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>

  <!-- URL + achievement strip -->
  <text x="500" y="320" fill="white" font-family="ui-monospace, Menlo, monospace" font-size="18" font-weight="600" letter-spacing="2">
    EMANUELCEJAS.VERCEL.APP
  </text>

  <text x="500" y="358" fill="rgba(255,255,255,0.55)" font-family="ui-monospace, Menlo, monospace" font-size="13" letter-spacing="2">
    11 PROYECTOS · TYPESCRIPT · NESTJS · SVELTE · CLAUDE · RUST
  </text>

  <!-- Right corner: achievement badge -->
  <g transform="translate(1340, 60)">
    <rect x="0" y="0" width="200" height="44" rx="22" fill="rgba(255,214,10,0.10)" stroke="rgba(255,214,10,0.5)" stroke-width="0.5"/>
    <text x="100" y="28" fill="#ffd60a" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="600" letter-spacing="2" text-anchor="middle">
      ★ KASZEK × ANTHROPIC
    </text>
  </g>

  <!-- Right corner: status dot + live -->
  <g transform="translate(1370, 130)">
    <circle cx="6" cy="6" r="4" fill="#30d158"/>
    <text x="18" y="11" fill="rgba(255,255,255,0.7)" font-family="ui-monospace, Menlo, monospace" font-size="12" letter-spacing="2">
      DISPONIBLE
    </text>
  </g>

  <!-- Left side accent (will be partly covered by avatar) -->
  <text x="76" y="50" fill="rgba(255,255,255,0.20)" font-family="ui-monospace, Menlo, monospace" font-size="11" font-weight="500" letter-spacing="3">
    EC · 2026
  </text>
</svg>
`;

await sharp(Buffer.from(bannerSvg))
  .png({ quality: 95 })
  .toFile(OUT);

console.log(`✓ ${OUT}`);
