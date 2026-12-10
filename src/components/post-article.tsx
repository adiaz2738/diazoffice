import type { ComponentProps } from "react";
import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import type { Post } from "@/types/post";
import { siteConfig } from "@/lib/site-config";
import { formatDate, getPostLabelFor, strings, type Lang } from "@/lib/i18n";
import { PostTimeline } from "@/components/post-timeline";
import { PostTimelineHorizontal } from "@/components/post-timeline-horizontal";
import { TimelineBuyer } from "@/components/timeline-buyer";
import { SellerTimeline } from "@/components/timeline-seller";
import { Photo } from "@/components/photo";
import { SeasideMapLoader } from "@/components/seaside-map-loader";
import { AuthorBox, PostFaq, PostSignup, RelatedPosts } from "@/components/post-extras";
import { getGuideByCategory, getPostPath } from "@/lib/guides";
import { getRelatedPosts } from "@/lib/related-posts";
import { getTownBySlug } from "@/lib/towns";
import { townMarkets } from "@/lib/town-market-data";
import { PostVideo } from "@/components/post-video";
import { HistoryTimelinePostcards } from "@/components/history-timeline-postcards";
import { Callout, KeyTakeaways, PostH2, PostToc, getPostHeadings } from "@/components/post-structure";

const mdxComponents = { TimelineBuyer, SellerTimeline, Photo, SeasideMap: SeasideMapLoader, Callout, h2: PostH2 };

// On Spanish pages the bilingual timelines render in Spanish, whatever props the MDX passes.
const mdxComponentsEs = {
  ...mdxComponents,
  TimelineBuyer: () => <TimelineBuyer lang="es" />,
  SellerTimeline: () => <SellerTimeline lang="es" />,
  Callout: (props: ComponentProps<typeof Callout>) => <Callout {...props} lang="es" />,
};

export type ChapterNav = {
  chapterNumber: number;
  totalChapters: number;
  prev: { href: string; chapter: number; title: string } | null;
  next: { href: string; chapter: number; title: string } | null;
  backHref: string;
  backLabel: string;
};

export function PostArticle({
  post,
  chapterNav,
  lang = "en",
}: {
  post: Post;
  chapterNav?: ChapterNav;
  lang?: Lang;
}) {
  const categoryLabel = getPostLabelFor(post, lang);
  const t = strings[lang].post;

  const abs = (path: string) => new URL(path, siteConfig.url).href;
  const pageUrl = abs(getPostPath(post, lang));
  const guide = getGuideByCategory(post.category);
  const hub = guide
    ? { name: strings[lang].guides[guide.category as "buyers-guide" | "sellers-guide"].title, path: lang === "es" ? guide.esBasePath : guide.basePath }
    : { name: strings[lang].blog.navLabel, path: lang === "es" ? "/es/blog" : "/blog" };
  const showUpdated = Boolean(post.updated && post.updated > post.date);
  const related = getRelatedPosts(post, lang);
  // History posts tied to a town link to that town's page (homes, prices, local facts).
  const town = lang === "en" && post.neighborhood ? getTownBySlug(post.neighborhood) : null;
  const townMarket = town ? townMarkets[town.slug] : undefined;
  const sameAs = [...new Set([siteConfig.social.youtube, ...siteConfig.sameAs].filter(Boolean))];

  const article = {
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    mainEntityOfPage: pageUrl,
    ...(lang !== "en" && { inLanguage: lang }),
    image: abs(post.coverImage ?? siteConfig.ogImage),
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: abs("/about"),
      image: abs("/images/about/anthony-headshot.jpg"),
      jobTitle: "REALTOR®",
      knowsLanguage: ["English", "Spanish"],
      worksFor: { "@type": "Organization", name: siteConfig.brokerage },
      ...(sameAs.length > 0 && { sameAs }),
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brokerage,
      logo: { "@type": "ImageObject", url: abs("/diazoffice-logo.png") },
    },
  };

  const breadcrumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: strings[lang].post.home, item: abs(lang === "es" ? "/es" : "/") },
      { name: hub.name, item: abs(hub.path) },
      { name: post.title, item: pageUrl },
    ].map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
  };

  const faq =
    post.faq && post.faq.length > 0
      ? {
          "@type": "FAQPage",
          mainEntity: post.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }
      : null;

  const video = post.video
    ? {
        "@type": "VideoObject",
        name: post.video.title,
        description: post.video.description,
        thumbnailUrl: `https://i.ytimg.com/vi/${post.video.youtubeId}/hqdefault.jpg`,
        uploadDate: post.video.uploadDate,
        embedUrl: `https://www.youtube.com/embed/${post.video.youtubeId}`,
        contentUrl: `https://www.youtube.com/watch?v=${post.video.youtubeId}`,
        ...(lang !== "en" && { inLanguage: "en" }),
      }
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [article, breadcrumbs, ...(faq ? [faq] : []), ...(video ? [video] : [])],
  };

  // <PostVideo /> in the MDX renders the post's frontmatter video; a caption can be passed inline.
  const VideoForPost = ({ caption }: { caption?: string }) =>
    post.video ? <PostVideo youtubeId={post.video.youtubeId} title={post.video.title} caption={caption} /> : null;
  // <HistoryTimeline town="..." /> in the MDX renders that town's master timeline; its schema links point at this page.
  const TimelineForPost = ({ town }: { town: string }) => <HistoryTimelinePostcards town={town} pageUrl={pageUrl} />;
  const components = {
    ...(lang === "es" ? mdxComponentsEs : mdxComponents),
    PostVideo: VideoForPost,
    HistoryTimeline: TimelineForPost,
  };

  return (
    <article className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <p className="label-tag label-tag--accent mb-3">{categoryLabel}</p>
      {chapterNav && (
        <p className="label-tag mb-3">
          {t.chapterOf(chapterNav.chapterNumber, chapterNav.totalChapters)}
        </p>
      )}
      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">
        {post.title}
      </h1>
      <div className="mt-5 flex items-center gap-3 text-sm text-muted">
        <time dateTime={post.date}>
          {formatDate(post.date, lang)}
        </time>
        {showUpdated && (
          <>
            <span aria-hidden>·</span>
            <span>
              {t.updated} <time dateTime={post.updated}>{formatDate(post.updated!, lang)}</time>
            </span>
          </>
        )}
        <span aria-hidden>·</span>
        <span>{post.readingTime}</span>
      </div>

      {post.coverImage && (
        <div className="mt-8 aspect-video border border-line relative overflow-hidden">
          <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
        </div>
      )}

      {post.shortAnswer && (
        <div className="mt-8 border-l-2 border-kw-red pl-5">
          <p className="label-tag label-tag--accent mb-2">{t.shortAnswer}</p>
          <p className="text-lg leading-relaxed">{post.shortAnswer}</p>
        </div>
      )}

      <KeyTakeaways items={post.keyTakeaways} lang={lang} />
      <PostToc headings={getPostHeadings(post.content)} lang={lang} />

      {post.timeline && post.timeline.length > 0 && post.timelinePlacement === "top" && (
        post.timelineStyle === "horizontal" ? (
          <PostTimelineHorizontal entries={post.timeline} lang={lang} />
        ) : (
          <PostTimeline entries={post.timeline} lang={lang} />
        )
      )}

      <div
        className="prose-content mt-10 max-w-none
        [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:tracking-tight [&>h2]:mt-12 [&>h2]:mb-4
        [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:mt-8 [&>h3]:mb-3
        [&>p]:leading-relaxed [&>p]:text-ink/90 [&>p]:mb-5
        [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-5 [&>ul]:space-y-1
        [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-5 [&>ol]:space-y-1
        [&>blockquote]:border-l-2 [&>blockquote]:border-kw-red [&>blockquote]:pl-4 [&>blockquote]:italic [&>blockquote]:text-muted [&>blockquote]:mb-5
        [&_a]:underline [&_a]:decoration-kw-red [&_a]:underline-offset-2 hover:[&_a]:text-kw-red
        [&>hr]:border-line [&>hr]:my-10
        [&>table]:w-full [&>table]:border-collapse [&>table]:mb-6 [&>table]:text-sm
        [&_th]:border-b [&_th]:border-line [&_th]:py-2 [&_th]:pr-4 [&_th]:text-left [&_th]:font-semibold
        [&_td]:border-b [&_td]:border-line [&_td]:py-2 [&_td]:pr-4 [&_td]:text-ink/90
        [&_img]:my-6 [&_img]:w-full [&_img]:h-auto"
      >
        <MDXRemote
          source={post.content}
          components={components}
          options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
        />
      </div>

      {post.timeline && post.timeline.length > 0 && post.timelinePlacement !== "top" && (
        post.timelineStyle === "horizontal" ? (
          <PostTimelineHorizontal entries={post.timeline} lang={lang} />
        ) : (
          <PostTimeline entries={post.timeline} lang={lang} />
        )
      )}

      <PostFaq post={post} lang={lang} />

      {post.sources && post.sources.length > 0 && (
        <div className="mt-14 pt-8 border-t border-line">
          <p className="label-tag mb-3">{t.sources}</p>
          <ul className="text-sm text-muted space-y-1 [overflow-wrap:anywhere]">
            {post.sources.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      {town && (
        <Link
          href={`/neighborhoods/${town.slug}`}
          className="group mt-14 block border border-line bg-paper-dim p-6"
        >
          <span className="label-tag">Living in {town.name} today</span>
          <span className="mt-2 block text-lg font-semibold tracking-tight group-hover:text-kw-red transition-colors">
            Homes, prices and local facts for {town.name} →
          </span>
          {townMarket && (
            <span className="mt-1 block text-sm text-muted">
              Median resale price about {townMarket.medianPrice >= 1_000_000 ? `$${(townMarket.medianPrice / 1_000_000).toFixed(2)}M` : `$${Math.round(townMarket.medianPrice / 1000)}K`}, {townMarket.window}, from MLS data.
            </span>
          )}
        </Link>
      )}

      <PostSignup post={post} lang={lang} />

      {chapterNav && (
        <div className="mt-14 pt-8 border-t border-line">
          <div className="grid grid-cols-2 gap-6">
            <div>
              {chapterNav.prev && (
                <Link href={chapterNav.prev.href} className="group block">
                  <span className="label-tag">← {t.chapter} {chapterNav.prev.chapter}</span>
                  <span className="mt-1 block font-medium group-hover:text-kw-red transition-colors">
                    {chapterNav.prev.title}
                  </span>
                </Link>
              )}
            </div>
            <div className="text-right">
              {chapterNav.next && (
                <Link href={chapterNav.next.href} className="group block">
                  <span className="label-tag">{t.chapter} {chapterNav.next.chapter} →</span>
                  <span className="mt-1 block font-medium group-hover:text-kw-red transition-colors">
                    {chapterNav.next.title}
                  </span>
                </Link>
              )}
            </div>
          </div>
          <Link
            href={chapterNav.backHref}
            className="mt-8 inline-block text-sm text-muted underline decoration-kw-red underline-offset-2 hover:text-kw-red"
          >
            {chapterNav.backLabel}
          </Link>
        </div>
      )}

      <AuthorBox lang={lang} />
      <RelatedPosts posts={related} lang={lang} />
    </article>
  );
}
