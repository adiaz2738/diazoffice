import Link from "next/link";
import { neighborhoods } from "@/lib/neighborhoods-data";
import { NeighborhoodMapLoader } from "@/components/neighborhood-map-loader";
import { getPostByNeighborhood, getSpanishTranslation } from "@/lib/posts";
import { getPostPath } from "@/lib/guides";
import { getTownBySlug } from "@/lib/towns";
import { buildSpanishPageMetadata } from "@/lib/es-pages";

export const metadata = buildSpanishPageMetadata({
  enPath: "/neighborhoods",
  esPath: "/es/vecindarios",
  title: "Vecindarios",
  description:
    "Los pueblos del condado de Monterey en un mapa: en cuánto se venden las casas según datos del MLS, reglas locales y la historia detrás de cada pueblo.",
});

/** Links for one town: the Spanish page when it exists, otherwise the English one, marked as such. */
function townLinks(slug: string) {
  const esTown = getTownBySlug(slug, "es");
  const enTown = getTownBySlug(slug, "en");
  const town = esTown
    ? { href: `/es/vecindarios/${slug}`, english: false }
    : enTown
      ? { href: `/neighborhoods/${slug}`, english: true }
      : null;

  const enHistory = getPostByNeighborhood(slug);
  const esHistory = enHistory ? getSpanishTranslation(enHistory.slug) : null;
  const history = esHistory
    ? { href: getPostPath(esHistory, "es"), english: false }
    : enHistory
      ? { href: `/blog/${enHistory.slug}`, english: true }
      : null;

  return { town, history };
}

export default function VecindariosPage() {
  const cards = neighborhoods.map((n) => ({ ...n, ...townLinks(n.slug) }));
  const mapData = cards.map(({ town, history, blurbEs, ...n }) => ({
    ...n,
    blurb: blurbEs,
    blurbEs,
    townHref: town?.href,
    historyHref: history?.href,
  }));

  return (
    <div>
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-20 pb-10">
        <p className="label-tag label-tag--accent mb-3">Explorar</p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight max-w-2xl">
          Un mapa de las historias del condado
        </h1>
        <p className="mt-5 text-lg text-muted max-w-2xl leading-relaxed">
          Cada pueblo de este mapa tiene una razón para lucir como luce. Haga clic en un marcador para
          un resumen rápido, o lea más abajo.
        </p>
      </div>

      <div className="h-[420px] sm:h-[520px] border-y border-line">
        <NeighborhoodMapLoader neighborhoods={mapData} lang="es" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((n) => (
          <div key={n.slug} className="border border-line p-6">
            <h2 className="text-lg font-semibold tracking-tight mb-2">
              {n.town ? (
                <Link href={n.town.href} className="hover:text-kw-red">
                  {n.name}
                </Link>
              ) : (
                n.name
              )}
            </h2>
            <p className="text-muted text-sm leading-relaxed mb-4">{n.blurbEs}</p>
            {n.town && (
              <Link href={n.town.href} className="block text-sm font-medium hover:text-kw-red mb-2">
                Casas, precios y datos locales{n.town.english ? " (en inglés por ahora)" : ""} →
              </Link>
            )}
            {n.history ? (
              <Link href={n.history.href} className="text-sm font-medium hover:text-kw-red">
                Leer la historia{n.history.english ? " (en inglés)" : ""} →
              </Link>
            ) : (
              <span className="text-sm text-muted italic">Historia próximamente</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
