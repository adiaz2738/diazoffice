import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/posts";
import { isGuideCategory } from "@/lib/guides";
import { buildSpanishPageMetadata } from "@/lib/es-pages";
import { strings } from "@/lib/i18n";
import { PostEntry } from "@/components/post-entry";
import { SectionHeading } from "@/components/section-heading";

const s = strings.es;

export const metadata = buildSpanishPageMetadata({
  enPath: "",
  esPath: "/es",
  description: s.siteDescription,
});

export default function SpanishHome() {
  const posts = getAllPosts("es")
    .filter((p) => !isGuideCategory(p.category))
    .slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <Image
          src="/images/hero/carmel-beach-hero.jpg"
          alt={s.home.heroAlt}
          fill
          priority
          className="object-cover -z-20"
          style={{ objectPosition: "center 55%" }}
        />
        {/* Looping hero video over the photo. The photo stays underneath, so the page
            paints just as fast, and visitors with reduced motion only see the photo. */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover -z-20 motion-reduce:hidden"
          style={{ objectPosition: "center 55%" }}
        >
          <source src="/videos/hero/carmel-beach.webm" type="video/webm" />
          <source src="/videos/hero/carmel-beach.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-paper/80 sm:bg-transparent sm:bg-linear-to-r sm:from-paper/90 sm:via-paper/80 sm:via-40% sm:to-paper/35" />
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-20 pb-16 sm:pt-28 sm:pb-24">
          <p className="label-tag label-tag--accent mb-5">{s.home.eyebrow}</p>
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05] max-w-3xl">
            {s.home.heading}
          </h1>
          <p className="mt-6 text-lg text-muted max-w-xl leading-relaxed">{s.home.intro}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/es/blog"
              className="inline-flex items-center gap-2 border border-ink px-6 py-3 text-sm font-medium hover:bg-ink hover:text-paper transition-colors"
            >
              Ver el archivo <ArrowRight size={16} />
            </Link>
            <Link
              href="/es/guia-del-comprador"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-muted hover:text-ink transition-colors"
            >
              ¿Va a comprar una casa aquí? Empiece aquí
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex items-end justify-between gap-6 mb-8">
          <SectionHeading eyebrow={s.home.recentEyebrow} title="Desde el archivo" />
          <Link
            href="/es/blog"
            className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-kw-red shrink-0"
          >
            Ver todas las publicaciones <ArrowRight size={14} />
          </Link>
        </div>
        {posts.length > 0 ? (
          <div>
            {posts.map((post) => (
              <PostEntry key={post.slug} post={post} lang="es" />
            ))}
          </div>
        ) : (
          <p className="text-muted border border-dashed border-line p-8 text-center">
            {s.home.recentEmpty}
          </p>
        )}
      </section>

      {/* Teasers: Buyer's Guide + Neighborhoods, same as the English home */}
      <section className="border-t border-line bg-paper-dim">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20 grid gap-10 md:grid-cols-2">
          <TeaserCard
            eyebrow="Guías"
            title="Comprar una casa en el condado de Monterey"
            description="Respuestas claras sobre ofertas, contingencias y todo lo que surge entre un open house y el día del cierre."
            href="/es/guia-del-comprador"
            cta="Abrir la guía"
          />
          <TeaserCard
            eyebrow="Explorar"
            title="Un mapa de las historias del condado"
            description="Cada pueblo tiene una razón para lucir como luce. Explore el mapa para encontrar la historia detrás de cada uno."
            href="/es/vecindarios"
            cta="Ver el mapa"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20">
        <div className="border border-line p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center gap-8 justify-between">
          <div>
            <p className="label-tag label-tag--accent mb-3">{s.home.ctaEyebrow}</p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight max-w-lg">
              {s.home.ctaTitle}
            </h2>
          </div>
          <Link
            href={s.contactHref}
            className="inline-flex items-center gap-2 border border-ink px-6 py-3 text-sm font-medium hover:bg-ink hover:text-paper transition-colors shrink-0"
          >
            {s.home.ctaButton} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

function TeaserCard({
  eyebrow,
  title,
  description,
  href,
  cta,
}: {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  cta: string;
}) {
  return (
    <Link href={href} className="group block border border-line bg-paper p-8 hover:border-ink transition-colors">
      <p className="label-tag label-tag--accent mb-3">{eyebrow}</p>
      <h3 className="text-2xl font-semibold tracking-tight mb-3">{title}</h3>
      <p className="text-muted leading-relaxed mb-6">{description}</p>
      <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:text-kw-red">
        {cta} <ArrowRight size={14} />
      </span>
    </Link>
  );
}
