export type Locale = "es" | "en";

export interface Dict {
  meta: {
    title: string;
    description: string;
  };
  menubar: {
    name: string;
    monogram: string;
    work: string;
    workHref: string;
    writing: string;
    writingHref: string;
    build: string;
    buildHref: string;
    uses: string;
    usesHref: string;
    contact: string;
    contactHref: string;
    cta: string;
    ctaHref: string;
    statusLabel: string;
    timeline: string;
  };
  hero: {
    status: string;
    title: { lead: string; accent: string; tail: string };
    subtitle: string;
    stackLine: string;
    bookCall: string;
    github: string;
    linkedin: string;
    eyebrow: string;
    name: string;
    statement: { lead: string; tail: string };
    proofs: string[];
    scrollCue: string;
    cv: { web: string; webHref: string; pdf: string; pdfHref: string };
  };
  kaszek: {
    badge: string;
    text: { prefix: string; bold: string; tail: string };
    cta: string;
    app: string;
    title: string;
    body: string;
    time: string;
    dismiss: string;
  };
  work: {
    eyebrow: string;
    title: { lead: string; accent: string; tail: string };
    fullRepo: string;
    fullRepoHref: string;
    items: WorkItem[];
  };
  build: {
    eyebrow: string;
    title: { lead: string; accent: string; tail: string };
    note: string;
    groups: { title: string; items: string[] }[];
  };
  contact: {
    eyebrow: string;
    title: { lead: string; accent: string };
    body: string;
    email: string;
    linkedin: string;
    channels: {
      heading: string;
      email: string;
      github: string;
      linkedin: string;
      studio: string;
      location: string;
      locationValue: string;
    };
    thread: {
      status: string;
      incoming: string[];
      outgoing: string[];
      composerPlaceholder: string;
      sendAria: string;
      emailPlaceholder: string;
      sent: string;
      failed: string;
    };
  };
  spotlight: {
    placeholder: string;
    hint: string;
    sections: {
      projects: string;
      links: string;
      actions: string;
    };
    footer: {
      navigate: string;
      open: string;
      close: string;
    };
  };
  numbers: {
    eyebrow: string;
    title: string;
    items: { value: string; label: string }[];
  };
  archive: {
    eyebrow: string;
    title: { lead: string; accent: string; tail: string };
    note: string;
    items: ArchiveItem[];
    cta: { label: string; sub: string; href: string };
  };
  now: {
    eyebrow: string;
    title: string;
    updated: string;
    items: { tag: string; label: string; note: string }[];
  };
  process: {
    eyebrow: string;
    title: { lead: string; accent: string; tail: string };
    items: { num: string; title: string; body: string }[];
  };
  about: {
    eyebrow: string;
    label: string;
    quote: string;
    attribution: string;
    paragraphs: string[];
    sidemeta: { label: string; value: string }[];
    pull: string;
  };
  personal: {
    eyebrow: string;
    portraitAlt: string;
    tagline: string;
    name: string;
    role: string;
    location: string;
    availability: string;
    timezones: string;
  };
  uses: {
    meta: { title: string; description: string };
    eyebrow: string;
    title: { lead: string; accent: string };
    intro: string;
    sections: { key: string; title: string; note?: string; items: { name: string; detail: string }[] }[];
    rules: { title: string; items: string[] };
    updated: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    items: { period: string; role: string; org: string; detail: string }[];
  };
  recognition: {
    eyebrow: string;
    title: string;
    items: {
      year: string;
      org: string;
      title: string;
      detail: string;
      tag: string;
      link?: { label: string; href: string };
    }[];
  };
  engagement: {
    eyebrow: string;
    title: { lead: string; accent: string };
    availability: { status: string; detail: string; nextSlot: string };
    models: {
      tag: string;
      title: string;
      pitch: string;
      ideal: string;
      cta: string;
    }[];
    note: string;
  };
  faq: {
    eyebrow: string;
    title: { lead: string; accent: string };
    items: { q: string; a: string }[];
    dontDo: { title: string; items: string[] };
  };
  projects: {
    meta: { title: string; description: string };
    hero: {
      eyebrow: string;
      title: { lead: string; accent: string };
      intro: string;
      backLink: string;
    };
    sectionHeaders: { why: string; decisions: string; lessons: string };
    categories: ProjectCategory[];
    items: ProjectDetailItem[];
    thinking: {
      eyebrow: string;
      title: { lead: string; accent: string };
      intro: string;
      principles: {
        title: string;
        body: string;
        learnedFrom: string;
      }[];
    };
    footer: { closingLine: string; ctaLabel: string };
    ui: {
      readMore: string;
      readLess: string;
      stackLabel: string;
    };
  };
  dock: {
    label: string;
    items: { label: string; href: string }[];
  };
  footer: {
    left: string;
    right: string;
  };
  windowFile: {
    sesion: string;
    jarvis: string;
    localcenter: string;
  };
}

interface WorkItem {
  index: string;
  tag: string;
  filename: string;
  name: string;
  description: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  link?: { label: string; href: string };
  github?: string;
}

interface ArchiveItem {
  name: string;
  year: string;
  tag: string;
  description: string;
  stack: string[];
  status: string;
  link?: { label: string; href: string };
}

type ProjectSize = "big" | "med" | "small";
type CategoryKey = "saas" | "ai" | "quant" | "rnd";

interface ProjectCategory {
  key: CategoryKey;
  label: string;
  description: string;
  accent: string;   // hex color
  count: string;    // e.g. "03 ITEMS"
}

interface ProjectDetailItem {
  slug: string;
  category: CategoryKey;
  size: ProjectSize;
  year: string;
  statuses: string[];
  name: string;
  tagline: string;
  stack: string[];
  links?: { label: string; href: string }[];
  highlight?: string; // short headline metric for big tiles
  why: string;
  decisions: { heading: string; body: string }[];
  lessons: string[];
}

export const es: Dict = {
  meta: {
    title: "Emanuel Cejas — Senior Product Engineer",
    description:
      "Senior Product Engineer construyendo SaaS verticales y agentes IA, end-to-end. USD remoto. Top 200/3000 builders en el hackathon Kaszek × Anthropic 2026.",
  },
  menubar: {
    name: "Emanuel Cejas",
    monogram: "EC",
    work: "Proyectos",
    workHref: "/proyectos",
    writing: "Notas",
    writingHref: "/escribiendo",
    build: "Stack",
    buildHref: "/#build",
    uses: "Setup",
    usesHref: "/uses",
    contact: "Contacto",
    contactHref: "/#contact",
    cta: "Hablemos",
    ctaHref: "/#contact",
    statusLabel: "Disponible",
    timeline: "TIMELINE",
  },
  hero: {
    status: "Disponible · Async · USD",
    title: {
      lead: "Construyo",
      accent: "SaaS AI-native",
      tail: "end-to-end — no demos.",
    },
    subtitle:
      "Senior Product Engineer construyendo SaaS verticales y agentes IA, end-to-end.",
    stackLine: "TypeScript · NestJS · Svelte · Rust + Tauri.",
    bookCall: "Agendar una llamada",
    github: "Ver código en GitHub",
    linkedin: "LinkedIn",
    eyebrow: "Senior Product Engineer · Kaszek × Anthropic 2026",
    name: "Emanuel.",
    statement: {
      lead: "Construyo productos end-to-end.",
      tail: "De idea a clientes pagando.",
    },
    proofs: ["$0.14 / paciente · costo medido", "Sesión · 5 días", "Kaszek × Anthropic"],
    scrollCue: "Empezá por el trabajo",
    cv: { web: "Ver CV", webHref: "/cv/", pdf: "PDF", pdfHref: "/cv/emanuel-cejas-cv-es.pdf" },
  },
  kaszek: {
    badge: "★ Seleccionado",
    text: {
      prefix: "Seleccionado en el ",
      bold: "Hackathon Kaszek × Anthropic",
      tail: " — 200 builders de ~3,000 aplicantes.",
    },
    cta: "Ver qué construí →",
    app: "Anthropic",
    title: "Hackathon Kaszek × Anthropic",
    body: "Seleccionado entre ~3,000 aplicantes (top 200). Construí Sesión en 5 días.",
    time: "ahora",
    dismiss: "Cerrar notificación",
  },
  work: {
    eyebrow: "Trabajo seleccionado",
    title: {
      lead: "Tres cosas",
      accent: "en producción",
      tail: " con usuarios reales.",
    },
    fullRepo: "Ver cada uno con detalle →",
    fullRepoHref: "/proyectos",
    items: [
      {
        index: "01",
        tag: "AI · HEALTHCARE",
        filename: "sesion.app",
        name: "Sesión",
        description:
          "Los psicólogos no pueden estar disponibles 24/7. Sesión sí. Co-supervisor clínico con Claude Opus 4.6 + Sonnet 4.6, capa Safe-Fail (41 keywords + segundo pase de Opus) y protocolo Fast Lane (<3s en crisis). $0.14 USD por paciente al mes.",
        stack: [
          "Claude Opus + Sonnet",
          "NestJS",
          "SvelteKit",
          "LiveKit",
          "Postgres",
        ],
        metrics: [
          { label: "Costo / paciente", value: "$0.14" },
          { label: "Latencia crisis", value: "< 3 s" },
          { label: "Estado", value: "Demo · hackathon" },
        ],
        link: { label: "Demo", href: "https://app.sesion.com.ar" },
      },
      {
        index: "02",
        tag: "EXPERIMENTO · MULTI-AGENT",
        filename: "jarvis.app",
        name: "JARVIS",
        description:
          "Operar 4 máquinas con agentes Claude Code era una pesadilla de SSH. JARVIS lo convierte en un dashboard nativo. Tauri 2 + Rust + Svelte 5. Real-time, multi-host, vía Tailscale/SSH.",
        stack: ["Tauri 2", "Rust", "Svelte 5", "Tailscale", "MCP"],
        metrics: [
          { label: "Máquinas", value: "4" },
          { label: "Stack", value: "Nativo" },
          { label: "Licencia", value: "MIT" },
        ],
        github: "https://github.com/emawritz/share-sharvis",
      },
      {
        index: "03",
        tag: "VERTICAL SAAS · PROD",
        filename: "localcenter.app",
        name: "LocalCenter",
        description:
          "Vertical SaaS para mayoristas en Argentina. 9 clientes pagos · +1 año en producción · integración ARCA (ex AFIP) completa (WSAA + WSFE). Solo build. Express + Angular 19 + SQL Server. Releases semanales, soporte directo.",
        stack: ["Express", "Angular 19", "SQL Server", "Redis", "Docker"],
        metrics: [
          { label: "Clientes pagos", value: "9" },
          { label: "Tiempo en prod", value: "1+ año" },
          { label: "Estado", value: "En vivo" },
        ],
        link: { label: "localcenter.com.ar", href: "https://localcenter.com.ar" },
      },
    ],
  },
  build: {
    eyebrow: "Lo que uso",
    title: {
      lead: "El stack en producción,",
      accent: "no en el CV.",
      tail: "",
    },
    note: "Las mismas herramientas que los productos arriba. Todo abajo shippeado a producción con usuarios pagos al menos una vez.",
    groups: [
      {
        title: "Frontend",
        items: [
          "TypeScript (strict)",
          "Svelte 5 / SvelteKit",
          "Next.js 15",
          "Angular 17+",
          "Tailwind v4",
        ],
      },
      {
        title: "Backend",
        items: [
          "NestJS",
          "Node.js 22",
          "Postgres + pgvector",
          "SQL Server",
          "Redis + BullMQ",
        ],
      },
      {
        title: "AI / Agents",
        items: [
          "Claude Opus + Sonnet",
          "Orquestación multi-agente",
          "MCP servers",
          "RAG con pgvector",
          "Modelado de costo LLM",
        ],
      },
      {
        title: "Nativo & Infra",
        items: [
          "Rust + Tauri 2",
          "Docker",
          "Linux VPS desde cero",
          "Nginx + Caddy",
          "LiveKit (self-hosted)",
        ],
      },
      {
        title: "Integraciones",
        items: [
          "Facturación electrónica ARCA (ex AFIP)",
          "Mercado Pago + Stripe",
          "WhatsApp (Baileys + WABA)",
          "Hardware industrial (serial)",
          "Tailscale mesh",
        ],
      },
      {
        title: "Cómo trabajo",
        items: [
          "Ownership end-to-end",
          "Async / written-first",
          "Producción sobre demo",
          "Ship semanal, iteración con usuarios",
          "USD remoto",
        ],
      },
    ],
  },
  contact: {
    eyebrow: "Contacto",
    title: {
      lead: "¿Buscando un senior o founding engineer?",
      accent: "Hablemos.",
    },
    body: "Basado en Buenos Aires, async con clientes USD en US y EU. Mejor en sistemas de agentes IA en producción, vertical SaaS, y equipos chicos donde shippear pesa más que el proceso.",
    email: "Escribir email",
    linkedin: "LinkedIn",
    channels: {
      heading: "Canales directos",
      email: "EMAIL",
      github: "GITHUB",
      linkedin: "LINKEDIN",
      studio: "ESTUDIO",
      location: "UBICACIÓN",
      locationValue: "Buenos Aires, Argentina · UTC−3",
    },
    thread: {
      status: "Activo ahora · responde en horas",
      incoming: [
        "Hola Emanuel, estamos buscando un senior engineer fullstack para nuestra startup IA.",
        "Vimos Sesión y JARVIS. ¿Estás disponible para una call esta semana?",
      ],
      outgoing: [
        "Hola, gracias por escribir. Disponible para FT remoto USD.",
        "Decime qué fechas te sirven esta semana y te confirmo.",
      ],
      composerPlaceholder: "Tu mensaje",
      sendAria: "Enviar mensaje",
      emailPlaceholder: "tu@email.com",
      sent: "Enviado. Te respondo a ese correo.",
      failed: "No se pudo enviar. Escribime a emanuel.cejas.ar@gmail.com.",
    },
  },
  spotlight: {
    placeholder: "Buscar en el perfil…",
    hint: "⌘K",
    sections: {
      projects: "Proyectos",
      links: "Enlaces",
      actions: "Acciones rápidas",
    },
    footer: {
      navigate: "navegar",
      open: "abrir",
      close: "cerrar",
    },
  },
  numbers: {
    eyebrow: "En números",
    title: "El track record, sin redondeos.",
    items: [
      { value: "6", label: "años construyendo software" },
      { value: "8", label: "productos SaaS construidos" },
      { value: "9", label: "clientes pagos en LocalCenter" },
    ],
  },
  archive: {
    eyebrow: "Archivo",
    title: {
      lead: "Más cosas",
      accent: "que construí",
      tail: ".",
    },
    note: "Productos shippeados, side projects en producción y experimentos R&D que no entraron arriba.",
    items: [
      {
        name: "BoletoLive",
        year: "2026",
        tag: "TICKETING · PAYMENTS",
        description:
          "Boletería online hecha para un cliente: venta con Mercado Pago, QR en puerta y varias productoras. Sostuvo un evento de 15.000 personas.",
        stack: ["Express", "Angular 16", "PostgreSQL", "Redis + BullMQ", "Mercado Pago"],
        status: "Live",
      },
      {
        name: "escena",
        year: "2026",
        tag: "MARKETPLACE · AI MATCHING",
        description:
          "Marketplace hecho para un cliente para contratar artistas y creadores: búsqueda en lenguaje natural, agenda, contratación y pago con Mercado Pago. Demo desplegada.",
        stack: ["NestJS", "Prisma", "PostgreSQL + pgvector", "React + Vite", "Mercado Pago", "Claude"],
        status: "Cliente privado",
      },
      {
        name: "core-agencia",
        year: "2026",
        tag: "OPERACIONES · MULTI-PAÍS",
        description:
          "Plataforma operativa hecha para una agencia con sociedades en Argentina, México y Estados Unidos: facturación, horas, rentabilidad por cliente y gastos en ARS, MXN y USD. Desplegada, en puesta en marcha.",
        stack: ["NestJS", "React + Vite", "PostgreSQL + RLS", "Drizzle", "Playwright"],
        status: "Cliente privado",
      },
      {
        name: "agentingk",
        year: "2026",
        tag: "WHATSAPP × LLM · MULTI-TENANT",
        description:
          "Sistema multi-tenant de operadores IA conversacionales sobre WhatsApp. Anti-ban, handover humano, failover a WABA oficial.",
        stack: ["Fastify", "Next.js 15", "Baileys", "OpenRouter", "pgvector"],
        status: "Cliente privado",
      },
      {
        name: "marketing-engine",
        year: "2026",
        tag: "AI · MARKETING",
        description:
          "Community manager con IA para profesionales independientes: escribe con la voz del cliente, arma imágenes, hace aprobar por WhatsApp y publica en Instagram. En vivo con clientes pagando.",
        stack: ["Fastify", "Drizzle", "PostgreSQL", "React", "Flutter", "Claude"],
        status: "Live",
      },
      {
        name: "aurus",
        year: "2026",
        tag: "VERTICAL SAAS",
        description:
          "Sistema de gestión vertical con visualización 3D, UX premium y dashboards en tiempo real.",
        stack: ["TypeScript", "Next.js", "Docker"],
        status: "Cliente privado · beta",
      },
      {
        name: "app-crossfit",
        year: "2026",
        tag: "FITNESS · COACHING",
        description:
          "Plataforma de coaching CrossFit con 25+ módulos, 139 ejercicios indexados, nutrición, pagos y analítica.",
        stack: ["TypeScript", "NestJS", "PostgreSQL"],
        status: "Cliente privado",
      },
      {
        name: "localcenter-balanza-agent",
        year: "2026",
        tag: "INDUSTRIAL · NATIVE",
        description:
          "Agente nativo que se comunica con balanzas Kretz por puerto serie, integrado al SaaS LocalCenter para pesaje en vivo.",
        stack: ["Rust", "Tauri 2", "Serial · CMD 1524"],
        status: "Producción",
      },
    ],
    cta: {
      label: "Ver los 23 proyectos con detalle",
      sub: "Por qué los hice, qué decidí, qué aprendí.",
      href: "/proyectos",
    },
  },
  now: {
    eyebrow: "Ahora mismo",
    title: "En qué estoy esta semana.",
    updated: "Actualizado " + new Date().toISOString().slice(0, 10),
    items: [
      {
        tag: "MANTENIENDO",
        label: "LocalCenter en producción",
        note: "9 clientes activos, releases semanales, soporte directo.",
      },
      {
        tag: "BUSCANDO",
        label: "Senior Product Engineer role · USD remoto",
        note: "Disponibilidad inmediata. Async. LATAM/US East/US Pacific.",
      },
      {
        tag: "R&D",
        label: "Patrones de orquestación multi-agente con Claude",
        note: "Aplicando lecciones de Sesión (Opus + Sonnet, Safe-Fail, Fast Lane) a otros verticales.",
      },
      {
        tag: "LEYENDO",
        label: "Anthropic Builder Guide + MCP spec",
        note: "Cómo evoluciona el ecosistema de agentes a producción seria.",
      },
      {
        tag: "CONSTRUYENDO",
        label: "Senior Full Stack en UMA Health",
        note: "Contrato freelance desde julio 2026, sumado a LocalCenter.",
      },
    ],
  },
  process: {
    eyebrow: "Cómo trabajo",
    title: {
      lead: "Producto sobre",
      accent: "proceso.",
      tail: "",
    },
    items: [
      {
        num: "01",
        title: "No hago tickets. Hago productos.",
        body: "Cuando el cliente llama porque algo se rompió a las 11 PM, no necesito pasarle a 'el otro equipo'. Yo soy el otro equipo. Discovery, código, deploy, soporte — todo mismo cerebro.",
      },
      {
        num: "02",
        title: "Si lo importante no está escrito, no pasó.",
        body: "Async-first. Calls solo cuando aporta. Un buen doc vale más que 5 standups por semana. Mi standup es mi commit log.",
      },
      {
        num: "03",
        title: "Demos para inversores. Código para clientes.",
        body: "Los demos impresionan en pitch day. El código mantiene a 9 clientes pagando un año después. Mido latencia, costo, errores reales — no slides.",
      },
      {
        num: "04",
        title: "Lo que no medís, no existe.",
        body: "Sesión cuesta $0.14 USD por paciente porque lo medí, no porque lo estimo. Cada feature de IA tiene su economics validada antes de shippear. Si no podés mostrarme el costo por unidad, no es producción.",
      },
      {
        num: "05",
        title: "Ship cada semana. Sin excusas.",
        body: "Loop corto. Algo cambia en producción cada lunes. Feedback de cliente entra directo al backlog del martes. Si pasaste 3 semanas sin shippear, perdiste el partido.",
      },
      {
        num: "06",
        title: "IA es capa, no UI.",
        body: "Sonnet ejecuta, Opus asesora cuando hay crisis, Safe-Fail layer atrapa lo crítico. Patrones de orquestación, no wrappers de OpenAI. El chatbot es la feature más obvia y la menos diferenciada — la IA tiene que ser infraestructura del producto.",
      },
    ],
  },
  about: {
    eyebrow: "Quién soy",
    label: "ESSAY · ONE PAGE",
    quote: "Para arreglar las cosas, primero hay que desarmarlas.",
    attribution: "— mi abuelo, taller mecánico, 1998",
    paragraphs: [
      "Tenía 11 años y trabajaba con mi abuelo en su taller mecánico. Él me ponía a desarmar todo: motores, carburadores, cajas de cambio. Un día le pregunté: «Abuelo, ¿por qué me hacés desarmar todo?» Me miró y me dijo la frase de arriba. Tardé veinte años en entender qué me estaba enseñando.",
      "El código vino tarde. Recién en 2020, a los 23, agarré JavaScript por mi cuenta. Sin bootcamp ni mentor — solo la misma lógica del taller aplicada a otra cosa: desarmar hasta entender, después armar mejor. En 2024 sumé la carrera de Analista de Sistemas en la UAI, que sigo cursando. Seis años programando todos los días, cinco de ellos cobrando por hacerlo.",
      "Hoy sigo desarmando cosas, pero ahora son ideas. Las desarmo para entender cómo construirlas. Un equipo que quiere meter IA en su producto pero no sabe por dónde, un vertical que nadie atacó todavía, una idea que existe en la cabeza de alguien pero no en producción — todas son piezas que se pueden imaginar, diseñar y armar desde cero. La lógica del taller sigue intacta: si lo entendés, lo podés hacer.",
      "Pasé por empresas. Me enseñaron a hacer tickets, a esperar specs, a delegar deploys. Aprendí el oficio ahí. Después descubrí que me rinde más solo, cerrando el loop entero. Hace 6 años que construyo productos así, end-to-end. LocalCenter, Sesión, JARVIS — no son features que mantengo, son productos que existen porque los pensé, los diseñé y los lancé yo.",
      "Hoy busco un equipo donde eso valga. No quiero ser el ingeniero que recibe tickets. Quiero ser el que cierra el loop: idea, código, deploy, cliente, feedback, iteración. Si tu producto IA necesita salir del laboratorio y empezar a cobrar, probablemente sea el que buscás.",
    ],
    sidemeta: [
      { label: "Año", value: "2026" },
      { label: "Lugar", value: "Buenos Aires" },
      { label: "Edición", value: "v.6.0 — 6 años codeando" },
      { label: "Estado", value: "Disponible" },
    ],
    pull: "Ningún sistema es magia. Todo se puede entender si te tomás el tiempo de desarmarlo.",
  },
  personal: {
    eyebrow: "Sobre mí",
    portraitAlt: "Retrato de Emanuel Cejas",
    tagline: "Buenos Aires · construyendo SaaS verticales y agentes IA.",
    name: "Emanuel Cejas",
    role: "Senior Product Engineer",
    location: "Buenos Aires · UTC−3 · async-first",
    availability: "Disponible esta semana",
    timezones: "Cualquier timezone con overlap async · LATAM, US, EU.",
  },
  uses: {
    meta: {
      title: "Setup · cómo trabajo con IA — Emanuel Cejas",
      description: "Las herramientas reales con las que construyo: Claude Code, Codex, Grok y Orca con equipos de agentes, 4 máquinas, MCP y las reglas que hacen que funcione.",
    },
    eyebrow: "Setup",
    title: { lead: "Cómo trabajo", accent: "con IA." },
    intro: "No uso la IA como autocompletado. Trabajo con equipos de agentes que escriben, revisan y prueban en paralelo, y yo decido qué entra a producción. Esto es lo que uso de verdad, todos los días.",
    sections: [
      {
        key: "agents",
        title: "Agentes y modelos",
        items: [
          { name: "Claude Code", detail: "El centro de todo. Opus para diseñar y revisar, Sonnet para implementar, Haiku para tareas de volumen. Subagentes con rol fijo por proyecto." },
          { name: "OpenAI Codex", detail: "Segundo modelo para revisión cruzada: revisa en modo solo lectura el código que escribió Claude y encuentra lo que el mismo modelo no ve." },
          { name: "Grok", detail: "Investigación y análisis, desde la terminal y conectado a la app de escritorio." },
          { name: "Orca", detail: "Orquesta equipos de agentes en paralelo, cada uno en su worktree y su terminal: producto, front, back, QA, seguridad. Core Agencia se hizo así." },
        ],
      },
      {
        key: "teams",
        title: "Equipos de agentes por proyecto",
        note: "Cada producto tiene su propio equipo, con el mapa del código y las reglas del proyecto ya cargadas.",
        items: [
          { name: "Implementación", detail: "Agentes de backend, frontend, base de datos e integraciones, cada uno con las trampas de su repo documentadas." },
          { name: "Revisión", detail: "Un revisor de código, uno de seguridad y uno que cruza capas (backend, gateway, front) buscando asimetrías." },
          { name: "QA", detail: "Recorridos reales en el navegador con Playwright y verificación contra la base, no solo tests verdes." },
          { name: "Coordinación", detail: "Un orquestador reparte tareas y junta resultados; lo irreversible (commits, deploys, datos de producción) lo decido yo." },
        ],
      },
      {
        key: "mcp",
        title: "MCP y herramientas propias",
        items: [
          { name: "whatsapp-mcp", detail: "Mi servidor MCP: leo mensajes, transcribo audios y analizo imágenes de clientes desde la terminal, con el código al lado." },
          { name: "lightrag-mcp", detail: "Grafo de conocimiento y búsqueda vectorial para darle contexto a los agentes." },
          { name: "JARVIS", detail: "App nativa (Tauri + Rust) para controlar agentes en las 4 máquinas." },
          { name: "MCP de terceros", detail: "Jira, Figma, Playwright y documentación al día (Context7)." },
        ],
      },
      {
        key: "local",
        title: "IA local",
        items: [
          { name: "Whisper (MLX)", detail: "Transcripción de audio en la Mac, sin mandar nada a la nube." },
          { name: "Kokoro", detail: "Voz sintética local para los videos de ReelForge." },
          { name: "CLIP", detail: "Embeddings de imágenes locales para búsqueda visual." },
        ],
      },
      {
        key: "hardware",
        title: "Máquinas",
        note: "Conectadas por Tailscale; cada una hace lo que mejor le sale.",
        items: [
          { name: "ATLAS", detail: "Mac Mini M4 Pro. Orquestador y máquina principal." },
          { name: "NOVA", detail: "Windows, i5 + RTX 3060. Backend Node." },
          { name: "PIXEL", detail: "Pop!_OS, Ryzen + RTX 3070. Frontend y tareas de GPU." },
          { name: "NOMAD", detail: "Laptop Ryzen 7. Móvil y respaldo." },
        ],
      },
      {
        key: "terminal",
        title: "Terminal y editor",
        items: [
          { name: "Ghostty + tmux", detail: "Una grilla de paneles, uno por agente." },
          { name: "zsh + Starship", detail: "Con herramientas en Rust: eza, bat, ripgrep, fd." },
          { name: "VS Code", detail: "Para leer y revisar; la escritura la hacen los agentes." },
          { name: "Homebrew", detail: "Todo el tooling de macOS." },
        ],
      },
    ],
    rules: {
      title: "Las reglas que hacen que funcione",
      items: [
        "Sin un comando que lo reproduzca, un resultado no cuenta.",
        "Un test que pasa no prueba nada hasta verlo fallar.",
        "Los agentes no commitean ni deployan solos: lo irreversible lo decido yo.",
        "Hooks que bloquean saltearse los controles de git.",
        "Cada costo de IA se mide por acción del usuario antes de shippear.",
      ],
    },
    updated: "Actualizado en diciembre de 2026",
  },
  experience: {
    eyebrow: "Experiencia",
    title: "Dónde aprendí el oficio.",
    items: [
      { period: "Jul 2026 — hoy", role: "Senior Full Stack Engineer", org: "UMA Health", detail: "Plataforma de telemedicina: el alta y la habilitación de profesionales, y las herramientas del equipo de Operaciones. NestJS, Firestore, Postgres, Next.js." },
      { period: "Jul 2025 — hoy", role: "Founder & Senior Product Engineer", org: "Duvaltech", detail: "Mi estudio. De acá salieron LocalCenter, Sesión, BoletoLive, Core Agencia y Escena." },
      { period: "Ene 2025 — Dic 2025", role: "Software Engineer", org: "Softtek", detail: "Desarrollo y mantenimiento de la aplicación de Upstream de YPF, en Angular y Node.js." },
      { period: "Nov 2021 — Ene 2025", role: "Full Stack Developer", org: "Soflex", detail: "Creación y mantenimiento de aplicaciones full stack (Angular + Node.js) y su diseño de UX y UI." },
      { period: "2020 — Oct 2021", role: "Developer independiente", org: "PyMEs", detail: "Software a medida: sitios, sistemas de gestión y automatizaciones." },
    ],
  },
  recognition: {
    eyebrow: "Reconocimiento",
    title: "Lo que validó el trabajo.",
    items: [
      {
        year: "2026",
        org: "Kaszek × Anthropic",
        title: "Hackathon AI-native LATAM",
        detail:
          "Seleccionado entre ~3,000 aplicantes. Construí Sesión en 5 días.",
        tag: "BUILDERS · 200/3000",
        link: { label: "Ver Sesión", href: "https://app.sesion.com.ar" },
      },
      {
        year: "2025",
        org: "LocalCenter",
        title: "9 clientes pagos · +1 año en producción",
        detail:
          "Vertical SaaS B2B para mayoristas argentinos. Construido solo, end-to-end. Integración ARCA completa, hosting propio, soporte directo al cliente.",
        tag: "REVENUE · SOLO BUILD",
        link: { label: "Caso de estudio", href: "#work" },
      },
    ],
  },
  engagement: {
    eyebrow: "Cómo trabajamos",
    title: { lead: "Tres formas", accent: "de empezar." },
    availability: {
      status: "Disponible ahora",
      detail: "Tomando contratos USD · FT y freelance",
      nextSlot: "Discovery 30 min · sin compromiso",
    },
    models: [
      {
        tag: "01 · SPRINT",
        title: "Sprint de 2 semanas",
        pitch: "Una idea, un MVP funcional o una feature crítica. Discovery + build + deploy en 10 días hábiles. Sin contrato largo.",
        ideal: "Validar rápido, probar antes de comprometerse a más.",
        cta: "Reservar sprint",
      },
      {
        tag: "02 · RETAINER",
        title: "Retainer mensual",
        pitch: "Soy tu Senior Product Engineer in-house. 4 sprints por mes, cadencia semanal, prioridades flexibles según el negocio.",
        ideal: "Equipos que necesitan velocidad sostenida y owner técnico.",
        cta: "Solicitar retainer",
      },
      {
        tag: "03 · FIXED",
        title: "Producto end-to-end",
        pitch: "De idea a producto en producción. Discovery, arquitectura, build, deploy, 4 semanas de soporte post-launch.",
        ideal: "MVPs de 6-12 semanas con alcance claro y founding team comprometido.",
        cta: "Pedir estimación",
      },
    ],
    note: "Todos los modelos incluyen acceso directo — sin PMs ni intermediarios. Discovery inicial siempre gratis (30 min).",
  },
  faq: {
    eyebrow: "Antes de escribirme",
    title: { lead: "Las preguntas", accent: "que te ahorrás." },
    items: [
      {
        q: "¿Estás disponible ahora?",
        a: "Sí, para trabajo remoto en USD: contrato, freelance o full-time. Async-first, con overlap con LATAM, US East y Europa. Mi CV está en /cv.",
      },
      {
        q: "¿Cuál es tu stack principal?",
        a: "TypeScript de punta a punta: Angular, React y Next.js en el front; Node.js (NestJS, Express, Fastify) en el back; PostgreSQL y SQL Server; Docker en VPS Linux; agentes con Claude.",
      },
      {
        q: "¿Trabajás solo o tenés equipo?",
        a: "Solo. Si el proyecto necesita diseño, QA o un especialista, puedo traer colaboradores con los que ya trabajé. Te lo aclaro upfront en discovery — sin sorpresas.",
      },
      {
        q: "¿En qué timezone trabajás?",
        a: "Buenos Aires (UTC-3). Async-first con clientes en US East, US Pacific y EU. Standup diario por Slack/Linear. Calls en bloques de 1-2h cuando hace falta.",
      },
      {
        q: "¿Hacés mantenimiento post-launch?",
        a: "Sí. Las primeras 4 semanas después de live están cubiertas en el contrato. Después decidimos juntos — retainer mensual, sprints puntuales, o handoff documentado.",
      },
      {
        q: "¿Trabajás con startups pre-seed?",
        a: "Sí, pero con criterio. Necesito claridad de problema y compromiso del founding team. Si todavía estás buscando el problema, lo mejor es arrancar con discovery, no con build.",
      },
      {
        q: "¿Firmás NDA?",
        a: "Sí, antes de discovery. Mandame el tuyo si lo tenés, o adaptamos uno juntos.",
      },
      {
        q: "¿Qué pasa si el proyecto necesita escalar más allá de mí?",
        a: "Te ayudo a contratar y onboardear al próximo engineer. Puedo recomendar gente con la que ya trabajé.",
      },
    ],
    dontDo: {
      title: "Lo que NO hago",
      items: [
        "WordPress, Drupal, stacks no-code",
        "Pixel-pushing sin estrategia de producto",
        "Fixed-bid de +3 meses sin discovery previo",
        "Build sin acceso directo al cliente final",
        "Subcontract para agencias intermediarias",
        "Mockups sin plan de implementación",
      ],
    },
  },
  projects: {
    meta: {
      title: "Proyectos — Emanuel Cejas",
      description:
        "Todo lo que construí en los últimos años, terminado o no. Por qué lo hice, qué decisiones tomé, qué aprendí.",
    },
    hero: {
      eyebrow: "Archivo abierto",
      title: { lead: "Lo que construí,", accent: "y por qué." },
      intro:
        "Esto es todo lo que armé en los últimos años. Algunos shippean. Otros se murieron en el camino. Los dejo igual porque cada uno me enseñó algo. No es portfolio de venta — es cuaderno de trabajo.",
      backLink: "← Volver al sitio",
    },
    sectionHeaders: {
      why: "Por qué lo hice",
      decisions: "Decisiones técnicas",
      lessons: "Lo que aprendí",
    },
    categories: [
      {
        key: "saas",
        label: "Vertical SaaS",
        description:
          "Software a medida para industrias específicas. Build → deploy → soporte directo al cliente.",
        accent: "#6f93b8",
        count: "08 productos",
      },
      {
        key: "ai",
        label: "Sistemas IA / Agentes",
        description:
          "Agentes autónomos que ejecutan trabajo. Orchestration, RAG, multi-agent.",
        accent: "#5ac8fa",
        count: "08 sistemas",
      },
      {
        key: "quant",
        label: "Experimentos de trading",
        description:
          "Experimentos propios midiendo señales en mercados de predicción. Lo que aprendí: medir es más barato que operar.",
        accent: "#ffd60a",
        count: "03 experimentos",
      },
      {
        key: "rnd",
        label: "Herramientas R&D",
        description:
          "Experimentos, design tools, visión computacional. Lo que pruebo cuando no tengo cliente.",
        accent: "#bf95f9",
        count: "04 experimentos",
      },
    ],
    items: [
      {
        slug: "boletolive",
        category: "saas",
        size: "med",
        year: "2026",
        statuses: ["SHIPPED", "REVENUE"],
        name: "BoletoLive",
        tagline:
          "Boletería online para un cliente: venta con Mercado Pago, QR en puerta que rechaza duplicados y panel por productora. Sostuvo un evento de 15.000 personas.",
        highlight: "Evento de 15.000 personas · idempotencia en Postgres · bot de WhatsApp",
        stack: [
          "Express",
          "Angular 16",
          "PostgreSQL",
          "Redis + BullMQ",
          "Mercado Pago",
          "Docker",
        ],
        why:
          "Vender entradas online en Argentina es un problema de picos: no pasa nada durante días y de golpe entran cientos de compras en el minuto que el organizador publica el link. El cliente necesitaba vender sin las comisiones de las plataformas grandes y aguantar ese minuto sin caerse.",
        decisions: [
          {
            heading: "La idempotencia vive en la base, no en la app",
            body:
              "Cuando el comprador toca dos veces pagar o el webhook de Mercado Pago llega duplicado, lo frena un índice único en Postgres con ON CONFLICT. Si el chequeo anti-duplicado vive en el código, dos instancias en paralelo lo esquivan; en la base la restricción es una sola.",
          },
          {
            heading: "Mercado Pago en lugar de Stripe",
            body:
              "El comprador argentino paga con tarjeta local, transferencia o dinero en cuenta de Mercado Pago. Stripe es mejor API y peor conversión: acá gana el medio de pago que la gente ya tiene.",
          },
          {
            heading: "El soporte es un servicio aparte, no un módulo",
            body:
              "El bot de WhatsApp que atiende consultas corre como servicio externo y habla con BoletoLive por API acotada: buscar solicitud, hacer match de usuario, proponer acción, listar pendientes. Nunca escribe directo en la base del producto.",
          },
        ],
        lessons: [
          "En productos con picos, el cuello de botella no es el promedio: es el minuto en que todos entran a la vez. Diseñar para el promedio es diseñar para el día que no importa.",
        ],
      },
      {
        slug: "marketing-engine",
        category: "ai",
        size: "big",
        year: "2026",
        statuses: ["SHIPPED", "REVENUE"],
        name: "marketing-engine",
        tagline:
          "Plataforma que reemplaza al community manager con IA: analiza la marca, genera el contenido visual, publica y aprende. El cliente aprueba desde WhatsApp con un tap.",
        highlight: "Sonnet estrategia + Haiku ejecución · ~$3.60 USD/mes de IA para 20 clientes",
        stack: [
          "Fastify + Drizzle",
          "PostgreSQL + Redis",
          "React",
          "Flutter + Riverpod",
          "Claude Sonnet + Haiku",
          "WhatsApp",
        ],
        why:
          "Coaches, nutricionistas, gastronómicos y emprendedores argentinos necesitan presencia en redes y no pueden pagar un community manager. Tampoco quieren aprender marketing ni abrir otra app. La propuesta es que abran WhatsApp a la mañana, aprueben su post con un tap, y a la noche reciban las métricas.",
        decisions: [
          {
            heading: "WhatsApp como frontend principal, no como notificación",
            body:
              "El 80% del uso diario ocurre sin abrir la app. La app Flutter existe para onboarding y configuración; la operación cotidiana vive donde el cliente ya está. Pedirle a un gastronómico que entre a un dashboard todos los días es pedirle que no use el producto.",
          },
          {
            heading: "IA dual: Sonnet piensa, Haiku ejecuta",
            body:
              "Sonnet define estrategia de contenido, que es baja frecuencia y alto valor. Haiku genera las variantes diarias, que es alto volumen y bajo riesgo. Resultado medido: alrededor de $3.60 USD por mes de inferencia para 20 clientes.",
          },
          {
            heading: "Contexto persistente por cliente",
            body:
              "La IA guarda marca, audiencia, historial y métricas de cada cliente. Sin eso cada generación arranca de cero y el contenido se nota genérico — que es exactamente por lo que nadie paga.",
          },
          {
            heading: "Ecosistema argentino de entrada",
            body:
              "Calendario de feriados locales, pesos, Mercado Pago. Un motor de marketing que sugiere publicar en Thanksgiving no lo usa nadie acá.",
          },
        ],
        lessons: [
          "El costo de IA por cliente decide si el producto puede tener precio de mercado local. A $3.60 por mes para 20 clientes, la inferencia deja de ser la restricción del negocio.",
          "Lo que funciona para 50 nutricionistas mejora el servicio del cliente 51. El efecto de red vive en el contexto acumulado, no en la cantidad de usuarios.",
        ],
      },
      {
        slug: "app-crossfit",
        category: "saas",
        size: "med",
        year: "2026",
        statuses: ["SHIPPED", "REVENUE"],
        name: "app-crossfit",
        tagline:
          "Hecho para un cliente privado. Plataforma de coaching CrossFit con portal de coach y de alumno, generador de WODs, motor de recomendaciones, nutrición, pagos y analítica. 139 ejercicios indexados.",
        highlight: "Monorepo Turborepo · 139 ejercicios · portal doble coach/alumno",
        stack: [
          "Next.js 15 + React 19",
          "NestJS",
          "PostgreSQL 16 + Prisma",
          "Redis 7",
          "Turborepo + pnpm",
          "Docker + Nginx",
        ],
        why:
          "Los coaches de CrossFit arman los WODs en una planilla y los mandan por WhatsApp. El seguimiento de progreso de cada alumno vive en la cabeza del coach. Escala hasta unos veinte alumnos y ahí se rompe.",
        decisions: [
          {
            heading: "Dos portales, no roles sobre la misma interfaz",
            body:
              "El coach y el alumno hacen cosas distintas: uno programa y mide, el otro ejecuta y registra. Una sola interfaz con permisos termina siendo mala para los dos.",
          },
          {
            heading: "Catálogo de ejercicios indexado antes que el generador",
            body:
              "Los 139 ejercicios con sus atributos son la base del motor de recomendaciones. Un generador de WODs sobre un catálogo pobre produce rutinas que el coach corrige a mano, y ahí el producto perdió el sentido.",
          },
          {
            heading: "JWT con blacklist en Redis",
            body:
              "Cuando un alumno deja de pagar hay que cortarle el acceso ya, no cuando expire el token. La blacklist en Redis da revocación inmediata sin consultar la base en cada request.",
          },
          {
            heading: "Monorepo con Turborepo",
            body:
              "El esquema de Prisma y los tipos compartidos viven en paquetes propios. API y web consumen los mismos tipos, así que un cambio de modelo rompe en compilación y no en producción.",
          },
        ],
        lessons: [
          "En productos de coaching, el dato que importa no es el ejercicio: es la progresión del alumno en el tiempo. Modelar eso primero cambió todo el esquema.",
        ],
      },
      {
        slug: "aurus",
        category: "saas",
        size: "small",
        year: "2026",
        statuses: ["WIP"],
        name: "aurus",
        tagline:
          "Hecho para un cliente privado. Sistema de gestión vertical con visualización 3D del espacio y dashboards en tiempo real. En beta cerrada.",
        highlight: "Visualización 3D + dashboards en vivo · beta cerrada",
        stack: ["Next.js 16", "React 19", "Prisma", "PostgreSQL", "Three.js", "Cloudinary", "Tailwind v4"],
        why:
          "Los sistemas de gestión de este vertical muestran el estado en tablas. Pero el operador piensa en el espacio físico, no en filas: quiere ver dónde está cada cosa, no leer una lista ordenada por identificador.",
        decisions: [
          {
            heading: "Visualización 3D como interfaz principal, no como extra",
            body:
              "El 3D no es decoración: es la forma en que el usuario ya entiende su operación. Poner una tabla como pantalla principal y el 3D en una solapa habría sido volver al problema original.",
          },
          {
            heading: "Dashboards en tiempo real",
            body:
              "El estado que se ve tiene que ser el estado que es. En una operación que cambia durante el día, un dashboard que se refresca al recargar la página se vuelve ficción a los diez minutos.",
          },
        ],
        lessons: [
          "Cuando el usuario piensa en el espacio, la tabla es la abstracción equivocada por más completa que sea.",
        ],
      },
      {
        slug: "autopay",
        category: "saas",
        size: "big",
        year: "2026",
        statuses: ["WIP"],
        name: "autopay",
        tagline:
          "Hecho para un cliente privado, en validación. Conciliación automática de cobros por transferencia bancaria. Menos de 1% de costo contra 4–7% que cobran las pasarelas. Multi-tenant, con dashboard y API.",
        highlight: "Monto con centavos únicos · confirma con la plata que entró, no con la foto",
        stack: [
          "Express",
          "Postgres 18",
          "BullMQ + Redis",
          "React",
          "Claude SDK",
          "Docker",
          "argon2 + secretbox",
        ],
        why:
          "Para no perder la comisión de las pasarelas, miles de negocios argentinos cobran por transferencia. Pero cada venta se vuelve un trámite: pasar el CBU, recibir la foto del comprobante por WhatsApp, verificar a mano si el monto está bien, si es de quien dice ser, si no es trucho, si no lo usó antes. Y lo peor: nadie chequea si la plata realmente entró. 50 ventas son 50 verificaciones manuales todos los días.",
        decisions: [
          {
            heading: "Monto único como identificador",
            body:
              "En lugar de leer el comprobante, cada cobro recibe un monto único con centavos irrepetibles. La conciliación deja de depender de una imagen que se puede photoshopear y pasa a depender del movimiento bancario real. El comprobante se vuelve innecesario.",
          },
          {
            heading: "Multi-tenant con RLS desde el día uno",
            body:
              "Auth, sesiones, API keys y aislamiento por tenant en Postgres con row-level security. Meter multi-tenancy después es una migración de datos con downtime; hacerlo primero cuesta una semana.",
          },
          {
            heading: "Cola con BullMQ para todo lo que toca plata",
            body:
              "Ninguna verificación corre en el request. Todo entra a una cola con reintentos. Si el banco o WhatsApp se caen, el cobro no se pierde: queda pendiente y se resuelve cuando vuelven.",
          },
          {
            heading: "Secretos cifrados con secretbox, no en texto plano",
            body:
              "Las credenciales de cada tenant van cifradas en la base. Un dump de la DB no es un incidente de seguridad total. Tests unitarios sobre el módulo de cripto, porque es el que no puede fallar en silencio.",
          },
        ],
        lessons: [
          "Escribí el documento de validación comercial antes de terminar el producto. El objetivo de esta etapa no es vender ni construir más: es aprender si el problema duele lo suficiente como para pagar.",
          "La desconfianza con las pasarelas es un problema de negocio, no técnico. La solución técnica solo importa si resuelve la desconfianza también.",
        ],
      },
      {
        slug: "whatsapp-mcp",
        category: "ai",
        size: "med",
        year: "2026",
        statuses: ["SHIPPED", "LAB"],
        name: "whatsapp-mcp",
        tagline:
          "Servidor MCP que conecta WhatsApp a Claude Code. Leer mensajes, transcribir audios, analizar imágenes — desde la terminal, con el contexto del codebase adentro.",
        highlight: "MCP server · Baileys + SQLite · contexto de código + cliente juntos",
        stack: [
          "MCP SDK",
          "Baileys",
          "better-sqlite3",
          "TypeScript",
          "Express",
        ],
        links: [{ label: "GitHub", href: "https://github.com/emawritz/whatsapp-mcp" }],
        why:
          "El desbloqueo real no es leer mensajes. Es que Claude Code ya conoce tu proyecto — la arquitectura, las decisiones, la deuda — y ahora también sabe qué te acaba de escribir el cliente. Podés pedirle que diagnostique el bug que el cliente describió en WhatsApp sin traducir nada entre las dos ventanas.",
        decisions: [
          {
            heading: "MCP en lugar de un bot más",
            body:
              "Un bot de WhatsApp vive aparte del trabajo. Un servidor MCP vive adentro del agente que ya tiene el contexto del código. Es la diferencia entre otra bandeja de entrada y una herramienta.",
          },
          {
            heading: "Baileys, no la Cloud API oficial",
            body:
              "La sesión personal ve todos los chats reales, no solo los de un número de negocio verificado. Para soporte a clientes propios es lo que hace falta. El costo es que hay que manejar la sesión con cuidado.",
          },
          {
            heading: "SQLite local, nada en la nube",
            body:
              "Los mensajes quedan en la máquina. Es la única opción defendible cuando la herramienta lee conversaciones privadas de clientes.",
          },
        ],
        lessons: [
          "Los servidores MCP son el formato correcto para conectar sistemas al agente que ya tiene tu contexto, en lugar de construir una integración más que vive aislada.",
        ],
      },
      {
        slug: "leadhub",
        category: "ai",
        size: "small",
        year: "2026",
        statuses: ["SHIPPED"],
        name: "LeadHub",
        tagline:
          "Buscás \"ferreterías en Quilmes\" y trae los negocios de Google Maps con email, WhatsApp, CUIT y redes, sin duplicados. Después los filtrás, exportás a CSV o los trabajás en un pipeline tipo CRM. Corre en tu máquina.",
        highlight: "open source · MIT · scraping + enriquecimiento + CRM self-hosted",
        stack: ["TypeScript", "Playwright", "Fastify", "Drizzle", "PostgreSQL", "React"],
        links: [{ label: "GitHub", href: "https://github.com/emawritz/leadhub" }],
        why:
          "Prospectar comercios locales a mano es copiar y pegar de Google Maps a una planilla. Quería una herramienta que busque, complete los datos de contacto visitando la web de cada negocio y deje los leads listos para trabajar.",
        decisions: [
          {
            heading: "Ingesta idempotente",
            body:
              "Cada negocio tiene una clave de deduplicación: volver a correr una búsqueda actualiza los datos, nunca duplica.",
          },
          {
            heading: "Lógica pura separada del I/O",
            body:
              "Deduplicación, validación de CUIT y email, puntaje y exportación viven en un paquete sin I/O, testeado con Vitest. El scraper, la API y la web lo consumen.",
          },
          {
            heading: "OpenStreetMap como fuente alternativa",
            body:
              "Google Maps pone captchas; OpenStreetMap no. Tener dos fuentes evita depender de una sola.",
          },
        ],
        lessons: [
          "El dato que más vale no está en Google Maps sino en la web del negocio: email, CUIT y WhatsApp salen de ahí.",
        ],
      },
      {
        slug: "jobs-pipeline",
        category: "ai",
        size: "big",
        year: "2026",
        statuses: ["SHIPPED", "LAB"],
        name: "jobs-pipeline",
        tagline:
          "Agente local que corre una búsqueda de trabajo senior end-to-end: scrapea 16 fuentes, puntúa con Claude, redacta cover letters, completa formularios de ATS y trackea respuestas y bounces.",
        highlight: "16 fuentes · Sonnet + Haiku · MIT · corre local",
        stack: [
          "TypeScript",
          "Node 22",
          "Playwright",
          "Claude Sonnet + Haiku",
          "cheerio",
          "Google APIs",
        ],
        links: [{ label: "GitHub", href: "https://github.com/emawritz/jobs-pipeline" }],
        why:
          "Una aplicación senior remota, hecha bien, cuesta unos 22 minutos: leer el job description, escribir la cover letter, completar el formulario del ATS, registrarlo. Cincuenta aplicaciones por semana son 18 horas antes de escribir una línea de código real. Si buscaste trabajo más de dos semanas ya sabés cómo termina: cover letters copiadas, follow-ups olvidados, dos tercios de los envíos a inboxes que rebotaron, y aplicar dos veces al mismo puesto sin darte cuenta.",
        decisions: [
          {
            heading: "Corre local, no como servicio",
            body:
              "Los datos son el historial completo de tu búsqueda de trabajo. Nada de eso sale de la máquina. Además evita el problema de los rate limits compartidos y de que un servicio de terceros vea a qué empresas estás aplicando.",
          },
          {
            heading: "Haiku para clasificar, Sonnet para escribir",
            body:
              "Puntuar cientos de avisos es tarea de volumen: va al modelo barato. Redactar una cover letter que alguien va a leer es tarea de calidad: va al mejor. Mismo patrón de routing que uso en producción.",
          },
          {
            heading: "Playwright para los ATS, no APIs",
            body:
              "Los ATS no tienen API pública. Automatizar el formulario real es más frágil pero es lo único que existe. La alternativa era no automatizar el paso que más tiempo come.",
          },
          {
            heading: "Trackear bounces, no solo envíos",
            body:
              "Un envío a un inbox muerto se ve idéntico a un envío exitoso en cualquier planilla. Medir bounces fue lo que reveló que dos tercios del esfuerzo no llegaba a ninguna parte.",
          },
        ],
        lessons: [
          "El agente hace el 80% aburrido para que las horas vayan al 20% que decide: preparar la call, afinar el pitch, escribir el código que cierra el contrato.",
          "Automatizar un proceso propio antes de venderlo a alguien es la forma más rápida de descubrir dónde estaba el trabajo real.",
        ],
      },
      {
        slug: "siena-abastecimiento",
        category: "saas",
        size: "small",
        year: "2026",
        statuses: ["SHIPPED"],
        name: "Siena · Abastecimiento",
        tagline:
          "Proyecto voluntario para ayudar después del terremoto en Venezuela. Reportes de centros de acopio en Venezuela que se publican automáticamente a un canal de WhatsApp de vía única. PWA con login para los responsables, bot para la distribución.",
        highlight: "PWA + canal WhatsApp de vía única · Fastify + SQLite",
        stack: ["Fastify", "SQLite", "Baileys", "PWA", "pino"],
        why:
          "Los responsables de cada centro de acopio necesitaban reportar y los suscriptores necesitaban enterarse, pero nadie iba a instalar una app. WhatsApp ya estaba en todos los teléfonos: el canal de vía única es el medio, no el producto.",
        decisions: [
          {
            heading: "Canal de vía única, no grupo",
            body:
              "Un grupo con cientos de personas se vuelve ruido en un día. El canal deja que solo el sistema publique. Los suscriptores reciben, no discuten.",
          },
          {
            heading: "SQLite en lugar de Postgres",
            body:
              "Un archivo, cero administración, backup con un cp. Para el volumen de este sistema, poner Postgres es infraestructura que alguien va a tener que mantener sin razón.",
          },
          {
            heading: "PWA en lugar de app nativa",
            body:
              "Los responsables entran desde el navegador del teléfono con un login. Sin store, sin instalación, sin proceso de aprobación entre un fix y el usuario.",
          },
        ],
        lessons: [
          "En contextos de conectividad y hardware limitados, el canal que ya usa la gente vence a la interfaz mejor diseñada.",
        ],
      },
      {
        slug: "auditoria-ia-retail",
        category: "ai",
        size: "med",
        year: "2026",
        statuses: ["SHIPPED"],
        name: "Auditoría IA — grupo retail",
        tagline:
          "Paquete de auditoría IA para un grupo retail argentino. Reducir tiempo operativo, escalar e-commerce y desplegar agentes con supervisión humana.",
        highlight: "10 documentos · portfolio de agentes + governance HITL",
        stack: [
          "Typst",
          "Mapeo de procesos",
          "Portfolio de agentes",
          "HITL governance",
          "Modelo de ROI",
        ],
        why:
          "Un grupo retail con muchos locales no necesita que alguien le instale un chatbot. Necesita saber qué procesos consumen tiempo, cuáles se pueden delegar a un agente, cuáles no se pueden delegar nunca, y cómo se supervisa lo que sí. Ese diagnóstico es el trabajo previo a escribir una línea de código.",
        decisions: [
          {
            heading: "Mapa de procesos antes que portfolio de agentes",
            body:
              "Primero se mapea dónde se va el tiempo operativo real. El portfolio de agentes sale de ese mapa, no de una lista de casos de uso genéricos de IA.",
          },
          {
            heading: "Governance de human-in-the-loop como capítulo propio",
            body:
              "Cada agente propuesto viene con su nivel de supervisión definido y quién aprueba qué. Sin eso, el despliegue se frena en la primera decisión incómoda o pasa por arriba de ella.",
          },
          {
            heading: "Modelo de ROI, riesgos y compliance en el mismo paquete",
            body:
              "El entregable incluye ROI, roadmap por fases, riesgos y compliance. Una auditoría que solo dice qué se puede automatizar no es accionable para quien firma.",
          },
        ],
        lessons: [
          "El diagnóstico es un entregable en sí mismo. Cobrar por entender el problema antes de construir hace que la construcción arranque en el lugar correcto.",
        ],
      },
      {
        slug: "btc-signals",
        category: "quant",
        size: "small",
        year: "2026",
        statuses: ["LAB"],
        name: "btc-signals",
        tagline:
          "Investigación de señales sobre BTC: funding rate, perpetuos y spot en velas de 1 hora. Backtest, barrido de parámetros y reporte de equity.",
        highlight: "funding + perp + spot 1h · backtest y sweep en Python",
        stack: ["Python", "pandas", "Parquet", "backtesting propio"],
        why:
          "Antes de poner un bot a operar quería saber si la señal existía. El funding rate de los perpetuos contra el precio spot es la relación más citada y la menos verificada con datos propios. Backtest primero, bot después — o nunca.",
        decisions: [
          {
            heading: "Parquet local en lugar de consultar la API cada vez",
            body:
              "Los datos históricos de funding, perp y spot quedan en Parquet. Un barrido de parámetros que pega a la API es lento, rate-limiteado y no reproducible.",
          },
          {
            heading: "Sweep de parámetros, no un solo backtest",
            body:
              "Un backtest con los parámetros que te gustaron es una anécdota. El barrido muestra si el resultado sobrevive a variaciones o si estabas mirando overfitting.",
          },
        ],
        lessons: [
          "La mayoría de las señales que se comentan como obvias no sobreviven a un barrido de parámetros con datos propios. Medir es más barato que operar.",
        ],
      },
      {
        slug: "reelforge",
        category: "rnd",
        size: "small",
        year: "2026",
        statuses: ["LAB"],
        name: "ReelForge",
        tagline:
          "Experimento personal. Aprende el patrón de diseño de un short de referencia y genera nuevos que replican su estilo. Stack de media local y gratuito, Claude Code como cerebro, render con HyperFrames.",
        highlight: "stack de media 100% local · un short de 30 s en 3 min 16 s en una Mac mini",
        stack: ["Python", "Node", "HyperFrames", "ffmpeg", "Claude Code"],
        links: [{ label: "Ver proyecto", href: "/reelforge" }, { label: "Ver demo (video)", href: "/media/reelforge-gta6.mp4" }, { label: "GitHub", href: "https://github.com/emawritz/reelforge" }],
        why:
          "El formato short tiene un patrón de diseño repetible — ritmo de cortes, tipografía, timing de los textos — y replicarlo a mano es trabajo mecánico. Quería ver si un agente podía extraer ese patrón de un video de referencia y aplicarlo a contenido nuevo.",
        decisions: [
          {
            heading: "Stack de media local y gratuito",
            body:
              "Todo el procesamiento corre en la máquina. Las APIs de video generativo cobran por segundo y no dejan iterar: acá el costo marginal de probar otra variante es cero.",
          },
          {
            heading: "HyperFrames para el render, no edición manual",
            body:
              "El render es código, así que el patrón aprendido se aplica como parámetros en lugar de rehacer el montaje. Un cambio de estilo es un diff, no una sesión de edición.",
          },
        ],
        lessons: [
          "Separar «aprender el patrón» de «renderizar» hace que cada parte se pueda probar sola. Un pipeline que hace las dos cosas juntas no se puede debuggear.",
        ],
      },
      {
        slug: "mini-state-machine",
        category: "rnd",
        size: "small",
        year: "2026",
        statuses: ["SHIPPED"],
        name: "mini-state-machine",
        tagline:
          "Máquina de estados finita, pura y minimalista para TypeScript. Estados y transiciones en un objeto plano, sin dependencias de runtime. Incluye CLI para correr definiciones desde JSON.",
        highlight: "0 dependencias de runtime · send / getState / can / onTransition",
        stack: ["TypeScript", "vitest", "tsx", "CLI"],
        why:
          "Necesitaba una máquina de estados para orquestar un flujo y las opciones eran librerías con más API de la que iba a usar. Cuatro métodos y un hook cubren el caso completo; el resto era peso que alguien iba a tener que entender a las 3 AM.",
        decisions: [
          {
            heading: "Cero dependencias de runtime",
            body:
              "Una máquina de estados es lógica pura. Cualquier dependencia acá es superficie de ataque y de mantenimiento por nada.",
          },
          {
            heading: "Definición como objeto plano, no builder",
            body:
              "Estados y transiciones en un objeto serializable. Eso es lo que permite el CLI: correr una definición desde JSON sin compilar nada.",
          },
        ],
        lessons: [
          "Cuando la librería que existe es diez veces más grande que tu caso de uso, escribir las cincuenta líneas propias suele ser la decisión perezosa correcta.",
        ],
      },
      {
        slug: "sesion",
        category: "saas",
        size: "big",
        year: "2026",
        statuses: ["SHIPPED", "WIP"],
        name: "Sesión",
        tagline:
          "SaaS de gestión para psicólogos independientes. Construido en 5 días durante el hackathon Kaszek × Anthropic 2026.",
        highlight: "200/3000 builders · 5 días · $0.14 por paciente",
        stack: [
          "SvelteKit",
          "NestJS",
          "PostgreSQL",
          "Prisma",
          "Tailwind",
          "Claude Sonnet",
          "Claude Opus",
        ],
        links: [
          { label: "Demo", href: "https://app.sesion.com.ar" },
        ],
        why:
          "Mi terapeuta me contó que pasaba 3 horas por semana cargando turnos, facturas y notas en cuatro herramientas distintas. Vi un vertical maduro sin SaaS argentino decente — los que existen son carísimos o están podridos por dentro. Cuando salió la convocatoria del hackathon Kaszek × Anthropic, fue la excusa: 5 días, deadline real, era ahora o nunca.",
        decisions: [
          {
            heading: "SvelteKit sobre Next",
            body:
              "Necesitaba shippear UI completa en 48 horas sin ceremonias. La curva de Svelte es brutalmente más corta que la de Next + React Server Components. Para un solo dev contra reloj, la decisión era obvia.",
          },
          {
            heading: "PostgreSQL + Prisma",
            body:
              "Ya conozco el stack. No podía permitirme debuggear Mongo aggregations a las 3 AM del día 4. Prisma me dio migrations versionadas y type-safety sin pensar.",
          },
          {
            heading: "Claude Sonnet para ejecutar, Opus para asesorar",
            body:
              "Sonnet genera el resumen automático de sesión post-llamada (~1500 tokens, $0.14 por paciente/mes). Opus solo entra cuando la familia pide informe trimestral o aparece un caso clínicamente complejo. Patrón cheap-by-default, expensive-when-needed.",
          },
          {
            heading: "Auth con magic link, sin OAuth social",
            body:
              "Psicólogos no quieren tracking cross-app de Google/Facebook adentro de la herramienta donde guardan notas clínicas. Email + magic link fue la respuesta correcta aunque agregó fricción al onboarding.",
          },
        ],
        lessons: [
          "Construir solo es 3x más rápido que tener equipo cuando el problema cabe en una cabeza. Comunicación tiene costo no-trivial.",
          "Los hackathons valen: te dan deadline, validación social y un primer cliente (vos mismo) en el mismo plato.",
          "El feature más usado (recordatorio de turno por SMS al paciente) lo agregué la última noche por aburrimiento. Lección: tirá ideas marginales si te quedan 2 horas libres — a veces son las que mueven el producto.",
        ],
      },
      {
        slug: "localcenter",
        category: "saas",
        size: "big",
        year: "2024",
        statuses: ["SHIPPED", "REVENUE"],
        name: "LocalCenter",
        tagline:
          "Vertical SaaS B2B para comerciantes mayoristas en Argentina. 9 clientes pagos, en producción desde mediados de 2025, integración ARCA (ex AFIP) completa (WSAA + WSFE). El 23/12/2026 procesó casi el doble de ventas que una semana normal y 453 comprobantes ARCA en el día.",
        highlight: "9 clientes · en prod desde mediados de 2025 · ARCA WSAA + WSFE",
        stack: [
          "Express",
          "Drizzle",
          "SQL Server",
          "Redis + BullMQ",
          "Angular 19",
          "Next.js 16",
          "Tauri 2 + Rust",
          "ARCA WSAA + WSFE",
        ],
        links: [{ label: "Sitio", href: "https://localcenter.com.ar" }],
        why:
          "Mi viejo tenía un negocio de venta mayorista y todos los sistemas que probó cobraban $200k ARS/mes o estaban podridos por dentro (UI de 2008, sin API, soporte por mail con respuesta de tres días). Le armé el mío. Después le dije «esto se puede vender» — y empezamos a venderlo de boca en boca. Hoy hay 9 clientes pagos y soy el único developer, soporte y customer success del producto.",
        decisions: [
          {
            heading: "SQL Server sobre Postgres",
            body:
              "Los clientes de mi viejo ya usaban Excel + Office y vivían en el ecosistema Microsoft. Reducir fricción cultural era más importante que el «mejor stack». Cuando el cliente necesita un export, sale directo a .xlsx sin convertir nada.",
          },
          {
            heading: "Angular con Material (hoy Angular 19)",
            body:
              "Tenía componentes Angular Material reutilizables de otro proyecto. La velocidad de empezar pesó más que la pureza del framework. En 2 semanas tenía CRUD de productos, clientes, facturas y stock funcionando.",
          },
          {
            heading: "ARCA: cola Redis con retry exponencial",
            body:
              "La integración con ARCA, ex AFIP (WSAA + WSFE) es lo más doloroso del producto. Tickets de acceso que vencen cada 12 horas, rate limits agresivos (3 req/s), errores 8001 sin documentar. Resolución: cola Redis que guarda cada facturación pendiente y reintenta con backoff exponencial. Si ARCA está caído, el cliente factura igual y el sistema sync cuando vuelve.",
          },
          {
            heading: "Hosting propio en VPS argentino",
            body:
              "AWS hubiera sido más caro y más lento para mis clientes. El VPS en Buenos Aires da latencia <30ms para todos. Compliance argentino también es más simple (los datos no salen del país).",
          },
          {
            heading: "Soporte directo, yo atiendo los tickets",
            body:
              "No hay nivel 1 ni chatbot. Saco más insight de una call de 15 minutos con un cliente real que de 100 surveys. El 70% de las features del último año salieron de problemas que vi en soporte.",
          },
        ],
        lessons: [
          "Vender lo que ya construiste es 10x más fácil que vender lo que vas a construir. Tener el primer cliente (mi viejo) cubierto eliminó toda la presión de validation.",
          "Los clientes argentinos quieren WhatsApp, no chat web. Aprendido tras 6 meses de silencio total en mi chat de soporte web — el día que activé WhatsApp Business, recibí 12 mensajes en la primera hora.",
          "Un vertical aburrido (mayoreo de electrónica) con margen alto y churn bajo vence a un vertical sexy (AI startup B2C) con métricas vanity y churn del 8% mensual. Mayoristas no se mudan de sistema fácil.",
        ],
      },
      {
        slug: "jarvis",
        category: "ai",
        size: "med",
        year: "2026",
        statuses: ["LAB"],
        name: "JARVIS",
        tagline:
          "Experimento personal: orquestar agentes Claude Code en mi setup local. Cuatro máquinas, cuatro cuentas, un solo cerebro.",
        highlight: "4 máquinas · ATLAS · NOVA · PIXEL · NOMAD",
        stack: [
          "Tauri 2",
          "Rust",
          "Svelte 5",
          "Bash",
          "tmux",
          "SSH",
          "Tailscale",
          "Claude Code SDK",
          "macOS · Pop!_OS · Windows 11",
        ],
        links: [{ label: "Landing", href: "https://jarvis-490206.web.app/" }, { label: "GitHub", href: "https://github.com/emawritz/share-sharvis" }],
        why:
          "Cuando empecé a usar Claude Code en serio me di cuenta que en un día llenaba el context window de una sola cuenta. La solución obvia (pagar más) no resolvía el cuello de botella real: yo no podía pensar en cuatro problemas simultáneos. JARVIS es el sistema que arma cuatro agentes paralelos, cada uno con su cuenta, atacando partes distintas del mismo problema, y los sincroniza al final de cada ronda.",
        decisions: [
          {
            heading: "Tailscale como mesh VPN",
            body:
              "Las cuatro máquinas viven en redes distintas (casa, oficina, móvil). Setear OpenVPN o WireGuard manual fue lo primero que intenté — perdí 2 días. Tailscale resolvió todo en 15 minutos. Lección: usar la herramienta correcta cuando existe.",
          },
          {
            heading: "tmux como UI",
            body:
              "No quería construir un frontend web cuando una grilla de 4 paneles tmux ya hace el trabajo. Cada panel = una máquina + agente. Status bar tmux muestra carga, latencia y cuenta activa. Sin polish, full information density.",
          },
          {
            heading: "Bash + Node para orquestación",
            body:
              "Python hubiera sido más limpio pero menos portable (NOMAD es Windows con WSL). Bash + node es el mínimo común denominador. Toda la lógica de paralelización vive en ~/jarvis-parallel.sh, 200 líneas de bash que entiendo de memoria.",
          },
          {
            heading: "Roles fijos por máquina",
            body:
              "ATLAS (Mac Mini M4 Pro) = orquestador. NOVA (i5 + RTX 3060, Windows) = backend Node. PIXEL (Ryzen + RTX 3070, Pop!_OS) = frontend + GPU heavy. NOMAD (laptop Ryzen 7) = mobile + respaldo. Cada máquina aporta lo que mejor hace, el orquestador hace match-making.",
          },
        ],
        lessons: [
          "Las herramientas que construís para vos mismo son las que mejor entendés. Si algún día productizo JARVIS, será con conocimiento de uso real, no specs de mercado.",
          "SSH stdin keepalive es un mundo aparte. Aprendí más bash en dos semanas de JARVIS que en cinco años programando. Cuando un sistema falla en silencio, es donde más se aprende.",
          "El context window es un cuello de botella real, no inventado. La gente que use Claude Code 10hrs/día va a llegar a esta conclusión sola. Una versión cleaned-up de JARVIS podría ser producto, pero todavía es muy mío.",
        ],
      },
      {
        slug: "escena",
        category: "saas",
        size: "big",
        year: "2026",
        statuses: ["WIP"],
        name: "Escena",
        tagline:
          "Hecho para un cliente privado. Marketplace para contratar artistas para eventos y creadores de contenido para marcas, en un solo catálogo: búsqueda en lenguaje natural, agenda, contratación, pago con Mercado Pago, chat y reputación. Demo desplegada.",
        highlight: "Matching en lenguaje natural · Mercado Pago marketplace · 20 ADRs",
        stack: ["TypeScript", "NestJS 11", "Prisma", "PostgreSQL 16 + pgvector", "Redis", "React 19 + Vite", "Mercado Pago", "Claude", "Vitest + Testcontainers"],
        links: [],
        why:
          "Contratar un artista o un creador hoy es buscar por Instagram, preguntar disponibilidad por WhatsApp y pagar por transferencia sin garantías. Escena junta las dos puntas: quien contrata describe lo que necesita y recibe perfiles disponibles con el motivo escrito; el talento tiene agenda, cobro y reputación en un solo lugar.",
        decisions: [
          {
            heading: "La base filtra, el modelo explica",
            body:
              "La disponibilidad, el rubro y el presupuesto los filtra PostgreSQL. Claude sólo redacta por qué encaja cada perfil que ya pasó el filtro. En la demo, con la disponibilidad como penalización, el mejor candidato salía primero aunque tuviera la fecha ocupada, y el texto lo justificaba de forma convincente.",
          },
          {
            heading: "Idempotencia de punta a punta",
            body:
              "Clave de idempotencia en la creación de ofertas, en el webhook de Mercado Pago (no sólo en la fila: en los efectos) y en las llamadas salientes de cobro y reembolso. Los estados son transiciones validadas, no listas de valores.",
          },
          {
            heading: "La carrera por una fecha",
            body:
              "Dos ofertas por la misma fecha las resuelve un EXCLUDE USING gist en Postgres. El deadlock entre las dos inserciones se reintenta en la unidad de trabajo y llega al usuario como «esa fecha ya está tomada», no como un 500.",
          },
          {
            heading: "Sin retención de fondos en v1",
            body:
              "El split de Mercado Pago reparte al momento del pago, no retiene hasta el cumplimiento, y retener plata de terceros es actividad regulada. La v1 cobra con split y deja la retención para cuando haya acuerdo comercial.",
          },
          {
            heading: "Presupuesto de IA que corta",
            body:
              "Límite por plan y además un tope global de la plataforma que se lee y corta. Un costo que se registra y nadie mira avisa recién con la factura.",
          },
        ],
        lessons: [
          "Un resultado equivocado con una explicación creíble es peor que un error visible. Lo duro lo decide la base.",
          "Idempotencia de almacenamiento no es idempotencia de proceso: un ON CONFLICT DO UPDATE re-ejecuta los efectos en cada reintento.",
          "Un deadlock intermitente en un test no es un flake: era la carrera real entre dos clientes por la misma fecha.",
        ],
      },
      {
        slug: "core-agencia",
        category: "saas",
        size: "big",
        year: "2026",
        statuses: ["SHIPPED", "WIP"],
        name: "Core Agencia",
        tagline:
          "Hecha para un cliente privado. Plataforma operativa de una agencia con sociedades en Argentina, México y Estados Unidos: cuánto se facturó, en qué se va el tiempo del equipo y qué cliente está en rojo, en ARS, MXN y USD. Desplegada en producción, en puesta en marcha.",
        highlight: "3 países · 3 monedas · PostgreSQL con RLS · e2e con Playwright",
        stack: [
          "TypeScript",
          "Turborepo",
          "NestJS",
          "React 19 + Vite",
          "PostgreSQL 16 + RLS",
          "Drizzle",
          "better-auth",
          "Zod",
          "Playwright",
          "MCP",
          "Coolify",
        ],
        links: [],
        why:
          "La agencia contestaba con planillas sueltas las preguntas que más importan: cuánto se facturó, cuánto cuesta cada cliente en horas y cuál deja de ser rentable. Con tres sociedades y tres monedas, cada número se armaba a mano y nadie lo podía rehacer. Core Agencia no es un CRM ni un gestor de tareas: es el lugar donde esos números salen con un origen que se puede verificar. Pensada para unas 35 personas y 30 clientes.",
        decisions: [
          {
            heading: "Aislamiento en la base, no en el código",
            body:
              "PostgreSQL 16 con Row Level Security. La app se conecta con un rol sin superusuario y sin BYPASSRLS, y un check falla si la conexión apunta a un superusuario: con ese rol, ninguna política filtraría nada. Auditoría, logs de personas y costos son tablas append-only con políticas partidas y revoke de update y delete.",
          },
          {
            heading: "Reglas de negocio sin base ni HTTP",
            body:
              "Monorepo con Turborepo: UI en React 19 + Vite, API en NestJS, worker para sincronizar Ads y cierres, servidor MCP para operar el sistema desde un agente. Las reglas viven en un paquete de dominio puro que se prueba corriéndolo, con 44 restricciones numeradas que atraviesan todo el sistema.",
          },
          {
            heading: "Pruebas que ejecutan, no que simulan",
            body:
              "Sin Jest ni Vitest: cada pieza que se puede romper en silencio trae un self-check que la ejecuta de verdad. El e2e con Playwright levanta una base PostgreSQL descartable y recorre empleado, cliente, contrato, proyecto, tareas, horas, cierre, gastos y propuesta con dos sesiones de navegador.",
          },
          {
            heading: "Equipo de agentes con roles fijos",
            body:
              "La construí con un equipo de agentes de IA con roles fijos (producto, frontend, backend y QA) orquestados en Orca. QA valida cada entrega con el recorrido e2e antes de que pase a main.",
          },
        ],
        lessons: [
          "RLS no protege nada si la app se conecta como superusuario. Hay que chequear el rol, no confiar en las políticas.",
          "Un número que lee el dueño para decidir necesita un origen que se pueda rehacer. Si no, se discute el número y no la decisión.",
          "Con agentes de IA, la verificación es el cuello de botella. Sin un QA que corra el recorrido real, avanzar rápido es avanzar a ciegas.",
        ],
      },
      {
        slug: "agentingk",
        category: "ai",
        size: "med",
        year: "2026",
        statuses: ["WIP"],
        name: "Agentingk",
        tagline:
          "Hecho para un cliente privado. Sistema multi-tenant de operadores IA conversacionales sobre WhatsApp. Multi-línea, anti-ban, handover humano, failover a WABA oficial. Reemplaza operadores en contact centers.",
        highlight: "Turborepo · Postgres+pgvector · Baileys / OpenWA / WABA",
        stack: [
          "TypeScript",
          "Turborepo",
          "Fastify 5",
          "Next.js 15",
          "Postgres + pgvector",
          "Redis + BullMQ",
          "Baileys",
          "OpenWA",
          "WABA",
          "OpenRouter",
        ],
        links: [],
        why:
          "La mayoría de las empresas argentinas que venden por WhatsApp lo hacen con operadores humanos sentados frente a Chrome todo el día. El costo es alto, la rotación es brutal y la calidad es desigual. Lo que la IA hace bien hoy (atender consultas estándar, calificar leads, dar info de producto) cubre buena parte del trabajo. Agentingk apunta a ese trabajo y deja el resto al humano via handover.",
        decisions: [
          {
            heading: "Monorepo con apps + packages estrictos",
            body:
              "Turborepo con tres apps (dashboard Next 15, orchestrator Fastify, worker Node) y siete packages (ai-engine, rag, wa-providers, human-emulation, db, config, shared). TypeScript estricto con exactOptionalPropertyTypes y noUncheckedIndexedAccess. Es el nivel de rigor que hace falta cuando el sistema tiene que correr 24/7.",
          },
          {
            heading: "Adapter pattern para proveedores WhatsApp",
            body:
              "BaileysProvider por defecto (gratis), OpenWAProvider como alternativa, WhatsAppBusinessAPIProvider para failover oficial. Si Meta cierra un número, el sistema migra solo al canal oficial. Es la única forma de operar con confianza al lado de un canal hostil al automation.",
          },
          {
            heading: "LLM router cascada por costo",
            body:
              "Groq Llama 3.3 como default ($0.05/M tokens). Claude Haiku para queries que requieren context más largo. Sonnet solo en triggers críticos (escalation, leads grandes, complaints). El cost-per-message importa cuando manejás miles de chats simultáneos.",
          },
          {
            heading: "Human emulation explícita",
            body:
              "Package human-emulation con delays gaussianos, typing indicators, message splits y warm-up limits. WhatsApp banea cuentas que se comportan «demasiado bien». La IA tiene que escribir como humano cansado, no como GPT-4 perfecto.",
          },
        ],
        lessons: [
          "Operar sobre canales hostiles (Baileys + WhatsApp no oficial) es una guerra constante. El failover a WABA no es opcional — es el plan B obligatorio.",
          "Multi-tenant es 4x más difícil que single-tenant. Cada cliente tiene su KB, sus líneas, sus operadores, sus prompts. Si no tenés isolation buena, un error rompe todo.",
          "RAG híbrido (vector + tsvector) supera a vector puro en español argentino. Las consultas tipo «cuanto cuesta el caño de 1/2 cromado» mezclan substring matching con embeddings.",
        ],
      },
      {
        slug: "lightrag-mcp",
        category: "ai",
        size: "small",
        year: "2026",
        statuses: ["LAB", "OPEN SOURCE"],
        name: "lightrag-mcp",
        tagline:
          "MCP server para LightRAG. Conecta Claude Code a un knowledge graph + vector store unificado. Python 3.13, voyage AI embeddings, Anthropic API.",
        highlight: "MCP server · LightRAG-HKU · voyage AI",
        stack: ["Python 3.13", "LightRAG", "MCP", "voyageai", "Anthropic"],
        links: [],
        why:
          "LightRAG es un graph-based RAG que combina knowledge graph + dense retrieval. Es mejor que vector-puro para queries que requieren múltiples hops. Quería usarlo desde Claude Code sin levantar un servidor HTTP custom — MCP es el canal correcto.",
        decisions: [
          {
            heading: "MCP como capa de adapter",
            body:
              "MCP estandariza el contrato entre el agente y la fuente de datos. Cualquier MCP client (Claude Code, Cline, Zed) puede usar este server. Reuso > custom.",
          },
        ],
        lessons: [
          "Los protocolos abiertos como MCP eliminan trabajo. Si un protocolo existe y funciona, el costo de adoptarlo siempre vale.",
        ],
      },
      {
        slug: "localcenter-balanza",
        category: "saas",
        size: "small",
        year: "2026",
        statuses: ["SHIPPED"],
        name: "balanza-agent",
        tagline:
          "App de escritorio (Tauri, Rust + JS) que conecta balanzas Kretz al sistema LocalCenter. v1.1.4 en producción. Companion del producto principal.",
        highlight: "Tauri · Rust · Kretz protocol · v1.1.4 en prod",
        stack: ["Tauri 2", "Rust", "TypeScript", "Kretz protocol"],
        links: [],
        why:
          "Mis clientes de LocalCenter venden por peso (cables, varillas, materiales eléctricos). Cada balanza Kretz tiene su protocolo serial propio. Sin integración, el operario lee la balanza con el ojo y escribe el número a mano — error humano garantizado. El balanza-agent lee la balanza por USB y manda el peso al sistema sin tocar el teclado.",
        decisions: [
          {
            heading: "Tauri sobre Electron",
            body:
              "Electron pesaba 200MB y los clientes corren Windows viejos en máquinas modestas. Tauri pesa 12MB y abre instantáneo. Para una app companion que no necesita un browser engine, fue obvia.",
          },
          {
            heading: "Protocolo Kretz documentado a mano",
            body:
              "Kretz no publica spec. Lo hice por reverse engineering con un osciloscopio USB y dos horas de paciencia. Documenté el protocolo en kretz-protocol/ por si algún día alguien más lo necesita.",
          },
        ],
        lessons: [
          "Hardware integration es 80% paciencia + 20% código. El día que la balanza «no respondía» era un cable USB roto.",
          "Apps companion son una way undervalued de extender un SaaS. Para los clientes, el balanza-agent vale tanto como toda la app principal.",
        ],
      },
      {
        slug: "lume",
        category: "rnd",
        size: "big",
        year: "2026",
        statuses: ["LAB"],
        name: "Lume",
        tagline:
          "Experimento personal. «Diseñá webs como en Canva. Publicá código como un senior.» Multi-Modal Generative Web Design (MMGD). Conversación con IA + edición visual → código limpio Astro/Next + Tailwind.",
        highlight: "PRD completo · 7 docs · prototype Next.js",
        stack: ["Next.js", "Astro", "Tailwind v4", "Claude / GPT", "TipTap-like editor"],
        links: [],
        why:
          "Hoy el usuario no-técnico que quiere una web está atrapado entre dos malas opciones: Webflow/Canva (output limitado, lock-in) o contratar a un dev (lento, caro). Las herramientas «no-code» nunca generan código que un humano quiera tocar. Lume apunta al medio: vos describís en español lo que querés, la IA propone, vos editás visualmente, y al final salís con un repo Git que un dev puede mantener.",
        decisions: [
          {
            heading: "MMGD: metodología propia",
            body:
              "Multi-Modal Generative Web Design separa intent (qué querés) de form (cómo se ve) y emite tres outputs: design tokens, componentes Astro/Next, y un PRD reusable. La separación es lo que permite que el código sea limpio en vez de gobbledygook generado por LLM.",
          },
          {
            heading: "Output target: Astro/Next + Tailwind",
            body:
              "No HTML estático, no «exportar a Wix». Repos reales con package.json, CI/CD listo, deploy a Vercel/Netlify. Si la IA no genera código que vos tocarías, es ruido.",
          },
          {
            heading: "Editor visual sobre el AST, no sobre el DOM",
            body:
              "Cuando el usuario arrastra un componente, edita el AST de Astro y regenera el código. No se inyecta CSS inline. El resultado es código que parece escrito por un humano.",
          },
        ],
        lessons: [
          "Escribir el PRD entero antes de tirar una línea de código duele pero salva meses. Ya tengo claro qué problemas son del MVP y cuáles del v2.",
          "Las metodologías propias (MMGD) son una herramienta de pensamiento, no marketing. Me ayudan a defender decisiones cuando viene la presión de «hacer lo que hace Framer».",
        ],
      },
      {
        slug: "fb-marketplace-search",
        category: "rnd",
        size: "small",
        year: "2026",
        statuses: ["LAB"],
        name: "fb-marketplace-search",
        tagline:
          "Scraping de FB Marketplace + ranking visual con CLIP embeddings locales (MPS / CUDA / CPU). Buscás «membrana de caucho» y te ordena los listings por similitud visual contra una imagen tuya.",
        highlight: "CLIP local · MPS / CUDA / CPU · FastAPI + React",
        stack: ["Python", "Apify", "CLIP", "FastAPI", "Vite", "React 19", "Tailwind v4"],
        links: [],
        why:
          "Buscar materiales específicos en FB Marketplace es horrible: el algoritmo te muestra cosas tangenciales, los títulos mienten, y no podés filtrar por «se parece a esto». Lo armé porque necesitaba encontrar exactamente una membrana de caucho y FB me devolvía neumáticos. Cinco horas después funcionaba.",
        decisions: [
          {
            heading: "CLIP local en lugar de API",
            body:
              "Embeddings de OpenAI cuestan dinero y son lentos por la red. CLIP corre local en Apple Silicon (MPS) en 200ms por imagen. Una vez calculados los embeddings, el ranking es coseno puro.",
          },
        ],
        lessons: [
          "Las herramientas que armás para resolver un problema propio son las que mejor terminás. No tenía cliente, solo necesidad.",
          "CLIP es absurdamente útil para casi cualquier task de visual similarity. Si tu producto involucra imágenes, debería estar en tu stack.",
        ],
      },
    ],
    thinking: {
      eyebrow: "Cómo pienso",
      title: { lead: "Cinco principios", accent: "que aplico." },
      intro:
        "No son axiomas. Son cosas que aprendí construyendo, fallando y matando proyectos. Cada uno con su factura.",
      principles: [
        {
          title: "Empezá con datos reales antes que con UI.",
          body:
            "Diseñé pantallas durante un día entero antes de saber si la API daba la data que necesitaba. No daba. Tuve que rediseñar todo. Ahora: data y endpoints primero, UI después.",
          learnedFrom: "sesion",
        },
        {
          title: "El vertical aburrido > el vertical sexy.",
          body:
            "Mayoristas argentinos no son tema de pitch deck. Pero pagan a tiempo, no se mudan de sistema, y un bug bien arreglado te genera lealtad por dos años. Lo aprendí con LocalCenter.",
          learnedFrom: "localcenter",
        },
        {
          title: "Construí solo hasta que no podás.",
          body:
            "Cuando el problema cabe en una cabeza, el equipo es overhead. JARVIS funciona porque soy yo decidiendo todo. Sumo gente cuando el cuello de botella es velocidad, no cuando es ego.",
          learnedFrom: "jarvis",
        },
        {
          title: "Matar es más difícil que construir.",
          body:
            "Cada proyecto muerto me costó meses. La señal para matar nunca es ruidosa — es ausencia: silencio del cliente, falta de ganas de tocar el código, métricas que mentís en una conversación. Cuando aparece, matá.",
          learnedFrom: "",
        },
        {
          title: "El cliente no quiere features, quiere que el problema desaparezca.",
          body:
            "Agregué 12 reportes en Excel a LocalCenter que nadie usaba mientras el cliente solo quería que «deje de tirar error 8001 cuando facturo». Una hora arreglando ese error movió más que tres meses de features nuevas.",
          learnedFrom: "localcenter",
        },
      ],
    },
    footer: {
      closingLine: "Si algo de esto te resonó, escribime.",
      ctaLabel: "Hablemos →",
    },
    ui: {
      readMore: "Ver detalle",
      readLess: "Cerrar",
      stackLabel: "STACK",
    },
  },
  dock: {
    label: "Dock",
    items: [
      { label: "GitHub", href: "https://github.com/emawritz" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/emanuel-cejas/" },
      { label: "Email", href: "mailto:emanuel.cejas.ar@gmail.com" },
      { label: "Duvaltech", href: "https://duvaltech.com.ar" },
      { label: "Sesión", href: "https://app.sesion.com.ar" },
    ],
  },
  footer: {
    left: "© {year} Emanuel Cejas · Construido solo con Astro + Tailwind",
    right: "v0.1.0 · {date}",
  },
  windowFile: {
    sesion: "sesion.app",
    jarvis: "jarvis.app",
    localcenter: "localcenter.app",
  },
};

export const en: Dict = {
  meta: {
    title: "Emanuel Cejas — Senior Product Engineer",
    description:
      "Senior Product Engineer building vertical SaaS and AI agents, end-to-end. USD remote. Top 200/3000 builders at the Kaszek × Anthropic 2026 hackathon.",
  },
  menubar: {
    name: "Emanuel Cejas",
    monogram: "EC",
    work: "Projects",
    workHref: "/en/projects",
    writing: "Notes",
    writingHref: "/en/writing",
    build: "Stack",
    buildHref: "/en/#build",
    uses: "Setup",
    usesHref: "/en/uses",
    contact: "Contact",
    contactHref: "/en/#contact",
    cta: "Let's talk",
    ctaHref: "/en/#contact",
    statusLabel: "Available",
    timeline: "TIMELINE",
  },
  hero: {
    status: "Available · Async · USD",
    title: {
      lead: "I build",
      accent: "AI-native SaaS",
      tail: "end-to-end — not demos.",
    },
    subtitle:
      "Senior Product Engineer building vertical SaaS and AI agents, end-to-end.",
    stackLine: "TypeScript · NestJS · Svelte · Rust + Tauri.",
    bookCall: "Book a call",
    github: "See work on GitHub",
    linkedin: "LinkedIn",
    eyebrow: "Senior Product Engineer · Kaszek × Anthropic 2026",
    name: "Emanuel.",
    statement: {
      lead: "I build products end-to-end.",
      tail: "From idea to paying customers.",
    },
    proofs: ["$0.14 / patient · measured cost", "Sesión · 5 days", "Kaszek × Anthropic"],
    scrollCue: "Start with the work",
    cv: { web: "View CV", webHref: "/en/cv/", pdf: "PDF", pdfHref: "/cv/emanuel-cejas-cv-en.pdf" },
  },
  kaszek: {
    badge: "★ Selected",
    text: {
      prefix: "Selected for the ",
      bold: "Kaszek × Anthropic Hackathon",
      tail: " — 200 builders from ~3,000 applicants.",
    },
    cta: "See what I built →",
    app: "Anthropic",
    title: "Kaszek × Anthropic Hackathon",
    body: "Selected from ~3,000 applicants (top 200). Built Sesión in 5 days.",
    time: "now",
    dismiss: "Dismiss notification",
  },
  work: {
    eyebrow: "Selected work",
    title: {
      lead: "Three things",
      accent: "live",
      tail: " in production.",
    },
    fullRepo: "Read each one in depth →",
    fullRepoHref: "/en/projects",
    items: [
      {
        index: "01",
        tag: "AI · HEALTHCARE",
        filename: "sesion.app",
        name: "Sesión",
        description:
          "Therapists can't be on-call 24/7. Sesión can. Clinical co-supervisor with Claude Opus 4.6 + Sonnet 4.6, Safe-Fail layer (41 keywords + Opus second pass) and Fast Lane protocol (<3s in crisis). $0.14 USD per patient/month.",
        stack: [
          "Claude Opus + Sonnet",
          "NestJS",
          "SvelteKit",
          "LiveKit",
          "Postgres",
        ],
        metrics: [
          { label: "Cost / patient", value: "$0.14" },
          { label: "Crisis latency", value: "< 3 s" },
          { label: "Status", value: "Hackathon demo" },
        ],
        link: { label: "Demo", href: "https://app.sesion.com.ar" },
      },
      {
        index: "02",
        tag: "EXPERIMENTO · MULTI-AGENT",
        filename: "jarvis.app",
        name: "JARVIS",
        description:
          "Operating 4 machines with Claude Code agents was SSH hell. JARVIS turns it into a native dashboard. Tauri 2 + Rust + Svelte 5. Real-time, multi-host, via Tailscale/SSH.",
        stack: ["Tauri 2", "Rust", "Svelte 5", "Tailscale", "MCP"],
        metrics: [
          { label: "Machines", value: "4" },
          { label: "Stack", value: "Native" },
          { label: "License", value: "MIT" },
        ],
        github: "https://github.com/emawritz/share-sharvis",
      },
      {
        index: "03",
        tag: "VERTICAL SAAS · PROD",
        filename: "localcenter.app",
        name: "LocalCenter",
        description:
          "Vertical SaaS for wholesale businesses in Argentina. 9 paying clients · 1+ year in production · full ARCA (formerly AFIP) integration (WSAA + WSFE). Solo build. Express + Angular 19 + SQL Server. Weekly releases, direct support.",
        stack: ["Express", "Angular 19", "SQL Server", "Redis", "Docker"],
        metrics: [
          { label: "Paying clients", value: "9" },
          { label: "Time in prod", value: "1+ year" },
          { label: "Status", value: "Live" },
        ],
        link: { label: "localcenter.com.ar", href: "https://localcenter.com.ar" },
      },
    ],
  },
  build: {
    eyebrow: "What I build with",
    title: {
      lead: "The stack in production,",
      accent: "not on the résumé.",
      tail: "",
    },
    note: "Same tools as the products above. Everything below has shipped to production with paying users at least once.",
    groups: [
      {
        title: "Frontend",
        items: [
          "TypeScript (strict)",
          "Svelte 5 / SvelteKit",
          "Next.js 15",
          "Angular 17+",
          "Tailwind v4",
        ],
      },
      {
        title: "Backend",
        items: [
          "NestJS",
          "Node.js 22",
          "Postgres + pgvector",
          "SQL Server",
          "Redis + BullMQ",
        ],
      },
      {
        title: "AI / Agents",
        items: [
          "Claude Opus + Sonnet",
          "Multi-agent orchestration",
          "MCP servers",
          "RAG with pgvector",
          "LLM cost modeling",
        ],
      },
      {
        title: "Native & Infra",
        items: [
          "Rust + Tauri 2",
          "Docker",
          "Linux VPS from scratch",
          "Nginx + Caddy",
          "LiveKit (self-hosted)",
        ],
      },
      {
        title: "Integrations",
        items: [
          "ARCA (formerly AFIP) e-invoicing",
          "Mercado Pago + Stripe",
          "WhatsApp (Baileys + WABA)",
          "Industrial hardware (serial)",
          "Tailscale mesh",
        ],
      },
      {
        title: "How I work",
        items: [
          "Full ownership end-to-end",
          "Async / written-first",
          "Production over demo",
          "Ship weekly, iterate with users",
          "USD remote",
        ],
      },
    ],
  },
  contact: {
    eyebrow: "Get in touch",
    title: {
      lead: "Hiring for a senior or founding engineer role?",
      accent: "Let's talk.",
    },
    body: "Based in Buenos Aires, working async with USD clients across US and EU. Best at production AI agent systems, vertical SaaS, and small teams where shipping matters more than process.",
    email: "Email me",
    linkedin: "LinkedIn",
    channels: {
      heading: "Direct channels",
      email: "EMAIL",
      github: "GITHUB",
      linkedin: "LINKEDIN",
      studio: "STUDIO",
      location: "LOCATION",
      locationValue: "Buenos Aires, Argentina · UTC−3",
    },
    thread: {
      status: "Active now · replies within hours",
      incoming: [
        "Hi Emanuel — we're hiring a senior fullstack engineer for our AI startup.",
        "Saw Sesión and JARVIS. Available for a call this week?",
      ],
      outgoing: [
        "Hi, thanks for reaching out. Available for FT remote USD.",
        "Send me times that work this week and I'll confirm.",
      ],
      composerPlaceholder: "Your message",
      sendAria: "Send message",
      emailPlaceholder: "you@email.com",
      sent: "Sent. I'll reply to that address.",
      failed: "Couldn't send. Email me at emanuel.cejas.ar@gmail.com.",
    },
  },
  spotlight: {
    placeholder: "Search this profile…",
    hint: "⌘K",
    sections: {
      projects: "Projects",
      links: "Links",
      actions: "Quick actions",
    },
    footer: {
      navigate: "navigate",
      open: "open",
      close: "close",
    },
  },
  numbers: {
    eyebrow: "By the numbers",
    title: "The track record, no rounding.",
    items: [
      { value: "6", label: "years building software" },
      { value: "8", label: "SaaS products built" },
      { value: "9", label: "paying clients on LocalCenter" },
    ],
  },
  archive: {
    eyebrow: "Archive",
    title: {
      lead: "More things",
      accent: "I've built",
      tail: ".",
    },
    note: "Shipped products, side projects in production, and R&D experiments that didn't make it above.",
    items: [
      {
        name: "BoletoLive",
        year: "2026",
        tag: "TICKETING · PAYMENTS",
        description:
          "Online ticketing built for a client: Mercado Pago checkout, QR at the door and multiple promoters. Handled a 15,000-person event.",
        stack: ["Express", "Angular 16", "PostgreSQL", "Redis + BullMQ", "Mercado Pago"],
        status: "Live",
      },
      {
        name: "escena",
        year: "2026",
        tag: "MARKETPLACE · AI MATCHING",
        description:
          "Marketplace built for a client to hire artists and creators: natural-language search, calendar, booking and Mercado Pago payments. Deployed demo.",
        stack: ["NestJS", "Prisma", "PostgreSQL + pgvector", "React + Vite", "Mercado Pago", "Claude"],
        status: "Private client",
      },
      {
        name: "core-agencia",
        year: "2026",
        tag: "OPERATIONS · MULTI-COUNTRY",
        description:
          "Operations platform built for an agency with companies in Argentina, Mexico and the US: invoicing, hours, per-client profitability and expenses in ARS, MXN and USD. Deployed, being rolled out.",
        stack: ["NestJS", "React + Vite", "PostgreSQL + RLS", "Drizzle", "Playwright"],
        status: "Private client",
      },
      {
        name: "agentingk",
        year: "2026",
        tag: "WHATSAPP × LLM · MULTI-TENANT",
        description:
          "Multi-tenant conversational AI operators over WhatsApp. Anti-ban, human handover, failover to official WABA.",
        stack: ["Fastify", "Next.js 15", "Baileys", "OpenRouter", "pgvector"],
        status: "Private client",
      },
      {
        name: "marketing-engine",
        year: "2026",
        tag: "AI · MARKETING",
        description:
          "AI community manager for independent professionals: writes in the client's voice, builds the images, gets approval over WhatsApp and publishes to Instagram. Live with paying clients.",
        stack: ["Fastify", "Drizzle", "PostgreSQL", "React", "Flutter", "Claude"],
        status: "Live",
      },
      {
        name: "aurus",
        year: "2026",
        tag: "VERTICAL SAAS",
        description:
          "Vertical management system with 3D visualization, premium UX, and real-time dashboards.",
        stack: ["TypeScript", "Next.js", "Docker"],
        status: "Private client · beta",
      },
      {
        name: "app-crossfit",
        year: "2026",
        tag: "FITNESS · COACHING",
        description:
          "CrossFit coaching platform with 25+ modules, 139 indexed exercises, nutrition, payments, and analytics.",
        stack: ["TypeScript", "NestJS", "PostgreSQL"],
        status: "Private client",
      },
      {
        name: "localcenter-balanza-agent",
        year: "2026",
        tag: "INDUSTRIAL · NATIVE",
        description:
          "Native agent that communicates with Kretz industrial scales over serial port, integrated into the LocalCenter SaaS for live weighing.",
        stack: ["Rust", "Tauri 2", "Serial · CMD 1524"],
        status: "Production",
      },
    ],
    cta: {
      label: "Read all 23 projects in depth",
      sub: "Why I built them, what I decided, what I learned.",
      href: "/en/projects",
    },
  },
  now: {
    eyebrow: "Right now",
    title: "What I'm doing this week.",
    updated: "Updated " + new Date().toISOString().slice(0, 10),
    items: [
      {
        tag: "MAINTAINING",
        label: "LocalCenter — 9 clients who call me when ARCA goes down",
        note: "A Friday at 7 PM. I fix it anyway. Weekly releases, direct WhatsApp support.",
      },
      {
        tag: "LOOKING FOR",
        label: "A team where 'ship it' actually means something",
        note: "Senior Product Engineer. USD remote. Available now. Async. No pointless standups.",
      },
      {
        tag: "R&D",
        label: "Claude agents that don't blow up production costs",
        note: "Applying what I learned in Sesión to other verticals. Spoiler: Sonnet does 92% of the work.",
      },
      {
        tag: "READING",
        label: "Anthropic Builder Guide + MCP spec",
        note: "What you need to know to ship agents to production, not to demo day.",
      },
      {
        tag: "BUILDING",
        label: "Senior Full Stack at UMA Health",
        note: "Freelance contract since July 2026, alongside LocalCenter.",
      },
    ],
  },
  process: {
    eyebrow: "How I work",
    title: {
      lead: "Product over",
      accent: "process.",
      tail: "",
    },
    items: [
      {
        num: "01",
        title: "I don't write tickets. I ship products.",
        body: "When the client calls at 11 PM because something broke, I don't hand off to 'the other team'. I am the other team. Discovery, code, deploy, support — same brain.",
      },
      {
        num: "02",
        title: "If it's important and not written, it didn't happen.",
        body: "Async-first. Calls only when they add value. A good doc beats 5 standups per week. My standup is my commit log.",
      },
      {
        num: "03",
        title: "Demos for investors. Code for customers.",
        body: "Demos impress at pitch day. Code keeps 9 clients paying a year later. I measure latency, cost, real errors — not slides.",
      },
      {
        num: "04",
        title: "What you don't measure doesn't exist.",
        body: "Sesión costs $0.14 USD per patient because I measured it, not because I estimated. Every AI feature has its economics validated before shipping. If you can't show me unit cost, it's not production.",
      },
      {
        num: "05",
        title: "Ship every week. No excuses.",
        body: "Tight loop. Something changes in production every Monday. Customer feedback enters Tuesday's backlog. If you went 3 weeks without shipping, you lost the game.",
      },
      {
        num: "06",
        title: "AI is a layer, not the UI.",
        body: "Sonnet executes, Opus advises when there's a crisis, Safe-Fail layer catches the critical. Orchestration patterns, not OpenAI wrappers. The chatbot is the most obvious feature and the least differentiated — AI should be product infrastructure.",
      },
    ],
  },
  about: {
    eyebrow: "Who I am",
    label: "ESSAY · ONE PAGE",
    quote: "To fix something, first you have to take it apart.",
    attribution: "— my grandfather, mechanic's shop, 1998",
    paragraphs: [
      "I was 11 and I worked with my grandfather at his mechanic's shop. He had me take apart everything: engines, carburetors, gearboxes. One day I asked him: «Grandpa, why do you make me take apart everything?» He looked at me and said the line above. It took me twenty years to understand what he was teaching me.",
      "Code came late. Not until 2020, at 23, did I pick up JavaScript on my own. No bootcamp, no mentor — just the same shop logic applied to a different thing: take it apart until you get it, then put it back together better. In 2024 I started a Systems Analyst degree at UAI, which I'm still taking. Six years coding every day, five of them getting paid for it.",
      "Today I'm still taking things apart, but now they're ideas. I take them apart to understand how to build them. A team that wants to add AI to their product but doesn't know where to start, a vertical no one attacked yet, an idea that exists in someone's head but not in production — they're all pieces you can imagine, design and build from scratch. The shop logic still holds: if you understand it, you can make it.",
      "I worked at companies. They taught me to write tickets, wait for specs, hand off deploys. I learned the craft there. Then I found I move faster solo, closing the full loop. For the past 6 years I've been building products that way, end-to-end. LocalCenter, Sesión, JARVIS — they're not features I maintain, they're products that exist because I thought them, designed them, and shipped them.",
      "Now I'm looking for a team where that matters. I don't want to be the engineer who gets tickets. I want to be the one who closes the loop: idea, code, deploy, customer, feedback, iteration. If your AI product needs to leave the lab and start charging money, I'm probably who you're looking for.",
    ],
    sidemeta: [
      { label: "Year", value: "2026" },
      { label: "Place", value: "Buenos Aires" },
      { label: "Edition", value: "v.6.0 — 6 yrs coding" },
      { label: "Status", value: "Available" },
    ],
    pull: "No system is magic. Everything can be understood if you take the time to disassemble it.",
  },
  personal: {
    eyebrow: "About",
    portraitAlt: "Portrait of Emanuel Cejas",
    tagline: "Buenos Aires · building vertical SaaS and AI agents.",
    name: "Emanuel Cejas",
    role: "Senior Product Engineer",
    location: "Buenos Aires · UTC−3 · async-first",
    availability: "Available this week",
    timezones: "Any timezone with async overlap · LATAM, US, EU.",
  },
  uses: {
    meta: {
      title: "Setup · how I work with AI — Emanuel Cejas",
      description: "The real tools I build with: Claude Code, Codex, Grok and Orca running agent teams, 4 machines, MCP and the rules that make it work.",
    },
    eyebrow: "Setup",
    title: { lead: "How I work", accent: "with AI." },
    intro: "I don't use AI as autocomplete. I work with teams of agents that write, review and test in parallel, and I decide what reaches production. This is what I actually use, every day.",
    sections: [
      {
        key: "agents",
        title: "Agents and models",
        items: [
          { name: "Claude Code", detail: "The center of everything. Opus to design and review, Sonnet to implement, Haiku for high-volume tasks. Subagents with a fixed role per project." },
          { name: "OpenAI Codex", detail: "A second model for cross-review: it reviews, read-only, the code Claude wrote and catches what the same model misses." },
          { name: "Grok", detail: "Research and analysis, from the terminal and wired into the desktop app." },
          { name: "Orca", detail: "Runs agent teams in parallel, each in its own worktree and terminal: product, front end, backend, QA, security. Core Agencia was built this way." },
        ],
      },
      {
        key: "teams",
        title: "Agent teams per project",
        note: "Each product has its own team, with the code map and project rules preloaded.",
        items: [
          { name: "Implementation", detail: "Backend, front-end, database and integration agents, each with its repo's pitfalls documented." },
          { name: "Review", detail: "A code reviewer, a security reviewer and one that cross-checks layers (backend, gateway, front end) for mismatches." },
          { name: "QA", detail: "Real browser walkthroughs with Playwright and checks against the database, not just green tests." },
          { name: "Coordination", detail: "An orchestrator assigns tasks and gathers results; anything irreversible (commits, deploys, production data) is my call." },
        ],
      },
      {
        key: "mcp",
        title: "MCP and my own tools",
        items: [
          { name: "whatsapp-mcp", detail: "My MCP server: I read client messages, transcribe audio and analyze images from the terminal, next to the code." },
          { name: "lightrag-mcp", detail: "Knowledge graph and vector search to give agents context." },
          { name: "JARVIS", detail: "Native app (Tauri + Rust) to control agents across the 4 machines." },
          { name: "Third-party MCP", detail: "Jira, Figma, Playwright and up-to-date docs (Context7)." },
        ],
      },
      {
        key: "local",
        title: "Local AI",
        items: [
          { name: "Whisper (MLX)", detail: "Audio transcription on the Mac, nothing sent to the cloud." },
          { name: "Kokoro", detail: "Local text-to-speech for ReelForge videos." },
          { name: "CLIP", detail: "Local image embeddings for visual search." },
        ],
      },
      {
        key: "hardware",
        title: "Machines",
        note: "Connected over Tailscale; each one does what it does best.",
        items: [
          { name: "ATLAS", detail: "Mac Mini M4 Pro. Orchestrator and main machine." },
          { name: "NOVA", detail: "Windows, i5 + RTX 3060. Node backend." },
          { name: "PIXEL", detail: "Pop!_OS, Ryzen + RTX 3070. Front end and GPU work." },
          { name: "NOMAD", detail: "Ryzen 7 laptop. Mobile and backup." },
        ],
      },
      {
        key: "terminal",
        title: "Terminal and editor",
        items: [
          { name: "Ghostty + tmux", detail: "A grid of panes, one per agent." },
          { name: "zsh + Starship", detail: "With Rust tools: eza, bat, ripgrep, fd." },
          { name: "VS Code", detail: "For reading and reviewing; the agents do the writing." },
          { name: "Homebrew", detail: "All macOS tooling." },
        ],
      },
    ],
    rules: {
      title: "The rules that make it work",
      items: [
        "Without a command that reproduces it, a result doesn't count.",
        "A passing test proves nothing until you've seen it fail.",
        "Agents don't commit or deploy on their own: irreversible steps are my call.",
        "Hooks that block skipping git checks.",
        "Every AI cost is measured per user action before shipping.",
      ],
    },
    updated: "Updated December 2026",
  },
  experience: {
    eyebrow: "Experience",
    title: "Where I learned the craft.",
    items: [
      { period: "Jul 2026 — now", role: "Senior Full Stack Engineer", org: "UMA Health", detail: "Telemedicine platform: provider onboarding and credentialing, and tooling for the Operations team. NestJS, Firestore, Postgres, Next.js." },
      { period: "Jul 2025 — now", role: "Founder & Senior Product Engineer", org: "Duvaltech", detail: "My studio. Home of LocalCenter, Sesión, BoletoLive, Core Agencia and Escena." },
      { period: "Jan 2025 — Dec 2025", role: "Software Engineer", org: "Softtek", detail: "Built and maintained YPF's Upstream application in Angular and Node.js." },
      { period: "Nov 2021 — Jan 2025", role: "Full Stack Developer", org: "Soflex", detail: "Built and maintained full stack applications (Angular + Node.js) and designed their UX and UI." },
      { period: "2020 — Oct 2021", role: "Independent Developer", org: "Small businesses", detail: "Custom software: websites, management systems and automations." },
    ],
  },
  recognition: {
    eyebrow: "Recognition",
    title: "What validated the work.",
    items: [
      {
        year: "2026",
        org: "Kaszek × Anthropic",
        title: "AI-native LATAM Hackathon",
        detail:
          "Selected from ~3,000 applicants. Built Sesión in 5 days.",
        tag: "BUILDERS · 200/3000",
        link: { label: "See Sesión", href: "https://app.sesion.com.ar" },
      },
      {
        year: "2025",
        org: "LocalCenter",
        title: "9 paying customers · 1+ year in production",
        detail:
          "B2B vertical SaaS for Argentine wholesalers. Built solo, end-to-end. Full ARCA integration, self-hosted, direct client support.",
        tag: "REVENUE · SOLO BUILD",
        link: { label: "Case study", href: "#work" },
      },
    ],
  },
  engagement: {
    eyebrow: "How we work",
    title: { lead: "Three ways", accent: "to start." },
    availability: {
      status: "Available now",
      detail: "Taking USD contracts · FT and freelance",
      nextSlot: "30-min discovery · no commitment",
    },
    models: [
      {
        tag: "01 · SPRINT",
        title: "2-week sprint",
        pitch: "One idea, a working MVP or a critical feature. Discovery + build + deploy in 10 business days. No long contract.",
        ideal: "Validate fast, try before committing to more.",
        cta: "Book a sprint",
      },
      {
        tag: "02 · RETAINER",
        title: "Monthly retainer",
        pitch: "I'm your in-house Senior Product Engineer. 4 sprints per month, weekly cadence, priorities shift with the business.",
        ideal: "Teams that need sustained velocity and a technical owner.",
        cta: "Request retainer",
      },
      {
        tag: "03 · FIXED",
        title: "End-to-end product",
        pitch: "From idea to production. Discovery, architecture, build, deploy, plus 4 weeks of post-launch support.",
        ideal: "6-12 week MVPs with clear scope and a committed founding team.",
        cta: "Get an estimate",
      },
    ],
    note: "All models include direct access to me — no PMs, no middlemen. Initial discovery always free (30 min).",
  },
  faq: {
    eyebrow: "Before you write",
    title: { lead: "Questions", accent: "you can skip." },
    items: [
      {
        q: "Are you available right now?",
        a: "Yes, for remote work paid in USD: contract, freelance or full-time. Async-first, with overlap with LATAM, US East and Europe. My CV is at /en/cv.",
      },
      {
        q: "What is your main stack?",
        a: "TypeScript end to end: Angular, React and Next.js on the front end; Node.js (NestJS, Express, Fastify) on the backend; PostgreSQL and SQL Server; Docker on Linux VPS; Claude-based agents.",
      },
      {
        q: "Do you work solo or have a team?",
        a: "Solo. If the project needs design, QA or a specialist, I can bring in collaborators I've worked with before. I'll flag it upfront during discovery — no surprises.",
      },
      {
        q: "What timezone do you work in?",
        a: "Buenos Aires (UTC-3). Async-first with clients in US East, US Pacific and EU. Daily standups via Slack/Linear. Calls in 1-2h blocks when needed.",
      },
      {
        q: "Do you do post-launch maintenance?",
        a: "Yes. First 4 weeks after going live are included in the contract. After that we decide together — monthly retainer, one-off sprints, or documented handoff.",
      },
      {
        q: "Do you work with pre-seed startups?",
        a: "Yes, but with care. I need problem clarity and founding-team commitment. If you're still searching for the problem, start with discovery, not build.",
      },
      {
        q: "Do you sign NDAs?",
        a: "Yes, before discovery. Send me yours or we draft one together.",
      },
      {
        q: "What if the project needs to scale beyond just me?",
        a: "I help you hire and onboard the next engineer. I can recommend people I've actually worked with.",
      },
    ],
    dontDo: {
      title: "What I DON'T do",
      items: [
        "WordPress, Drupal, no-code stacks",
        "Pixel-pushing without product strategy",
        "Fixed-bid +3 months without prior discovery",
        "Build without direct access to the end client",
        "Subcontract for intermediary agencies",
        "Mockups without an implementation plan",
      ],
    },
  },
  projects: {
    meta: {
      title: "Projects — Emanuel Cejas",
      description:
        "Everything I built over the past few years, finished or not. Why I built it, what I decided, what I learned.",
    },
    hero: {
      eyebrow: "Open archive",
      title: { lead: "What I built,", accent: "and why." },
      intro:
        "This is everything I shipped, prototyped or killed over the past few years. Some are alive. Some died along the way. I'm leaving them all because each one taught me something. This isn't a sales portfolio — it's my working notebook.",
      backLink: "← Back to home",
    },
    sectionHeaders: {
      why: "Why I built it",
      decisions: "Technical decisions",
      lessons: "What I learned",
    },
    categories: [
      {
        key: "saas",
        label: "Vertical SaaS",
        description:
          "Custom software for specific industries. Build → deploy → direct customer support.",
        accent: "#6f93b8",
        count: "08 products",
      },
      {
        key: "ai",
        label: "AI Systems / Agents",
        description:
          "Autonomous agents that get work done. Orchestration, RAG, multi-agent.",
        accent: "#5ac8fa",
        count: "08 systems",
      },
      {
        key: "quant",
        label: "Trading experiments",
        description:
          "Personal experiments measuring signals on prediction markets. What I learned: measuring is cheaper than trading.",
        accent: "#ffd60a",
        count: "03 experiments",
      },
      {
        key: "rnd",
        label: "R&D Tools",
        description:
          "Experiments, design tools, computer vision. What I prototype when there's no client.",
        accent: "#bf95f9",
        count: "04 experiments",
      },
    ],
    items: [
      {
        slug: "boletolive",
        category: "saas",
        size: "med",
        year: "2026",
        statuses: ["SHIPPED", "REVENUE"],
        name: "BoletoLive",
        tagline:
          "Online ticketing for a client: Mercado Pago checkout, QR at the door that rejects duplicates and a panel per promoter. Handled a 15,000-person event.",
        highlight: "15,000-person event · idempotency in Postgres · WhatsApp bot",
        stack: [
          "Express",
          "Angular 16",
          "PostgreSQL",
          "Redis + BullMQ",
          "Mercado Pago",
          "Docker",
        ],
        why:
          "Selling tickets online in Argentina is a spike problem: nothing happens for days and then hundreds of purchases land in the minute the organiser posts the link. The client needed to sell without the big platforms' fees and survive that minute without going down.",
        decisions: [
          {
            heading: "Idempotency lives in the database, not the app",
            body:
              "When the buyer double-taps pay or the Mercado Pago webhook arrives twice, a unique index in Postgres with ON CONFLICT stops it. If the anti-duplicate check sits in application code, two parallel instances walk past it; in the database the constraint is singular.",
          },
          {
            heading: "Mercado Pago instead of Stripe",
            body:
              "The Argentine buyer pays with a local card, a transfer or their Mercado Pago balance. Stripe is the better API and the worse conversion: here the payment method people already have wins.",
          },
          {
            heading: "Support is a separate service, not a module",
            body:
              "The WhatsApp bot handling enquiries runs as an external service and talks to BoletoLive over a narrow API: look up a request, match a user, propose an action, list pending ones. It never writes directly to the product's database.",
          },
        ],
        lessons: [
          "In spiky products the bottleneck isn't the average: it's the minute everyone arrives at once. Designing for the average is designing for the day that doesn't matter.",
        ],
      },
      {
        slug: "marketing-engine",
        category: "ai",
        size: "big",
        year: "2026",
        statuses: ["SHIPPED", "REVENUE"],
        name: "marketing-engine",
        tagline:
          "Platform that replaces the community manager with AI: it analyses the brand, generates the visual content, publishes and learns. The client approves from WhatsApp with one tap.",
        highlight: "Sonnet for strategy + Haiku for execution · ~$3.60 USD/month of AI for 20 clients",
        stack: [
          "Fastify + Drizzle",
          "PostgreSQL + Redis",
          "React",
          "Flutter + Riverpod",
          "Claude Sonnet + Haiku",
          "WhatsApp",
        ],
        why:
          "Coaches, nutritionists, restaurant owners and small business owners in Argentina need a social presence and can't afford a community manager. They also don't want to learn marketing or open another app. The pitch is that they open WhatsApp in the morning, approve their post with one tap, and get the metrics that night.",
        decisions: [
          {
            heading: "WhatsApp as the primary frontend, not as a notification",
            body:
              "80% of daily usage happens without opening the app. The Flutter app exists for onboarding and configuration; day-to-day operation lives where the client already is. Asking a restaurant owner to log into a dashboard every day is asking them not to use the product.",
          },
          {
            heading: "Dual AI: Sonnet thinks, Haiku executes",
            body:
              "Sonnet sets the content strategy, which is low frequency and high value. Haiku generates the daily variants, which is high volume and low risk. Measured result: roughly $3.60 USD per month of inference for 20 clients.",
          },
          {
            heading: "Persistent per-client context",
            body:
              "The AI keeps each client's brand, audience, history and metrics. Without it every generation starts from zero and the content reads generic — which is exactly what nobody pays for.",
          },
          {
            heading: "Argentine ecosystem from the start",
            body:
              "Local holiday calendar, pesos, Mercado Pago. A marketing engine that suggests posting on Thanksgiving gets used by nobody here.",
          },
        ],
        lessons: [
          "AI cost per client decides whether the product can carry a local market price. At $3.60 a month for 20 clients, inference stops being the business constraint.",
          "What works for 50 nutritionists improves the service for client 51. The network effect lives in accumulated context, not in user count.",
        ],
      },
      {
        slug: "app-crossfit",
        category: "saas",
        size: "med",
        year: "2026",
        statuses: ["SHIPPED", "REVENUE"],
        name: "app-crossfit",
        tagline:
          "Built for a private client. CrossFit coaching platform with coach and athlete portals, a WOD generator, a recommendation engine, nutrition, payments and analytics. 139 indexed exercises.",
        highlight: "Turborepo monorepo · 139 exercises · dual coach/athlete portal",
        stack: [
          "Next.js 15 + React 19",
          "NestJS",
          "PostgreSQL 16 + Prisma",
          "Redis 7",
          "Turborepo + pnpm",
          "Docker + Nginx",
        ],
        why:
          "CrossFit coaches build WODs in a spreadsheet and send them over WhatsApp. Each athlete's progress tracking lives in the coach's head. That scales to about twenty athletes and then breaks.",
        decisions: [
          {
            heading: "Two portals, not roles over one interface",
            body:
              "Coach and athlete do different things: one programs and measures, the other executes and logs. A single interface with permissions ends up bad for both.",
          },
          {
            heading: "Indexed exercise catalogue before the generator",
            body:
              "The 139 exercises and their attributes are the base of the recommendation engine. A WOD generator on top of a poor catalogue produces routines the coach fixes by hand — and there the product lost its point.",
          },
          {
            heading: "JWT with a Redis blacklist",
            body:
              "When an athlete stops paying, access has to be cut now, not when the token expires. A Redis blacklist gives immediate revocation without hitting the database on every request.",
          },
          {
            heading: "Turborepo monorepo",
            body:
              "The Prisma schema and shared types live in their own packages. API and web consume the same types, so a model change breaks at compile time instead of in production.",
          },
        ],
        lessons: [
          "In coaching products the data that matters isn't the exercise: it's the athlete's progression over time. Modelling that first changed the whole schema.",
        ],
      },
      {
        slug: "aurus",
        category: "saas",
        size: "small",
        year: "2026",
        statuses: ["WIP"],
        name: "aurus",
        tagline:
          "Built for a private client. Vertical management system with 3D visualisation of the space and real-time dashboards. In closed beta.",
        highlight: "3D visualisation + live dashboards · closed beta",
        stack: ["Next.js 16", "React 19", "Prisma", "PostgreSQL", "Three.js", "Cloudinary", "Tailwind v4"],
        why:
          "Management systems in this vertical show state as tables. But the operator thinks in physical space, not rows: they want to see where each thing is, not read a list sorted by identifier.",
        decisions: [
          {
            heading: "3D visualisation as the primary interface, not an extra",
            body:
              "The 3D isn't decoration: it's how the user already understands their operation. Making a table the main screen and putting the 3D in a tab would have been a return to the original problem.",
          },
          {
            heading: "Real-time dashboards",
            body:
              "The state you see has to be the state that is. In an operation that changes through the day, a dashboard that refreshes on page reload becomes fiction within ten minutes.",
          },
        ],
        lessons: [
          "When the user thinks in space, the table is the wrong abstraction no matter how complete it is.",
        ],
      },
      {
        slug: "autopay",
        category: "saas",
        size: "big",
        year: "2026",
        statuses: ["WIP"],
        name: "autopay",
        tagline:
          "Built for a private client, in validation. Automatic reconciliation of bank-transfer payments. Under 1% cost versus the 4–7% payment gateways charge. Multi-tenant, with a dashboard and an API.",
        highlight: "Unique-cents amount · confirmed by the money that arrived, not the photo",
        stack: [
          "Express",
          "Postgres 18",
          "BullMQ + Redis",
          "React",
          "Claude SDK",
          "Docker",
          "argon2 + secretbox",
        ],
        why:
          "To avoid gateway fees, thousands of Argentine businesses take payment by bank transfer. But every sale turns into paperwork: send the account number, get a photo of the receipt over WhatsApp, check by hand whether the amount is right, whether it's from who they claim, whether it's forged, whether it was used before. And worst of all: nobody verifies the money actually landed. 50 sales means 50 manual checks, every day.",
        decisions: [
          {
            heading: "A unique amount as the identifier",
            body:
              "Instead of reading the receipt, every charge gets a unique amount with non-repeating cents. Reconciliation stops depending on an image that can be photoshopped and starts depending on the real bank movement. The receipt becomes unnecessary.",
          },
          {
            heading: "Multi-tenant with RLS from day one",
            body:
              "Auth, sessions, API keys and per-tenant isolation in Postgres with row-level security. Retrofitting multi-tenancy is a data migration with downtime; doing it first costs a week.",
          },
          {
            heading: "A queue for everything that touches money",
            body:
              "No verification runs inside the request. Everything goes through a queue with retries. If the bank or WhatsApp go down the charge isn't lost: it stays pending and resolves when they come back.",
          },
          {
            heading: "Secrets encrypted with secretbox, never plaintext",
            body:
              "Each tenant's credentials are encrypted at rest. A database dump is not a total security incident. Unit tests cover the crypto module, because it's the one that must not fail silently.",
          },
        ],
        lessons: [
          "I wrote the commercial validation doc before finishing the product. The goal at this stage isn't to sell or build more: it's to learn whether the problem hurts enough to pay for.",
          "Distrust of payment gateways is a business problem, not a technical one. The technical solution only matters if it addresses the distrust too.",
        ],
      },
      {
        slug: "whatsapp-mcp",
        category: "ai",
        size: "med",
        year: "2026",
        statuses: ["SHIPPED", "LAB"],
        name: "whatsapp-mcp",
        tagline:
          "MCP server that connects WhatsApp to Claude Code. Read messages, transcribe audio, analyze images — from the terminal, with your codebase context already loaded.",
        highlight: "MCP server · Baileys + SQLite · code context and client in one place",
        stack: [
          "MCP SDK",
          "Baileys",
          "better-sqlite3",
          "TypeScript",
          "Express",
        ],
        links: [{ label: "GitHub", href: "https://github.com/emawritz/whatsapp-mcp" }],
        why:
          "The real unlock isn't reading messages. It's that Claude Code already knows your project — the architecture, the decisions, the debt — and now it also knows what your client just said. You can ask it to diagnose the bug the client described on WhatsApp without translating anything between two windows.",
        decisions: [
          {
            heading: "MCP instead of one more bot",
            body:
              "A WhatsApp bot lives beside the work. An MCP server lives inside the agent that already holds the code context. That's the difference between another inbox and a tool.",
          },
          {
            heading: "Baileys, not the official Cloud API",
            body:
              "A personal session sees all the real chats, not only those of a verified business number. For supporting your own clients that's what's needed. The cost is handling the session carefully.",
          },
          {
            heading: "Local SQLite, nothing in the cloud",
            body:
              "Messages stay on the machine. It's the only defensible option for a tool that reads private client conversations.",
          },
        ],
        lessons: [
          "MCP servers are the right shape for connecting systems to the agent that already has your context, instead of building one more integration that lives isolated.",
        ],
      },
      {
        slug: "leadhub",
        category: "ai",
        size: "small",
        year: "2026",
        statuses: ["SHIPPED"],
        name: "LeadHub",
        tagline:
          "Search \"hardware stores in Quilmes\" and it pulls the businesses from Google Maps with email, WhatsApp, tax ID and socials, deduplicated. Then filter them, export to CSV or work them in a CRM-style pipeline. Runs on your machine.",
        highlight: "open source · MIT · scraping + enrichment + self-hosted CRM",
        stack: ["TypeScript", "Playwright", "Fastify", "Drizzle", "PostgreSQL", "React"],
        links: [{ label: "GitHub", href: "https://github.com/emawritz/leadhub" }],
        why:
          "Prospecting local businesses by hand means copying from Google Maps into a spreadsheet. I wanted a tool that searches, fills in contact data by visiting each business's website, and leaves the leads ready to work.",
        decisions: [
          {
            heading: "Idempotent ingest",
            body:
              "Every business has a dedup key: re-running a search updates the data and never duplicates it.",
          },
          {
            heading: "Pure logic split from I/O",
            body:
              "Dedup, tax ID and email validation, scoring and export live in a package with no I/O, tested with Vitest. The scraper, API and web app all use it.",
          },
          {
            heading: "OpenStreetMap as a fallback source",
            body:
              "Google Maps throws captchas; OpenStreetMap doesn't. Two sources means no single point of failure.",
          },
        ],
        lessons: [
          "The most valuable data isn't on Google Maps but on the business's own website: email, tax ID and WhatsApp come from there.",
        ],
      },
      {
        slug: "jobs-pipeline",
        category: "ai",
        size: "big",
        year: "2026",
        statuses: ["SHIPPED", "LAB"],
        name: "jobs-pipeline",
        tagline:
          "Local agent that runs a senior job hunt end-to-end: scrapes 16 sources, scores with Claude, drafts cover letters, fills ATS forms and tracks replies and bounces.",
        highlight: "16 sources · Sonnet + Haiku · MIT · runs locally",
        stack: [
          "TypeScript",
          "Node 22",
          "Playwright",
          "Claude Sonnet + Haiku",
          "cheerio",
          "Google APIs",
        ],
        links: [{ label: "GitHub", href: "https://github.com/emawritz/jobs-pipeline" }],
        why:
          "A senior remote application, done right, costs about 22 minutes: read the job description, write the cover letter, fill the ATS form, log it. Fifty applications a week is 18 hours gone before you write a single line of real code. If you've been hunting for more than two weeks you already know how it ends: copy-pasted cover letters, forgotten follow-ups, two thirds of your sends going to bounced inboxes, and applying twice to the same role without noticing.",
        decisions: [
          {
            heading: "Runs locally, not as a service",
            body:
              "The data is the complete history of your job hunt. None of it leaves the machine. It also avoids shared rate limits and a third-party service knowing which companies you're applying to.",
          },
          {
            heading: "Haiku to classify, Sonnet to write",
            body:
              "Scoring hundreds of listings is a volume task: it goes to the cheap model. Drafting a cover letter a human will read is a quality task: it goes to the best one. Same routing pattern I use in production.",
          },
          {
            heading: "Playwright for ATS forms, not APIs",
            body:
              "ATS platforms have no public API. Automating the real form is more fragile but it's the only thing that exists. The alternative was not automating the step that eats the most time.",
          },
          {
            heading: "Track bounces, not just sends",
            body:
              "A send to a dead inbox looks identical to a successful one in any spreadsheet. Measuring bounces is what revealed that two thirds of the effort was going nowhere.",
          },
        ],
        lessons: [
          "The agent does the boring 80% so the hours go to the 20% that decides: prepping the call, refining the pitch, writing the code that closes the contract.",
          "Automating your own process before selling it to anyone is the fastest way to find out where the real work was.",
        ],
      },
      {
        slug: "siena-abastecimiento",
        category: "saas",
        size: "small",
        year: "2026",
        statuses: ["SHIPPED"],
        name: "Siena · Supply Network",
        tagline:
          "Volunteer project to help after the earthquake in Venezuela. Reports from supply centers in Venezuela published automatically to a one-way WhatsApp channel. A PWA with login for the people in charge, a bot for distribution.",
        highlight: "PWA + one-way WhatsApp channel · Fastify + SQLite",
        stack: ["Fastify", "SQLite", "Baileys", "PWA", "pino"],
        why:
          "The people running each supply center needed to report, and subscribers needed to find out, but nobody was going to install an app. WhatsApp was already on every phone: the one-way channel is the medium, not the product.",
        decisions: [
          {
            heading: "A one-way channel, not a group",
            body:
              "A group with hundreds of people becomes noise in a day. The channel lets only the system publish. Subscribers receive; they don't argue.",
          },
          {
            heading: "SQLite instead of Postgres",
            body:
              "One file, zero administration, backup with a cp. At this system's volume, adding Postgres is infrastructure someone will have to maintain for no reason.",
          },
          {
            heading: "PWA instead of a native app",
            body:
              "The people in charge log in from their phone browser. No store, no install, no approval process between a fix and the user.",
          },
        ],
        lessons: [
          "In contexts with limited connectivity and hardware, the channel people already use beats the better-designed interface.",
        ],
      },
      {
        slug: "auditoria-ia-retail",
        category: "ai",
        size: "med",
        year: "2026",
        statuses: ["SHIPPED"],
        name: "AI Audit — retail group",
        tagline:
          "AI audit package for an Argentine retail group. Cut operational time, scale e-commerce and deploy agents under human supervision.",
        highlight: "10 documents · agent portfolio + HITL governance",
        stack: [
          "Typst",
          "Process mapping",
          "Agent portfolio",
          "HITL governance",
          "ROI model",
        ],
        why:
          "A retail group with many stores doesn't need someone to install a chatbot. It needs to know which processes consume time, which ones can be delegated to an agent, which ones can never be delegated, and how the delegated ones get supervised. That diagnosis is the work that precedes writing a line of code.",
        decisions: [
          {
            heading: "Process map before agent portfolio",
            body:
              "First you map where the real operational time goes. The agent portfolio comes out of that map, not out of a generic list of AI use cases.",
          },
          {
            heading: "Human-in-the-loop governance as its own chapter",
            body:
              "Every proposed agent ships with its supervision level defined and who approves what. Without that, the rollout stalls at the first uncomfortable decision — or steamrolls it.",
          },
          {
            heading: "ROI, risk and compliance in the same package",
            body:
              "The deliverable includes ROI, a phased roadmap, risks and compliance. An audit that only says what can be automated isn't actionable for whoever signs.",
          },
        ],
        lessons: [
          "The diagnosis is a deliverable in itself. Charging for understanding the problem before building makes the building start in the right place.",
        ],
      },
      {
        slug: "btc-signals",
        category: "quant",
        size: "small",
        year: "2026",
        statuses: ["LAB"],
        name: "btc-signals",
        tagline:
          "Signal research on BTC: funding rate, perpetuals and spot on 1-hour candles. Backtest, parameter sweep and equity report.",
        highlight: "funding + perp + spot 1h · backtest and sweep in Python",
        stack: ["Python", "pandas", "Parquet", "custom backtester"],
        why:
          "Before putting a bot to trade I wanted to know whether the signal existed. Perpetual funding rate against spot price is the most-cited relationship and the least verified with your own data. Backtest first, bot later — or never.",
        decisions: [
          {
            heading: "Local Parquet instead of hitting the API every time",
            body:
              "Historical funding, perp and spot data lives in Parquet. A parameter sweep that hits the API is slow, rate-limited and not reproducible.",
          },
          {
            heading: "Parameter sweep, not a single backtest",
            body:
              "A backtest with the parameters you liked is an anecdote. The sweep shows whether the result survives variation or whether you were looking at overfitting.",
          },
        ],
        lessons: [
          "Most signals discussed as obvious don't survive a parameter sweep on your own data. Measuring is cheaper than trading.",
        ],
      },
      {
        slug: "reelforge",
        category: "rnd",
        size: "small",
        year: "2026",
        statuses: ["LAB"],
        name: "ReelForge",
        tagline:
          "Personal experiment. Learns the design pattern of a reference short-form video and generates new ones that replicate its style. Free local media stack, Claude Code as the brain, HyperFrames render.",
        highlight: "100% local media stack · a 30 s short rendered in 3 min 16 s on a Mac mini",
        stack: ["Python", "Node", "HyperFrames", "ffmpeg", "Claude Code"],
        links: [{ label: "View project", href: "/en/reelforge" }, { label: "Watch demo (video)", href: "/media/reelforge-gta6.mp4" }, { label: "GitHub", href: "https://github.com/emawritz/reelforge" }],
        why:
          "Short-form video has a repeatable design pattern — cut rhythm, typography, text timing — and replicating it by hand is mechanical work. I wanted to see whether an agent could extract that pattern from a reference video and apply it to new content.",
        decisions: [
          {
            heading: "Free, local media stack",
            body:
              "All processing runs on the machine. Generative video APIs charge per second and don't let you iterate: here the marginal cost of trying another variant is zero.",
          },
          {
            heading: "HyperFrames for rendering, not manual editing",
            body:
              "The render is code, so the learned pattern applies as parameters instead of redoing the edit. A style change is a diff, not an editing session.",
          },
        ],
        lessons: [
          "Separating «learn the pattern» from «render it» makes each part testable on its own. A pipeline doing both at once can't be debugged.",
        ],
      },
      {
        slug: "mini-state-machine",
        category: "rnd",
        size: "small",
        year: "2026",
        statuses: ["SHIPPED"],
        name: "mini-state-machine",
        tagline:
          "Pure, minimal finite state machine for TypeScript. States and transitions in a plain object, zero runtime dependencies. Includes a CLI to run definitions from JSON.",
        highlight: "0 runtime dependencies · send / getState / can / onTransition",
        stack: ["TypeScript", "vitest", "tsx", "CLI"],
        why:
          "I needed a state machine to orchestrate a flow and the options were libraries with far more API than I was going to use. Four methods and one hook cover the whole case; the rest was weight somebody would have to understand at 3 AM.",
        decisions: [
          {
            heading: "Zero runtime dependencies",
            body:
              "A state machine is pure logic. Any dependency here is attack and maintenance surface for nothing.",
          },
          {
            heading: "Definition as a plain object, not a builder",
            body:
              "States and transitions in a serializable object. That's what makes the CLI possible: run a definition from JSON without compiling anything.",
          },
        ],
        lessons: [
          "When the library that exists is ten times bigger than your use case, writing your own fifty lines is usually the correct lazy decision.",
        ],
      },
      {
        slug: "sesion",
        category: "saas",
        size: "big",
        year: "2026",
        statuses: ["SHIPPED", "WIP"],
        name: "Sesión",
        tagline:
          "Practice management SaaS for independent psychologists. Built in 5 days during the Kaszek × Anthropic hackathon 2026.",
        highlight: "200/3000 builders · 5 days · $0.14 per patient",
        stack: [
          "SvelteKit",
          "NestJS",
          "PostgreSQL",
          "Prisma",
          "Tailwind",
          "Claude Sonnet",
          "Claude Opus",
        ],
        links: [
          { label: "Demo", href: "https://app.sesion.com.ar" },
        ],
        why:
          "My therapist told me she was spending 3 hours a week loading appointments, invoices and notes into four different tools. I saw a mature vertical with no decent Argentine SaaS — the ones that exist are expensive or rotten inside. When the Kaszek × Anthropic hackathon opened applications it was the excuse: 5 days, real deadline, now or never.",
        decisions: [
          {
            heading: "SvelteKit over Next",
            body:
              "I needed to ship full UI in 48 hours without ceremonies. Svelte's learning curve is dramatically shorter than Next + React Server Components. For a single dev against the clock, the decision was obvious.",
          },
          {
            heading: "PostgreSQL + Prisma",
            body:
              "I know this stack. I couldn't afford debugging Mongo aggregations at 3 AM on day 4. Prisma gave me versioned migrations and type-safety without thinking.",
          },
          {
            heading: "Claude Sonnet to execute, Opus to advise",
            body:
              "Sonnet generates the automatic post-call session summary (~1500 tokens, $0.14 per patient/month). Opus only kicks in when the family requests a quarterly report or a clinically complex case shows up. Cheap-by-default, expensive-when-needed pattern.",
          },
          {
            heading: "Magic link auth, no social OAuth",
            body:
              "Psychologists don't want cross-app Google/Facebook tracking inside the tool where they store clinical notes. Email + magic link was the right call even though it added onboarding friction.",
          },
        ],
        lessons: [
          "Building solo is 3x faster than working with a team when the problem fits in one head. Communication has non-trivial cost.",
          "Hackathons are worth it: they give you deadline, social validation and a first customer (yourself) on the same plate.",
          "The most-used feature (SMS appointment reminders to patients) I added the last night out of boredom. Lesson: throw in marginal ideas if you have 2 spare hours — sometimes they're the ones that move the product.",
        ],
      },
      {
        slug: "localcenter",
        category: "saas",
        size: "big",
        year: "2024",
        statuses: ["SHIPPED", "REVENUE"],
        name: "LocalCenter",
        tagline:
          "B2B vertical SaaS for Argentine wholesale merchants. 9 paying customers, in production since mid-2025, full ARCA (formerly AFIP) integration (WSAA + WSFE). On Dec 23, 2026 it handled nearly double a normal week's sales and 453 ARCA invoices in one day.",
        highlight: "9 customers · in prod since mid-2025 · ARCA WSAA + WSFE",
        stack: [
          "Express",
          "Drizzle",
          "SQL Server",
          "Redis + BullMQ",
          "Angular 19",
          "Next.js 16",
          "Tauri 2 + Rust",
          "ARCA WSAA + WSFE",
        ],
        links: [{ label: "Website", href: "https://localcenter.com.ar" }],
        why:
          "My dad ran a wholesale business and every system he tried either charged $200k ARS/month or was rotten inside (2008 UI, no API, email support with three-day replies). I built him one. Then I told him «this can be sold» — and we started selling it by word of mouth. Today there are 9 paying customers and I'm the only developer, support and customer success.",
        decisions: [
          {
            heading: "SQL Server over Postgres",
            body:
              "My dad's customers already used Excel + Office and lived in the Microsoft ecosystem. Reducing cultural friction mattered more than the «best stack». When a customer needs an export, it goes straight to .xlsx without conversion.",
          },
          {
            heading: "Angular with Material (now Angular 19)",
            body:
              "I had reusable Angular Material components from another project. Speed-to-start weighed more than framework purity. In 2 weeks I had product, customer, invoice and stock CRUD working.",
          },
          {
            heading: "ARCA: Redis queue with exponential retry",
            body:
              "The ARCA (formerly AFIP) integration (WSAA + WSFE) is the most painful part of the product. Access tokens that expire every 12 hours, aggressive rate limits (3 req/s), undocumented 8001 errors. Solution: Redis queue that stores each pending invoice and retries with exponential backoff. If ARCA is down, the customer invoices anyway and the system syncs when it's back.",
          },
          {
            heading: "Self-hosted on an Argentine VPS",
            body:
              "AWS would have been more expensive and slower for my customers. The Buenos Aires VPS gives <30ms latency for everyone. Argentine compliance is also simpler (data doesn't leave the country).",
          },
          {
            heading: "Direct support, I handle the tickets",
            body:
              "No tier 1, no chatbot. I get more insight from a 15-minute call with a real customer than from 100 surveys. 70% of last year's features came from problems I saw in support.",
          },
        ],
        lessons: [
          "Selling what you already built is 10x easier than selling what you're going to build. Having the first customer (my dad) locked in killed all the validation pressure.",
          "Argentine customers want WhatsApp, not web chat. Learned after 6 months of total silence in my web chat support — the day I turned on WhatsApp Business, I got 12 messages in the first hour.",
          "A boring vertical (electronics wholesale) with high margin and low churn beats a sexy vertical (B2C AI startup) with vanity metrics and 8% monthly churn. Wholesalers don't switch systems easily.",
        ],
      },
      {
        slug: "jarvis",
        category: "ai",
        size: "med",
        year: "2026",
        statuses: ["LAB"],
        name: "JARVIS",
        tagline:
          "Personal experiment to orchestrate Claude Code agents across my local setup. Four machines, four accounts, one brain.",
        highlight: "4 machines · ATLAS · NOVA · PIXEL · NOMAD",
        stack: [
          "Tauri 2",
          "Rust",
          "Svelte 5",
          "Bash",
          "tmux",
          "SSH",
          "Tailscale",
          "Claude Code SDK",
          "macOS · Pop!_OS · Windows 11",
        ],
        links: [{ label: "Landing", href: "https://jarvis-490206.web.app/" }, { label: "GitHub", href: "https://github.com/emawritz/share-sharvis" }],
        why:
          "When I started using Claude Code seriously I realized I filled the context window of a single account in a day. The obvious solution (pay more) didn't solve the real bottleneck: I couldn't think about four problems simultaneously. JARVIS is the system that spawns four parallel agents, each with its own account, attacking different parts of the same problem, and syncs them at the end of each round.",
        decisions: [
          {
            heading: "Tailscale as mesh VPN",
            body:
              "The four machines live in different networks (home, office, mobile). Setting up OpenVPN or WireGuard manually was the first thing I tried — I lost 2 days. Tailscale solved everything in 15 minutes. Lesson: use the right tool when it exists.",
          },
          {
            heading: "tmux as UI",
            body:
              "I didn't want to build a web frontend when a 4-pane tmux grid already does the job. Each pane = one machine + agent. tmux status bar shows load, latency and active account. No polish, full information density.",
          },
          {
            heading: "Bash + Node for orchestration",
            body:
              "Python would have been cleaner but less portable (NOMAD is Windows with WSL). Bash + node is the lowest common denominator. All the parallelization logic lives in ~/jarvis-parallel.sh, 200 lines of bash I know by heart.",
          },
          {
            heading: "Fixed roles per machine",
            body:
              "ATLAS (Mac Mini M4 Pro) = orchestrator. NOVA (i5 + RTX 3060, Windows) = Node backend. PIXEL (Ryzen + RTX 3070, Pop!_OS) = frontend + GPU heavy. NOMAD (Ryzen 7 laptop) = mobile + backup. Each machine contributes what it does best, the orchestrator does the matchmaking.",
          },
        ],
        lessons: [
          "Tools you build for yourself are the ones you understand best. If I ever productize JARVIS, it'll be with knowledge of real usage, not market specs.",
          "SSH stdin keepalive is a world of its own. I learned more bash in two weeks of JARVIS than in five years of programming. When a system fails silently, that's where you learn the most.",
          "The context window is a real bottleneck, not invented. People using Claude Code 10hrs/day will reach this conclusion on their own. A cleaned-up version of JARVIS could be a product, but it's still very mine.",
        ],
      },
      {
        slug: "escena",
        category: "saas",
        size: "big",
        year: "2026",
        statuses: ["WIP"],
        name: "Escena",
        tagline:
          "Built for a private client. Marketplace to hire artists for events and content creators for brands, in a single catalog: natural-language search, calendar, booking, Mercado Pago payments, chat and reputation. Deployed demo.",
        highlight: "Natural-language matching · Mercado Pago marketplace · 20 ADRs",
        stack: ["TypeScript", "NestJS 11", "Prisma", "PostgreSQL 16 + pgvector", "Redis", "React 19 + Vite", "Mercado Pago", "Claude", "Vitest + Testcontainers"],
        links: [],
        why:
          "Hiring an artist or a creator today means searching Instagram, asking for availability on WhatsApp and paying by bank transfer with no guarantees. Escena brings both sides together: the buyer describes what they need and gets available profiles with the reason written next to each; talent gets calendar, payments and reputation in one place.",
        decisions: [
          {
            heading: "The database filters, the model explains",
            body:
              "Availability, category and budget are filtered by PostgreSQL. Claude only writes why each profile that already passed the filter is a fit. In the demo, with availability as a score penalty, the best candidate came first even with the date taken, and the text justified it convincingly.",
          },
          {
            heading: "End-to-end idempotency",
            body:
              "Idempotency keys on offer creation, on the Mercado Pago webhook (not just the row: the side effects) and on outgoing charge and refund calls. States are validated transitions, not lists of values.",
          },
          {
            heading: "The race for a date",
            body:
              "Two offers for the same date are resolved by an EXCLUDE USING gist constraint in Postgres. The deadlock between both inserts is retried in the unit of work and reaches the user as \"that date is taken\", not a 500.",
          },
          {
            heading: "No escrow in v1",
            body:
              "Mercado Pago split distributes at payment time, it does not hold until fulfillment, and holding third-party money is regulated. v1 charges with split and leaves escrow for when there is a commercial agreement.",
          },
          {
            heading: "An AI budget that cuts off",
            body:
              "Per-plan limit plus a global platform cap that is actually read and enforced. A cost that is logged and never looked at only warns you with the invoice.",
          },
        ],
        lessons: [
          "A wrong result with a believable explanation is worse than a visible error. Hard constraints belong to the database.",
          "Storage idempotency is not process idempotency: an ON CONFLICT DO UPDATE re-runs side effects on every retry.",
          "An intermittent deadlock in a test is not a flake: it was the real race between two clients for the same date.",
        ],
      },
      {
        slug: "core-agencia",
        category: "saas",
        size: "big",
        year: "2026",
        statuses: ["SHIPPED", "WIP"],
        name: "Core Agencia",
        tagline:
          "Built for a private client. Operations platform for an agency with companies in Argentina, Mexico and the US: how much was invoiced, where the team's time goes and which client is in the red, in ARS, MXN and USD. Deployed to production, being rolled out.",
        highlight: "3 countries · 3 currencies · PostgreSQL with RLS · Playwright e2e",
        stack: [
          "TypeScript",
          "Turborepo",
          "NestJS",
          "React 19 + Vite",
          "PostgreSQL 16 + RLS",
          "Drizzle",
          "better-auth",
          "Zod",
          "Playwright",
          "MCP",
          "Coolify",
        ],
        links: [],
        why:
          "The agency answered its most important questions with loose spreadsheets: how much was invoiced, what each client costs in hours, which one stopped being profitable. With three companies and three currencies, every number was assembled by hand and nobody could reproduce it. Core Agencia is not a CRM or a task manager: it's where those numbers come out with a source you can verify. Designed for about 35 people and 30 clients.",
        decisions: [
          {
            heading: "Isolation in the database, not in the code",
            body:
              "PostgreSQL 16 with Row Level Security. The app connects with a role without superuser and without BYPASSRLS, and a check fails if the connection points to a superuser: with that role, no policy would filter anything. Audit, people logs and costs are append-only tables with split policies and revoked update and delete.",
          },
          {
            heading: "Business rules without database or HTTP",
            body:
              "Turborepo monorepo: React 19 + Vite UI, NestJS API, a worker for Ads sync and closings, an MCP server to operate the system from an agent. Rules live in a pure domain package tested by running it, with 44 numbered constraints across the whole system.",
          },
          {
            heading: "Tests that execute, not simulate",
            body:
              "No Jest or Vitest: every piece that can break silently ships a self-check that actually runs it. The Playwright e2e spins up a disposable PostgreSQL and walks through employee, client, contract, project, tasks, hours, closing, expenses and proposal with two browser sessions.",
          },
          {
            heading: "A team of agents with fixed roles",
            body:
              "I built it with a team of AI agents with fixed roles (product, frontend, backend and QA) orchestrated in Orca. QA validates every delivery with the e2e walkthrough before it reaches main.",
          },
        ],
        lessons: [
          "RLS protects nothing if the app connects as superuser. Check the role, don't trust the policies.",
          "A number the owner reads to decide needs a source you can reproduce. Otherwise people argue about the number, not the decision.",
          "With AI agents, verification is the bottleneck. Without QA running the real walkthrough, moving fast is moving blind.",
        ],
      },
      {
        slug: "agentingk",
        category: "ai",
        size: "med",
        year: "2026",
        statuses: ["WIP"],
        name: "Agentingk",
        tagline:
          "Built for a private client. Multi-tenant conversational AI operators on WhatsApp. Multi-line, anti-ban, human handover, failover to official WABA. Replaces call-center operators.",
        highlight: "Turborepo · Postgres+pgvector · Baileys / OpenWA / WABA",
        stack: [
          "TypeScript",
          "Turborepo",
          "Fastify 5",
          "Next.js 15",
          "Postgres + pgvector",
          "Redis + BullMQ",
          "Baileys",
          "OpenWA",
          "WABA",
          "OpenRouter",
        ],
        links: [],
        why:
          "Most Argentine companies that sell through WhatsApp do it with human operators sitting in front of Chrome all day. Cost is high, turnover is brutal, quality is uneven. What AI does well today (standard queries, lead qualification, product info) covers a big chunk of the work. Agentingk targets that work and leaves the rest to the human via handover.",
        decisions: [
          {
            heading: "Monorepo with strict apps + packages",
            body:
              "Turborepo with three apps (Next 15 dashboard, Fastify orchestrator, Node worker) and seven packages (ai-engine, rag, wa-providers, human-emulation, db, config, shared). Strict TypeScript with exactOptionalPropertyTypes and noUncheckedIndexedAccess. That's the rigor level required when the system has to run 24/7.",
          },
          {
            heading: "Adapter pattern for WhatsApp providers",
            body:
              "BaileysProvider by default (free), OpenWAProvider as alternative, WhatsAppBusinessAPIProvider for official failover. If Meta kills a number, the system migrates itself to the official channel. It's the only way to operate with confidence next to a channel hostile to automation.",
          },
          {
            heading: "LLM router cascade by cost",
            body:
              "Groq Llama 3.3 as default ($0.05/M tokens). Claude Haiku for queries that need longer context. Sonnet only on critical triggers (escalation, big leads, complaints). Cost-per-message matters when you handle thousands of simultaneous chats.",
          },
          {
            heading: "Explicit human emulation",
            body:
              "Package human-emulation with gaussian delays, typing indicators, message splits and warm-up limits. WhatsApp bans accounts that behave «too well». The AI has to write like a tired human, not perfect GPT-4.",
          },
        ],
        lessons: [
          "Operating on hostile channels (Baileys + unofficial WhatsApp) is a constant war. The WABA failover isn't optional — it's the mandatory plan B.",
          "Multi-tenant is 4x harder than single-tenant. Each customer has its own KB, lines, operators, prompts. Without good isolation, one bug breaks everything.",
          "Hybrid RAG (vector + tsvector) beats pure vector for Argentine Spanish. Queries like «how much is the 1/2 chrome pipe» mix substring matching with embeddings.",
        ],
      },
      {
        slug: "lightrag-mcp",
        category: "ai",
        size: "small",
        year: "2026",
        statuses: ["LAB", "OPEN SOURCE"],
        name: "lightrag-mcp",
        tagline:
          "MCP server for LightRAG. Connects Claude Code to a unified knowledge graph + vector store. Python 3.13, voyage AI embeddings, Anthropic API.",
        highlight: "MCP server · LightRAG-HKU · voyage AI",
        stack: ["Python 3.13", "LightRAG", "MCP", "voyageai", "Anthropic"],
        links: [],
        why:
          "LightRAG is graph-based RAG that combines knowledge graph + dense retrieval. It beats pure-vector for multi-hop queries. I wanted to use it from Claude Code without standing up a custom HTTP server — MCP is the right channel.",
        decisions: [
          {
            heading: "MCP as adapter layer",
            body:
              "MCP standardizes the contract between the agent and the data source. Any MCP client (Claude Code, Cline, Zed) can use this server. Reuse > custom.",
          },
        ],
        lessons: [
          "Open protocols like MCP cut work. If a protocol exists and works, the cost of adopting it is always worth it.",
        ],
      },
      {
        slug: "localcenter-balanza",
        category: "saas",
        size: "small",
        year: "2026",
        statuses: ["SHIPPED"],
        name: "balanza-agent",
        tagline:
          "Desktop app (Tauri, Rust + JS) that connects Kretz scales to the LocalCenter system. v1.1.4 in production. Companion to the main product.",
        highlight: "Tauri · Rust · Kretz protocol · v1.1.4 in prod",
        stack: ["Tauri 2", "Rust", "TypeScript", "Kretz protocol"],
        links: [],
        why:
          "My LocalCenter customers sell by weight (cables, rods, electrical materials). Each Kretz scale has its own serial protocol. Without integration, the operator reads the scale by eye and types the number by hand — guaranteed human error. balanza-agent reads the scale via USB and sends the weight to the system without touching the keyboard.",
        decisions: [
          {
            heading: "Tauri over Electron",
            body:
              "Electron weighed 200MB and customers run old Windows machines. Tauri weighs 12MB and opens instantly. For a companion app that doesn't need a browser engine, it was obvious.",
          },
          {
            heading: "Kretz protocol documented by hand",
            body:
              "Kretz doesn't publish specs. I reverse-engineered it with a USB oscilloscope and two hours of patience. I documented the protocol in kretz-protocol/ in case someone else needs it.",
          },
        ],
        lessons: [
          "Hardware integration is 80% patience + 20% code. The day the scale «didn't respond» it was a broken USB cable.",
          "Companion apps are a wildly undervalued way to extend a SaaS. For customers, balanza-agent is worth as much as the entire main app.",
        ],
      },
      {
        slug: "lume",
        category: "rnd",
        size: "big",
        year: "2026",
        statuses: ["LAB"],
        name: "Lume",
        tagline:
          "Personal experiment. «Design websites like Canva. Ship code like a senior.» Multi-Modal Generative Web Design (MMGD). Conversation with AI + visual edit → clean Astro/Next + Tailwind code.",
        highlight: "Full PRD · 7 docs · Next.js prototype",
        stack: ["Next.js", "Astro", "Tailwind v4", "Claude / GPT", "TipTap-like editor"],
        links: [],
        why:
          "Today the non-technical user who wants a website is stuck between two bad options: Webflow/Canva (limited output, lock-in) or hire a dev (slow, expensive). «No-code» tools never generate code a human wants to touch. Lume targets the middle: you describe in Spanish what you want, the AI proposes, you edit visually, and you walk away with a Git repo a dev can maintain.",
        decisions: [
          {
            heading: "MMGD: custom methodology",
            body:
              "Multi-Modal Generative Web Design separates intent (what you want) from form (how it looks) and emits three outputs: design tokens, Astro/Next components, and a reusable PRD. That separation is what allows the code to be clean instead of LLM-generated gobbledygook.",
          },
          {
            heading: "Output target: Astro/Next + Tailwind",
            body:
              "Not static HTML, not «export to Wix». Real repos with package.json, CI/CD ready, deploy to Vercel/Netlify. If the AI doesn't generate code you'd touch, it's noise.",
          },
          {
            heading: "Visual editor over the AST, not the DOM",
            body:
              "When the user drags a component, it edits the Astro AST and regenerates the code. No inline CSS injected. The result is code that looks human-written.",
          },
        ],
        lessons: [
          "Writing the whole PRD before typing a single line of code hurts but saves months. I already know which problems are MVP and which are v2.",
          "Custom methodologies (MMGD) are a thinking tool, not marketing. They help me defend decisions when the pressure to «do what Framer does» shows up.",
        ],
      },
      {
        slug: "fb-marketplace-search",
        category: "rnd",
        size: "small",
        year: "2026",
        statuses: ["LAB"],
        name: "fb-marketplace-search",
        tagline:
          "FB Marketplace scraping + visual ranking with local CLIP embeddings (MPS / CUDA / CPU). You search «rubber membrane» and it sorts listings by visual similarity against an image of yours.",
        highlight: "Local CLIP · MPS / CUDA / CPU · FastAPI + React",
        stack: ["Python", "Apify", "CLIP", "FastAPI", "Vite", "React 19", "Tailwind v4"],
        links: [],
        why:
          "Searching for specific materials on FB Marketplace is horrible: the algorithm shows you tangential stuff, titles lie, you can't filter by «looks like this». I built it because I needed to find exactly one rubber membrane and FB returned tires. Five hours later it worked.",
        decisions: [
          {
            heading: "Local CLIP instead of API",
            body:
              "OpenAI embeddings cost money and are slow over the network. CLIP runs locally on Apple Silicon (MPS) in 200ms per image. Once embeddings are computed, ranking is pure cosine.",
          },
        ],
        lessons: [
          "Tools you build to solve your own problem are the ones you finish best. I had no client, just need.",
          "CLIP is absurdly useful for almost any visual similarity task. If your product involves images, it should be in your stack.",
        ],
      },
    ],
    thinking: {
      eyebrow: "How I think",
      title: { lead: "Five principles", accent: "I apply." },
      intro:
        "These aren't axioms. They're things I learned by building, failing and killing projects. Each one came with a receipt.",
      principles: [
        {
          title: "Start with real data before UI.",
          body:
            "I designed screens for a full day before checking whether the API gave me the data I needed. It didn't. I had to redesign everything. Now: data and endpoints first, UI after.",
          learnedFrom: "sesion",
        },
        {
          title: "Boring vertical > sexy vertical.",
          body:
            "Argentine wholesalers aren't pitch-deck material. But they pay on time, don't switch systems and a well-fixed bug earns you two years of loyalty. Learned with LocalCenter.",
          learnedFrom: "localcenter",
        },
        {
          title: "Build solo until you can't.",
          body:
            "When the problem fits in one head, the team is overhead. JARVIS works because it's just me deciding everything. I add people when the bottleneck is speed, not ego.",
          learnedFrom: "jarvis",
        },
        {
          title: "Killing is harder than building.",
          body:
            "Each dead project cost me months. The signal to kill is never loud — it's absence: customer silence, no urge to touch the code, metrics you lie about in conversation. When you see it, kill.",
          learnedFrom: "",
        },
        {
          title: "Customers don't want features, they want the problem to go away.",
          body:
            "I added 12 Excel reports to LocalCenter that nobody used while the customer just wanted it to «stop throwing error 8001 when I invoice». An hour fixing that error moved more than three months of new features.",
          learnedFrom: "localcenter",
        },
      ],
    },
    footer: {
      closingLine: "If any of this resonated, write to me.",
      ctaLabel: "Let's talk →",
    },
    ui: {
      readMore: "See detail",
      readLess: "Close",
      stackLabel: "STACK",
    },
  },
  dock: {
    label: "Dock",
    items: [
      { label: "GitHub", href: "https://github.com/emawritz" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/emanuel-cejas/" },
      { label: "Email", href: "mailto:emanuel.cejas.ar@gmail.com" },
      { label: "Duvaltech", href: "https://duvaltech.com.ar" },
      { label: "Sesión", href: "https://app.sesion.com.ar" },
    ],
  },
  footer: {
    left: "© {year} Emanuel Cejas · Built solo with Astro + Tailwind",
    right: "v0.1.0 · {date}",
  },
  windowFile: {
    sesion: "sesion.app",
    jarvis: "jarvis.app",
    localcenter: "localcenter.app",
  },
};

export const dictionaries: Record<Locale, Dict> = { es, en };

export function getDict(locale: Locale): Dict {
  return dictionaries[locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === "es" ? "en" : "es";
}

export function localePath(locale: Locale): string {
  return locale === "es" ? "/" : "/en/";
}
