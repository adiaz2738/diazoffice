// All interface text for both languages lives here. Page content (MDX) is separate:
// English in src/content/posts, Spanish in src/content/es/posts.
// Timeline data (buyer-timeline-data.ts, seller-timeline-data.ts) carries its own en/es text.
import { primaryNav, type BlogCategorySlug, type PostTopic } from "@/lib/site-config";
import type { Interest, NewsletterTopic, Timeframe } from "@/lib/lead-fields";

export type Lang = "en" | "es";

export const defaultLang: Lang = "en";

export const langMeta: Record<Lang, { dateLocale: string; ogLocale: string; hreflang: string }> = {
  en: { dateLocale: "en-US", ogLocale: "en_US", hreflang: "en" },
  es: { dateLocale: "es-US", ogLocale: "es_US", hreflang: "es" },
};

/** "October 21, 2026" / "21 de octubre de 2026" (long), "Oct 21, 2026" / "21 oct 2026" (short). */
export function formatDate(iso: string, lang: Lang, month: "long" | "short" = "long"): string {
  return new Date(iso).toLocaleDateString(langMeta[lang].dateLocale, {
    year: "numeric",
    month,
    day: "numeric",
    timeZone: "UTC",
  });
}

type NavItem = { label: string; href: string };

type Strings = {
  homeHref: string;
  contactHref: string;
  switchLabel: string; // label of the link that goes to the *other* language
  siteTagline: string;
  siteDescription: string;
  nav: NavItem[]; // primary nav (the Contact CTA is separate)
  footerExtraNav: NavItem[];
  header: { contact: string; openMenu: string; closeMenu: string };
  footer: {
    explore: string;
    rights: string;
    kwDisclaimer: string;
    review: string; // "Worked with me?" link to the Google review form
    newsletter: {
      heading: string;
      body: string;
      placeholder: string;
      button: string;
      sending: string;
      success: string;
      genericError: string;
      networkError: string;
      firstName: string;
      topicsLabel: string;
      topics: Record<NewsletterTopic, string>;
      unsubscribe: string;
    };
  };
  post: {
    minRead: string;
    chapter: string;
    chapterOf: (n: number, total: number) => string;
    sources: string;
    backTo: (hubTitle: string) => string;
    updated: string;
    shortAnswer: string;
    keyTakeaways: string;
    toc: string;
    callout: { catch: string; important: string; tip: string; status: string };
    home: string;
    faqHeading: string;
    relatedHeading: string;
    authorHeading: string;
    authorRole: string;
    authorBio: string;
    authorLink: string;
    signup: Record<"history" | "buying" | "selling" | "general", { heading: string; body: string }>;
    signupTalk: string;
    signupTalkLink: string;
  };
  timeline: { eyebrow: string; title: string; source: string; unconfirmed: string };
  categories: Record<BlogCategorySlug, string>;
  topics: Record<PostTopic, string>;
  guides: Record<
    "buyers-guide" | "sellers-guide",
    { title: string; heading: string; intro: string; metaDescription: string }
  >;
  guideEyebrow: string;
  guideEmpty: string;
  blog: {
    navLabel: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    all: string;
    empty: string;
  };
  home: {
    heroAlt: string;
    eyebrow: string;
    heading: string;
    intro: string;
    guidesEyebrow: string;
    guidesTitle: string;
    openGuide: string;
    recentEyebrow: string;
    recentTitle: string;
    recentEmpty: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaButton: string;
  };
  contact: {
    metaTitle: string;
    metaDescription: (name: string, brokerage: string) => string;
    eyebrow: string;
    heading: string;
    direct: string;
    nextHeading: string;
    nextBody: string;
    languageNote: string;
    softHeading: string;
    softBody: string;
    form: {
      name: string;
      phone: string;
      email: string;
      message: string;
      send: string;
      sending: string;
      sentTitle: string;
      sentBody: string;
      genericError: string;
      networkError: string;
      helpHeading: string;
      interests: Record<Interest, string>;
      optional: string;
      timeframe: string;
      timeframeUnset: string;
      timeframes: Record<Timeframe, string>;
      optIn: string;
      sentNext: string;
      nextLinks: { buyers: string; sellers: string; blog: string };
    };
  };
  notFound: { heading: string; body: string; back: string };
};

export const strings: Record<Lang, Strings> = {
  en: {
    homeHref: "/",
    contactHref: "/contact",
    switchLabel: "English",
    siteTagline: "Monterey County, told right.",
    siteDescription:
      "Real estate in Monterey County from a local who's obsessed with how this place became what it is: the adobes, the canneries, the cottages, and the coastline in between.",
    nav: primaryNav,
    footerExtraNav: [
      { label: "Listings", href: "/listings" },
      { label: "FAQ", href: "/faq" },
    ],
    header: { contact: "Contact", openMenu: "Open menu", closeMenu: "Close menu" },
    footer: {
      explore: "Explore",
      rights: "All rights reserved.",
      review: "Worked with me? Leave a Google review",
      kwDisclaimer:
        "Keller Williams Realty, Inc., a franchise company, is an Equal Opportunity Employer and supports the Fair Housing Act. Each Keller Williams® office is independently owned and operated.",
      newsletter: {
        heading: "Notes from the archive",
        body: "New posts on Monterey County history and real estate, roughly twice a month. No spam.",
        placeholder: "you@email.com",
        button: "Join",
        sending: "...",
        success: "You're on the list.",
        genericError: "Something went wrong. Try again.",
        networkError: "Couldn't reach the server. Try again in a moment.",
        firstName: "First name (optional)",
        topicsLabel: "What would you like to get?",
        topics: {
          market_updates: "Market updates",
          blog: "New blog posts and area history",
          listings: "Homes for sale",
        },
        unsubscribe: "Unsubscribe any time.",
      },
    },
    post: {
      minRead: "min read",
      chapter: "Chapter",
      chapterOf: (n, total) => `Chapter ${n} of ${total}`,
      sources: "Sources",
      backTo: (hubTitle) => `Back to the ${hubTitle}`,
      updated: "Updated",
      shortAnswer: "Short answer",
      keyTakeaways: "Key takeaways",
      toc: "In this post",
      callout: { catch: "The catch", important: "Important", tip: "Tip", status: "Program status" },
      home: "Home",
      faqHeading: "Common questions",
      relatedHeading: "Related reading",
      authorHeading: "About the author",
      authorRole: "REALTOR®",
      authorBio:
        "I work with buyers and sellers across Monterey County, plus Santa Cruz and San Benito counties, in English and Spanish.",
      authorLink: "More about me",
      signup: {
        history: {
          heading: "Get the next town-history story",
          body: "New posts on how Monterey County's towns came to be, plus local market updates, a couple of emails a month.",
        },
        buying: {
          heading: "Buying here? Get the next guide chapter by email",
          body: "Short emails on buying in Monterey County, one topic at a time, plus local market updates.",
        },
        selling: {
          heading: "Thinking about selling? Get the next chapter by email",
          body: "Short emails on selling in Monterey County: pricing, prep and what to expect, plus local market updates.",
        },
        general: {
          heading: "Get new posts by email",
          body: "Local market updates, new guide chapters and county history, a couple of emails a month.",
        },
      },
      signupTalk: "Rather talk it through?",
      signupTalkLink: "Send me a message.",
    },
    timeline: {
      eyebrow: "Timeline",
      title: "Key dates",
      source: "Source:",
      unconfirmed: "Unconfirmed — included for context",
    },
    categories: {
      history: "History",
      "real-estate": "Real Estate",
      "buyers-guide": "Buyer's Guide",
      "sellers-guide": "Seller's Guide",
    },
    topics: { buying: "Buying", selling: "Selling" },
    guides: {
      "buyers-guide": {
        title: "Buyer's Guide",
        heading: "Buying a home in Monterey County",
        intro:
          "Straight, no-fluff answers to the questions that actually come up, from your first offer to the walk-through before closing.",
        metaDescription:
          "Everything you need to know about buying a home in Monterey County, from offers to contingencies to closing day.",
      },
      "sellers-guide": {
        title: "Seller's Guide",
        heading: "Selling a home in Monterey County",
        intro:
          "What to know about selling a home in Monterey County, from pricing to the local rules that come up in escrow.",
        metaDescription:
          "What to know about selling a home in Monterey County, from pricing to the local rules that come up in escrow.",
      },
    },
    guideEyebrow: "Tutorials",
    guideEmpty: "Guide articles are in progress. Check back soon.",
    blog: {
      navLabel: "Blog",
      metaDescription: "Monterey County history, real estate market notes, and buyer's guide articles.",
      eyebrow: "The archive",
      title: "Blog",
      all: "All",
      empty: "Nothing in this category yet — check back soon.",
    },
    home: {
      heroAlt: "Waves rolling onto Carmel Beach under a Monterey cypress",
      eyebrow: "Monterey County, California",
      heading: "The history behind the Monterey Peninsula.",
      intro: "Real estate in Monterey County from a local who loves the history.",
      guidesEyebrow: "Tutorials",
      guidesTitle: "Guides",
      openGuide: "Open the guide",
      recentEyebrow: "Recently written",
      recentTitle: "From the archive",
      recentEmpty: "No posts published yet. The first ones are in progress.",
      ctaEyebrow: "Working with me",
      ctaTitle: "A local agent who actually knows why this county looks the way it does.",
      ctaButton: "Get in touch",
    },
    contact: {
      metaTitle: "Contact",
      metaDescription: (name, brokerage) => `Get in touch with ${name}, ${brokerage}.`,
      eyebrow: "Get in touch",
      heading: "Questions about buying, selling, or just the town: send them over.",
      direct: "Direct",
      nextHeading: "What happens next",
      nextBody: "I read every message and reply within a day. If you leave a phone number, I'll usually call.",
      languageNote: "Hablo español.",
      softHeading: "Not ready to talk yet?",
      softBody: "Get a couple of emails a month: local market updates, new guide chapters and a bit of county history.",
      form: {
        name: "Name",
        phone: "Phone",
        email: "Email",
        message: "Message",
        send: "Send message",
        sending: "Sending...",
        sentTitle: "Message sent.",
        sentBody: "I'll get back to you shortly, usually within a day.",
        genericError: "Something went wrong. Try again.",
        networkError: "Couldn't reach the server. Try again in a moment.",
        helpHeading: "What can I help with?",
        interests: {
          buying: "Buying",
          selling: "Selling",
          relocating: "Relocating to the area",
          investing: "Investing",
          exploring: "Just exploring",
        },
        optional: "optional",
        timeframe: "When are you thinking of moving?",
        timeframeUnset: "Not sure yet",
        timeframes: {
          "0-3": "0 to 3 months",
          "3-6": "3 to 6 months",
          "6-12": "6 to 12 months",
          exploring: "Just exploring",
        },
        optIn: "Also send me the monthly newsletter.",
        sentNext: "While you wait:",
        nextLinks: {
          buyers: "Read the Buyer's Guide",
          sellers: "Read the Seller's Guide",
          blog: "Browse the latest posts",
        },
      },
    },
    notFound: {
      heading: "Nothing on record here.",
      body: "This page doesn't exist, or it hasn't been written yet.",
      back: "Back to the homepage",
    },
  },

  es: {
    homeHref: "/es",
    contactHref: "/es/contacto",
    switchLabel: "Español",
    siteTagline: "El condado de Monterey, bien contado.",
    siteDescription:
      "Bienes raíces en el condado de Monterey de la mano de alguien local a quien le apasiona la historia de este lugar: las casas de adobe, las conserveras, las cabañas y la costa.",
    nav: [
      { label: "Guía del comprador", href: "/es/guia-del-comprador" },
      { label: "Guía del vendedor", href: "/es/guia-del-vendedor" },
      { label: "Vecindarios", href: "/es/vecindarios" },
      { label: "Videos", href: "/es/videos" },
      { label: "Sobre mí", href: "/es/sobre-mi" },
    ],
    footerExtraNav: [
      { label: "Propiedades", href: "/es/propiedades" },
      { label: "Preguntas frecuentes", href: "/es/preguntas-frecuentes" },
    ],
    header: { contact: "Contacto", openMenu: "Abrir menú", closeMenu: "Cerrar menú" },
    footer: {
      explore: "Explorar",
      rights: "Todos los derechos reservados.",
      review: "¿Trabajó conmigo? Deje una reseña en Google",
      kwDisclaimer:
        "Keller Williams Realty, Inc., una empresa de franquicias, es un empleador que ofrece igualdad de oportunidades y apoya la Ley de Vivienda Justa (Fair Housing Act). Cada oficina de Keller Williams® es de propiedad y operación independientes.",
      newsletter: {
        heading: "Notas desde el archivo",
        body: "Nuevas publicaciones sobre la historia del condado de Monterey y bienes raíces, más o menos dos veces al mes. Sin spam.",
        placeholder: "su@correo.com",
        button: "Unirse",
        sending: "...",
        success: "Ya está en la lista.",
        genericError: "Algo salió mal. Inténtelo de nuevo.",
        networkError: "No se pudo conectar con el servidor. Inténtelo de nuevo en un momento.",
        firstName: "Nombre (opcional)",
        topicsLabel: "¿Qué le gustaría recibir?",
        topics: {
          market_updates: "Noticias del mercado",
          blog: "Nuevas publicaciones e historia del área",
          listings: "Casas a la venta",
        },
        unsubscribe: "Puede cancelar su suscripción en cualquier momento.",
      },
    },
    post: {
      minRead: "min de lectura",
      chapter: "Capítulo",
      chapterOf: (n, total) => `Capítulo ${n} de ${total}`,
      sources: "Fuentes",
      backTo: (hubTitle) => `Volver a la ${hubTitle}`,
      updated: "Actualizado",
      shortAnswer: "En resumen",
      keyTakeaways: "Puntos clave",
      toc: "En este artículo",
      callout: { catch: "El detalle", important: "Importante", tip: "Consejo", status: "Estado del programa" },
      home: "Inicio",
      faqHeading: "Preguntas frecuentes",
      relatedHeading: "Lecturas relacionadas",
      authorHeading: "Sobre el autor",
      authorRole: "REALTOR®",
      authorBio:
        "Trabajo con compradores y vendedores en todo el condado de Monterey, además de los condados de Santa Cruz y San Benito, en inglés y español.",
      authorLink: "Comuníquese conmigo",
      signup: {
        history: {
          heading: "Reciba la próxima historia del área",
          body: "Nuevas publicaciones sobre cómo nacieron los pueblos del condado de Monterey, más noticias del mercado local, un par de correos al mes.",
        },
        buying: {
          heading: "¿Va a comprar aquí? Reciba el próximo capítulo por correo",
          body: "Correos cortos sobre cómo comprar en el condado de Monterey, un tema a la vez, más noticias del mercado local.",
        },
        selling: {
          heading: "¿Piensa vender? Reciba el próximo capítulo por correo",
          body: "Correos cortos sobre cómo vender en el condado de Monterey: precio, preparación y qué esperar, más noticias del mercado local.",
        },
        general: {
          heading: "Reciba nuevas publicaciones por correo",
          body: "Noticias del mercado local, nuevos capítulos de las guías e historia del condado, un par de correos al mes.",
        },
      },
      signupTalk: "¿Prefiere hablar directamente?",
      signupTalkLink: "Envíeme un mensaje.",
    },
    timeline: {
      eyebrow: "Cronología",
      title: "Fechas clave",
      source: "Fuente:",
      unconfirmed: "Sin confirmar, incluido como contexto",
    },
    categories: {
      history: "Historia",
      "real-estate": "Bienes raíces",
      "buyers-guide": "Guía del comprador",
      "sellers-guide": "Guía del vendedor",
    },
    topics: { buying: "Comprar", selling: "Vender" },
    guides: {
      "buyers-guide": {
        title: "Guía del comprador",
        heading: "Comprar una casa en el condado de Monterey",
        intro:
          "Respuestas claras y directas a las preguntas que de verdad surgen, desde su primera oferta hasta el recorrido final antes del cierre.",
        metaDescription:
          "Todo lo que necesita saber para comprar una casa en el condado de Monterey, desde las ofertas hasta las contingencias y el día del cierre.",
      },
      "sellers-guide": {
        title: "Guía del vendedor",
        heading: "Vender una casa en el condado de Monterey",
        intro:
          "Lo que debe saber para vender una casa en el condado de Monterey, desde el precio hasta las reglas locales que surgen durante el escrow.",
        metaDescription:
          "Lo que debe saber para vender una casa en el condado de Monterey, desde el precio hasta las reglas locales que surgen durante el escrow.",
      },
    },
    guideEyebrow: "Guías",
    guideEmpty: "Los artículos de la guía están en preparación. Vuelva pronto.",
    blog: {
      navLabel: "Blog",
      metaDescription:
        "Historia del condado de Monterey, notas sobre el mercado de bienes raíces y artículos de las guías.",
      eyebrow: "El archivo",
      title: "Blog",
      all: "Todos",
      empty: "Todavía no hay nada en esta categoría. Vuelva pronto.",
    },
    home: {
      heroAlt: "Olas en la playa de Carmel bajo un ciprés de Monterey",
      eyebrow: "Condado de Monterey, California",
      heading: "La historia detrás de la península de Monterey.",
      intro:
        "Bienes raíces en el condado de Monterey con un agente local a quien le encanta su historia.",
      guidesEyebrow: "Guías",
      guidesTitle: "Guías",
      openGuide: "Abrir la guía",
      recentEyebrow: "Publicado recientemente",
      recentTitle: "Artículos recientes",
      recentEmpty: "Todavía no hay artículos publicados en español.",
      ctaEyebrow: "Trabajemos juntos",
      ctaTitle: "Un agente local que sabe por qué este condado luce como luce.",
      ctaButton: "Comuníquese conmigo",
    },
    contact: {
      metaTitle: "Contacto",
      metaDescription: (name, brokerage) => `Comuníquese con ${name}, ${brokerage}.`,
      eyebrow: "Comuníquese conmigo",
      heading: "¿Preguntas sobre comprar, vender o simplemente sobre el área? Envíemelas.",
      direct: "Directo",
      nextHeading: "Qué sigue",
      nextBody: "Leo cada mensaje y respondo en un día. Si deja su número de teléfono, normalmente le llamo.",
      languageNote: "También atiendo en inglés.",
      softHeading: "¿Todavía no está listo para hablar?",
      softBody: "Reciba un par de correos al mes: noticias del mercado local, nuevos capítulos de las guías y un poco de historia del condado.",
      form: {
        name: "Nombre",
        phone: "Teléfono",
        email: "Correo electrónico",
        message: "Mensaje",
        send: "Enviar mensaje",
        sending: "Enviando...",
        sentTitle: "Mensaje enviado.",
        sentBody: "Le responderé pronto, normalmente en un día.",
        genericError: "Algo salió mal. Inténtelo de nuevo.",
        networkError: "No se pudo conectar con el servidor. Inténtelo de nuevo en un momento.",
        helpHeading: "¿En qué le puedo ayudar?",
        interests: {
          buying: "Comprar",
          selling: "Vender",
          relocating: "Mudarse al área",
          investing: "Invertir",
          exploring: "Solo estoy explorando",
        },
        optional: "opcional",
        timeframe: "¿Cuándo piensa mudarse?",
        timeframeUnset: "Todavía no sé",
        timeframes: {
          "0-3": "De 0 a 3 meses",
          "3-6": "De 3 a 6 meses",
          "6-12": "De 6 a 12 meses",
          exploring: "Solo estoy explorando",
        },
        optIn: "Envíeme también el boletín mensual.",
        sentNext: "Mientras tanto:",
        nextLinks: {
          buyers: "Lea la Guía del Comprador",
          sellers: "Lea la Guía del Vendedor",
          blog: "Vea las publicaciones más recientes",
        },
      },
    },
    notFound: {
      heading: "No hay nada registrado aquí.",
      body: "Esta página no existe o todavía no se ha escrito.",
      back: "Volver al inicio",
    },
  },
};

/** Label shown on a post: its topic if set, otherwise its category label. */
export function getPostLabelFor(
  post: { category: BlogCategorySlug; topic?: PostTopic },
  lang: Lang
): string {
  const s = strings[lang];
  if (post.topic) return s.topics[post.topic];
  return s.categories[post.category] ?? post.category;
}
