import Link from "next/link";
import { timelineTags, timelineTagLabels } from "@/lib/history-timeline";
import { historyTimelines } from "@/lib/timelines";
import { siteConfig } from "@/lib/site-config";
import { mergeSources, resolveLink } from "@/components/history-timeline";
import { HistoryTimelineFilter } from "@/components/history-timeline-filter";
import { PlatScroller, type PlatPanelEvent } from "@/components/history-timeline-plat-scroller";

// "Surveyor's plat" timeline: the town's history drawn like the 1888 Carmel City survey map.
// Grid paper, a dashed street through the middle, eras as numbered blocks and events as lots
// pinned above and below the street. Scrolls sideways on every screen size. Every card's text is
// in the server HTML, so search engines and AI crawlers read the whole timeline.

function sourceLine(sources: ReturnType<typeof mergeSources>) {
  return sources.map(({ source, pages }) => {
    const pageText =
      pages.length === 0
        ? ""
        : `, ${pages.length > 1 || pages[0].includes("-") ? "pp." : "p."} ${pages.join(", ")}`;
    return { label: source.label, italic: source.italic, pageText, url: source.url };
  });
}

export function HistoryTimelinePlat({ town, pageUrl }: { town: string; pageUrl?: string }) {
  const data = historyTimelines[town];
  if (!data) return null;

  const events = data.events
    .filter((e) => e.status !== "to-source")
    .map((e, i) => ({ e, i }))
    .sort((a, b) => a.e.year - b.e.year || a.i - b.i)
    .map(({ e }) => e);

  const eras = data.eras
    .map((era, idx) => ({ ...era, block: idx + 1, events: events.filter((e) => e.era === era.id) }))
    .filter((era) => era.events.length > 0);

  const tagOptions = timelineTags
    .map((id) => ({
      id,
      label: timelineTagLabels[id],
      count: events.filter((e) => e.tags.includes(id)).length,
    }))
    .filter((t) => t.count > 0);

  const panelEvents: PlatPanelEvent[] = events.map((e) => {
    const link = resolveLink(e);
    return {
      id: e.id,
      date: e.date,
      headline: e.headline,
      summary: e.summary,
      tags: e.tags.map((t) => timelineTagLabels[t]),
      sources: sourceLine(mergeSources(e.sources)),
      link,
      era: eras.find((era) => era.id === e.era)?.title ?? "",
    };
  });

  const containerId = `timeline-${data.town}`;
  const base = pageUrl ?? siteConfig.url;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${data.townName} history timeline`,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: events.length,
    itemListElement: events.map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${e.date}: ${e.headline}`,
      description: e.summary,
      url: `${base}#${e.id}`,
    })),
  };

  let side = 0; // alternates above/below the street across the whole map
  const first = events[0]?.year;
  const last = events[events.length - 1]?.year;

  return (
    <section
      id={containerId}
      aria-label={`${data.townName} history timeline`}
      className="not-prose relative left-1/2 my-10 w-screen -translate-x-1/2"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Title block, like the corner of a survey map */}
        <div className="flex items-end justify-between gap-4 border-b-2 border-ink pb-2">
          <div>
            <p className="label-tag label-tag--accent">Survey of {data.townName} history</p>
            <p className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
              Map of {data.townName}, {first}–{last}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden text-xs tabular-nums text-muted sm:inline">
              {eras.length} blocks · {events.length} lots
            </span>
            <svg aria-hidden viewBox="0 0 24 32" className="h-9 w-7 text-ink">
              <path d="M12 2 L19 26 L12 21 L5 26 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M12 2 L12 21 L5 26 Z" fill="currentColor" />
              <text x="12" y="32" textAnchor="middle" fontSize="7" fontWeight="700" fill="currentColor">N</text>
            </svg>
          </div>
        </div>

        <nav aria-label="Timeline blocks" className="mt-3">
          <ol className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {eras.map((era) => (
              <li key={era.id}>
                <a
                  href={`#era-${era.id}`}
                  className="no-underline! inline-flex items-baseline gap-1.5 whitespace-nowrap border border-line bg-paper px-2 py-1 text-xs text-ink/80 hover:border-ink hover:text-ink"
                >
                  <span className="font-semibold tabular-nums">{era.block}</span>
                  <span>{era.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <HistoryTimelineFilter containerId={containerId} tags={tagOptions} total={events.length} />
      </div>

      <PlatScroller containerId={containerId} events={panelEvents}>
        <div className="plat-grid relative w-max min-w-full px-[6vw] sm:px-10">
          {/* the street */}
          <div aria-hidden className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-ink" />

          <div className="relative flex">
            {eras.map((era) => (
              <section key={era.id} data-era={era.id} aria-labelledby={`era-${era.id}`} className="relative flex shrink-0">
                {/* Block boundary and label on the street */}
                <div className="relative w-[48vw] shrink-0 sm:w-[210px]">
                  <div aria-hidden className="absolute inset-y-0 left-3 border-l-2 border-double border-ink/70" style={{ borderLeftWidth: 4 }} />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-6 top-4 select-none text-7xl font-bold leading-none tracking-tighter text-line"
                  >
                    {String(era.block).padStart(2, "0")}
                  </span>
                  <div className="absolute left-6 top-1/2 w-[40vw] -translate-y-1/2 border-2 border-ink bg-ink px-2.5 py-1.5 text-paper sm:w-[170px]">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-paper/70">
                      Block {era.block}
                      <span className="block tabular-nums tracking-[0.06em]">{era.range}</span>
                    </p>
                    <h3 id={`era-${era.id}`} className="scroll-ml-8 text-sm font-semibold leading-tight">
                      {era.title}
                    </h3>
                  </div>
                </div>

                <ol className="flex pr-[40vw] sm:pr-[150px]">
                  {era.events.map((e, i) => {
                    const link = resolveLink(e);
                    const where = side++ % 2 === 0 ? "top" : "bottom";
                    return (
                      <li
                        key={e.id}
                        id={e.id}
                        data-tags={e.tags.join(" ")}
                        data-side={where}
                        data-event={e.id}
                        className="group/lot relative h-[26rem] w-[44vw] shrink-0 scroll-ml-10 sm:h-[27rem] sm:w-[160px]"
                      >
                        {/* pin on the street, red when the event has its own post */}
                        <span
                          aria-hidden
                          className={`absolute left-3 top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 border-2 border-paper ${
                            link ? "bg-kw-red" : "bg-ink"
                          } group-data-[selected=true]/lot:scale-125`}
                        />
                        {/* stake from pin to card */}
                        <span
                          aria-hidden
                          className="absolute left-[1.15rem] h-6 w-px bg-ink group-data-[side=bottom]/lot:top-1/2 group-data-[side=top]/lot:bottom-1/2"
                        />
                        <article
                          tabIndex={0}
                          aria-label={`${e.date}: ${e.headline}`}
                          className="absolute left-0 w-[80vw] cursor-pointer border border-ink bg-paper p-3 text-left outline-offset-2 transition-colors hover:border-kw-red group-data-[side=bottom]/lot:top-[calc(50%+1.5rem)] group-data-[side=top]/lot:bottom-[calc(50%+1.5rem)] group-data-[selected=true]/lot:border-kw-red group-data-[selected=true]/lot:shadow-[inset_0_0_0_1px_var(--color-kw-red)] sm:w-[290px]"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <time dateTime={String(e.year)} className="text-2xl font-bold leading-none tracking-tight tabular-nums">
                              {e.date}
                            </time>
                            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                              Lot {i + 1}
                            </span>
                          </div>
                          <h4 className="mt-1.5 text-[15px] font-semibold leading-snug tracking-tight">{e.headline}</h4>
                          <p className="mt-1 line-clamp-3 text-[13px] leading-relaxed text-ink/75">{e.summary}</p>
                          <p className="sr-only">
                            Source: {mergeSources(e.sources).map((s) => s.source.label).join("; ")}
                          </p>
                          {link && (
                            <Link
                              href={link.href}
                              className="no-underline! mt-1.5 inline-block text-xs font-semibold text-kw-red hover:underline!"
                            >
                              Full story →
                            </Link>
                          )}
                        </article>
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
            {/* end of the line */}
            <div className="w-[20vw] shrink-0 sm:w-[340px]" aria-hidden />
          </div>
        </div>
      </PlatScroller>
    </section>
  );
}
