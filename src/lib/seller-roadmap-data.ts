// Content for the seller roadmap page (/sellers-guide/roadmap, /es/guia-del-vendedor/hoja-de-ruta).
// Wording matches the printable handouts in public/handouts (seller-roadmap.pdf, hoja-de-ruta-del-vendedor.pdf). Change both together.
import type { Lang } from "@/lib/i18n";
import type { RoadmapCopy } from "@/lib/buyer-roadmap-data";

export const sellerRoadmapPaths = {
  en: "/sellers-guide/roadmap",
  es: "/es/guia-del-vendedor/hoja-de-ruta",
} as const;

export const sellerRoadmapPdf = {
  en: "/handouts/seller-roadmap.pdf",
  es: "/handouts/hoja-de-ruta-del-vendedor.pdf",
} as const;

export const sellerRoadmapCopy: Record<Lang, RoadmapCopy> = {
  en: {
    metaTitle: "Your Road to Sold: the home selling roadmap",
    metaDescription:
      "The four stages of selling a home in Monterey County on one page: what you do, what I do for you, and what happens in escrow, with a printable PDF.",
    backToGuide: "Seller's Guide",
    guideHref: "/sellers-guide",
    eyebrow: "Selling a home in Monterey County",
    title: "Your Road to Sold",
    intro: "Four stages. What you do, what I do for you, and what comes next.",
    youLabel: "You",
    meLabel: "I'll",
    readChapter: "Read the chapter",
    stages: [
      {
        number: "01",
        title: "Plan and price",
        when: "Two meetings",
        you: [
          "Walk me through the home and your plans",
          "List updates and repairs, with rough dates",
          "Tell me your timing and any fixed move date",
        ],
        me: [
          "Research recent sales, current listings and what didn't sell",
          "Bring a price range and a net sheet",
          "Go through the listing agreement with you page by page",
        ],
        chapter: { label: "Pricing your home", href: "/sellers-guide/pricing-your-home" },
      },
      {
        number: "02",
        title: "Get ready",
        when: "About 4 to 6 weeks",
        you: [
          "Fill out your disclosures with me",
          "Finish repairs, declutter and deep clean",
          "Decide in writing what stays with the home",
        ],
        me: [
          "Order the pre-listing inspection and city reports",
          "Set the prep timeline and recommend vendors",
          "Schedule photos, 3D tour and floor plan, at no cost to you",
        ],
        chapter: { label: "Preparing your home", href: "/sellers-guide/preparing-your-home" },
      },
      {
        number: "03",
        title: "On the market",
        when: "The first 30 days are the most important",
        you: [
          "Keep the home show-ready",
          "Step out for showings and open houses",
          "Tell me what matters most in an offer",
        ],
        me: [
          "Launch on the MLS and the major home search sites",
          "Track showings and feedback. If they're slow, we talk price early",
          "Compare offers as a whole, not just on price, and negotiate",
        ],
        chapter: { label: "Offers and escrow", href: "/sellers-guide/offers-escrow-and-closing" },
      },
      {
        number: "04",
        title: "Escrow to sold",
        when: "About 30 days",
        you: [
          "Return escrow paperwork quickly",
          "Give access for inspections and the appraisal",
          "Sign with a notary and finish moving out",
        ],
        me: [
          "Track every deadline and call you before each one",
          "Work through repair requests with you",
          "Get you to closing and your proceeds",
        ],
        chapter: { label: "What you walk away with", href: "/sellers-guide/what-you-walk-away-with" },
      },
    ],
    escrowEyebrow: "Stage 04, up close",
    escrowTitle: "Escrow at a Glance",
    escrowIntro:
      "About 30 days from accepted offer to sold. Days count from the day you accept, and every deadline can be changed in the offer or a counter.",
    escrowSteps: [
      { day: "Day 0", title: "Offer accepted", text: "Escrow opens. Return its paperwork quickly" },
      { day: "Day 3", title: "Deposit", text: "The buyer's deposit arrives in escrow" },
      { day: "Day 7", title: "Disclosures", text: "You sign your disclosures and reports" },
      {
        day: "Day 17",
        title: "Contingencies",
        text: "Inspections, appraisal and loan done. The buyer removes them in writing",
      },
      {
        day: "~5 days before",
        title: "Sign & move out",
        text: "Repairs done, notary signing, buyer's final walk-through",
      },
      {
        day: "Closing",
        title: "Sold",
        text: "The deed records, your loan is paid off and proceeds are sent",
      },
    ],
    escrowBigIndex: 3,
    calloutTitle: "Day 17 is the big one.",
    calloutText:
      "Until then, the buyer can cancel for an issue their contingencies cover (the home, the appraisal, the loan) and generally get their deposit back. Contingencies don't end on their own: the buyer has to remove them in writing. If a removal is late, I follow up with the buyer's agent and we decide next steps together.",
    extras: [
      {
        title: "Your part during escrow",
        items: [
          "Paperwork. Return escrow's instructions and Statement of Information quickly.",
          "Reports. City inspection, sewer lateral and water fixture reports can take weeks, so we order them early.",
          "Access. Let in the inspectors and appraiser. Be out for the appraisal, and ideally for inspections too.",
          "Condition. Keep the home as it was, keep up the yard and systems, and don't remove anything included in the sale.",
          "Insurance. Keep your homeowners policy in force until closing.",
          "Moving out. Finish before the final walk-through, and keep receipts for any agreed repairs.",
        ],
      },
      {
        title: "What comes out of the sale price",
        items: [
          "Your loan payoff, paid directly by escrow",
          "Commissions, as agreed in the listing agreement",
          "Escrow and title, your half of escrow and the owner's title policy",
          "County transfer tax and any reports or repairs",
          "Prorated property tax and HOA dues",
        ],
        note: "Your net sheet shows each of these for your home. This page is a guide, not legal or tax advice. Your signed contract sets the actual dates.",
      },
    ],
    downloadTitle: "Want it on paper?",
    downloadText:
      "The same roadmap on two printable pages, with your part during escrow and what comes out of the sale price.",
    downloadButton: "Download the printable version (PDF)",
    hubCardLabel: "Roadmap",
    hubCardTitle: "Your Road to Sold",
    hubCardText: "The whole process on one page: four stages, what you do, what I do, and escrow at a glance.",
  },
  es: {
    metaTitle: "Su camino a la venta: la hoja de ruta para vender su casa",
    metaDescription:
      "Las cuatro etapas para vender su casa en el condado de Monterey en una sola página: lo que usted hace, lo que yo hago por usted y lo que pasa en el escrow, con un PDF para imprimir.",
    backToGuide: "Guía del vendedor",
    guideHref: "/es/guia-del-vendedor",
    eyebrow: "Vender en el condado de Monterey",
    title: "Su camino a la venta",
    intro: "Cuatro etapas: lo que usted hace, lo que yo hago por usted y lo que sigue.",
    youLabel: "Usted",
    meLabel: "Yo",
    readChapter: "Lea el capítulo",
    stages: [
      {
        number: "01",
        title: "Planear y fijar el precio",
        when: "Dos reuniones",
        you: [
          "Me muestra la casa y me cuenta sus planes",
          "Hace una lista de mejoras y reparaciones, con fechas aproximadas",
          "Me dice sus tiempos y cualquier fecha fija de mudanza",
        ],
        me: [
          "Investigo ventas recientes, casas en venta y las que no se vendieron",
          "Le traigo un rango de precio y una hoja de estimado neto",
          "Repaso el contrato de venta con usted página por página",
        ],
        chapter: { label: "El precio de su casa", href: "/es/guia-del-vendedor/el-precio-de-su-casa" },
      },
      {
        number: "02",
        title: "Prepararse",
        when: "Unas 4 a 6 semanas",
        you: [
          "Llena sus divulgaciones conmigo",
          "Termina reparaciones, despeja y limpia a fondo",
          "Decide por escrito qué se queda con la casa",
        ],
        me: [
          "Pido la inspección previa y los reportes de la ciudad",
          "Armo el calendario de preparación y le recomiendo proveedores",
          "Programo fotos, recorrido 3D y plano, sin costo para usted",
        ],
        chapter: { label: "Cómo preparar su casa", href: "/es/guia-del-vendedor/como-preparar-su-casa" },
      },
      {
        number: "03",
        title: "En el mercado",
        when: "Los primeros 30 días son los más importantes",
        you: [
          "Mantiene la casa lista para mostrar",
          "Sale durante las visitas y casas abiertas",
          "Me dice qué es lo más importante en una oferta",
        ],
        me: [
          "Publico la casa en el MLS y en los principales sitios de búsqueda",
          "Sigo las visitas y comentarios. Si hay pocas, hablamos del precio pronto",
          "Comparo las ofertas completas, no solo el precio, y negocio",
        ],
        chapter: { label: "Ofertas y escrow", href: "/es/guia-del-vendedor/ofertas-escrow-y-cierre" },
      },
      {
        number: "04",
        title: "Del escrow a la venta",
        when: "Unos 30 días",
        you: [
          "Devuelve pronto los papeles del escrow",
          "Da acceso para las inspecciones y la tasación",
          "Firma ante notario y termina de mudarse",
        ],
        me: [
          "Sigo cada plazo y le llamo antes de cada uno",
          "Reviso con usted las solicitudes de reparación",
          "Le acompaño hasta el cierre y la entrega de su dinero",
        ],
        chapter: { label: "Cuánto le queda al vender", href: "/es/guia-del-vendedor/cuanto-le-queda-al-vender" },
      },
    ],
    escrowEyebrow: "La etapa 04, de cerca",
    escrowTitle: "El escrow de un vistazo",
    escrowIntro:
      "Unos 30 días de la oferta aceptada a la venta. Los días cuentan desde que usted acepta, y cada plazo se puede cambiar en la oferta o en una contraoferta.",
    escrowSteps: [
      { day: "Día 0", title: "Oferta aceptada", text: "Se abre el escrow. Devuelva pronto sus papeles" },
      { day: "Día 3", title: "Depósito", text: "El depósito del comprador llega al escrow" },
      { day: "Día 7", title: "Divulgaciones", text: "Usted firma sus divulgaciones y reportes" },
      {
        day: "Día 17",
        title: "Contingencias",
        text: "Inspecciones, tasación y préstamo listos. El comprador las retira por escrito",
      },
      {
        day: "~5 días antes",
        title: "Firma y mudanza",
        text: "Reparaciones hechas, firma ante notario, recorrido final del comprador",
      },
      {
        day: "Cierre",
        title: "Vendida",
        text: "Se registra la escritura, se paga su préstamo y recibe su dinero",
      },
    ],
    escrowBigIndex: 3,
    calloutTitle: "El día 17 es el más importante.",
    calloutText:
      "Hasta entonces, el comprador puede cancelar por un problema que cubran sus contingencias (la casa, la tasación, el préstamo) y, por lo general, recuperar su depósito. Las contingencias no se vencen solas: el comprador tiene que retirarlas por escrito. Si se atrasa, yo le doy seguimiento con el agente del comprador y decidimos juntos los siguientes pasos.",
    extras: [
      {
        title: "Su parte durante el escrow",
        items: [
          "Papeles. Devuelva pronto las instrucciones del escrow y la Declaración de Información.",
          "Reportes. Los reportes de la ciudad, del drenaje y de las llaves de agua pueden tardar semanas, así que los pedimos temprano.",
          "Acceso. Deje entrar a los inspectores y al tasador. No esté en casa durante la tasación y, de preferencia, tampoco en las inspecciones.",
          "Condición. Mantenga la casa como estaba, cuide el jardín y los sistemas, y no se lleve nada incluido en la venta.",
          "Seguro. Mantenga su seguro de casa vigente hasta el cierre.",
          "Mudanza. Termine antes del recorrido final y guarde los recibos de las reparaciones acordadas.",
        ],
      },
      {
        title: "Lo que sale del precio de venta",
        items: [
          "El pago de su préstamo, que el escrow paga directamente",
          "Las comisiones, según el contrato de venta",
          "Escrow y título, su mitad del escrow y la póliza de título del dueño",
          "El impuesto de transferencia del condado y cualquier reporte o reparación",
          "Impuestos de propiedad y cuotas de HOA prorrateados",
        ],
        note: "Su hoja de estimado neto muestra cada uno para su casa. Esta página es una guía, no asesoría legal ni fiscal. Su contrato firmado fija las fechas reales.",
      },
    ],
    downloadTitle: "¿La quiere en papel?",
    downloadText:
      "La misma hoja de ruta en dos páginas para imprimir, con su parte durante el escrow y lo que sale del precio de venta.",
    downloadButton: "Descargue la versión para imprimir (PDF)",
    hubCardLabel: "Hoja de ruta",
    hubCardTitle: "Su camino a la venta",
    hubCardText:
      "Todo el proceso en una sola página: cuatro etapas, lo que usted hace, lo que yo hago y el escrow de un vistazo.",
  },
};
