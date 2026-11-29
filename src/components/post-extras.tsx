import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/types/post";
import { NewsletterForm } from "@/components/newsletter-form";
import { getPostPath } from "@/lib/guides";
import { getPostLabelFor, strings, type Lang } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

/** Which signup pitch fits a post. */
export function signupKind(post: Post): "history" | "buying" | "selling" | "general" {
  if (post.category === "history") return "history";
  if (post.topic === "selling" || post.category === "sellers-guide") return "selling";
  if (post.topic === "buying" || post.category === "buyers-guide") return "buying";
  return "general";
}

/** End-of-post newsletter signup, worded for the post's topic. */
export function PostSignup({ post, lang = "en" }: { post: Post; lang?: Lang }) {
  const t = strings[lang].post;
  const pitch = t.signup[signupKind(post)];
  return (
    <aside className="mt-14 border border-line bg-paper-dim p-6 sm:p-8">
      <p className="text-lg font-semibold tracking-tight">{pitch.heading}</p>
      <p className="mt-1 mb-5 text-sm text-muted leading-relaxed max-w-xl">{pitch.body}</p>
      <div className="max-w-md">
        <NewsletterForm lang={lang} source="newsletter-post" />
      </div>
      <p className="mt-5 text-sm">
        <span className="text-muted">{t.signupTalk}</span>{" "}
        <Link href={strings[lang].contactHref} className="text-kw-red hover:underline">
          {t.signupTalkLink}
        </Link>
      </p>
    </aside>
  );
}

/** Who wrote the post: a trust signal for readers and search engines. */
export function AuthorBox({ lang = "en" }: { lang?: Lang }) {
  const t = strings[lang].post;
  const href = lang === "es" ? strings.es.contactHref : "/about";
  return (
    <div className="mt-14 pt-8 border-t border-line">
      <p className="label-tag mb-4">{t.authorHeading}</p>
      <div className="flex items-start gap-5">
        <Image
          src="/images/about/anthony-headshot.jpg"
          alt={siteConfig.name}
          width={72}
          height={72}
          className="rounded-full object-cover shrink-0"
        />
        <div>
          <p className="font-semibold">{siteConfig.name}</p>
          <p className="text-sm text-muted">
            {t.authorRole} · {siteConfig.dre} · {siteConfig.brokerage}
          </p>
          <p className="mt-2 text-sm leading-relaxed max-w-xl">{t.authorBio}</p>
          <Link href={href} className="mt-2 inline-block text-sm text-kw-red hover:underline">
            {t.authorLink}
          </Link>
        </div>
      </div>
    </div>
  );
}

/** Visible Q&A block for posts with `faq` frontmatter (also marked up as FAQPage schema). */
export function PostFaq({ post, lang = "en" }: { post: Post; lang?: Lang }) {
  if (!post.faq || post.faq.length === 0) return null;
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-semibold tracking-tight mb-6">{strings[lang].post.faqHeading}</h2>
      <div className="space-y-6">
        {post.faq.map((item) => (
          <div key={item.q}>
            <h3 className="font-semibold">{item.q}</h3>
            <p className="mt-1 leading-relaxed text-ink/90">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function RelatedPosts({ posts, lang = "en" }: { posts: Post[]; lang?: Lang }) {
  if (posts.length === 0) return null;
  return (
    <nav aria-label={strings[lang].post.relatedHeading} className="mt-14 pt-8 border-t border-line">
      <p className="label-tag mb-4">{strings[lang].post.relatedHeading}</p>
      <ul className="space-y-5">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={getPostPath(p, lang)} className="group block">
              <span className="label-tag">{getPostLabelFor(p, lang)}</span>
              <span className="mt-1 block font-medium group-hover:text-kw-red transition-colors">{p.title}</span>
              <span className="mt-1 block text-sm text-muted leading-relaxed">{p.excerpt}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
