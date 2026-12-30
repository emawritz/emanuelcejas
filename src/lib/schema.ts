import type { Dict, Locale } from "../i18n/dictionary";

export const SITE = "https://emanuelcejas.vercel.app";
export const EMAIL = "emanuel.cejas.ar@gmail.com";

// Stable @id anchors — let AI/search engines merge every mention into one entity.
const PERSON_ID = `${SITE}/#person`;
const WEBSITE_ID = `${SITE}/#website`;
const SERVICE_ID = `${SITE}/#service`;

const KNOWS_ABOUT = [
  "Software Engineering",
  "AI Agents",
  "Multi-agent orchestration",
  "Claude API",
  "Anthropic",
  "Model Context Protocol",
  "RAG",
  "pgvector",
  "Vertical SaaS",
  "TypeScript",
  "NestJS",
  "SvelteKit",
  "Angular",
  "Astro",
  "Rust",
  "Tauri",
  "PostgreSQL",
  "LiveKit",
  "Node.js",
  "Next.js",
  "Firestore",
  "Docker",
  "ARCA e-invoicing (formerly AFIP)",
];

const person = (locale: Locale) => ({
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Emanuel Cejas",
  givenName: "Emanuel",
  familyName: "Cejas",
  url: SITE,
  image: {
    "@type": "ImageObject",
    url: `${SITE}/portrait-800.jpg`,
    width: 615,
    height: 800,
  },
  jobTitle: "Senior Product Engineer",
  email: `mailto:${EMAIL}`,
  description:
    locale === "es"
      ? "Senior Product Engineer construyendo SaaS verticales y agentes IA, end-to-end. 6 años construyendo software, 8 productos SaaS, 9 clientes pagos en producción."
      : "Senior Product Engineer building vertical SaaS and AI agents, end-to-end. 6 years building software, 8 SaaS products, 9 paying customers in production.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Buenos Aires",
    addressCountry: "AR",
  },
  nationality: { "@type": "Country", name: "Argentina" },
  knowsLanguage: ["es-AR", "en-US"],
  knowsAbout: KNOWS_ABOUT,
  hasOccupation: {
    "@type": "Occupation",
    name: "Senior Product Engineer",
    occupationalCategory: "15-1252.00", // O*NET: Software Developers
    skills: KNOWS_ABOUT.join(", "),
    occupationLocation: { "@type": "City", name: "Buenos Aires" },
  },
  sameAs: [
    "https://github.com/emawritz",
    "https://www.linkedin.com/in/emanuel-cejas/",
    "https://x.com/emaacejas97",
    "https://duvaltech.com.ar",
  ],
  worksFor: [
    { "@type": "Organization", name: "UMA Health" },
    { "@type": "Organization", name: "Duvaltech", url: "https://duvaltech.com.ar" },
  ],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Abierta Interamericana (UAI)" },
  award: [
    "Top 200 of ~3,000 applicants — Kaszek × Anthropic AI-native LATAM Hackathon 2026",
    "LocalCenter — 9 paying customers, 1+ year in production, built solo",
  ],
  seeks: {
    "@type": "Demand",
    name:
      locale === "es"
        ? "Senior / founding Product Engineer — USD remoto, async-first"
        : "Senior / founding Product Engineer — USD remote, async-first",
  },
});

const website = (locale: Locale) => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE,
  name: "Emanuel Cejas — Senior Product Engineer",
  description:
    locale === "es"
      ? "Senior Product Engineer LATAM construyendo SaaS verticales y agentes IA end-to-end. USD remoto, async-first."
      : "LATAM Senior Product Engineer building vertical SaaS and AI agents end-to-end. USD remote, async-first.",
  inLanguage: ["es-AR", "en-US"],
  publisher: { "@id": PERSON_ID },
  author: { "@id": PERSON_ID },
});

/** Engagement models as an offer catalog — what an AI agent reads when a user
 *  asks "who can build my AI product". Prices are quoted per scope, so no
 *  `price` field: adding a fake one is worse than omitting it.
 *
 *  `Service`, not `ProfessionalService`: the latter is a LocalBusiness subtype,
 *  which makes Google expect a storefront address + a "$$"-format priceRange.
 *  This is remote-only work, so Service is the honest type. */
const service = (locale: Locale, dict: Dict) => ({
  "@type": "Service",
  "@id": SERVICE_ID,
  name:
    locale === "es"
      ? "Desarrollo de producto end-to-end — Emanuel Cejas"
      : "End-to-end product engineering — Emanuel Cejas",
  provider: { "@id": PERSON_ID },
  url: `${SITE}${locale === "es" ? "/#engagement" : "/en/#engagement"}`,
  areaServed: [
    { "@type": "Country", name: "Argentina" },
    { "@type": "Place", name: "LATAM" },
    { "@type": "Country", name: "United States" },
    { "@type": "Place", name: "European Union" },
  ],
  availableLanguage: ["es-AR", "en-US"],
  serviceType: "Product engineering",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: locale === "es" ? "Formas de trabajar" : "Ways to work together",
    itemListElement: dict.engagement.models.map((m, i) => ({
      "@type": "Offer",
      position: i + 1,
      itemOffered: {
        "@type": "Service",
        name: m.title,
        description: `${m.pitch} ${m.ideal}`,
      },
      priceCurrency: "USD",
    })),
  },
});

const faqPage = (locale: Locale, dict: Dict) => ({
  "@type": "FAQPage",
  "@id": `${SITE}${locale === "es" ? "/" : "/en/"}#faq`,
  inLanguage: locale === "es" ? "es-AR" : "en-US",
  mainEntity: dict.faq.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
});

/** Home page: single @graph so Person/WebSite/ProfilePage/Service all cross-link. */
export const homeGraph = (locale: Locale, dict: Dict) => {
  const url = locale === "es" ? `${SITE}/` : `${SITE}/en/`;
  const built = new Date().toISOString();
  return {
    "@context": "https://schema.org",
    "@graph": [
      person(locale),
      website(locale),
      {
        "@type": "ProfilePage",
        "@id": `${url}#webpage`,
        url,
        name: dict.meta.title,
        description: dict.meta.description,
        inLanguage: locale === "es" ? "es-AR" : "en-US",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
        about: { "@id": PERSON_ID },
        // Freshness signal — AI engines weight recency heavily.
        dateModified: built,
        // Explicit link so the FAQ isn't a second orphan page node on this URL.
        hasPart: { "@id": `${url}#faq` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE}/og/default.png`,
          width: 1200,
          height: 630,
        },
      },
      service(locale, dict),
      faqPage(locale, dict),
      // Flagship builds as standalone entities AI can cite individually.
      ...dict.work.items.map((item) => {
        const isOpenSource = item.metrics.some((m) => m.value === "MIT");
        return {
          "@type": "SoftwareApplication",
          "@id": `${SITE}/#app-${item.filename}`,
          name: item.name,
          description: item.description,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          author: { "@id": PERSON_ID },
          keywords: item.stack.join(", "),
          ...(item.link ? { url: item.link.href } : {}),
          ...(item.github ? { codeRepository: item.github } : {}),
          // Only the open-source build has a price we can state truthfully.
          // The commercial ones quote per customer, so no `offers`: Search
          // Console will warn "missing field offers" and that's the honest state.
          ...(isOpenSource
            ? {
                license: "https://opensource.org/licenses/MIT",
                offers: {
                  "@type": "Offer",
                  price: 0,
                  priceCurrency: "USD",
                },
              }
            : {}),
        };
      }),
    ],
  };
};

interface ArticleInput {
  title: string;
  description: string;
  published: Date;
  updated?: Date;
  tags: string[];
  slug: string;
}

/** A single article. `author` and `publisher` both resolve to the Person, which
 *  is the E-E-A-T signal that matters: a named human with a track record. */
export const articleGraph = (locale: Locale, a: ArticleInput) => {
  const base = locale === "es" ? "/escribiendo/" : "/en/writing/";
  const url = `${SITE}${base}${a.slug}/`;
  const home = locale === "es" ? `${SITE}/` : `${SITE}/en/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: a.title,
        description: a.description,
        url,
        datePublished: a.published.toISOString(),
        dateModified: (a.updated ?? a.published).toISOString(),
        inLanguage: locale === "es" ? "es-AR" : "en-US",
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        keywords: a.tags.join(", "),
        isPartOf: { "@id": WEBSITE_ID },
        mainEntityOfPage: { "@id": `${url}#webpage` },
        image: {
          "@type": "ImageObject",
          url: `${SITE}/og/default.png`,
          width: 1200,
          height: 630,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: a.title,
        isPartOf: { "@id": WEBSITE_ID },
        primaryImageOfPage: { "@id": `${url}#article` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: locale === "es" ? "Inicio" : "Home",
            item: home,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: locale === "es" ? "Escribiendo" : "Writing",
            item: `${SITE}${base}`,
          },
          { "@type": "ListItem", position: 3, name: a.title, item: url },
        ],
      },
      person(locale),
      website(locale),
    ],
  };
};

/** Writing index — a Blog node listing the posts. */
export const writingIndexGraph = (
  locale: Locale,
  posts: { title: string; description: string; published: Date; slug: string }[]
) => {
  const base = locale === "es" ? "/escribiendo/" : "/en/writing/";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${SITE}${base}#blog`,
        url: `${SITE}${base}`,
        name:
          locale === "es"
            ? "Escribiendo — Emanuel Cejas"
            : "Writing — Emanuel Cejas",
        description:
          locale === "es"
            ? "Notas técnicas sobre agentes IA en producción, costo por unidad y arquitectura de sistemas con LLM."
            : "Technical notes on AI agents in production, unit economics and LLM system architecture.",
        inLanguage: locale === "es" ? "es-AR" : "en-US",
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
        blogPost: posts.map((p) => ({
          "@type": "BlogPosting",
          "@id": `${SITE}${base}${p.slug}/#article`,
          headline: p.title,
          description: p.description,
          datePublished: p.published.toISOString(),
          url: `${SITE}${base}${p.slug}/`,
          author: { "@id": PERSON_ID },
        })),
      },
      person(locale),
      website(locale),
    ],
  };
};

/** Projects index: breadcrumb + collection, both pointing back at the Person. */
export const projectsGraph = (locale: Locale, dict: Dict) => {
  // Trailing slash: must match the <link rel="canonical"> Layout emits.
  const path = locale === "es" ? "/proyectos/" : "/en/projects/";
  const home = locale === "es" ? `${SITE}/` : `${SITE}/en/`;
  const p = dict.projects;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: locale === "es" ? "Inicio" : "Home",
            item: home,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: locale === "es" ? "Proyectos" : "Projects",
            item: `${SITE}${path}`,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${SITE}${path}#webpage`,
        url: `${SITE}${path}`,
        name: p.meta.title,
        description: p.meta.description,
        inLanguage: locale === "es" ? "es-AR" : "en-US",
        isPartOf: { "@id": WEBSITE_ID },
        author: { "@id": PERSON_ID },
        about: { "@id": PERSON_ID },
        dateModified: new Date().toISOString(),
        numberOfItems: p.items.length,
        hasPart: p.items.map((item) => {
          const external = item.links?.[0]?.href;
          return {
            "@type": "CreativeWork",
            name: item.name,
            description: item.tagline,
            // `year` can read "2024 — presente"; schema.org wants ISO. Take the year only.
            ...(item.year.match(/\d{4}/)
              ? { datePublished: item.year.match(/\d{4}/)![0] }
              : {}),
            creator: { "@id": PERSON_ID },
            keywords: item.stack.join(", "),
            // `url` stays on-site (this is where the collection describes it);
            // the live app goes in sameAs so the internal link signal survives.
            url: `${SITE}${path}#${item.slug}`,
            ...(external && external !== "#" ? { sameAs: external } : {}),
          };
        }),
      },
      person(locale),
      // Needed here too: the CollectionPage's isPartOf points at #website,
      // and a dangling @id reference is a broken edge in the entity graph.
      website(locale),
    ],
  };
};
