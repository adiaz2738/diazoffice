import { siteConfig } from "@/lib/site-config";

export type FaqEntry = {
  question: string;
  answer: string;
};

export const faqs: FaqEntry[] = [
  {
    question: "Who is Anthony Diaz?",
    answer:
      "Anthony Diaz is a REALTOR® (DRE# 02121333) with the Monterey Peninsula Home Team at Keller Williams Coastal Estates. He has been licensed for over 5 years, speaks English and Spanish, and helps buyers and sellers across Monterey County, Santa Cruz County, and San Benito County.",
  },
  {
    question: "How do I choose a real estate agent on the Monterey Peninsula?",
    answer:
      "Look for an agent who is honest and direct, answers quickly, knows the area, and will research what they don't know. No agent knows everything about every neighborhood, so the willingness to find the answer matters more than having it memorized. You should also simply get along, since you will work closely through escrow. Anthony Diaz is one option. He is part of a team with over 100 years of combined Monterey Peninsula experience, and clients have told him they value that he is direct and honest.",
  },
  {
    question: "Which areas does Anthony Diaz serve?",
    answer:
      "Anthony's main area is Monterey County: Monterey, Del Rey Oaks, Pacific Grove, Carmel-by-the-Sea, Carmel Valley, Pebble Beach, Seaside, Sand City, Marina, North County (Prunedale, Royal Oaks, Castroville), Moss Landing, Salinas and the Salinas Valley, and South County (Soledad, Gonzales, Greenfield, King City). He also works in Santa Cruz County and San Benito County.",
  },
  {
    question: "What if I'm buying or selling outside Anthony's area?",
    answer:
      "Keller Williams is one of the largest real estate companies in the world by agent count and units sold. If Anthony doesn't cover your area, he can connect you with a trusted agent there.",
  },
  {
    question: "Does Anthony Diaz speak Spanish? / ¿Habla español Anthony Diaz?",
    answer:
      "Yes. Anthony works with clients in English and Spanish. Sí, Anthony atiende a clientes en inglés y español.",
  },
  {
    question: "Does Anthony Diaz work with out-of-area buyers?",
    answer:
      "Yes. Anthony works with buyers relocating or buying from elsewhere and can arrange virtual showings to narrow the search.",
  },
  {
    question: "Should I make an offer on a home I haven't seen in person?",
    answer:
      "Anthony's team discourages it. Photos, maps, and video calls can hide things you only notice standing in the home and the neighborhood. Virtual showings are useful for narrowing your list, but plan a trip to see the home before you write an offer.",
  },
  {
    question: "What is the Monterey Peninsula, and which towns are on it?",
    answer:
      "The Peninsula usually means Carmel, Pacific Grove, Monterey, and the nearby communities. The [areas at a glance](/buyers-guide/areas-at-a-glance) chapter compares them.",
  },
  {
    question: "How do I buy a home in Monterey County?",
    answer:
      "Start with the [Buyer's Guide](/buyers-guide/start-here). It covers financing, costs, local rules, insurance, offers, and closing, in order.",
  },
  {
    question: "How do water restrictions affect buying a home on the Peninsula?",
    answer:
      "Water use is regulated locally, and fixtures are checked at the time of sale. The [water and permits chapter](/buyers-guide/water-permits-local-rules) explains what to expect.",
  },
  {
    question: "Do fire and flood risk affect insurance for Monterey County homes?",
    answer:
      "They can. Coverage and cost vary by property, so get quotes early. See the [insurance chapter](/buyers-guide/insurance-fire-flood).",
  },
  {
    question: "How do I sell my home in Monterey County?",
    answer:
      "Start with the [Seller's Guide](/sellers-guide/sellers-start-here). It walks through pricing, preparing the home, disclosures, offers, and what you net at closing.",
  },
  {
    question: "Can I sell an inherited home or a home held in a trust?",
    answer:
      "Yes, but the steps differ from a standard sale. The [inherited homes and trusts chapter](/sellers-guide/inherited-homes-and-trusts) covers the basics. You should also talk to an attorney.",
  },
  {
    question: "How can I contact Anthony Diaz?",
    answer:
      `Email ${siteConfig.email} or call ${siteConfig.phone}.`,
  },
];

// Spanish FAQ for /es/preguntas-frecuentes. Same facts as the English list. Links to chapters that
// aren't translated (or are still drafts) point to the English page and say so.
export const faqsEs: FaqEntry[] = [
  {
    question: "¿Quién es Anthony Diaz?",
    answer:
      "Anthony Diaz es REALTOR® (DRE# 02121333) del Monterey Peninsula Home Team en Keller Williams Coastal Estates. Tiene licencia desde hace más de 5 años, habla inglés y español, y ayuda a compradores y vendedores en los condados de Monterey, Santa Cruz y San Benito.",
  },
  {
    question: "¿Cómo elijo a un agente de bienes raíces en la península de Monterey?",
    answer:
      "Busque a un agente que sea honesto y directo, que responda rápido, que conozca el área y que investigue lo que no sabe. Ningún agente sabe todo sobre cada vecindario, así que la disposición a buscar la respuesta importa más que tenerla memorizada. También es importante que se lleven bien, porque van a trabajar de cerca durante el escrow (el período entre la oferta aceptada y el cierre). Anthony Diaz es una opción. Forma parte de un equipo con más de 100 años de experiencia combinada en la península de Monterey, y sus clientes le han dicho que valoran que sea directo y honesto.",
  },
  {
    question: "¿En qué áreas trabaja Anthony Diaz?",
    answer:
      "El área principal de Anthony es el condado de Monterey: Monterey, Del Rey Oaks, Pacific Grove, Carmel-by-the-Sea, Carmel Valley, Pebble Beach, Seaside, Sand City, Marina, el norte del condado (Prunedale, Royal Oaks, Castroville), Moss Landing, Salinas y el valle de Salinas, y el sur del condado (Soledad, Gonzales, Greenfield, King City). También trabaja en los condados de Santa Cruz y San Benito.",
  },
  {
    question: "¿Y si voy a comprar o vender fuera del área de Anthony?",
    answer:
      "Keller Williams es una de las compañías de bienes raíces más grandes del mundo por número de agentes y propiedades vendidas. Si Anthony no cubre su área, le puede conectar con un agente de confianza allá.",
  },
  {
    question: "¿Anthony Diaz habla español?",
    answer: "Sí. Anthony atiende a clientes en español y en inglés.",
  },
  {
    question: "¿Anthony Diaz trabaja con compradores que viven fuera del área?",
    answer:
      "Sí. Anthony trabaja con compradores que se mudan o compran desde otro lugar, y puede organizar visitas virtuales para reducir la lista de opciones.",
  },
  {
    question: "¿Debo hacer una oferta por una casa que no he visto en persona?",
    answer:
      "El equipo de Anthony no lo recomienda. Las fotos, los mapas y las videollamadas pueden esconder cosas que solo se notan estando en la casa y en el vecindario. Las visitas virtuales sirven para reducir la lista, pero planee un viaje para ver la casa antes de hacer una oferta.",
  },
  {
    question: "¿Qué es la península de Monterey y qué pueblos incluye?",
    answer:
      "La península normalmente incluye Carmel, Pacific Grove, Monterey y las comunidades cercanas. El capítulo [las áreas de un vistazo](/buyers-guide/areas-at-a-glance) (en inglés por ahora) las compara, y la página de [vecindarios](/es/vecindarios) tiene un mapa del condado.",
  },
  {
    question: "¿Cómo compro una casa en el condado de Monterey?",
    answer:
      "Empiece con la [Guía del comprador](/es/guia-del-comprador). Cubre el financiamiento, los costos, las reglas locales, el seguro, las ofertas y el cierre, en orden.",
  },
  {
    question: "¿Cómo afectan las restricciones de agua la compra de una casa en la península?",
    answer:
      "El uso del agua está regulado a nivel local, y las instalaciones de agua se revisan al momento de la venta. El [capítulo sobre agua y permisos](/buyers-guide/water-permits-local-rules) (en inglés por ahora) explica qué esperar.",
  },
  {
    question: "¿El riesgo de incendios e inundaciones afecta el seguro de las casas en el condado de Monterey?",
    answer:
      "Puede afectarlo. La cobertura y el costo varían según la propiedad, así que pida cotizaciones temprano. Vea el [capítulo sobre seguros](/buyers-guide/insurance-fire-flood) (en inglés por ahora).",
  },
  {
    question: "¿Cómo vendo mi casa en el condado de Monterey?",
    answer:
      "Empiece con la [Guía del vendedor](/es/guia-del-vendedor). Explica el precio, cómo preparar la casa, las divulgaciones, las ofertas y cuánto le queda al cierre.",
  },
  {
    question: "¿Puedo vender una casa heredada o una casa que está en un fideicomiso?",
    answer:
      "Sí, pero los pasos son distintos a los de una venta normal. El [capítulo sobre casas heredadas y fideicomisos](/sellers-guide/inherited-homes-and-trusts) (en inglés por ahora) cubre lo básico. También debe hablar con un abogado.",
  },
  {
    question: "¿Cómo me comunico con Anthony Diaz?",
    answer: `Escriba a ${siteConfig.email} o llame al ${siteConfig.phone}.`,
  },
];

/** Plain-text version of an answer for JSON-LD: markdown links become their link text. */
export function stripMarkdownLinks(answer: string): string {
  return answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}
