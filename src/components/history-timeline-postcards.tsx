import Link from "next/link";
import { timelineTags, timelineTagLabels } from "@/lib/history-timeline";
import { historyTimelines } from "@/lib/timelines";
import { siteConfig } from "@/lib/site-config";
import { mergeSources, resolveLink } from "@/components/history-timeline";
import { HistoryTimelineFilter } from "@/components/history-timeline-filter";
import { PlatScroller, type PlatPanelEvent } from "@/components/history-timeline-plat-scroller";

// "Postcard rail" timeline: each event is the back of an old Carmel postcard, with a stamp for the
// era and a postmark for the year, scattered along a table like a pile of cards. Shares the
// scroller and "notes" panel (history-timeline-plat-scroller.tsx), which came from the earlier
// "surveyor's plat" design.

const tilts = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-0", "-rotate-[1.5deg]", "rotate-[1.5deg]"];
const lifts = ["translate-y-3", "-translate-y-2", "translate-y-6", "translate-y-0", "-translate-y-4", "translate-y-4"];

function sourceLine(sources: ReturnType<typeof mergeSources>) {
  return sources.map(({ source, pages }) => ({
    label: source.label,
    italic: source.italic,
    url: source.url,
    pageText:
      pages.length === 0 ? "" : `, ${pages.length > 1 || pages[0].includes("-") ? "pp." : "p."} ${pages.join(", ")}`,
  }));
}

function Postmark({ date, red }: { date: string; red: boolean }) {
  const year = date.replace(/[^0-9–]/g, "").slice(0, 9) || date;
  return (
    <svg aria-hidden viewBox="0 0 120 64" className={`h-14 w-28 ${red ? "text-kw-red" : "text-ink/80"}`}>
      {/* cancellation waves */}
      {[22, 30, 38, 46].map((y) => (
        <path key={y} d={`M58 ${y} q6 -4 12 0 t12 0 t12 0 t12 0 t12 0`} fill="none" stroke="currentColor" strokeWidth="1.6" />
      ))}
      <circle cx="30" cy="32" r="26" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="30" cy="32" r="20" fill="none" stroke="currentColor" strokeWidth="0.8" />
      <text x="30" y="20" textAnchor="middle" fontSize="6.5" fontWeight="700" letterSpacing="1" fill="currentColor">
        CARMEL
      </text>
      <text x="30" y="36" textAnchor="middle" fontSize={year.length > 5 ? 8 : 12} fontWeight="700" fill="currentColor">
        {year}
      </text>
      <text x="30" y="47" textAnchor="middle" fontSize="6.5" fontWeight="700" letterSpacing="1" fill="currentColor">
        CAL.
      </text>
    </svg>
  );
}

export function HistoryTimelinePostcards({
  town,
  pageUrl,
  idPrefix = "",
}: {
  town: string;
  pageUrl?: string;
  idPrefix?: string;
}) {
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
    .map((id) => ({ id, label: timelineTagLabels[id], count: events.filter((e) => e.tags.includes(id)).length }))
    .filter((t) => t.count > 0);

  const panelEvents: PlatPanelEvent[] = events.map((e) => ({
    id: e.id,
    date: e.date,
    headline: e.headline,
    summary: e.summary,
    tags: e.tags.map((t) => timelineTagLabels[t]),
    sources: sourceLine(mergeSources(e.sources)),
    link: resolveLink(e),
    era: eras.find((era) => era.id === e.era)?.title ?? "",
  }));

  const containerId = `${idPrefix}timeline-${data.town}`;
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
      url: `${base}#${idPrefix}${e.id}`,
    })),
  };
  let n = 0;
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
        <div className="flex items-end justify-between gap-4 border-b-2 border-ink pb-2">
          <div>
            <p className="label-tag label-tag--accent">Greetings from {data.townName}</p>
            <p className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
              {events.length} postcards, {first}–{last}
            </p>
          </div>
          <span className="hidden text-xs text-muted sm:inline">A stamp for each era, a postmark for each year</span>
        </div>

        <nav aria-label="Timeline eras" className="mt-3">
          <ol className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {eras.map((era) => (
              <li key={era.id}>
                <a
                  href={`#${idPrefix}era-${era.id}`}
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

      <PlatScroller containerId={containerId} events={panelEvents} notesLabel="On the back" itemWord="card">
        <div className="relative w-max min-w-full bg-paper-dim px-5 py-10 sm:px-10 sm:py-12">
          <div className="relative flex items-center">
            {eras.map((era) => (
              <section key={era.id} data-era={era.id} aria-labelledby={`${idPrefix}era-${era.id}`} className="relative flex shrink-0 items-center">
                {/* Era divider, like an index-card tab in a postcard box */}
                <div className="mr-6 flex h-56 w-24 shrink-0 flex-col justify-between border-2 border-ink bg-ink p-2.5 text-paper sm:mr-8">
                  <span className="text-4xl font-bold leading-none tracking-tighter text-paper/30">
                    {String(era.block).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 id={`${idPrefix}era-${era.id}`} className="scroll-ml-8 text-sm font-semibold leading-tight">
                      {era.title}
                    </h3>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.1em] tabular-nums text-paper/70">
                      {era.range}
                    </p>
                  </div>
                </div>

                <ol className="flex items-center pr-6 sm:pr-10">
                  {era.events.map((e, i) => {
                    const link = resolveLink(e);
                    const k = n++;
                    return (
                      <li
                        key={e.id}
                        id={`${idPrefix}${e.id}`}
                        data-tags={e.tags.join(" ")}
                        data-event={e.id}
                        className={`group/card relative z-0 shrink-0 scroll-ml-10 hover:z-20 focus-within:z-20 data-[selected=true]:z-10 ${i === 0 ? "" : "-ml-3 sm:-ml-6"}`}
                      >
                        <article
                          tabIndex={0}
                          aria-label={`${e.date}: ${e.headline}`}
                          className={`relative grid h-56 w-[360px] cursor-pointer grid-cols-[1fr_auto] border border-line bg-paper p-3 text-left outline outline-1 -outline-offset-[7px] outline-line transition-transform duration-200 sm:w-[360px] ${tilts[k % tilts.length]} ${lifts[k % lifts.length]} hover:rotate-0 hover:-translate-y-2 group-data-[selected=true]/card:rotate-0 group-data-[selected=true]/card:-translate-y-3 group-data-[selected=true]/card:border-kw-red group-data-[selected=true]/card:outline-kw-red`}
                        >
                          {/* message side */}
                          <div className="flex min-w-0 flex-col pr-3 pl-1 pt-1">
                            <time dateTime={String(e.year)} className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                              {era.title}
                            </time>
                            <h4 className="mt-1 text-[15px] font-semibold leading-snug tracking-tight">{e.headline}</h4>
                            <p className="mt-1 line-clamp-4 text-[13px] leading-relaxed text-ink/75">{e.summary}</p>
                            <p className="sr-only">
                              Source: {mergeSources(e.sources).map((s) => s.source.label).join("; ")}
                            </p>
                            {link && (
                              <Link
                                href={link.href}
                                className="no-underline! mt-auto pb-1 text-xs font-semibold text-kw-red hover:underline!"
                              >
                                Full story →
                              </Link>
                            )}
                          </div>

                          {/* address side: stamp, postmark, ruled lines */}
                          <div className="relative flex w-[8.5rem] flex-col items-end border-l border-line pl-3 pt-1">
                            <div
                              aria-hidden
                              className="flex h-14 w-12 flex-col items-center justify-center border border-ink bg-ink text-paper outline-2 outline-dashed -outline-offset-[5px] outline-paper"
                            >
                              <span className="text-[8px] font-semibold uppercase tracking-[0.1em] text-paper/70">Era</span>
                              <span className="text-xl font-bold leading-none">{era.block}</span>
                            </div>
                            <div className="absolute right-6 top-7">
                              <Postmark date={e.date} red={Boolean(link)} />
                            </div>
                            <div aria-hidden className="mt-auto w-full space-y-3 pb-2 text-[11px] text-ink/60">
                              <p className="border-b border-line pb-0.5 font-semibold tabular-nums text-ink">{e.date}</p>
                              <p className="border-b border-line pb-0.5">Carmel-by-the-Sea</p>
                              <p className="border-b border-line pb-0.5">Monterey Co., Cal.</p>
                            </div>
                          </div>
                        </article>
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
            <div className="w-[200px] shrink-0" aria-hidden />
          </div>
        </div>
      </PlatScroller>
    </section>
  );
}
