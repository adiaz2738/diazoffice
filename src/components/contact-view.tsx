import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { NewsletterForm } from "@/components/newsletter-form";
import { siteConfig } from "@/lib/site-config";
import { strings, type Lang } from "@/lib/i18n";

export function ContactView({ lang = "en" }: { lang?: Lang }) {
  const t = strings[lang].contact;
  const otherLangContact = strings[lang === "en" ? "es" : "en"].contactHref;

  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-20">
      <p className="label-tag label-tag--accent mb-3">{t.eyebrow}</p>
      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight max-w-xl">{t.heading}</h1>

      <div className="mt-14 grid gap-12 md:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="label-tag mb-3">{t.direct}</p>
          <div className="space-y-2 text-lg">
            <a href={`mailto:${siteConfig.email}`} className="block hover:text-kw-red">
              {siteConfig.email}
            </a>
            <a
              href={`tel:${siteConfig.phone.replace(/[^\d]/g, "")}`}
              className="block hover:text-kw-red"
            >
              {siteConfig.phone}
            </a>
          </div>

          <p className="label-tag mt-10 mb-3">{t.nextHeading}</p>
          <p className="text-sm leading-relaxed max-w-xs">{t.nextBody}</p>
          <p className="mt-3 text-sm">
            <Link href={otherLangContact} className="text-kw-red hover:underline">
              {t.languageNote}
            </Link>
          </p>

          <div className="mt-10 border-t border-line pt-8">
            <p className="font-semibold">{t.softHeading}</p>
            <p className="mt-1 mb-4 text-sm text-muted leading-relaxed max-w-xs">{t.softBody}</p>
            <NewsletterForm lang={lang} source="newsletter-contact" />
          </div>

          <p className="mt-10 text-sm text-muted leading-relaxed">
            {siteConfig.brokerage}
            <br />
            {siteConfig.dre}
          </p>
        </div>

        {/* Form first on phones, right-hand column on wider screens. */}
        <div className="order-first md:order-none">
          <ContactForm lang={lang} />
        </div>
      </div>
    </div>
  );
}
