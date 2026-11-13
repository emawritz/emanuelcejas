# emanuelcejas — portfolio personal

Portfolio bilingüe (ES default, EN bajo `/en/`) de Emanuel Cejas, Senior
Product Engineer. En vivo en `https://emanuelcejas.vercel.app`. Sirve para la
búsqueda laboral y freelance. Ver el contexto de outreach más abajo.

## Stack y comandos

- Astro 5 (SSG puro) + Tailwind v4 (`@tailwindcss/vite`) + `@astrojs/sitemap` + `@astrojs/rss`.
- **pnpm** (`pnpm-lock.yaml`): `pnpm dev` (localhost:4321) · `pnpm build` · `pnpm preview`.
- Deploy: Vercel, auto-deploy en push a `main` (proyecto `emanuelcejas`).
  Headers de seguridad y `trailingSlash: true` en `vercel.json`.
- Assets: `node scripts/generate-assets.mjs` genera AVIF, WebP y el OG banner
  con sharp, en build y no en runtime. `scripts/generate-linkedin-banner.mjs`
  genera el banner de LinkedIn.

## Estructura

- `src/i18n/dictionary.ts` (~3400 líneas): **todo** el texto ES + EN, tipado
  por la interfaz `Dict`. Es la única fuente de verdad del copy. Un cambio de
  texto se hace en los dos idiomas.
- `src/layouts/Layout.astro`: SEO, hreflang y slots de JSON-LD.
- `src/lib/schema.ts`: grafo JSON-LD unificado (Person, WebSite, FAQPage,
  CollectionPage, BlogPosting).
- `src/components/`: una sección por archivo (Hero, Work, Process, About,
  Contact, Recognition, etc.).
- Páginas: `/` y `/en/`, `/proyectos` y `/en/projects` (catálogo de builds),
  `/escribiendo` y `/en/writing` (notas técnicas), RSS en ambos idiomas.
- `src/content/writing/{es,en}/<slug>.md`: el mismo basename en los dos idiomas
  **es** el slug compartido; así se arma el par hreflang. El schema está en
  `src/content.config.ts`: `description` ≤160, `seoTitle` ≤60, y
  `draft: true` por defecto (para publicar, poner `false`).
- `public/llms.txt` y `robots.txt` (allowlist de crawlers de IA): actualizarlos
  cuando cambien datos del perfil.

## Gotchas

- Los códigos de locale del sitemap (`astro.config.mjs`) tienen que coincidir
  con los `hreflang` de `Layout.astro`. Si no coinciden, Google descarta el par.
- El sitemap excluye `/mockup` y `/draft`.
- Las notas publicadas no pueden llevar notas internas (ya pasó; ver commit `198eeba`).
- Los proyectos con clientes pagos (LocalCenter, balanza-agent) son repos
  privados. No linkear su código.

## Contexto de outreach

La memoria del proyecto (`~/.claude/projects/-Users-macbookpro-dev-emanuelcejas/memory/`)
guarda dos reglas que se aplican al redactar propuestas o perfiles:

- Búsqueda laboral **solo en español**: se descartan ofertas en inglés aunque
  paguen más. El idioma se mide sobre el aviso, sin excepción por región.
- Para elegir qué proyecto citar, leer primero
  `~/Documents/emanuelcejas-outreach/proof-bank.md` y después `MASTER.md`.
  Como máximo dos proyectos por mensaje, del mismo dominio que el aviso.
  Sesión se desarrolla solo en healthtech o IA clínica.

No inventar proyectos, métricas ni clientes. Los números del sitio tienen que
coincidir con `llms.txt`, el README y el dictionary.
