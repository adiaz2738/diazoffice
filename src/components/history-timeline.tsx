import { Fragment } from "react";
import Link from "next/link";
import {
  timelineTags,
  timelineTagLabels,
  type HistoryTimelineEvent,
  type TimelineSource,
} from "@/lib/history-timeline";
import { historyTimelines } from "@/lib/timelines";
import { getPostBySlug } from "@/lib/posts";
import { getPostPath } from "@/lib/guides";
import { siteConfig } from "@/lib/site-config";
import { HistoryTimelineFilter } from "@/components/history-timeline-filter";

// Same label, several pages -> one line: "Kent Seavey, ... (Arcadia, 2007), pp. 70-71, 86".
// Inferred page numbers stay off the page until they're checked against the book.
export function mergeSources(sources: TimelineSource[]) {
  const merged = new Map<string, { source: TimelineSource; pages: string[] }>();
  for (const s of sources) {
    const entry = merged.get(s.label) ?? { source: s, pages: [] };
    if (s.page && !s.pageInferred && !entry.pages.includes(s.page)) entry.pages.push(s.page);
    merged.set(s.label, entry);
  }
  return [...merged.values()];
}

export function SourceText({ source, pages }: { source: TimelineSource; pages: string[] }) {
  const label =
    source.italic && source.label.includes(source.italic) ? (
      <>
        {source.label.split(source.italic)[0]}
        <cite className="italic">{source.italic}</cite>
        {source.label.split(source.italic).slice(1).join(source.italic)}
      </>
    ) : (
      source.label
    );
  const pageText =
    pages.length === 0
      ? ""
      : `, ${pages.length > 1 || pages[0].includes("-") ? "pp." : "p."} ${pages.join(", ")}`;
  return source.url ? (
    <a href={source.url} rel="noopener" className="text-muted hover:text-kw-red">
      {label}
      {pageText}
    </a>
  ) : (
    <>
      {label}
      {pageText}
    </>
  );
}

export function resolveLink(event: HistoryTimelineEvent) {
  if (!event.link) return null;
  const post = getPostBySlug(event.link); // null for drafts outside dev
  if (!post) return null;
  return { href: getPostPath(post), label: event.linkLabel ?? `Read: ${post.title}` };
}

export function HistoryTimeline({ town, pageUrl }: { town: string; pageUrl?: string }) {
  const data = historyTimelines[town];
  if (!data) return null;

  // "to-source" events stay off the public page until they have a second source.
  const events = data.events
    .filter((e) => e.status !== "to-source")
    .map((e, i) => ({ e, i }))
    .sort((a, b) => a.e.year - b.e.year || a.i - b.i)
    .map(({ e }) => e);

  const eras = data.eras
    .map((era) => ({ ...era, events: events.filter((e) => e.era === era.id) }))
    .filter((era) => era.events.length > 0);

  const tagOptions = timelineTags
    .map((id) => ({
      id,
      label: timelineTagLabels[id],
      count: events.filter((e) => e.tags.includes(id)).length,
    }))
    .filter((t) => t.count > 0);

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

  return (
    <section id={containerId} aria-label={`${data.townName} history timeline`} className="my-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Timeline eras" className="border border-line p-5">
        <p className="label-tag mb-3">Jump to an era</p>
        <ol className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
          {eras.map((era) => (
            <li key={era.id} className="flex items-baseline justify-between gap-3">
              <a href={`#era-${era.id}`} className="no-underline! text-ink/80 hover:text-kw-red">
                {era.title}
              </a>
              <span className="shrink-0 text-xs tabular-nums text-muted">{era.range}</span>
            </li>
          ))}
        </ol>
      </nav>

      <HistoryTimelineFilter containerId={containerId} tags={tagOptions} total={events.length} />

      {eras.map((era) => (
        <section key={era.id} data-era={era.id} aria-labelledby={`era-${era.id}`} className="mt-10">
          <div className="border-b border-ink pb-2">
            <p className="label-tag label-tag--accent tabular-nums">{era.range}</p>
            <h3 id={`era-${era.id}`} className="mt-1 scroll-mt-24 text-xl font-semibold tracking-tight">
              {era.title}
            </h3>
          </div>

          <ol className="mt-6">
            {era.events.map((e, idx) => {
              const link = resolveLink(e);
              const sources = mergeSources(e.sources);
              const last = idx === era.events.length - 1;
              return (
                <li
                  key={e.id}
                  id={e.id}
                  data-tags={e.tags.join(" ")}
                  className="group relative grid scroll-mt-24 grid-cols-[1rem_1fr] gap-x-4 sm:grid-cols-[6.5rem_1rem_1fr]"
                >
                  {/* rail + marker */}
                  <div aria-hidden className="relative col-start-1 row-span-2 row-start-1 flex justify-center sm:col-start-2 sm:row-span-1">
                    <span className={`absolute top-0 w-px bg-line ${last ? "h-3" : "bottom-0"}`} />
                    <span className="relative mt-2 h-2.5 w-2.5 bg-ink ring-4 ring-paper group-[:target]:bg-kw-red" />
                  </div>

                  <time
                    dateTime={String(e.year)}
                    className="col-start-2 row-start-1 text-sm font-semibold tabular-nums text-kw-red sm:col-start-1 sm:pt-0.5 sm:text-right sm:text-lg sm:text-ink sm:tracking-tight"
                  >
                    {e.date}
                  </time>

                  <article className="col-start-2 row-start-2 pb-9 sm:col-start-3 sm:row-start-1">
                    <h4 className="font-semibold leading-snug tracking-tight sm:text-lg">
                      {e.headline}
                      <a
                        href={`#${e.id}`}
                        aria-label={`Link to ${e.date}: ${e.headline}`}
                        className="ml-2 align-middle text-sm font-normal text-line no-underline! opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100 hover:text-kw-red"
                      >
                        #
                      </a>
                    </h4>
                    <p className="mt-1.5 leading-relaxed text-ink/80">{e.summary}</p>

                    {link && (
                      <Link
                        href={link.href}
                        className="mt-2 inline-block text-sm font-medium no-underline! hover:text-kw-red"
                      >
                        {link.label} →
                      </Link>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                      <ul className="flex flex-wrap gap-1.5" aria-label="Topics">
                        {e.tags.map((t) => (
                          <li key={t} className="label-tag border border-line px-1.5 py-0.5 tracking-[0.08em]">
                            {timelineTagLabels[t]}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      <span className="font-medium">Source{sources.length > 1 ? "s" : ""}: </span>
                      {sources.map((s, i) => (
                        <Fragment key={s.source.label}>
                          {i > 0 && "; "}
                          <SourceText source={s.source} pages={s.pages} />
                        </Fragment>
                      ))}
                    </p>
                  </article>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </section>
  );
}
