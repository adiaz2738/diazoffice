// Content for the buyer roadmap page (/buyers-guide/roadmap, /es/guia-del-comprador/hoja-de-ruta).
// Wording matches the printable handouts in public/handouts. Change both together.
import type { Lang } from "@/lib/i18n";

export const roadmapPaths = {
  en: "/buyers-guide/roadmap",
  es: "/es/guia-del-comprador/hoja-de-ruta",
} as const;

export const roadmapPdf = {
  en: "/handouts/buyer-roadmap.pdf",
  es: "/handouts/hoja-de-ruta-del-comprador.pdf",
} as const;

export type Stage = {
  number: string;
  title: string;
  when: string;
  you: string[];
  me: string[];
  chapter: { label: string; href: string };
};

export type RoadmapCopy = {
  metaTitle: string;
  metaDescription: string;
  backToGuide: string;
  guideHref: string;
  eyebrow: string;
  title: string;
  intro: string;
  youLabel: string;
  meLabel: string;
  readChapter: string;
  stages: Stage[];
  escrowEyebrow: string;
  escrowTitle: string;
  escrowIntro: string;
  escrowSteps: { day: string; title: string; text: string }[];
  /** Which escrow step gets the red highlight (default 3, the Day 17 step). */
  escrowBigIndex?: number;
  calloutTitle: string;
  calloutText: string;
  /** Optional boxes after the callout, e.g. the seller's "Your part during escrow". */
  extras?: { title: string; items: string[]; note?: string }[];
  downloadTitle: string;
  downloadText: string;
  downloadButton: string;
  hubCardLabel: string;
  hubCardTitle: string;
  hubCardText: string;
};

export const roadmapCopy: Record<Lang, RoadmapCopy> = {
  en: {
    metaTitle: "Your Road to Keys: the home buying roadmap",
    metaDescription:
      "The four stages of buying a home in Monterey County on one page: what you do, what I do for you, and what happens in escrow, with a printable PDF.",
    backToGuide: "Buyer's Guide",
    guideHref: "/buyers-guide",
    eyebrow: "Buying a home in Monterey County",
    title: "Your Road to Keys",
    intro: "Four stages. What you do, what I do for you, and what comes next.",
    youLabel: "You",
    meLabel: "I'll",
    readChapter: "Read the chapter",
    stages: [
      {
        number: "01",
        title: "Get ready",
        when: "Before you start looking",
        you: [
          "Talk to the lender and get pre-approved",
          "Gather pay stubs, tax returns and bank statements",
          "Tell me what matters most in your next home",
        ],
        me: [
          "Connect you with a lender I trust",
          "Show you what homes like yours actually sell for",
          "Set up a search that sends you matches",
        ],
        chapter: { label: "Getting financed", href: "/buyers-guide/getting-financed" },
      },
      {
        number: "02",
        title: "Find it",
        when: "As long as it takes",
        you: [
          "Tour homes and tell me what you think",
          "Sign the buyer agreement before private showings (California requires it)",
          "Keep your finances steady: no new debt",
        ],
        me: [
          "Send homes that fit as soon as they hit the market",
          "Check disclosures, price history and red flags early",
          "Give you my honest read on value",
        ],
        chapter: { label: "Areas at a glance", href: "/buyers-guide/areas-at-a-glance" },
      },
      {
        number: "03",
        title: "Make it yours",
        when: "When you find the one",
        you: [
          "Decide price, deposit (usually about 3%) and deadlines",
          "Choose yes or no on liquidated damages and arbitration",
          "Sign the offer once you're comfortable",
        ],
        me: [
          "Pull recent sales to set a smart price",
          "Call the listing agent to learn what the seller wants",
          "Go through the contract with you page by page",
        ],
        chapter: { label: "Offers and closing", href: "/buyers-guide/offers-and-closing" },
      },
      {
        number: "04",
        title: "Escrow to keys",
        when: "About 30 days",
        you: [
          "Wire your deposit within 3 business days",
          "Pay for inspections and the appraisal",
          "Remove contingencies in writing when it's time",
        ],
        me: [
          "Schedule inspections and go over every report with you",
          "Track every deadline and call you before each one",
          "Negotiate repairs or credits, then get you to closing",
        ],
        chapter: { label: "What it costs", href: "/buyers-guide/what-it-costs" },
      },
    ],
    escrowEyebrow: "Stage 04, up close",
    escrowTitle: "Escrow at a Glance",
    escrowIntro:
      "About 30 days from accepted offer to keys. Days count from the day the seller accepts, and every deadline can be changed in the offer.",
    escrowSteps: [
      { day: "Day 0", title: "Offer accepted", text: "Escrow opens and the clock starts" },
      { day: "Day 3", title: "Deposit", text: "Wire it to escrow within 3 business days" },
      { day: "Day 7", title: "Disclosures", text: "Seller sends disclosures and reports" },
      {
        day: "Day 17",
        title: "Contingencies",
        text: "Inspections, appraisal, loan and insurance checked. You remove them in writing",
      },
      {
        day: "~5 days before",
        title: "Sign & walk through",
        text: "Loan documents with a notary, then a final walkthrough",
      },
      { day: "Closing", title: "Keys", text: "The sale records with the county and the home is yours" },
    ],
    calloutTitle: "Day 17 is the big one.",
    calloutText:
      "While your contingencies are in place, you can cancel for an issue they cover (the home, the appraisal, the loan) and generally get your deposit back. Once you remove them, your deposit is at risk if you back out. I'll call you before every deadline, and we only remove a contingency when it's time.",
    downloadTitle: "Want it on paper?",
    downloadText: "The same roadmap on two printable pages, with the offer choices and what you'll pay along the way.",
    downloadButton: "Download the printable version (PDF)",
    hubCardLabel: "Roadmap",
    hubCardTitle: "Your Road to Keys",
    hubCardText: "The whole process on one page: four stages, what you do, what I do, and escrow at a glance.",
  },
  es: {
    metaTitle: "Su camino a las llaves: la hoja de ruta para comprar casa",
    metaDescription:
      "Las cuatro etapas para comprar casa en el condado de Monterey en una sola página: lo que usted hace, lo que yo hago por usted y lo que pasa en el escrow, con un PDF para imprimir.",
    backToGuide: "Guía del comprador",
    guideHref: "/es/guia-del-comprador",
    eyebrow: "Comprar casa en el condado de Monterey",
    title: "Su camino a las llaves",
    intro: "Cuatro etapas: lo que usted hace, lo que yo hago por usted y lo que sigue.",
    youLabel: "Usted",
    meLabel: "Yo",
    readChapter: "Lea el capítulo",
    stages: [
      {
        number: "01",
        title: "Prepararse",
        when: "Antes de empezar a buscar",
        you: [
          "Hable con el prestamista y obtenga su pre-aprobación",
          "Reúna talones de pago, declaraciones de impuestos y estados de cuenta",
          "Dígame qué es lo más importante en su próxima casa",
        ],
        me: [
          "Le conecto con un prestamista de confianza",
          "Le muestro en cuánto se venden de verdad casas como la que busca",
          "Preparo una búsqueda que le envía casas que encajan",
        ],
        chapter: { label: "Financiamiento", href: "/es/guia-del-comprador/como-obtener-financiamiento" },
      },
      {
        number: "02",
        title: "Encontrarla",
        when: "El tiempo que haga falta",
        you: [
          "Visite casas y dígame qué piensa",
          "Firme el acuerdo de comprador antes de visitas privadas (lo exige California)",
          "Mantenga sus finanzas estables: nada de deudas nuevas",
        ],
        me: [
          "Le envío casas que encajan en cuanto salen al mercado",
          "Reviso divulgaciones, historial de precios y señales de alerta desde el principio",
          "Le doy mi opinión honesta sobre el valor",
        ],
        chapter: { label: "Las áreas de un vistazo", href: "/es/guia-del-comprador/las-areas-de-un-vistazo" },
      },
      {
        number: "03",
        title: "Hacerla suya",
        when: "Cuando encuentre la indicada",
        you: [
          "Decida el precio, el depósito (normalmente alrededor del 3%) y los plazos",
          "Elija sí o no en daños liquidados y arbitraje",
          "Firme la oferta cuando se sienta cómodo",
        ],
        me: [
          "Reviso ventas recientes para fijar un buen precio",
          "Llamo al agente del vendedor para saber qué busca el vendedor",
          "Repaso el contrato con usted página por página",
        ],
        chapter: { label: "Ofertas y cierre", href: "/es/guia-del-comprador/ofertas-y-cierre" },
      },
      {
        number: "04",
        title: "Del escrow a las llaves",
        when: "Unos 30 días",
        you: [
          "Envíe su depósito por transferencia dentro de 3 días hábiles",
          "Pague las inspecciones y la tasación",
          "Retire las contingencias por escrito cuando sea el momento",
        ],
        me: [
          "Programo las inspecciones y reviso cada reporte con usted",
          "Sigo cada plazo y le llamo antes de cada uno",
          "Negocio reparaciones o créditos y le acompaño hasta el cierre",
        ],
        chapter: { label: "Cuánto cuesta", href: "/es/guia-del-comprador/cuanto-cuesta-comprar" },
      },
    ],
    escrowEyebrow: "La etapa 04, de cerca",
    escrowTitle: "El escrow de un vistazo",
    escrowIntro:
      "Unos 30 días desde que aceptan su oferta hasta las llaves. Los días se cuentan desde que el vendedor acepta, y cada plazo se puede cambiar en la oferta.",
    escrowSteps: [
      { day: "Día 0", title: "Oferta aceptada", text: "Se abre el escrow y empieza el reloj" },
      { day: "Día 3", title: "Depósito", text: "Transfiéralo al escrow dentro de 3 días hábiles" },
      { day: "Día 7", title: "Divulgaciones", text: "El vendedor entrega divulgaciones y reportes" },
      {
        day: "Día 17",
        title: "Contingencias",
        text: "Inspecciones, tasación, préstamo y seguro revisados. Usted las retira por escrito",
      },
      {
        day: "~5 días antes",
        title: "Firmas y recorrido",
        text: "Documentos del préstamo con notario y recorrido final",
      },
      { day: "Cierre", title: "Llaves", text: "La venta se registra en el condado y la casa es suya" },
    ],
    calloutTitle: "El día 17 es el más importante.",
    calloutText:
      "Mientras sus contingencias estén vigentes, puede cancelar por un problema que cubran (la casa, la tasación, el préstamo) y por lo general recuperar su depósito. Una vez que las retira, su depósito está en riesgo si se echa para atrás. Le llamaré antes de cada plazo, y solo retiramos una contingencia cuando sea el momento.",
    downloadTitle: "¿La quiere en papel?",
    downloadText:
      "La misma hoja de ruta en dos páginas para imprimir, con las decisiones de su oferta y lo que pagará en el camino.",
    downloadButton: "Descargue la versión para imprimir (PDF)",
    hubCardLabel: "Hoja de ruta",
    hubCardTitle: "Su camino a las llaves",
    hubCardText:
      "Todo el proceso en una sola página: cuatro etapas, lo que usted hace, lo que yo hago y el escrow de un vistazo.",
  },
};
