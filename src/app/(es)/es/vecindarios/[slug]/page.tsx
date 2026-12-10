import type { ComponentProps } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllTowns, getTownBySlug } from "@/lib/towns";
import { townMarkets } from "@/lib/town-market-data";
import { neighborhoods } from "@/lib/neighborhoods-data";
import { getPostByNeighborhood, getPostBySlug, getSpanishTranslation } from "@/lib/posts";
import { getPostPath } from "@/lib/guides";
import { getPostLabelFor, formatDate, langMeta } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { townAlternates } from "@/lib/alternates";
import { TownMarketSnapshot } from "@/components/town-market-snapshot";
import { Callout, PostH2 } from "@/components/post-structure";
import { AuthorBox } from "@/components/post-extras";
import { Photo } from "@/components/photo";

// Spanish town pages: src/content/es/towns/<slug>.mdx, same slug as the English page.
const mdxComponents = {
  Callout: (props: ComponentProps<typeof Callout>) => <Callout {...props} lang="es" />,
  Photo,
  h2: PostH2,
};

export function generateStaticParams() {
  return getAllTowns("es").map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const town = getTownBySlug(slug, "es");
  if (!town) return {};
  const url = `${siteConfig.url}/es/vecindarios/${town.slug}`;
  return {
    title: town.title,
    description: town.seoDescription,
    alternates: townAlternates("es", town.slug),
    openGraph: {
      title: town.title,
      description: town.seoDescription,
      type: "article",
      url,
      locale: langMeta.es.ogLocale,
      modifiedTime: town.updated ?? town.date,
      images: [siteConfig.ogImage],
    },
    twitter: { card: "summary_large_image", title: town.title, description: town.seoDescription },
  };
}

export default async function SpanishTownPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const town = getTownBySlug(slug, "es");
  if (!town) notFound();

  const place = neighborhoods.find((n) => n.slug === town.slug);
  const market = townMarkets[town.slug];

  // History post: the Spanish translation if there is one, otherwise the English post, marked as such.
  const enHistory = getPostByNeighborhood(town.slug);
  const esHistory = enHistory ? getSpanishTranslation(enHistory.slug) : null;
  const history = esHistory ?? enHistory;

  // guideLinks hold English slugs; show the Spanish translation when it's published.
  const guidePosts = (town.guideLinks ?? [])
    .map((s) => {
      const es = getSpanishTranslation(s);
      if (es) return { post: es, href: getPostPath(es, "es"), english: false };
      const en = getPostBySlug(s);
      return en ? { post: en, href: getPostPath(en), english: true } : null;
    })
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  const abs = (p: string) => new URL(p, siteConfig.url).href;
  const pageUrl = abs(`/es/vecindarios/${town.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: town.title,
        description: town.seoDescription,
        url: pageUrl,
        inLanguage: "es",
        dateModified: town.updated ?? town.date,
        about: {
          "@type": "City",
          name: `${town.name}, California`,
          containedInPlace: { "@type": "AdministrativeArea", name: "Monterey County, California" },
          ...(place && { geo: { "@type": "GeoCoordinates", latitude: place.lat, longitude: place.lng } }),
        },
        author: { "@type": "Person", name: siteConfig.name, url: abs("/es/sobre-mi") },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "Inicio", item: abs("/es") },
          { name: "Vecindarios", item: abs("/es/vecindarios") },
          { name: town.name, item: pageUrl },
        ].map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
      },
      ...(town.faq && town.faq.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: town.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <article className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Ruta de navegación" className="label-tag mb-3">
        <Link href="/es/vecindarios" className="hover:text-kw-red">Vecindarios</Link>
        <span aria-hidden> / </span>
        <span className="label-tag--accent">{town.name}</span>
      </nav>
      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">{town.title}</h1>
      <p className="mt-5 text-sm text-muted">
        Actualizado <time dateTime={town.updated ?? town.date}>{formatDate(town.updated ?? town.date, "es")}</time>
      </p>

      <div className="mt-8 border-l-2 border-kw-red pl-5">
        <p className="label-tag label-tag--accent mb-2">En resumen</p>
        <p className="text-lg leading-relaxed">{town.shortAnswer}</p>
      </div>

      {town.keyFacts && town.keyFacts.length > 0 && (
        <dl className="mt-10 border-t border-line">
          {town.keyFacts.map((f) => (
            <div key={f.label} className="grid sm:grid-cols-[12rem_1fr] gap-1 sm:gap-4 border-b border-line py-3">
              <dt className="label-tag pt-0.5">{f.label}</dt>
              <dd className="leading-relaxed">{f.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {market && <TownMarketSnapshot name={town.name} market={market} lang="es" />}

      <div
        className="mt-10
        [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:tracking-tight [&>h2]:mt-12 [&>h2]:mb-4
        [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:mt-8 [&>h3]:mb-3
        [&>p]:leading-relaxed [&>p]:text-ink/90 [&>p]:mb-5
        [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-5 [&>ul]:space-y-1
        [&_a]:underline [&_a]:decoration-kw-red [&_a]:underline-offset-2 hover:[&_a]:text-kw-red
        [&>table]:w-full [&>table]:border-collapse [&>table]:mb-6 [&>table]:text-sm
        [&_th]:border-b [&_th]:border-line [&_th]:py-2 [&_th]:pr-4 [&_th]:text-left [&_th]:font-semibold
        [&_td]:border-b [&_td]:border-line [&_td]:py-2 [&_td]:pr-4 [&_td]:text-ink/90"
      >
        <MDXRemote source={town.content} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
      </div>

      {history && (
        <section className="mt-14 border border-line bg-paper-dim p-6">
          <p className="label-tag mb-2">La historia{esHistory ? "" : " (en inglés)"}</p>
          <Link href={esHistory ? getPostPath(esHistory, "es") : `/blog/${history.slug}`} className="group block">
            <span className="text-xl font-semibold tracking-tight group-hover:text-kw-red transition-colors">
              {history.title}
            </span>
            <span className="mt-2 block text-muted leading-relaxed">{history.excerpt}</span>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium">
              Leer la historia <ArrowRight size={14} />
            </span>
          </Link>
        </section>
      )}

      {guidePosts.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight mb-6">Comprar o vender en {town.name}</h2>
          <ul className="space-y-5">
            {guidePosts.map(({ post, href, english }) => (
              <li key={post.slug}>
                <Link href={href} className="group block">
                  <span className="label-tag">
                    {getPostLabelFor(post, "es")}
                    {english ? " · en inglés por ahora" : ""}
                  </span>
                  <span className="mt-1 block font-medium group-hover:text-kw-red transition-colors">{post.title}</span>
                  <span className="mt-1 block text-sm text-muted leading-relaxed">{post.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {town.faq && town.faq.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight mb-6">Preguntas sobre {town.name}</h2>
          <div className="space-y-6">
            {town.faq.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold">{f.q}</h3>
                <p className="mt-1 leading-relaxed text-ink/90">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {town.sources && town.sources.length > 0 && (
        <div className="mt-14 pt-8 border-t border-line">
          <p className="label-tag mb-3">Fuentes</p>
          <ul className="text-sm text-muted space-y-1">
            {town.sources.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-14 border border-ink p-6 sm:p-8">
        <p className="label-tag label-tag--accent mb-2">¿Le interesa {town.name}?</p>
        <p className="text-lg leading-relaxed">
          Le puedo enviar lo que está a la venta ahora, en cuánto se vendieron casas parecidas o en cuánto
          podría venderse su casa. En español o en inglés.
        </p>
        <Link
          href="/es/contacto"
          className="mt-5 inline-flex items-center gap-2 border border-ink px-6 py-3 text-sm font-medium hover:bg-ink hover:text-paper transition-colors"
        >
          Comuníquese conmigo <ArrowRight size={16} />
        </Link>
      </div>

      <AuthorBox lang="es" />
    </article>
  );
}
