import Link from "next/link";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { roadmapCopy, roadmapPaths, roadmapPdf, type RoadmapCopy } from "@/lib/buyer-roadmap-data";
import { SectionHeading } from "@/components/section-heading";

/** Card linking to a roadmap, shown on a guide hub in both languages. Defaults to the buyer roadmap. */
export function BuyerRoadmapHubCard({
  lang = "en",
  copy,
  href,
}: {
  lang?: Lang;
  copy?: RoadmapCopy;
  href?: string;
}) {
  const t = copy ?? roadmapCopy[lang];
  return (
    <Link
      href={href ?? roadmapPaths[lang]}
      className="group mt-10 flex flex-col gap-4 border border-ink p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 hover:bg-ink hover:text-paper transition-colors"
    >
      <div>
        <p className="label-tag label-tag--accent mb-2">{t.hubCardLabel}</p>
        <p className="text-2xl font-semibold tracking-tight">{t.hubCardTitle}</p>
        <p className="mt-1 text-sm text-muted group-hover:text-paper/80">{t.hubCardText}</p>
      </div>
      <ArrowRight size={22} className="shrink-0" aria-hidden />
    </Link>
  );
}

/** A roadmap page body (four stages + "Escrow at a Glance"). Defaults to the buyer roadmap; the seller roadmap passes its own copy and PDF. */
export function BuyerRoadmap({
  lang = "en",
  copy,
  pdf: pdfOverride,
}: {
  lang?: Lang;
  copy?: RoadmapCopy;
  pdf?: string;
}) {
  const t = copy ?? roadmapCopy[lang];
  const pdf = pdfOverride ?? roadmapPdf[lang];

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8 py-12 sm:py-20">
      <Link
        href={t.guideHref}
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-kw-red"
      >
        <ArrowLeft size={14} aria-hidden /> {t.backToGuide}
      </Link>

      <p className="label-tag label-tag--accent mt-8 mb-3">{t.eyebrow}</p>
      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">{t.title}</h1>
      <p className="mt-4 text-lg text-muted max-w-2xl leading-relaxed">{t.intro}</p>

      <ol className="mt-10 space-y-6 sm:mt-14">
        {t.stages.map((stage) => (
          <li key={stage.number} className="border border-line">
            <div className="flex items-baseline gap-4 border-b border-line bg-paper-dim px-5 py-4 sm:px-8">
              <span className="text-3xl font-semibold tracking-tight text-kw-red tabular-nums">
                {stage.number}
              </span>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">{stage.title}</h2>
                <p className="label-tag">{stage.when}</p>
              </div>
            </div>

            <div className="grid gap-6 px-5 py-6 sm:grid-cols-2 sm:gap-10 sm:px-8">
              <RoadmapList label={t.youLabel} items={stage.you} />
              <RoadmapList label={t.meLabel} items={stage.me} />
            </div>

            <div className="border-t border-line px-5 py-4 sm:px-8">
              <Link
                href={stage.chapter.href}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-kw-red underline underline-offset-2"
              >
                {t.readChapter}: {stage.chapter.label} <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
          </li>
        ))}
      </ol>

      <section className="mt-16 sm:mt-24" aria-labelledby="escrow-at-a-glance">
        <div id="escrow-at-a-glance">
          <SectionHeading eyebrow={t.escrowEyebrow} title={t.escrowTitle} description={t.escrowIntro} />
        </div>

        <ol className="mt-8 grid border-l border-line sm:border-l-0 sm:grid-cols-3 lg:grid-cols-6">
          {t.escrowSteps.map((step, i) => {
            const isBig = i === (t.escrowBigIndex ?? 3);
            return (
              <li
                key={step.day}
                className={`relative py-4 pl-6 pr-2 sm:border-t sm:border-line sm:pl-0 sm:pr-4 sm:pt-6 ${isBig ? "sm:bg-kw-red/5 sm:pl-3" : ""}`}
              >
                <span
                  aria-hidden
                  className={`absolute -left-[5px] top-6 h-2.5 w-2.5 rounded-full sm:left-0 sm:-top-[5px] ${isBig ? "bg-kw-red" : "bg-ink"}`}
                />
                <p className={`label-tag ${isBig ? "label-tag--accent" : ""}`}>{step.day}</p>
                <p className="mt-1 font-semibold tracking-tight">{step.title}</p>
                <p className="mt-1 text-sm text-muted leading-relaxed">{step.text}</p>
              </li>
            );
          })}
        </ol>

        <aside className="mt-8 border-l-2 border-kw-red bg-kw-red/5 p-5 sm:p-6">
          <p className="font-semibold tracking-tight">{t.calloutTitle}</p>
          <p className="mt-2 leading-relaxed text-ink/90">{t.calloutText}</p>
        </aside>

        {t.extras && t.extras.length > 0 && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {t.extras.map((box) => (
              <div key={box.title} className="border border-line p-5 sm:p-6">
                <RoadmapList label={box.title} items={box.items} />
                {box.note && <p className="mt-4 text-sm text-muted leading-relaxed">{box.note}</p>}
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="mt-16 sm:mt-20 border border-line p-6 sm:p-10 text-center">
        <p className="text-2xl font-semibold tracking-tight">{t.downloadTitle}</p>
        <p className="mt-2 text-muted max-w-xl mx-auto">{t.downloadText}</p>
        <a
          href={pdf}
          target="_blank"
          rel="noopener"
          className="mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-ink px-8 py-4 text-base font-medium text-paper hover:bg-kw-red transition-colors"
        >
          <Download size={18} aria-hidden /> {t.downloadButton}
        </a>
      </section>
    </div>
  );
}

function RoadmapList({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="label-tag label-tag--accent mb-3">{label}</p>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed">
            <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-kw-red" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
