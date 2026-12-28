// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";

export default defineConfig({
  site: "https://emanuelcejas.vercel.app",
  // Static by default; only src/pages/api/* opts out with prerender = false.
  adapter: vercel(),
  // Origin check rejects same-site POSTs behind Vercel's proxy. The only
  // on-demand route is the public contact form (no session/cookies), so CSRF
  // doesn't apply; it has its own honeypot + validation.
  security: { checkOrigin: false },
  integrations: [
    sitemap({
      // Static CV pages live in public/, outside the page router.
      customPages: [
        "https://emanuelcejas.vercel.app/cv/",
        "https://emanuelcejas.vercel.app/en/cv/",
      ],
      changefreq: "weekly",
      priority: 0.8,
      lastmod: new Date(),
      i18n: {
        defaultLocale: "es",
        // Must match the <link rel="alternate" hreflang> codes in Layout.astro.
        // Disagreeing annotations make Google drop the pair.
        locales: {
          es: "es",
          en: "en",
        },
      },
      filter: (page) =>
        !page.includes("/mockup") && !page.includes("/draft"),
    }),
  ],
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
